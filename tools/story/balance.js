// How hard the later chapters are. The matches are the real ones, as the checker met them; the computer plays Sen with a middling hand (Club) and a very good one (Elite).
// RECORD=/tmp/met.json node tools/story/check.js 30 2-5; node tools/story/balance.js /tmp/met.json [pattern] [n]
import { fork } from 'node:child_process';
import fs from 'node:fs';
import { Game } from '../../src/game.js';
import { LEVELS } from '../../src/ai.js';
import { seeded } from '../simulate.js';
const [, me, file, a, b, c] = process.argv,
  met = JSON.parse(fs.readFileSync(file)),
  sum = s => Object.values(s).reduce((x, y) => x + y) / 7;
// of all the times it was met, the one in the middle
const mid = l => l.toSorted((x, y) => sum(x.stats) - x.foe.s - sum(y.stats) + y.foe.s)[l.length >> 1];
if (process.send) {
  const m = mid(met[a]),
    N = +c;
  let won = 0,
    pts = 0,
    time = 0;
  for (let s = 1; s <= N; s++) {
    const lv = { ...m.foe.level },
      g = new Game({
        levels: [{ ...LEVELS[b], speed: 3.7 }, lv],
        level: lv,
        cpu: [true, true],
        rng: seeded(s * 7919),
        target: m.target,
        win: 1,
        heights: ['medium', 'medium'],
        stats: [m.stats, m.foe.stats],
        moves: [m.moves, m.foe.moves],
        knacks: [m.knack, m.foe.knack],
      });
    g.score = [...m.from];
    let last = [...g.score];
    for (let i = 0; i < 120 * 60 * 25 && g.phase !== 'over'; i++) {
      g.step(1 / 120);
      time += 1 / 120;
      g.events.length = 0;
      if (g.score[0] + g.score[1]) last = [...g.score];
    }
    won += g.games[0];
    pts += last[0];
  }
  process.send(
    `${a.padEnd(26)} sen ${sum(m.stats).toFixed(1)} foe ${m.foe.s.toFixed(1)} heat ${m.heat} ${b.padEnd(5)} ${String(Math.round((100 * won) / N)).padStart(3)}% ${(pts / N).toFixed(0).padStart(2)} of ${m.target} ${(time / N / 60).toFixed(1)} min`,
    () => process.exit(),
  );
} else {
  const jobs = Object.keys(met)
      .filter(k => new RegExp(a ?? '.').test(k))
      .flatMap(k => ['Club', 'Elite'].map(h => [file, k, h, b ?? 6])),
    out = [];
  const next = () =>
    jobs.length
      ? fork(me, jobs.shift())
          .on('message', m => out.push(m))
          .on('exit', next)
      : 0;
  for (let i = 0; i < 7; i++) next();
  process.on('exit', () => console.log(out.sort().join('\n')));
}
