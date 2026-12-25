// Heads: a sculpted face for the painted one in skin.js to sit on, and hair built lock by lock in several styles.
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  rad = Math.PI / 180,
  bump = (v, at, w) => Math.exp(-(((v - at) / w) ** 2));
// How the skull runs from crown to throat: height, half width, middle, half depth, and the matching row of the paint sheet.
const RINGS = [
  [1.846, 0.004, 0.01, 0.004, 0],
  [1.836, 0.058, 0.01, 0.064, 0.8],
  [1.812, 0.095, 0.01, 0.1, 3.5],
  [1.781, 0.114, 0.01, 0.12, 7.4],
  [1.735, 0.121, 0.01, 0.127, 13.4],
  [1.685, 0.12, 0.01, 0.126, 20],
  [1.64, 0.111, 0.015, 0.114, 26],
  [1.605, 0.097, 0.021, 0.103, 30.5],
  [1.575, 0.078, 0.028, 0.089, 34.5],
  [1.552, 0.055, 0.03, 0.066, 37.6],
  [1.538, 0.035, 0.014, 0.05, 39.8],
];
const curve = i => {
  const c = new THREE.CatmullRomCurve3(RINGS.map(r => V(r[i], r[i + 1] ?? 0, 0)));
  return t => c.getPoint(t);
};
const first = curve(0),
  second = curve(2);
const HAIR = V(0, 1.695, 0.006),
  hug = d => ((Math.abs(d.x) / 0.131) ** 2.5 + (Math.abs(d.y) / 0.166) ** 2.5 + (Math.abs(d.z) / 0.139) ** 2.5) ** -0.4;
// A point on the hair: angle round from the nose, angle up from the ears, and how far out.
const on = (round, up, out = 1) => {
  const d = V(Math.sin(round) * Math.cos(up), Math.sin(up), Math.cos(round) * Math.cos(up));
  return d.multiplyScalar(hug(d) * out).add(HAIR);
};
const hairline = (round, woman) => {
  // lowest edge of the hair: high over the brow, down past the temples, round the ears and into the neck
  const a = Math.abs(round) / rad;
  if (a < 38) return 0.62 - (a / 38) ** 2 * 0.07;
  if (a < 68) return 0.55 - ((a - 38) / 30) * (woman ? 0.38 : 0.3);
  if (a < 106) return 0.17 + (woman ? 0 : 0.08) - Math.sin(((a - 68) / 38) * Math.PI) * -0.12 - ((a - 68) / 38) * 0.1;
  return 0.13 - Math.min(1, (a - 106) / 13) * (woman ? 0.72 : 0.8);
};

export function buildHead(k) {
  const out = []; // [position, normal, u, v, bone]
  const grid = (cols, rows, at, uv, bone = 'Head', wrap = false) => {
    const p = [],
      index = [];
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) p.push(at(i / cols, j / rows));
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const a = j * (cols + 1) + i,
          b = a + cols + 1;
        index.push(a, b, a + 1, a + 1, b, b + 1);
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        p.flatMap(v => [v.x, v.y, v.z]),
        3,
      ),
    );
    g.setIndex(index);
    g.computeVertexNormals();
    const n = p.map((_, i) => V().fromBufferAttribute(g.attributes.normal, i));
    if (wrap)
      for (let j = 0; j <= rows; j++) {
        const a = j * (cols + 1),
          m = n[a]
            .clone()
            .add(n[a + cols])
            .normalize();
        n[a].copy(m);
        n[a + cols].copy(m);
      }
    for (const i of index)
      out.push([p[i], n[i], ...uv((i % (cols + 1)) / cols, Math.floor(i / (cols + 1)) / rows), bone]);
  };

  // ---- face. The paint is spread so that the eyes sit on the front of the head and not on its corners.
  const jaw = k.woman ? 0.91 : 1,
    turn = d => Math.sign(d) * (Math.abs(d) < 14 ? Math.abs(d) * 2.95 : 41.3 + (Math.abs(d) - 14) * 7.7055) * rad;
  grid(
    56,
    46,
    (u, v) => {
      const a = turn((u - 0.5) * 64),
        f = first(v),
        s = second(v),
        y = f.x,
        low = Math.max(0, Math.min(1, (1.66 - y) / 0.08)),
        x = Math.sin(a) * f.y * (1 - (1 - jaw) * low);
      let z = s.x + Math.cos(a) * s.y;
      if (Math.cos(a) > 0) {
        const e = Math.abs(x),
          fine = k.woman ? 0.82 : 1;
        z -= 0.0075 * bump(e, 0.043, 0.021) * bump(y, 1.698, 0.017); // sockets
        z += 0.0045 * bump(y, 1.731, 0.011) * bump(e, 0.035, 0.032) * fine; // brow
        z += 0.004 * bump(e, 0.062, 0.022) * bump(y, 1.656, 0.02); // cheekbones
        const down = Math.max(0, Math.min(1, (1.718 - y) / 0.066));
        if (y > 1.637)
          z +=
            (0.005 + 0.02 * down ** 1.4) *
            bump(x, 0, 0.0085 + 0.0055 * down) *
            Math.min(1, (1.735 - y) / 0.02 > 0 ? (1.735 - y) / 0.02 : 0) *
            fine;
        else z += 0.025 * bump(x, 0, 0.014) * bump(y, 1.637, 0.0065) * fine;
        z += 0.007 * bump(e, 0.0135, 0.0065) * bump(y, 1.643, 0.008); // nostrils
        z += (0.0045 * bump(y, 1.611, 0.0045) + 0.0055 * bump(y, 1.6, 0.005)) * bump(x, 0, 0.021); // lips
        z -= 0.003 * bump(y, 1.587, 0.006) * bump(x, 0, 0.02);
        z += 0.006 * bump(y, 1.567, 0.011) * bump(x, 0, 0.022); // chin
      }
      return V(x, y, z);
    },
    (u, v) => [64 + u * 64, rowOf(v)],
  );
  for (const s of [-1, 1])
    grid(
      12,
      8,
      (u, v) => {
        const a = u * Math.PI * 2 * s,
          r = Math.sin(v * Math.PI * 0.62) / Math.sin(Math.PI * 0.62),
          dent = 0.012 * (1 - v) ** 2;
        return V(
          s * (0.128 - 0.02 * v ** 3 - dent + 0.004),
          1.668 + Math.cos(a) * 0.031 * r * (Math.cos(a) < 0 ? 1 : 1.05),
          0.0 + Math.sin(a) * 0.019 * r - (s * (0.128 - 0.02 * v ** 3) * s - 0.11) * 0.45,
        );
      },
      (u, v) => [68 + u * 22, 43 + v * 9],
      'Head',
      true,
    );

  // ---- hair
  const style = k.hairStyle ?? (k.woman ? 'ponytail' : 'short'),
    buzz = style === 'buzz',
    tied = style === 'bun' || style === 'ponytail';
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) & 0xffffff) / 0x1000000,
    wob = a => (rnd() - 0.5) * 2 * a;
  grid(
    48,
    14,
    (u, v) => {
      const a = (u - 0.5) * Math.PI * 2,
        lo = hairline(a, k.woman);
      return on(a, Math.PI / 2 + (lo - Math.PI / 2) * v, (buzz ? 0.985 : 0.995) - (buzz ? 0.02 : 0.035) * v ** 6);
    },
    (u, v) => [32.5 + ((u * 3) % 1) * 31, 41 + v * 21],
    'Head',
    true,
  );
  // One lock: flat, pointed, following a path. Lens-shaped across, so each one catches its own light.
  const lock = (path, wide, thick, { bone = 'Head', from = HAIR, blunt = 0 } = {}) => {
    const c = new THREE.CatmullRomCurve3(path),
      u0 = 33 + rnd() * 24,
      rows = 6;
    const spine = [];
    for (let i = 0; i <= rows; i++) {
      const t = i / rows,
        p = c.getPoint(t),
        T = c.getTangent(t),
        N = p.clone().sub(from).addScaledVector(T, -p.clone().sub(from).dot(T)).normalize(),
        S = V().crossVectors(T, N),
        w =
          wide * (0.62 + 0.55 * Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.62)) * (1 - (1 - blunt) * t ** 2.4) +
          0.0004;
      spine.push(
        [
          [S.clone().multiplyScalar(-w), S.clone().multiplyScalar(-1).addScaledVector(N, 0.7)],
          [N.clone().multiplyScalar(thick * (1 - 0.75 * t * t)), N.clone()],
          [S.clone().multiplyScalar(w), S.clone().addScaledVector(N, 0.7)],
          [N.clone().multiplyScalar(-thick * 0.45), N.clone().negate()],
        ].map(([o, n]) => [o.add(p), n.normalize()]),
      );
    }
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < 4; j++) {
        const q = (a, b) => [...spine[a][b % 4], u0 + (b % 4 === 3 ? 3 : b % 4) * 1.8, 41 + (a / rows) * 21, bone];
        out.push(q(i, j), q(i, j + 1), q(i + 1, j), q(i, j + 1), q(i + 1, j + 1), q(i + 1, j));
      }
  };
  // Follow the head from one place to another, then lift off by `lift` at the tip.
  const sweep = (r0, u0, r1, u1, lift, base = 1) =>
    [0, 0.33, 0.66, 1].map(t =>
      on(r0 + (r1 - r0) * t, u0 + (u1 - u0) * t, base + 0.02 * Math.sin(t * Math.PI) + lift * t ** 1.7),
    );
  if (tied) {
    const knot = style === 'bun' ? 0.7 : 0.62;
    for (let i = 0; i < 34; i++) {
      const a = (((i + 0.5) / 34) * 2 - 1) * Math.PI,
        s = Math.sign(a),
        lo = hairline(a, true) + 0.03,
        A = on(a, lo, 0.985),
        B = on(s * Math.PI * 0.985, knot, 1.03);
      lock(
        [0, 0.35, 0.7, 1].map(t => {
          const d = A.clone().lerp(B, t).sub(HAIR).normalize();
          return d.multiplyScalar(hug(d) * (0.985 + 0.045 * Math.sin(t * Math.PI))).add(HAIR);
        }),
        0.017,
        0.007,
        { blunt: 0.5 },
      );
    }
    for (const s of [-1, 1]) {
      lock(sweep(s * 0.5, 0.62, s * 1.02, 0.02, 0.1), 0.011, 0.005); // loose strands by the temples
      lock(sweep(s * 0.62, 0.6, s * 1.2, -0.2, 0.05), 0.012, 0.005);
    }
    if (style === 'bun') {
      const O = V(0, 1.8, -0.15);
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        lock(
          [0, 0.8, 1.7, 2.6].map(t =>
            V(
              Math.cos(a + t) * 0.05 * Math.sin(0.5 + t * 0.75),
              Math.sin(a + t) * 0.05 * Math.sin(0.5 + t * 0.75),
              0.016 - t * 0.024,
            )
              .applyAxisAngle(V(1, 0, 0), 0.55)
              .add(O),
          ),
          0.016,
          0.01,
          { from: O, blunt: 0.6 },
        );
      }
    } else {
      const root = V(0, 1.785, -0.135);
      for (let i = 0; i < 16; i++) {
        const a = i * 2.4,
          r = 0.007 + 0.021 * Math.sqrt(i / 16),
          o = V(Math.cos(a) * r, 0, Math.sin(a) * r),
          l = 0.24 + rnd() * 0.07;
        lock(
          [0, 0.3, 0.7, 1].map(t =>
            root
              .clone()
              .add(V(0, -0.8 * l * t - 0.06 * t * t, -0.045 * Math.sin(t * 2.4) - 0.075 * t))
              .addScaledVector(o, 0.55 + 1.15 * Math.sin(Math.min(1, t * 1.3) * 2.3)),
          ),
          0.0125,
          0.008,
          { bone: 'Ponytail', from: root.clone().add(V(0, -0.12, -0.05)) },
        );
      }
      grid(
        14,
        4,
        (u, v) =>
          V(
            Math.cos(u * 6.2832) * (0.021 + 0.006 * Math.sin(v * Math.PI)),
            (v - 0.5) * 0.02,
            Math.sin(u * 6.2832) * (0.021 + 0.006 * Math.sin(v * Math.PI)),
          )
            .applyAxisAngle(V(1, 0, 0), 0.6)
            .add(V(0, 1.783, -0.146)),
        (u, v) => [66 + u * 28, 84.2 + v * 1.5],
        'Ponytail',
        true,
      );
    }
  } else if (!buzz) {
    const spiky = style === 'spiky',
      long = style === 'long';
    // layers from the neck up to the crown, each overlapping the one below
    const rows = [
      [22, 0.02, 0.5],
      [22, 0.32, 0.55],
      [20, 0.66, 0.6],
      [15, 1.0, 0.62],
      [9, 1.3, 0.6],
    ];
    for (const [n, up, len] of rows)
      for (let i = 0; i < n; i++) {
        const a = ((i + ((up * 7) % 1) + wob(0.25)) / n) * Math.PI * 2 - Math.PI,
          front = Math.abs(a) < 0.95;
        if ((up < 0.6 && Math.abs(a) < 1.0) || (up < 0.1 && Math.abs(a) < 1.95)) continue;
        const lo = hairline(a, k.woman),
          end = Math.max(lo - 0.06, up - len * (0.85 + rnd() * 0.35));
        if (front && up < 1.2) continue; // the fringe has its own locks
        lock(
          sweep(
            a,
            up + 0.12,
            a + wob(0.14) + (spiky ? 0 : 0.16),
            front ? Math.max(0.55, end) : end,
            spiky ? 0.16 + rnd() * 0.16 : 0.035 + rnd() * 0.05,
          ),
          0.021,
          0.0095,
        );
      }
    if (spiky)
      for (let i = 0; i < 15; i++) {
        const a = i * 2.4,
          u = 1.5 - Math.sqrt(i / 15) * 0.62,
          p = on(a, u, 0.97),
          d = p
            .clone()
            .sub(HAIR)
            .normalize()
            .add(V(wob(0.25), 0.35, 0.3))
            .normalize();
        lock(
          [
            p,
            p.clone().addScaledVector(d, 0.022),
            p
              .clone()
              .addScaledVector(d, 0.04)
              .add(V(0, 0.002, 0.006)),
            p
              .clone()
              .addScaledVector(d, 0.056 + rnd() * 0.014)
              .add(V(0, -0.002, 0.016)),
          ],
          0.017,
          0.012,
        );
      }
    // fringe, swept to one side
    for (let i = 0; i < 11; i++) {
      const a = -0.95 + (i / 10) * 1.9,
        side = Math.abs(a) > 0.75;
      lock(
        sweep(
          a * 0.72 - 0.1,
          1.06 + wob(0.05),
          a + (side ? 0 : 0.16) + wob(0.05),
          (side ? 0.16 : long ? 0.34 : 0.4) + wob(0.05),
          0.075 + rnd() * 0.05,
        ),
        0.018,
        0.009,
      );
    }
    if (long)
      for (let i = 0; i < 24; i++) {
        const a = 1.12 + (i / 23) * (Math.PI * 2 - 2.24),
          p = on(a, 0.42, 1.0),
          o = V(Math.sin(a), 0, Math.cos(a)),
          l = 0.24 + rnd() * 0.035;
        lock(
          [
            on(a, 0.72, 1.0),
            p.clone().addScaledVector(o, 0.008),
            p
              .clone()
              .addScaledVector(o, 0.006)
              .add(V(0, -l * 0.6, 0)),
            p
              .clone()
              .addScaledVector(o, -0.022)
              .add(V(0, -l, -0.004)),
          ],
          0.021,
          0.011,
          { blunt: 0.35 },
        );
      }
  }
  // ---- headband
  if (k.headband !== null)
    grid(
      40,
      5,
      (u, v) => {
        const a = (u - 0.5) * Math.PI * 2,
          up = 0.4 - 0.17 * Math.cos(a) * -1 + (0.5 - v) * 0.17;
        return on(a, up, (tied || buzz ? 1.035 : 1.1) + 0.035 * Math.sin(v * Math.PI));
      },
      (u, v) => [64.5 + ((u * 4) % 1) * 31, 96.3 + v * 7.4],
      'Head',
      true,
    );
  return out;
}
function rowOf(v) {
  const n = RINGS.length - 1,
    i = Math.min(n - 1, Math.floor(v * n)),
    t = v * n - i;
  return RINGS[i][4] + (RINGS[i + 1][4] - RINGS[i][4]) * t;
}
