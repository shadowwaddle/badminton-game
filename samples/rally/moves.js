// What a player does, as a few key moments on a timeline; everything between is a smooth curve through them.
// Local places: x to their left, y up from the hips, z towards the net. Times are seconds in the rally.
import * as THREE from 'three';
import { SPOT } from './puppet.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  UP = V(0, 1, 0),
  clamp = THREE.MathUtils.clamp;

// Smooth curves that never overshoot a key.
export class Track {
  constructor(size) {
    this.size = size;
    this.k = [];
  }
  key(t, v) {
    this.k = this.k.filter(k => Math.abs(k.t - t) > 0.02);
    this.k.push({ t, v });
    this.k.sort((a, b) => a.t - b.t);
    this.m = null;
  }
  clear(a, b) {
    this.k = this.k.filter(k => k.t <= a || k.t >= b);
    this.m = null;
  }
  slopes() {
    const k = this.k,
      n = k.length;
    this.m = k.map((q, i) =>
      q.v.map((_, c) => {
        if (i === 0 || i === n - 1) return 0;
        const h0 = q.t - k[i - 1].t,
          h1 = k[i + 1].t - q.t,
          d0 = (q.v[c] - k[i - 1].v[c]) / h0,
          d1 = (k[i + 1].v[c] - q.v[c]) / h1;
        if (d0 * d1 <= 0) return 0;
        const w0 = 2 * h1 + h0,
          w1 = h1 + 2 * h0;
        return (w0 + w1) / (w0 / d0 + w1 / d1);
      }),
    );
  }
  at(t) {
    const k = this.k;
    if (!this.m) this.slopes();
    if (t <= k[0].t) return k[0].v;
    if (t >= k.at(-1).t) return k.at(-1).v;
    let i = 0;
    while (k[i + 1].t < t) i++;
    const h = k[i + 1].t - k[i].t,
      u = (t - k[i].t) / h,
      u2 = u * u,
      u3 = u2 * u;
    return k[i].v.map(
      (a, c) =>
        a * (2 * u3 - 3 * u2 + 1) +
        k[i + 1].v[c] * (3 * u2 - 2 * u3) +
        h * (this.m[i][c] * (u3 - 2 * u2 + u) + this.m[i + 1][c] * (u3 - u2)),
    );
  }
}

const READY = {
  body: [0.13, 0.34, 0, 0, 0.16], // hips down, leaning, twist, side, hips tipped
  feet: [-0.25, 0.1, 0.24, -0.06], // right x z, left x z
  hand: [-0.2, 0.3, 0.36],
  dir: [0.25, 0.72, 0.62],
  elbow: [-0.8, -1, -0.3],
  left: [0.26, 0.22, 0.3],
};

export class Player {
  constructor(puppet, base) {
    this.pup = puppet;
    this.base = base; // the way they face
    this.k = (puppet.arm[0] + puppet.arm[1]) / 0.47;
    this.spot = new Track(3); // x, z, yaw
    this.air = new Track(1);
    this.body = new Track(5);
    this.stance = new Track(4);
    this.hand = new Track(3);
    this.dir = new Track(3);
    this.elbow = new Track(3);
    this.left = new Track(3);
    this.air.key(0, [0]);
  }
  out(v, yaw) {
    return v.applyAxisAngle(UP, yaw);
  }
  stand(t, x, z, yaw = 0, body = READY.body) {
    this.spot.key(t, [x, z, this.base + yaw]);
    this.body.key(t, body);
    this.stance.key(t, READY.feet);
  }
  arms(t, { hand = READY.hand, dir = READY.dir, elbow = READY.elbow, left = READY.left } = {}) {
    this.hand.key(t, hand);
    this.dir.key(t, dir);
    this.elbow.key(t, elbow);
    this.left.key(t, left);
  }
  // Where the hips are and how they are turned at a time.
  root(t) {
    const [x, z, yaw] = this.spot.at(t),
      [drop] = this.body.at(t),
      [air] = this.air.at(t);
    return { x, z, yaw, y: this.pup.hip * 0.985 - drop + air, air };
  }
  // The racket's middle meets the birdie at this place and moment.
  meet(t, c, dir, elbow, left) {
    const r = this.root(t),
      tw = this.body.at(t)[2],
      d = V(...dir).normalize(),
      g = V(c.x, c.y, c.z).sub(V(r.x, r.y, r.z)),
      yaw = r.yaw + tw * 0.8;
    this.out(g, -yaw);
    g.addScaledVector(d, -SPOT).multiplyScalar(1 / this.k);
    this.arms(t, { hand: g.toArray(), dir: d.toArray(), elbow, left });
  }
  over(t, c, { jump = 0, power = 0.5, early = 0.62 } = {}) {
    const k = this.k,
      b = this.base;
    const at = this.out(V(-0.2 * k, 0, 0.26 * k), b),
      x = c.x - at.x,
      z = c.z - at.z;
    const side = -1.05 - 0.2 * power;
    this.spot.key(t - early, [x + this.out(V(0, 0, -0.1), b).x, z + this.out(V(0, 0, -0.22), b).z, b + side]);
    this.spot.key(t - 0.2, [x, z + this.out(V(0, 0, -0.1), b).z, b + side * 0.8]);
    this.spot.key(t, [x, z, b + 0.1]);
    this.spot.key(t + 0.24, [x, z + this.out(V(0, 0, 0.2), b).z, b + 0.4]);
    this.body.key(t - early, [0.12, 0.05, -0.1, -0.1, 0.02]);
    this.body.key(t - 0.24, [jump ? 0.02 : 0.16, -0.2 - power * 0.18, -0.3, -0.2, -0.05]);
    this.body.key(t, [0.0, 0.12, 0.15, 0.22, 0.05]);
    this.body.key(t + 0.2, [0.1, 0.55 + power * 0.2, 0.35, 0.1, 0.2]);
    this.stance.key(t - early, [-0.2, -0.28, 0.16, 0.3]);
    this.stance.key(t - 0.05, [-0.14, -0.22, 0.16, 0.22]);
    this.stance.key(t + 0.3, [-0.16, 0.42, 0.2, -0.34]);
    if (jump) {
      this.air.key(t - 0.34, [0]);
      this.air.key(t - 0.02, [jump]);
      this.air.key(t + 0.3, [0]);
      this.body.key(t - 0.42, [0.3, 0.2, -0.2, -0.1, 0.1]);
      this.body.key(t + 0.36, [0.3, 0.6, 0.3, 0, 0.25]);
      this.stance.key(t - 0.05, [-0.2, -0.4, 0.2, 0.12]);
    }
    const up = [0.3, 0.86, 0.34];
    this.arms(t - early, {
      hand: [-0.3, 0.52, 0.02],
      dir: [0.15, 0.9, 0.1],
      elbow: [-1, -0.5, -0.4],
      left: [0.22, 0.62, 0.3],
    });
    this.arms(t - 0.28, { hand: [-0.34, 0.74, -0.16], dir: [0.25, 0.75, -0.55], elbow: [-1, 0.1, -0.6], left: up });
    this.arms(t - 0.11, {
      hand: [-0.3, 0.86, -0.12],
      dir: [0.1, -0.75, -0.7],
      elbow: [-0.6, 0.6, 0.5],
      left: [0.32, 0.6, 0.3],
    });
    this.meet(t, c, [0.12, 0.96, 0.24 + power * 0.1], [-0.9, 0.1, 0.4], [0.24, 0.24, 0.16]);
    this.arms(t + 0.09, {
      hand: [-0.06, 0.62, 0.62],
      dir: [0.15, -0.05, 1],
      elbow: [-1, 0.2, 0.2],
      left: [0.22, 0.18, 0.08],
    });
    this.arms(t + 0.25, {
      hand: [0.24, 0.12, 0.44],
      dir: [0.55, -0.75, 0.25],
      elbow: [-1, 0.1, 0.4],
      left: [0.3, 0.22, -0.08],
    });
    this.arms(t + 0.62);
  }
  // Down and forward on the right foot, and up under the birdie. aside: how far out to the side rather than ahead.
  low(t, c, { aside = 0, soft = false, turned = 0 } = {}) {
    const k = this.k,
      b = this.base,
      o = V(-0.3 - 0.5 * aside, 0, 0.98 - 0.72 * aside).multiplyScalar(0.8 + 0.2 * k),
      at = this.out(o, b + turned),
      x = c.x - at.x,
      z = c.z - at.z;
    this.spot.key(t, [x, z, b + turned - 0.15]);
    this.spot.key(t + 0.2, [x + at.x * 0.06, z + at.z * 0.06, b + turned]);
    this.body.key(t - 0.36, [0.16, 0.35, -0.15, 0, 0.15]);
    this.body.key(t, [0.34 * k, 0.5, -0.1, -0.25 * aside, 0.24]);
    this.body.key(t + 0.2, [0.36 * k, 0.4, 0.05, 0, 0.2]);
    const f = [-0.16 - 0.62 * aside, 0.62 - 0.5 * aside, 0.2 + 0.1 * aside, -0.62 + 0.5 * aside];
    this.stance.key(t - 0.4, READY.feet);
    this.stance.key(t - 0.06, f);
    this.stance.key(t + 0.24, f);
    this.arms(t - 0.36, { hand: [-0.36, 0.32, 0.36], dir: [-0.35, 0.5, 0.6], left: [0.34, 0.3, 0.1] });
    this.arms(
      t - 0.14,
      soft
        ? { hand: [-0.36, 0.1, 0.46], dir: [-0.6, 0.0, 0.7], left: [0.5, 0.3, -0.3] }
        : { hand: [-0.4, 0.16, 0.2], dir: [-0.6, -0.35, -0.35], left: [0.5, 0.3, -0.35] },
    );
    this.meet(t, c, [-0.35 - 0.7 * aside, -0.32, 0.85 - 0.45 * aside], [-0.7, -0.6, -0.5], [0.52, 0.32, -0.42]);
    this.arms(
      t + 0.15,
      soft
        ? { hand: [-0.3, 0.26, 0.52], dir: [-0.3, 0.3, 0.8], left: [0.46, 0.3, -0.3] }
        : { hand: [-0.08, 0.56, 0.56], dir: [0.3, 0.85, 0.3], left: [0.46, 0.3, -0.35] },
    );
    this.arms(t + 0.6);
  }
  start(t) {
    const r = this.root(t),
      s = this.stance.at(t);
    this.feet = {};
    for (const [sd, i] of [
      ['R', 0],
      ['L', 2],
    ]) {
      const p = this.out(V(s[i] * this.k, 0, s[i + 1] * this.k), r.yaw);
      this.feet[sd] = { p: V(r.x + p.x, this.pup.ankle, r.z + p.z), yaw: r.yaw + (sd === 'R' ? -0.3 : 0.3), go: null };
    }
    this.last = t;
  }
  want(sd, t) {
    const r = this.root(t),
      i = sd === 'R' ? 0 : 2,
      s = this.stance.at(t),
      p = this.out(V(s[i] * this.k, 0, s[i + 1] * this.k), r.yaw);
    return { x: r.x + p.x, z: r.z + p.z, yaw: r.yaw + (sd === 'R' ? -0.3 : 0.3), air: r.air };
  }
  step(t) {
    const A = this.pup.ankle,
      now = this.root(t),
      soon = this.root(t + 0.12),
      v = Math.hypot(soon.x - now.x, soon.z - now.z) / 0.12;
    if (now.air > 0.02) {
      // in the air both feet hang below
      for (const sd of ['R', 'L']) {
        const f = this.feet[sd],
          w = this.want(sd, t),
          k = 0.25;
        f.go = null;
        f.p.x += (w.x - f.p.x) * k;
        f.p.z += (w.z - f.p.z) * k;
        f.p.y = A + now.air * 0.92;
        f.yaw += (w.yaw - f.yaw) * k;
        f.tip = Math.min(0.7, now.air * 2.4);
      }
      return;
    }
    let busy = 0,
      worst = null;
    for (const sd of ['R', 'L']) {
      const f = this.feet[sd];
      if (f.go) {
        const g = f.go,
          u = clamp((t - g.t) / g.d, 0, 1),
          e = u * u * (3 - 2 * u);
        f.p.set(g.x + (g.to.x - g.x) * e, A + Math.sin(Math.PI * u) * g.up, g.z + (g.to.z - g.z) * e);
        f.yaw = g.yaw + (g.to.yaw - g.yaw) * e;
        f.tip =
          Math.sin(Math.PI * Math.min(1, u * 1.5)) * 0.5 * Math.min(1, g.up * 9) -
          Math.sin(Math.PI * Math.max(0, u * 2 - 1)) * 0.18;
        if (u >= 1) {
          f.go = null;
          f.tip = 0;
          f.p.y = A;
          this.landed = { sd, x: f.p.x, z: f.p.z, t, far: Math.hypot(g.to.x - g.x, g.to.z - g.z) };
        } else busy++;
      } else {
        f.p.y = A;
        f.tip = 0;
        const w = this.want(sd, t + 0.14),
          e = Math.hypot(w.x - f.p.x, w.z - f.p.z) + Math.abs(w.yaw - f.yaw) * 0.12;
        if (e > (v > 0.5 ? 0.13 : 0.1) && (!worst || e > worst.e)) worst = { sd, e };
      }
    }
    const other = worst && this.feet[worst.sd === 'R' ? 'L' : 'R'].go;
    if (worst && (!busy || (v > 1.6 && other && (t - other.t) / other.d > 0.62))) {
      const f = this.feet[worst.sd],
        d = clamp(0.3 - v * 0.035, 0.16, 0.27) * (worst.e > 0.7 ? 1.15 : 1),
        to = this.want(worst.sd, t + d + 0.05);
      f.go = { t, d, x: f.p.x, z: f.p.z, yaw: f.yaw, to, up: clamp(worst.e * 0.16, 0.025, 0.13) };
    }
  }
  update(t, dt, look) {
    if (!this.feet || t < this.last) this.start(t);
    for (let q = this.last; q < t - 1e-6; q += 1 / 120) this.step(Math.min(t, q + 1 / 120));
    this.last = t;
    const r = this.root(t),
      [, lean, twist, side, pitch] = this.body.at(t),
      k = this.k,
      yaw = r.yaw + twist * 0.8,
      o = V(r.x, r.y, r.z),
      put = a => this.out(V(...a).multiplyScalar(k), yaw).add(o),
      way = a => this.out(V(...a), yaw).normalize(),
      breath = Math.sin(t * 2.1 + this.base) * 0.006;
    // stand no higher than the legs reach
    this.pup.pose(
      { x: r.x, z: r.z, y: r.y + breath, yaw: r.yaw, pitch, roll: 0, twist, lean, side, feet: this.feet, grip: put(this.hand.at(t)), dir: way(this.dir.at(t)), elbow: way(this.elbow.at(t)), left: put(this.left.at(t)), leftElbow: way([0.7, -0.9, -0.5]), look },
      dt,
    ); // prettier-ignore
  }
}
