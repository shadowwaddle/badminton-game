// The players' bodies. Arms, legs, sleeves, shorts and shirt are smooth skins stretched over the joints every frame, so knees and elbows bend
// like knees and elbows. Heads are sculpted once. Cloth, faces and hair have small painted textures.
import * as THREE from 'three';
import { paint } from './room.js';
import { cloth, relief } from './surface.js';
export { cloth };
import { tint, merge, place, ball, carve, turned } from './shapes.js';

const gauss = (v, at, w) => Math.exp(-(((v - at) / w) ** 2)),
  TAU = Math.PI * 2;
export function curve(points) {
  // smooth line through [at, value] pairs
  return v => {
    let i = 0;
    while (i < points.length - 2 && v > points[i + 1][0]) i++;
    const [a, x] = points[i],
      [b, y] = points[i + 1],
      t = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return x + (y - x) * t * t * (3 - 2 * t);
  };
}
let s0 = 11;
const rnd = () => (s0 = (s0 * 16807) % 2147483647) / 2147483647,
  css = c => `#${new THREE.Color(c).getHexString()}`;
const mul = (c, k) => css(new THREE.Color(c).multiplyScalar(k)),
  speck = (g, w, h, n, a, dark = '30,14,10') => {
    for (let i = 0; i < n; i++) {
      g.fillStyle = rnd() < 0.5 ? `rgba(${dark},${a})` : `rgba(255,245,230,${a})`;
      g.fillRect(((rnd() * w * 3) | 0) / 3, ((rnd() * h * 3) | 0) / 3, 0.34, 0.34);
    }
  };

// A skin of rings. Each frame gives every ring a middle, a right and a forward; shape(v, angle) says how far out it goes. Angle 0 faces forward.
export class Skin {
  constructor(n, m, shape, material, down) {
    this.n = n;
    this.m = m;
    const w = m + 1;
    this.pos = new Float32Array(n * w * 3);
    this.nor = new Float32Array(n * w * 3);
    this.sx = new Float32Array(n * w);
    this.sz = new Float32Array(n * w);
    const uv = new Float32Array(n * w * 2),
      idx = [];
    for (let i = 0; i < n; i++)
      for (let j = 0; j < w; j++) {
        const v = i / (n - 1),
          a = (j / m) * TAU,
          k = i * w + j,
          [x, z] = shape(v, a);
        this.sx[k] = x;
        this.sz[k] = z;
        uv[k * 2] = 1 - j / m;
        uv[k * 2 + 1] = down ? 1 - v : v;
        if (i < n - 1 && j < m) {
          const b = k + 1,
            c = k + w,
            d = c + 1;
          if (down) idx.push(k, b, c, b, d, c);
          else idx.push(k, c, b, b, c, d);
        }
      }
    const g = (this.geo = new THREE.BufferGeometry());
    g.setIndex(idx);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('normal', new THREE.BufferAttribute(this.nor, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    this.mesh = new THREE.Mesh(g, material);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.c = Array.from({ length: n }, () => [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]);
    this.sign = down ? -1 : 1;
  }
  done(placed) {
    const { n, m, pos: P, nor: N, sx, sz, c, sign } = this,
      w = m + 1;
    if (!placed)
      for (let i = 0, k = 0; i < n; i++) {
        const [C, R, F] = c[i];
        for (let j = 0; j < w; j++, k++) {
          const x = sx[k],
            z = sz[k],
            o = k * 3;
          P[o] = C.x + R.x * x + F.x * z;
          P[o + 1] = C.y + R.y * x + F.y * z;
          P[o + 2] = C.z + R.z * x + F.z * z;
        }
      }
    for (let i = 0, k = 0; i < n; i++)
      for (let j = 0; j < w; j++, k++) {
        const u = (i < n - 1 ? k + w : k) * 3,
          d = (i > 0 ? k - w : k) * 3,
          r = (j < m ? k + 1 : k - m + 1) * 3,
          l = (j > 0 ? k - 1 : k + m - 1) * 3,
          ax = (P[u] - P[d]) * sign,
          ay = (P[u + 1] - P[d + 1]) * sign,
          az = (P[u + 2] - P[d + 2]) * sign,
          bx = P[r] - P[l],
          by = P[r + 1] - P[l + 1],
          bz = P[r + 2] - P[l + 2];
        const x = ay * bz - az * by,
          y = az * bx - ax * bz,
          z = ax * by - ay * bx,
          q = 1 / (Math.sqrt(x * x + y * y + z * z) || 1),
          o = k * 3;
        N[o] = x * q;
        N[o + 1] = y * q;
        N[o + 2] = z * q;
      }
    this.geo.attributes.position.needsUpdate = this.geo.attributes.normal.needsUpdate = true;
  }
}
const d1 = new THREE.Vector3(),
  d2 = new THREE.Vector3(),
  T = new THREE.Vector3(),
  up = new THREE.Vector3();
// Lay rings from a through the joint b to c. v runs 0 to 1 over [from, to], where 1 is the joint and 2 the far end. The joint is rounded off.
export function along(skin, a, b, c, ref, from, to, round = 0.075) {
  const L1 = d1.copy(b).sub(a).length() || 1e-3,
    L2 = d2.copy(c).sub(b).length() || 1e-3;
  d1.divideScalar(L1);
  d2.divideScalar(L2);
  for (let i = 0; i < skin.n; i++) {
    const s = from + ((to - from) * i) / (skin.n - 1),
      d = s < 1 ? (s - 1) * L1 : (s - 1) * L2,
      [C, R, F] = skin.c[i];
    if (d < -round) {
      C.copy(b).addScaledVector(d1, d);
      T.copy(d1);
    } else if (d > round) {
      C.copy(b).addScaledVector(d2, d);
      T.copy(d2);
    } else {
      const t = (d + round) / (2 * round),
        k = (1 - t) * (1 - t) * round,
        q = t * t * round;
      C.copy(b).addScaledVector(d1, -k).addScaledVector(d2, q);
      T.copy(d1).lerp(d2, t).normalize();
    }
    up.copy(T).negate();
    R.copy(ref).addScaledVector(T, -ref.dot(T));
    if (R.lengthSq() < 1e-4) R.set(T.y, -T.x, 0.01);
    R.normalize();
    F.copy(up).cross(R);
  }
  skin.done();
}

const round =
  (r, by = () => 0) =>
  (v, a) => {
    const q = r(v) + by(v, a);
    return [Math.sin(a) * q, Math.cos(a) * q];
  };
const front = a => Math.max(0, Math.cos(a)),
  behind = a => Math.max(0, -Math.cos(a)) ** 1.5,
  sides = a => Math.abs(Math.sin(a));
export function leg(k) {
  const w = k.slim ? 0.87 : 1,
    top = k.skirt ? 1.66 : 1.4,
    r = curve([
      [0, 0.092],
      [0.3, 0.093],
      [0.62, 0.078],
      [0.88, 0.06],
      [1, 0.057],
      [1.14, 0.052],
      [1.34, 0.056],
      [1.6, 0.045],
      [1.84, 0.034],
      [2, 0.034],
    ]);
  const tex = paint(
    48,
    160,
    (g, W, H) => {
      const Y = s => (s / 2) * H;
      g.fillStyle = css(k.skin);
      g.fillRect(0, 0, W, H);
      g.fillStyle = mul(k.skin, 0.9);
      g.fillRect(0, Y(0.93), W, 2);
      for (let x = 0; x < W; x++)
        if (Math.abs(x - W / 2) < 9) {
          g.fillStyle = 'rgba(60,20,10,.09)';
          g.fillRect(x, Y(0.9), 1, Y(0.2));
        }
      speck(g, W, H, 5000, 0.05);
      g.fillStyle = css(k.sock);
      g.fillRect(0, Y(top), W, H);
      for (let x = 0; x < W; x += 2) {
        g.fillStyle = 'rgba(40,30,40,.09)';
        g.fillRect(x, Y(top), 1, H);
      }
      if (k.skirt) {
        g.fillStyle = css(k.shirt);
        g.fillRect(0, Y(top) + 3, W, 2);
      } else {
        g.fillStyle = css(k.stripe);
        g.fillRect(0, Y(top) + 3, W, 3);
        g.fillRect(0, Y(top) + 8, W, 3);
      }
      g.fillStyle = 'rgba(40,20,20,.3)';
      g.fillRect(0, Y(top) - 1, W, 1);
      g.fillStyle = 'rgba(40,20,20,.18)';
      g.fillRect(0, H - 5, W, 5);
    },
    { hd: 4 },
  );
  return new Skin(
    48,
    30,
    round(
      v => r(v * 2) * w * (k.skirt && v * 2 < 0.42 ? 0.6 + v * 0.95 : 1) + (v * 2 > top ? 0.0045 : 0),
      (v, a) => {
        const s = v * 2;
        return (
          w *
          (0.013 * gauss(s, 0.42, 0.3) * front(a) +
            0.007 * gauss(s, 0.7, 0.12) * front(a) * sides(a) * 2 +
            0.008 * gauss(s, 0.99, 0.07) * front(a) +
            0.022 * gauss(s, 1.33, 0.2) * behind(a) +
            0.006 * gauss(s, 1.3, 0.16) * sides(a) +
            0.012 * gauss(s, 0.25, 0.25) * behind(a) +
            0.006 * gauss(s, 1.95, 0.04) * sides(a))
        );
      },
    ),
    cloth(tex, { kind: 'skin', bump: 0.7 }),
    true,
  );
}
export function arm(k, racket) {
  const w = k.slim ? 0.86 : 1,
    r = curve([
      [0, 0.05],
      [0.3, 0.05],
      [0.7, 0.042],
      [1, 0.0355],
      [1.2, 0.0395],
      [1.5, 0.034],
      [1.82, 0.0245],
      [2, 0.0225],
    ]),
    band = s => racket && s > 1.68 && s < 1.88;
  const tex = paint(
    40,
    128,
    (g, W, H) => {
      const Y = s => (s / 2) * H;
      g.fillStyle = css(k.skin);
      g.fillRect(0, 0, W, H);
      speck(g, W, H, 3500, 0.05);
      if (racket) {
        g.fillStyle = css(k.trim);
        g.fillRect(0, Y(1.68), W, Y(0.2));
        for (let y = Y(1.68) | 0; y < Y(1.88); y += 2) {
          g.fillStyle = 'rgba(60,40,40,.12)';
          g.fillRect(0, y, W, 1);
        }
        g.fillStyle = css(k.shirt);
        g.fillRect(0, Y(1.76), W, 2);
      }
    },
    { hd: 4 },
  );
  return new Skin(
    40,
    24,
    round(
      v => r(v * 2) * w + (band(v * 2) ? 0.006 : 0),
      (v, a) => {
        const s = v * 2;
        return (
          w *
          (0.008 * gauss(s, 0.55, 0.22) * front(a) +
            0.007 * gauss(s, 0.45, 0.28) * behind(a) +
            0.006 * gauss(s, 1.25, 0.22) * sides(a) +
            0.005 * gauss(s, 1, 0.05) * behind(a))
        );
      },
    ),
    cloth(tex, { kind: 'skin', bump: 0.7 }),
    true,
  );
}
const weave = (g, w, h, c) => {
  g.fillStyle = css(c);
  g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(0,0,20,.1)';
  for (let y = 0; y < h; y++) for (let x = (y % 2) * 0.5; x < w; x++) g.fillRect(x, y, 0.5, 0.5);
  speck(g, w, h, (w * h) / 6, 0.05);
};
export function sleeve(k) {
  const w = k.slim ? 0.86 : 1,
    r = curve([
      [0, 0.001],
      [0.1, 0.038],
      [0.26, 0.061],
      [0.6, 0.069],
      [1, 0.079],
    ]);
  const tex = paint(
    64,
    48,
    (g, W, H) => {
      weave(g, W, H, k.shirt);
      g.fillStyle = css(k.panel);
      g.fillRect(0, H - 11, W, 2);
      g.fillStyle = css(k.trim);
      g.fillRect(0, H - 6, W, 6);
      g.fillStyle = 'rgba(0,0,0,.16)';
      g.fillRect(0, H - 7, W, 1);
      g.fillRect(W / 2, 0, 1, H);
    },
    { hd: 4 },
  );
  return new Skin(
    12,
    24,
    round(
      v => r(v) * w,
      (v, a) => v * v * w * (0.0045 * Math.cos(a * 5 + 1) + 0.003 * Math.cos(a * 8)),
    ),
    cloth(tex, { side: THREE.DoubleSide }),
    true,
  );
}
export function shorts(k) {
  const r = curve(
    k.skirt
      ? [
          [0, 0.03],
          [0.16, 0.08],
          [0.45, 0.098],
          [1, 0.1],
        ]
      : [
          [0, 0.04],
          [0.16, 0.094],
          [0.45, 0.112],
          [1, 0.127],
        ],
  ); // close-fitting under a skirt
  const tex = paint(
    96,
    64,
    (g, W, H) => {
      weave(g, W, H, k.shorts);
      for (const x of [W * 0.25, W * 0.75]) {
        g.fillStyle = css(k.stripe);
        g.fillRect(x - 3, 0, 6, H);
        g.fillStyle = 'rgba(0,0,0,.14)';
        g.fillRect(x - 4, 0, 1, H);
        g.fillRect(x + 3, 0, 1, H);
      }
      g.fillStyle = css(k.stripe);
      g.fillRect(0, H - 4, W, 4);
      g.fillStyle = 'rgba(0,0,0,.14)';
      g.fillRect(0, H - 6, W, 1);
      for (let i = 0; i < 9; i++) {
        g.fillStyle = 'rgba(40,30,60,.08)';
        const x = (rnd() * W) | 0;
        for (let y = 10; y < H - 6; y++) g.fillRect((x + Math.sin(y * 0.12 + i) * 2) | 0, y, 2, 1);
      }
    },
    { hd: 4 },
  );
  return new Skin(
    16,
    28,
    round(
      r,
      (v, a) => v * (0.005 * Math.cos(a * 4 + 0.8) + 0.004 * Math.cos(a * 7)) + 0.012 * gauss(v, 0.2, 0.25) * behind(a),
    ),
    cloth(tex, { side: THREE.DoubleSide }),
    true,
  );
}
// The shirt runs from the hem to the collar. Heights are in backs: 0 at the hips, 1 at the shoulders.
export const HEM = k => (k.slim ? -0.04 : -0.27),
  COLLAR = 1.27;
export function shirt(k) {
  const lo = HEM(k),
    H1 = COLLAR - lo,
    half = curve(
      k.slim
        ? [
            [-0.04, 0.158],
            [0.1, 0.153],
            [0.38, 0.138],
            [0.68, 0.168],
            [0.9, 0.19],
            [1.02, 0.186],
            [1.1, 0.134],
            [1.19, 0.068],
            [1.27, 0.05],
          ]
        : [
            [-0.27, 0.193],
            [0, 0.18],
            [0.35, 0.17],
            [0.68, 0.194],
            [0.9, 0.212],
            [1.02, 0.208],
            [1.1, 0.158],
            [1.19, 0.084],
            [1.27, 0.06],
          ],
    );
  const deep = curve(
    k.slim
      ? [
          [-0.04, 0.12],
          [0.35, 0.1],
          [0.72, 0.118],
          [0.95, 0.1],
          [1.1, 0.08],
          [1.19, 0.058],
          [1.27, 0.05],
        ]
      : [
          [-0.27, 0.148],
          [0, 0.138],
          [0.35, 0.122],
          [0.72, 0.138],
          [0.95, 0.118],
          [1.1, 0.093],
          [1.19, 0.068],
          [1.27, 0.06],
        ],
  );
  const W = 384,
    H = 264,
    Y = v => H - ((v - lo) / H1) * H,
    tex = paint(W, H, () => {}, { hd: 3 }),
    g = tex.image.getContext('2d');
  const draw = () => {
    weave(g, W, H, k.shirt); // the middle of the picture is the back
    for (const s of [0.25, 0.75]) {
      g.fillStyle = css(k.panel);
      for (let y = Y(0.82) | 0; y < H; y++) {
        const f = 9 + (y - Y(0.82)) * 0.085;
        g.fillRect((s * W - f) | 0, y, (f * 2) | 0, 1);
      }
      g.fillStyle = mul(k.shirt, 0.62);
      for (let y = Y(0.82) | 0; y < H; y++) {
        const f = 9 + (y - Y(0.82)) * 0.085;
        g.fillRect(((s * W - f) | 0) - 1, y, 1, 1);
        g.fillRect(((s * W + f) | 0) + 1, y, 1, 1);
      }
    }
    g.fillStyle = mul(k.shirt, 0.74);
    g.fillRect(W * 0.3, Y(1.0), W * 0.4, 1);
    for (let i = 0; i < 3; i++) {
      g.fillStyle = css(k.panel);
      g.globalAlpha = 0.85 - i * 0.25;
      g.fillRect(W * 0.02, Y(0.66 - i * 0.05), W * 0.17, 3);
      g.fillRect(W * 0.81, Y(0.66 - i * 0.05), W * 0.17, 3);
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 26; i++) {
      const x = (i * 57 + 13) % W,
        a = 0.05 + rnd() * 0.06,
        len = 24 + rnd() * 50,
        l = i % 3 ? H - len : Y(0.75) + rnd() * 30;
      for (let y = 0; y < len; y++) {
        g.fillStyle = i % 2 ? `rgba(10,5,30,${a})` : `rgba(255,255,255,${a * 0.8})`;
        g.fillRect((x + Math.sin(y * 0.07 + i) * 5) | 0, (l + y) | 0, 3, 1);
      }
    } // creases
    g.fillStyle = css(k.ink);
    g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    g.font = '34px "Jersey 10", monospace';
    g.fillText(k.name, W / 2, Y(0.86), 92);
    g.font = '112px "Jersey 10", monospace';
    g.fillText(k.number, W / 2, Y(0.4), 86);
    g.font = '20px "Jersey 10", monospace';
    g.fillText(k.number, W * 0.93, Y(0.8));
    g.fillStyle = css(k.trim);
    g.fillRect(0, 0, W, Y(1.2));
    g.fillStyle = 'rgba(0,0,0,.22)';
    g.fillRect(0, Y(1.2), W, 2);
    if (!k.slim) {
      g.fillStyle = css(k.trim);
      g.fillRect(0, H - 4, W, 4);
      g.fillStyle = 'rgba(0,0,0,.16)';
      g.fillRect(0, H - 6, W, 1);
    }
    tex.needsUpdate = true;
    mat.normalMap?.userData.update();
  };
  const mat = cloth(tex, { side: THREE.DoubleSide, normalMap: null });
  draw();
  mat.normalMap = relief(tex, 1.5);
  document.fonts?.load('40px "Jersey 10"').then(draw);
  return new Skin(
    48,
    60,
    (u, a) => {
      const v = lo + u * H1,
        c = Math.cos(a),
        s = Math.sin(a),
        p = 0.86,
        low = Math.max(0, 0.35 - v),
        fold =
          1 +
          low * (0.034 * Math.cos(a * 6 + 0.6) + 0.026 * Math.cos(a * 11 + v * 5)) +
          0.012 * gauss(v, 0.3, 0.2) * Math.cos(v * 34 + a * 3);
      return [
        Math.sign(s) * Math.abs(s) ** p * half(v) * fold,
        Math.sign(c) * Math.abs(c) ** p * deep(v) * fold +
          0.013 * gauss(v, 0.78, 0.17) * (c > 0 ? 1 : -0.7) * Math.abs(s) ** 0.6 * Math.abs(c) -
          0.006 * behind(a) * gauss(s, 0, 0.16) * gauss(v, 0.6, 0.35),
      ];
    },
    mat,
  );
}

// Heads: a ball pushed about until it is a face, with the features painted on.
export function head(k) {
  const U = 80,
    Vn = 56,
    w = k.slim ? 0.93 : 1;
  const skull = (az, el, grow = 0) => {
    const cy = Math.sin(el),
      ce = Math.cos(el),
      ff = Math.cos(az),
      sx = Math.sin(az);
    let x = sx * ce * 0.079,
      y = cy < -0.72 ? -0.0806 - (-cy - 0.72) * 0.082 : cy * 0.112,
      z = ff * ce * 0.097;
    const f = Math.max(0, ff) * ce,
      low = Math.max(0, -y);
    x *= 1 - 19 * low * low * (k.slim ? 1.3 : 1) + 0.05 * gauss(y, -0.02, 0.03);
    z +=
      f * f * 0.013 * gauss(y, -0.088, 0.016) -
      (ff < 0 ? low * 0.42 * -ff * ce : 0) +
      (ff < 0 ? 0.008 * gauss(y, 0.03, 0.05) : 0);
    if (ff > 0) {
      const n = gauss(x, 0, 0.0095);
      z +=
        0.021 * n * gauss(y, -0.025, 0.013) +
        0.011 * n * gauss(y, -0.006, 0.017) +
        0.006 * gauss(Math.abs(x), 0.011, 0.007) * gauss(y, -0.031, 0.007);
      z -= 0.0095 * gauss(Math.abs(x), 0.031, 0.015) * gauss(y, 0.006, 0.011);
      z +=
        0.0045 * gauss(y, 0.027, 0.008) * gauss(Math.abs(x), 0.028, 0.024) +
        0.005 * gauss(Math.abs(x), 0.04, 0.016) * gauss(y, -0.025, 0.014) +
        0.006 * gauss(x, 0, 0.019) * (gauss(y, -0.054, 0.0055) + gauss(y, -0.066, 0.0055)) -
        0.003 * gauss(x, 0, 0.018) * gauss(y, -0.06, 0.003);
    }
    const g = 1 + grow / 0.1;
    return [x * w * g, y * g, z * g];
  };
  const shell = (fn, map, kind) => {
    const p = [],
      uv = [],
      idx = [],
      W = U + 1;
    for (let i = 0; i <= Vn; i++)
      for (let j = 0; j <= U; j++) {
        const az = (j / U - 0.5) * TAU,
          el = (i / Vn - 0.5) * Math.PI;
        p.push(...fn(az, el));
        uv.push(j / U, i / Vn);
        if (i < Vn && j < U) {
          const a = i * W + j;
          idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W);
        }
      }
    const g = new THREE.BufferGeometry();
    g.setIndex(idx);
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    const n = g.attributes.normal;
    for (let i = 0; i <= Vn; i++) {
      const a = i * W,
        b = a + U;
      if (n.getX(a) || n.getY(a) || n.getZ(a))
        for (const f of ['X', 'Y', 'Z']) {
          const m = (n[`get${f}`](a) + n[`get${f}`](b)) / 2;
          n[`set${f}`](a, m);
          n[`set${f}`](b, m);
        }
    }
    const m = new THREE.Mesh(g, cloth(map, { kind, bump: kind === 'skin' ? 0.6 : 1.6 }));
    m.castShadow = true;
    return m;
  };
  const face = paint(
    512,
    256,
    (g, W, H) => {
      const X = d => W / 2 + (d / 360) * W,
        Y = y => H / 2 - (Math.asin(Math.max(-1, Math.min(1, y / 0.112))) / Math.PI) * H;
      g.fillStyle = css(k.skin);
      g.fillRect(0, 0, W, H);
      speck(g, W, H, 26000, 0.04);
      const blot = (x, y, r, c) => {
        const q = g.createRadialGradient(x, y, 0, x, y, r);
        q.addColorStop(0, c);
        q.addColorStop(1, c.replace(/[\d.]+\)$/, '0)'));
        g.fillStyle = q;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      };
      g.imageSmoothingEnabled = false;
      for (const s of [-1, 1]) {
        const x = X(s * 20),
          y = Y(0.007);
        blot(x, y, 19, 'rgba(70,24,18,.34)');
        blot(X(s * 29), Y(-0.03), 20, 'rgba(214,80,60,.2)');
        g.fillStyle = '#fbf5ec';
        g.fillRect(x - 8, y - 2, 16, 5);
        g.fillRect(x - 6, y - 4, 12, 9);
        g.fillStyle = k.slim ? '#4d6b3c' : '#5a3a22';
        g.fillRect(x - 3, y - 4, 7, 8);
        g.fillStyle = '#120c10';
        g.fillRect(x - 1, y - 3, 4, 5);
        g.fillStyle = '#ffffff';
        g.fillRect(x + 1, y - 3, 1, 2);
        g.fillStyle = mul(k.hair, 0.6);
        g.fillRect(x - 9, y - 4, 2, 2);
        g.fillRect(x - 8, y - 6, 16, 2);
        g.fillRect(x + 7, y - 4, 2, 2);
        if (k.slim) {
          g.fillRect(x + s * 9 - 1, y - 7, 3, 3);
        }
        g.fillStyle = css(k.hair);
        for (let i = 0; i < 21; i++)
          g.fillRect(x - 10 + i, y - (k.slim ? 14 : 13) + Math.abs(i - (s > 0 ? 8 : 12)) * 0.28, 1, k.slim ? 2 : 4);
      }
      blot(X(0), Y(-0.04), 9, 'rgba(90,30,20,.28)');
      g.fillStyle = k.slim ? '#b5524e' : mul(k.skin, 0.72);
      g.fillRect(X(-9), Y(-0.055), 26, 3);
      g.fillRect(X(-6), Y(-0.062), 18, 4);
      g.fillStyle = '#5d2320';
      g.fillRect(X(-10), Y(-0.059), 28, 1);
      blot(X(0), Y(-0.078), 14, 'rgba(60,20,14,.16)');
      if (!k.slim)
        for (let i = 0; i < 900; i++) {
          const d = (rnd() - 0.5) * 150,
            y = -0.045 - rnd() * 0.06;
          g.fillStyle = 'rgba(40,24,22,.13)';
          g.fillRect(X(d) | 0, Y(y) | 0, 0.5, 0.5);
        }
    },
    { repeat: false, hd: 3 },
  );
  const group = new THREE.Group(),
    line = az => {
      const a = Math.abs(az) / Math.PI;
      return k.slim
        ? curve([
            [0, 0.071],
            [0.2, 0.06],
            [0.36, 0.03],
            [0.46, 0.0],
            [0.62, -0.03],
            [1, -0.05],
          ])(a)
        : curve([
            [0, 0.066],
            [0.17, 0.06],
            [0.3, 0.035],
            [0.38, -0.004],
            [0.44, -0.012],
            [0.56, -0.02],
            [1, -0.062],
          ])(a);
    };
  {
    const f = shell((a, e) => skull(a, e), face, 'skin');
    f.castShadow = false;
    group.add(f);
  }
  const strands = paint(
    256,
    128,
    (g, W, H) => {
      g.fillStyle = css(k.hair);
      g.fillRect(0, 0, W, H);
      for (let i = 0; i < 5200; i++) {
        const l = rnd();
        g.fillStyle = l < 0.55 ? 'rgba(0,0,0,.22)' : `rgba(255,190,140,${0.05 + rnd() * 0.12})`;
        let x = rnd() * W,
          y = rnd() * H;
        for (let n = 0; n < 9; n++) {
          g.fillRect(((x * 3) | 0) / 3, ((y * 3) | 0) / 3, 0.34, 2);
          y += 2;
          x += k.slim ? (y < 50 ? 0.7 : 0.2) : Math.sin(i) * 0.6;
        }
      }
    },
    { hd: 3 },
  );
  const clump = (a, e) => {
    const q = Math.sin(a * 7 + Math.sin(e * 5) * 1.4) * Math.sin(e * 9 + a * 2.1);
    return q;
  };
  group.add(
    shell(
      (a, e) => {
        const y = Math.sin(e) * 0.112,
          cover = Math.min(1, Math.max(-1, (y - line(a)) / 0.012)),
          topp = Math.min(1, Math.max(0, (y - 0.035) / 0.055));
        let t;
        if (k.slim) t = 0.009 + 0.004 * topp + 0.0016 * Math.sin(a * 30 + e * 3);
        else
          t =
            0.006 +
            topp * (0.013 + 0.006 * clump(a, e) + 0.004 * Math.sin(a * 19 + e * 13)) +
            0.011 * topp * gauss(a, 0.25, 0.7) +
            0.0012 * Math.sin(a * 41);
        return skull(a, e, cover > 0 ? cover * t : cover * 0.008);
      },
      strands,
      'hair',
    ),
  );
  const bits = [],
    ear = s => {
      const o = tint(new THREE.TorusGeometry(0.0135, 0.0048, 8, 18), k.skin).scale(0.75, 1.25, 1),
        i = place(ball(0.0135, new THREE.Color(k.skin).multiplyScalar(0.72).getHex(), 2), 0, 0, 0, 0.75, 1.2, 0.3);
      return [o, i].map(g => g.rotateY(s * 1.25).translate(s * 0.079 * w, -0.004, -0.006));
    };
  bits.push(...ear(-1), ...ear(1));
  if (k.slim)
    bits.push(
      turned(
        [
          [0.087, -0.01, k.trim],
          [0.0905, -0.007],
          [0.09, 0.007],
          [0.086, 0.01],
        ],
        48,
      )
        .scale(0.83, 1, 1.05)
        .rotateX(-0.16)
        .translate(0, 0.062, 0.001),
      tint(new THREE.TorusGeometry(0.0145, 0.0075, 8, 18), k.trim).translate(0, 0.068, -0.121),
    );
  const m = new THREE.Mesh(merge(bits), cloth(null, { kind: 'skin' }));
  m.castShadow = true;
  group.add(m);
  return group;
}
// The skirt hangs from the hips and each half follows its own thigh, so a lunge lifts it instead of poking through it.
export function skirt(k) {
  const tex = paint(
    192,
    64,
    (g, W, H) => {
      weave(g, W, H, k.skirt);
      for (let i = 0; i < 24; i++) {
        g.fillStyle = 'rgba(0,0,10,.3)';
        g.fillRect(i * 8, 14, 1, H);
        g.fillStyle = 'rgba(255,255,255,.1)';
        g.fillRect(i * 8 + 1, 14, 2, H);
      }
      g.fillStyle = css(k.trim);
      g.fillRect(0, 0, W, 7);
      g.fillRect(0, H - 4, W, 4);
      g.fillStyle = css(k.shirt);
      g.fillRect(0, H - 8, W, 2);
    },
    { hd: 3 },
  );
  const s = new Skin(14, 72, () => [0, 0], cloth(tex, { side: THREE.DoubleSide }), true),
    r = curve([
      [0, 0.155],
      [0.25, 0.176],
      [1, 0.232],
    ]),
    A = new THREE.Vector3(),
    P = new THREE.Vector3(),
    L = new THREE.Vector3(),
    D = new THREE.Vector3();
  s.drape = (hip, knees, hips, right, fwd, sway) => {
    const w = s.m + 1,
      legs = [0, 1].map(i => knees[i].clone().sub(hips[i]).normalize());
    const mean = legs[0].clone().add(legs[1]).normalize();
    for (let i = 0; i < s.n; i++) {
      const v = i / (s.n - 1);
      for (let j = 0; j < w; j++) {
        const a = (j / s.m) * TAU,
          sn = Math.sin(a),
          cs = Math.cos(a),
          t = Math.max(0, Math.min(1, sn * 0.62 + 0.5)),
          q = t * t * (3 - 2 * t);
        L.copy(legs[0]).lerp(legs[1], q).lerp(mean, 0.1);
        L.y -= 0.22;
        L.addScaledVector(sway, -0.035);
        L.normalize();
        A.set(0, -1, 0)
          .lerp(L, Math.min(1, v * 1.7))
          .normalize();
        const R = r(v) * (1 + 0.035 * v * Math.cos(a * 12));
        P.copy(right)
          .multiplyScalar(sn * R)
          .addScaledVector(fwd, cs * R * 0.82);
        P.addScaledVector(A, -P.dot(A) * v * 0.85);
        P.addScaledVector(A, v * 0.33).add(hip);
        P.y += 0.055;
        for (let k = 0; k < 2; k++) {
          const d = D.copy(P).sub(hips[k]).dot(legs[k]);
          if (d < -0.08) continue;
          D.copy(P).sub(hips[k]).addScaledVector(legs[k], -d);
          const off = D.length(),
            room = 0.118 * Math.min(1, (d + 0.08) / 0.1),
            out = sn * (k ? 1 : -1) > -0.25;
          if (out && off < room && off > 0.001) P.addScaledVector(D, (room - off) / off);
        } // cloth lies over the thighs, never through them
        const o = (i * w + j) * 3;
        s.pos[o] = P.x;
        s.pos[o + 1] = P.y;
        s.pos[o + 2] = P.z;
      }
    }
    s.done(true);
  };
  return s;
}
export function ponytail(k) {
  const r = curve([
      [0, 0.012],
      [0.12, 0.034],
      [0.35, 0.046],
      [0.65, 0.036],
      [0.9, 0.016],
      [1, 0.003],
    ]),
    tex = paint(
      48,
      96,
      (g, W, H) => {
        g.fillStyle = css(k.hair);
        g.fillRect(0, 0, W, H);
        for (let i = 0; i < 1500; i++) {
          g.fillStyle = rnd() < 0.55 ? 'rgba(0,0,0,.24)' : 'rgba(255,190,140,.15)';
          g.fillRect(rnd() * W, (rnd() * H) | 0, 0.34, 14);
        }
      },
      { hd: 3 },
    );
  return new Skin(
    22,
    18,
    round(r, (v, a) => r(v) * 0.13 * Math.cos(a * 6 + v * 5)),
    cloth(tex, { kind: 'hair' }),
    true,
  );
}

// Hands. One closed round the grip, one loose with the fingers a little curled.
const stick = (pts, r, c) => {
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 8, r, 8),
    ends = [pts[0], pts.at(-1)].map(p => place(ball(r * 1.02, c, 1), ...p));
  return [tint(g, c), ...ends];
};
export function hands(k) {
  const c = k.skin,
    w = k.slim ? 0.88 : 1,
    grip = [],
    loose = [];
  grip.push(carve(place(ball(0.5, c, 3), 0, 0, 0, 0.034, 0.086, 0.066), (x, y, z) => [x + 0.02, y, z - 0.004]));
  for (let i = 0; i < 4; i++) {
    const y = 0.031 - i * 0.0205,
      r = 0.0235;
    grip.push(
      ...stick(
        [
          [0.024, y + 0.004, 0.02],
          [0.004, y + 0.002, r + 0.006],
          [-0.02, y, 0.016],
          [-0.025, y - 0.002, -0.006],
          [-0.01, y - 0.003, -0.022],
        ],
        0.0092 - i * 0.0005,
        c,
      ),
    );
  }
  grip.push(
    ...stick(
      [
        [0.02, -0.005, -0.028],
        [0.0, 0.025, -0.026],
        [-0.013, 0.052, -0.014],
      ],
      0.0105,
      c,
    ),
  );
  loose.push(carve(place(ball(0.5, c, 3), 0, 0, 0, 0.07, 0.082, 0.03), (x, y, z) => [x, y - 0.022, z]));
  for (let i = 0; i < 4; i++) {
    const x = -0.026 + i * 0.0172,
      l = [0.86, 1, 0.95, 0.76][i];
    loose.push(
      ...stick(
        [
          [x, -0.05, 0],
          [x * 1.08, -0.05 - 0.03 * l, 0.006],
          [x * 1.08, -0.05 - 0.05 * l, 0.02],
          [x * 1.05, -0.05 - 0.06 * l, 0.036],
        ],
        0.0082,
        c,
      ),
    );
  }
  loose.push(
    ...stick(
      [
        [-0.027, -0.01, 0.004],
        [-0.046, -0.034, 0.014],
        [-0.046, -0.058, 0.026],
      ],
      0.0095,
      c,
    ),
  );
  return [loose, grip].map(p => {
    const m = new THREE.Mesh(merge(p).scale(w, w, w), cloth(null, { kind: 'skin' }));
    m.castShadow = true;
    return m;
  });
}
