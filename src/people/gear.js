// Things made here and not in a file: the racket, glasses and earrings. Each is a list of points and triangles like the files, ready to be merged.
import { KIND } from './draw.js';

const rgb = n => [(n >> 16) & 255, (n >> 8) & 255, n & 255],
  dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  sub = (a, b) => a.map((x, i) => x - b[i]),
  unit = a => {
    const l = Math.hypot(...a) || 1;
    return a.map(x => x / l);
  };
export class Shape {
  p = [];
  n = [];
  tone = [];
  f = [];
  point(p, n, c, kind = KIND.hard) {
    this.p.push(...p);
    this.n.push(...n);
    this.tone.push(...rgb(c), kind);
    return this.p.length / 3 - 1;
  }
  // A tube along points. r, c: thickness and colour, or a function of the place in the list. round: thicker one way (`flat`) than the other.
  tube(path, r, c, { sides = 8, close = false, flat = 1, up = [0, 0, 1], kind } = {}) {
    const m = path.length,
      rows = path.map((p, i) => {
        const a = path[close ? (i + m - 1) % m : Math.max(0, i - 1)],
          b = path[close ? (i + 1) % m : Math.min(m - 1, i + 1)],
          t = unit(sub(b, a)),
          x = unit(cross(t, up)),
          y = cross(x, t),
          R = typeof r === 'function' ? r(i / (m - 1)) : r,
          col = typeof c === 'function' ? c(i / (m - 1), i) : c;
        return Array.from({ length: sides }, (_, j) => {
          const w = (j / sides) * Math.PI * 2,
            n = [0, 1, 2].map(k => x[k] * Math.cos(w) + y[k] * Math.sin(w) * flat);
          return this.point(
            p.map((v, k) => v + n[k] * R),
            unit([0, 1, 2].map(k => x[k] * Math.cos(w) * flat + y[k] * Math.sin(w))),
            col,
            kind,
          );
        });
      });
    for (let i = 0; i < (close ? m : m - 1); i++)
      for (let j = 0; j < sides; j++) {
        const a = rows[i],
          b = rows[(i + 1) % m],
          k = (j + 1) % sides;
        this.f.push(a[j], b[j], a[k], a[k], b[j], b[k]);
      }
    return this;
  }
  // A turned shape round the y axis: [radius, height, colour of the band that starts here], from the bottom up.
  turned(rings, sides = 10) {
    let col;
    const at = [];
    for (let i = 0; i < rings.length - 1; i++) {
      const [r0, y0, c] = rings[i],
        [r1, y1] = rings[i + 1],
        s = unit([y1 - y0, r0 - r1, 0]);
      col = c ?? col;
      for (const [r, y] of [
        [r0, y0],
        [r1, y1],
      ])
        for (let j = 0; j < sides; j++) {
          const a = (j / sides) * Math.PI * 2;
          this.point([Math.sin(a) * r, y, Math.cos(a) * r], [Math.sin(a) * s[0], s[1], Math.cos(a) * s[0]], col);
        }
      at.push(this.p.length / 3 - sides * 2);
    }
    for (const o of at)
      for (let j = 0; j < sides; j++) {
        const k = (j + 1) % sides;
        this.f.push(o + j, o + k, o + sides + j, o + k, o + sides + k, o + sides + j);
      }
    // closed below
    const m = this.point([0, rings[0][1], 0], [0, -1, 0], rings[0][2]);
    for (let j = 0; j < sides; j++) this.f.push(m, at[0] + ((j + 1) % sides), at[0] + j);
    return this;
  }
  // A flat, slightly bulging disc: a lens.
  disc(ring, middle, n, c) {
    const m = this.point(middle, n, c),
      o = ring.map(p => this.point(p, unit([0, 1, 2].map(k => n[k] * 2 + (p[k] - middle[k]) * 18)), c));
    o.forEach((a, i) => this.f.push(m, a, o[(i + 1) % o.length]));
    return this;
  }
  move(f) {
    for (let i = 0; i < this.p.length; i += 3) {
      const q = f(this.p.slice(i, i + 3));
      for (let k = 0; k < 3; k++) this.p[i + k] = q[k];
    }
    return this;
  }
}

export const HEAD = 0.55; // hand to middle of the strings
const WIDE = 0.119 * 0.84,
  TALL = 0.119 * 1.07;
// The rim, once round from the bottom: oval, or with fuller corners like most rackets today. Just as wide and as tall either way.
export function rim(k, w) {
  const q = k.racketHead === 'square' ? 0.76 : 1,
    s = Math.sin(w),
    c = Math.cos(w);
  return [Math.sign(s) * Math.abs(s) ** q * WIDE, -Math.sign(c) * Math.abs(c) ** (c > 0 ? 1 : q) * TALL];
}
const PAINTED = {
  two: w => Math.cos(w) < 0.45,
  plain: () => true,
  bands: w => Math.abs(Math.cos(w * 3)) > 0.35,
  half: w => Math.sin(w) > 0,
};
const darker = (n, k) => [16, 8, 0].reduce((o, s) => o | (Math.round(((n >> s) & 255) * k) << s), 0);
// The racket along y, the hand at the middle: same size and same grip as ever.
export function racketShape(k) {
  const dark = 0x1f222b,
    steel = 0xdfe4e8,
    [a, b] = k.racket ?? [k.shirt, k.trim ?? 0xf4f1ea],
    tape = k.grip ?? 0x343946,
    wrap = [];
  for (let i = 0; i < 9; i++)
    wrap.push(
      [0.0162, -0.075 + i * 0.022, darker(tape, 0.6)],
      [0.0172, -0.071 + i * 0.022],
      [0.0172, -0.0565 + i * 0.022, tape],
    ); // grip tape
  const s = new Shape().turned([
      [0.0125, -0.087, dark],
      [0.0195, -0.082, a],
      [0.0185, -0.0745, dark],
      ...wrap,
      [0.0165, 0.121, a],
      [0.0105, 0.148],
      [0.0052, 0.17, steel],
      [0.0045, 0.38, b],
      [0.0085, 0.405, b],
      [0.0085, 0.43],
    ]),
    N = 36;
  s.tube(
    Array.from({ length: N }, (_, i) => {
      const w = (i / N) * Math.PI * 2,
        [x, y] = rim(k, w);
      return [x, HEAD + y, 0];
    }),
    0.0072,
    (_, i) => ((PAINTED[k.racketStyle] ?? PAINTED.two)((i / N) * Math.PI * 2) ? a : b),
    { close: true, sides: 5, flat: 0.8 },
  );
  return s;
}
// Strings as thin crossed lines would be gone at a distance: one sheet with the mesh drawn on it, see player.js. Points and triangles as a fan.
export function stringShape(k, m = 32) {
  const p = [0, HEAD, 0],
    u = [0.5, 0.5],
    f = [];
  for (let i = 0; i < m; i++) {
    const [x, y] = rim(k, (i / m) * Math.PI * 2);
    p.push(x, HEAD + y, 0);
    u.push(0.5 + x / WIDE / 2, 0.5 + y / TALL / 2);
    f.push(0, i + 1, ((i + 1) % m) + 1);
  }
  return { p, u, f };
}

// Glasses and earrings on the head of this body. at: places from the body's file (left side; the other is its mirror).
export function onHead(k, at) {
  const s = new Shape(),
    [ex, ey, ez] = at.eye;
  if (k.eyewear && k.eyewear !== 'none') {
    const shades = k.eyewear === 'shades',
      c = shades ? 0x171a21 : 0x23262f,
      rx = shades ? 0.0265 : 0.0243,
      ry = shades ? 0.0192 : 0.0212,
      cx = ex * 1.08,
      cy = ey - (shades ? 0.0015 : 0.003),
      z = ez + 0.0265,
      N = 26,
      ring = m =>
        Array.from({ length: N }, (_, i) => {
          const w = (i / N) * Math.PI * 2,
            q = shades ? 0.72 : 0.94, // shades are squarer
            x = Math.sign(Math.cos(w)) * Math.abs(Math.cos(w)) ** q * rx,
            y = Math.sign(Math.sin(w)) * Math.abs(Math.sin(w)) ** q * ry * (shades && Math.sin(w) < 0 ? 1.12 : 1);
          return [m * (cx + x), cy + y, z - 0.012 * ((x + rx) / (2 * rx)) ** 1.6];
        });
    for (const m of [1, -1]) {
      const r = ring(m);
      s.tube(r, shades ? 0.0016 : 0.00145, c, { close: true, sides: 5 });
      if (shades) s.disc(m > 0 ? r : [...r].reverse(), [m * cx, cy, z - 0.0005], [m * 0.16, 0.05, 0.98], 0x1b2430);
      const side = at.ear[0] - 0.013;
      s.tube(
        [
          [m * (cx + rx), cy + 0.006, z - 0.012],
          [m * (cx + rx + 0.002), cy + 0.0065, z - 0.02],
          [m * (side - 0.002), cy + 0.0065, z - 0.05],
          [m * side, ey + 0.004, at.ear[2] + 0.004],
          [m * (side - 0.001), ey - 0.01, at.ear[2] - 0.012],
        ],
        0.0015,
        c,
        { sides: 5 },
      );
    }
    s.tube(
      [
        [-cx + rx - 0.0008, cy + 0.003, z],
        [0, cy + 0.0062, z + 0.004],
        [cx - rx + 0.0008, cy + 0.003, z],
      ],
      0.0015,
      c,
      { sides: 5 },
    );
  }
  if (k.ears && k.ears !== 'none') {
    const gold = 0xe2b04a,
      [x, y, z] = at.lobe;
    for (const m of [1, -1]) {
      const ball = (cy, r) =>
        s.tube(
          Array.from({ length: 6 }, (_, i) => [m * (x + 0.0012), cy + Math.cos((i / 5) * Math.PI) * r, z]),
          t => Math.sin(t * Math.PI) * r + 1e-5,
          gold,
          { sides: 8 },
        );
      if (k.ears === 'studs') ball(y + 0.002, 0.0034);
      else if (k.ears === 'hoops')
        s.tube(
          Array.from({ length: 18 }, (_, i) => {
            const w = (i / 18) * Math.PI * 2;
            return [m * (x + 0.0015), y - 0.0085 + Math.cos(w) * 0.0115, z + Math.sin(w) * 0.0115];
          }),
          0.0013,
          gold,
          { close: true, sides: 6, up: [1, 0, 0] },
        );
      else {
        ball(y + 0.002, 0.0024);
        s.tube(
          [
            [m * (x + 0.0012), y, z],
            [m * (x + 0.0012), y - 0.011, z],
          ],
          0.0007,
          gold,
          { sides: 5 },
        );
        ball(y - 0.0155, 0.0042);
      }
    }
  }
  return s;
}
