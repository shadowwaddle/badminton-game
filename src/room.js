// The hall: a modern badminton venue. Every surface has a small hand-made texture, and its light is worked out once at the start and stored in the
// corners of the shapes, so soft, even hall lighting costs the phone almost nothing while playing.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { merge, tint, turned, ball, place, box } from './shapes.js';
import { detail, FX } from './surface.js';
import { MIRRORED } from './picture.js';
import { THEMES } from './themes.js';

let T = THEMES.club; // the place being built

export const ROOM = { x: 18, back: -14.5, front: 17, top: 13.4 },
  SIDE = 10.2; // SIDE: middle of the courts next door
let seed = 7;
export const setPlace = kind => {
  T = THEMES[kind] ?? THEMES.club;
  seed = 7;
  FX.sun.value = T.sun ? 1 : 0;
  return T;
};
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const between = (a, b) => a + rnd() * (b - a),
  pick = a => a[(rnd() * a.length) | 0];
export function paint(w, h, draw, { repeat = true, soft = false, hd = 1 } = {}) {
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
  if (!soft) t.magFilter = THREE.NearestFilter;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const hsl = (h, s, l) => `hsl(${h},${s}%,${l}%)`;

// Long strip lights run beside each court, never over it, so nobody looks up into one.
export const STRIPS = [-14.9, -5.1, 5.1, 14.9],
  LAMPS = [];
for (const x of STRIPS) for (const z of [-11, -5.5, 0, 5.5, 11]) LAMPS.push([x, 10.6, z]);
const corner = (d, k = 0.36, w = 0.7) => 1 - k * Math.exp(-Math.max(0, d) / w);
export function light(x, y, z, nx, ny, nz, out) {
  let r = 0.2 + 0.05 * ny,
    g = 0.215 + 0.05 * ny,
    b = 0.235 + 0.045 * ny;
  for (const [lx, ly, lz] of LAMPS) {
    const dx = lx - x,
      dy = ly - y,
      dz = lz - z,
      d2 = dx * dx + dy * dy + dz * dz,
      d = Math.sqrt(d2),
      f = (Math.max(0, ((nx * dx + ny * dy + nz * dz) / d) * 0.8 + 0.2) * (y > 10.4 ? 0.35 : 1) * 13) / (30 + d2);
    r += f * 0.6;
    g += f * 0.585;
    b += f * 0.545;
  }
  const near = Math.exp(-((x / 6.5) ** 2) - (z / 10) ** 2);
  const d = T.dark;
  r *= d + near * (1.2 - d);
  g *= d + near * (1.19 - d);
  b *= d + 0.02 + near * (1.16 - d); // the show court is lit brightest
  let k = 1;
  if (Math.abs(ny) < 0.5) k *= corner(y);
  if (Math.abs(nx) < 0.5) k *= corner(ROOM.x - Math.abs(x));
  if (Math.abs(nz) < 0.5) k *= corner(z - ROOM.back);
  out[0] = r * k;
  out[1] = g * k;
  out[2] = b * k;
  return out;
}
function shade(g, tone) {
  // multiply the light into the vertex colours
  const p = g.attributes.position,
    n = g.attributes.normal,
    c = g.attributes.color ?? new THREE.BufferAttribute(new Float32Array(p.count * 3).fill(1), 3),
    o = [0, 0, 0];
  g.setAttribute('color', c);
  const t = new THREE.Color(tone ?? 0xffffff);
  for (let i = 0; i < p.count; i++) {
    light(p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i), o);
    c.setXYZ(i, c.getX(i) * o[0] * t.r, c.getY(i) * o[1] * t.g, c.getZ(i) * o[2] * t.b);
  }
  return g;
}
// A box cut fine enough to hold soft light, textured by its real size in metres.
function slab(w, h, d, x, y, z, tile = 2, tone, cut = 0.9, along) {
  const n = v => Math.max(1, Math.min(34, Math.ceil(v / cut))),
    g = new THREE.BoxGeometry(w, h, d, n(w), n(h), n(d)).translate(x, y, z).toNonIndexed(),
    p = g.attributes.position,
    m = g.attributes.normal,
    u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const X = p.getX(i),
      Y = p.getY(i),
      Z = p.getZ(i),
      ax = Math.abs(m.getX(i)),
      ay = Math.abs(m.getY(i));
    let a = ax > 0.5 ? Z : X,
      b = ay > 0.5 ? Z : Y;
    if (along) [a, b] = [b, a];
    u.setXY(i, a / tile, b / tile);
  }
  return shade(g, tone);
}

const TEX = {
  wall: () => {
    const { kind, h: hue, s: sat, l: base } = T.wall;
    return paint(
      256,
      256,
      (g, w, h) => {
        const grain = (x, y, bw, bh, l, n) => {
          for (let k = 0; k < n; k++) {
            g.fillStyle = hsl(hue, sat, l + between(-3.4, 3));
            g.fillRect(x + ((rnd() * bw * 2) | 0) / 2, y + ((rnd() * bh * 2) | 0) / 2, between(1, 5) / 2, 0.5);
          }
        };
        if (kind === 'drape') {
          // heavy curtain: soft folds with a woven face
          for (let x = 0; x < w; x += 0.5) {
            const f = Math.sin((x / w) * Math.PI * 2 * 7) * 0.6 + Math.sin((x / w) * Math.PI * 2 * 3 + 1) * 0.4;
            g.fillStyle = hsl(hue, sat, base * (1 + f * 0.34));
            g.fillRect(x, 0, 0.5, h);
          }
          for (let k = 0; k < 9000; k++) {
            g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,10,.12)';
            g.fillRect(((rnd() * w * 2) | 0) / 2, ((rnd() * h * 2) | 0) / 2, 0.5, between(0.5, 2));
          }
          return;
        }
        if (kind === 'panel') {
          // smooth wall panels with shadow gaps and fixings
          for (let r = 0; r < 2; r++)
            for (let c = 0; c < 2; c++) {
              const x = c * 128,
                y = r * 128,
                l = base + between(-1.4, 1.4);
              g.fillStyle = hsl(hue, sat, l);
              g.fillRect(x, y, 128, 128);
              grain(x, y, 126, 126, l, 1500);
              g.fillStyle = hsl(hue, sat, l + 7);
              g.fillRect(x + 1.5, y + 1.5, 125, 0.5);
              g.fillStyle = hsl(hue, sat, l * 0.45);
              g.fillRect(x, y, 128, 1.5);
              g.fillRect(x, y, 1.5, 128);
              for (const a of [7, 121]) for (const b of [7, 121]) g.fillRect(x + a, y + b, 1, 1);
            }
          return;
        }
        const brick = kind === 'brick',
          bw = brick ? 32 : 64,
          bh = brick ? 16 : 32,
          gap = brick ? 1.5 : 2.5;
        g.fillStyle = brick ? hsl(36, 14, 58) : hsl(hue, sat - 2, base - 11);
        g.fillRect(0, 0, w, h);
        for (let r = 0; r < h / bh; r++)
          for (let c = -1; c < w / bw; c++) {
            const x = c * bw + ((r % 2) * bw) / 2,
              y = r * bh,
              l = brick ? base + between(-8, 6) : between(base - 2, base + 3);
            g.fillStyle = hsl(hue, sat, l);
            g.fillRect(x + 1, y + 1, bw - gap, bh - gap);
            g.fillStyle = hsl(hue, sat - 2, l + 5);
            g.fillRect(x + 1, y + 1, bw - gap, 0.5);
            g.fillStyle = hsl(hue, sat + 2, l - 6);
            g.fillRect(x + 1, y + bh - gap + 0.5, bw - gap, 0.5);
            grain(x + 2, y + 2, bw - 5, bh - 5, l, brick ? 34 : 130);
            for (let k = 0; k < (brick ? 1 : 5); k++) {
              g.fillStyle = hsl(hue, sat + 2, l - 9);
              g.fillRect(x + 3 + ((rnd() * (bw - 9) * 2) | 0) / 2, y + 3 + ((rnd() * (bh - 8) * 2) | 0) / 2, 1, 1);
            }
          }
      },
      { hd: 2 },
    );
  },
  clad: () =>
    paint(
      128,
      128,
      (g, w, h) => {
        for (let x = 0; x < w; x += 16) {
          const q = [
            '#8b989d',
            '#a5b0b4',
            '#c3cccd',
            '#d8dfe0',
            '#dfe5e5',
            '#d3dadb',
            '#c6cfd1',
            '#bcc6c8',
            '#b9c3c6',
            '#b5bfc2',
            '#adb8bb',
            '#9ca8ad',
            '#8a979c',
            '#7f8d93',
            '#78868c',
            '#7d8a90',
          ];
          q.forEach((c, i) => {
            g.fillStyle = c;
            g.fillRect(x + i, 0, 1, h);
          });
          g.fillStyle = '#6d7a80';
          g.fillRect(x + 8, 20, 1.5, 1.5);
          g.fillRect(x + 8, 84, 1.5, 1.5);
          g.fillStyle = '#e9eeee';
          g.fillRect(x + 8, 19.5, 1, 0.5);
          g.fillRect(x + 8, 83.5, 1, 0.5);
        }
        for (let k = 0; k < 260; k++) {
          g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,.1)' : 'rgba(30,50,60,.08)';
          g.fillRect((rnd() * w) | 0, (rnd() * h) | 0, 0.5, between(4, 30));
        }
      },
      { hd: 2 },
    ), // ribbed metal with its screws
  pad: () =>
    paint(
      128,
      128,
      (g, w, h) => {
        const [face, top, seam, thread] = T.pad;
        g.fillStyle = face;
        g.fillRect(0, 0, w, h);
        for (let k = 0; k < 5000; k++) {
          g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,10,40,.08)';
          g.fillRect(((rnd() * w * 2) | 0) / 2, ((rnd() * h * 2) | 0) / 2, 0.5, 0.5);
        }
        g.fillStyle = top;
        g.fillRect(2, 1, w - 6, 1.5);
        g.fillStyle = seam;
        g.fillRect(w - 3, 0, 3, h);
        g.fillRect(0, 0, 0.5, h);
        g.fillStyle = thread;
        for (let y = 3; y < h; y += 4) {
          g.fillRect(4, y, 0.5, 2);
          g.fillRect(w - 7, y, 0.5, 2);
        }
      },
      { hd: 2 },
    ), // stitched vinyl
};

function sprite(w, h, x, y, z, ry, draw, res = 48, lit = 1) {
  // something painted or printed, fixed to a wall
  const t = paint((w * res) | 0, (h * res) | 0, draw, { repeat: false, hd: 3 }),
    m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: t, transparent: true, color: new THREE.Color(lit, lit, lit) }),
    );
  m.position.set(x, y, z);
  m.rotation.y = ry;
  m.userData.redraw = () => {
    const c = t.image.getContext('2d');
    c.clearRect(0, 0, (w * res) | 0, (h * res) | 0);
    draw(c, (w * res) | 0, (h * res) | 0);
    t.needsUpdate = true;
  };
  return m;
}
const letters = (g, s, x, y, size, color, align = 'center') => {
  g.font = `${size}px "Jersey 10", monospace`;
  g.textAlign = align;
  g.textBaseline = 'middle';
  g.fillStyle = color;
  g.fillText(s, x, y, g.wide - 18);
};
function bake(g, w, h, x0, x1, z0, z1, gain) {
  // lay the light over a floor picture, blended smoothly
  const lw = 72,
    lh = 96,
    c = document.createElement('canvas');
  c.width = lw;
  c.height = lh;
  const q = c.getContext('2d'),
    im = q.createImageData(lw, lh),
    o = [0, 0, 0],
    enc = v => 255 * Math.pow(Math.min(1, v), 1 / 2.2);
  for (let j = 0; j < lh; j++)
    for (let i = 0; i < lw; i++) {
      light(x0 + (i / (lw - 1)) * (x1 - x0), 0, z0 + (j / (lh - 1)) * (z1 - z0), 0, 1, 0, o);
      const k = (j * lw + i) * 4;
      for (let e = 0; e < 3; e++) im.data[k + e] = enc(o[e] * gain);
      im.data[k + 3] = 255;
    }
  q.putImageData(im, 0, 0);
  g.globalCompositeOperation = 'multiply';
  g.imageSmoothingEnabled = true;
  g.drawImage(c, 0, 0, w, h);
  g.globalCompositeOperation = 'source-over';
}
const marks = (g, X, Z, S, x0, c) => {
  g.fillStyle = c;
  const v = (x, a, b) => g.fillRect(X(x0 + x) - S * 0.02, Z(a), Math.max(1, S * 0.04), Z(b) - Z(a)),
    h = z => g.fillRect(X(x0 - 3.05), Z(z) - S * 0.02, 6.1 * S, Math.max(1, S * 0.04));
  for (const s of [-1, 1]) {
    v(s * 3.03, -6.7, 6.7);
    v(s * 2.57, -6.7, 6.7);
    h(s * 6.68);
    h(s * 5.92);
    h(s * 2);
  }
  v(0, -6.7, -2);
  v(0, 2, 6.7);
};
export function floorTexture() {
  // pale sprung maple, with the mats of the courts next door
  const S = 34,
    w = (ROOM.x * 2 * S) | 0,
    h = ((ROOM.front - ROOM.back) * S) | 0,
    X = x => (x + ROOM.x) * S,
    Z = z => (z - ROOM.back) * S;
  return paint(
    w,
    h,
    g => {
      const PW = 4;
      for (let x = 0; x < w; x += PW)
        for (let y = -between(0, 90); y < h;) {
          const len = between(40, 110),
            l = between(T.floor.l - 4, T.floor.l + 3),
            hue = between(T.floor.h - 2, T.floor.h + 3),
            sat = T.floor.s;
          g.fillStyle = hsl(hue, sat, l);
          g.fillRect(x, y, PW, len);
          for (let k = 0; k < 5; k++) {
            g.fillStyle = hsl(hue, sat - 2, l + between(-6, 2));
            g.fillRect(x + ((rnd() * PW * 2) | 0) / 2, y + rnd() * len * 0.8, 0.5, between(6, 30));
          }
          g.fillStyle = 'rgba(80,44,16,.4)';
          g.fillRect(x, y, 0.5, len);
          g.fillStyle = 'rgba(80,44,16,.5)';
          g.fillRect(x, y, PW, 0.5);
          y += len;
        }
      if (T.floor.gym) {
        // the basketball court underneath everything else
        g.strokeStyle = T.floor.gym;
        g.lineWidth = 0.05 * S;
        g.strokeRect(X(-7.6), Z(-13.6), 15.2 * S, 28 * S);
        for (const [z, a] of [
          [-12, 0],
          [12.8, Math.PI],
        ]) {
          g.beginPath();
          g.arc(X(0), Z(z), 6.75 * S, a, a + Math.PI);
          g.stroke();
          g.strokeRect(X(-2.45), a ? Z(8.6) : Z(-13.6), 4.9 * S, 5.8 * S);
        }
      }
      for (const s of T.next ? [-1, 1] : []) {
        g.fillStyle = T.next;
        g.fillRect(X(s * SIDE - 3.9), Z(-7.7), 7.8 * S, 15.4 * S);
        marks(g, X, Z, S, s * SIDE, '#dfe9e2');
      }
      bake(g, w, h, -ROOM.x, ROOM.x, ROOM.back, ROOM.front, 0.92);
    },
    { repeat: false, hd: 2 },
  );
}
export const MAT = [8, 16];
export function matTexture() {
  // the show court: a green competition mat with a fine grain, roll seams, and scuffs where people lunge
  const S = 64,
    [mw, ml] = MAT,
    w = mw * S,
    h = ml * S,
    X = x => (x + mw / 2) * S,
    Z = z => (z + ml / 2) * S;
  const t = paint(w, h, () => {}, { repeat: false, hd: 3 }),
    g = t.image.getContext('2d'),
    keep = seed;
  const draw = () => {
    seed = keep;
    const M = T.mat;
    g.fillStyle = M.out;
    g.fillRect(0, 0, w, h);
    g.fillStyle = M.in;
    g.fillRect(X(-3.05), Z(-6.7), 6.1 * S, 13.4 * S);
    if (M.wood)
      // no mat: varnished boards, stained inside the lines
      for (let x = 0; x < w; x += 5)
        for (let y = -between(0, 120); y < h;) {
          const len = between(70, 190);
          g.fillStyle = rnd() < 0.5 ? `rgba(255,225,170,${between(0, 0.16)})` : `rgba(70,30,5,${between(0, 0.18)})`;
          g.fillRect(x, y, 5, len);
          for (let k = 0; k < 4; k++) {
            g.fillStyle = `rgba(80,38,10,${between(0.05, 0.16)})`;
            g.fillRect(x + ((rnd() * 15) | 0) / 3, y + rnd() * len * 0.8, 0.34, between(10, 50));
          }
          g.fillStyle = 'rgba(60,28,8,.42)';
          g.fillRect(x, y, 0.34, len);
          g.fillRect(x, y, 5, 0.34);
          y += len;
        }
    g.fillStyle = 'rgba(0,20,24,.2)';
    if (!M.wood) for (const x of [-2, 0, 2]) g.fillRect(X(x) + 7, 0, 1, h);
    for (let k = 0; k < 620; k++) {
      const s = rnd() < 0.5 ? -1 : 1,
        hot = pick([
          [0, 4.2, 1.4, 1.1],
          [0, 2.4, 2.2, 0.5],
          [0, 6, 2.2, 0.5],
          [2, 3.5, 0.7, 2],
        ]);
      let x = X(hot[0] * (rnd() < 0.5 ? -1 : 1) + between(-1, 1) * hot[2]),
        y = Z(s * (hot[1] + between(-1, 1) * hot[3])),
        a = between(-0.8, 0.8) + (rnd() < 0.35 ? 1.57 : 0);
      const n = between(5, 20),
        bend = between(-0.06, 0.06);
      g.fillStyle = rnd() < 0.6 ? `rgba(10,40,34,${between(0.08, 0.22)})` : `rgba(220,245,230,${between(0.05, 0.13)})`;
      for (let i = 0; i < n; i++) {
        g.fillRect(((x * 3) | 0) / 3, ((y * 3) | 0) / 3, rnd() < 0.7 ? 0.67 : 1.33, 0.34);
        x += Math.cos(a) * 1.1;
        y += Math.sin(a) * 1.1;
        a += bend;
      }
    }
    g.globalAlpha = 0.85;
    letters(g, M.text, w / 2, Z(-7.36), 44, M.ink);
    letters(g, M.text, w / 2, Z(7.36), 44, M.ink);
    g.globalAlpha = 1;
    bake(g, w, h, -mw / 2, mw / 2, -ml / 2, ml / 2, 1.02);
    t.needsUpdate = true;
  };
  draw();
  document.fonts?.load('44px "Jersey 10"').then(draw);
  return t;
}

const tier = r => [T.from + r, T.rise * (r + 1)]; // where each row of side seating is, and how high
export function buildRoom(scene) {
  const B = { wall: [], clad: [], pad: [], plain: [] },
    { x: RX, back, front, top } = ROOM,
    L = front - back,
    mid = (front + back) / 2,
    signs = [];
  const solid = (w, h, d, x, y, z, c, cut = 1.6) => B.plain.push(slab(w, h, d, x, y, z, 1, c, cut)),
    shape = g => B.plain.push(shade(g));
  // Walls: padding at the bottom, dark painted blockwork that a white shuttle shows up against, then pale metal cladding
  B.pad.push(slab(RX * 2, 1.7, 0.16, 0, 0.85, back + 0.08, 1.7));
  B.wall.push(slab(RX * 2, 6.2, 0.2, 0, 4.8, back - 0.1, 2.6));
  solid(RX * 2, 0.12, 0.2, 0, 7.92, back + 0.02, 0xe9edec);
  B.clad.push(slab(RX * 2, top - 7.9, 0.2, 0, (top + 7.9) / 2 + 0.4, back - 0.1, 1.6, T.clad));
  for (const s of [-1, 1]) {
    B.wall.push(slab(0.2, 7.9, L, s * (RX + 0.1), 3.95, mid, 2.6));
    B.clad.push(slab(0.2, top - 7.9, L, s * (RX + 0.1), (top + 7.9) / 2, mid, 1.6, T.clad));
  }
  B.wall.push(slab(RX * 2, 7.9, 0.2, 0, 3.95, front + 0.1, 2.6));
  B.clad.push(slab(RX * 2, top - 7.9, 0.2, 0, (top + 7.9) / 2, front + 0.1, 1.6, T.clad));
  // Roof: dark deck on white steel trusses
  solid(RX * 2, 0.2, L, 0, top + 0.1, mid, T.roof, 2.4);
  for (let z = -12; z < front; z += 5) {
    for (const y of [12.1, 13.2]) solid(RX * 2, 0.13, 0.13, 0, y, z, T.truss[0], 2.4);
    for (let i = 0; i < 24; i++) {
      const g = box(0.07, 1.45, 0.07, T.truss[1])
        .rotateZ((i % 2 ? 1 : -1) * 0.76)
        .translate(-RX + 0.75 + i * 1.5, 12.65, z);
      shape(g);
    }
  }
  const tubes = [];
  for (const x of STRIPS)
    for (let z = -13; z < front - 1; z += 2.75) {
      solid(0.42, 0.1, 2.3, x, 10.72, z, 0xdfe5e6);
      tubes.push(box(0.32, 0.05, 2.2, 0xffffff, x, 10.65, z));
      for (const e of [-0.8, 0.8]) solid(0.02, 1.4, 0.02, x, 11.45, z + e, 0x9aa5a8);
    }
  // High strip windows
  for (let i = -3; i <= (T.sun ? 3 : -4); i++)
    signs.push(
      sprite(
        3.9,
        1.5,
        i * 4.6,
        10,
        back + 0.04,
        0,
        (g, w, h) => {
          g.fillStyle = '#e4eaea';
          g.fillRect(0, 0, w, h);
          const q = g.createLinearGradient(0, 0, 0, h);
          q.addColorStop(0, '#7fb0d6');
          q.addColorStop(1, '#d9ebf2');
          g.fillStyle = q;
          for (let k = 0; k < 4; k++) g.fillRect(4 + (k * (w - 4)) / 4, 4, (w - 4) / 4 - 4, h - 8);
          g.fillStyle = 'rgba(255,255,255,.35)';
          for (let k = 0; k < 4; k++)
            for (let e = 0; e < 14; e++) g.fillRect(10 + (k * (w - 4)) / 4 + e, h - 14 - e * 3, 5, 3);
        },
        32,
        0.8,
      ),
    );
  // Show-court end: banner or big screen, flags, exits
  const [bg, edge, ink, title] = T.banner;
  signs.push(
    sprite(
      T.screen ? 9.6 : 7.4,
      T.screen ? 2.5 : 1.15,
      0,
      T.screen ? 6.1 : 6.75,
      back + 0.03,
      0,
      (g, w, h) => {
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);
        if (T.screen) {
          for (let k = 0; k < 7; k++) {
            g.fillStyle = `rgba(20,190,180,${0.05 + k * 0.022})`;
            g.beginPath();
            g.moveTo(w * (0.08 + k * 0.13), h);
            g.lineTo(w * (0.2 + k * 0.13), h);
            g.lineTo(w * (0.42 + k * 0.13), 0);
            g.lineTo(w * (0.3 + k * 0.13), 0);
            g.fill();
          }
          letters(g, title, w / 2, h * 0.4, 66, ink);
          letters(g, 'FEATHER  LIVE', w / 2, h * 0.76, 24, '#74f0dc');
          g.fillStyle = 'rgba(0,0,0,.28)';
          for (let y = 0; y < h; y += 2) g.fillRect(0, y, w, 0.67);
        } else letters(g, title, w / 2, h / 2 - 2, 42, ink);
        g.fillStyle = edge;
        g.fillRect(0, h - 7, w, 7);
        g.fillRect(0, 0, 10, h);
        g.fillRect(w - 10, 0, 10, h);
      },
      48,
      T.screen ? 0.8 : 0.72 * T.signs,
    ),
  );
  T.flags.forEach(([c, word], i) => {
    const pale = parseInt(c.slice(1, 3), 16) > 220;
    const x = (i < 3 ? -1 : 1) * (5.4 + (i % 3) * 1.75);
    signs.push(
      sprite(
        1.25,
        2.5,
        x,
        5.9,
        back + 0.03,
        0,
        (g, w, h) => {
          g.fillStyle = c;
          g.fillRect(0, 0, w, h);
          g.fillStyle = 'rgba(0,0,0,.13)';
          for (let k = 8; k < w; k += 15) g.fillRect(k, 0, 4, h);
          g.fillStyle = pale ? '#2a4a78' : '#f6f3ea';
          g.beginPath();
          g.moveTo(w * 0.24, h * 0.3);
          g.lineTo(w * 0.76, h * 0.3);
          g.lineTo(w * 0.6, h * 0.52);
          g.lineTo(w * 0.4, h * 0.52);
          g.fill();
          g.beginPath();
          g.arc(w / 2, h * 0.55, w * 0.1, 0, 7);
          g.fill();
          letters(g, word, w / 2, h * 0.76, 19, pale ? '#2a4a78' : '#f6f3ea');
        },
        40,
        0.62 * T.signs,
      ),
    );
  });
  for (const s of [-1, 1]) {
    signs.push(
      sprite(
        1.9,
        2.3,
        s * 12.6,
        1.15,
        back + 0.18,
        0,
        (g, w, h) => {
          g.fillStyle = '#d9dedd';
          g.fillRect(0, 0, w, h);
          for (const x of [5, w / 2 + 1]) {
            g.fillStyle = '#7f9298';
            g.fillRect(x, 5, w / 2 - 6, h - 5);
            g.fillStyle = '#a9c7d4';
            g.fillRect(x + 8, 14, w / 2 - 22, 40);
            g.fillStyle = '#e9eeee';
            g.fillRect(x + 5, 66, w / 2 - 16, 4);
          }
        },
        44,
        0.7 * T.signs,
      ),
    );
    signs.push(
      sprite(
        0.9,
        0.34,
        s * 12.6,
        2.6,
        back + 0.18,
        0,
        (g, w, h) => {
          g.fillStyle = '#1b8a4e';
          g.fillRect(0, 0, w, h);
          letters(g, 'EXIT', w / 2, h / 2, 18, '#eafff2');
        },
        48,
      ),
    );
  }
  // Tiered seats along both sides: grey steps, moulded blue seats
  for (const s of [-1, 1])
    for (let r = 0; r < T.rows; r++) {
      const [x, y] = tier(r),
        z0 = -12.6,
        z1 = 6.4;
      solid(1.0, y, z1 - z0, s * (x + 2.1), y / 2, (z0 + z1) / 2, T.step[r % 2], 1.6);
      solid(0.05, 0.035, z1 - z0, s * (x + 1.62), y + 0.01, (z0 + z1) / 2, 0xd8b23c, 1.6);
      if (!T.seat) {
        // a bleacher: one long varnished plank to sit on
        for (const e of [0, 0.17])
          solid(0.15, 0.05, z1 - z0, s * (x + 2.02 + e), y + 0.38, (z0 + z1) / 2, 0xd0a468, 1.6);
        for (let z = z0 + 0.6; z < z1; z += 2.1) solid(0.3, 0.36, 0.06, s * (x + 2.1), y + 0.18, z, 0x6a5136);
        continue;
      }
      for (let z = z0 + 0.4; z < z1; z += 0.62)
        if (Math.abs(((z + 13) % 6.6) - 5.9) > 0.42) {
          const g = merge([
            box(0.42, 0.05, 0.46, T.seat[0], 0, 0.4, 0),
            box(0.05, 0.4, 0.46, T.seat[1], s * 0.22, 0.62, 0),
            box(0.06, 0.4, 0.06, 0x545f66, 0, 0.2, 0),
          ]);
          shape(g.translate(s * (x + 2.2), y, z));
        }
    }
  // Low advertising boards round the show court
  const board = (len, x, z, ry, k) => {
    signs.push(
      sprite(
        len,
        0.62,
        x,
        0.33,
        z,
        ry,
        (g, w, h) => {
          const [bg, fg, s] = T.boards[k % 4];
          g.fillStyle = bg;
          g.fillRect(0, 0, w, h);
          g.fillStyle = 'rgba(0,0,0,.25)';
          g.fillRect(w - 2, 0, 2, h);
          g.fillRect(0, h - 3, w, 3);
          letters(g, s, w / 2, h / 2 + 1, 27, fg);
        },
        44,
        T.lit,
      ),
    );
    const g = slab(len, 0.6, 0.12, 0, 0, 0, 1, 0x26343a, 2);
    g.rotateY(ry).translate(x - Math.sin(ry) * 0.08, 0.31, z - Math.cos(ry) * 0.08);
    B.plain.push(g);
  };
  for (let i = 0; i < 4; i++) board(2.95, -4.5 + i * 3, -9.7, 0, i);
  for (const s of [-1, 1])
    for (let i = 0; i < 5; i++)
      board(2.95, s * 6.05, -8.1 + i * 3 + (i > 2 ? 1.2 : 0), (-s * Math.PI) / 2, i * 3 + (s > 0 ? 1 : 0));
  if (T.hoops)
    // folded away to the sides, clear of the shuttle
    for (const s of [-1, 1]) {
      const x = s * 8.6;
      solid(1.8, 1.05, 0.05, x, 3.5, back + 1.3, 0xf0eee6);
      solid(0.6, 0.45, 0.06, x, 3.35, back + 1.32, 0xd8cdbb);
      solid(0.08, 0.08, 1.3, x, 3.7, back + 0.65, 0x5a5f66);
      shape(
        tint(new THREE.TorusGeometry(0.23, 0.018, 8, 24), 0xd8582c)
          .rotateX(Math.PI / 2)
          .translate(x, 3.05, back + 1.6),
      );
      shape(tint(new THREE.CylinderGeometry(0.22, 0.13, 0.42, 10, 3, true), 0xe8e6de).translate(x, 2.83, back + 1.6));
    }
  // The courts next door
  const beside = T.next ? [-1, 1] : [];
  for (const s of beside)
    for (const e of [-1, 1]) {
      shape(
        turned(
          [
            [0.24, 0, 0x2b3a40],
            [0.22, 0.09],
            [0.04, 0.12],
            [0.03, 0.16, 0xe8ecea],
            [0.03, 1.53],
          ],
          12,
        ).translate(s * SIDE + e * 3.1, 0, 0),
      );
    }
  for (const s of beside) solid(6.1, 0.07, 0.03, s * SIDE, 1.49, 0, 0xffffff);
  // Umpire's chair: white steel ladder, blue seat, a little desk
  for (const x of [-4.95, -4.28]) for (const z of [-0.3, 0.3]) solid(0.05, 1.5, 0.05, x, 0.75, z, 0xeef1f0);
  for (const y of [0.35, 0.72, 1.1]) solid(0.05, 0.05, 0.6, -4.28, y, 0, 0xeef1f0);
  solid(0.7, 0.07, 0.66, -4.62, 1.5, 0, 0x2b63a0);
  solid(0.07, 0.62, 0.64, -4.95, 1.85, 0, 0x3470b0);
  solid(0.3, 0.04, 0.62, -4.16, 1.95, 0, 0xeef1f0);
  for (const z of [-0.29, 0.29]) solid(0.66, 0.05, 0.05, -4.55, 1.9, z, 0xeef1f0);
  // Officials' chairs, players' chairs with bags, towels and bottles
  const chair = (x, z, ry, c = 0x2b63a0) => {
    const g = merge([
      box(0.46, 0.05, 0.44, c, 0, 0.45, 0),
      box(0.46, 0.42, 0.05, c, 0, 0.72, -0.21),
      ...[-0.2, 0.2].flatMap(a => [-0.19, 0.19].map(b => box(0.035, 0.45, 0.035, 0xb9c2c4, a, 0.22, b))),
    ]);
    shape(g.rotateY(ry).translate(x, 0, z));
  };
  CHAIRS.forEach(([x, z, ry]) => chair(x, z, ry));
  for (const z of [1.7, 2.35, -1.7, -2.35]) chair(5.35, z, -Math.PI / 2, 0xd8433f);
  const bag = (x, y, z, c, t, a) =>
    shape(
      merge([carve6(c), box(0.05, 0.03, 0.34, t, 0, 0.17, 0), box(0.29, 0.02, 0.74, t, 0, -0.05, 0)])
        .rotateY(a)
        .translate(x, y, z),
    );
  const carve6 = c => {
    const g = turned(
      [
        [0.02, -0.42, c],
        [0.13, -0.39],
        [0.16, -0.2],
        [0.16, 0.2],
        [0.13, 0.39],
        [0.02, 0.42],
      ],
      14,
    );
    return g.rotateX(Math.PI / 2).scale(1, 1, 1);
  };
  bag(5.35, 0.17, 3.1, 0x2a4a88, 0xf1efe6, 0.1);
  bag(5.35, 0.17, -3.2, 0xb5383a, 0xf1efe6, -0.15);
  solid(0.36, 0.05, 0.42, 5.33, 0.5, 2.35, 0xf4f1e6);
  solid(0.085, 0.32, 0.36, 5.56, 0.79, 1.7, 0xf4f1e6);
  for (const [z, c] of [
    [2.02, 0x4fa3d8],
    [2.1, 0xf0f3f2],
    [-2.02, 0xd8743c],
  ])
    shape(
      turned(
        [
          [0.034, 0, c],
          [0.036, 0.15],
          [0.02, 0.18],
          [0.018, 0.21, 0x22303a],
          [0.018, 0.235],
        ],
        12,
      ).translate(5.0, 0, z),
    );
  for (const z of [0.55, 0.68, 0.81])
    shape(
      turned(
        [
          [0.036, 0, 0xf2f2ea],
          [0.036, 0.1, 0x2f8a6d],
          [0.036, 0.28, 0xf2f2ea],
          [0.036, 0.4],
        ],
        14,
      ).translate(5.1, 0, z),
    ); // tubes of shuttles
  for (const [k, list] of Object.entries(B)) {
    const m = new THREE.Mesh(
      merge(
        list.map(g => {
          if (k === 'plain' && g.attributes.uv) g.deleteAttribute('uv');
          return g.index ? g.toNonIndexed() : g;
        }),
      ),
      detail(
        new THREE.MeshBasicMaterial({
          vertexColors: true,
          map: TEX[k]?.() ?? null,
          side: k === 'plain' ? THREE.DoubleSide : THREE.FrontSide,
        }),
        {
          wall: { bump: 2.6, grain: 0.26, size: 110 },
          clad: { bump: 0.7, grain: 0.1, size: 80, gloss: 0.05 },
          pad: { bump: 1.6, grain: 0.16, size: 150, gloss: 0.12 },
          plain: { grain: 0.13, size: 140 },
        }[k],
      ),
    );
    if (k !== 'plain') m.layers.enable(MIRRORED);
    m.matrixAutoUpdate = false;
    scene.add(m);
  }
  {
    const m = new THREE.Mesh(
      merge(tubes),
      new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(5.2, 5.4, 5.4) }),
    );
    m.layers.enable(MIRRORED);
    scene.add(m);
  }
  shafts(scene);
  for (const s of signs) scene.add(s);
  const cord = paint(
    32,
    32,
    (g, w) => {
      g.fillStyle = '#1a262ca0';
      for (let k = 0; k < w; k += 8) {
        g.fillRect(k, 0, 2, w);
        g.fillRect(0, k, w, 2);
      }
    },
    { soft: true },
  );
  cord.repeat.set(14, 2);
  for (const s of beside) {
    const n = new THREE.Mesh(
      new THREE.PlaneGeometry(6.1, 0.72),
      new THREE.MeshBasicMaterial({ map: cord, transparent: true, depthWrite: false, side: THREE.DoubleSide }),
    );
    n.position.set(s * SIDE, 1.12, 0);
    scene.add(n);
  }
  document.fonts?.load('26px "Jersey 10"').then(() => signs.forEach(s => s.userData.redraw()));
}
// Dusty air: light hangs just under the lamps and slants in from the high windows. Kept away from the court, so play stays crystal clear.
function shafts(scene) {
  const parts = [];
  for (const x of STRIPS) {
    const g = new THREE.PlaneGeometry(1, 1, 1, 1);
    const p = g.attributes.position;
    [
      [-0.3, 10.6],
      [0.3, 10.6],
      [-1.7, 6.4],
      [1.7, 6.4],
    ].forEach(([dx, y], i) => p.setXYZ(i, x + dx, y, 0));
    for (let z = -12; z < 6; z += 3) parts.push(g.clone().translate(0, 0, z));
  }
  for (let i = -3; i <= (T.sun ? 3 : -4); i++)
    for (const e of [-1, 0, 1]) {
      const g = new THREE.PlaneGeometry(1, 1, 1, 1),
        p = g.attributes.position,
        x = i * 4.6 + e * 1.1;
      [
        [x - 0.8, 10.7, -14.3],
        [x + 0.8, 10.7, -14.3],
        [x - 2.9, 3.6, -9.6],
        [x + 0.4, 3.6, -9.6],
      ].forEach((q, k) => p.setXYZ(k, ...q));
      parts.push(g);
    }
  const m = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { t: FX.time },
    vertexShader:
      'varying vec2 vUv; varying vec3 vP; void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 vUv; varying vec3 vP; uniform float t; float h(vec3 p) { return fract(sin(dot(p, vec3(12.99, 78.23, 37.7))) * 43758.5); } float n(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h(i), h(i + vec3(1, 0, 0)), f.x), mix(h(i + vec3(0, 1, 0)), h(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h(i + vec3(0, 0, 1)), h(i + vec3(1, 0, 1)), f.x), mix(h(i + vec3(0, 1, 1)), h(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
      void main() { float side = smoothstep(0., .45, vUv.x) * smoothstep(1., .55, vUv.x), k = side * vUv.y * vUv.y * (.55 + .75 * n(vP * .9 + vec3(t * .12, -t * .07, 0.))); gl_FragColor = vec4(vec3(.8, .92, 1.) * k * .04, 1.); }`,
  });
  const mesh = new THREE.Mesh(merge(parts.map(g => g.toNonIndexed())), m);
  mesh.renderOrder = 6;
  scene.add(mesh);
}
// Line judges sit at the corners, the service judge opposite the umpire: [x, z, facing]
const CHAIRS = [
  [-5.3, -6.6, Math.PI / 2],
  [5.3, -6.6, -Math.PI / 2],
  [-3.05, -8.7, 0],
  [3.05, -8.7, 0],
  [5.3, 0, -Math.PI / 2],
];

// People watching: on the benches, along both balconies, at the bar.
export function buildCrowd(scene) {
  const seats = [],
    sit = (x, y, z, ry, stand = 0, kit) =>
      seats.push([x, y, z, ry + (kit ? 0 : between(-0.25, 0.25)), between(0.95, 1.04), stand, kit]);
  for (const s of [-1, 1])
    for (let r = 0; r < T.rows; r++) {
      const [x, y] = tier(r);
      for (let z = -12.2; z < 6.4; z += 0.62)
        if (Math.abs(((z + 13) % 6.6) - 5.9) > 0.42 && rnd() > 0.3)
          sit(s * (x + 2.17), y - 0.05, z, (-s * Math.PI) / 2);
    }
  for (const [x, z, ry] of CHAIRS) sit(x, 0, z, ry, 0, 0x1f3f66);
  sit(-4.66, 1.07, 0, Math.PI / 2, 0, 0x1f3f66); // officials in navy
  if (T.next) sit(-SIDE - 1.4, 0, -4.2, 0.2, 1);
  sit(-(T.next ? SIDE - 1.2 : 7.4), 0, T.next ? 2.6 : -9.6, T.next ? Math.PI : 0.6, 1);
  if (T.next) sit(SIDE + 1.1, 0, -3.8, 0, 1);
  sit(T.next ? SIDE - 1.3 : 7.4, 0, T.next ? 3.1 : -9.6, T.next ? Math.PI : -0.6, 1); // knocking up next door
  const time = { value: 0 },
    joy = { value: 0 },
    white = 0xffffff,
    mat = new THREE.MeshBasicMaterial({ vertexColors: true });
  mat.onBeforeCompile = s => {
    s.uniforms.uT = time;
    s.uniforms.uJoy = joy;
    s.vertexShader = `uniform float uT, uJoy;\n${s.vertexShader}`.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
    float ph = instanceMatrix[3].x * 3.7 + instanceMatrix[3].z * 5.3 + instanceMatrix[3].y;
    transformed.y += max(0., sin(uT * 9. + ph)) * .16 * uJoy; transformed.x += sin(uT * .8 + ph * 2.) * .016 * position.y; transformed.z += sin(uT * .6 + ph) * .012 * position.y;`,
    );
  };
  detail(mat, { grain: 0.3, size: 75 });
  const soft = raw => {
    const g = toCreasedNormals(raw, 1.2);
    const p = g.attributes.position,
      n = g.attributes.normal,
      c = g.attributes.color;
    for (let i = 0; i < p.count; i++) {
      const k = 0.62 + 0.3 * n.getY(i) + 0.22 * n.getZ(i) + 0.08 * n.getX(i);
      c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * k);
    }
    return g;
  };
  const limb = (r0, r1, a, b) => {
    const A = new THREE.Vector3(...a),
      D = new THREE.Vector3(...b).sub(A),
      l = D.length();
    return turned(
      [
        [r0, 0, white],
        [r1, l],
        [r1 * 0.3, l + 0.03],
      ],
      6,
    )
      .applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()))
      .translate(...a);
  };
  const parts = up => {
    const h = up ? 0.92 : 0.5,
      chest = turned(
        [
          [0.12, 0, white],
          [0.15, 0.05],
          [0.155, 0.28],
          [0.18, 0.42],
          [0.13, 0.53],
          [0.055, 0.58],
        ],
        9,
      )
        .scale(1.08, 1, 0.72)
        .translate(0, h, 0),
      arms = [-1, 1].flatMap(s => [
        limb(0.052, 0.045, [s * 0.19, h + 0.46, 0], [s * 0.24, h + 0.2, 0.04]),
        limb(0.045, 0.034, [s * 0.24, h + 0.2, 0.04], [s * 0.1, h + (up ? 0.12 : 0.06), 0.27]),
      ]);
    const legs = up
      ? [-1, 1].map(s => limb(0.078, 0.05, [s * 0.09, h + 0.03, 0], [s * 0.1, 0.05, 0.02]))
      : [-1, 1].flatMap(s => [
          limb(0.085, 0.066, [s * 0.09, h + 0.04, 0], [s * 0.11, h - 0.02, 0.4]),
          limb(0.062, 0.042, [s * 0.11, h - 0.02, 0.4], [s * 0.11, 0.04, 0.36]),
        ]);
    const head = [
        place(ball(0.1, white, 1), 0, h + 0.72, 0.01, 0.88, 1.12, 0.98),
        limb(0.045, 0.045, [0, h + 0.54, 0], [0, h + 0.64, 0]),
        ...[-1, 1].map(s => place(ball(0.036, white, 0), s * 0.1, h + (up ? 0.12 : 0.06), 0.29)),
      ],
      hair = [place(ball(0.11, white, 1), 0, h + 0.755, -0.022, 0.92, 0.98, 0.95)];
    return [[...arms, chest], legs, head, hair].map(l => soft(merge(l)));
  };
  const tones = [
    [0xb5504a, 0xd0a65a, 0x5a8f88, 0xe6e2d6, 0x5a77a5, 0x8a6a94, 0x7d9a78, 0xc98a66, 0x4a5262, 0xb8c4c8, 0xe6e2d6],
    [0x2c3148, 0x4a3427, 0x59606e, 0x7d6a4d],
    [0xf0c39c, 0xd49a6c, 0x9c6844, 0x6f4731],
    [0x2a1b17, 0x55321f, 0xb98a4a, 0x17141a, 0x7d4128],
  ];
  const m4 = new THREE.Matrix4(),
    q4 = new THREE.Quaternion(),
    Y = new THREE.Vector3(0, 1, 0),
    col = new THREE.Color(),
    o = [0, 0, 0];
  const crowdMeshes = [];
  for (const up of [0, 1]) {
    const list = seats.filter(s => s[5] === up);
    parts(up).forEach((geo, k) => {
      const mesh = new THREE.InstancedMesh(geo, mat, list.length);
      mesh.frustumCulled = false;
      list.forEach(([x, y, z, ry, s, , kit], i) => {
        light(x, y + 1, z, 0, 0.5, 0, o);
        mesh.setMatrixAt(
          i,
          m4.compose(new THREE.Vector3(x, y, z), q4.setFromAxisAngle(Y, ry), new THREE.Vector3(s, s, s)),
        );
        col.set(kit && k === 0 ? kit : pick(tones[k]));
        col.setRGB(col.r * o[0] * 0.95, col.g * o[1] * 0.95, col.b * o[2] * 0.95);
        mesh.setColorAt(i, col);
      });
      scene.add(mesh);
      crowdMeshes.push({ mesh, list, full: mesh.instanceMatrix.array.slice() });
    });
  }
  // Fill only this share of the seats. Officials and players next door (the ones with a kit or on their feet) always stay.
  const fill = share => {
    for (const { mesh, list, full } of crowdMeshes) {
      const a = mesh.instanceMatrix.array;
      a.set(full);
      list.forEach(([, , , , , up, kit], i) => {
        if (!up && !kit && (i * 0.618) % 1 >= share) a.fill(0, i * 16, i * 16 + 12);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
  };
  return { time, joy, fill };
}
