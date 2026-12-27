// Clothes as shapes: skirts, collars, wristbands and what goes in the hair. Everything is a small grid of points in the pose the body is modelled in;
// player.js and head.js hang them on the bones. Colours come from SWATCH, a corner of the paint sheet with one flat square for each.
import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  TAU = Math.PI * 2;
export const SWATCH = { second: 0, cuff: 1, band: 2, gold: 3, white: 4, shirt: 5, shorts: 6, dark: 7 };
export const swatch = name => [96 + (SWATCH[name] % 4) * 8, 72 + (SWATCH[name] >> 2) * 8];
const flat = name => {
  const [x, y] = swatch(name);
  return (u, v) => [x + 1.5 + u * 5, y + 1.5 + v * 5];
};
// Points in rows, turned into triangles: each is [position, normal, u, v].
export function sheet(cols, rows, at, uv) {
  const p = [],
    n = [],
    e = 1e-3;
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= cols; i++) {
      const u = i / cols,
        v = j / rows;
      p.push(at(u, v));
      const a = at(u + e, v).sub(at(u - e, v)),
        b = at(u, Math.min(1, v + e)).sub(at(u, Math.max(0, v - e)));
      n.push(b.cross(a).normalize());
    }
  const out = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const a = j * (cols + 1) + i,
        b = a + cols + 1;
      for (const q of [a, b, a + 1, a + 1, b, b + 1])
        out.push([
          p[q],
          n[q].lengthSq() ? n[q] : V(0, 1, 0),
          ...uv((q % (cols + 1)) / cols, Math.floor(q / (cols + 1)) / rows),
        ]);
    }
  return out;
}
export const ball = (O, rx, ry, rz, colour, turn = null, fine = 8) =>
  sheet(
    fine,
    5,
    (u, v) => {
      const p = V(
        Math.cos(u * TAU) * Math.sin(v * Math.PI) * rx,
        Math.cos(v * Math.PI) * ry,
        -Math.sin(u * TAU) * Math.sin(v * Math.PI) * rz,
      );
      return (turn ? p.applyQuaternion(turn) : p).add(O);
    },
    flat(colour),
  );

// ---- skirts: [height of the hem, how wide it flares, pleats, how deep they are]
const SKIRTS = {
  skirt: [0.7, 1, 24, 0.045],
  mini: [0.755, 0.94, 24, 0.045],
  tiered: [0.735, 0.98, 14, 0.09],
  layered: [0.75, 0.92, 24, 0.04],
};
export function skirt(k) {
  const style = SKIRTS[k.bottom] ? k.bottom : 'skirt',
    [hem, flare, pleats, deep] = SKIRTS[style],
    tier = (top, low, wide0, wide1, depth, v0, v1, open) =>
      sheet(
        pleats * 4,
        5,
        (u, v) => {
          const a = u * TAU,
            t = v,
            // flat folds that open towards the hem
            fold = 1 + depth * t * (open ? Math.sin(a * pleats) : Math.abs(((u * pleats) % 1) - 0.5) * 2 - 0.5),
            w = (wide0 + (wide1 - wide0) * t ** 0.8) * fold;
          return V(Math.sin(a) * w, top + (low - top) * t, Math.cos(a) * w * (0.7 + 0.16 * t));
        },
        (u, v) => [u * 47.6 + 0.2, v0 + (v1 - v0) * v],
      );
  if (style !== 'tiered') return tier(0.972, hem, 0.158, 0.262 * flare, deep, 96.2, 119.8, false);
  return [
    ...tier(0.925, hem, 0.176, 0.262 * flare, deep, 104, 119.8, true),
    ...tier(0.972, 0.832, 0.158, 0.222, deep * 0.8, 96.2, 119.8, true),
  ];
}

// ---- round the neck
export function collar(k) {
  if (k.top === 'polo')
    return [
      ...sheet(
        22,
        3,
        (u, v) => {
          // open at the throat, folded down and out
          const a = (0.045 + u * 0.91) * TAU,
            point = Math.max(0, Math.cos(a)) ** 6;
          return V(
            Math.sin(a) * (0.058 + 0.085 * v),
            1.503 - 0.046 * v ** 1.3 - 0.02 * point * v,
            Math.cos(a) * (0.058 + 0.052 * v) + 0.02 * point * v,
          );
        },
        flat('second'),
      ),
    ];
  if (k.top === 'jacket')
    return sheet(
      22,
      3,
      (u, v) => {
        const a = (0.03 + u * 0.94) * TAU,
          r = 0.06 + 0.014 * v;
        return V(Math.sin(a) * r * 1.05, 1.525 - 0.055 * v, Math.cos(a) * r + 0.004);
      },
      flat('second'),
    );
  return [];
}

// ---- wrists: [which arm, triangles]
// round: how thick the forearm is, that far from the shoulder
export function wrists(k, round = () => 0.033) {
  const arm = k.hand === 'left' ? 1 : -1; // the racket arm
  const ring = (s, x, half, off, colour, r = round(x - 0.205) + off) => [
    s > 0 ? 'LeftForeArm' : 'RightForeArm',
    sheet(
      14,
      4,
      (u, v) => {
        const a = u * TAU * s,
          bulge = Math.sin(v * Math.PI);
        return V(
          s * (x + (v - 0.5) * 2 * half),
          1.395 + Math.cos(a) * (r + 0.007 * bulge),
          Math.sin(a) * (r + 0.007 * bulge),
        );
      },
      flat(colour),
    ),
  ];
  if (k.wrist === 'one') return [ring(arm, 0.695, 0.026, 0.0045, 'cuff')];
  if (k.wrist === 'both') return [ring(-1, 0.695, 0.026, 0.0045, 'cuff'), ring(1, 0.695, 0.026, 0.0045, 'cuff')];
  if (k.wrist === 'bangles')
    return [
      ring(-arm, 0.7, 0.004, 0.008, 'gold'),
      ring(-arm, 0.718, 0.004, 0.009, 'cuff'),
      ring(-arm, 0.736, 0.004, 0.009, 'gold'),
    ];
  return [];
}

// ---- in the hair and at the ears. on(round, up, out): a point on the hair; high: how far the style stands off the head
export function trinkets(k, on, high = 0) {
  const out = [],
    add = t => out.push(...t),
    facing = (p, from = V(0, 1.695, 0.006)) =>
      new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), p.clone().sub(from).normalize());
  if (k.headwear === 'bow') {
    const back = ['ponytail', 'bun'].includes(k.hairStyle),
      p = back
        ? on(Math.PI * 0.94, 1.02, 1.2)
        : on(-0.72, 0.98, (['tails', 'twin', 'side'].includes(k.hairStyle) ? 1.07 : 1.11) + high),
      q = facing(p);
    for (const s of [-1, 1]) {
      const spin = q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), s * 0.28));
      // a loop: narrow at the knot, full at the end
      add(
        sheet(
          10,
          5,
          (u, v) => {
            const a = u * TAU,
              r = 0.01 + 0.036 * Math.sin(Math.min(1, v * 1.12) * 2.1);
            return V(s * (0.004 + v * 0.078), Math.cos(a) * r, Math.sin(a) * r * 0.42 + 0.012)
              .applyQuaternion(spin)
              .add(p);
          },
          flat('band'),
        ),
      );
      add(
        sheet(
          2,
          4,
          (u, v) =>
            V(s * (0.008 + v * 0.045) + (u - 0.5) * 0.034, -0.012 - v * 0.1, 0.014 + 0.012 * Math.sin(v * 5))
              .applyQuaternion(q)
              .add(p),
          flat('band'),
        ),
      );
    }
    add(ball(V(0, 0, 0.016).applyQuaternion(q).add(p), 0.017, 0.019, 0.015, 'band', q));
  }
  if (k.headwear === 'flower') {
    const p = on(-1, 0.5, 1.1 + high),
      q = facing(p);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU,
        spin = q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), a));
      add(ball(V(0, 0.029, 0.01).applyQuaternion(spin).add(p), 0.02, 0.025, 0.008, 'band', spin));
    }
    add(ball(V(0, 0, 0.016).applyQuaternion(q).add(p), 0.013, 0.013, 0.01, 'gold', q));
  }
  if (k.headwear === 'clips')
    for (const [round, up, colour] of [
      [-0.86, 0.5, 'band'],
      [-0.92, 0.36, 'white'],
    ]) {
      const p = on(round, up, 1.115 + high),
        q = facing(p).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), -0.5));
      add(ball(p, 0.036, 0.0095, 0.009, colour, q));
    }
  if (k.headwear === 'visor')
    add(
      sheet(
        16,
        4,
        (u, v) => {
          const a = (u - 0.5) * 2.3,
            p = on(a, 0.36, 1.14);
          p.y += -0.012 * v + 0.012 * Math.cos(a) - 0.01;
          p.z += v * 0.105 * Math.cos(a) ** 0.7;
          return p;
        },
        flat('band'),
      ),
    );
  for (const s of k.ears && k.ears !== 'none' ? [-1, 1] : []) {
    const lobe = V(s * 0.129, 1.636, -0.004);
    if (k.ears === 'studs') add(ball(lobe, 0.0075, 0.0075, 0.0075, 'gold'));
    if (k.ears === 'drops') {
      add(ball(lobe, 0.005, 0.005, 0.005, 'gold'));
      add(ball(lobe.clone().add(V(s * 0.002, -0.024, 0)), 0.007, 0.015, 0.007, 'gold'));
    }
    if (k.ears === 'hoops')
      add(
        sheet(
          14,
          5,
          (u, v) => {
            const a = u * TAU,
              b = v * TAU,
              r = 0.019 + 0.0034 * Math.cos(b);
            return V(s * 0.0034 * Math.sin(b), Math.cos(a) * r - 0.019, Math.sin(a) * r).add(lobe);
          },
          flat('gold'),
        ),
      );
  }
  return out;
}
