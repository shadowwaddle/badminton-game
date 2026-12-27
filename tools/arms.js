// Plays matches without a picture and looks for arms no person has: joints turned too far, elbows that swing round, hands through the body.
// node tools/arms.js [seconds] [style]
import * as THREE from 'three';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { makePose } from '../src/character.js';
import { strain, wrist, WRIST } from '../src/arm.js';
import { seeded } from './simulate.js';
import { PLAYS } from '../src/strokes.js';

const { Vector3: V3 } = THREE;
// the arm in the shoulder's own directions. i: 0 the left arm, 1 the right one
export function armOf(pose, i) {
  const S = pose.shoulders[i],
    E = pose.elbows[i],
    H = pose.hands[i],
    mid = pose.shoulders[0].clone().add(pose.shoulders[1]).multiplyScalar(0.5),
    out = S.clone().sub(mid).normalize(),
    up = mid.clone().sub(pose.hip).normalize();
  up.addScaledVector(out, -up.dot(out)).normalize();
  const front = pose.fwd.clone();
  front.addScaledVector(out, -front.dot(out)).addScaledVector(up, -front.dot(up)).normalize();
  const see = v => [v.dot(out), v.dot(up), v.dot(front)],
    u = see(E.clone().sub(S).normalize()),
    f = see(H.clone().sub(E).normalize()),
    hand = see(H.clone().sub(S));
  return { u, f, hand, r: see(pose.racket.clone().normalize()), elbow: E.clone().sub(mid), see };
}
export function survey({ play = 'allrounder', seconds = 120, seed = 3, hand = 1, level = 'County' } = {}) {
  const g = new Game({ level: LEVELS[level], cpu: [true, true], rng: seeded(seed), target: 21 }),
    memo = [{}, {}],
    was = [{}, {}],
    seen = [];
  for (const p of g.players) p.hand = hand;
  for (let i = 0; i < 120 * seconds; i++) {
    g.step(1 / 120);
    g.events.length = 0;
    if (i % 2) continue;
    g.players.forEach((p, k) => {
      const q = Object.create(p);
      q.play = play;
      const pose = makePose(q, g, memo[k], 1 / 60),
        t = p.swing ? g.now - p.swing.at : 9,
        when = t < -0.06 ? 'back' : t < 0.05 ? 'hit' : t < 0.62 ? 'finish' : g.phase === 'rally' ? 'between' : g.phase;
      for (const side of [0, 1]) {
        const a = armOf(pose, side),
          racket = side === (pose.lefty ? 0 : 1),
          last = was[k][side],
          [x, y, z] = a.hand;
        const row = {
          t: g.now, k, racket, when, stroke: memo[k].stroke, dive: !!p.diving && g.now < p.lungeUntil, frame: i / 2,
          strain: strain(a.u, a.f),
          wrist: racket ? wrist(a.f, a.r) : 0,
          through: x < -0.03 && x > -0.36 && y < 0.05 && y > -0.5 && Math.abs(z) < 0.1,
          swing: last ? new V3(...a.u).angleTo(new V3(...last.u)) : 0,
          roll: racket && last ? new V3(...a.r).angleTo(new V3(...last.r)) : 0,
          a,
        }; // prettier-ignore
        was[k][side] = a;
        seen.push(row);
      }
    });
  }
  return seen;
}
if (globalThis.process?.argv[1]?.endsWith('arms.js')) {
  const seconds = +(process.argv[2] ?? 120),
    rows = (process.argv[3] ? [process.argv[3]] : PLAYS).flatMap((play, i) => survey({ play, seconds, seed: 3 + i }));
  const pc = (list, f) => ((100 * list.filter(f).length) / Math.max(1, list.length)).toFixed(2).padStart(6);
  for (const racket of [true, false]) {
    console.log(
      racket ? 'RACKET ARM' : 'FREE ARM',
      '  % of frames: strained, badly, wrist, through the body, elbow whips round',
    );
    const mine = rows.filter(r => r.racket === racket),
      key = r =>
        racket && r.when !== 'between' && r.when !== 'serve' && r.when !== 'point' && r.when !== 'over'
          ? `${r.when} ${r.stroke}`
          : r.when;
    for (const k of [...new Set(mine.map(key))].sort()) {
      const l = mine.filter(r => key(r) === k);
      if (l.length > 40)
        console.log(k.padEnd(24), String(l.length).padStart(6), pc(l, r => r.strain > 0.15), pc(l, r => r.strain > 0.5), pc(l, r => r.wrist > WRIST), pc(l, r => r.through), pc(l, r => r.swing > 0.5)); // prettier-ignore
    }
    console.log('all'.padEnd(24), String(mine.length).padStart(6), pc(mine, r => r.strain > 0.15), pc(mine, r => r.strain > 0.5), pc(mine, r => r.wrist > WRIST), pc(mine, r => r.through), pc(mine, r => r.swing > 0.5)); // prettier-ignore
  }
}
