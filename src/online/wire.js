// Numbered messages over a link that may delay, drop, repeat or shuffle them. A link is anything with send(text), close(),
// onMessage and onClose: see peer.js for the real one and tools/fakelink.js for a bad one.
// Important messages ("events") are repeated in every packet until the other side says it has them, so one lost packet costs 30 ms, not a
// resend. How the player is moving ("state") is only ever the newest. Every packet also carries the clock.
import { cleanEvent, cleanState } from './protocol.js';

const RATE = 90, // packets a second we put up with, and how many at once
  BURST = 180,
  LONGEST = 6000,
  SAMPLES = 40;

export class Wire {
  // clock: seconds on this phone. main: whose clock counts (the host's).
  constructor({ clock, main }) {
    Object.assign(this, { clock, main });
    this.link = null;
    this.out = []; // events not yet confirmed: [number, event]
    this.sent = this.got = 0;
    this.seq = this.last = 0;
    this.heard = -Infinity;
    this.theirs = null; // their clock when they last sent, and ours when it came
    this.pings = [];
    this.offset = null; // their clock minus ours
    this.rtt = 0;
    this.lateness = 0.05; // how old news is when it arrives, and how much that varies
    this.jitter = 0.01;
    this.flags = {}; // what they say about themselves
    this.urgent = true;
    this.repeats = 0;
    this.lastSend = -Infinity;
    this.bucket = { n: BURST, at: clock() };
    this.dropped = 0;
    this.onEvent = this.onState = () => {};
  }
  // The clock both phones agree on: the host's.
  now() {
    return this.clock() + (this.main ? 0 : (this.offset ?? 0));
  }
  get latency() {
    return this.rtt / 2;
  }
  attach(link) {
    this.link = link;
    this.pings = [];
    this.theirs = null;
    this.soon();
  }
  push(event) {
    this.out.push([++this.sent, event]);
    this.repeats = 2; // said three times in quick succession: a lost packet then costs one frame, not a visible jump of the shuttle
    this.soon();
  }
  // Send at the next tick rather than waiting for the usual moment.
  soon() {
    this.urgent = true;
  }
  tick(rate, flags, state) {
    if (!this.link || this.clock() - this.lastSend < (this.urgent ? 0.008 : 1 / rate - 0.002)) return;
    this.urgent = this.repeats-- > 0 && this.out.length > 0;
    this.flush(flags, state?.());
  }
  flush(flags = {}, state) {
    const now = this.clock(),
      packet = { q: ++this.seq, t: now, a: this.got, ...flags };
    if (this.theirs) [packet.e, packet.w] = [this.theirs.t, now - this.theirs.at];
    if (state) packet.s = state;
    if (this.out.length) packet.x = this.out.slice(0, 12);
    this.lastSend = now;
    this.link?.send(JSON.stringify(packet));
  }
  receive(raw) {
    const now = this.clock(),
      b = this.bucket;
    b.n = Math.min(BURST, b.n + (now - b.at) * RATE);
    b.at = now;
    if (b.n < 1 || typeof raw !== 'string' || raw.length > LONGEST) return void this.dropped++;
    b.n--;
    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return void this.dropped++;
    }
    if (!Number.isSafeInteger(m?.q) || m.q < 1 || !Number.isFinite(m.t)) return void this.dropped++;
    this.heard = now;
    if (Number.isSafeInteger(m.a) && m.a <= this.sent) this.out = this.out.filter(([n]) => n > m.a);
    const news = m.q > this.last; // or older than what we know
    if (news) {
      this.last = m.q;
      this.theirs = { t: m.t, at: now };
      if (Number.isFinite(m.e) && Number.isFinite(m.w)) this.ping(now, m);
      this.flags = { hidden: m.h === 1, frozen: Number.isSafeInteger(m.z) ? m.z : 0 };
    }
    if (Array.isArray(m.x))
      for (const x of m.x.slice(0, 12)) {
        if (!Array.isArray(x) || x[0] !== this.got + 1) continue; // had it, or nonsense
        this.got++;
        const e = cleanEvent(x[1]);
        if (e) this.onEvent(e);
        else this.dropped++;
        this.soon();
      }
    if (news && m.s !== undefined) {
      const s = cleanState(m.s);
      if (s) this.onState(s);
      else this.dropped++;
    }
  }
  // Out and back: half of it is the way here. The quickest of the last second or two is the most honest one.
  ping(now, m) {
    const rtt = now - m.e - m.w;
    if (!(rtt >= 0 && rtt < 5)) return;
    this.pings.push({ rtt, offset: m.t + rtt / 2 - now });
    if (this.pings.length > SAMPLES) this.pings.shift();
    const best = this.pings.reduce((a, p) => (p.rtt < a.rtt ? p : a));
    this.rtt = best.rtt;
    this.best = best.offset;
    if (this.offset === null) this.offset = best.offset;
    const late = now + best.offset - m.t,
      quick = this.pings.length < 10 ? 0.4 : 0.06;
    this.jitter += (Math.abs(late - this.lateness) - this.jitter) * quick;
    this.lateness += (late - this.lateness) * quick;
  }
  // Follow the best guess without a jump, unless told that a jump does no harm now.
  follow(dt, jump = false) {
    if (this.offset === null || this.best === undefined) return;
    const d = this.best - this.offset;
    this.offset += jump || Math.abs(d) > 0.5 ? d : clampTo(d, 0.02 * dt);
  }
}
const clampTo = (v, m) => Math.max(-m, Math.min(m, v));
