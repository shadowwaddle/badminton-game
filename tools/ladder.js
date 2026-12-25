// Plays whole careers without graphics: how often does a player win at each stage, and how long does the ladder take?
// The human is not the computer. A middling computer player (Club) stands in for them, so these numbers say how the ladder rises and whether there is
// a wall in it, not how hard a real person will find it.
// Usage: node tools/ladder.js [careers]   or   node tools/ladder.js builds [matches]
import { fork } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { STATS } from '../src/stats.js';
import * as career from '../src/career.js';
import { seeded } from './simulate.js';

export const STANDIN = LEVELS.Club;
export function playMatch(c, rng) {
  const { options } = career.matchSetup(c),
    g = new Game({ ...options, levels: [STANDIN, options.levels[1]], cpu: [true, true], rng }),
    tally = career.newTally();
  for (let i = 0; i < 120 * 60 * 30 && g.phase !== 'over'; i++) {
    g.step(1 / 120);
    for (const e of g.events.splice(0)) career.tally(tally, e, g);
  }
  return { won: g.games[0] > g.games[1], ...tally };
}

// A sensible buyer keeps the stats level: always the cheapest, and among equals what matters most.
const ORDER = ['speed', 'control', 'smash', 'footwork', 'stamina', 'timing', 'jump'];
export function shop(c) {
  for (;;) {
    const next = [...ORDER].sort((a, b) => c.stats[a] - c.stats[b])[0];
    if (!career.buy(c, next)) return;
  }
}

export function run(seed, limit = 200) {
  const rng = seeded(seed),
    c = career.newCareer(),
    stages = career.STAGES.map(() => ({ played: 0, won: 0, stats: null, worst: 0 }));
  let losses = 0;
  while (!c.champion && c.played < limit) {
    const s = stages[c.stage];
    s.stats ??= career.average(c.stats);
    const result = playMatch(c, rng);
    s.played++;
    if (result.won) s.won++;
    losses = result.won ? 0 : losses + 1;
    s.worst = Math.max(s.worst, losses);
    career.finishMatch(c, result);
    shop(c);
  }
  return { stages, champion: c.champion, played: c.played, stats: c.stats };
}

// One stat bought to the top and nothing else: how much of the last stage can it beat?
export function build(stat, matches) {
  let won = 0;
  const rng = seeded(99);
  for (let n = 0; n < matches; n++) {
    const c = career.newCareer();
    Object.assign(c, { stage: career.STAGES.length - 1, match: n % 5 });
    c.stats[stat] = 10;
    if (playMatch(c, rng).won) won++;
  }
  return won / matches;
}

const me = fileURLToPath(import.meta.url);
if (process.argv[1] === me) {
  const each = (args, list) =>
    Promise.all(
      list.map(
        item =>
          new Promise((done, fail) => {
            fork(me, ['child', ...args, String(item)])
              .on('message', done)
              .on('error', fail);
          }),
      ),
    );
  const [, , mode, a, b] = process.argv;
  if (mode === 'child') {
    const [kind, n, item] = process.argv.slice(3);
    process.send(kind === 'build' ? build(item, +n) : run(+n), () => process.exit());
  } else if (mode === 'builds') {
    const matches = +(a ?? 60),
      shares = await each(['build', matches], Object.keys(STATS));
    Object.keys(STATS).forEach((k, i) => console.log(k.padEnd(10), `${(shares[i] * 100).toFixed(0)}%`));
  } else {
    const seeds = Array.from({ length: +(mode ?? 16) }, (_, i) => i + 1),
      runs = await each(['run'], seeds);
    career.STAGES.forEach((s, i) => {
      const all = runs.map(r => r.stages[i]).filter(q => q.played),
        sum = k => all.reduce((n, q) => n + q[k], 0);
      console.log(
        s.name.padEnd(12),
        `win ${((100 * sum('won')) / sum('played')).toFixed(0)}%`,
        `matches ${(sum('played') / all.length).toFixed(1)}`,
        `stats on arrival ${(sum('stats') / all.length).toFixed(1)}`,
        `longest losing run ${Math.max(...all.map(q => q.worst))}`,
        `reached ${all.length}/${runs.length}`,
      );
    });
    console.log('champions', runs.filter(r => r.champion).length, '/', runs.length);
  }
}
