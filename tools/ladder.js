// Plays whole careers without graphics: how often does a player win in each chapter, and is there a wall or a build that breaks it?
// The human is not the computer. A middling computer player (Club) stands in for them, with sensible weekly choices, so these numbers say how the
// career rises, not how hard a real person will find it.
// Usage: node tools/ladder.js [careers] [path], or: node tools/ladder.js builds [careers], or: node tools/ladder.js diff [careers]
import { fork } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import * as career from '../src/career/index.js';
import { seeded } from './simulate.js';

export const STANDIN = LEVELS.Club;
// who plays each difficulty in the report: somebody who picks hard is a better player
const TRIALS = [
  ['easy', 'Beginner'],
  ['easy', 'Club'],
  ['medium', 'Club'],
  ['hard', 'Club'],
  ['hard', 'County'],
];
// Game by game, as on screen: between two games of a best of three both get their breath back.
export function playMatch(setup, rng, standin = STANDIN) {
  const tally = career.newTally(),
    games = [];
  let g;
  do {
    g = new Game({ ...setup.options, levels: [standin, setup.options.levels[1]], cpu: [true, true], rng });
    career.carryOn(g, games);
    const had = games.length;
    for (let i = 0; i < 120 * 60 * 40 && games.length === had; i++) {
      g.step(1 / 120);
      for (const e of g.events.splice(0)) {
        career.tally(tally, e, g);
        if (e.type === 'game' || e.type === 'match') games.push(e.score);
      }
    }
    if (games.length === had) break;
  } while (g.phase !== 'over');
  const won = g.games[0] > g.games[1];
  return { won, score: setup.win > 1 ? career.gamesWon(games) : [...games[0]], games, tally };
}
// No shuttle is struck: a coin toss that leans with the stats. For tests of the story.
export function tossMatch(setup, rng, p = 0.6) {
  const won = rng() < p,
    low = Math.floor(rng() * (setup.target - 1)),
    tally = career.newTally();
  Object.assign(tally, { long: 2, perfect: 6, net: 3, smash: 2, clean: 3, run: 3, tidy: 2 });
  const top = setup.win > 1 ? 2 : setup.target,
    less = setup.win > 1 ? low % 2 : low;
  return { won, score: won ? [top, less] : [less, top], tally };
}

const ORDER = ['speed', 'control', 'smash', 'footwork', 'stamina', 'timing', 'jump'];
// BUILDS say how the weeks and the coins are spent
export const BUILDS = {
  sensible: {},
  // two or three stats before all others, and the traits that go with them
  hitter: { first: ['smash', 'jump', 'stamina'] },
  mover: { first: ['speed', 'footwork', 'stamina'] },
  touch: { first: ['control', 'timing', 'smash'] },
  thief: { first: ['speed', 'control', 'timing'] },
  wall: { first: ['footwork', 'control', 'stamina'] },
  flyer: { first: ['jump', 'speed', 'smash'] },
  smashOnly: { first: ['smash'] },
  noTraining: { train: false },
};
function focus(c, build) {
  const open = ORDER.filter(k => career.pace(c, k));
  if (!open.length) return ORDER[0];
  const first = (build.first ?? []).filter(k => open.includes(k));
  // about three sessions in four go to the favourites
  if (first.length && c.week % 4) return first.sort((a, b) => c.stats[a] - c.stats[b])[0];
  return open.sort((a, b) => c.stats[a] + c.xp[a] - c.stats[b] - c.xp[b])[0];
}
function plan(c, build, rng) {
  const can = id => career.available(c).some(a => a.id === id && !a.why),
    go = (id, opt) => can(id) && career.act(c, id, opt) !== null;
  for (let guard = 0; c.used < career.SLOTS && guard < 8; guard++) {
    const stat = focus(c, build),
      match = !!career.nextPlay(c);
    if (c.strain > 55 && go('physio')) continue;
    if ((c.energy < 45 || c.strain > 45) && go('rest')) continue;
    if (career.chapter(c).school && c.grades < 58 && go('study')) continue;
    if (c.friend < 35 && go('friends')) continue;
    if (c.family < 35 && go('family')) continue;
    if (build.train !== false && career.room(c)) {
      if (c.coins > career.lessonPrice(c) + 40 && go('lesson', { stat })) continue;
      if (c.coins < 25 && go('work')) continue;
      if (match && c.used === 1 && c.energy < 75 && rng() < 0.5 && go('scout')) continue;
      if (go('train', { stat, drill: rng() < 0.5 ? 0.5 : null })) continue;
    }
    const idle = ['family', 'friends', 'rest', career.chapter(c).school ? 'study' : 'work'];
    if (go(idle[Math.floor(rng() * 4)]) || go('rest') || go('friends')) continue;
    break;
  }
  // coins to spare go on a point of the weakest stat
  for (const o of career.gear.offers(c)) career.gear.sign(c, o.id);
  for (const kind of ['racket', 'shoes'])
    for (const x of career.gear.shelf(c, kind))
      if (!x.have && !x.why && c.coins > x.price + 60 && x.ch >= c.ch - 1) career.gear.take(c, kind, x.id);
  if (build.train !== false) while (c.coins > 120 && career.buy(c, focus(c, build)));
}

// Plays one career. path: which way to go at the crossroads. play: how a match is decided.
export function run(
  seed,
  {
    path = null,
    build = 'sensible',
    play = playMatch,
    limit = 600,
    pick = null,
    diff = 'medium',
    standin = 'Club',
    height,
  } = {},
) {
  const rng = seeded(seed * 7919 + 3),
    c = career.newCareer({ seed, diff, look: { height } }),
    chapters = {},
    spec = BUILDS[build],
    matches = [];
  let losses = 0;
  for (let guard = 0; guard < limit; guard++) {
    const item = career.current(c);
    if (item.t === 'ending') break;
    if (item.t === 'event') {
      const e = career.EVENT[item.id];
      let i = pick ? pick(c, e, rng) : Math.floor(rng() * e.choices.length);
      if (!career.canChoose(c, e, i)) i = e.choices.findIndex((_, n) => career.canChoose(c, e, n));
      career.decide(c, item.id, i);
    } else if (item.t === 'plan') {
      plan(c, spec, rng);
      // take on a better coach when one will have you
      for (const id of ['bao', 'sallai', 'mori'])
        if (c.coach === 'ruth' && career.chapter(c).n > 1 && career.hire(c, id)) break;
    } else if (item.t === 'trait') {
      career.takeTrait(c, career.offered(c, item.few ? 2 : 3)[0]);
      continue;
    } else if (item.t === 'match') {
      const setup = career.matchSetup(c),
        result = play(setup, rng, LEVELS[standin]),
        s = (chapters[c.ch] ??= {
          played: 0,
          won: 0,
          worst: 0,
          stats: 0,
          foes: 0,
          goals: 0,
          seasons: 0,
          levels: [0, 0, 0],
        });
      s.stats = career.average(c.stats);
      s.foes = career.powerNow(c);
      s.seasons = c.again + 1;
      s.played++;
      s.levels[setup.level]++;
      if (result.won) s.won++;
      losses = result.won ? 0 : losses + 1;
      s.worst = Math.max(s.worst, losses);
      const data = career.finishMatch(c, setup, result);
      if (data.met) s.goals++;
      matches.push(data);
      continue;
    } else if (item.t === 'crossroads') {
      const open = Object.keys(career.PATHS).filter(p => !career.pathBlock(c, p));
      career.takePath(c, path && open.includes(path) ? path : open[Math.floor(rng() * open.length)]);
      continue;
    }
    career.advance(c);
  }
  const end = c.queue[0]?.t === 'ending' ? career.legacy(c) : null;
  return { c, chapters, ending: end?.id ?? null, played: c.played, won: c.won, matches };
}

const me = fileURLToPath(import.meta.url);
if (process.argv[1] === me) {
  if (process.argv[2] === 'child') {
    process.on('message', ({ seed, opt }) => {
      const r = run(seed, opt);
      process.send({
        chapters: r.chapters,
        ending: r.ending,
        played: r.played,
        stats: career.average(r.c.stats),
        path: r.c.path,
        titles: r.c.titles.length,
        traits: r.c.traits,
      });
    });
    process.on('disconnect', () => process.exit());
  } else {
    const all = jobs => {
      const out = Array(jobs.length);
      let next = 0;
      return Promise.all(
        Array.from(
          { length: availableParallelism() },
          () =>
            new Promise((done, fail) => {
              const kid = fork(me, ['child']);
              let at;
              const feed = () => {
                if (next >= jobs.length) {
                  kid.disconnect();
                  return done();
                }
                at = next++;
                kid.send(jobs[at]);
              };
              kid.on('message', m => {
                out[at] = m;
                feed();
              });
              kid.on('error', fail);
              feed();
            }),
        ),
      ).then(() => out);
    };
    const [, , mode, arg] = process.argv,
      report = (label, runs) => {
        console.log(`-- ${label}`);
        for (const n of [1, 2, 3, 4, 5]) {
          const q = runs.map(r => r.chapters[n]).filter(Boolean),
            sum = k => q.reduce((a, x) => a + x[k], 0);
          console.log(
            `chapter ${n}: win ${((100 * sum('won')) / sum('played')).toFixed(0)}%`,
            `matches ${(sum('played') / q.length).toFixed(1)}`,
            `stats ${(sum('stats') / q.length).toFixed(1)} v ${(sum('foes') / q.length).toFixed(1)}`,
            `seasons ${(sum('seasons') / q.length).toFixed(1)}`,
            `goals ${((100 * sum('goals')) / sum('played')).toFixed(0)}%`,
            `worst run ${Math.max(...q.map(x => x.worst))}`,
            `ordinary, big, huge ${[0, 1, 2].map(l => (q.reduce((a, x) => a + x.levels[l], 0) / q.length).toFixed(1)).join(' ')}`,
          );
        }
        const count = k => runs.reduce((o, r) => ((o[r[k]] = (o[r[k]] ?? 0) + 1), o), {});
        console.log(
          runs[0].traits.join(' + '),
          `matches ${(runs.reduce((a, r) => a + r.played, 0) / runs.length).toFixed(1)}`,
          `titles ${(runs.reduce((a, r) => a + r.titles, 0) / runs.length).toFixed(1)}`,
          JSON.stringify(count('ending')),
        );
      };
    const seeds = n => Array.from({ length: n }, (_, i) => i + 1);
    if (mode === 'diff') {
      const n = +(arg ?? 4),
        paths = ['college', 'academy', 'pro'],
        runs = await all(
          TRIALS.flatMap(([diff, standin]) =>
            seeds(n).map(seed => ({ seed, opt: { diff, standin, path: paths[seed % 3] } })),
          ),
        );
      TRIALS.forEach(([diff, standin], i) => report(`${diff}, played by ${standin}`, runs.slice(i * n, (i + 1) * n)));
    } else if (mode === 'builds') {
      const n = +(arg ?? 3),
        kinds = Object.keys(BUILDS),
        runs = await all(kinds.flatMap(build => seeds(n).map(seed => ({ seed, opt: { build } }))));
      kinds.forEach((build, i) => report(build, runs.slice(i * n, (i + 1) * n)));
    } else {
      const n = +(mode ?? 5);
      for (const path of arg ? [arg] : ['college', 'academy', 'pro']) {
        // a sensible student who wants college keeps the grades up, so every path is open to them
        report(path, await all(seeds(n).map(seed => ({ seed, opt: { path } }))));
      }
    }
  }
}
