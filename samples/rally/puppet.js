// A body moved by what it wants: where the hips are, where each foot stands, where the hand and the racket are, what the eyes follow.
// The joints in between are worked out from that. Bones rest in the pose they were made in, all turned the same way as the world.
import * as THREE from 'three';
import { load, material, shadowOf } from '../people/look.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  Q = () => new THREE.Quaternion(),
  UP = V(0, 1, 0);
const clamp = THREE.MathUtils.clamp,
  X = V(1, 0, 0),
  Z = V(0, 0, 1);
const turn = (axis, a) => Q().setFromAxisAngle(axis, a);
const m4 = new THREE.Matrix4();
// The turn that takes one direction (and which side is up) to another.
function frame(dir, n) {
  const x = dir.clone().normalize(),
    z = n.clone().addScaledVector(x, -n.dot(x)).normalize(),
    y = V().crossVectors(z, x);
  return Q().setFromRotationMatrix(m4.makeBasis(x, y, z));
}

export const SPOT = 0.495; // from the hand to the middle of the strings

export class Puppet {
  constructor(who) {
    this.name = who.name;
    this.tall = who.tall;
    this.bones = who.bones.map(b => ({ ...b, h: V(...b.at) }));
    this.i = Object.fromEntries(who.bones.map((b, i) => [b.name, i]));
    for (const b of this.bones) b.up = b.parent ? this.i[b.parent] : -1;
    this.g = this.bones.map(Q);
    this.p = this.bones.map(b => b.h.clone());
    this.mats = Array.from({ length: 32 }, () => new THREE.Matrix4());
    this.grip = { at: V(...who.grip.at), up: V(...who.grip.up) };
    const h = n => this.bones[this.i[n]].h,
      far = (a, b) => h(a).distanceTo(h(b));
    this.h = h;
    this.arm = [far('upperarm01.R', 'lowerarm01.R'), far('lowerarm01.R', 'wrist.R')];
    this.leg = [far('upperleg01.R', 'lowerleg01.R'), far('lowerleg01.R', 'foot.R')];
    this.hip = h('root').y;
    this.ankle = h('foot.R').y;
    this.eye = V(...who.eye);
    this.tail =
      this.i.tail1 !== undefined ? [V(), V()].map((_, k) => ({ p: h(k ? 'tail2' : 'tail1').clone(), v: V() })) : null;
    this.group = new THREE.Group();
    const skin = Math.random(),
      dark = shadowOf(this.mats);
    for (const p of who.parts) {
      const m = new THREE.Mesh(p.geo, material(p.kind, p.kind === 'skin' ? skin : undefined, this.mats));
      m.frustumCulled = false;
      m.userData.dark = dark;
      if (p.kind === 'ink') m.layers.set(1);
      this.group.add(m);
    }
  }
  static async from(name) {
    return new Puppet((await load(`../people/data/${name}-moving`))[0]);
  }
  // Turns a bone: q in the world. Its place follows from its parent.
  set(name, q) {
    const i = this.i[name],
      b = this.bones[i];
    this.g[i].copy(q);
    if (b.up >= 0) this.p[i].copy(b.h).sub(this.bones[b.up].h).applyQuaternion(this.g[b.up]).add(this.p[b.up]);
    return this.p[i];
  }
  with(name, parent, r = null) {
    const q = this.g[this.i[parent]].clone();
    return this.set(name, r ? q.multiply(r) : q);
  }
  // Two bones reaching for a place, bending towards a hint. Returns where the end came to.
  reach(a, b, end, target, hint, [la, lb], restHint) {
    const S = this.p[this.i[a]],
      h = this.h,
      d = target.clone().sub(S),
      L = clamp(d.length(), Math.abs(la - lb) + 0.02, (la + lb) * 0.998);
    d.normalize();
    const p = hint.clone().addScaledVector(d, -hint.dot(d)).normalize(),
      c = clamp((la * la + L * L - lb * lb) / (2 * la * L), -1, 1),
      E = S.clone()
        .addScaledVector(d, la * c)
        .addScaledVector(p, la * Math.sqrt(1 - c * c)),
      W = S.clone().addScaledVector(d, L),
      N = V().crossVectors(p, d);
    const u0 = h(b).clone().sub(h(a)),
      f0 = h(end).clone().sub(h(b)),
      N0 = restHint ? V().crossVectors(restHint, u0) : V().crossVectors(u0, f0);
    this.g[this.i[a]].copy(frame(E.clone().sub(S), N).multiply(frame(u0, N0).invert()));
    this.set(b, frame(W.clone().sub(E), N).multiply(frame(f0, N0).invert()));
    return W;
  }
  // s: hips {x, y, z, yaw, pitch, roll}, chest {twist, lean, side}, feet, grip, dir, elbow, left, leftElbow, look
  pose(s, dt) {
    const { i, g, p, h } = this;
    p[0].set(s.x, s.y, s.z);
    g[0].copy(turn(UP, s.yaw)).multiply(turn(X, s.pitch)).multiply(turn(Z, s.roll));
    const chest = turn(UP, s.twist).multiply(turn(X, s.lean)).multiply(turn(Z, s.side));
    let up = 'root';
    for (const [b, k] of [
      ['spine05', 0.08],
      ['spine04', 0.2],
      ['spine03', 0.24],
      ['spine02', 0.26],
      ['spine01', 0.22],
    ]) {
      this.with(b, up, Q().slerp(chest, k));
      up = b;
    }
    // eyes on the birdie, as far as a neck allows
    const top = g[i.spine01],
      to = s.look
        .clone()
        .sub(V(0, 0.24, 0).applyQuaternion(top).add(p[i.spine01]))
        .applyQuaternion(top.clone().invert())
        .normalize(),
      yaw = clamp(Math.atan2(to.x, to.z), -1.15, 1.15),
      nod = clamp(-Math.asin(clamp(to.y, -1, 1)), -0.85, 0.6);
    this.see ??= { yaw, nod };
    const ease = 1 - Math.exp(-dt * 14);
    this.see.yaw += (yaw - this.see.yaw) * ease;
    this.see.nod += (nod - this.see.nod) * ease;
    const half = turn(UP, this.see.yaw / 2).multiply(turn(X, this.see.nod / 2));
    this.with('neck01', 'spine01', half);
    this.with('head', 'neck01', half);
    // arms
    for (const sd of ['L', 'R']) {
      const sg = sd === 'L' ? 1 : -1,
        right = sd === 'R',
        aim = right ? s.grip : s.left,
        n = b => `${b}.${sd}`,
        lift = clamp((aim.y - p[i.spine01].y) / 0.6, -0.15, 1);
      this.with(n('clavicle'), 'spine01', turn(Z, sg * lift * 0.42));
      this.with(n('upperarm01'), n('clavicle'));
      const hint = right ? s.elbow : s.leftElbow;
      let q = null,
        want = aim.clone();
      // the hand turns so that the racket points where it should; the arm then has to bring the hand there
      for (let k = 0; k < (right ? 4 : 1); k++) {
        if (q) want.copy(aim).sub(this.grip.at.clone().sub(h('wrist.R')).applyQuaternion(q));
        this.reach(n('upperarm01'), n('lowerarm01'), n('wrist'), want, hint, this.arm);
        q = g[i[n('lowerarm01')]].clone();
        if (right) q.premultiply(Q().setFromUnitVectors(this.grip.up.clone().applyQuaternion(q).normalize(), s.dir));
      }
      const fore = g[i[n('lowerarm01')]],
        axis = h(n('wrist'))
          .clone()
          .sub(h(n('lowerarm01')))
          .normalize(),
        rel = fore.clone().invert().multiply(q),
        tw = Q().set(
          ...axis
            .clone()
            .multiplyScalar(V(rel.x, rel.y, rel.z).dot(axis))
            .toArray(),
          rel.w,
        );
      if (tw.lengthSq() > 1e-6) tw.normalize();
      else tw.identity();
      this.with(n('lowerarm02'), n('lowerarm01'), Q().slerp(tw, 0.55));
      // the wrist hangs on the forearm itself
      g[i[n('wrist')]].copy(q);
      p[i[n('wrist')]].copy(axis).multiplyScalar(this.arm[1]).applyQuaternion(fore).add(p[i[n('lowerarm01')]]);
      this.with(n('palm'), n('wrist'));
    }
    // legs
    for (const sd of ['L', 'R']) {
      const n = b => `${b}.${sd}`,
        f = s.feet[sd];
      this.with(n('upperleg01'), 'root');
      const H = p[i[n('upperleg01')]],
        reach = (this.leg[0] + this.leg[1]) * 0.995,
        toe = h(n('toe'))
          .clone()
          .sub(h(n('foot'))),
        flat = turn(UP, f.yaw);
      // if the leg is too short, the heel comes up and the foot stands on its toes
      let tip = f.tip ?? 0,
        q,
        A;
      const stand = toe.clone().applyQuaternion(flat).add(f.p);
      for (let k = 0; k < 14; k++) {
        q = flat.clone().multiply(turn(X, tip));
        A = stand.clone().sub(toe.clone().applyQuaternion(q));
        if (A.distanceTo(H) <= reach || tip > 1.15) break;
        tip += 0.09;
      }
      const fwd = V(0, 0, 1)
        .applyQuaternion(turn(UP, f.yaw))
        .multiplyScalar(0.7)
        .add(V(0, 0, 1).applyQuaternion(g[0]));
      this.reach(n('upperleg01'), n('lowerleg01'), n('foot'), A, fwd, this.leg, Z);
      this.set(n('foot'), q);
      this.with(n('toe'), n('foot'));
    }
    if (this.tail) this.swing(dt);
    for (let k = 0; k < this.bones.length; k++)
      this.mats[k]
        .makeRotationFromQuaternion(g[k])
        .setPosition(this.bones[k].h.clone().negate().applyQuaternion(g[k]).add(p[k]));
  }
  // The ponytail: two weights on strings.
  swing(dt) {
    const { i, h, g } = this,
      root = this.with('tail1', 'head'),
      ends = [h('tail2').clone().sub(h('tail1')), V(0, -0.16, 0.02)],
      back = V(0, 0, -1).applyQuaternion(g[i.head]);
    let from = root;
    const steps = Math.max(1, Math.ceil(dt / 0.008));
    for (let k = 0; k < 2; k++) {
      const T = this.tail[k],
        len = ends[k].length();
      if (T.p.distanceTo(from) > 1) T.p.copy(from).y -= len;
      for (let n = 0; n < steps; n++) {
        const e = Math.min(0.033, dt) / steps;
        T.v.y -= 14 * e;
        T.v.addScaledVector(back, (k ? 1.5 : 5) * e).multiplyScalar(Math.exp(-e * 4));
        const was = T.p.clone();
        T.p.addScaledVector(T.v, e).sub(from).setLength(len).add(from);
        // it lies against the back of the head and neck, never in them
        const d = T.p.clone().sub(from).dot(back);
        if (d < 0.03) T.p.addScaledVector(back, 0.03 - d);
        if (e > 0) T.v.copy(T.p).sub(was).divideScalar(e).clampLength(0, 9);
      }
      const now = T.p.clone().sub(from).normalize(),
        q = g[i.head].clone(),
        rest = ends[k].clone().normalize().applyQuaternion(q);
      this.g[i[k ? 'tail2' : 'tail1']].copy(q.premultiply(Q().setFromUnitVectors(rest, now)));
      if (!k) from = this.with('tail2', 'tail1').clone();
    }
  }
  spot() {
    const w = this.i['wrist.R'];
    return this.grip.at
      .clone()
      .addScaledVector(this.grip.up, SPOT)
      .sub(this.h('wrist.R'))
      .applyQuaternion(this.g[w])
      .add(this.p[w]);
  }
}
