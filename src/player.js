// The body on screen. Retro shapes (art/retro-players) with their hard corners eased, finely painted, and moved by the joints that makePose works out.
// Every bone is placed straight in the world, so hands, feet and racket are exactly where the match says they are.
import * as THREE from 'three';
import models from './models/players.js';
import { tint, merge, turned, place } from './shapes.js';
import { cloth, relief } from './surface.js';
import { skinSheet } from './skin.js';
import { buildHead } from './head.js';
import { skirt, collar, wrists } from './wear.js';
import { PARTS } from './looks.js';
import { MIRRORED } from './picture.js';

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
const step = (a, b, v) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// How much each bone moves a point: joints bend like cloth and flesh instead of folding like a cardboard box.
function weigh(part, x, y, z, u, v) {
  const w = {},
    side = part.startsWith('Left') ? 'Left' : part.startsWith('Right') ? 'Right' : x > 0 ? 'Left' : 'Right',
    a = Math.abs(x),
    split = (one, two, t) => {
      w[one] = (w[one] ?? 0) + 1 - t;
      w[two] = (w[two] ?? 0) + t;
    };
  if (u < 48 && v >= 96) {
    // skirt: hangs from the hips at the waist, follows the thighs at the hem
    const k = 0.88 * step(0.93, 0.74, y),
      l = step(-0.13, 0.13, x);
    return { Hips: 1 - k, LeftUpLeg: k * l, RightUpLeg: k * (1 - l) };
  }
  if (/Arm$|Hand$/.test(part)) {
    if (/Hand/.test(part)) w[side + 'Hand'] = 1;
    else if (a > 0.7) split(side + 'ForeArm', side + 'Hand', step(0.735, 0.785, a) * 0.8);
    else if (a > 0.3) split(side + 'Arm', side + 'ForeArm', step(0.435, 0.535, a));
    else split('Spine', side + 'Arm', 0.35 + 0.65 * step(0.15, 0.25, a));
  } else if (/UpLeg|Leg$/.test(part)) {
    if (y > 0.8) split(side + 'UpLeg', 'Hips', 0.55 * step(0.82, 0.93, y));
    else if (v < 64)
      w[side + 'UpLeg'] = 1; // shorts
    else if (y > 0.2) split(side + 'Leg', side + 'UpLeg', step(0.42, 0.53, y));
    else split(side + 'Foot', side + 'Leg', 0.35 + 0.65 * step(0.06, 0.12, y));
  } else if (part === 'Spine') {
    split('Hips', 'Spine', step(0.9, 1.16, y));
    if (a > 0.14 && y > 1.28) {
      const k = 0.4 * step(0.14, 0.2, a);
      w.Spine *= 1 - k;
      w[side + 'Arm'] = k;
    }
  } else if (part === 'Hips') w.Hips = 1;
  else w[part] = 1;
  return w;
}

const shapes = {},
  PAINT = ['build', 'gaze', 'brows', 'beard', 'mark', 'eyewear', 'pattern', 'socks'],
  SHORTS = { shorts: 0.78, short: 0.52, baggy: 1.04 };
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
    sw = [];
  const add = (model, keep) => {
    const { bones, position: p, normal: n, uv: t, part, index } = models[model];
    const at = i => ({
      p: V(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]).multiplyScalar(1e-4),
      n: V(n[i * 3], n[i * 3 + 1], n[i * 3 + 2]).normalize(),
      u: t[i * 2] / 10,
      v: t[i * 2 + 1] / 10,
    });
    for (let f = 0; f < index.length; f += 3) {
      const name = bones[part[index[f]]];
      if (!keep(name)) continue;
      const c = [0, 1, 2].map(i => at(index[f + i]));
      const mu = (c[0].u + c[1].u + c[2].u) / 3,
        mv = (c[0].v + c[1].v + c[2].v) / 3;
      if (mu < 48 && mv >= 96) continue; // skirts are made in wear.js
      if (mu < 32 && mv > 40 && mv < 64 && !SHORTS[k.bottom]) continue; // no shorts over leggings or trousers
      if (/Arm$/.test(name) && mu >= 96 && mv < 56 && k.top === 'sleeveless') continue;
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
          q.w = Object.entries(weigh(name, q.p.x, q.p.y, q.p.z, q.u, q.v))
            .filter(([, w]) => w > 0.004)
            .sort((x, y) => y[1] - x[1])
            .slice(0, 4);
          if (/UpLeg/.test(name) && k.skirt && !(q.u < 48 && q.v >= 96)) {
            const t = 0.3 * step(0.6, 0.72, q.p.y), // slimmer where the skirt covers it
              cx = Math.sign(q.p.x || 1) * 0.095;
            q.p.x += (cx - q.p.x) * t;
            q.p.z *= 1 - t;
          }
          if (/Arm$/.test(name) && q.u >= 96 && q.v < 56) {
            // sleeves that hang from the shoulder rather than puff up
            const long = k.top === 'long' || k.top === 'jacket',
              t = 1 - (long ? 0.36 : 0.2) * step(0.17, long ? 0.34 : 0.27, Math.abs(q.p.x));
            q.p.y = 1.392 + (q.p.y - 1.392) * t;
            q.p.z *= t;
          }
          if (/ForeArm$/.test(name) && (k.top === 'long' || k.top === 'jacket')) {
            const fat = k.top === 'jacket' ? 1.24 : 1.12;
            q.p.y = 1.395 + (q.p.y - 1.395) * fat;
            q.p.z *= fat;
          }
          if (/UpLeg/.test(name) && !k.skirt && q.v < 64) {
            // shorts: how long, and how close
            const cx = Math.sign(q.p.x || 1) * 0.095,
              t = (k.bottom === 'short' ? 0.13 : k.bottom === 'baggy' ? -0.06 : 0.04) * step(0.86, 0.7, q.p.y);
            q.p.x += (cx - q.p.x) * t;
            q.p.z *= 1 - t;
            q.p.y = 0.94 - (0.94 - q.p.y) * SHORTS[k.bottom];
          }
          if (k.bottom === 'pants' && /Leg$/.test(name) && q.u < 64 && q.v >= 64) {
            // trousers: cloth stands off the leg, and gathers at the ankle
            const cx = Math.sign(q.p.x || 1) * 0.095,
              fat = 1.2 + 0.2 * step(0.44, 0.24, q.p.y) - 0.12 * step(0.13, 0.05, q.p.y);
            q.p.x = cx + (q.p.x - cx) * fat;
            q.p.z *= fat;
          }
          if (name === 'Neck') {
            // skin of its own: the arm's may be under a sleeve
            q.u += 32;
            q.v += 48;
          }
          if (name === 'Hips' && !k.skirt) {
            // tucked well inside the shirt
            const t = 0.12 * step(0.88, 0.95, q.p.y);
            q.p.x *= 1 - t;
            q.p.z *= 1 - t;
          }
          if (name === 'Spine') {
            // broad at the chest, in at the waist
            const t = step(0.94, 1.07, q.p.y) * step(1.32, 1.13, q.p.y) * (k.woman ? 0.2 : 0.12);
            q.p.x *= 1 - t;
            q.p.z *= 1 - t * 0.8;
          }
          grid.push(q);
        }
      const row = i => i * (N + 1) - (i * (i - 1)) / 2,
        push = q => {
          pos.push(q.p.x, q.p.y, q.p.z);
          nor.push(q.n.x, q.n.y, q.n.z);
          uv.push(q.u / 128, q.v / 128);
          const total = q.w.reduce((s, [, w]) => s + w, 0);
          for (let i = 0; i < 4; i++) {
            si.push(q.w[i] ? B[q.w[i][0]] : 0);
            sw.push(q.w[i] ? q.w[i][1] / total : 0);
          }
        };
      for (let i = 0; i < N; i++)
        for (let j = 0; j < N - i; j++) {
          const o = grid[row(i) + j],
            x = grid[row(i + 1) + j],
            y = grid[row(i) + j + 1];
          (push(o), push(x), push(y));
          if (j < N - i - 1) (push(x), push(grid[row(i + 1) + j + 1]), push(y));
        }
    }
  };
  const top = b => b === 'Head' || b === 'Ponytail';
  add(k.skirt ? 'red' : 'blue', b => !top(b));
  const put = (name, list) => {
    for (const [p, n, u, v] of list) {
      const w = Object.entries(weigh(name, p.x, p.y, p.z, u, v))
        .filter(([, x]) => x > 0.004)
        .sort((x, y) => y[1] - x[1])
        .slice(0, 4);
      pos.push(p.x, p.y, p.z);
      nor.push(n.x, n.y, n.z);
      uv.push(u / 128, v / 128);
      for (let i = 0; i < 4; i++) {
        si.push(w[i] ? B[w[i][0]] : 0);
        sw.push(w[i]?.[1] ?? 0);
      }
    }
  };
  if (k.skirt) put('Hips', skirt(k));
  put('Neck', collar(k));
  for (const [name, list] of wrists(k)) put(name, list);
  for (const [p, n, u, v, bone] of buildHead(k)) {
    pos.push(p.x, p.y, p.z);
    nor.push(n.x, n.y, n.z);
    uv.push(u / 128, v / 128);
    si.push(B[bone], 0, 0, 0);
    sw.push(1, 0, 0, 0);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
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
  T1 = V(),
  T2 = V(),
  Q = new THREE.Quaternion(),
  Q2 = new THREE.Quaternion();
const BIG = 1.09; // heads a little larger than life, as they are drawn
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
    M.makeBasis(x, y, z)
      .scale(T2.set(sx, sy, sz))
      .setPosition(at);
    b.matrixWorld.copy(M);
  }
  update(q) {
    const build = this.k.build,
      woman = this.k.woman,
      size = build === 'slim' ? 0.93 : build === 'strong' ? 1.12 : 1,
      slim = (woman ? 0.8 : 0.88) * size, // across the shoulders and hips
      deep = (woman ? 0.78 : 0.84) * size, // front to back
      arm = (woman ? 0.7 : 0.82) * size,
      leg = (woman ? 0.8 : 0.84) * size,
      neck = (woman ? 0.76 : 0.98) * size,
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
    this.put('Hips', q.hip.clone().addScaledVector(UP, 0.03), X, Y, Z, slim, 1, deep);
    square(su, right);
    this.put('Spine', q.hip.clone().addScaledVector(su, 0.05), X, Y, Z, slim, (back - 0.05) / 0.45, deep);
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
    this.put('Neck', root, X, Y, Z, neck, high / 0.1, neck);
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
      this.put(S + 'UpLeg', q.hips[i], X, Y, Z, leg, tl / 0.42, leg);
      Q.setFromUnitVectors(thigh, shin);
      (kx.applyQuaternion(Q), kz.applyQuaternion(Q));
      this.put(S + 'Leg', q.knees[i], kx, shin.clone().negate(), kz, leg, sl / 0.42, leg);
      this.put(S + 'Foot', ankle, fx, fy, fz, 0.86, 0.9, 0.92);
      // arms: the twist is carried along from frame to frame, so it turns and never jumps
      const E = q.elbows[i],
        h = q.hands[i],
        ref = this.refs[i],
        top = q.shoulders[i].clone().lerp(q.chest, 1 - slim), // narrow shoulders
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
      this.put(S + 'Arm', top, ax, V().crossVectors(ref, ax), ref, ul / 0.28, arm, arm);
      Q2.setFromUnitVectors(up, fore);
      const fr = ref.clone().applyQuaternion(Q2),
        bx = fore.clone().multiplyScalar(s),
        wrist = h.clone().addScaledVector(fore, -0.055);
      this.put(S + 'ForeArm', E, bx, V().crossVectors(fr, bx), fr, Math.max(0.1, fl - 0.055) / 0.28, arm, arm);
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
        this.put(S + 'Hand', h.clone().addScaledVector(this.grip, -0.055 * s), this.grip, y, z);
        this.racket.position.copy(h);
        square(y, q.fwd.clone().cross(y).lengthSq() > 0.02 ? V().crossVectors(q.fwd, y).negate() : right);
        this.racket.quaternion.setFromRotationMatrix(BACK.makeBasis(X, Y, Z));
      } else this.put(S + 'Hand', wrist, bx, V().crossVectors(fr, bx), fr);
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
