// Drawn hair for the portraits: every style is a handful of pointed locks round a cap. Units are those of face.js: crown y 0, chin y 40.
// hairOf(look) gives what lies behind the head and what lies in front, each a list of {path, shade, lines, shine, tip, over, streak}.
import { BARE } from '../../../src/looks.js';

// One lock: from the middle of its root to its tip, so wide at the root, bowed sideways by `bend`. blunt: how much width is left at the tip.
function lock(
  x0,
  y0,
  x1,
  y1,
  w,
  bend = 0,
  { blunt = 0, over = false, streak = false, full = 1, root = over ? 0.75 : 0.6 } = {},
) {
  const l = Math.hypot(x1 - x0, y1 - y0) || 1,
    nx = -(y1 - y0) / l,
    ny = (x1 - x0) / l,
    mx = x0 + (x1 - x0) * 0.52 + nx * bend,
    my = y0 + (y1 - y0) * 0.52 + ny * bend,
    h = w / 2,
    // a point on the lock: how far down (root, belly or tip) and how far across
    R = q => [x0 + nx * h * root * q, y0 + ny * h * root * q],
    M = q => [mx + nx * h * 1.3 * full * q, my + ny * h * 1.3 * full * q],
    T = q => [x1 + nx * h * blunt * q, y1 + ny * h * blunt * q],
    // the same side curve, but only from a third of the way down: roots melt into the hair above, only the ends are drawn
    late = (q, t) => {
      const [r, m, e] = [R(q), M(q), T(q)],
        mixed = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
        c = mixed(m, e);
      return `M${mixed(mixed(r, m), c)} Q${c} ${e}`;
    },
    s = nx > 0 || (Math.abs(nx) < 0.2 && ny > 0) ? 1 : -1; // the side away from the light: whichever lies further right
  return {
    path: new Path2D(`M${R(1)} Q${M(1)} ${T(1)} L${T(-1)} Q${M(-1)} ${R(-1)}Z`),
    edge: new Path2D(`${late(1, 0.36)} L${T(-1)} ${late(-1, 0.36)}`),
    shade: new Path2D(`M${R(s)} Q${M(s)} ${T(s)} Q${M(0.42 * s)} ${R(s)}Z`),
    lines: new Path2D(late(-0.35 * s, 0.45)),
    tip: [x0, y0, x1, y1],
    over,
    streak,
  };
}
const blob = (x, y, r, more = {}) => {
  const p = new Path2D(),
    s = new Path2D(),
    l = new Path2D();
  p.arc(x, y, r, 0, Math.PI * 2, true);
  s.moveTo(x + r * 1.1, y - r * 0.6);
  s.quadraticCurveTo(x + r * 0.5, y + r * 0.7, x - r * 0.7, y + r * 0.8);
  s.lineTo(x + r, y + r * 1.4);
  s.closePath();
  l.arc(x, y, r * 0.62, 2.6, 4.4);
  // among others, only the lower edge is drawn
  const e = new Path2D();
  e.arc(x, y, r, -0.1, Math.PI + 0.1);
  return { path: p, shade: s, lines: l, edge: e, ...more };
};
// the shine: a row of slim lenses bent over the crown
function shine(y = 1.6, w = 14.6, n = 15, tall = 2.9, dip = 5.4) {
  const p = new Path2D();
  for (let i = 0; i < n; i++) {
    const u = (i / (n - 1)) * 2 - 1,
      x = u * w - 0.8,
      at = y + u * u * dip - 1.5,
      h = tall * (1 - Math.abs(u) * 0.45) * (i % 3 === 1 ? 1.25 : i % 3 ? 0.7 : 1),
      lean = u * 0.9;
    p.moveTo(x - lean, at - h);
    p.quadraticCurveTo(x + 0.85, at, x + lean, at + h);
    p.quadraticCurveTo(x - 0.85, at, x - lean, at - h);
  }
  return p;
}
// The hair that covers the skull. top: how high it stands; edge: the hairline, left to right.
const EDGE = 'L-13.6 13 Q-12.6 6.4 -8 5 Q0 3 8 5 Q12.6 6.4 13.6 13 L';
function cap(top = -9.6, { wide = 17.4, low = 17, edge = EDGE, seams = true } = {}) {
  return {
    path: new Path2D(
      `M0 ${top} C${-wide * 0.72} ${top} ${-wide - 0.6} ${top * 0.3} ${-wide} ${low} ${edge}${wide} ${low} C${wide + 0.6} ${top * 0.3} ${wide * 0.72} ${top} 0 ${top}Z`,
    ),
    shade: new Path2D(`M8 ${top - 1} Q15 0 12 20 L24 20 L22 ${top - 1}Z`),
    lines: seams
      ? new Path2D(
          `M-1 ${top + 0.6} Q-7 -4 -8.6 4 M-1 ${top + 0.6} Q-13.6 -5 -14.8 8 M-1 ${top + 0.6} Q6 -5 7.6 4 M-1 ${top + 0.6} Q12.4 -5 14.2 8`,
        )
      : null,
  };
}

export const FRINGE = {
  swept: L => [
    L(-11.5, 1, -14.6, 20, 7, 1.6),
    L(-8, 0, -9.6, 16.4, 7.6, 1.8, { over: true }),
    L(11, 1, 15.2, 21.5, 7.4, -1.6),
    L(6.5, -0.4, 11.2, 18.4, 8, -2.4, { over: true }),
    L(1.6, -1.4, 5.8, 17, 8.4, -2.6, { over: true, streak: true }),
    L(-3.4, -1.6, -0.6, 15, 7.8, -2.2, { over: true }),
  ],
  parted: L => [
    L(-5, -2.4, -16, 24, 9, -5.4),
    L(5, -2.4, 16, 24, 9, 5.4),
    L(-2.4, -3, -11.6, 15.4, 8, -4.6, { over: true }),
    L(2.4, -3, 11.6, 15.4, 8, 4.6, { over: true, streak: true }),
  ],
  choppy: L => [
    L(-12, 1, -15.6, 20.5, 7, 1),
    L(12, 1, 15.6, 20.5, 7, -1),
    L(-8.6, 0, -11.4, 15.6, 7, 0.8, { over: true }),
    L(8.6, 0, 10.4, 16.8, 7, -1.2, { over: true }),
    L(-4.4, -0.8, -5.4, 18, 7.4, 1.2, { over: true }),
    L(4.6, -0.8, 5.8, 14.6, 7, -1, { over: true, streak: true }),
    L(0.2, -1.2, 1, 17, 7, -1, { over: true }),
  ],
  straight: L => [
    ...[-12.4, 12.4].map(x => L(x, 0, x * 1.13, 17.4, 6.6, 0, { blunt: 0.7 })),
    ...[-8.4, -4.2, 4.2, 8.4, 0].map((x, i) =>
      L(x, -1, x * 1.06, 15.4 + (i % 2) * 0.7, 5.6, 0, { blunt: 0.78, over: true, streak: x === 4.2 }),
    ),
  ],
  cross: L => [
    L(-11.5, 1, -15.2, 23, 7, 1.4),
    L(11.5, 1, 15.6, 24, 7.4, -1.6),
    L(-7.6, 0, -9.8, 18.4, 7.6, 1.6, { over: true }),
    L(7.4, -0.4, 10, 19, 8, -2, { over: true }),
    L(3.4, -1, 5, 14.6, 6.4, -1.4, { over: true }),
    L(-1.6, -1.6, 0.8, 26, 7.4, -2.2, { over: true, streak: true }),
  ],
  up: L => [L(-13.4, 3, -15.4, 17, 4.4, 0.4), L(13.4, 3, 15.4, 17, 4.4, -0.4)],
};
const both = f => [-1, 1].flatMap(f);
// locks standing out from the head like the points of a crown: from angle a0 to a1 (0 is right, -90 up)
const rays = (n, a0, a1, r0, r1, w, { jitter = 0.12, bend = 0, cy = 8 } = {}) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / (n - 1)) * Math.PI) / 180,
      r = r1 * (1 + jitter * (i % 2 ? 1 : -1)),
      b = a + ((i % 3) - 1) * 0.06;
    return lock(
      Math.cos(a) * r0,
      cy + Math.sin(a) * r0,
      Math.cos(b) * r,
      cy + Math.sin(b) * r,
      w,
      bend * (Math.cos(a) < 0 ? 1 : -1),
      { root: 1.2 },
    );
  });
// a plait: beads one below the other
function plait(x0, y0, x1, y1, w, n) {
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1),
      x = x0 + (x1 - x0) * t,
      y = y0 + (y1 - y0) * t,
      r = w * (1 - 0.3 * t),
      p = new Path2D(),
      s = new Path2D(),
      l = new Path2D();
    p.ellipse(x, y, r, ((y1 - y0) / n) * 0.85, 0, 0, Math.PI * 2, true);
    s.ellipse(x + r * 0.9, y, r * 0.7, ((y1 - y0) / n) * 0.9, 0, 0, 7);
    l.moveTo(x - r, y - 1);
    l.quadraticCurveTo(x, y + 0.4, x + r * 0.6, y + 1.6);
    return { path: p, shade: s, lines: l, over: true, tip: [x0, y0, x1, y1] };
  });
}
const SHAVED = 'L-14.4 14 Q-14 7.4 -10 5.4 Q0 3.4 10 5.4 Q14 7.4 14.4 14 L',
  crop = (more = {}) => ({ ...cap(-7.4, { wide: 16.4, low: 17.4, edge: SHAVED, seams: false, ...more }) });

const STYLES = {
  short: k => ({
    back: [
      ...both(s => [
        lock(s * 14, 6, s * 21, 15, 9, -s * 1.4),
        lock(s * 14, 13, s * 20.6, 25, 8, -s * 1.6),
        lock(s * 12, 20, s * 17.4, 33, 8, -s * 1.4),
      ]),
    ],
    front: [cap()],
    side: k.woman ? 30 : 24,
  }),
  messy: k => ({
    back: [
      ...rays(12, -205, 25, 14, 23.6, 10, { bend: 2.6, jitter: 0.08 }),
      ...both(s => [lock(s * 13, 18, s * 20, 32, 8, -s * 2), lock(s * 8, 24, s * 14, 37, 8, -s * 1.4)]),
    ],
    front: [cap(-10.4), lock(-1, -7.4, -9, -14.4, 7, -2), lock(3, -7.4, 8.4, -14.2, 7, 2)],
    side: k.woman ? 31 : 25,
  }),
  spiky: () => ({
    back: [...rays(13, -200, 20, 13, 28, 9.6, { jitter: 0.1 }), ...both(s => lock(s * 12, 18, s * 19.4, 28, 8, 0))],
    front: [
      cap(-9.4),
      ...[
        [-11, -3, -19, -11],
        [11, -3, 19, -11],
        [-6.4, -6, -10.4, -16.4],
        [6.4, -6, 10.8, -16],
        [0, -7, 0.6, -18],
      ].map(([a, b, c, d]) => lock(a, b, c, d, 8, 0)),
    ],
    side: 23,
  }),
  wolf: () => ({
    back: [
      ...rays(7, -160, -20, 13, 20.4, 11, { bend: 3, jitter: 0.03 }),
      ...both(s => [
        lock(s * 13, 12, s * 22, 31, 10, -s * 3),
        lock(s * 12, 20, s * 20, 43, 9, -s * 2.4),
        lock(s * 8, 26, s * 12, 47, 8, -s * 1.6),
      ]),
    ],
    front: [cap(-10.2), ...both(s => lock(s * 13, 2, s * 19.6, 20, 8, -s * 2.6))],
    side: 32,
  }),
  slick: () => ({
    back: both(s => [lock(s * 13, 8, s * 19, 24, 9, -s * 2), lock(s * 12, 18, s * 16.4, 33, 8, -s * 1.4)]),
    front: [
      {
        ...cap(-13, {
          wide: 17.2,
          low: 16,
          edge: 'L-14 13.4 Q-13.4 7 -9.4 5 Q-3 2.6 0 4 Q5 2.4 9.4 5 Q13.4 7 14 13.4 L',
          seams: false,
        }),
        lines: new Path2D(
          'M-9 5 Q-10 -5 -3 -12 M-5 3.8 Q-5 -5 0 -12.6 M0 4 Q0.6 -5 3 -12.6 M5 3.8 Q7 -4 6 -11.6 M9.4 5 Q12.4 -2 10 -9 M-12.4 8 Q-15 -1 -9 -9 M12.8 8 Q16 0 13 -6',
        ),
      },
    ],
    side: 0,
  }),
  buzz: () => ({ back: [], front: [crop()], side: 0 }),
  flattop: () => ({
    back: [],
    front: [
      crop({ low: 18 }),
      {
        path: new Path2D('M-15 -14 Q-17 -4 -14.6 5.4 Q-7 3.4 0 3.6 Q7 3.4 14.6 5.4 Q17 -4 15 -14 Q0 -16 -15 -14Z'),
        shade: new Path2D('M8 -17 Q11 -4 9 8 H22 V-17Z'),
        lines: new Path2D(
          'M-9 -14 L-8.6 -9 M-3 -14.6 V-10 M3 -14.6 V-9 M9 -14 L8.6 -8 M-10 4 L-9.4 -1 M-4 3.4 V-2 M3 3.4 V-1.4 M9 4 L8.8 0',
        ),
      },
    ],
    side: 0,
  }),
  mohawk: () => ({
    back: rays(5, -140, -40, 6, 24, 9, { cy: 4 }),
    front: [
      crop(),
      ...[
        [-5, 4, -12, -13],
        [6, 3, 12.6, -12],
        [-2.4, 4.6, -5, -17],
        [3.6, 4.6, 5.6, -17],
        [0.6, 5, 0.4, -13.4],
      ].map(([a, b, c, d], i) => lock(a, b, c, d, 9.4, i % 2 ? -1 : 1, { over: i > 1, streak: i === 4 })),
      lock(-1.4, 2, 4.4, 13, 5.4, -2, { over: true }),
    ],
    side: 0,
  }),
  topknot: () => ({
    back: [...rays(5, -130, -50, 4, 12, 6, { cy: -11 }), blob(0, -9.4, 5.6)],
    front: [
      crop(),
      {
        ...cap(-8.6, { wide: 13, low: 5.6, edge: 'Q0 2.8 ', seams: false }),
        lines: new Path2D('M-9 4.6 Q-7 -4 -1 -8 M-4 3.8 Q-3 -3 0 -8 M2 3.6 Q2 -3 0.6 -8 M7 4.2 Q6 -3 1.4 -8'),
      },
    ],
    side: 0,
  }),
  afro: () => ({
    back: Array.from({ length: 17 }, (_, i) => {
      const a = ((-222 + (264 * i) / 16) * Math.PI) / 180;
      return blob(Math.cos(a) * 20.5, 6 + Math.sin(a) * 17.5, 6.4);
    }),
    front: [
      { ...cap(-15.6, { wide: 20, low: 14, seams: false }), lines: null },
      ...[-13.4, -9, -4.4, 0.4, 5, 9.4, 13.4].map((x, i) =>
        blob(x, 4.8 + (x * x) / 42 - (i % 2) * 0.8, 3.9, { over: true }),
      ),
      ...[
        [-8, -4],
        [0, -8],
        [8, -4],
        [-13.6, 0],
        [13.4, 1],
        [3.4, -1.6],
      ].map(([x, y]) => ({ path: arc(x, y, 3.2), lines: arc(x, y, 3.2), hollow: true })),
    ],
    side: 0,
  }),
  curly: () => ({
    back: Array.from({ length: 19 }, (_, i) => {
      const a = ((-232 + (284 * i) / 18) * Math.PI) / 180;
      return blob(Math.cos(a) * 17.4, 9 + Math.sin(a) * 17.4, 4.2 + (i % 2) * 0.8);
    }),
    front: [
      cap(-10.4, { wide: 17.8, low: 14, seams: false }),
      ...[-12, -6, 0, 6, 12].map((x, i) => blob(x, -3.4 + (x * x) / 60 - (i % 2) * 1.6, 4.4, { over: true })),
      ...[-14.6, 14.8, -9, 9.4, -3, 3.4].map((x, i) => blob(x, 3 + (x * x) / 45, 4.5, { over: true, streak: i === 3 })),
      ...[-15.6, 15.8, -11.8, 12, -6.4, 6.6, 0.4].map((x, i) =>
        blob(x, 9.2 + (x * x) / 36 - (i % 3) * 0.7, 3.7, { over: true, streak: i === 5 }),
      ),
    ],
    side: 0,
    bare: true,
  }),
  braids: () => ({
    back: both(s => [18.6, 15.4].flatMap((x, i) => plait(s * x, 12 + i * 4, s * (x + 1.6 - i), 47, 2.2, 10))),
    front: [
      {
        ...cap(-8.4, { wide: 16.8, low: 17, seams: false }),
        lines: new Path2D(
          'M-9.6 5.6 Q-11 -3 -5 -8 M-5 4.4 Q-5.6 -3 -2 -8.4 M0 3.8 V-8.4 M5 4.4 Q5.6 -3 2 -8.4 M9.6 5.6 Q11 -3 5 -8 M-13 9 Q-15 0 -10 -5 M13 9 Q15 0 10 -5',
        ),
      },
      ...both(s => plait(s * 14.4, 9, s * 15.6, 41, 1.9, 9)),
    ],
    side: 0,
  }),
  bob: () => ({
    back: [
      {
        path: new Path2D(
          'M0 -8 C-16 -8 -21 4 -20.6 20 Q-20.6 31 -15 37.4 Q-10 33 0 33 Q10 33 15 37.4 Q20.6 31 20.6 20 C21 4 16 -8 0 -8Z',
        ),
        tip: [0, 14, 0, 36],
      },
    ],
    front: [
      cap(-9.8, { wide: 18 }),
      ...both(s => [
        lock(s * 16, 2, s * 17.8, 38, 7.4, -s * 3.2, { full: 1.1 }),
        lock(s * 18, 8, s * 13.8, 36.6, 5, -s * 3.4, { over: true }),
      ]),
    ],
    side: 0,
  }),
  long: () => ({
    back: [
      {
        path: new Path2D('M0 -8 C-17 -8 -21 6 -21 22 Q-21.6 40 -24 58 H24 Q21.6 40 21 22 C21 6 17 -8 0 -8Z'),
        tip: [0, 14, 0, 52],
        lines: new Path2D('M-18 22 Q-18 40 -20 56 M18 22 Q18 40 20 56 M-14.6 34 Q-14 46 -15 56 M14.6 34 Q14 46 15 56'),
      },
    ],
    front: [cap(-9.8, { wide: 17.8 })],
    after: both(s => lock(s * 17.4, 14, s * 19.6, 60, 6.4, -s * 1.6, { blunt: 0.5 })),
    side: 38,
  }),
  wavy: () => ({
    back: [
      {
        path: new Path2D(
          'M0 -8 C-17 -8 -21 4 -20 15 C-25 20 -20 26 -23.6 31 C-27 37 -21 41 -25 47 C-27 51 -24 56 -24 58 H24 C24 56 27 51 25 47 C21 41 27 37 23.6 31 C20 26 25 20 20 15 C21 4 17 -8 0 -8Z',
        ),
        tip: [0, 14, 0, 52],
        lines: new Path2D('M-17 18 C-21 24 -16 30 -19 36 S-17 48 -20 56 M17 18 C21 24 16 30 19 36 S17 48 20 56'),
      },
    ],
    front: [
      cap(-10.2, { wide: 18 }),
      ...both(s => [
        lock(s * 16.4, 6, s * 20, 28, 6, -s * 3),
        lock(s * 18.6, 22, s * 16.6, 46, 6.4, s * 3.4, { over: true }),
      ]),
    ],
    side: 30,
  }),
  ponytail: k => ({
    back: [lock(7, -7, 27, 41, 13, -11, { full: 1.25 }), lock(8, -7, 21.6, 34, 10, -9), lock(9, -9, 31, 27, 8, -10)],
    front: [cap(-9.6, { seams: false }), tie(8.4, -9.4, -0.75, k)],
    side: 32,
  }),
  side: k => ({
    back: [lock(16, 13, 25, 52, 12, -5, { full: 1.2 }), lock(17, 13, 20, 46, 9, -4)],
    front: [cap(), tie(17.8, 14.6, 0.2, k)],
    side: 30,
  }),
  tails: k => ({
    back: both(s => [
      lock(s * 15, -2, s * 27, 49, 14, -s * 9.5, { full: 1.3 }),
      lock(s * 15, -2, s * 21.4, 42, 10, -s * 8),
      lock(s * 15, -2, s * 32, 36, 9, -s * 8),
    ]),
    front: [cap(-9.6), ...both(s => tie(s * 16, -2.6, s * 0.9, k))],
    side: 33,
  }),
  bun: () => ({
    back: [blob(2, -11.4, 8.2), lock(8, -13, 13.4, -18, 4, -1)],
    front: [cap(-9, { seams: false })],
    side: 32,
  }),
  twin: () => ({ back: both(s => blob(s * 14, -8, 7.6)), front: [cap(-9)], side: 32 }),
};
function arc(x, y, r) {
  const p = new Path2D();
  p.arc(x, y, r, 0.3, 2.5);
  return p;
}
function tie(x, y, turn, k) {
  const p = new Path2D();
  p.ellipse(x, y, 3.6, 2, turn, 0, 7);
  return { path: p, solid: k.trim ?? 0xf3eee0, over: true };
}

export function hairOf(k) {
  const style = STYLES[k.hairStyle] ? k.hairStyle : 'short',
    h = STYLES[style](k),
    front = [...h.front];
  if (h.side)
    for (const s of [-1, 1])
      front.push(
        lock(s * 13.4, 4, s * (k.fringe === 'straight' && h.side > 26 ? 15 : 14.6), h.side, 5, -s * 1.6, {
          blunt: k.fringe === 'straight' && h.side > 26 ? 0.8 : 0,
          over: true,
        }),
      );
  if (!BARE.includes(style) && !h.bare) front.push(...(FRINGE[k.fringe] ?? FRINGE.swept)(lock));
  if (h.after) front.unshift(...h.after);
  const lit = style === 'buzz' || style === 'afro' ? null : shine(style === 'flattop' ? -8 : undefined);
  for (const p of front) if (!p.hollow && p.solid === undefined) p.shine = lit;
  return { back: h.back, front };
}
