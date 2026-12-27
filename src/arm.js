// What a human arm can do. Everything is seen from the shoulder: x out to that arm's own side, y up along the back, z to the front of the chest.
// Used to place the elbows (character.js), and to look for arms that are out of joint (tools/arms.js).

// Which way the elbow folds when nothing is forced, for a few places of the upper arm; in between, a blend. A shoulder turns the forearm away from that
// by about as much either way.
const REST = [
  [[0, -1, 0], [-0.25, 0, 1]], // hanging: the forearm comes up in front
  [[1, 0, 0], [0, 0.35, 0.94]], // out to the side: forward, and up as for a throw
  [[0, 0, 1], [-0.7, 0.72, 0]], // out in front: up and across
  [[0, 1, 0], [-0.75, 0, -0.5]], // straight up: behind the head and over it
  [[-0.7, 0, 0.7], [-0.45, 0.65, -0.45]], // across the chest
  [[0.35, -0.75, -0.55], [-0.1, -0.5, 0.75]], // elbow drawn back
  [[0.75, 0.5, -0.4], [0, 0.5, 0.3]], // up and back, ready to throw
]; // prettier-ignore
const len = (x, y, z) => Math.sqrt(x * x + y * y + z * z) || 1,
  over = (v, most) => (v > most ? v - most : 0);

// How far out of joint an arm is, 0 for none. u: upper arm, f: forearm, both of length 1.
export function strain(u, f) {
  const [x, y, z] = u;
  let bad = 0;
  // the upper arm: not behind the back, not far behind the shoulder, not wrapped round the neck
  const back = 0.62 - 0.22 * Math.max(0, y);
  bad += over(-z, back) * 2.2;
  bad += over(-x, z > 0 ? 0.25 + 0.55 * z : 0.12) * 2;
  // the forearm: folds one way only, within what the shoulder turns
  const fold = f[0] * x + f[1] * y + f[2] * z,
    e = [f[0] - x * fold, f[1] - y * fold, f[2] - z * fold],
    bent = Math.hypot(...e);
  let rx = 0,
    ry = 0,
    rz = 0;
  for (const [a, r] of REST) {
    const d = (a[0] * x + a[1] * y + a[2] * z) / len(...a),
      w = Math.exp(6 * d);
    rx += r[0] * w;
    ry += r[1] * w;
    rz += r[2] * w;
  }
  const along = rx * x + ry * y + rz * z;
  rx -= x * along;
  ry -= y * along;
  rz -= z * along;
  const n = len(rx, ry, rz) * (bent || 1),
    turn = Math.acos(Math.max(-1, Math.min(1, (e[0] * rx + e[1] * ry + e[2] * rz) / n)));
  bad += over(turn, 1.75) * Math.min(1, bent * 1.6);
  bad += over(-fold, 0.8) * 3; // folded shut
  return bad;
}
// The wrist and the grip: the racket never folds back along the forearm. f, r: forearm and racket.
export const WRIST = 1.75;
export const wrist = (f, r) => Math.acos(Math.max(-1, Math.min(1, f[0] * r[0] + f[1] * r[1] + f[2] * r[2])));

const smooth = t => ((t = Math.max(0, Math.min(1, t))), t * t * (3 - 2 * t));
export const UPPER = 0.29,
  FORE = 0.3;
const LONGEST = (UPPER + FORE) * 0.995,
  NEAREST = 0.25; // an elbow does not fold flat: this close, and no closer, the hand comes to the shoulder

// The nearest place to `h` where a hand can really be.
export function fit([x, y, z]) {
  // Across the body it passes in front of the chest, not through it or behind it.
  const front = 0.1 + 0.55 * Math.max(0, -x - 0.02),
    needs = smooth((0.06 - x) / 0.12) * smooth((0.42 - y) / 0.2);
  if (z < front) z += (front - z) * needs;
  if (x < -0.42) x = -0.42 + (x + 0.42) * 0.3;
  // A shoulder gives way backwards only so far, less below the shoulder than above it: what is left over goes out to the side.
  const last = -0.27 - 0.13 * smooth(y / 0.3);
  if (z < last) {
    x += (last - z) * 0.7;
    z = last + (z - last) * 0.15;
  }
  let l = len(x, y, z);
  if (l < NEAREST) {
    // out to its own side and forward, rather than into the armpit
    const k = NEAREST - l;
    x += k * 0.9;
    z += k * 0.7;
    y -= k * 0.4;
    l = len(x, y, z);
  }
  // Behind the back an arm is long: it only folds forwards. High up it can be behind the head.
  const behind = smooth((-z / l - 0.05) / 0.45) * smooth((0.85 - y / l) / 0.4),
    least = NEAREST + (0.42 + 0.14 * smooth((0.1 - y / l) / 0.3) - NEAREST) * behind;
  const k = l < least ? least / l : l > LONGEST ? LONGEST / l : 1;
  if (z * k >= last || z * k > -0.05) return [x * k, y * k, z * k];
  // longer, but to the side and not further back
  const flat = Math.sqrt(Math.max(0, (l * k) ** 2 - last * last)) / (Math.hypot(x, y) || 1);
  return [x * flat, y * flat, last];
}

// The strings have to be on the shuttle, so the hand goes a racket's length from it: of all such places the one nearest to `h`, but on their own side of
// the shuttle, or the racket would point back at them. much: 0 to 1.
const HOME = [0.2, -0.3, 0.26]; // where a hand is at ease
export function grip(h, shuttle, racket, much) {
  const away = h.map((v, i) => v - shuttle[i]),
    home = HOME.map((v, i) => v - shuttle[i]),
    a = len(...away),
    b = len(...home),
    same = (away[0] * home[0] + away[1] * home[1] + away[2] * home[2]) / (a * b),
    k = smooth((0.75 - same) / 1.1) * 2.2 * smooth(b / 0.2),
    mix = away.map((v, i) => v / a + (home[i] / b) * k),
    to = shuttle.map((v, i) => v + (mix[i] * racket) / len(...mix)),
    l = len(...to),
    most = l > LONGEST ? LONGEST / l : 1;
  return h.map((v, i) => v + (to[i] * most - v) * much);
}

// Where the elbow goes for a hand at `h`: of every place it could be, the one that is easiest on the joints, near where the stroke wants it and near
// where it was. want: a direction. was: the upper arm a moment ago, and `most` how far it may have swung since. racket: its direction, for the wrist.
const STEPS = 28;
export function elbow(h, want, was = null, racket = null, most = 9) {
  const l = Math.min(LONGEST, len(...h)),
    d = h.map(v => v / len(...h)),
    along = (UPPER * UPPER - FORE * FORE + l * l) / (2 * l),
    out = Math.sqrt(Math.max(0, UPPER * UPPER - along * along));
  // two directions square to the line from shoulder to hand
  const a = Math.abs(d[1]) < 0.9 ? [d[2], 0, -d[0]] : [0, -d[2], d[1]],
    n = len(...a),
    p = a.map(v => v / n),
    q = [d[1] * p[2] - d[2] * p[1], d[2] * p[0] - d[0] * p[2], d[0] * p[1] - d[1] * p[0]],
    wx = want[0] * p[0] + want[1] * p[1] + want[2] * p[2],
    wy = want[0] * q[0] + want[1] * q[1] + want[2] * q[2],
    wn = Math.hypot(wx, wy) || 1;
  const at = t => {
    const c = Math.cos(t) * out,
      s = Math.sin(t) * out;
    return [0, 1, 2].map(i => d[i] * along + p[i] * c + q[i] * s);
  };
  const cost = t => {
    const e = at(t),
      u = e.map(v => v / UPPER),
      f = [0, 1, 2].map(i => (d[i] * l - e[i]) / FORE);
    let sum = strain(u, f) * 4 + (1 - (Math.cos(t) * wx + Math.sin(t) * wy) / wn) * 0.55;
    if (was) {
      const same = u[0] * was[0] + u[1] * was[1] + u[2] * was[2];
      sum += (1 - same) * 1.6 + over(Math.acos(Math.max(-1, Math.min(1, same))), most) * 9;
    }
    if (racket) sum += over(wrist(f, racket), WRIST - 0.25) * 1.6;
    return sum;
  };
  const step = (2 * Math.PI) / STEPS,
    all = Array.from({ length: STEPS }, (_, i) => cost(i * step));
  let k = 0;
  for (let i = 1; i < STEPS; i++) if (all[i] < all[k]) k = i;
  const lo = all[(k + STEPS - 1) % STEPS],
    hi = all[(k + 1) % STEPS],
    curve = lo + hi - 2 * all[k];
  return at((k + (curve > 1e-9 ? (0.5 * (lo - hi)) / curve : 0)) * step);
}
