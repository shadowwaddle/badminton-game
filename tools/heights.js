// Is any height worth more than another? Equal players of every height against each other, swapping ends: the share of points the row wins.
// 50% is dead level. Usage: node tools/heights.js [points] [level] [stat of everybody, 1 to 10]
import { evenStats } from '../src/stats.js';
import { ORDER } from '../src/heights.js';
import { spread } from './traits.js';

const points = +(process.argv[2] ?? 2000),
  level = process.argv[3] ?? 'County',
  stats = evenStats(+(process.argv[4] ?? 6)),
  pairs = ORDER.flatMap((a, i) => ORDER.slice(i + 1).map(b => [a, b])),
  r = await spread(pairs.map(([a, b], i) => [{ stats, height: a }, { stats, height: b }, points, level, 1 + i * 5000])),
  share = (a, b) => {
    const i = pairs.findIndex(p => p.includes(a) && p.includes(b));
    return a === b ? 0.5 : pairs[i][0] === a ? r[i] : 1 - r[i];
  };
console.log(`${level}, all stats ${stats.speed}`.padEnd(22), ORDER.map(b => b.padStart(9)).join(''), '     all');
for (const a of ORDER) {
  const row = ORDER.map(b => share(a, b));
  console.log(
    a.padEnd(22),
    row.map(v => `${(v * 100).toFixed(1)}%`.padStart(9)).join(''),
    `${((row.reduce((s, v) => s + v) - 0.5) * 25).toFixed(1)}%`.padStart(8),
  );
}
