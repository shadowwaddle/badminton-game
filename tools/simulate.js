// Plays computer-v-computer matches without graphics. Usage: node tools/simulate.js Club 1 2 3
import { pathToFileURL } from 'node:url';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';

export function seeded(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function simulate(name, seeds, stats, target) {
  const out = { name, rallies: [], why: {}, shots: {}, top: 0, finished: 0, games: [], points: [0, 0], bad: 0 };
  for (const seed of seeds) {
    const g = new Game({ level: LEVELS[name], cpu: [true, true], rng: seeded(seed), stats, target });
    for (let i = 0; i < 120 * 60 * 60 && g.phase !== 'over'; i++) {
      g.step(1 / 120);
      for (const e of g.events.splice(0)) {
        if (e.type === 'point') {
          out.rallies.push(e.shots);
          out.points[e.winner]++;
          const k = e.clean ? 'winner' : e.why;
          out.why[k] = (out.why[k] || 0) + 1;
        }
        if (e.type === 'hit') {
          out.shots[e.name] = (out.shots[e.name] || 0) + 1;
          out.top = Math.max(out.top, e.kmh);
        }
      }
      for (const p of g.players) if (!Number.isFinite(p.x + p.z) || p.z * p.side <= 0) out.bad++;
    }
    if (g.phase === 'over') out.finished++;
    out.games.push(g.games);
  }
  out.mean = out.rallies.reduce((a, b) => a + b, 0) / out.rallies.length;
  out.longest = Math.max(...out.rallies);
  return out;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = simulate(process.argv[2], process.argv.slice(3).map(Number));
  console.log(
    r.name,
    'mean',
    r.mean.toFixed(1),
    'longest',
    r.longest,
    'top',
    r.top,
    'finished',
    r.finished,
    JSON.stringify(r.why),
    JSON.stringify(r.shots),
  );
}
