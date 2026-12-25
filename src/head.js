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
const hairline = (round, woman, faded) => {
  // lowest edge of the hair: high over the brow, down past the temples, round the ears and into the neck
  const a = Math.abs(round) / rad;
  if (a < 38) return 0.62 - (a / 38) ** 2 * 0.07;
  if (a < 68) return 0.55 - ((a - 38) / 30) * (woman ? 0.38 : 0.3);
  if (a < 106) return 0.17 + (woman ? 0 : 0.08) - Math.sin(((a - 68) / 38) * Math.PI) * -0.12 - ((a - 68) / 38) * 0.1;
  return 0.13 - Math.min(1, (a - 106) / 13) * (faded ? 0.42 : woman ? 0.72 : 0.8);
};

// how far each jaw pushes the lower rings: [corner of the jaw, chin width, chin length, chin forward]
const JAWS = {
  square: [0.012, 0.016, 0, 0.006],
  sharp: [-0.004, -0.004, 0.008, 0.008],
  round: [0.01, 0.006, -0.008, 0],
  long: [0, 0.004, 0.016, 0.006],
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
  const jaw = k.woman ? 0.9 : 1.02,
    [corner, chinW, chinL, chinZ] = JAWS[k.jaw] ?? JAWS.square,
    soft = k.woman ? 0.4 : 1,
    turn = d => Math.sign(d) * (Math.abs(d) < 14 ? Math.abs(d) * 2.95 : 41.3 + (Math.abs(d) - 14) * 7.7055) * rad;
  grid(
    56,
    46,
    (u, v) => {
      const a = turn((u - 0.5) * 64),
        f = first(v),
        s = second(v),
        y0 = f.x,
        low = Math.max(0, Math.min(1, (1.66 - y0) / 0.08)),
        front = Math.max(0, Math.cos(a)),
        wide = f.y + (corner * bump(y0, 1.6, 0.026) + chinW * bump(y0, 1.56, 0.02)) * soft,
        y = y0 - chinL * Math.max(0, Math.min(1, (1.61 - y0) / 0.07)) * front,
        x = Math.sin(a) * wide * (1 - (1 - jaw) * low);
      let z = s.x + Math.cos(a) * s.y;
      if (front > 0) {
        const e = Math.abs(x),
          fine = k.woman ? 0.7 : 1;
        // cut in planes, like a carving: a shelf of brow, deep sockets, high cheeks, hollows under them
        z -= 0.011 * bump(e, 0.048, 0.023) * bump(y0, 1.698, 0.017);
        z += 0.0105 * bump(y0, 1.727, 0.01) * bump(e, 0.034, 0.036) * fine;
        z += 0.0075 * bump(e, 0.066, 0.018) * bump(y0, 1.663, 0.014);
        z -= 0.006 * bump(e, 0.062, 0.018) * bump(y0, 1.622, 0.016) * fine;
        const [nw, tip, bridge, len] = {
            straight: [1, 1, 0, 0],
            broad: [1.45, 0.92, 0, 0],
            hooked: [1.05, 1.12, 0.007, -0.004],
            button: [0.9, 0.78, -0.003, 0.004],
          }[k.nose] ?? [1, 1, 0, 0],
          end = 1.637 + len,
          down = Math.max(0, Math.min(1, (1.72 - y0) / (1.72 - end)));
        if (y0 > end)
          z +=
            ((0.007 + 0.024 * down ** 1.3) * tip + bridge * bump(y0, 1.69, 0.014)) *
            bump(x, 0, (0.009 + 0.0065 * down) * nw) *
            Math.max(0, Math.min(1, (1.737 - y0) / 0.02)) *
            (k.woman ? 0.82 : 1);
        else z += 0.031 * tip * bump(x, 0, 0.0155 * nw) * bump(y0, end, 0.0065) * (k.woman ? 0.82 : 1);
        z += 0.008 * bump(e, 0.0155 * nw, 0.007) * bump(y0, end + 0.006, 0.008); // nostrils
        const lips = k.woman || k.mouth === 'full' ? 1.35 : 0.8;
        z += (0.0045 * bump(y0, 1.611, 0.0045) + 0.0055 * bump(y0, 1.6, 0.005)) * bump(x, 0, 0.022) * lips;
        z -= 0.004 * bump(y0, 1.587, 0.006) * bump(x, 0, 0.022);
        z += (0.009 + chinZ * soft) * bump(y0, 1.565, 0.012) * bump(x, 0, 0.024 + chinW * soft); // chin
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
    shaved = ['buzz', 'mohawk', 'topknot', 'flattop'].includes(style), // cropped close, at least at the sides
    tied = ['bun', 'ponytail', 'twin', 'topknot', 'braids', 'slick'].includes(style),
    line = a => hairline(a, k.woman, shaved);
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) & 0xffffff) / 0x1000000,
    wob = a => (rnd() - 0.5) * 2 * a;
  grid(
    48,
    14,
    (u, v) => {
      const a = (u - 0.5) * Math.PI * 2;
      return on(
        a,
        Math.PI / 2 + (line(a) - Math.PI / 2) * v,
        (shaved ? 0.985 : 0.995) - (shaved ? 0.02 : 0.035) * v ** 6,
      );
    },
    (u, v) => (shaved ? [33 + ((u * 3) % 1) * 28, 41 + v * 4] : [32.5 + ((u * 3) % 1) * 31, 41 + v * 21]),
    'Head',
    true,
  );
  // One lock: flat, pointed, following a path. Lens-shaped across, so each one catches its own light.
  const lock = (path, wide, thick, { bone = 'Head', from = HAIR, blunt = 0, matt = false } = {}) => {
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
        const q = (a, b) => [
          ...spine[a][b % 4],
          u0 + (b % 4 === 3 ? 3 : b % 4) * 1.8,
          (matt ? 53 : 41) + (a / rows) * (matt ? 9 : 21),
          bone,
        ];
        out.push(q(i, j), q(i, j + 1), q(i + 1, j), q(i, j + 1), q(i + 1, j + 1), q(i + 1, j));
      }
  };
  // Follow the head from one place to another, then lift off by `lift` at the tip.
  const sweep = (r0, u0, r1, u1, lift, base = 1) =>
    [0, 0.33, 0.66, 1].map(t =>
      on(r0 + (r1 - r0) * t, u0 + (u1 - u0) * t, base + 0.02 * Math.sin(t * Math.PI) + lift * t ** 1.7),
    );
  // the head as a direction again, so that a lock can hug it
  const hugged = (p, out) => {
    const d = p.clone().sub(HAIR).normalize();
    return d.multiplyScalar(hug(d) * out).add(HAIR);
  };
  // hair pulled from the hairline to one place
  const pulled = (n, to, { from = -Math.PI, till = Math.PI, wide = 0.021, high = 0.05, start = 0.03 } = {}) => {
    for (let i = 0; i < n; i++) {
      const a = from + ((i + 0.5) / n) * (till - from),
        A = on(a, (shaved ? 0.95 : line(a)) + start, 0.985),
        B = to(a);
      lock(
        [0, 0.35, 0.7, 1].map(t => hugged(A.clone().lerp(B, t), 0.985 + high * Math.sin(t * Math.PI))),
        wide,
        0.009,
        { blunt: 0.5 },
      );
    }
  };
  const knot = (O, size, tilt = 0.55) => {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      lock(
        [0, 0.8, 1.7, 2.6].map(t =>
          V(
            Math.cos(a + t) * size * Math.sin(0.5 + t * 0.75),
            Math.sin(a + t) * size * Math.sin(0.5 + t * 0.75),
            size * (0.32 - t * 0.48),
          )
            .applyAxisAngle(V(1, 0, 0), tilt)
            .add(O),
        ),
        size * 0.42,
        size * 0.24,
        { from: O, blunt: 0.6 },
      );
    }
  };
  // a spike: straight out from the head, thick at the root
  const spike = (p, dir, length, wide, thick = 0.016, droop = 0.1) => {
    const d = dir.clone().normalize();
    lock(
      [0, 0.4, 0.75, 1].map(t =>
        p
          .clone()
          .addScaledVector(d, length * t)
          .add(V(0, -droop * length * t * t, 0)),
      ),
      wide,
      thick,
      { from: p.clone().addScaledVector(V(0, 0, 1), -0.2) },
    );
  };
  const strands = s => {
    lock(sweep(s * 0.5, 0.64, s * 1.02, -0.05, 0.12), 0.016, 0.007); // loose by the temples
    lock(sweep(s * 0.62, 0.6, s * 1.2, -0.25, 0.06), 0.014, 0.006);
  };
  if (style === 'bun' || style === 'ponytail') {
    const up = style === 'bun' ? 0.72 : 0.66;
    pulled(26, a => on(Math.sign(a) * Math.PI * 0.985, up, 1.03));
    (strands(-1), strands(1));
    if (style === 'bun') knot(V(0, 1.812, -0.15), 0.064);
    else {
      const root = V(0, 1.785, -0.135);
      for (let i = 0; i < 13; i++) {
        const a = i * 2.4,
          r = 0.007 + 0.028 * Math.sqrt(i / 13),
          o = V(Math.cos(a) * r, 0, Math.sin(a) * r),
          l = 0.27 + rnd() * 0.09;
        lock(
          [0, 0.3, 0.7, 1].map(t =>
            root
              .clone()
              .add(V(0, -0.8 * l * t - 0.06 * t * t, -0.055 * Math.sin(t * 2.4) - 0.085 * t))
              .addScaledVector(o, 0.55 + 1.3 * Math.sin(Math.min(1, t * 1.3) * 2.3)),
          ),
          0.019,
          0.011,
          { bone: 'Ponytail', from: root.clone().add(V(0, -0.12, -0.05)) },
        );
      }
      grid(
        14,
        4,
        (u, v) =>
          V(
            Math.cos(u * 6.2832) * (0.026 + 0.006 * Math.sin(v * Math.PI)),
            (v - 0.5) * 0.024,
            Math.sin(u * 6.2832) * (0.026 + 0.006 * Math.sin(v * Math.PI)),
          )
            .applyAxisAngle(V(1, 0, 0), 0.6)
            .add(V(0, 1.783, -0.146)),
        (u, v) => [66 + u * 28, 84.2 + v * 1.5],
        'Ponytail',
        true,
      );
    }
  } else if (style === 'twin') {
    for (const s of [-1, 1]) {
      pulled(14, () => on(s * 1.75, 0.95, 1.02), { from: s > 0 ? 0.04 : -Math.PI, till: s > 0 ? Math.PI : -0.04 });
      knot(on(s * 1.75, 0.95, 1.2), 0.058, 0);
      strands(s);
    }
  } else if (style === 'topknot') {
    pulled(18, () => on(Math.PI, 1.32, 1.05), { wide: 0.024, start: 0 });
    knot(V(0, 1.895, -0.03), 0.05, -0.9);
  } else if (style === 'slick') {
    // straight back from the brow, tall at the front
    for (let i = 0; i < 17; i++) {
      const x = (i / 16) * 2 - 1,
        a = x * 1.5,
        tall = 0.2 * (1 - x * x);
      lock(
        [
          on(a * 0.8, line(a * 0.8) + 0.02, 0.98),
          on(a * 0.95, 1.12 - Math.abs(x) * 0.45, 1.05 + tall),
          on(Math.PI + -a * 0.75, 0.95 - Math.abs(x) * 0.3, 1.06 + tall * 0.2),
          on(Math.PI + -a * 0.62, 0.02, 1.02),
        ],
        0.026,
        0.013,
        { blunt: 0.45 },
      );
    }
    pulled(14, a => on(Math.PI + (a > 0 ? -0.5 : 0.5), 0.0, 1.0), { wide: 0.02, high: 0.03 });
  } else if (style === 'braids') {
    for (let i = 0; i < 13; i++) {
      const x = (i / 12) * 2 - 1,
        a = x * 1.35,
        end = Math.PI - x * 1.25;
      const A = on(a * 0.9, line(a * 0.9) + 0.03, 0.99),
        B = on(end, 0.05, 1.03),
        path = [0, 0.33, 0.66, 1].map(t => {
          const p = A.clone().lerp(B, t);
          p.y += 0.22 * Math.sin(t * Math.PI) * (1 - 0.4 * Math.abs(x));
          return hugged(p, 1.0 + 0.03 * Math.sin(t * Math.PI));
        });
      lock(path, 0.014, 0.017, { blunt: 0.95 });
      const o = V(B.x - HAIR.x, 0, B.z - HAIR.z).normalize();
      lock(
        [0, 0.33, 0.7, 1].map(t =>
          B.clone()
            .addScaledVector(o, 0.012 * Math.sin(t * 3))
            .add(V(0, -(0.17 + 0.05 * (1 - x * x)) * t, 0)),
        ),
        0.014,
        0.015,
        { blunt: 0.7 },
      );
    }
  } else if (style === 'mohawk') {
    for (let i = 0; i < 15; i++) {
      const t = i / 14, // from the brow over the top to the neck
        up = 0.75 + t * 2.15,
        d = V(0, Math.sin(up), Math.cos(up)),
        p = d
          .clone()
          .multiplyScalar(hug(d) * 0.96)
          .add(HAIR);
      for (const s of [-1, 0, 1])
        spike(
          p.clone().add(V(s * 0.013, 0, 0)),
          d.clone().add(V(s * 0.14, 0.35, -0.12)),
          (0.085 + 0.05 * Math.sin(Math.min(1, t * 1.5) * Math.PI)) * (s ? 0.86 : 1.05) + rnd() * 0.012,
          0.024,
          0.02,
          0.05,
        );
    }
  } else if (style === 'flattop') {
    const top = 1.925;
    for (let i = 0; i < 90; i++) {
      const r = Math.sqrt((i + 0.5) / 90),
        a = i * 2.39996,
        x = Math.cos(a) * r * 0.112,
        z = Math.sin(a) * r * 0.118 + 0.01;
      if (z > 0.1) continue;
      const foot = V(x * 0.96, 1.79 + 0.045 * (1 - r * r), z * 0.98);
      lock(
        [0, 0.4, 0.8, 1].map(t =>
          V(
            foot.x + (x * 1.1 - foot.x) * t,
            foot.y + (top + wob(0.004) - z * 0.12 - foot.y) * t,
            foot.z + (z * 1.08 - foot.z) * t,
          ),
        ),
        0.019,
        0.016,
        { from: V(0, 1.8, 0), blunt: 0.95, matt: true },
      );
    }
  } else if (style === 'afro') {
    for (let i = 0; i < 230; i++) {
      const up = Math.asin(1 - (i + 0.5) / 140 > -0.75 ? Math.max(-0.75, 1 - (i + 0.5) / 140) : -0.75),
        a = (i * 2.39996) % (Math.PI * 2),
        round = a > Math.PI ? a - Math.PI * 2 : a;
      if (up < line(round) - 0.02) continue;
      const d = on(round, up, 1).sub(HAIR).normalize(),
        p = on(round, up, 1.02),
        side = V(wob(1), wob(1), wob(1)).cross(d).normalize();
      lock(
        [0, 0.35, 0.7, 1].map(t =>
          p
            .clone()
            .addScaledVector(d, 0.062 * Math.sin(t * 2.2))
            .addScaledVector(side, 0.03 * t),
        ),
        0.021,
        0.018,
        { blunt: 0.7, matt: true },
      );
    }
  } else if (!shaved) {
    const spiky = style === 'spiky',
      long = style === 'long';
    // chunky layers from the neck up to the crown, each overlapping the one below
    const rows = [
      [14, 0.02, 0.5],
      [15, 0.34, 0.55],
      [14, 0.7, 0.6],
      [11, 1.02, 0.62],
      [7, 1.3, 0.6],
    ];
    for (const [n, up, len] of rows)
      for (let i = 0; i < n; i++) {
        const a = ((i + ((up * 7) % 1) + wob(0.2)) / n) * Math.PI * 2 - Math.PI,
          front = Math.abs(a) < 0.95;
        if ((up < 0.6 && Math.abs(a) < 1.0) || (up < 0.1 && Math.abs(a) < 1.95)) continue;
        const end = Math.max(line(a) - 0.06, up - len * (0.85 + rnd() * 0.35));
        if (front && up < 1.2) continue; // the fringe has its own locks
        lock(
          sweep(
            a,
            up + 0.14,
            a + wob(0.12) + (spiky ? 0 : 0.16),
            front ? Math.max(0.55, end) : end + (spiky ? 0.22 : 0),
            spiky ? 0.34 + rnd() * 0.2 : 0.05 + rnd() * 0.06,
          ),
          spiky ? 0.034 : 0.031,
          spiky ? 0.017 : 0.0125,
        );
      }
    if (spiky)
      for (let i = 0; i < 13; i++) {
        const a = i * 2.4,
          u = 1.5 - Math.sqrt(i / 13) * 0.66,
          p = on(a, u, 0.95),
          d = p
            .clone()
            .sub(HAIR)
            .normalize()
            .add(V(wob(0.35), 0.15, -0.55));
        spike(p, d, 0.09 + rnd() * 0.06, 0.027, 0.018, 0.12);
      }
    // fringe, swept to one side
    for (let i = 0; i < 7; i++) {
      const a = -0.95 + (i / 6) * 1.9,
        side = Math.abs(a) > 0.75;
      lock(
        sweep(
          a * 0.72 - 0.1,
          1.06 + wob(0.05),
          a + (side ? 0 : 0.18) + wob(0.05),
          (side ? 0.12 : long ? 0.36 : 0.46) + wob(0.05),
          spiky ? 0.17 + rnd() * 0.09 : 0.09 + rnd() * 0.05,
        ),
        0.03,
        0.014,
      );
    }
    if (long)
      for (let i = 0; i < 17; i++) {
        const a = 1.12 + (i / 16) * (Math.PI * 2 - 2.24),
          p = on(a, 0.42, 1.0),
          o = V(Math.sin(a), 0, Math.cos(a)),
          l = 0.26 + rnd() * 0.05;
        lock(
          [
            on(a, 0.72, 1.0),
            p.clone().addScaledVector(o, 0.012),
            p
              .clone()
              .addScaledVector(o, 0.012)
              .add(V(0, -l * 0.6, 0)),
            p
              .clone()
              .addScaledVector(o, -0.012)
              .add(V(0, -l, -0.004)),
          ],
          0.031,
          0.015,
          { blunt: 0.3 },
        );
      }
  }
  // ---- headband
  if (k.headband !== null) {
    grid(
      40,
      5,
      (u, v) => {
        const a = (u - 0.5) * Math.PI * 2,
          up = 0.4 - 0.17 * Math.cos(a) * -1 + (0.5 - v) * 0.17;
        return on(a, up, (tied || shaved ? 1.04 : 1.14 - 0.05 * Math.cos(a)) + 0.035 * Math.sin(v * Math.PI));
      },
      (u, v) => [64.5 + ((u * 4) % 1) * 31, 96.3 + v * 7.4],
      'Head',
      true,
    );
    if (k.headwear === 'tied') {
      // two tails from the knot, swinging with the hair
      const O = V(0, 1.69, -0.172);
      for (const s of [-1, 1])
        for (const face of [1, -1])
          grid(
            2,
            8,
            (u, v) =>
              V(
                s * (0.012 + 0.05 * v) + (u - 0.5) * 0.034 * face,
                0.01 - (0.2 + 0.05 * (s > 0)) * v,
                -0.02 - 0.09 * Math.sin(v * 2) + 0.012 * Math.sin(v * 9 + s),
              ).add(O),
            (u, v) => [66 + v * 27, 96.6 + u * 2],
            'Ponytail',
          );
      grid(
        10,
        6,
        (u, v) =>
          V(
            Math.sin(v * Math.PI) * Math.cos(u * 6.2832) * 0.026,
            Math.cos(v * Math.PI) * 0.024,
            Math.sin(v * Math.PI) * Math.sin(u * 6.2832) * 0.018,
          ).add(O),
        (u, v) => [66 + u * 27, 100 + v * 2],
        'Head',
        true,
      );
    }
  }
  return out;
}
function rowOf(v) {
  const n = RINGS.length - 1,
    i = Math.min(n - 1, Math.floor(v * n)),
    t = v * n - i;
  return RINGS[i][4] + (RINGS[i + 1][4] - RINGS[i][4]) * t;
}
