// What is each trait worth? Two equal players, one of them with the trait, swapping ends: the share of points it wins. 50% is nothing at all.
// Also whole sets of three, each on the stats that lead to it. Usage: node tools/traits.js [points] [one | sets]
import { fork } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { STATS, evenStats } from '../src/stats.js';
import { TRAITS } from '../src/traits.js';
import { seeded } from './simulate.js';

// a: {stats, traits} against b, from both ends, until enough points have been played
export function duel(a, b, points, level = 'County', first = 1) {
  const won = [0, 0];
  for (let seed = first; won[0] + won[1] < points; seed++) {
    const flip = seed % 2,
      pair = flip ? [b, a] : [a, b],
      g = new Game({
        level: LEVELS[level],
        cpu: [true, true],
        rng: seeded(seed * 7919),
        stats: pair.map(p => p.stats),
        traits: pair.map(p => p.traits),
        heights: pair.map(p => p.height),
        target: 11,
        win: 1,
      });
    for (let i = 0; i < 120 * 60 * 40 && g.phase !== 'over'; i++) {
      g.step(1 / 120);
      g.events.length = 0;
    }
    won[0] += g.score[flip];
    won[1] += g.score[1 - flip];
  }
  return won[0] / (won[0] + won[1]);
}
// three stats high and four low, 52 points in all: somebody at the end of a career
export const build = traits => ({
  traits,
  stats: Object.fromEntries(Object.keys(STATS).map(k => [k, traits.some(t => TRAITS[t].stat === k) ? 9 : 6.25])),
});
export const SETS = Object.keys(TRAITS).flatMap((a, i, all) =>
  all.slice(i + 1).flatMap((b, j) => all.slice(i + j + 2).map(c => [a, b, c])),
);
export async function spread(jobs) {
  const out = Array(jobs.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.max(1, availableParallelism() - 1) }, () => {
      const kid = fork(fileURLToPath(import.meta.url), ['child']);
      return new Promise((done, fail) => {
        let at;
        const feed = () => {
          if (next >= jobs.length) return (kid.disconnect(), done());
          kid.send(jobs[(at = next++)]);
        };
        kid.on('message', m => ((out[at] = m), feed()));
        kid.on('error', fail);
        feed();
      });
    }),
  );
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === 'child') {
    process.on('message', a => process.send(duel(...a)));
    process.on('disconnect', () => process.exit());
  } else {
    const points = +(process.argv[2] ?? 2000),
      what = process.argv[3] ?? 'one',
      even = { stats: evenStats(7), traits: [] },
      ids = Object.keys(TRAITS);
    if (what === 'one') {
      const plays = id => ({ ...evenStats(7), [TRAITS[id].stat]: 9 }),
        jobs = ids.flatMap(id => [
          [{ ...even, traits: [id] }, even, points, 'Club'],
          [{ ...even, traits: [id] }, even, points, 'County'],
          [{ stats: plays(id), traits: [id] }, { stats: plays(id), traits: [] }, points, 'County'],
        ]),
        r = await spread(jobs);
      ids.forEach((id, i) =>
        console.log(
          id.padEnd(10),
          r
            .slice(i * 3, i * 3 + 3)
            .map(v => `${(v * 100).toFixed(1)}%`)
            .join('  '),
        ),
      );
    } else {
      // every set against somebody with the same number of points spread evenly, and no traits
      const flat = { stats: evenStats(52 / 7), traits: [] },
        r = await spread(SETS.map(s => [build(s), flat, points, 'County']));
      SETS.map((s, i) => [r[i], s])
        .sort((a, b) => b[0] - a[0])
        .forEach(([v, s]) => console.log(`${(v * 100).toFixed(1)}%`, s.join(' + ')));
    }
  }
}
