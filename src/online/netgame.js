// A match against another phone. Each phone runs the whole game with its own player on the near side; the other player is a puppet.
//
// Who decides what: the hitter owns the hit (the whole flight is sent), the player it flies to owns "I did not reach it", and the
// host alone calls the point, the score, the server and the next rally. Only one side can ever act next, so nothing has to be undone.
//
// What makes it smooth: news from the other side is always a little old, so the far side of the court is drawn that little bit in the past,
// and the shuttle's own time bends to match. It leaves our racket in the present, is `behind` by the time it reaches theirs, and has caught
// up again before it reaches ours. So rackets and shuttle always meet, and our own player never waits for anything.
import { Game, wentIn } from '../game.js';
import { clamp, lerp, trajectory, sample, COURT } from '../physics.js';
import { restShuttle } from '../between.js';

const KEPT = 1.5, // seconds of the other player's movement remembered
  GUESS = 0.18, // how far past the last news they keep running
  IDLE = 20; // a server who has gone to sleep serves by himself after this

export class NetGame extends Game {
  // wire: see wire.js. match: number of this match; rallies are numbered on from it.
  constructor({ wire, host, match = 1, server = 0, ...options }) {
    super({ ...options, cpu: [!!options.cpu?.[0], false] });
    this.net = wire;
    this.host = host;
    this.live = true; // tells the match loop that the clock is not its own
    this.rally = match * 1000 + 1;
    this.now = wire.now();
    this.inbox = [];
    this.news = [];
    this.gap = { x: 0, z: 0 };
    this.cues = [];
    this.held = false; // everything stands still while someone is away
    this.behind = this.wanted();
    this.seen = {};
    this.worst = 0; // the largest visible correction of the shuttle, for the tests
    this.server = server;
    super.newRally();
    this.fresh();
  }
  // How far in the past the other side is drawn: as old as nearly all news is when it comes, plus the wait for the next packet.
  wanted() {
    return clamp(this.net.lateness + 2.5 * this.net.jitter + 0.036, 0.05, 0.4);
  }
  // Time to be made up, asked by the match loop: this clock runs on whatever the picture does.
  // ago: how long ago the frame being drawn began.
  due(ago = 0) {
    return this.held ? 0 : clamp(this.net.now() - ago - this.now, 0, 2);
  }
  fresh() {
    this.warp = { from: 0, to: 0, at: this.now, span: 1, out: true };
    this.before = null;
    this.fix = null;
    this.missed = false;
    this.cues = [];
  }
  send(k, data = {}) {
    this.net.push({ k, r: this.rally, ...data });
  }
  emit(type, data) {
    if (type === 'next' && !this.host && !this.dealing) return; // the host says when
    super.emit(type, data);
  }

  // The other player is moved by the news, never by the rules here.
  press(p, key) {
    if (p.index === 0) super.press(p, key);
  }
  release(p) {
    if (p.index === 0) super.release(p);
  }
  human(p, input) {
    return p.index === 0 ? super.human(p, input) : null;
  }
  watchSweet(p) {
    if (p.index === 0) super.watchSweet(p);
  }
  split(p) {
    return p.index === 0 ? super.split(p) : false;
  }
  move(p, cmd, dt) {
    if (p.index === 0) super.move(p, cmd, dt);
    else this.puppet(p, dt);
  }
  holding(p) {
    return p.index === 0 ? super.holding(p) : p.hold ? Math.max(0, this.now - p.hold) : 0;
  }
  contact(p) {
    if (p.index === 0) return super.contact(p);
    // They are drawn in the past, so they get ready for it in the past too.
    const then = Object.create(this);
    then.now = this.now - this.behind;
    const c = Game.prototype.contact.call(then, p);
    return c && { ...c, t: c.t + this.behind };
  }

  step(dt, input) {
    if (this.held) return;
    this.behind += clamp(this.wanted() - this.behind, -0.04 * dt, 0.06 * dt);
    this.pump();
    const far = this.players[1],
      me = this.players[0],
      r = this.phase === 'point' ? this.rest : null,
      theirs = r && (r.stage === 'over' ? this.server : r.owner) === 1,
      was = r && `${r.stage}${r.owner}${r.at}`,
      stage = r?.stage;
    this.cpu[1] = !!r; // between.js then leaves them alone
    if (r) far.freeAt = Infinity;
    if (theirs && stage !== 'held') r.stage = 'theirs'; // and the shuttle, while they have it
    super.step(dt, input);
    this.cpu[1] = false;
    if (r && r.stage === 'theirs') r.stage = stage;
    if (r && r === this.rest && !theirs && was !== `${r.stage}${r.owner}${r.at}`) this.tell(r);
    if (this.phase === 'serve' && this.server === 0 && !this.cpu[0]) {
      const t = this.now - this.phaseAt;
      if (t > IDLE && !me.key) this.press(me, 'drop');
      if (t > IDLE && me.key && this.now - me.keyAt > 0.6) this.release(me);
    }
    for (const c of this.cues.splice(0))
      if (c.at <= this.now - this.late()) this.emit(c.type, c.data);
      else this.cues.push(c);
    this.hurry(me);
  }
  // A new swing, jump or lunge is worth a packet of its own.
  hurry(p) {
    const s = `${p.key}${p.swing?.at}${p.step && p.step.kind !== 'step' ? p.step.t0 : ''}`;
    if (s !== this.told) this.net.soon();
    this.told = s;
  }

  // ---- Our own hits, points and shuttle carrying, told to the other side ----
  launch(p, from, ...rest) {
    const shown = this.shuttle();
    super.launch(p, from, ...rest);
    const { v0, pts } = this.traj,
      { name, kmh, q, err, held } = this.last;
    this.send('hit', {
      s: this.shots,
      t: pts[0].t,
      p: [from.x, from.y, from.z],
      v: [v0.x, v0.y, v0.z],
      ...{ name, kmh, q, err, held },
      air: p.y > 0 ? 1 : 0,
      serve: this.serveFlight ? 1 : 0,
    });
    const span = this.arrives(0.3) - this.now;
    this.bend(0, Math.min(this.behind, span / 1.7), span, true);
    this.before = null;
    this.ease(shown, 20); // on a slow line the picture may not quite have caught up with the shuttle we hit
  }
  // From where the shuttle was drawn on to its true path, without a jump.
  ease(shown, rate) {
    this.fix = null;
    const p = this.shuttle(),
      by = { x: shown.x - p.x, y: shown.y - p.y, z: shown.z - p.z };
    if (this.shots > 1) this.worst = Math.max(this.worst, Math.hypot(by.x, by.y, by.z));
    this.fix = { ...by, at: this.now, rate };
  }
  land() {
    if (this.hitter === 0) return; // only they know whether they reached it
    if (this.now - this.late() < this.traj.end) return; // let the picture see it land first
    if (this.host) return this.rule();
    if (!this.missed) this.send('miss', { s: this.shots });
    this.missed = true;
  }
  rule() {
    const r = this.rally,
      s = this.shots;
    super.land();
    const e = this.events.findLast(x => x.type === 'point');
    this.net.push({
      ...{ k: 'point', r, s, winner: e.winner, clean: e.clean, why: e.why },
      spot: [e.spot.x, e.spot.y, e.spot.z],
      score: this.events.findLast(x => x.type === 'game' || x.type === 'match')?.score ?? this.score,
      games: this.games,
    });
  }
  newRally(walked = false, order = null) {
    if (!this.net) return super.newRally(walked); // still being built
    if (!this.host && !order) return;
    this.rally = order ? order.r : this.rally + 1;
    super.newRally(walked);
    this.fresh();
    if (!walked) {
      this.news = [];
      this.gap = { x: 0, z: 0 };
    }
    if (this.host) this.send('rally', { ...this.standing(), walked, again: !!order?.again });
  }
  standing() {
    return { server: this.server, score: this.score, games: this.games };
  }
  // After an interruption the rally is played again. Host only.
  again() {
    this.held = false;
    this.now = this.net.now();
    this.inbox = [];
    this.newRally(false, { r: this.rally + 1, again: true });
  }
  tell(r) {
    const from = r.stage === 'over' ? r.traj.pts[0] : r.stage === 'down' ? r.spot : r.from,
      v = r.stage === 'over' ? r.traj.v0 : null;
    this.send('rest', {
      stage: ['down', 'pick', 'held', 'wind', 'over'].indexOf(r.stage),
      t: r.at,
      p: from ? [from.x, from.y, from.z] : null,
      v: v ? [v.x, v.y, v.z] : null,
    });
  }

  // ---- What the other side tells us ----
  hear(e) {
    this.inbox.push(e);
    if (this.held) this.pump();
  }
  pump() {
    while (this.inbox.length && this.ready(this.inbox[0])) this.take(this.inbox.shift());
  }
  // In order, and not before the picture has got there.
  ready(e) {
    if (this.held || e.r !== this.rally) return true;
    const seen = this.now - this.behind;
    if (e.k === 'rest' || (e.k === 'hit' && e.serve)) return seen >= e.t;
    if (e.k === 'miss' || e.k === 'point') return !this.traj || this.now - this.late() >= this.traj.end;
    return true;
  }
  take(e) {
    if (e.k === 'rally') {
      if (this.host || e.r <= this.rally || this.phase === 'over') return;
      if (this.held) this.now = this.net.now();
      this.held = false;
      Object.assign(this, { server: e.server, score: e.score, games: e.games });
      this.dealing = true;
      this.emit('next');
      this.newRally(e.walked, e);
      this.dealing = false;
      return;
    }
    if (e.r !== this.rally) return; // from a rally that is over
    if (e.k === 'point') {
      if (this.host || this.phase === 'point' || this.phase === 'over' || !this.traj) return;
      const said = this.events.length;
      this.award(e.winner, e.why, e.clean, e.spot);
      // The host's word is final, whatever we made of it.
      const over = this.events.slice(said).some(x => x.type === 'game');
      this.games = e.games;
      this.score = over ? [0, 0] : e.score;
      return;
    }
    if (this.held) return; // the rally will be played again
    if (e.k === 'miss' && this.host && this.phase === 'rally' && this.hitter === 0 && e.s === this.shots) this.rule();
    if (e.k === 'hit') this.theyHit(e);
    if (e.k === 'rest') this.theyCarry(e);
  }
  theyHit(e) {
    const far = this.players[1],
      me = this.players[0],
      serve = this.phase === 'serve' && this.server === 1;
    if (e.s !== this.shots + 1 || !(serve ? e.serve : this.phase === 'rally' && this.hitter === 0 && !e.serve)) return;
    // Nobody hits a shuttle that was not there, or before it was hit to them, or away from the net.
    const shown = this.shuttle(),
      from = e.p,
      start = this.traj?.pts[0].t ?? this.now - 1,
      t = clamp(e.t, Math.max(start, this.now - 1.5), this.now),
      due = this.traj ? sample(this.traj, t) : { x: far.x, y: 1.1, z: far.z },
      off = Math.hypot(from.x - due.x, from.y - due.y, from.z - due.z);
    if (off > 1.2) Object.assign(from, { x: due.x, y: clamp(due.y, 0.1, 3.4), z: due.z });
    from.z = Math.min(from.z, -0.02);
    e.v.z = Math.max(e.v.z, 0.5);
    const old = this.traj,
      late = this.late();
    if (old && !serve) this.jar(far, old, t, e.q);
    this.traj = trajectory(from, e.v, t);
    this.phase = 'rally';
    this.hitter = 1;
    this.shots = e.s;
    this.serveFlight = e.serve;
    this.missed = false;
    const { name, kmh, q, err, held } = e;
    this.sting = (/mash|kill/.test(name) ? far.can.sting : 1) * (e.air ? far.can.airSting : 1); // from their style, not from them
    this.last = { name, kmh, q, err, held, player: 1 };
    me.ai = me.pending = null;
    far.wentIn = wentIn(name, far);
    this.follow(me);
    this.split(me);
    // Draw the old flight up to their racket and the new one from there. If the picture is already past it, slide back on to the new line.
    const lag = Math.max(late, this.now - t);
    this.before = old && lag > this.now - t ? old : null;
    this.fix = null;
    // Caught up by the time it can first be met, but never drawn at more than four times its speed.
    const meet = Math.min(this.arrives(0.2), this.contact(me)?.t ?? Infinity),
      span = Math.max(meet - this.now, lag * 0.34, 0.05);
    this.bend(lag, 0, span, false);
    if (old && lag > late + 1e-6) this.ease(shown, 13);
    this.cues.push({ at: t, type: 'hit', data: { ...this.last, pt: from } });
  }
  theyCarry(e) {
    const r = this.rest,
      me = this.players[0];
    if (this.phase !== 'point' || !r) return;
    const mine = (r.stage === 'over' ? this.server : r.owner) === 0;
    if (mine) return; // not theirs to say
    const shown = this.shuttle(),
      at = Math.max(e.t + this.behind, r.at);
    if (e.stage === 'over') {
      if (!e.p || !e.v || this.server !== 0) return;
      Object.assign(r, { stage: 'over', at, traj: trajectory(e.p, slow(e.v, 20), at) });
      this.emit('feed', { player: 1, pt: e.p });
    } else if (e.stage === 'down') {
      if (!e.p) return;
      Object.assign(r, { stage: 'down', at, spot: { ...e.p, y: 0.04 }, owner: e.p.z > 0 ? 0 : 1 });
    } else {
      if (e.stage === 'pick') this.emit('pick', { player: 1 });
      if (r.stage === 'over') this.emit('caught', { player: 1 });
      Object.assign(r, { stage: e.stage, at, owner: 1, from: r.stage === 'over' ? shown : null });
    }
    if (e.stage === 'held' && this.server === 0) me.idle = Math.max(me.idle, 0);
  }

  // ---- The shuttle on screen ----
  // When this flight can first be met: a fraction of the way from the net to the floor.
  arrives(f) {
    const { pts, end, net } = this.traj;
    if (net === 'net') return end;
    const z = Math.sign(pts[0].z),
      over = pts.find(q => q.z * z < 0)?.t ?? end;
    return lerp(over, end, f);
  }
  bend(from, to, span, out) {
    this.warp = { from, to, at: this.now, span: Math.max(span, 0.05), out };
  }
  // How far in the past the shuttle is drawn just now.
  late() {
    const w = this.warp,
      u = clamp((this.now - w.at) / w.span, 0, 1);
    // On its way out it slows down gently, or evenly when there is little time: never to less than about 0.4 of its speed.
    if (w.out) return w.to * u ** clamp((0.6 * w.span) / (w.to || 1e-6), 1, 2);
    return w.from * (1 - u) ** clamp(w.span / (w.from || 1e-6), 1, 2);
  }
  shuttle() {
    if (this.phase === 'point' && this.rest) {
      const r = this.rest;
      if (r.stage !== 'over' || this.server === 0) return restShuttle(this);
      // Sent over to them: it takes as much longer as the news of the catch will.
      const T = r.traj.end - r.at;
      return sample(r.traj, r.at + ((this.now - r.at) * T) / (T + 2 * this.behind));
    }
    if (!this.traj) return this.serveHand();
    const at = this.now - this.late(),
      q = sample(this.before && at < this.traj.pts[0].t ? this.before : this.traj, at),
      f = this.fix;
    if (!f) return q;
    const k = Math.exp(-f.rate * (this.now - f.at));
    return { t: q.t, x: q.x + f.x * k, y: Math.max(0.02, q.y + f.y * k), z: q.z + f.z * k };
  }

  // ---- The other player on screen ----
  see(s) {
    const n = this.news;
    if (Math.floor(s.r / 1000) !== Math.floor(this.rally / 1000) || s.r < this.rally - 1) return;
    if (!n.length && s.r < this.rally) return; // from before we all went back to our places
    if (n.length && s.t <= n.at(-1).t) return;
    const at = this.now - this.behind,
      a = this.where(at);
    n.push(s);
    while (n.length > 2 && n[1].t < this.now - KEPT) n.shift();
    if (!a) return;
    const b = this.where(at); // better news about a moment already drawn: keep the picture and let the difference melt away
    this.gap.x += a.x - b.x;
    this.gap.z += a.z - b.z;
  }
  where(t) {
    const n = this.news;
    if (!n.length) return null;
    let i = n.length - 1;
    while (i > 0 && n[i].t > t) i--;
    const a = n[i],
      b = n[i + 1];
    if (!b || t < a.t) {
      const d = clamp(t - a.t, 0, GUESS),
        k = t - a.t > GUESS ? 0 : 1 - d / (GUESS * 2);
      return {
        a,
        x: a.x + a.vx * d * (1 - d / (GUESS * 4)),
        z: a.z + a.vz * d * (1 - d / (GUESS * 4)),
        ...{ y: a.y, k },
      };
    }
    // Through both places at both speeds.
    const T = b.t - a.t,
      u = (t - a.t) / T,
      u2 = u * u,
      u3 = u2 * u,
      far = T > 0.25 ? 0 : 1,
      go = (p, v, q, w) =>
        (2 * u3 - 3 * u2 + 1) * p + (u3 - 2 * u2 + u) * T * v * far + (3 * u2 - 2 * u3) * q + (u3 - u2) * T * w * far;
    return { a, x: go(a.x, a.vx, b.x, b.vx), z: go(a.z, a.vz, b.z, b.vz), y: lerp(a.y, b.y, u), k: 1, b, u };
  }
  puppet(p, dt) {
    const at = this.now - this.behind,
      w = this.where(at);
    p.freeAt = 0;
    p.drv = p.sweet = p.pending = null;
    if (!w) return void (p.vx = p.vz = 0);
    const { a, b, u } = w,
      fade = Math.exp(-11 * dt),
      by = this.behind,
      x = p.x,
      z = p.z;
    this.gap.x *= fade;
    this.gap.z *= fade;
    const cap = this.phase === 'point' ? [6, 9] : [COURT.halfW + 1.4, 7.9];
    p.x = clamp(w.x + this.gap.x, -cap[0], cap[0]);
    p.z = clamp(w.z + this.gap.z, -cap[1], -0.4);
    p.vx = p.ux = clamp((p.x - x) / dt, -9, 9);
    p.vz = p.uz = clamp((p.z - z) / dt, -9, 9);
    const y = p.y;
    p.y = w.y < 0.012 ? 0 : w.y;
    p.vy = a.vy;
    p.stamina = b ? lerp(a.stamina, b.stamina, u) : a.stamina;
    if (b) {
      const turn = b.face - a.face;
      p.face = a.face + Math.atan2(Math.sin(turn), Math.cos(turn)) * u;
    } else p.face = a.face;
    p.idle = a.idle;
    p.key = a.key;
    p.keyAt = a.keyAt + by;
    p.hold = a.hold ? a.hold + by : 0;
    p.stance = a.stance;
    p.load = a.load ? { at: a.load + by } : null;
    p.lift = a.lift;
    p.splitAt = a.splitAt + by;
    p.swing = a.swing && { ...a.swing, from: a.swing.from + by, at: a.swing.at + by };
    p.step = a.step && { ...a.step, t0: a.step.t0 + by };
    p.lungeUntil = a.lunge ? a.lunge.until + by : 0;
    p.lungeDir = a.lunge;
    p.diving = !!a.lunge?.dive;
    if (!p.step && Math.hypot(p.vx, p.vz) > 0.6) {
      const v = Math.hypot(p.vx, p.vz);
      p.drv = { rate: 14, stop: null, v, x: p.vx / v, z: p.vz / v };
    }
    this.noise(p, a, y, dt);
  }
  // Their footsteps, jumps and slides, for the sound and the dust.
  noise(p, a, y, dt) {
    const s = this.seen,
      say = (type, more) => this.emit(type, { player: 1, ...more }),
      kind = a.step ? `${a.step.kind}${a.step.t0}` : '';
    if (p.load && !s.load) say('charge');
    s.load = !!p.load;
    if (p.y > 0 && y <= 0) say('jump', { charge: a.lift });
    if (p.y <= 0 && y > 0) say('landed');
    if (kind !== s.kind) {
      const was = s.step?.kind;
      if (was === 'dive') say('slide');
      else if (was === 'lunge') say('plant', { hard: true });
      if (a.step?.kind === 'lunge' || a.step?.kind === 'dive') say(a.step.kind);
      else if (a.step?.dash) say('dash');
      s.kind = kind;
      s.step = a.step;
    }
    if (s.split !== undefined && a.splitAt > s.split + 0.05) say('split');
    s.split = a.splitAt;
    if (a.swing && !a.swing.pt && a.swing.at !== s.air && this.hitter !== 1) say('whiff');
    if (a.swing && !a.swing.pt) s.air = a.swing.at;
    const v = Math.hypot(p.vx, p.vz);
    s.paced = p.y > 0 ? 0 : (s.paced ?? 0) + v * dt;
    if (s.paced > (v > 2.2 ? 1.15 : 0.62)) {
      s.paced = 0;
      say('step', { soft: v < 2.2 });
    }
  }
}
const slow = (v, most) => {
  const k = Math.min(1, most / (Math.hypot(v.x, v.y, v.z) || 1));
  return { x: v.x * k, y: v.y * k, z: v.z * k };
};
