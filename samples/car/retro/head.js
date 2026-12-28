// Heads: a sculpted face for the painted one in skin.js to sit on, and hair built lock by lock in several styles.
import * as THREE from 'three';
import { FRINGE } from './hair.js';
import { trinkets } from './wear.js';
import { BARE } from '../../../src/looks.js';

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
  [1.685, 0.12, 0.01, 0.126, 21],
  [1.64, 0.111, 0.015, 0.114, 27.4],
  [1.605, 0.097, 0.021, 0.103, 32.2],
  [1.575, 0.078, 0.028, 0.089, 36],
  [1.552, 0.055, 0.03, 0.066, 38.4],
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
  square: [0.008, 0.008, -0.002, 0.003],
  sharp: [-0.006, -0.014, 0.004, 0.004],
  round: [0.012, 0.004, -0.01, 0],
  long: [-0.002, -0.006, 0.012, 0.003],
};
export function buildHead(k) {
  const out = []; // [position, normal, u, v, bone]
  const grid = (cols, rows, at, uv, bone = 'Head', wrap = false, round = null) => {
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
    // light it as something simpler than it is, so that no shadow is grubby
    if (round) p.forEach((q, i) => n[i].multiplyScalar(0.12).add(round(q).multiplyScalar(0.88)).normalize());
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
        // an anime face is smooth: a shallow dip for the eyes, soft cheeks, a small sharp nose and chin
        const e = Math.abs(x);
        z -= 0.0045 * bump(e, 0.046, 0.03) * bump(y0, 1.67, 0.026);
        z += 0.003 * bump(e, 0.06, 0.024) * bump(y0, 1.625, 0.018);
        const [nw, tip, len] = {
            straight: [1, 1, 0],
            broad: [1.5, 0.95, 0],
            hooked: [1.05, 1.35, 0.012],
            button: [0.95, 0.72, -0.003],
          }[k.nose] ?? [1, 1, 0],
          end = 1.621,
          down = Math.max(0, Math.min(1, (end + 0.05 + len - y0) / (0.05 + len)));
        z +=
          (y0 > end ? 0.0165 * down ** 1.7 : 0.0165 * bump(y0, end, 0.006)) *
          tip *
          bump(x, 0, (0.0065 + 0.004 * down) * nw) *
          (k.woman ? 0.85 : 1);
        z += 0.002 * bump(y0, 1.589, 0.012) * bump(x, 0, 0.026);
        z += (0.006 + chinZ * soft) * bump(y0, 1.555, 0.012) * bump(x, 0, 0.022 + chinW * soft); // chin
      }
      return V(x, y, z);
    },
    (u, v) => [64 + u * 64, rowOf(v)],
    'Head',
    false,
    q => V(q.x / 0.0146, (q.y - 1.675) / 0.03, (q.z - 0.01) / 0.0159).normalize(),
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
      (u, v) => [100 + u * 22, 91 + v * 9],
      'Head',
      true,
    );

  // ---- hair
  const style = k.hairStyle ?? (k.woman ? 'ponytail' : 'short'),
    shaved = ['buzz', 'mohawk', 'topknot', 'flattop'].includes(style), // cropped close, at least at the sides
    tied = ['bun', 'ponytail', 'twin', 'tails', 'side', 'topknot', 'braids', 'slick'].includes(style),
    line = a => hairline(a, k.woman, shaved),
    puff = { afro: 0.26, curly: 0.1 }[style] ?? 0;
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
        (shaved ? 0.985 : 0.995 + puff * (1 - v ** 3)) - (shaved ? 0.02 : 0.035) * v ** 6,
      );
    },
    (u, v) => (shaved ? [38.5 + ((u * 3) % 1) * 22, 41 + v * 4] : [38.5 + ((u * 3) % 1) * 24, 41 + v * 10]),
    'Head',
    true,
  );
  // One lock: flat, pointed, following a path. Lens-shaped across, so each one catches its own light.
  const lock = (path, wide, thick, { bone = 'Head', from = HAIR, blunt = 0, matt = false, streak = false } = {}) => {
    const c = new THREE.CatmullRomCurve3(path),
      u0 = streak ? 32.3 : 38.4 + rnd() * 18,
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
          (matt ? 45 : 41) + (a / rows) * (matt ? 12 : 21),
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
  // The drawn hair of the portraits laid on the head: the same fringe, so a player on court is the person in the picture.
  const flat = (x, y, out) => on(Math.asin(Math.max(-0.99, Math.min(0.99, x / 16.8))), 0.92 - 0.0425 * y, out);
  const drawn = (x0, y0, x1, y1, w, bend = 0, { blunt = 0, over = false, streak = false, lift = 0.055 } = {}) => {
    const l = Math.hypot(x1 - x0, y1 - y0) || 1,
      mx = x0 + (x1 - x0) * 0.52 - ((y1 - y0) / l) * bend,
      my = y0 + (y1 - y0) * 0.52 + ((x1 - x0) / l) * bend,
      base = over ? 1.035 : 1.015;
    lock(
      [0, 0.33, 0.66, 1].map(t => {
        const q = (a, b, c) => a * (1 - t) ** 2 + 2 * b * t * (1 - t) + c * t * t;
        return flat(q(x0, mx, x1), q(y0, my, y1), base + 0.035 * Math.sin(t * Math.PI) + lift * t);
      }),
      w * 0.0043,
      0.0105,
      { blunt: blunt * 0.8, streak: streak && k.dyed === 'streak' },
    );
  };
  // in front of the ears, down to `to` in the units of the drawing
  const strands = (s, to = 31) => {
    const cut = k.fringe === 'straight' && to > 26,
      end = 1.846 - to * 0.0073;
    lock(
      [
        flat(s * 13.4, 2, 1.02),
        flat(s * 15.6, 9, 1.06),
        V(s * 0.124, (end + 1.72) / 2, 0.062),
        V(s * 0.112, end, 0.068),
      ],
      0.0165,
      0.0095,
      { blunt: cut ? 0.85 : 0 },
    );
  };
  const fringe = () => FRINGE[k.fringe ?? 'swept']?.(drawn);
  const hang = (a, up, to, wide, { out = 0.012, tuck = 0, wave = 0, blunt = 0.25, bow = 0 } = {}) => {
    // a lock that lies on the head and then falls free to height `to`
    const p = on(a, up - 0.3, 1.02),
      o = V(Math.sin(a), 0, Math.cos(a)),
      c = V(Math.cos(a), 0, -Math.sin(a)),
      d = p.y - to;
    lock(
      [
        on(a, up, 1),
        p.clone().addScaledVector(o, out),
        ...[0.35, 0.7, 1].map((t, i) =>
          p
            .clone()
            .addScaledVector(o, out + bow * Math.sin(t * 2.4) - tuck * t * t)
            .addScaledVector(c, wave * (i % 2 ? 1 : -1))
            .add(V(0, -d * t, 0)),
        ),
      ],
      wide,
      0.015,
      { blunt },
    );
  };
  // a gathered tail: from its tie along `way`, thrown out by `arch` on the way
  const tail = (root, way, arch) => {
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4,
        r = 0.006 + 0.03 * Math.sqrt(i / 12),
        o = V(Math.cos(a) * r, 0, Math.sin(a) * r),
        l = 0.86 + rnd() * 0.22;
      lock(
        [0, 0.3, 0.68, 1].map(t =>
          root
            .clone()
            .addScaledVector(way, l * t)
            .addScaledVector(arch, Math.sin(Math.min(1, t * 1.25) * Math.PI) * 0.8)
            .addScaledVector(o, 0.5 + 1.25 * Math.sin(Math.min(1, t * 1.25) * 2.4)),
        ),
        0.022,
        0.013,
        { from: root.clone().addScaledVector(way, 0.5) },
      );
    }
    const y = way.clone().multiplyScalar(-0.3).add(arch).normalize(),
      q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), y);
    grid(
      12,
      4,
      (u, v) =>
        V(
          Math.cos(u * 6.2832) * (0.024 + 0.006 * Math.sin(v * Math.PI)),
          (v - 0.5) * 0.026,
          Math.sin(u * 6.2832) * (0.024 + 0.006 * Math.sin(v * Math.PI)),
        )
          .applyQuaternion(q)
          .add(root),
      (u, v) => [66 + u * 28, 84.2 + v * 1.5],
      'Head',
      true,
    );
  };
  if (style === 'bun' || style === 'ponytail') {
    const up = style === 'bun' ? 0.72 : 0.66;
    pulled(26, a => on(Math.sign(a) * Math.PI * 0.985, up, 1.03));
    (strands(-1), strands(1));
    fringe();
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
  } else if (style === 'twin' || style === 'tails') {
    const buns = style === 'twin',
      up = buns ? 0.95 : 0.62;
    for (const s of [-1, 1]) {
      pulled(14, () => on(s * 1.75, up, 1.02), { from: s > 0 ? 0.04 : -Math.PI, till: s > 0 ? Math.PI : -0.04 });
      if (buns) knot(on(s * 1.75, up, 1.2), 0.058, 0);
      else tail(on(s * 1.75, up, 1.08), V(s * 0.115, -0.36, -0.05), V(s * 0.12, 0.05, -0.01));
      strands(s);
    }
    fringe();
  } else if (style === 'side') {
    pulled(26, () => on(1.9, -0.2, 1.03));
    tail(on(1.9, -0.25, 1.06), V(0.05, -0.27, 0.09), V(0.035, 0, 0.01));
    (strands(-1), strands(1, 24));
    fringe();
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
  } else if (style === 'afro' || style === 'curly') {
    // soft clumps, as round as clouds
    const big = style === 'afro',
      n = big ? 120 : 170,
      size = big ? 0.041 : 0.029;
    for (let i = 0; i < n; i++) {
      const up = Math.asin(1 - ((i + 0.5) / n) * 1.72),
        a = (i * 2.39996) % (Math.PI * 2),
        round = a > Math.PI ? a - Math.PI * 2 : a;
      if (up < line(round) - (big ? 0 : 0.2)) continue;
      const O = on(round, up, big ? 1.27 - 0.2 * Math.max(0, 0.5 - up) : 1.1),
        q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), O.clone().sub(HAIR).normalize()),
        r = size * (0.85 + rnd() * 0.35),
        u0 = k.dyed === 'streak' && i % 7 === 3 ? 32.6 : 39 + rnd() * 19;
      grid(
        7,
        4,
        (u, v) =>
          V(
            Math.cos(u * 6.2832) * Math.sin(v * 1.9) * r,
            Math.cos(v * 1.9) * r,
            -Math.sin(u * 6.2832) * Math.sin(v * 1.9) * r,
          )
            .applyQuaternion(q)
            .add(O),
        (u, v) => [u0 + Math.abs(u - 0.5) * 8, k.dyed === 'tips' ? 57 - v * 14 : 49.5 + v * 9],
        'Head',
        true,
      );
    }
  } else if (!shaved) {
    // Few, large, pointed layers from the neck up to the crown: [how far the tips stand off, how wide, lift of the ends, how long]
    const [off, wide, turnUp, long] = {
        spiky: [0.42, 0.043, 0.26, 1],
        messy: [0.24, 0.043, 0.16, 1.05],
        wolf: [0.15, 0.042, 0.08, 1.1],
        short: [0.075, 0.041, 0.02, 1],
      }[style] ?? [0.045, 0.04, 0, 1],
      falls = { long: 1.36, wavy: 1.38, bob: 1.565, wolf: 1.47 }[style];
    const rows = [
      [11, 0.02, 0.5],
      [12, 0.36, 0.56],
      [11, 0.72, 0.62],
      [9, 1.05, 0.64],
      [6, 1.32, 0.6],
    ];
    for (const [n, up, len] of rows)
      for (let i = 0; i < n; i++) {
        const a = ((i + ((up * 7) % 1) + wob(0.2)) / n) * Math.PI * 2 - Math.PI,
          front = Math.abs(a) < 0.95;
        if ((up < 0.6 && Math.abs(a) < 1.1) || (up < 0.1 && Math.abs(a) < 1.95) || (front && up < 1.2)) continue;
        const end = Math.max(line(a) - 0.1, up - len * long * (0.85 + rnd() * 0.35));
        lock(
          sweep(
            a,
            up + 0.14,
            a + wob(0.14) + (off > 0.2 ? 0 : 0.12),
            front ? Math.max(0.62, end) : end + turnUp,
            off * (0.8 + rnd() * 0.5),
          ),
          wide,
          off > 0.2 ? 0.019 : 0.014,
        );
      }
    if (style === 'spiky' || style === 'messy') {
      const tall = style === 'spiky' ? 1 : 0.62;
      for (let i = 0; i < 11; i++) {
        const a = i * 2.4,
          u = 1.5 - Math.sqrt(i / 11) * 0.66,
          p = on(a, u, 0.95),
          d = p
            .clone()
            .sub(HAIR)
            .normalize()
            .add(V(wob(0.35), 0.15, -0.45));
        spike(p, d, (0.1 + rnd() * 0.06) * tall, 0.036, 0.021, 0.12);
      }
    }
    if (falls) {
      const n = style === 'wolf' ? 9 : 15,
        from = style === 'wolf' ? 1.9 : 1.12;
      for (let i = 0; i < n; i++) {
        const a = from + (i / (n - 1)) * (Math.PI * 2 - from * 2);
        hang(
          a,
          0.72,
          falls + rnd() * 0.03,
          0.036,
          {
            bob: { tuck: 0.028, bow: 0.02, blunt: 0.6 },
            wavy: { wave: 0.02, bow: 0.012 },
            wolf: { tuck: -0.03, blunt: 0 },
            long: { tuck: 0.012, blunt: 0.4 },
          }[style],
        );
      }
    }
    for (const s of [-1, 1])
      strands(
        s,
        { bob: 37, long: 38, wavy: 34, wolf: 32, messy: k.woman ? 31 : 25, short: k.woman ? 30 : 24 }[style] ?? 23,
      );
    fringe();
  }
  // ---- headband
  if (k.headband !== null) {
    grid(
      40,
      5,
      (u, v) => {
        const a = (u - 0.5) * Math.PI * 2,
          up = 0.4 - 0.17 * Math.cos(a) * -1 + (0.5 - v) * 0.17;
        return on(
          a,
          up,
          (shaved || BARE.includes(k.hairStyle) ? 1.045 + puff * 0.7 : tied ? 1.125 + 0.03 * Math.cos(a) : 1.16) +
            0.035 * Math.sin(v * Math.PI),
        );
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
  for (const [p, n, u, v] of trinkets(k, on, puff)) out.push([p, n, u, v, 'Head']);
  return out;
}
function rowOf(v) {
  const n = RINGS.length - 1,
    i = Math.min(n - 1, Math.floor(v * n)),
    t = v * n - i;
  return RINGS[i][4] + (RINGS[i + 1][4] - RINGS[i][4]) * t;
}
