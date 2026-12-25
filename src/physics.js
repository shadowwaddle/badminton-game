// Shuttle flight and shot solving. Metres, seconds. Net at z = 0, x across, y up.
export const COURT = {
  halfW: 2.59,
  doublesHalfW: 3.05,
  halfL: 6.7,
  shortLine: 1.98,
  doublesLong: 5.94,
  netH: 1.524,
  postH: 1.55,
};
export const G = 9.81;
export const VT = 6.8; // terminal speed of a feather shuttle; drag grows with speed squared

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export function gauss(rng = Math.random) {
  return Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng());
}

const K = G / (VT * VT);
export function stepShuttle(p, v, dt) {
  const s = Math.hypot(v.x, v.y, v.z);
  const mx = v.x - (K * s * v.x * dt) / 2,
    my = v.y - ((G + K * s * v.y) * dt) / 2,
    mz = v.z - (K * s * v.z * dt) / 2;
  const m = Math.hypot(mx, my, mz);
  v.x -= K * m * mx * dt;
  v.y -= (G + K * m * my) * dt;
  v.z -= K * m * mz * dt;
  p.x += mx * dt;
  p.y += my * dt;
  p.z += mz * dt;
}

// Flight in its own vertical plane: distance to landing and height over the net.
export function fly(h, speed, elev, netDist) {
  let x = 0,
    y = h,
    vx = speed * Math.cos(elev),
    vy = speed * Math.sin(elev),
    t = 0,
    netY = null,
    apex = h;
  const dt = 1 / 240;
  while (y > 0 && t < 6) {
    const s = Math.hypot(vx, vy),
      mx = vx - (K * s * vx * dt) / 2,
      my = vy - ((G + K * s * vy) * dt) / 2,
      m = Math.hypot(mx, my);
    vx -= K * m * mx * dt;
    vy -= (G + K * m * my) * dt;
    const nx = x + mx * dt,
      ny = y + my * dt;
    if (netY === null && nx >= netDist) netY = lerp(y, ny, (netDist - x) / Math.max(1e-9, nx - x));
    x = nx;
    y = ny;
    t += dt;
    if (y > apex) apex = y;
  }
  return { dist: x, netY: netY ?? -1, t, apex };
}

const MAX_SPEED = 95;
export function solveSpeed(h, elev, dist) {
  let a = 0.5,
    b = MAX_SPEED;
  if (fly(h, b, elev, 1e9).dist < dist) return null;
  for (let i = 0; i < 18; i++) {
    const m = (a + b) / 2;
    if (fly(h, m, elev, 1e9).dist < dist) a = m;
    else b = m;
  }
  return (a + b) / 2;
}
export function solveElev(h, speed, dist) {
  let a = -1.3,
    b = 0.4;
  for (let i = 0; i < 18; i++) {
    const m = (a + b) / 2;
    if (fly(h, speed, m, 1e9).dist < dist) a = m;
    else b = m;
  }
  return (a + b) / 2;
}

// style: { kind: 'smash', speed } | { kind: 'flat' } | { kind: 'loft', elev };  margin = height over the tape
export function solveShot(p, target, style, margin) {
  const dist = Math.hypot(target.x - p.x, target.z - p.z);
  const netDist = (dist * Math.abs(p.z)) / (Math.abs(p.z) + Math.abs(target.z));
  const need = COURT.netH + margin;
  if (style.kind === 'smash') {
    for (let speed = style.speed; speed > 12; speed *= 0.92) {
      // Keep the pace and let it land deeper before taking anything off it.
      const longest = netDist * (1 + (style.deepest ?? Math.abs(target.z)) / Math.abs(p.z));
      for (let elev = solveElev(p.y, speed, dist); elev < 0.3; elev += 0.008) {
        const f = fly(p.y, speed, elev, netDist);
        if (f.dist > Math.max(longest, dist + 0.05)) break;
        if (f.netY >= need) return { speed, elev };
      }
    }
  }
  const start = style.kind === 'loft' ? style.elev : -0.5;
  for (let elev = start; elev < 1.5; elev += 0.03) {
    const speed = solveSpeed(p.y, elev, dist);
    if (speed !== null && fly(p.y, speed, elev, netDist).netY >= need) return { speed, elev };
  }
  for (let elev = start - 0.03; style.kind === 'loft' && elev > 0.1; elev -= 0.03) {
    // that high will not go that far: as high as it can
    const speed = solveSpeed(p.y, elev, dist);
    if (speed !== null && fly(p.y, speed, elev, netDist).netY >= need) return { speed, elev };
  }
  return { speed: 9, elev: 1.4 };
}

export function velocity(p, target, speed, elev, yawErr = 0) {
  const yaw = Math.atan2(target.x - p.x, target.z - p.z) + yawErr,
    c = Math.cos(elev) * speed;
  return { x: Math.sin(yaw) * c, y: Math.sin(elev) * speed, z: Math.cos(yaw) * c };
}

// Whole future path, including the net. Each sample: { t, x, y, z }.
export function trajectory(p0, v0, t0) {
  const p = { ...p0 },
    v = { ...v0 },
    dt = 1 / 240,
    pts = [{ t: t0, ...p }];
  let net = null;
  for (let i = 1; i < 1700 && p.y > 0.02; i++) {
    const z = p.z;
    stepShuttle(p, v, dt);
    if (!net && z * p.z <= 0 && z !== 0 && Math.abs(p.x) < COURT.doublesHalfW) {
      const over = p.y - COURT.netH;
      if (over < -0.035) {
        // into the net: drops back down on the hitter's side
        net = 'net';
        p.z = Math.sign(z) * 0.06;
        v.z *= -0.03;
        v.x *= 0.05;
        v.y = Math.min(0, v.y * 0.1);
      } else if (over < 0.02) {
        // clips the tape and tumbles over
        net = 'tape';
        v.z *= 0.3;
        v.x *= 0.4;
        v.y = 0.9;
      }
    }
    if (i % 2 === 0) pts.push({ t: t0 + i * dt, ...p });
  }
  pts.push({ t: pts.at(-1).t + dt, x: p.x, y: 0.02, z: p.z });
  return { pts, net, land: pts.at(-1), end: pts.at(-1).t, v0 };
}
export function sample(traj, t) {
  const { pts } = traj,
    f = (t - pts[0].t) * 120;
  if (f <= 0) return pts[0];
  const i = Math.floor(f);
  if (i >= pts.length - 1) return pts.at(-1);
  const a = pts[i],
    b = pts[i + 1],
    u = f - i;
  return { t, x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u) };
}
