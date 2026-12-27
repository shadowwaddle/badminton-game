// Can a body stand like that? Plays matches without graphics and checks the legs of every frame a screen would show.
// Usage: node tools/legs.js [level] [seconds]
import { pathToFileURL } from 'node:url';
import * as THREE from 'three';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { makePose } from '../src/character.js';
import { seeded } from './simulate.js';

const DEG = 180 / Math.PI,
  flat = v => new THREE.Vector3(v.x, 0, v.z),
  turnOf = v => Math.atan2(v.x, -v.z), // to the right of straight ahead, for someone who faces away from us
  gap = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) * DEG;

// How near two bones come to each other.
function apart(a, b, c, d) {
  let best = 9;
  const p = new THREE.Vector3(),
    q = new THREE.Vector3();
  for (let i = 0; i <= 8; i++)
    for (let j = 0; j <= 8; j++)
      best = Math.min(best, p.lerpVectors(a, b, i / 8).distanceTo(q.lerpVectors(c, d, j / 8)));
  return best;
}

// What a leg does that a leg cannot do: a list of names, empty when all is well. `was` is the frame before.
export function wrong(q, was) {
  const out = [],
    fwd = flat(q.hipFwd).normalize(),
    right = new THREE.Vector3(-fwd.z, 0, fwd.x),
    { hips, knees, feet } = q;
  if (gap(turnOf(q.fwd), turnOf(q.hipFwd)) > 70) out.push('waist');
  const near = Math.min(
    apart(knees[0], feet[0], knees[1], feet[1]),
    apart(hips[0], knees[0], knees[1], feet[1]),
    apart(knees[0], feet[0], hips[1], knees[1]),
  );
  if (near < 0.05) out.push('through');
  for (const i of [0, 1]) {
    const side = i ? 1 : -1,
      out_ = right.clone().multiplyScalar(side),
      toe = flat(q.toes[i]).normalize(),
      turnedOut = Math.atan2(toe.dot(out_), toe.dot(fwd)) * DEG;
    if (turnedOut > 85 || turnedOut < -40) out.push('toes');
    // the knee bends the way the foot points
    const line = feet[i].clone().sub(hips[i]),
      knee = knees[i].clone().sub(hips[i]);
    knee.addScaledVector(line, -knee.dot(line) / line.lengthSq()).setY(0);
    if (
      knee.length() > 0.09 &&
      line.y < -0.5 * line.length() && // not when laid out along the floor
      gap(turnOf(knee), turnOf(toe)) > 60
    )
      out.push('knee');
    // a leg across the body, and not in front of it or behind it either
    if (line.dot(out_) < -0.3 && Math.abs(line.dot(fwd)) < 0.15) out.push('across');
    if (was && gap(turnOf(q.toes[i]), turnOf(was.toes[i])) > 40) out.push('spin');
  }
  return out;
}

// Which moment of play this is, for the one being drawn.
export function moment(p, game) {
  const now = game.now,
    sw = p.swing && now < p.swing.at + 0.4 ? p.swing : null,
    back = /backhand/.test(sw?.stroke ?? ''),
    low = !/^(jump|round|late|high)/.test(sw?.stroke ?? '') && !(sw?.pt?.y > 1.75);
  if (p.y > 0) return 'in the air';
  if (now < p.lungeUntil + 0.06 && p.lungeDir) {
    if (p.diving) return 'dive';
    const s = p.lungeDir.x * p.side * p.hand,
      f = -p.lungeDir.z * p.side;
    return `lunge ${f > 0.75 ? 'to the net' : f < -0.6 ? 'back' : 'sideways'} ${s > 0 ? 'forehand' : 'backhand'}`;
  }
  if (p.landedAt !== undefined && now - p.landedAt < 0.3) return 'after landing';
  if (sw) return low ? `low ${back ? 'backhand' : 'forehand'}` : 'overhead';
  if (p.key && game.phase === 'rally') return 'getting ready';
  return Math.hypot(p.vx, p.vz) > 0.5 ? 'moving' : 'standing';
}

export function legs(level, seconds, hand = 1, seed = 5) {
  const g = new Game({ level: LEVELS[level], cpu: [true, true], rng: seeded(seed) }),
    memo = [{}, {}],
    was = [null, null],
    table = {};
  for (const p of g.players) p.hand = hand;
  for (let i = 0; i < 120 * seconds; i++) {
    g.step(1 / 120);
    for (const e of g.events.splice(0)) if (e.type === 'landed') g.players[e.player].landedAt = g.now;
    if (i % 2) continue;
    g.players.forEach((p, k) => {
      const q = makePose(p, g, memo[k], 1 / 60);
      if (g.phase === 'rally') {
        const row = (table[moment(p, g)] ??= { frames: 0, bad: 0, at: [] }),
          bad = wrong(q, was[k]);
        row.frames++;
        if (bad.length) {
          row.bad++;
          row.at.push(`${g.now.toFixed(2)}/${k}`);
        }
        for (const b of new Set(bad)) row[b] = (row[b] ?? 0) + 1;
      }
      was[k] = q;
    });
  }
  return table;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  for (const hand of [1, -1]) {
    console.log(hand === 1 ? 'right-handed' : 'left-handed');
    for (const [name, r] of Object.entries(legs(process.argv[2] ?? 'County', +(process.argv[3] ?? 120), hand)).sort()) {
      const { frames, bad, at, ...kinds } = r;
      console.log(
        `  ${name.padEnd(28)}${String(frames).padStart(6)} frames ${((100 * bad) / frames).toFixed(1).padStart(5)}% wrong `,
        JSON.stringify(kinds),
        at.slice(0, 2).join(' '),
      );
    }
  }
