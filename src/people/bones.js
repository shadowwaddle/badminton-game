// What the pose moves, and how the skin hangs on it. The match places 21 bones (Character.update); a body has more places that give:
// a shoulder and a groin turn half-way between the bones on either side, and a forearm turns bit by bit from the elbow to the hand.
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const BONES = [
  'Hips',
  'Spine',
  'Neck',
  'Head',
  'Ponytail',
  'LeftArm',
  'LeftForeArm',
  'LeftHand',
  'RightArm',
  'RightForeArm',
  'RightHand',
  'LeftUpLeg',
  'LeftLeg',
  'LeftFoot',
  'RightUpLeg',
  'RightLeg',
  'RightFoot',
  // half-way between the bones on either side, so that a deep bend keeps its thickness
  'LeftElbow',
  'RightElbow',
  'LeftKnee',
  'RightKnee',
];
const STEPS = 4, // pieces of a forearm that turn on their own
  MORE = ['Left', 'Right'].flatMap(s => [
    `${s}Shoulder`,
    `${s}Groin`,
    ...Array.from({ length: STEPS }, (_, i) => `${s}Fore${i}`),
  ]);
export const ALL = [...BONES, ...MORE],
  B = Object.fromEntries(ALL.map((b, i) => [b, i]));

// Shares of the 21 bones, handed on to the places in between. Kept with the file: every figure of that sex uses the same.
export function hang(file, J) {
  if (file.hung) return file.hung;
  const { p, si, sw } = file.arrays,
    n = p.length / 3,
    out = { si: new Uint8Array(n * 4), sw: new Uint8Array(n * 4) },
    w = new Float32Array(ALL.length),
    fore = ['Left', 'Right'].map(s => {
      const a = V(...J[`${s}ForeArm`]),
        d = V(...J[`${s}Hand`]).sub(a);
      return { a, d: d.divideScalar(d.lengthSq()), i: B[`${s}ForeArm`], to: B[`${s}Fore0`] };
    }),
    caps = ['Left', 'Right'].map(s => {
      const a = V(...J[`${s}Arm`]),
        d = V(...J[`${s}ForeArm`]).sub(a);
      return { a, d: d.divideScalar(d.lengthSq()), i: B[`${s}Arm`], to: B[`${s}Shoulder`] };
    }),
    halves = ['Left', 'Right'].flatMap(s => [
      [B.Spine, B[`${s}Arm`], B[`${s}Shoulder`]],
      [B.Hips, B[`${s}UpLeg`], B[`${s}Groin`]],
    ]);
  for (let v = 0; v < n; v++) {
    w.fill(0);
    for (let i = v * 4; i < v * 4 + 4; i++) w[si[i]] += sw[i] / 255;
    for (const [a, b, mid] of halves) {
      const both = Math.min(w[a], w[b]);
      if (both < 0.004) continue;
      ((w[a] -= both), (w[b] -= both), (w[mid] += 2 * both));
    }
    // the round of the shoulder goes half with the arm, half with the shoulder blade
    for (const { a, d, i, to } of caps)
      if (w[i]) {
        const t = (p[v * 3] * 1e-4 - a.x) * d.x + (p[v * 3 + 1] * 1e-4 - a.y) * d.y + (p[v * 3 + 2] * 1e-4 - a.z) * d.z,
          k = Math.max(0, Math.min(1, (0.42 - t) / 0.5)),
          some = w[i] * 0.75 * k * k * (3 - 2 * k);
        ((w[i] -= some), (w[to] += some));
      }
    for (const { a, d, i, to } of fore)
      if (w[i]) {
        const t =
            ((p[v * 3] * 1e-4 - a.x) * d.x + (p[v * 3 + 1] * 1e-4 - a.y) * d.y + (p[v * 3 + 2] * 1e-4 - a.z) * d.z) *
            (STEPS - 1),
          k = Math.max(0, Math.min(STEPS - 1, t)),
          f = Math.min(STEPS - 2, Math.floor(k));
        ((w[to + f] += w[i] * (f + 1 - k)), (w[to + f + 1] += w[i] * (k - f)), (w[i] = 0));
      }
    let left = 255,
      total = 0;
    const four = [0, 1, 2, 3].map(() => {
      let m = 0;
      for (let i = 1; i < w.length; i++) if (w[i] > w[m]) m = i;
      const x = w[m];
      w[m] = 0;
      total += x;
      return [m, x];
    });
    for (let i = 3; i >= 0; i--) {
      const x = i ? Math.round((four[i][1] / total) * 255) : left;
      ((out.si[v * 4 + i] = four[i][0]), (out.sw[v * 4 + i] = x), (left -= x));
    }
  }
  return (file.hung = out);
}

// The body as it was made, told like a pose of the match: with this, Character.update gives the places its bones rest at.
export function atRest(J) {
  const p = n => V(...J[n]),
    pair = n => [p(`Left${n}`), p(`Right${n}`)],
    mid = ([a, b]) => a.clone().lerp(b, 0.5),
    fwd = V(0, 0, 1),
    hips = pair('UpLeg'),
    shoulders = pair('Arm'),
    elbows = pair('ForeArm'),
    chest = mid(shoulders),
    head = chest.clone().add(V(0, 0.3, 0.05));
  return {
    hip: mid(hips),
    chest,
    head,
    hips,
    shoulders,
    knees: pair('Leg'),
    feet: pair('Foot').map(a => a.add(V(0, -0.019, -0.012))),
    elbows,
    hands: pair('Hand').map((h, i) => h.addScaledVector(h.clone().sub(elbows[i]).normalize(), 0.055)),
    racket: V(0, 1, 0),
    fwd,
    hipFwd: fwd,
    toes: [fwd, fwd],
    look: head.clone().add(V(0, 0, 3)),
  };
}
// How the closed hand sits on the handle, which lies slantwise in it: g from the body's file. s: 1 the left hand, -1 the right.
export const SLANT = 0.72;
export function fistAt(g, s) {
  const y = V(...g.along)
      .multiplyScalar(Math.cos(SLANT))
      .addScaledVector(V(...g.tips), Math.sin(SLANT))
      .normalize(),
    x = V(...g.tips).multiplyScalar(s);
  x.addScaledVector(y, -x.dot(y)).normalize();
  return new THREE.Matrix4()
    .makeBasis(x, y, V().crossVectors(x, y))
    .setPosition(V(...g.at).addScaledVector(x, -0.055 * s));
}

const turnOf = (m, q) => {
  // only the turn of a bone, without its stretch
  const e = m.elements,
    c = [0, 4, 8].map(i => V(e[i], e[i + 1], e[i + 2]).normalize());
  return q.setFromRotationMatrix(T.makeBasis(...c));
};
const T = new THREE.Matrix4(),
  T2 = new THREE.Matrix4(),
  Q = () => new THREE.Quaternion(),
  ONE = V(1, 1, 1);

export class Rest {
  // binds: the matrices of the 21 bones at rest. knot: where a tail of hair is tied.
  constructor(J, binds, knot) {
    this.J = Object.fromEntries(Object.entries(J).map(([k, p]) => [k, V(...p)]));
    this.back = ALL.map((_, i) => (binds[i] ? binds[i].clone().invert() : new THREE.Matrix4()));
    this.turned = BONES.map((_, i) => turnOf(binds[i], Q()).invert());
    this.back[B.Ponytail].identity(); // settle() places it whole
    this.knot = V(...(knot ?? [0, 1.7, -0.1]));
  }
  // How far bone b has turned from its rest, and where it takes a point of the body.
  turn = (bones, b) => turnOf(bones[B[b]].matrixWorld, Q()).multiply(this.turned[B[b]]);
  move = (bones, b, p) => p.clone().applyMatrix4(T.multiplyMatrices(bones[B[b]].matrixWorld, this.back[B[b]]));
  // The places in between, once the 21 bones stand. k: how tall
  // calm: 0 to 1 for each arm that hangs. The body was made with its arms out, so all of the shoulder and its sleeve would bunch up on top.
  settle(bones, k, calm = NONE) {
    const { J } = this,
      set = (name, at, q, from, size = ONE) =>
        bones[B[name]].matrixWorld
          .compose(at, q, V().copy(size).multiplyScalar(k))
          .multiply(T2.makeTranslation(-from.x, -from.y, -from.z)),
      spine = this.turn(bones, 'Spine'),
      hips = this.turn(bones, 'Hips');
    for (const s of ['Left', 'Right']) {
      const thin = calm[s === 'Left' ? 0 : 1],
        arm = this.turn(bones, `${s}Arm`),
        leg = this.turn(bones, `${s}UpLeg`),
        A = J[`${s}Arm`],
        U = J[`${s}UpLeg`],
        E = J[`${s}ForeArm`],
        H = J[`${s}Hand`];
      // shoulder blade and collar bone go along: up with a raised arm, down and in with a hanging one
      const way = E.clone().sub(A).normalize(),
        lift = way.clone().applyQuaternion(spine.clone().invert().multiply(arm)).y - way.y,
        shift = V(A.x < 0 ? -1 : 1, 0, 0)
          .multiplyScalar(lift < 0 ? 0.05 * lift : -0.006 * lift)
          .add(V(0, lift < 0 ? 0.04 * lift : 0.026 * lift, 0))
          .multiplyScalar(k)
          .applyQuaternion(spine);
      set(
        `${s}Shoulder`,
        this.move(bones, `${s}Arm`, A).add(shift),
        spine.clone().slerp(arm, 0.5),
        A,
        V(1 - 0.1 * thin, 1 - 0.2 * thin, 1 - 0.14 * thin),
      );
      set(`${s}Groin`, this.move(bones, `${s}UpLeg`, U), hips.clone().slerp(leg, 0.5), U);
      // the forearm goes from the elbow to where the hand really begins, and turns with it bit by bit
      const elbow = this.move(bones, `${s}ForeArm`, E),
        wrist = this.move(bones, `${s}Hand`, H),
        axis = H.clone().sub(E),
        long = axis.length(),
        to = wrist.clone().sub(elbow),
        far = to.length();
      axis.divideScalar(long);
      const fore = this.turn(bones, `${s}ForeArm`),
        aimed = Q()
          .setFromUnitVectors(axis.clone().applyQuaternion(fore), to.divideScalar(far || 1))
          .multiply(fore),
        rel = aimed
          .clone()
          .invert()
          .multiply(this.turn(bones, `${s}Hand`)),
        d = rel.x * axis.x + rel.y * axis.y + rel.z * axis.z;
      let twist = 2 * Math.atan2(d, rel.w);
      if (twist > Math.PI) twist -= 2 * Math.PI;
      if (twist < -Math.PI) twist += 2 * Math.PI;
      // never the other way round from one frame to the next
      const was = (this.twist ??= {})[s] ?? twist;
      while (twist - was > Math.PI) twist -= 2 * Math.PI;
      while (twist - was < -Math.PI) twist += 2 * Math.PI;
      if (Math.abs(twist) > 1.35 * Math.PI) twist -= Math.sign(twist) * 2 * Math.PI;
      this.twist[s] = twist;
      const stretch = far / k / long;
      for (let i = 0; i < STEPS; i++) {
        const q = aimed.clone().multiply(Q().setFromAxisAngle(axis, (twist * i) / (STEPS - 1))),
          m = bones[B[`${s}Fore${i}`]].matrixWorld;
        // stretched along the arm only: turn the arm to x, stretch, turn back
        const lay = Q().setFromUnitVectors(axis, X);
        m.compose(elbow, q.clone().multiply(lay.clone().invert()), V(stretch, 1, 1).multiplyScalar(k))
          .multiply(T2.makeRotationFromQuaternion(lay))
          .multiply(T2.makeTranslation(-E.x, -E.y, -E.z));
      }
    }
    // a tail swings from where it is tied
    const tail = this.turn(bones, 'Ponytail'),
      size = bones[B.Head].matrixWorld.getMaxScaleOnAxis() / k;
    set('Ponytail', this.move(bones, 'Head', this.knot), tail, this.knot, V(size, size, size));
  }
}
const X = V(1, 0, 0),
  NONE = [0, 0];
