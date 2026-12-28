// One rally at nine all, written shot by shot. The birdie flies by the game's own physics, and each hit happens where its path really is.
import { solveShot, velocity, trajectory, sample } from '../../src/physics.js';
import { Player } from './moves.js';

const lob = elev => ({ kind: 'loft', elev });
// who, how, where to, and how the other one takes it: at what height, and in what way
const SHOTS = [
  { who: 0, does: 'serve', to: { x: 1.5, z: -6.1 }, style: lob(1.05), over: 1.6, take: 2.42, how: 'over' },
  { who: 1, does: 'clear', to: { x: 1.3, z: 6.2 }, style: lob(0.72), over: 1.6, take: 2.02, how: 'over', calm: 1 },
  { who: 0, does: 'drop', to: { x: -1.75, z: -1.75 }, style: lob(0.12), over: 0.14, take: 0.55, how: 'low' },
  { who: 1, does: 'lift', to: { x: -1.5, z: 6.0 }, style: lob(1.02), over: 1.8, take: 2.02, how: 'over', calm: 1 },
  {
    who: 0,
    does: 'clear',
    to: { x: 0.8, z: -5.7 },
    style: lob(0.86),
    over: 1.9,
    take: 2.86,
    how: 'over',
    jump: 0.42,
    power: 1,
  },
  {
    who: 1,
    does: 'smash',
    to: { x: 1.95, z: 4.7 },
    style: { kind: 'smash', speed: 72 },
    over: 0.12,
    take: 0.62,
    how: 'low',
    aside: 1,
    soft: true,
  },
  { who: 0, does: 'block', to: { x: 0.9, z: -1.5 }, style: lob(0.55), over: 0.2, take: 0.62, how: 'low' },
  {
    who: 1,
    does: 'lift',
    to: { x: 0.1, z: 4.9 },
    style: lob(1.12),
    over: 1.7,
    take: 2.42,
    how: 'over',
    jump: 0.4,
    power: 1,
  },
  { who: 0, does: 'smash', to: { x: -2.15, z: -4.5 }, style: { kind: 'smash', speed: 80 }, over: 0.1 },
];

export function rally(you, nico) {
  const P = [new Player(you, Math.PI), new Player(nico, 0)],
    home = [
      { x: 0, z: 3.5 },
      { x: 0, z: -3.4 },
    ],
    hits = [],
    first = 1.7;
  let from = { x: -0.16, y: 0.84, z: 2.2 },
    t = first;
  for (const s of SHOTS) {
    const a = solveShot(from, s.to, s.style, s.over),
      path = trajectory(from, velocity(from, s.to, a.speed, a.elev), t);
    const hit = { ...s, t, at: from, path, speed: a.speed };
    hits.push(hit);
    if (s.take) {
      const pts = path.pts,
        top = pts.reduce((m, p, i) => (p.y > pts[m].y ? i : m), 0);
      let i = top;
      while (i < pts.length - 1 && (pts[i].y > s.take || Math.sign(pts[i].z) === Math.sign(from.z))) i++;
      from = { x: pts[i].x, y: pts[i].y, z: pts[i].z };
      t = pts[i].t;
      hit.until = t;
    } else hit.until = path.end;
  }
  // both begin still
  const [a, b] = P;
  a.stand(0, -0.42, 2.7, -0.35);
  a.stand(first - 0.5, -0.42, 2.7, -0.35);
  b.stand(0, 0.5, -3.7, 0.1);
  b.stand(first + 0.1, 0.5, -3.7, 0.1);
  for (const p of P) (p.arms(0), p.arms(first - 0.75));
  // the serve: birdie held out in front, racket swinging up under it
  const s0 = hits[0];
  a.left.key(0, [0.2, 0.3, 0.52]);
  a.left.key(first - 0.75, [0.06, 0.24, 0.56]);
  a.left.key(first - 0.16, [-0.02, 0.16, 0.6]);
  a.arms(first - 0.36, { hand: [-0.38, 0.05, -0.05], dir: [-0.35, -0.6, -0.7], left: [0.02, 0.2, 0.58] });
  a.spot.key(first, [-0.42, 2.7, Math.PI - 0.25]);
  a.body.key(first, [0.12, 0.26, 0.05, 0, 0.1]);
  a.stance.key(first, [-0.16, 0.24, 0.14, -0.2]);
  a.meet(first, s0.at, [-0.25, -0.72, 0.62], [-0.7, -0.8, -0.4], [0.2, 0.26, 0.4]);
  a.arms(first + 0.2, { hand: [0.1, 0.62, 0.46], dir: [0.4, 0.85, 0.1], left: [0.28, 0.2, 0.2] });
  a.arms(first + 0.7);
  hits.forEach((h, i) => {
    const me = P[h.who],
      you_ = P[1 - h.who],
      next = hits[i + 1];
    if (next) {
      const o = { jump: h.jump, power: h.power, aside: h.aside, soft: h.soft };
      // whoever receives waits in the middle, hops as it is struck, and goes
      const H = home[next.who],
        since = i ? h.t - hits[i - 1].t : 9;
      if (i && since < 0.9) {
        // no time to get back: only a step on the way
        const [x, z] = you_.spot.at(hits[i - 1].t + 0.3),
          k = 0.3;
        you_.spot.clear(hits[i - 1].t + 0.31, h.t + 0.6);
        you_.spot.key(h.t, [x + (next.at.x - x) * k, z + (H.z - z) * k, you_.base]);
      } else if (i) {
        const hurry = h.does === 'smash' ? 0.5 : 0.16;
        you_.stand(
          h.t - (since > 1.1 ? 0.1 : 0.02),
          H.x + next.at.x * hurry,
          H.z + (next.how === 'low' ? -0.1 : 0.1) * Math.sign(H.z),
          0,
        );
        you_.body.key(h.t + 0.09, [0.21, 0.4, 0, 0, 0.18]);
      } else you_.body.key(h.t + 0.09, [0.2, 0.4, 0, 0, 0.18]);
      you_[h.how](next.t, next.at, o);
    }
    if (!next) {
      // the last one: Nico throws everything at it and it is not enough
      const end = sample(h.path, h.path.end - 0.09);
      you_.stand(h.t - 0.04, 0.35, -3.2, 0);
      you_.low(
        h.path.end - 0.02,
        { x: end.x + 0.55, y: 0.35, z: end.z + 0.5 },
        { aside: 0.2, turned: 0.75 * Math.sign(end.x) },
      );
      const e = h.path.end;
      const r = you_.spot.at(e + 0.18);
      you_.spot.key(e + 1.5, [r[0], r[1], r[2] * 0.6]);
      you_.body.key(e + 0.5, [0.36, 0.55, 0, 0, 0.3]);
      you_.body.key(e + 1.7, [0.05, 0.25, 0, 0, 0.06]);
      you_.stance.key(e + 0.7, [-0.16, 0.62, 0.2, -0.62]);
      you_.stance.key(e + 1.6, [-0.14, 0.06, 0.15, -0.06]);
      you_.arms(e + 1.7, { hand: [-0.26, -0.12, 0.12], dir: [-0.1, -0.7, 0.7], left: [0.27, -0.14, 0.06] });
      me.stand(e + 0.75, 0.1, 3.6, 0, [0.05, 0.12, 0, 0, 0.04]);
      me.stance.key(e + 0.75, [-0.14, 0.06, 0.15, -0.05]);
      me.arms(e + 0.9, { hand: [-0.27, -0.08, 0.14], dir: [-0.1, -0.55, 0.8], left: [0.26, -0.12, 0.08] });
    }
  });
  const end = hits.at(-1).path.end;
  const birdie = time => {
    if (time < first) {
      // in the left hand
      const p = you.p[you.i['palm.L']];
      const u = Math.max(0, (time - (first - 0.16)) / 0.16),
        q = { x: p.x, y: p.y - 0.02, z: p.z - 0.05 };
      return {
        x: q.x + (s0.at.x - q.x) * u,
        y: q.y + (s0.at.y - q.y) * u,
        z: q.z + (s0.at.z - q.z) * u,
        vx: 0,
        vy: -1,
        vz: 0,
        held: true,
      };
    }
    let h = hits[0];
    for (const x of hits) if (x.t <= time) h = x;
    const p = sample(h.path, time),
      q = sample(h.path, Math.min(h.path.end, time + 0.01));
    return { ...p, vx: q.x - p.x, vy: q.y - p.y, vz: q.z - p.z, down: time >= h.path.end };
  };
  return { P, hits, birdie, end, long: end + 4.2, first };
}
