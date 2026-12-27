// Does one shot win everything? Somebody with a big smash who hits it at every chance, against the opponents of a career chapter, and the same player
// with all shots mixed. A smash should be a weapon, not the whole game. Usage: node tools/spam.js [chapter 1 to 5] [games] [stand-in]
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import * as career from '../src/career/index.js';
import { STATS } from '../src/stats.js';
import { seeded } from './simulate.js';

const PLACE = { 1: '1', 2: '2', 3: '3academy', 4: '4', 5: '5' },
  FOES = ['nico', 'priya', 'tomas', 'ines', 'anton', 'x1', 'x5', 'x9'];
// Stats for somebody who put it all into the smash: jump next, the rest shared.
export function hitter(c) {
  const top = career.limit(c),
    keys = Object.keys(STATS),
    stats = { smash: top, jump: top - 1 },
    rest = (career.budget(c) - 2 * top + 1) / (keys.length - 2);
  for (const k of keys) stats[k] ??= rest;
  return stats;
}
export function trial({ ch = 4, games = 16, standin = 'County', spam = true, diff = 'medium', seed = 1 } = {}) {
  const out = { won: 0, for: 0, against: 0, points: 0, shots: 0, smashes: 0, back: 0, ace: 0, replies: {}, lifts: 0, short: 0 }; // prettier-ignore
  for (let n = 0; n < games; n++) {
    const c = career.newCareer({ seed: seed + n, diff });
    career.editor.goTo(c, PLACE[ch], 6);
    Object.assign(c.stats, hitter(c));
    const foe = career.opponent(c, FOES[n % FOES.length]),
      mind = spam ? { ...LEVELS[standin], attack: 60 } : LEVELS[standin],
      g = new Game({
        level: foe.level,
        levels: [mind, foe.level],
        stats: [c.stats, foe.stats],
        traits: [[], foe.traits],
        heights: ['medium', foe.look.height],
        cpu: [true, true],
        target: 11,
        rng: seeded(seed * 1000 + n),
      });
    let mine = false; // my smash is on its way
    for (let i = 0; i < 120 * 60 * 30 && g.phase !== 'over'; i++) {
      g.step(1 / 120);
      for (const e of g.events.splice(0)) {
        if (e.type === 'hit' && e.player === 1) {
          if (/^(Lift|Clear)|clear/i.test(e.name)) {
            out.lifts++;
            if (Math.abs(g.traj.land.z) < 4.6) out.short++;
          }
          if (mine) {
            out.back++;
            const k = `${e.name.replace(/^.*(lift|clear|block|drive|push|net shot|smash).*$/i, '$1').toLowerCase()}`;
            out.replies[k] = (out.replies[k] ?? 0) + 1;
          }
          mine = false;
        } else if (e.type === 'hit') {
          mine = /smash/i.test(e.name);
          if (mine) out.smashes++;
        } else if (e.type === 'point') {
          out.points++;
          out.shots += e.shots;
          out[e.winner ? 'against' : 'for']++;
          if (mine && e.winner === 0) out.ace++;
          mine = false;
        }
      }
    }
    if (g.games[0] > g.games[1] || g.score[0] > g.score[1]) out.won++;
  }
  return out;
}
export const line = r => {
  const pc = (a, b) => `${Math.round((100 * a) / Math.max(1, b))}%`;
  return `${pc(r.for, r.points)} of points, ${pc(r.won, r.games)} of games, about ${((11 * r.against) / r.for).toFixed(1)} to 11 · rally ${(r.shots / r.points).toFixed(1)} · smashes ${(r.smashes / r.points).toFixed(2)} a point, ${pc(r.back, r.smashes)} come back, ${pc(r.ace, r.smashes)} win at once · their lifts ${pc(r.short, r.lifts)} short · replies ${Object.entries(r.replies).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${pc(n, r.back)}`).join(', ')}`; // prettier-ignore
};
if (process.argv[1]?.endsWith('spam.js')) {
  const [ch = 4, games = 32, standin = 'County'] = process.argv.slice(2);
  for (const spam of [true, false])
    console.log(`chapter ${ch}, ${standin}, ${spam ? 'smashes everything' : 'mixes it up'}: ${line({ ...trial({ ch: +ch, games: +games, standin, spam }), games: +games })}`); // prettier-ignore
}
