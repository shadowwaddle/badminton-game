// A meeting of two phones, from the first hello to goodbye: the lobby, matches, waiting for someone who dropped out, rematches. No graphics.
import { Wire } from './wire.js';
import { NetGame } from './netgame.js';
import { VERSION, EMOTES, packState, cleanName } from './protocol.js';
import { cleanLook } from './look.js';
import { STYLES, statsOf } from './styles.js';

export const GRACE = 25, // seconds to come back
  QUIET = 2.5, // seconds of silence before we call it a dropout
  PATIENCE = 75; // seconds away in one match, all told
const RETRY = 2.5;

export class Session {
  // me: { name, look, style }. host: made the game. dial: how a guest gets a (new) link to the host.
  constructor({ host, me, target = 11, dial = null, clock = () => performance.now() / 1000, options = {} }) {
    Object.assign(this, { host, dial, clock, options });
    this.me = { name: cleanName(me.name), look: cleanLook(me.look), style: me.style, want: 0, target };
    this.peer = null; // what they told us about themselves
    this.key = null; // proves that someone coming back is the same person
    this.match = 0;
    this.game = null;
    this.hidden = false;
    this.lost = 0; // since when the match stands still, and how long that has been in all
    this.away = 0;
    this.over = null; // why the meeting ended: 'left', 'gone', 'late', 'full', 'version'
    this.lastDial = -Infinity;
    this.dialling = false;
    this.steady = this.quietFor = 0;
    this.last = clock();
    this.lastEmote = -Infinity;
    this.onChange = this.onStart = this.onEmote = () => {};
    this.wire = this.newWire();
  }
  newWire() {
    const w = new Wire({ clock: this.clock, main: this.host });
    w.onEvent = e => this.hear(e);
    w.onState = s => this.game?.see(s);
    return w;
  }
  get playing() {
    return !!this.game && this.game.phase !== 'over';
  }

  // ---- Links. Anyone can knock: the first message says who it is ----
  link(link) {
    if (this.over) return link.close();
    link.onMessage = raw => this.raw(link, raw);
    link.onClose = () => {
      if (link !== this.wire.link) return;
      this.wire.link = null;
      this.changed();
    };
    if (!this.host) {
      this.knocking = link;
      this.knock();
    }
  }
  knock() {
    this.knockedAt = this.clock();
    this.knocking?.send(JSON.stringify({ hi: 1, v: VERSION, key: this.key }));
  }
  raw(link, raw) {
    if (typeof raw !== 'string') return;
    if (link === this.wire.link && !raw.startsWith('{"hi"')) return this.wire.receive(raw);
    if (raw.length > 300) return;
    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return;
    }
    if (!m || typeof m !== 'object') return;
    if (this.host) {
      if (m.hi === 1) this.greet(link, m);
    } else if (link === this.knocking) {
      if (m.no === 'version' || m.no === 'full') this.end(m.no);
      else if (m.ok === 1 && typeof m.key === 'string') {
        if (this.key && this.key !== m.key) return this.end('gone');
        this.key = m.key.slice(0, 40);
        this.knocking = null;
        this.join(link);
      }
    }
  }
  greet(link, m) {
    const no = why => {
        link.send(JSON.stringify({ no: why }));
        setTimeout(() => link.close(), 1000);
      },
      yes = () => link.send(JSON.stringify({ ok: 1, key: this.key }));
    if (link === this.wire.link) return yes(); // did not hear us the first time
    if (m.v !== VERSION) return no('version');
    if (!this.key || m.key !== this.key) {
      const free = !this.playing && (!this.wire.link || this.clock() - this.wire.heard > QUIET);
      if (!free) return no('full');
      this.key = Array.from(crypto.getRandomValues(new Uint32Array(3)), n => n.toString(36)).join('');
      this.wire = this.newWire();
      this.peer = null;
      this.game = null;
      this.match = this.me.want = 0;
    }
    yes();
    this.join(link);
  }
  join(link) {
    const old = this.wire.link,
      first = !this.wire.sent;
    this.wire.attach(link);
    this.wire.heard = this.clock();
    if (old && old !== link) old.close();
    if (first) this.tell();
    this.changed();
  }

  // ---- The lobby ----
  tell(change = {}) {
    Object.assign(this.me, change);
    if (this.wire.link) this.wire.push({ k: 'me', ...this.me });
    this.begin();
    this.changed();
  }
  get target() {
    return this.host ? this.me.target : (this.peer?.target ?? 11);
  }
  // Ready for the next match; also how a rematch is asked for.
  ready(on = true) {
    this.tell({ want: on ? this.match + 1 : 0 });
  }
  get waiting() {
    return this.me.want === this.match + 1;
  }
  get asked() {
    return this.peer?.want === this.match + 1;
  }
  begin() {
    if (!this.host || this.playing || !this.waiting || !this.asked || this.wire.offset === null) return;
    const e = {
      match: this.match + 1,
      target: this.me.target,
      server: (this.options.rng ?? Math.random)() < 0.5 ? 0 : 1,
      styles: [this.me.style, this.peer.style],
      heights: [this.me.look.height, this.peer.look.height],
    };
    this.wire.push({ k: 'start', ...e });
    this.start(e);
  }
  start({ match, target, server, styles, heights }) {
    this.wire.follow(0, true);
    this.match = match;
    this.away = this.lost = 0;
    const [mine, theirs] = this.host ? styles : [...styles].reverse();
    this.styles = [mine, theirs].map(s => (Object.hasOwn(STYLES, s) ? s : 'allrounder'));
    this.game = new NetGame({
      ...{ target, names: [this.me.name, this.peer.name], stats: this.styles.map(statsOf) },
      heights: this.host ? heights : [...heights].reverse(),
      ...this.options,
      ...{ wire: this.wire, host: this.host, match, server },
    });
    this.onStart(this.game);
    this.changed();
  }
  emote(i) {
    if (this.clock() - this.lastEmote < 1.5) return null;
    this.lastEmote = this.clock();
    this.wire.push({ k: 'emote', i });
    return EMOTES[i];
  }

  hear(e) {
    if (e.k === 'me') {
      const { k, ...peer } = e;
      this.peer = peer;
      this.begin();
    } else if (e.k === 'start') {
      if (this.host || !this.peer || e.match <= this.match) return;
      this.start(e);
      return;
    } else if (e.k === 'emote') {
      if (this.clock() - (this.heardEmote ?? -9) > 1) this.onEmote(e.text);
      this.heardEmote = this.clock();
    } else if (e.k === 'bye') this.end('left');
    else this.game?.hear(e);
    this.changed();
  }

  // ---- Every frame, and now and then while the page is hidden ----
  flags() {
    const f = {};
    if (this.hidden) f.h = 1;
    if (this.lost) f.z = this.game.rally;
    return f;
  }
  hide(on) {
    if (on === this.hidden) return;
    this.hidden = on;
    if (on) this.slept = true;
    if (on && this.playing) this.freeze();
    this.wire.flush(this.flags());
  }
  freeze() {
    if (this.lost || !this.playing) return;
    this.lost = this.clock();
    this.slept = this.hidden;
    this.steady = 0;
    this.game.held = true;
    this.game.players[0].key = null;
    this.changed();
  }
  thaw() {
    this.away += this.clock() - this.lost;
    this.lost = 0;
    this.changed();
  }
  // Seconds left for whoever is missing.
  get left() {
    return this.lost ? Math.max(0, Math.min(GRACE, PATIENCE - this.away) - (this.clock() - this.lost)) : GRACE;
  }
  tick() {
    if (this.over) return;
    const now = this.clock(),
      dt = Math.min(1, Math.max(0, now - this.last)),
      slept = now - this.last > QUIET && !this.hidden,
      w = this.wire,
      quiet = !w.link || now - w.heard > QUIET;
    this.last = now;
    this.quietFor = quiet ? this.quietFor + dt : 0; // only while awake: nobody is missing because we were asleep
    if (this.lost && !this.playing) {
      this.game.held = false; // the last point came through after all
      this.thaw();
    }
    if (this.knocking && now - this.knockedAt > 0.5) this.knock();
    w.follow(dt, !this.playing || !!this.lost);
    if (this.playing) {
      const g = this.game;
      if (!this.lost && (this.hidden || quiet || slept || w.flags.hidden || w.flags.frozen === g.rally || g.due() >= 2))
        this.freeze();
      if (this.lost) {
        if (!g.held && !this.host) this.thaw(); // the host has dealt again
        const fine = !this.hidden && w.link && now - w.heard < 0.5 && !w.flags.hidden && w.offset !== null;
        this.steady = fine ? this.steady + dt : 0;
        if (this.host && this.steady > 0.7) {
          g.again();
          this.thaw();
        } else if (this.lost && this.left <= 0 && !this.hidden) {
          w.push({ k: 'bye' });
          w.flush(this.flags());
          return this.end(this.slept ? 'late' : 'gone');
        }
      }
    } else if (this.host && this.peer && this.quietFor > 12) {
      // the guest is gone from the lobby: back to waiting for someone
      w.link?.close();
      w.link = null;
      this.peer = this.key = this.game = null;
      this.match = 0;
      this.me.want = 0;
      this.changed();
    }
    // Lost the line: a guest dials again, the host waits for the knock.
    if (!this.host && this.dial && now - w.heard > QUIET && !this.dialling && now - this.lastDial > RETRY && this.key) {
      this.lastDial = now;
      this.dialling = true;
      this.dial()
        .then(
          l => this.link(l),
          () => {},
        )
        .finally(() => (this.dialling = false));
    }
    if (!this.host && this.key && !this.playing && this.quietFor > GRACE) return this.end('gone');
    w.tick(this.playing ? 30 : 6, this.flags(), this.playing && !this.lost ? () => packState(this.game) : null);
  }
  changed() {
    this.onChange();
  }
  leave() {
    if (this.over) return;
    this.wire.push({ k: 'bye' });
    this.wire.flush();
    this.wire.flush();
    this.end('me');
  }
  end(why) {
    if (this.over) return;
    this.over = why;
    if (this.game) this.game.held = true;
    const link = this.wire.link ?? this.knocking;
    this.wire.link = null;
    setTimeout(() => link?.close(), 600);
    this.changed();
  }
}
