// What is each stat worth? A player with 10 in one stat plays one with 1 in it (6 in everything else), swapping ends, and the table shows the share of
// points the 10 wins. Each stat runs in its own process. Usage: node tools/balance.js [points per stat] [level ...] [stat ...]
import { fork } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { STATS, evenStats } from '../src/stats.js';
import { simulate } from './simulate.js';

export function worth(stat, level, points, high = 10, low = 1) {
  const pair = [
    { ...evenStats(), [stat]: high },
    { ...evenStats(), [stat]: low },
  ];
  const won = [0, 0];
  for (let seed = 1; won[0] + won[1] < points; seed++) {
    const flip = seed % 2,
      r = simulate(level, [seed * 7919], flip ? [pair[1], pair[0]] : pair, 11);
    won[0] += r.points[flip];
    won[1] += r.points[1 - flip];
  }
  return { share: won[0] / (won[0] + won[1]), points: won[0] + won[1] };
}

const me = fileURLToPath(import.meta.url);
if (process.argv[1] === me) {
  if (process.send) {
    const [, , stat, level, points] = process.argv;
    process.send(worth(stat, level, +points), () => process.exit());
  } else {
    const points = +(process.argv[2] ?? 1500),
      rest = process.argv.slice(3),
      picked = rest.filter(a => a in STATS),
      asked = rest.filter(a => !(a in STATS)),
      stats = picked.length ? picked : Object.keys(STATS),
      levels = asked.length ? asked : ['Club', 'County'];
    console.log(`stat      ${levels.map(l => l.padStart(9)).join('')}      mean   (${points} points each)`);
    const run = (stat, level) =>
      new Promise((done, fail) => {
        const child = fork(me, [stat, level, points]);
        child.on('message', done).on('error', fail);
      });
    const rows = await Promise.all(stats.map(async stat => [stat, await Promise.all(levels.map(l => run(stat, l)))]));
    const pc = v => `${(v * 100).toFixed(1)}%`.padStart(9);
    for (const [stat, r] of rows)
      console.log(
        stat.padEnd(10) + r.map(q => pc(q.share)).join('') + pc(r.reduce((s, q) => s + q.share, 0) / r.length),
      );
  }
}
