// The retro pixel person, kept as it was for this scene only: the game itself draws its people with src/people/.
// The body on screen. Retro shapes (art/retro-players) with their hard corners eased, finely painted, and moved by the joints that makePose works out.
// Every bone is placed straight in the world, so hands, feet and racket are exactly where the match says they are.
import * as THREE from 'three';
import models from '../../../src/models/players.js';
import { tint, merge, turned, place } from '../../../src/shapes.js';
import { cloth, relief } from './surface.js';
import { skinSheet } from './skin.js';
import { buildHead } from './head.js';
import { skirt, collar, wrists } from './wear.js';
import { buildBody, buildOf, weave, wristAt, step } from './body.js';
import { PARTS } from '../../../src/looks.js';
const MIRRORED = 1; // layer of the things a floor reflects

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  UP = V(0, 1, 0),
  HEAD = 0.55; // hand to middle of the strings
const BONES = [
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
  ],
  B = Object.fromEntries(BONES.map((b, i) => [b, i]));
const REST = {
  Hips: [0, 0.925, 0],
  Spine: [0, 0.945, 0],
  Neck: [0, 1.465, 0],
  Head: [0, 1.535, 0.01],
  Ponytail: [0, 1.785, -0.135],
  LeftArm: [0.205, 1.395, 0],
  LeftForeArm: [0.485, 1.395, 0],
  LeftHand: [0.765, 1.395, 0],
  RightArm: [-0.205, 1.395, 0],
  RightForeArm: [-0.485, 1.395, 0],
  RightHand: [-0.765, 1.395, 0],
  LeftUpLeg: [0.095, 0.895, 0],
  LeftLeg: [0.095, 0.475, 0],
  LeftFoot: [0.095, 0.055, 0],
  RightUpLeg: [-0.095, 0.895, 0],
  RightLeg: [-0.095, 0.475, 0],
  RightFoot: [-0.095, 0.055, 0],
};
for (const s of ['Left', 'Right']) {
  REST[`${s}Elbow`] = REST[`${s}ForeArm`];
  REST[`${s}Knee`] = REST[`${s}Leg`];
}
// How much each bone moves a point of the hands, the shoes and what is worn over the body; body.js knows it for the rest.
function weigh(part, x, y, u, v) {
  if (u < 48 && v >= 96) {
    // skirt: hangs from the hips at the waist, follows the thighs at the hem
    const k = 0.88 * step(0.93, 0.74, y),
      l = step(-0.13, 0.13, x);
    return { Hips: 1 - k, LeftUpLeg: k * l, RightUpLeg: k * (1 - l) };
  }
  if (/Foot$/.test(part)) {
    const k = 0.35 + 0.65 * step(0.06, 0.12, y);
    return { [part]: 1 - k, [part.replace('Foot', 'Leg')]: k };
  }
  return { [part]: 1 };
}

const T1 = V();
const shapes = {},
  PAINT = ['height', 'gaze', 'brows', 'beard', 'mark', 'eyewear', 'pattern'];
function shape(k) {
  // everything that changes the shape; the rest is paint
  const id = JSON.stringify([
    !!k.skirt,
    !!k.woman,
    k.headband !== null,
    ...Object.keys(PARTS)
      .filter(p => !PAINT.includes(p))
      .map(p => k[p]),
  ]);
  if (shapes[id]) return shapes[id];
  // trying on hairstyles must not fill the memory: forget the oldest that nobody is wearing
  for (const old of Object.keys(shapes))
    if (Object.keys(shapes).length > 5 && !shapes[old].userData.worn) {
      shapes[old].dispose();
      delete shapes[old];
    }
  const pos = [],
    nor = [],
    uv = [],
    si = [],
    sw = [],
    index = [];
  const point = (p, n, u, v, weights) => {
    const w = Object.entries(weights)
        .filter(([, x]) => x > 0.004)
        .sort((x, y) => y[1] - x[1])
        .slice(0, 4),
      total = w.reduce((s, [, x]) => s + x, 0);
    pos.push(p.x, p.y, p.z);
    nor.push(n.x, n.y, n.z);
    uv.push(u / 128, v / 128);
    for (let i = 0; i < 4; i++) {
      si.push(w[i] ? B[w[i][0]] : 0);
      sw.push(w[i] ? w[i][1] / total : 0);
    }
    return pos.length / 3 - 1;
  };
  // points given one triangle after another: each is kept once
  const kept = new Map();
  const soup = (list, weights, move) => {
    for (const q of list) {
      const [p, n, u, v] = q,
        was = kept.get(p);
      let i = was?.find(([, a, b]) => a === u && b === v)?.[0];
      if (i === undefined) {
        i = point(move ? move(p) : p, n, u, v, weights(q));
        if (was) was.push([i, u, v]);
        else kept.set(p, [[i, u, v]]);
      }
      index.push(i);
    }
  };
  const add = (model, keep) => {
    const { bones, position: p, normal: n, uv: t, part, index: from } = models[model];
    const at = i => ({
      p: V(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]).multiplyScalar(1e-4),
      n: V(n[i * 3], n[i * 3 + 1], n[i * 3 + 2]).normalize(),
      u: t[i * 2] / 10,
      v: t[i * 2 + 1] / 10,
    });
    for (let f = 0; f < from.length; f += 3) {
      const name = bones[part[from[f]]];
      if (!keep(name)) continue;
      const c = [0, 1, 2].map(i => at(from[f + i]));
      // Curved triangle (PN): the outline becomes round, the corners stay just crisp enough to look retro.
      const e = (i, j) =>
        c[i].p
          .clone()
          .multiplyScalar(2)
          .add(c[j].p)
          .addScaledVector(c[i].n, -c[j].p.clone().sub(c[i].p).dot(c[i].n))
          .divideScalar(3);
      const b210 = e(0, 1),
        b120 = e(1, 0),
        b021 = e(1, 2),
        b012 = e(2, 1),
        b102 = e(2, 0),
        b201 = e(0, 2),
        E = V().add(b210).add(b120).add(b021).add(b012).add(b102).add(b201).divideScalar(6),
        mid = V().add(c[0].p).add(c[1].p).add(c[2].p).divideScalar(3),
        b111 = E.clone().multiplyScalar(1.5).addScaledVector(mid, -0.5);
      const N = 2,
        grid = [];
      for (let i = 0; i <= N; i++)
        for (let j = 0; j <= N - i; j++) {
          const s = 1 - (i + j) / N,
            a = i / N,
            d = j / N,
            flat = V().addScaledVector(c[0].p, s).addScaledVector(c[1].p, a).addScaledVector(c[2].p, d),
            round = V()
              .addScaledVector(c[0].p, s ** 3)
              .addScaledVector(c[1].p, a ** 3)
              .addScaledVector(c[2].p, d ** 3)
              .addScaledVector(b210, 3 * s * s * a)
              .addScaledVector(b120, 3 * s * a * a)
              .addScaledVector(b021, 3 * a * a * d)
              .addScaledVector(b012, 3 * a * d * d)
              .addScaledVector(b102, 3 * s * d * d)
              .addScaledVector(b201, 3 * s * s * d)
              .addScaledVector(b111, 6 * s * a * d);
          const q = {
            p: flat.lerp(round, 0.85),
            n: V().addScaledVector(c[0].n, s).addScaledVector(c[1].n, a).addScaledVector(c[2].n, d).normalize(),
            u: s * c[0].u + a * c[1].u + d * c[2].u,
            v: s * c[0].v + a * c[1].v + d * c[2].v,
          };
          grid.push(q);
        }
      const row = i => i * (N + 1) - (i * (i - 1)) / 2,
        id = grid.map(q => point(q.p, q.n, q.u, q.v, weigh(name, q.p.x, q.p.y, q.u, q.v)));
      for (let i = 0; i < N; i++)
        for (let j = 0; j < N - i; j++) {
          const o = id[row(i) + j],
            x = id[row(i + 1) + j],
            y = id[row(i) + j + 1];
          index.push(o, x, y);
          if (j < N - i - 1) index.push(x, id[row(i + 1) + j + 1], y);
        }
    }
  };
  add('blue', b => /Hand$|Foot$/.test(b));
  for (const part of buildBody(k)) weave(part, point, (a, b, c) => index.push(a, b, c));
  const size = buildOf(k),
    worn =
      name =>
      ([p, , u, v]) =>
        weigh(name, p.x, p.y, u, v);
  if (k.skirt) soup(skirt(k), worn('Hips'), p => p.clone().multiply(T1.set(size.hip * 0.97, 1, size.hip)));
  soup(collar(k), worn('Neck'), p => p.clone().multiply(T1.set(size.neck, 1, size.neck)));
  for (const [name, list] of wrists(k, a => wristAt(k, a))) soup(list, worn(name));
  soup(buildHead(k), q => ({ [q[4]]: 1 }));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  g.setIndex(index);
  g.userData.shared = true; // several players wear the same shape
  g.userData.worn = 0;
  return (shapes[id] = g);
}

let strings;
function racket(k) {
  const dark = 0x1c1a26,
    frame = 0xf4f1ff,
    [paintA, paintB] = k.racket ?? [k.shirt, k.trim ?? 0xf4f1ea],
    trim = paintB,
    hoop = tint(new THREE.TorusGeometry(0.119, 0.0078, 10, 56), trim),
    c = hoop.attributes.color,
    q = new THREE.Color(paintA),
    p = hoop.attributes.position;
  for (let i = 0; i < p.count; i += 3)
    if (p.getY(i) > -0.06) for (let j = 0; j < 3; j++) q.toArray(c.array, (i + j) * 3);
  const wrap = [];
  for (let i = 0; i < 9; i++)
    wrap.push([0.0165, -0.075 + i * 0.022, i % 2 ? 0x343044 : dark], [0.0172, -0.064 + i * 0.022]); // grip tape
  const m = new THREE.Mesh(
    merge([
      turned(
        [
          [0.013, -0.085, dark],
          [0.0195, -0.08, paintA],
          [0.0185, -0.072],
          ...wrap,
          [0.012, 0.13, paintA],
          [0.0052, 0.17, frame],
          [0.0045, 0.38],
          [0.0085, 0.405, trim],
          [0.0085, 0.43],
        ],
        18,
      ),
      place(hoop, 0, HEAD, 0, 0.84, 1.07, 1),
    ]),
    cloth(null, { side: THREE.DoubleSide, kind: 'hard' }),
  );
  m.castShadow = true;
  if (!strings) {
    const e = document.createElement('canvas');
    e.width = e.height = 128;
    const g = e.getContext('2d');
    g.fillStyle = '#ffffff16';
    g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#ffffffd0';
    for (let i = 3; i < 128; i += 9) {
      g.fillRect(i, 0, 1.6, 128);
      g.fillRect(0, i, 128, 1.6);
    }
    strings = new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(e),
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    strings.userData.shared = true;
  }
  m.add(new THREE.Mesh(new THREE.CircleGeometry(0.115, 40).scale(0.84, 1.07, 1).translate(0, HEAD, 0), strings));
  return m;
}

const X = V(),
  Y = V(),
  Z = V(),
  M = new THREE.Matrix4(),
  BACK = new THREE.Matrix4(),
  T2 = V(),
  Q = new THREE.Quaternion(),
  Q2 = new THREE.Quaternion();
const HEAD_SIZE = 1.09; // heads a little larger than life, as they are drawn
export const OUTLINE = new THREE.MeshBasicMaterial({ color: 0x140a16, side: THREE.BackSide });
OUTLINE.userData.shared = true;
OUTLINE.onBeforeCompile = q => {
  q.vertexShader = q.vertexShader.replace(
    '#include <project_vertex>',
    `float away = length((modelViewMatrix * vec4(transformed, 1.)).xyz);
  transformed += normalize(objectNormal) * clamp(away * .00125, .0016, .0085);
  #include <project_vertex>`,
  );
};
export class Character {
  constructor(scene, k) {
    this.k = k;
    this.size = buildOf(k);
    this.tall = 1;
    this.group = new THREE.Group();
    scene.add(this.group);
    const { map, mask } = skinSheet(k),
      bones = BONES.map(name =>
        Object.assign(new THREE.Bone(), { name, matrixAutoUpdate: false, matrixWorldAutoUpdate: false }),
      ),
      m = (this.body = new THREE.SkinnedMesh(
        shape(k),
        cloth(map, { kind: 'player', mask, bump: 1.1, side: THREE.DoubleSide, shadowSide: THREE.BackSide }),
      ));
    m.bind(
      new THREE.Skeleton(
        bones,
        BONES.map(b => new THREE.Matrix4().makeTranslation(-REST[b][0], -REST[b][1], -REST[b][2])),
      ),
      new THREE.Matrix4(),
    );
    m.geometry.userData.worn++;
    m.castShadow = true;
    m.frustumCulled = false;
    this.bones = bones;
    this.group.add(m);
    // Ink round the whole figure: the same body a little fatter, seen from the inside. It keeps to about one line on screen near or far.
    const ink = (this.ink = new THREE.SkinnedMesh(m.geometry, OUTLINE));
    ink.bind(m.skeleton, m.bindMatrix);
    ink.frustumCulled = false;
    this.group.add(ink);
    this.racket = racket(k);
    this.group.add(this.racket);
    if (k.glasses) this.group.add((this.glasses = specs(k.eyewear === 'shades')));
    this.group.traverse(o => {
      if (o === ink) return;
      o.layers.enable(MIRRORED);
      if (o.isMesh && o.material.isMeshStandardMaterial) o.receiveShadow = true;
    });
    this.refs = [V(0, 0, 1), V(0, 0, 1)];
    this.grip = V();
    this.swing = V(0, -1, 0);
    this.face = new THREE.Object3D();
    document.fonts?.load('20px "Jersey 10"').then(() => {
      map.userData.redraw();
      m.material.normalMap?.userData.update();
    });
  }
  dispose() {
    this.group.removeFromParent();
    this.body.geometry.userData.worn--;
    this.group.traverse(o => {
      if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
      if (!o.material || o.material.userData.shared) return;
      for (const t of ['map', 'normalMap']) o.material[t]?.dispose();
      o.material.userData.mask?.dispose();
      o.material.dispose();
    });
    this.body.skeleton.dispose();
  }
  // Put a bone in the world: where its joint is, and where the model's own x, y and z axes now point.
  put(name, at, x, y, z, sx = 1, sy = 1, sz = 1) {
    const b = this.bones[B[name]];
    const k = this.tall;
    M.makeBasis(x, y, z)
      .scale(T2.set(sx * k, sy * k, sz * k))
      .setPosition(at.x * k, at.y * k, at.z * k);
    b.matrixWorld.copy(M);
  }
  update(q) {
    // a pose is for a body of medium height: see `scaled` in character.js
    this.tall = q.size ?? 1;
    this.group.scale.setScalar(this.tall);
    const BIG = HEAD_SIZE / this.tall ** 0.6, // heads grow less than the rest
      size = this.size,
      right = UP.clone().cross(q.fwd).negate().normalize(),
      hipRight = UP.clone().cross(q.hipFwd).negate().normalize(),
      su = q.chest.clone().sub(q.hip),
      back = su.length() || 1;
    su.divideScalar(back);
    const square = (y, r) => {
      // axes with y along the bone and -x to the player's right
      Y.copy(y);
      X.copy(r).negate().addScaledVector(Y, r.dot(Y)).normalize();
      Z.crossVectors(X, Y);
    };
    square(UP.clone().lerp(su, 0.35).normalize(), hipRight);
    this.put('Hips', q.hip.clone().addScaledVector(UP, 0.03), X, Y, Z);
    square(su, right);
    this.put('Spine', q.hip.clone().addScaledVector(su, 0.05), X, Y, Z, 1, (back - 0.05) / 0.45, 1);
    // head, and the neck between
    const F = this.face,
      look = q.look.clone().sub(q.head),
      l = Math.hypot(look.x, look.z);
    look.y = Math.max(-0.75 * l, Math.min(1.3 * l + 0.2, look.y));
    if (look.lengthSq() < 0.1 || look.dot(q.fwd) < 0) look.copy(q.fwd);
    F.position.copy(q.head);
    F.lookAt(q.head.clone().add(look));
    const hx = V(1, 0, 0).applyQuaternion(F.quaternion),
      hy = V(0, 1, 0).applyQuaternion(F.quaternion),
      hz = V(0, 0, 1).applyQuaternion(F.quaternion),
      chin = q.head.clone().addScaledVector(hy, -0.1).addScaledVector(UP, -0.1),
      root = q.chest.clone().addScaledVector(su, 0.06),
      rise = q.head.clone().addScaledVector(hy, -0.075).addScaledVector(hz, -0.03).sub(root),
      high = rise.length() || 0.07;
    square(rise.divideScalar(high), right);
    this.put('Neck', root, X, Y, Z, 1, high / 0.1, 1);
    this.put('Head', chin, hx, hy, hz, BIG, BIG, BIG);
    if (this.glasses) {
      this.glasses.position.copy(chin);
      this.glasses.quaternion.copy(F.quaternion);
      this.glasses.scale.setScalar(BIG);
    }
    {
      // ponytail: a real swing, the tip lags behind the root
      const at = chin
          .clone()
          .addScaledVector(hy, 0.25 * BIG)
          .addScaledVector(hz, -0.145 * BIG),
        v = at.clone().sub(this.knot ?? at);
      if (v.length() > 0.4) v.set(0, 0, 0);
      this.knot = at.clone();
      (this.sway ??= V()).lerp(v, 0.16);
      this.swing.lerp(V(0, -1, 0).addScaledVector(hz, -0.32).addScaledVector(this.sway, -14), 0.17);
      if (this.swing.lengthSq() < 0.01) this.swing.set(0, -1, 0);
      const rest = V(0, -0.952, -0.305).applyQuaternion(F.quaternion);
      Q.setFromUnitVectors(rest, T1.copy(this.swing).normalize()).multiply(F.quaternion);
      this.put(
        'Ponytail',
        at,
        X.set(1, 0, 0).applyQuaternion(Q),
        Y.set(0, 1, 0).applyQuaternion(Q),
        Z.set(0, 0, 1).applyQuaternion(Q),
        BIG,
        BIG,
        BIG,
      );
    }
    for (const i of [0, 1]) {
      const S = i ? 'Right' : 'Left',
        s = i ? -1 : 1;
      // legs
      const toe = q.toes[i],
        a = q.pitch?.[i] ?? 0,
        cs = Math.cos(a),
        sn = Math.sin(a),
        fy = V(toe.x * sn, cs, toe.z * sn),
        fz = V(toe.x * cs, -sn, toe.z * cs),
        fx = V().crossVectors(fy, fz),
        ankle = q.feet[i].clone().addScaledVector(fy, 0.019).addScaledVector(fz, 0.012),
        thigh = q.knees[i].clone().sub(q.hips[i]),
        tl = thigh.length() || 1,
        shin = ankle.clone().sub(q.knees[i]),
        sl = shin.length() || 1;
      thigh.divideScalar(tl);
      shin.divideScalar(sl);
      square(thigh.clone().negate(), hipRight);
      const kx = X.clone(),
        kz = Z.clone();
      this.put(S + 'UpLeg', q.hips[i], X, Y, Z, 1, tl / 0.42, 1);
      Q.setFromUnitVectors(thigh, shin);
      {
        // the knee: half the turn, and thicker front to back the further it bends
        Q2.identity().slerp(Q, 0.5);
        const wide = Math.min(1.22, 1 / Math.max(0.5, Q2.w * Q2.w * 2 - 1));
        this.put(
          S + 'Knee',
          q.knees[i],
          X.applyQuaternion(Q2),
          Y.applyQuaternion(Q2),
          Z.applyQuaternion(Q2),
          1,
          1.1,
          wide,
        );
      }
      (kx.applyQuaternion(Q), kz.applyQuaternion(Q));
      this.put(S + 'Leg', q.knees[i], kx, shin.clone().negate(), kz, 1, sl / 0.42, 1);
      this.put(S + 'Foot', ankle, fx, fy, fz, 0.86, 0.9, 0.92);
      // arms: the twist is carried along from frame to frame, so it turns and never jumps
      const E = q.elbows[i],
        h = q.hands[i],
        ref = this.refs[i],
        top = q.shoulders[i].clone().lerp(q.chest, 1 - size.shoulder), // how broad they are across the shoulders
        up = E.clone().sub(top),
        ul = up.length() || 1,
        fore = h.clone().sub(E),
        fl = fore.length() || 1;
      up.divideScalar(ul);
      fore.divideScalar(fl);
      ref.lerp(q.fwd, 0.04).addScaledVector(up, -ref.dot(up));
      if (ref.lengthSq() < 0.02) ref.copy(q.fwd).addScaledVector(right, 0.3).addScaledVector(up, -ref.dot(up));
      ref.normalize();
      const ax = up.clone().multiplyScalar(s);
      this.put(S + 'Arm', top, ax, V().crossVectors(ref, ax), ref, ul / 0.28);
      Q2.setFromUnitVectors(up, fore);
      const fr = ref.clone().applyQuaternion(Q2),
        bx = fore.clone().multiplyScalar(s),
        wrist = h.clone().addScaledVector(fore, -0.055);
      this.put(S + 'ForeArm', E, bx, V().crossVectors(fr, bx), fr, Math.max(0.1, fl - 0.055) / 0.28);
      {
        const half = Q.identity().slerp(Q2, 0.5),
          wide = Math.min(1.15, 1 / Math.max(0.5, half.w * half.w * 2 - 1)),
          y = V().crossVectors(ref, ax).applyQuaternion(half);
        this.put(S + 'Elbow', E, ax.applyQuaternion(half), y, T1.copy(ref).applyQuaternion(half), 1, wide, wide);
      }
      if (i === (q.lefty ? 0 : 1)) {
        // the fist closes round the handle
        const y = q.racket.clone().normalize(),
          x = bx.clone().addScaledVector(y, -bx.dot(y)),
          w = x.length();
        if (this.grip.lengthSq() < 0.1) this.grip.copy(w > 0.1 ? x : right).normalize();
        this.grip.lerp(x, w > 0.15 ? 0.5 : 0).addScaledVector(y, -this.grip.dot(y));
        if (this.grip.lengthSq() < 0.01) this.grip.copy(right).negate().addScaledVector(y, right.dot(y));
        this.grip.normalize();
        const z = V().crossVectors(this.grip, y);
        this.put(
          S + 'Hand',
          h.clone().addScaledVector(this.grip, -0.055 * s),
          this.grip,
          y,
          z,
          size.hand,
          size.hand,
          size.hand,
        );
        this.racket.position.copy(h);
        square(y, q.fwd.clone().cross(y).lengthSq() > 0.02 ? V().crossVectors(q.fwd, y).negate() : right);
        this.racket.quaternion.setFromRotationMatrix(BACK.makeBasis(X, Y, Z));
      } else this.put(S + 'Hand', wrist, bx, V().crossVectors(fr, bx), fr, size.hand, size.hand, size.hand);
    }
  }
}
function specs(shades) {
  const parts = [],
    dark = 0x14151c;
  const Y = 0.139; // level with the eyes
  for (const s of [-1, 1]) {
    if (shades)
      parts.push(
        tint(new THREE.SphereGeometry(0.043, 16, 10).scale(1.08, 0.72, 0.3), dark)
          .rotateY(s * 0.3)
          .translate(s * 0.049, Y, 0.134),
      );
    else
      parts.push(
        tint(new THREE.TorusGeometry(0.041, 0.0038, 6, 28).scale(1.04, 0.98, 1), dark)
          .rotateY(s * 0.32)
          .translate(s * 0.05, Y - 0.002, 0.139),
      );
    // from the lens round the temple to the ear
    parts.push(
      tint(new THREE.BoxGeometry(0.045, 0.007, 0.006), dark)
        .rotateY(s * 0.85)
        .translate(s * 0.106, Y + 0.012, 0.104),
    );
    parts.push(tint(new THREE.BoxGeometry(0.005, 0.007, 0.09), dark).translate(s * 0.121, Y + 0.012, 0.044));
  }
  parts.push(tint(new THREE.BoxGeometry(0.02, 0.006, 0.006), dark).translate(0, Y + 0.006, 0.146));
  return new THREE.Mesh(merge(parts), cloth(null, { kind: 'hard' }));
}
