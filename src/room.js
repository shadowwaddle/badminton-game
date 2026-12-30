// The hall around the court. Everything that is built goes into one shape with one material, everything drawn or written into one picture, and the people
// into one more, so a whole arena costs a phone little more than a school gym. The plans of the places are in themes.js.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { turned } from './shapes.js';
import { HALL, KIND, solidPaint, signPaint, netPaint, glowPaint, crowdPaint } from './surface.js';
import { MIRRORED } from './picture.js';
import { THEMES } from './themes.js';

export const SIDE = 10.2; // middle of the courts next door
let T = THEMES.club, // the place being built
  seed = 7;
export const setPlace = kind => {
  T = THEMES[kind] ?? THEMES.club;
  seed = 7;
  return T;
};
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export function paint(w, h, draw, { repeat = true, hd = 1 } = {}) {
  // hd: how many real pixels to each unit of the drawing
  const c = document.createElement('canvas');
  c.width = w * hd;
  c.height = h * hd;
  const g = c.getContext('2d');
  g.scale(hd, hd);
  g.wide = w;
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const css = c => (typeof c === 'string' ? c : `#${c.toString(16).padStart(6, '0')}`),
  FONT = '"Avenir Next", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  V = (x, y, z) => new THREE.Vector3(x, y, z),
  UP = V(0, 1, 0);

// ---- building blocks
class Build {
  constructor() {
    this.pos = [];
    this.nor = [];
    this.tint = [];
    this.face = [];
  }
  // A flat piece: a corner, the way along it and the way up it. Seen from the side that along x up points to.
  quad(o, a, b, colour, kind = KIND.plain) {
    const n = V().crossVectors(a, b).normalize(),
      w = a.length(),
      h = b.length(),
      r = (colour >> 16) & 255,
      g = (colour >> 8) & 255,
      l = colour & 255;
    for (const [i, j] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 0],
      [1, 1],
      [0, 1],
    ]) {
      this.pos.push(o.x + a.x * i + b.x * j, o.y + a.y * i + b.y * j, o.z + a.z * i + b.z * j);
      this.nor.push(n.x * 127, n.y * 127, n.z * 127);
      this.tint.push(r, g, l, kind);
      this.face.push(w * i, h * j, w, h);
    }
  }
  // A box round its middle, turned about its own upright.
  box(w, h, d, x, y, z, colour, { kind = KIND.plain, ry = 0, floor = false } = {}) {
    const X = V(Math.cos(ry), 0, -Math.sin(ry)),
      Z = V(Math.sin(ry), 0, Math.cos(ry)),
      c = V(x, y, z),
      at = (i, j, k) =>
        c
          .clone()
          .addScaledVector(X, (i * w) / 2)
          .addScaledVector(UP, (j * h) / 2)
          .addScaledVector(Z, (k * d) / 2),
      a = X.clone().multiplyScalar(w),
      u = UP.clone().multiplyScalar(h),
      f = Z.clone().multiplyScalar(d),
      back = v => v.clone().negate();
    this.quad(at(-1, -1, 1), a, u, colour, kind);
    this.quad(at(1, -1, -1), back(a), u, colour, kind);
    this.quad(at(1, -1, 1), back(f), u, colour, kind);
    this.quad(at(-1, -1, -1), f, u, colour, kind);
    this.quad(at(-1, 1, 1), a, back(f), colour, kind);
    if (!floor) this.quad(at(-1, -1, -1), a, f, colour, kind);
  }
  // A beam from one point to another.
  bar(p, q, r, colour) {
    const d = q.clone().sub(p),
      s = V()
        .crossVectors(d, Math.abs(d.y) > 0.9 * d.length() ? V(0, 0, 1) : UP)
        .setLength(r * 2),
      t = V()
        .crossVectors(s, d)
        .setLength(r * 2),
      o = p.clone().addScaledVector(s, -0.5).addScaledVector(t, -0.5);
    const S = s.clone().negate(),
      U = t.clone().negate();
    this.quad(o.clone().add(s), d, S, colour);
    this.quad(o.clone().add(t), d, s, colour);
    this.quad(o.clone(), d, t, colour);
    this.quad(o.clone().add(s).add(t), d, U, colour);
  }
  // Anything turned on a lathe: bottles, posts, bags.
  shape(g) {
    const p = g.attributes.position,
      n = g.attributes.normal,
      c = g.attributes.color,
      k = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      this.pos.push(p.getX(i), p.getY(i), p.getZ(i));
      this.nor.push(n.getX(i) * 127, n.getY(i) * 127, n.getZ(i) * 127);
      k.fromBufferAttribute(c, i).convertLinearToSRGB();
      this.tint.push(k.r * 255, k.g * 255, k.b * 255, KIND.plain);
      this.face.push(0, 0, 0, 0);
    }
  }
  mesh(material) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(this.nor), 3, true));
    g.setAttribute('tint', new THREE.BufferAttribute(new Uint8Array(this.tint.map(Math.round)), 4));
    g.attributes.tint.normalized = true;
    g.setAttribute('face', new THREE.Float32BufferAttribute(this.face, 4));
    const m = new THREE.Mesh(g, material);
    m.matrixAutoUpdate = false;
    return m;
  }
}

// ---- everything drawn or written, packed into one picture
const WIDE = 2048,
  TALL = 1024;
class Signs {
  constructor() {
    this.jobs = [];
    this.kept = new Map();
    this.x = this.y = this.row = 0;
    this.pos = [];
    this.nor = [];
    this.uv = [];
    this.own = [];
  }
  // w, h in metres; turned round its upright by ry; own: light of its own. The same key is drawn once.
  add(key, w, h, x, y, z, ry, own, draw, res = 100) {
    let at = this.kept.get(key);
    if (!at) {
      const W = Math.round(w * res),
        H = Math.round(h * res);
      if (this.x + W + 4 > WIDE) ((this.x = 0), (this.y += this.row + 4), (this.row = 0));
      at = [this.x + 2, this.y + 2, W, H];
      this.x += W + 4;
      this.row = Math.max(this.row, H);
      this.kept.set(key, at);
      this.jobs.push([at, draw]);
    }
    const [X, Y, W, H] = at,
      c = Math.cos(ry),
      s = Math.sin(ry);
    for (const [i, j] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 0],
      [1, 1],
      [0, 1],
    ]) {
      const a = (i - 0.5) * w;
      this.pos.push(x + a * c, y + (j - 0.5) * h, z - a * s);
      this.uv.push((X + 0.5 + i * (W - 1)) / WIDE, 1 - (Y + 0.5 + (1 - j) * (H - 1)) / TALL);
      this.own.push(own);
    }
  }
  mesh() {
    const map = paint(
        WIDE,
        TALL,
        g => {
          for (const [[x, y, w, h], draw] of this.jobs) {
            g.save();
            g.beginPath();
            g.rect(x - 1, y - 1, w + 2, h + 2);
            g.clip();
            g.translate(x, y);
            draw(g, w, h);
            g.restore();
          }
        },
        { repeat: false },
      ),
      g = new THREE.BufferGeometry();
    map.anisotropy = 8;
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('own', new THREE.Float32BufferAttribute(this.own, 1));
    return new THREE.Mesh(g, signPaint(map));
  }
}
const frame = (g, w, h, c, by = 3) => {
  g.strokeStyle = c;
  g.lineWidth = by;
  g.strokeRect(by / 2, by / 2, w - by, h - by);
};
const fitted = (g, text, x, y, size, room, colour, weight = 700, space = 0.06) => {
  g.fillStyle = colour;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `${weight} ${size}px ${FONT}`;
  if ('letterSpacing' in g) g.letterSpacing = `${(size * space).toFixed(1)}px`;
  g.fillText(text, x, y, room);
  if ('letterSpacing' in g) g.letterSpacing = '0px';
};
// A shuttlecock in a few strokes, for the banners.
function shuttle(g, x, y, s) {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.lineWidth = 7;
  g.lineJoin = 'round';
  g.beginPath();
  (g.moveTo(-14, 34), g.lineTo(-44, -46), g.lineTo(44, -46), g.lineTo(14, 34));
  (g.moveTo(-5, 34), g.lineTo(-15, -46), g.moveTo(5, 34), g.lineTo(15, -46), g.moveTo(-29, -8), g.lineTo(29, -8));
  g.stroke();
  g.beginPath();
  g.arc(0, 38, 16, 0, Math.PI);
  g.fill();
  g.restore();
}
function banner(g, w, h, back, front, word, i) {
  const k = w / 125;
  g.fillStyle = css(back);
  g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(0,10,20,.1)'; // cloth hangs in soft folds
  for (const [x, by] of [
    [0.1, 0.07],
    [0.34, 0.1],
    [0.62, 0.06],
    [0.84, 0.1],
  ])
    g.fillRect(w * x, 0, w * by, h);
  g.fillStyle = g.strokeStyle = css(front);
  g.fillRect(0, h - 46 * k, w, 6 * k);
  g.fillRect(0, h - 33 * k, w, 17 * k);
  if (word) {
    shuttle(g, w / 2, h * 0.33, 0.74 * k);
    fitted(g, word, w / 2, h * 0.66, 23 * k, w * 0.82, css(front));
  } else if (i % 3 === 1) for (let n = 0; n < 3; n++) g.fillRect(20 * k, h * 0.2 + n * 44 * k, w - 40 * k, 16 * k);
  else shuttle(g, w / 2, h * 0.38, 0.82 * k);
  frame(g, w, h, 'rgba(10,20,28,.75)', 2.5 * k);
}

// Where each row of a stand is: how far out, how high, and a place along it as x, z and the way people there look.
const DEEP = 0.78;
const rowAt = (s, r, a) => {
  const d = s.at + r * DEEP;
  return {
    left: [-d, a, Math.PI / 2],
    right: [d, a, -Math.PI / 2],
    back: [a, -d, 0],
    front: [a, d, Math.PI],
  }[s.side];
};
// Line judges sit at the corners, the service judge opposite the umpire: [x, z, facing]
const CHAIRS = [
  [-5.3, -6.6, Math.PI / 2],
  [5.3, -6.6, -Math.PI / 2],
  [-3.05, -8.7, 0],
  [3.05, -8.7, 0],
  [5.3, 0, -Math.PI / 2],
];

// The windows along the sides: where they begin, and how tall they are.
export const PANE = { y: 6.2, high: 2.6 };
export function buildRoom(scene, netH) {
  const B = new Build(),
    signs = new Signs(),
    { x: RX, back, front, eave, ridge } = T.room,
    L = front - back,
    mid = (front + back) / 2,
    W = T.wall,
    kind = KIND[W.kind];
  // ---- walls: bands from the floor up, each with its own paint
  const TOP = 4.1 + (T.lamps.rig ? 1.2 : 0),
    bands = [
      [0, 0.14, W.base, KIND.plain],
      ...(W.wood === null
        ? [[0.14, TOP - 0.045, W.low, kind]]
        : [
            [0.14, 2.4, W.wood, KIND.timber],
            [2.4, TOP - 0.045, W.low, kind],
          ]),
      [TOP - 0.045, TOP + 0.045, W.rail, KIND.plain],
    ];
  for (const [long, x, z, dx, dz] of [
    [2 * RX, -RX, back, 1, 0],
    [2 * RX, RX, front, -1, 0],
    [L, -RX, front, 0, -1],
    [L, RX, back, 0, 1],
  ])
    for (const [y0, y1, c, k] of [...bands, [TOP + 0.045, dx ? ridge : eave, W.top, kind]])
      B.quad(V(x, y0, z), V(dx * long, 0, dz * long), V(0, y1 - y0, 0), c, k);
  // ---- roof: metal sheets on steel beams
  const drop = ridge - eave,
    under = x => ridge - (Math.abs(x) / RX) * drop;
  for (const s of [-1, 1]) {
    // seen from below
    const o = V(s < 0 ? -RX : 0, s < 0 ? eave : ridge, back),
      a = V(RX, s < 0 ? drop : -drop, 0);
    B.quad(o, a, V(0, 0, L), T.roof, KIND.sheet);
    for (let i = 1; i < 6; i++) {
      const x = (s * RX * i) / 6;
      B.box(0.09, 0.13, L, x, under(x) - 0.09, mid, T.steel);
    }
  }
  const BAY = 3.5,
    bays = Math.floor(L / BAY),
    deep = T.pitched ? 0 : 0.75;
  for (let k = 0; k <= bays; k++) {
    const z = mid + (k - bays / 2) * (L / bays) * 0.995,
      at = (x, top) => V(x, top ? under(x) - 0.2 : eave - 0.05 - deep, z),
      n = Math.round(RX / 2.6);
    B.bar(at(-RX), at(RX), 0.06, T.steel);
    (B.bar(at(-RX, 1), at(0, 1), 0.06, T.steel), B.bar(at(0, 1), at(RX, 1), 0.06, T.steel));
    for (let i = -n; i < n; i++) {
      const x = (i * RX) / n,
        next = ((i + 1) * RX) / n;
      if (i > -n) B.bar(at(x), at(x, 1), 0.035, T.steel);
      if (i < 0) B.bar(at(x), at(next, 1), 0.03, T.steel);
      else B.bar(at(x, 1), at(next), 0.03, T.steel);
    }
    for (const s of [1, -1]) B.box(0.26, eave, 0.24, s * (RX - 0.13), eave / 2, z, T.steel, { floor: true });
    // windows high up between the columns
    if (T.sun && k < bays)
      for (const s of [1, -1]) {
        const w = L / bays - 0.8,
          m = z + (L / bays) * 0.4975;
        B.quad(V(s * (RX - 0.05), PANE.y, m - (s * w) / 2), V(0, 0, s * w), V(0, PANE.high, 0), 0x35566a, KIND.pane);
        B.box(0.12, 0.1, w + 0.2, s * (RX - 0.06), PANE.y - 0.05, m, 0x35566a);
      }
  }
  // ---- lamps: long ones in rows beside the courts, so that nobody looks up into them
  const halo = [];
  const { rows, y: high, n, gap, rig } = T.lamps;
  for (const x of rows) {
    if (rig) for (const e of [-0.5, 0.5]) B.box(0.09, 0.09, n * gap, x + e, high + 0.55, 0, T.steel);
    for (let k = 0; k < n; k++) {
      const z = (k - (n - 1) / 2) * gap,
        [w, l] = rig ? [0.9, 0.5] : [0.4, 1.9];
      B.box(w + 0.08, 0.12, l + 0.08, x, high + 0.075, z, 0x2c4756);
      B.quad(V(x - w / 2, high, z - l / 2), V(w, 0, 0), V(0, 0, l), 0xffffff, KIND.lamp);
      halo.push([x, high, z, rig ? 2.2 : 3.2]);
      const hang = rig ? high + 0.6 : under(x) - 0.2 - (T.pitched ? 0 : deep);
      for (const e of [-0.36, 0.36])
        B.bar(V(x + (rig ? e : 0), high + 0.12, z + (rig ? 0 : e * 2)), V(x + (rig ? e : 0), hang, z + (rig ? 0 : e * 2)), 0.012, 0x2c4756); // prettier-ignore
    }
  }
  if (rig)
    for (const s of [-1, 1]) {
      const z = (s * n * gap) / 2;
      for (const e of [-0.12, 0.42]) B.box(rows[1] * 2 + 1.1, 0.09, 0.09, 0, high + 0.55 + e, z, T.steel);
      for (const x of rows) B.bar(V(x, high + 0.6, z), V(x, under(x), z), 0.02, T.steel);
    }
  // ---- doors with a sign over them
  for (const [z, ry, list] of [
    [back, 0, T.doors],
    [front, Math.PI, T.doors],
  ])
    for (const x of list) {
      const f = ry ? -1 : 1;
      B.box(2, 2.26, 0.1, x, 1.13, z + f * 0.03, 0x35566a, { floor: true });
      for (const e of [-1, 1]) {
        B.box(0.92, 2.16, 0.06, x + e * 0.47, 1.08, z + f * 0.08, 0x4e8690, { floor: true });
        B.box(0.05, 0.4, 0.05, x + e * 0.14, 1.08, z + f * 0.14, 0x9fb0b4);
      }
      signs.add('exit', 0.62, 0.24, x, 2.62, z + f * 0.09, ry, 0.9, (g, w, h) => {
        g.fillStyle = '#3f9a78';
        g.fillRect(0, 0, w, h);
        fitted(g, 'EXIT', w / 2, h / 2 + 1, 15, w, '#eafff4', 700, 0.14);
        frame(g, w, h, '#173a34', 1.5);
      });
    }
  // ---- what hangs on the walls
  if (T.flags) {
    const { x: xs, y, words, paint: paints, front: fronts, small } = T.flags,
      [w, h] = small ? [0.92, 1.9] : T.lamps.rig ? [1.4, 3.1] : [1.25, 2.9];
    xs.forEach((x, i) => {
      const cloth = (g, a, b) => banner(g, a, b, paints[i % paints.length], fronts[i % fronts.length], words[i], i);
      signs.add(`flag${i}`, w, h, x, y, back + 0.12, 0, 0, cloth, small ? 125 : 100);
      B.box(w + 0.14, 0.06, 0.06, x, y + h / 2 + 0.03, back + 0.12, T.steel);
      if (i < 3 && !small) signs.add(`flag${i}`, w, h, -x, y, front - 0.12, Math.PI, 0, cloth);
    });
    // smaller ones on the columns along both sides
    if (!T.lamps.rig)
      for (const s of [1, -1])
        for (let k = 2; k < bays; k += small || RX > 12 ? 2 : 1) {
          const i = (k + (s > 0 ? 1 : 0)) % Math.min(3, xs.length);
          signs.add(`flag${i}`, 0.72, small ? 1.44 : 1.62, s * (RX - 0.3), 3.35, mid + (k - bays / 2) * (L / bays) * 0.995, (-s * Math.PI) / 2, 0, () => {}); // prettier-ignore
        }
  }
  // the frame of the scoreboard; the figures are in scene.js
  const S = T.score;
  B.box(S.w + 0.2, S.w * 0.42 + 0.2, 0.16, S.x, S.y, back + 0.1, 0x1b2f3c);
  // ---- stands
  for (const s of T.stands) {
    const long = s.b - s.a,
      m = (s.a + s.b) / 2,
      side = s.side === 'left' || s.side === 'right';
    for (let r = 0; r < s.rows; r++) {
      const h = s.rise * (r + 1),
        [x, z, ry] = rowAt(s, r, m),
        put = (w, H, d, X, Y, Z, c, k) => B.box(side ? d : w, H, side ? w : d, X, Y, Z, c, { kind: k });
      if (!s.seat) {
        put(long, h - 0.06, DEEP, x, (h - 0.06) / 2, z, T.step[0]);
        put(long + 0.04, 0.06, DEEP + 0.02, x, h - 0.03, z, T.step[1], KIND.plank);
        continue;
      }
      put(long, h, DEEP, x, h / 2, z, T.step[r % 2]);
      const out = [Math.sin(ry), Math.cos(ry)]; // towards the court
      for (let a = s.a + 0.4; a < s.b - 0.2; a += 0.62) {
        if (side && Math.abs(((a + 13) % 6.6) - 5.9) <= 0.42) continue; // the stairs
        const [X, Z] = rowAt(s, r, a);
        put(0.5, 0.06, 0.4, X - out[0] * 0.05, h + 0.38, Z - out[1] * 0.05, s.seat);
        put(0.5, 0.42, 0.05, X - out[0] * 0.25, h + 0.6, Z - out[1] * 0.25, s.seat);
      }
    }
    // a rail in front, and a wall behind the last row
    const [x0, z0] = rowAt(s, -0.62, m);
    if (s.rows > 4)
      for (const [h, y, d, c] of [
        [0.9, 0.45, 0.08, T.wall.low],
        [0.06, 1.1, 0.06, T.steel],
      ])
        B.box(side ? d : long, h, side ? long : d, x0, y, z0, c);
  }
  // ---- low boards round the show court
  if (T.boards) {
    const board = (len, x, z, ry, k) => {
      const i = k % 4;
      signs.add(`board${i}`, len, 0.62, x, 0.34, z, ry, T.lit, (g, w, h) => {
        const [ground, ink, text] = T.boards[i];
        g.fillStyle = ground;
        g.fillRect(0, 0, w, h);
        fitted(g, text, w / 2, h / 2 + 2, 27, w - 30, ink, 800, 0.05);
        frame(g, w, h, 'rgba(10,20,28,.8)', 3);
      });
      B.box(len, 0.62, 0.1, x - Math.sin(ry) * 0.06, 0.34, z - Math.cos(ry) * 0.06, 0x24363f, { ry });
    };
    for (let i = 0; i < 4; i++) board(2.95, -4.5 + i * 3, -9.7, 0, i);
    for (const s of [-1, 1])
      for (let i = 0; i < 5; i++)
        board(2.95, s * 6.05, -8.1 + i * 3 + (i > 2 ? 1.2 : 0), (-s * Math.PI) / 2, i * 3 + (s > 0 ? 1 : 0));
  }
  if (T.hoops)
    // folded up against the wall, clear of the shuttle
    for (const s of [-1, 1]) {
      const x = s * 6.2,
        z = back + 0.75;
      B.box(1.7, 1.05, 0.05, x, 3.75, z, 0xf2efe4);
      B.box(0.56, 0.42, 0.02, x, 3.6, z + 0.04, 0xe3b59c);
      for (const e of [-0.6, 0.6]) B.bar(V(x + e, 3.8, z - 0.04), V(x + e, 3.8, back), 0.03, 0x5f7079);
      B.box(0.46, 0.035, 0.035, x, 3.28, z + 0.5, 0xa63d45);
      for (const e of [-0.22, 0.22]) B.box(0.035, 0.035, 0.46, x + e, 3.28, z + 0.27, 0xa63d45);
      B.box(0.34, 0.36, 0.34, x, 3.07, z + 0.27, 0xe9e4d6);
    }
  if (T.bars)
    // wall bars, and the blue mats that every gym has
    for (const [x, z, f] of [
      [-RX, -9.6, 1],
      [-RX, -11.2, 1],
      [RX, -9.6, -1],
      [RX, -11.2, -1],
    ]) {
      for (const e of [-0.72, 0, 0.72]) B.box(0.12, 2.5, 0.06, x + f * 0.1, 1.25, z + e, 0xc79a62);
      for (let y = 0.25; y < 2.5; y += 0.24) B.box(0.05, 0.045, 1.44, x + f * 0.14, y, z, 0xd9b27c);
    }
  if (T.bars)
    for (let i = 0; i < 3; i++) B.box(1.9, 0.2, 1.1, 4.7, 0.1 + i * 0.2, back + 0.75, i % 2 ? 0x4e7f96 : 0x3f6d86);
  // ---- the courts next door
  const beside = T.next ? [-1, 1] : [];
  for (const s of beside) {
    for (const e of [-1, 1]) B.box(0.05, 1.55, 0.05, s * SIDE + e * 3.08, 0.775, 0, 0xf0ece0, { floor: true });
    B.box(6.1, 0.07, 0.03, s * SIDE, 1.49, 0, 0xffffff);
  }

  B.box(6.12, 0.075, 0.025, 0, netH - 0.035, 0, 0xffffff); // the tape of our own net: here, because it throws no shadow
  const built = B.mesh(solidPaint()),
    drawn = signs.mesh();
  for (const m of [built, drawn]) {
    m.layers.enable(MIRRORED);
    scene.add(m);
  }
  if (beside.length) {
    const g = mergeGeometries(beside.map(s => netShape(6.1, 0.72).translate(s * SIDE, 1.12, 0))),
      n = new THREE.Mesh(g, netPaint());
    n.renderOrder = 3;
    scene.add(n);
  }
  const glow = glowShape(halo, high, rig ? 1.1 : 0.4);
  scene.add(glow);
  return { glow };
}
// uv in metres, for cords of the right size
export function netShape(w, h) {
  const g = new THREE.PlaneGeometry(w, h),
    u = g.attributes.uv;
  for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w, u.getY(i) * h);
  return g;
}
function glowShape(list, high, half) {
  const parts = [];
  const put = (g, at) => {
    g.setAttribute('at', new THREE.Float32BufferAttribute(Array.from({ length: 4 }, () => at).flat(), 3));
    g.deleteAttribute('normal');
    parts.push(g);
  };
  for (const [x, y, z, r] of list) {
    put(new THREE.PlaneGeometry(r, r * 0.7), [x, y, z]);
    const g = new THREE.PlaneGeometry(1, 1),
      p = g.attributes.position,
      wide = 1.5;
    [
      [-half / 2, high],
      [half / 2, high],
      [-half / 2 - wide, high - 3.6],
      [half / 2 + wide, high - 3.6],
    ].forEach(([dx, Y], i) => p.setXYZ(i, x + dx, Y, z));
    put(g, [0, -99, 0]);
  }
  const m = new THREE.Mesh(mergeGeometries(parts), glowPaint());
  m.renderOrder = 6;
  m.frustumCulled = false;
  return m;
}

// Everything close to the court that throws a shadow on it: posts, chairs, bags and bottles.
export function buildCourtside() {
  const B = new Build(),
    white = 0xf4f1e6,
    dark = 0x23475a,
    c = T.chair;
  for (const s of [-1, 1]) {
    B.shape(
      turned(
        [
          [0.032, 0, 0xf4f1e6],
          [0.028, 1.44],
          [0.034, 1.45, 0xa63d45],
          [0.034, 1.53],
          [0.01, 1.55],
        ],
        12,
      ).translate(s * 3.09, 0, 0),
    );
    B.box(0.34, 0.07, 0.5, s * 3.22, 0.035, 0, dark, { floor: true });
    B.box(0.26, 0.09, 0.36, s * 3.24, 0.115, 0, 0x35566a);
  }
  // Umpire's chair: a ladder, a seat, a little desk
  for (const x of [-4.95, -4.28])
    for (const z of [-0.3, 0.3]) B.box(0.05, 1.5, 0.05, x, 0.75, z, dark, { floor: true });
  for (const y of [0.35, 0.72, 1.1]) B.box(0.05, 0.05, 0.6, -4.28, y, 0, dark);
  B.box(0.7, 0.07, 0.68, -4.62, 1.5, 0, 0x35566a);
  B.box(0.07, 0.62, 0.66, -4.95, 1.85, 0, 0x35566a);
  B.box(0.3, 0.04, 0.62, -4.16, 1.95, 0, dark);
  for (const z of [-0.32, 0.32]) B.box(0.66, 0.05, 0.05, -4.55, 1.9, z, dark);
  // Officials' chairs, players' chairs with bags, towels and bottles
  const chair = (x, z, ry, colour) => {
    const at = (a, f) => [x + a * Math.cos(ry) + f * Math.sin(ry), z - a * Math.sin(ry) + f * Math.cos(ry)];
    const put = (w, h, d, a, y, f, k) => {
      const [X, Z] = at(a, f);
      B.box(w, h, d, X, y, Z, k, { ry });
    };
    put(0.46, 0.05, 0.44, 0, 0.45, 0, colour);
    put(0.46, 0.42, 0.05, 0, 0.72, -0.21, colour);
    for (const a of [-0.2, 0.2]) for (const b of [-0.19, 0.19]) put(0.035, 0.44, 0.035, a, 0.22, b, 0x8fa0a6);
  };
  if (T.judges) for (const [x, z, ry] of CHAIRS) chair(x, z, ry, 0x35566a);
  for (const z of [1.7, 2.35, -1.7, -2.35]) chair(5.35, z, -Math.PI / 2, c);
  for (const [z, k, a] of [
    [3.1, 0x2f5f78, 0.1],
    [-3.2, 0xb9583f, -0.15],
  ]) {
    const g = turned(
      [
        [0.02, -0.42, k],
        [0.13, -0.39],
        [0.16, -0.2],
        [0.16, 0.2],
        [0.13, 0.39],
        [0.02, 0.42],
      ],
      10,
    );
    B.shape(
      g
        .rotateX(Math.PI / 2)
        .rotateY(a)
        .translate(5.35, 0.17, z),
    );
    B.box(0.05, 0.03, 0.34, 5.35, 0.34, z, white, { ry: a });
  }
  B.box(0.36, 0.05, 0.42, 5.33, 0.5, 2.35, white);
  B.box(0.085, 0.32, 0.36, 5.56, 0.79, 1.7, white);
  for (const [z, k] of [
    [2.02, 0x5aa0b4],
    [2.1, 0xf0f3f2],
    [-2.02, 0xd98a5c],
  ])
    B.shape(
      turned(
        [
          [0.034, 0, k],
          [0.036, 0.15],
          [0.02, 0.18],
          [0.018, 0.21, 0x22303a],
          [0.018, 0.235],
        ],
        8,
      ).translate(5.0, 0, z),
    );
  for (const z of [0.55, 0.68, 0.81])
    B.shape(
      turned(
        [
          [0.036, 0, 0xf2f2ea],
          [0.036, 0.1, 0x3b7f86],
          [0.036, 0.28, 0xf2f2ea],
          [0.036, 0.4],
        ],
        8,
      ).translate(5.1, 0, z),
    ); // tubes of shuttles
  const m = B.mesh(solidPaint());
  m.castShadow = true;
  m.layers.enable(MIRRORED);
  return m;
}

// ---- people watching. One shape that can sit, throw its arms up or stand, and a line round it.
function person() {
  const limb = (r0, r1, a, b) => {
    const A = V(...a),
      D = V(...b).sub(A),
      l = D.length();
    return new THREE.CylinderGeometry(r1, r0, l, 5, 1, true)
      .translate(0, l / 2, 0)
      .applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, D.normalize()))
      .translate(...a);
  };
  const pose = kind => {
    const h = kind === 'stand' ? 0.92 : 0.5,
      out = [];
    const trunk = new THREE.LatheGeometry(
      [
        [0.13, 0],
        [0.165, 0.12],
        [0.185, 0.4],
        [0.14, 0.52],
        [0.05, 0.58],
      ].map(p => new THREE.Vector2(...p)),
      8,
    )
      .scale(1.1, 1, 0.75)
      .translate(0, h, 0);
    out.push([0, trunk]);
    for (const s of [-1, 1]) {
      const sh = [s * 0.2, h + 0.47, 0],
        el = kind === 'cheer' ? [s * 0.33, h + 0.7, 0.06] : [s * 0.26, h + 0.21, 0.05],
        ha =
          kind === 'cheer'
            ? [s * 0.27, h + 0.98, 0.1]
            : kind === 'stand'
              ? [s * 0.25, h - 0.02, 0.12]
              : [s * 0.09, h + 0.08, 0.28];
      out.push([0, limb(0.062, 0.05, sh, el)], [2, limb(0.045, 0.036, el, ha)]);
      const hip = [s * 0.09, h + 0.05, 0],
        kn = kind === 'stand' ? [s * 0.1, 0.48, 0.02] : [s * 0.12, h - 0.02, 0.4],
        fo = kind === 'stand' ? [s * 0.1, 0.03, 0] : [s * 0.12, 0.03, 0.36];
      out.push([1, limb(0.095, 0.068, hip, kn)], [1, limb(0.066, 0.045, kn, fo)]);
    }
    out.push([2, limb(0.05, 0.05, [0, h + 0.52, 0], [0, h + 0.64, 0])]);
    out.push([3, new THREE.SphereGeometry(0.115, 10, 7).scale(0.9, 1.12, 0.98).translate(0, h + 0.75, 0.01)]);
    return out;
  };
  const sit = pose('sit'),
    geo = mergeGeometries(
      sit.map(([part, g]) => {
        g.deleteAttribute('uv');
        g.setAttribute('part', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(part), 1));
        return g;
      }),
    );
  for (const [name, kind] of [
    ['up', 'cheer'],
    ['stand', 'stand'],
  ])
    geo.setAttribute(
      name,
      new THREE.Float32BufferAttribute(
        pose(kind).flatMap(([, g]) => [...g.attributes.position.array]),
        3,
      ),
    );
  // for the head the way it faces is kept as it is, so that the hair knows front from back
  return geo;
}
let body = null;
export const SHIRTS = [
  0x4e8690, 0x23475a, 0xb7a585, 0xc06a50, 0x6f8f99, 0x2b3038, 0xd8d8cc, 0x5c7f74, 0x8c9fb4, 0x3d5f7a, 0xcdb27c,
  0x7a5560,
];
// all: [x, y, z, which way, standing (0 or 1), shirt] for each of them. light: uniforms of their own, for people who do not sit in this hall
export function seated(scene, all, light = {}) {
  body ??= person();
  const g = new THREE.InstancedBufferGeometry();
  for (const k in body.attributes) g.setAttribute(k, body.attributes[k]);
  g.setIndex(body.index);
  const seat = new Float32Array(all.length * 4),
    wear = new Uint8Array(all.length * 4),
    pose = new Float32Array(all.length);
  all.forEach(([x, y, z, ry, stand, kit], i) => {
    seat.set([x, y, z, ry], i * 4);
    wear.set([(kit >> 16) & 255, (kit >> 8) & 255, kit & 255, (rnd() * 255) | 0], i * 4);
    pose[i] = stand;
  });
  g.setAttribute('seat', new THREE.InstancedBufferAttribute(seat, 4));
  g.setAttribute('wear', new THREE.InstancedBufferAttribute(wear, 4, true));
  g.setAttribute('pose', new THREE.InstancedBufferAttribute(pose, 1));
  const joy = { value: 0 },
    more = { uJoy: joy, uTall: HALL.uTall, ...light },
    meshes = [false, true].map(ink => {
      const m = new THREE.Mesh(g, crowdPaint(ink, more));
      m.frustumCulled = false;
      scene.add(m);
      return m;
    });
  return { g, joy, meshes };
}
export function buildCrowd(scene) {
  const fixed = [],
    seats = [],
    last = [], // seats that stay free, but for the biggest evenings
    sit = (list, x, y, z, ry, stand = 0, kit) =>
      list.push([x, y, z, ry + (kit ? 0 : (rnd() - 0.5) * 0.5), stand, kit ?? SHIRTS[(rnd() * SHIRTS.length) | 0]]);
  for (const s of T.stands)
    for (let r = 0; r < s.rows; r++)
      for (let a = s.a + 0.4; a < s.b - 0.2; a += 0.62) {
        const side = s.side === 'left' || s.side === 'right';
        if (s.seat && side && Math.abs(((a + 13) % 6.6) - 5.9) <= 0.42) continue;
        const free = rnd() < 0.2;
        const [x, z, ry] = rowAt(s, r, a + (s.seat ? 0 : (rnd() - 0.5) * 0.2));
        sit(free ? last : seats, x, s.rise * (r + 1) - (s.seat ? 0.08 : 0.46), z, ry);
      }
  // officials in navy
  if (T.judges) for (const [x, z, ry] of CHAIRS) sit(fixed, x, 0, z, ry, 0, 0x28465c);
  sit(fixed, -4.66, 1.07, 0, Math.PI / 2, 0, 0x28465c);
  if (T.next)
    for (const [x, z, ry] of [
      [-SIDE - 1.4, -4.2, 0.2],
      [-SIDE + 1.2, 2.6, Math.PI],
      [SIDE + 1.1, -3.8, 0],
      [SIDE - 1.3, 3.1, Math.PI],
    ])
      sit(fixed, x, 0, z, ry, 1); // knocking up next door
  // Whoever comes first sits anywhere, so a hall that is half empty is empty all over.
  const order = seats.map((s, i) => [(i * 0.61803) % 1, s]).sort((a, b) => a[0] - b[0]),
    all = [...fixed, ...order.map(o => o[1]), ...last];
  const { g, joy, meshes } = seated(scene, all);
  // Fill only this share of the seats. Officials and players next door always stay; below 0 there is nobody at all, above 1 not one seat is free.
  const fill = share =>
    (g.instanceCount =
      share < 0 ? 0 : fixed.length + Math.round(seats.length * Math.min(1, share)) + (share > 1 ? last.length : 0));
  fill(1);
  return { joy, fill, meshes };
}
