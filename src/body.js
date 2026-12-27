// The build of an athlete: how thick every part of the body is, all the way down, in metres and in the pose the bones are at rest in. player.js hangs the
// result on the bones. Clothes are the same body a little further out, so cloth follows the muscle under it and skin cannot come through.
import * as THREE from 'three';

const TAU = Math.PI * 2;
export const step = (a, b, v) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// A smooth line through rows of numbers; the first of each row says where it is.
function along(keys) {
  return v => {
    let i = 1;
    while (i < keys.length - 1 && v > keys[i][0]) i++;
    const a = keys[i - 1],
      b = keys[i],
      z = keys[i - 2] ?? a,
      c = keys[i + 1] ?? b,
      h = b[0] - a[0],
      t = Math.max(0, Math.min(1, (v - a[0]) / h)),
      t2 = t * t,
      t3 = t2 * t;
    return a.slice(1).map((p, j) => {
      const q = b[j + 1],
        m0 = ((q - z[j + 1]) / (b[0] - z[0])) * h,
        m1 = ((c[j + 1] - p) / (c[0] - a[0])) * h;
      return (2 * t3 - 3 * t2 + 1) * p + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * q + (t3 - t2) * m1;
    });
  };
}
// Arm, from the top of the shoulder to the wrist: outside, inside, front and back.
const ARM = along([
    [-0.046, 0.012, 0.012, 0.016, 0.016],
    [-0.038, 0.034, 0.034, 0.04, 0.04],
    [-0.018, 0.052, 0.048, 0.055, 0.056],
    [0.02, 0.064, 0.054, 0.062, 0.062],
    [0.055, 0.065, 0.053, 0.061, 0.061], // deltoid
    [0.1, 0.053, 0.049, 0.057, 0.056],
    [0.15, 0.048, 0.049, 0.062, 0.058], // biceps and triceps
    [0.195, 0.045, 0.046, 0.057, 0.053],
    [0.24, 0.041, 0.041, 0.045, 0.046],
    [0.28, 0.041, 0.04, 0.041, 0.046], // elbow
    [0.325, 0.05, 0.045, 0.047, 0.046],
    [0.365, 0.052, 0.046, 0.048, 0.045], // forearm
    [0.42, 0.045, 0.041, 0.043, 0.04],
    [0.48, 0.034, 0.032, 0.035, 0.034],
    [0.53, 0.026, 0.026, 0.031, 0.031],
    [0.565, 0.025, 0.025, 0.031, 0.031],
  ]),
  // Leg, from the hip down: outside, inside, front, back.
  LEG = along([
    [-0.07, 0.036, 0.04, 0.045, 0.036],
    [-0.03, 0.058, 0.06, 0.07, 0.062],
    [0.02, 0.08, 0.074, 0.088, 0.098], // glute
    [0.07, 0.091, 0.078, 0.094, 0.1],
    [0.13, 0.094, 0.078, 0.099, 0.09], // thigh
    [0.2, 0.088, 0.073, 0.096, 0.083],
    [0.28, 0.075, 0.067, 0.083, 0.072],
    [0.345, 0.059, 0.06, 0.066, 0.06],
    [0.385, 0.054, 0.054, 0.064, 0.053],
    [0.42, 0.054, 0.054, 0.066, 0.051], // knee
    [0.46, 0.052, 0.052, 0.054, 0.056],
    [0.5, 0.062, 0.058, 0.05, 0.075],
    [0.54, 0.066, 0.064, 0.049, 0.086], // calf
    [0.59, 0.059, 0.061, 0.047, 0.078],
    [0.65, 0.046, 0.047, 0.042, 0.057],
    [0.72, 0.036, 0.036, 0.037, 0.041],
    [0.785, 0.033, 0.034, 0.036, 0.038], // ankle
    [0.855, 0.034, 0.034, 0.038, 0.043],
  ]),
  // Trunk, from the hem up to the neck: half the width, front, back.
  TRUNK = along([
    [0.885, 0.168, 0.122, 0.142],
    [0.945, 0.156, 0.112, 0.129],
    [1.02, 0.142, 0.101, 0.104], // waist
    [1.1, 0.147, 0.104, 0.105],
    [1.18, 0.163, 0.113, 0.113],
    [1.26, 0.182, 0.124, 0.122],
    [1.32, 0.192, 0.126, 0.127], // chest and back
    [1.37, 0.19, 0.114, 0.122],
    [1.415, 0.186, 0.094, 0.108],
    [1.45, 0.166, 0.079, 0.095],
    [1.48, 0.116, 0.067, 0.079], // up over the trapezius
    [1.505, 0.07, 0.059, 0.066],
  ]),
  NECK = along([
    [1.42, 0.092, 0.06, 0.075],
    [1.455, 0.072, 0.056, 0.066],
    [1.49, 0.058, 0.053, 0.057],
    [1.53, 0.053, 0.051, 0.052],
    [1.575, 0.054, 0.051, 0.052],
  ]);

// How much thicker or thinner than that, and how far apart the shoulders are. Only ever for show.
const BUILDS = {
    slim: {
      shoulder: 0.9,
      chest: 0.89,
      waist: 0.9,
      deep: 0.88,
      hip: 0.92,
      arm: 0.8,
      fore: 0.86,
      leg: 0.86,
      neck: 0.9,
      hand: 0.94,
    },
    athletic: { shoulder: 1.02, chest: 1, waist: 1, deep: 1, hip: 1, arm: 1, fore: 1, leg: 1, neck: 1, hand: 0.98 },
    strong: {
      shoulder: 1.17,
      chest: 1.15,
      waist: 1.07,
      deep: 1.12,
      hip: 1.06,
      arm: 1.24,
      fore: 1.17,
      leg: 1.13,
      neck: 1.17,
      hand: 1.04,
    },
  },
  WOMAN = {
    shoulder: 0.87,
    chest: 0.83,
    waist: 0.8,
    deep: 0.84,
    hip: 0.89,
    arm: 0.8,
    fore: 0.82,
    leg: 0.91,
    neck: 0.8,
    hand: 0.89,
  };
export function buildOf(k) {
  const b = { ...(BUILDS[k.build] ?? BUILDS.athletic) };
  if (k.woman) for (const p in b) b[p] *= WOMAN[p];
  return b;
}

// Thickness of the forearm where a wristband sits.
export const wristAt = (k, a) => ARM(a)[0] * buildOf(k).fore;

export const SOCKS = { none: 99, ankle: 90.4, crew: 81, striped: 79, calf: 71.5, knee: 66.4 };
const HEM = { shorts: 0.268, short: 0.19, baggy: 0.325 };
export const SLEEVE = [64, 106, 32, 21]; // where the paint sheet keeps the arm sleeve: x, y, wide, high
const SLEEVE_TOP = 0.17;
export const hasSleeve = (k, side) =>
  !['long', 'jacket'].includes(k.top) &&
  (k.wrist === 'sleeves' || (k.wrist === 'sleeve' && side === (k.hand === 'left' ? 'Left' : 'Right')));

// Every part as { cols, rows: [where, further out], at, weigh, bands: [first row, last row, paint] }.
export function buildBody(k) {
  const b = buildOf(k),
    out = [],
    long = k.top === 'long' || k.top === 'jacket',
    legs = k.bottom === 'pants' || k.bottom === 'leggings' || k.bottom === 'layered',
    seam = (list, v) => list.findIndex(r => r[0] >= v - 1e-6);
  const oval = (u, [o, i, f, r]) => {
    // u: round from the back, by the right (or below) and the front
    const s = -Math.sin(u * TAU),
      c = -Math.cos(u * TAU);
    return [s * (s > 0 ? o : i), c * (c > 0 ? f : r)];
  };
  const add = (cols, rows, at, weigh, bands) => out.push({ cols, rows, at, weigh, bands });

  // ---- trunk
  const trunk = (u, [y, off]) => {
    let [w, f, r] = TRUNK(y);
    const high = step(1.02, 1.24, y),
      wide = (b.waist + (b.chest - b.waist) * high) * (1 - step(1.44, 1.5, y)) + b.neck * step(1.44, 1.5, y),
      low = 1 - step(0.9, 1.02, y);
    const tuck = k.skirt ? 1 - 0.24 * step(1.01, 0.95, y) : 1; // a skirt goes over the shirt
    w = w * (wide + (b.hip * (k.skirt ? 1.04 : 1.07) - wide) * low) * tuck + off;
    const deep = b.deep + (b.neck - b.deep) * step(1.44, 1.5, y);
    const s = -Math.sin(u * TAU),
      c = -Math.cos(u * TAU),
      n = 0.9; // a little squarer than an oval
    const x = Math.sign(s) * Math.abs(s) ** n * w,
      swell = 0.006 * Math.exp(-(((Math.abs(x) - 0.075) / 0.045) ** 2) - ((y - 1.29) / 0.05) ** 2);
    let z = Math.sign(c) * Math.abs(c) ** n * ((c > 0 ? f : r) * deep * tuck + off);
    if (c > 0) z += swell;
    else z += 0.008 * Math.exp(-((x / 0.03) ** 2)) * step(1, 1.1, y) * step(1.42, 1.3, y); // the line of the back
    return new THREE.Vector3(x, y, z);
  };
  const ease = k.top === 'jacket' ? 0.01 : 0;
  add(
    26,
    [0.888, 0.885, 0.93, 0.98, 1.03, 1.09, 1.16, 1.23, 1.29, 1.34, 1.385, 1.42, 1.452, 1.482, 1.505].map((y, i) => [
      y,
      i ? ease : -0.03,
    ]),
    trunk,
    (y, p) => {
      const t = step(0.9, 1.14, y),
        a = Math.abs(p.x) / b.chest,
        arm = y > 1.27 ? 0.38 * step(0.13, 0.19, a) * step(1.27, 1.35, y) : 0;
      return { Hips: 1 - t, Spine: t * (1 - arm), [p.x > 0 ? 'LeftArm' : 'RightArm']: t * arm };
    },
    [[0, 14, (u, y) => [u * 64, y > 1.482 ? ((1.505 - y) / 0.023) * 2.6 : 2.6 + ((1.482 - y) / 0.597) * 37.4]]],
  );
  // ---- neck, with paint of its own
  add(
    14,
    [1.42, 1.455, 1.49, 1.53, 1.575].map(y => [y, 0]),
    (u, [y]) => {
      const [w, f, r] = NECK(y),
        [x, z] = oval(u, [w, w, f, r]);
      return new THREE.Vector3(x * b.neck, y, z * b.neck);
    },
    y => {
      const t = step(1.5, 1.44, y) * 0.5;
      return { Neck: 1 - t, Spine: t };
    },
    [[0, 4, (u, y) => [96 + u * 32, 104 - ((y - 1.42) / 0.155) * 16]]],
  );
  // ---- the seat of the shorts, tucked inside the shirt
  if (!k.skirt)
    add(
      16,
      [
        [0.785, 0.07, 0.045, 0.082],
        [0.81, 0.115, 0.08, 0.097],
        [0.86, 0.13, 0.092, 0.102],
        [0.91, 0.13, 0.094, 0.101],
        [0.97, 0.122, 0.086, 0.09],
      ],
      (u, [y, w, f, r]) => {
        const [x, z] = oval(u, [w, w, f, r]);
        return new THREE.Vector3(x * b.hip, y, z * b.hip * b.deep);
      },
      () => ({ Hips: 1 }),
      [[0, 4, (u, y) => [u * 32, 92 - ((y - 0.79) / 0.18) * 11]]],
    );

  for (const s of [1, -1]) {
    const side = s > 0 ? 'Left' : 'Right';
    // ---- arms: along x from the shoulder; y is the outside, z the front
    const arm = (u, [a, off, close = 1]) => {
      const cap = 1 + (b.arm - 1) * 0.72, // shoulders grow less than arms, or they look stuffed
        g = cap + (b.arm - cap) * step(0.05, 0.13, a) + (b.fore - b.arm) * step(0.22, 0.32, a),
        r = ARM(a).map(v => (v * g + off) * close),
        [y, z] = oval(u, r);
      return new THREE.Vector3(s * (0.205 + a), 1.395 + y * s, z);
    };
    // the rest of the arm turns with the elbow in two halves, so that a deep bend stays round
    const bend = a => {
      if (a < 0.06) {
        const t = 0.45 + 0.55 * step(-0.05, 0.05, a);
        return { Spine: 1 - t, [`${side}Arm`]: t };
      }
      if (a > 0.5) {
        const t = step(0.535, 0.58, a) * 0.8;
        return { [`${side}ForeArm`]: 1 - t, [`${side}Hand`]: t };
      }
      const one = step(0.205, 0.285, a),
        two = step(0.275, 0.355, a);
      return { [`${side}Arm`]: 1 - one, [`${side}Elbow`]: one - two, [`${side}ForeArm`]: two };
    };
    const skinV = (u, a) => [64 + u * 32, a < 0.28 ? 40 + (Math.max(0, a) / 0.28) * 16 : 56 + ((a - 0.28) / 0.29) * 16],
      bareV = (u, a) => (a < 0.28 ? [64 + u * 32, 40 + ((a + 0.046) / 0.326) * 16] : skinV(u, a)), // a vest is cut at the top of the shoulder
      clothV = to => (u, a) => [96 + u * 32, 40 + Math.max(0, Math.min(1, (a + 0.045) / (to + 0.045))) * 16],
      top = [-0.046, -0.038, -0.018, 0.018, 0.055, 0.1];
    if (long) {
      const e = k.top === 'jacket' ? 0.013 : 0.005,
        rows = [...top, 0.15, 0.2, 0.245, 0.28, 0.315, 0.36, 0.42, 0.48, 0.53, 0.548].map((a, i) => [
          a,
          i < 1 ? 0 : i > 13 ? e * 0.5 : e + (k.top === 'jacket' ? 0.008 * step(0.36, 0.5, a) : 0),
        ]);
      rows.push([0.546, -0.006]);
      const at = seam(rows, 0.28);
      add(12, rows, arm, bend, [
        [0, at, clothV(0.28)],
        [at, rows.length - 1, skinV],
      ]);
    } else {
      const bare = k.top === 'sleeveless',
        cover = hasSleeve(k, side),
        list = [...(bare ? top : [0.1]), 0.15, 0.2, 0.24, 0.28, 0.32, 0.365, 0.42, 0.48, 0.53, 0.57].map(a => [a, 0]);
      if (!bare) {
        const rows = [...top, 0.13, 0.158].map((a, i) => [a, i < 1 ? 0 : 0.003 + 0.009 * step(0.02, 0.158, a)]);
        rows.push([0.156, 0.001]);
        add(12, rows, arm, bend, [[0, rows.length - 1, clothV(0.158)]]);
      }
      if (cover) {
        // an arm sleeve: the same arm, a hair further out, from the biceps to the wrist
        const i = seam(list, 0.15),
          rows = list.map(([a], j) => [a, j > i ? 0.0025 : 0]);
        rows.splice(i, 1, [SLEEVE_TOP - 0.002, 0], [SLEEVE_TOP, 0.0035]);
        const [x, y, w, h] = SLEEVE;
        add(12, rows, arm, bend, [
          [0, i, bare ? bareV : skinV],
          [i, rows.length - 1, (u, a) => [x + 0.25 + u * (w - 0.5), y + 0.5 + step2(SLEEVE_TOP, 0.57, a) * (h - 1)]],
        ]);
      } else add(12, list, arm, bend, [[0, list.length - 1, bare ? bareV : skinV]]);
    }

    // ---- legs: down from the hip; the inside of one is the outside of the other
    const leg = (u, [d, off]) => {
      const [o, i, f, r] = LEG(d).map(v => v * b.leg + off),
        [x, z] = oval(u, s > 0 ? [o, i, f, r] : [i, o, f, r]);
      return new THREE.Vector3(s * 0.095 + x, 0.895 - d, z - 0.004);
    };
    // Shorts are cloth: at the back they hang straight down from the seat, whatever is under them.
    const drape = (u, [d, off]) => {
      const [o, i, f, r] = LEG(d).map(v => v * b.leg + off),
        back = Math.max(Math.min(r, 0.084 * b.leg + off * 0.6), LEG(hem)[3] * b.leg + off * step(0.1, hem, d)),
        [x, z] = oval(u, s > 0 ? [o, i, f, back] : [i, o, f, back]);
      return new THREE.Vector3(s * 0.095 + x, 0.895 - d, z - 0.004);
    };
    const follow = d => {
      if (d < 0.1) {
        const t = 0.6 * step(0.09, -0.04, d);
        return { [`${side}UpLeg`]: 1 - t, Hips: t };
      }
      if (d > 0.69) {
        const t = 0.35 + 0.65 * step(0.835, 0.775, d);
        return { [`${side}Foot`]: 1 - t, [`${side}Leg`]: t };
      }
      const one = step(0.335, 0.425, d),
        two = step(0.41, 0.5, d);
      return { [`${side}UpLeg`]: 1 - one, [`${side}Knee`]: one - two, [`${side}Leg`]: two };
    };
    const thighV = (u, d) => [u * 32, 64 + Math.max(0, Math.min(1, d / 0.433)) * 16],
      shinV = (u, d) => [32 + u * 32, Math.min(96, 64 + (d - 0.395) * 69.57)],
      hem = HEM[k.bottom],
      cloth =
        k.bottom === 'pants'
          ? d => 0.01 + 0.012 * step(0.4, 0.68, d) - 0.012 * step(0.75, 0.83, d)
          : legs
            ? d => (k.bottom === 'layered' && d > 0.62 ? 0 : 0.002)
            : () => 0,
      under = d => (k.skirt ? -0.022 * step(0.26, 0.12, d) : 0); // slimmer where the skirt covers it
    const from = k.skirt || legs ? -0.05 : hem - 0.045,
      sock = k.bottom === 'pants' ? 99 : 0.395 + ((SOCKS[k.socks] ?? 81) - 64) / 69.57,
      marks = [-0.05, 0.01, 0.07, 0.13, 0.2, 0.27, 0.335, 0.38, 0.42, 0.46, 0.5, 0.545, 0.6, 0.66, 0.73, 0.79, 0.85],
      rows = [from, ...marks.filter(d => d > from + 0.012 && Math.abs(d - sock) > 0.014)].map(d => [
        d,
        cloth(d) + under(d) + (d > sock ? 0.0035 : 0),
      ]);
    if (sock < 0.84) {
      const i = rows.findIndex(r => r[0] > sock);
      rows.splice(i < 0 ? rows.length : i, 0, [sock - 0.001, cloth(sock)], [sock, 0.0045]);
    }
    const knee = seam(rows, 0.42);
    add(14, rows, leg, follow, [
      [0, knee, thighV],
      [knee, rows.length - 1, shinV],
    ]);
    if (hem && !k.skirt) {
      const loose = { short: 0.007, shorts: 0.013, baggy: 0.02 }[k.bottom],
        n = k.bottom === 'short' ? 4 : 6,
        cut = Array.from({ length: n + 1 }, (_, i) => -0.045 + (hem + 0.045) * (i / n)).map(d => [
          d,
          0.003 + loose * step(0, hem, d),
        ]);
      cut.push([hem - 0.003, 0.001]);
      add(14, cut, drape, follow, [
        [0, cut.length - 1, (u, d) => [u * 32, 40 + Math.max(0, Math.min(1, (d + 0.05) / (hem + 0.05))) * 24]],
      ]);
    }
  }
  return out;
}
const step2 = (a, b, v) => Math.max(0, Math.min(1, (v - a) / (b - a)));

// One part turned into points: [position, normal, u, v, weights], and triangles between them.
export function weave({ cols, rows, at, weigh, bands }, point, triangle) {
  const w = cols + 1,
    p = rows.flatMap(r => Array.from({ length: w }, (_, i) => at(i === cols ? 0 : i / cols, r))),
    A = new THREE.Vector3(),
    C = new THREE.Vector3(),
    middle = new THREE.Vector3();
  const n = p.map((_, q) => {
    const j = (q / w) | 0,
      i = q % w;
    A.copy(p[j * w + ((i + 1) % cols)]).sub(p[j * w + ((i + cols - 1) % cols)]);
    C.copy(p[Math.min(rows.length - 1, j + 1) * w + i]).sub(p[Math.max(0, j - 1) * w + i]);
    return new THREE.Vector3().crossVectors(A, C).normalize();
  });
  // whichever way it was wound, the light falls on the outside
  let out = 0;
  const mid = (rows.length >> 1) * w;
  middle.set(0, 0, 0);
  for (let i = 0; i < cols; i++) middle.addScaledVector(p[mid + i], 1 / cols);
  for (let i = 0; i < cols; i++)
    out += A.copy(p[mid + i])
      .sub(middle)
      .dot(n[mid + i]);
  if (out < 0) for (const v of n) v.negate();
  for (const [a, b, paint] of bands) {
    const id = [];
    for (let j = a; j <= b; j++)
      for (let i = 0; i < w; i++) {
        const q = j * w + i;
        id.push(point(p[q], n[q], ...paint(i / cols, rows[j][0]), weigh(rows[j][0], p[q])));
      }
    for (let j = 0; j < b - a; j++)
      for (let i = 0; i < cols; i++) {
        const q = j * w + i,
          [x, y] = out < 0 ? [q + 1, q + w] : [q + w, q + 1];
        // Wound so that the front is outside: the ink is drawn on the backs.
        triangle(id[q], id[y], id[x]);
        triangle(id[y], id[q + w + 1], id[x]);
      }
  }
}
