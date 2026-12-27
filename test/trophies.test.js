import test from 'node:test';
import assert from 'node:assert/strict';
import * as career from '../src/career/index.js';
import { trophy } from '../src/career/ui/trophy.js';
import { load, write, blank } from '../src/save.js';
import { makeCode, readCode, describe, worth } from '../src/backup.js';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { seeded } from '../tools/simulate.js';

const { trophies: T } = career;
const old = (name, more = {}) => Object.assign(career.newCareer({ name, seed: 4 }), { played: 10, won: 6 }, more);
const store = () => {
  const m = new Map();
  return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) };
};

test('every cup of the calendar has a place on the shelf and a drawing of its own', () => {
  const all = [...new Set(career.CHAPTERS.flatMap(c => c.weeks).flatMap(w => (w.play?.kind === 'cup' ? w.play.name : [])))]; // prettier-ignore
  assert.deepEqual(T.CUPS.flatMap(s => s.cups.map(c => c.name)).sort(), all.sort());
  assert.equal(new Set(all.map(trophy)).size, T.HOW_MANY);
  assert.deepEqual(Object.keys(T.HINTS), Object.keys(career.ENDINGS));
});

test('a career that is over stays in the trophy room, through a save and a backup code', () => {
  const won = old('Mina', {
    ending: 'gold',
    titles: [{ name: 'Concord Games', ch: 5, beat: 'Nico Vale', score: [2, 1] }],
    h2h: { nico: { w: 3, l: 2, last: null }, x4: { w: 1, l: 0, last: null } },
    best: { smash: { v: 330, foe: 'Nico Vale' } },
  });
  let past = T.remember([], won);
  past = T.remember(past, old('Kaz'));
  assert.equal(T.remember(past, old('Nobody', { played: 0 })), past, 'nothing played, nothing kept');
  const s = store(),
    data = { ...load(s), past };
  write(s, data);
  const back = load(s);
  assert.deepEqual(back.past, JSON.parse(JSON.stringify(past)));
  const code = readCode(makeCode(back)).save;
  assert.deepEqual(code.past, back.past);
  assert.ok(worth(back));
  assert.match(describe(back), /2 past careers/);
  assert.deepEqual(blank(back).past, []);

  const now = old('Ren', { titles: [{ name: 'Concord Games', ch: 5, beat: 'Anton Reyk', score: [2, 0] }] }),
    all = T.everyone(back.past, now);
  assert.equal(T.cupsWon(all), 1);
  assert.deepEqual(T.wins(all, 'Concord Games').map(w => w.who), ['Ren', 'Mina']); // prettier-ignore
  assert.deepEqual(T.rivalry(all, 'nico'), { w: 3, l: 2 });
  assert.equal(T.bestOf(all, 'smash').who, 'Mina');
  assert.equal(T.bestOf(all, 'rally'), null);
  assert.equal(T.total(all, 'played'), 30);
});

test('the wall holds twenty: unfinished careers make room first', () => {
  let past = T.remember([], old('First', { ending: 'gold' }));
  for (let i = 0; i < 30; i++) past = T.remember(past, old(`P${i}`));
  assert.equal(past.length, T.MOST);
  assert.equal(past.at(-1).name, 'First');
  assert.equal(past[0].name, 'P29');
  assert.ok(makeCode({ ...load(store()), past, career: old('Now') }).length < 20000);
});

test('nonsense in a save is left out, and a save from before has an empty room', () => {
  assert.deepEqual(load(store()).past, []);
  assert.deepEqual(T.tidyPast('x'), []);
  const [k] = T.tidyPast([{ name: 7, ending: 'constructor', played: 3, won: 9, titles: [null, { name: 'A' }], best: { smash: { v: 'x' } }, h2h: { nico: { w: -4, l: 2 } } }]); // prettier-ignore
  assert.equal(k.name, 'You');
  assert.equal(k.ending, null);
  assert.equal(k.won, 3);
  assert.equal(k.titles.length, 1);
  assert.deepEqual(k.best, {});
  assert.deepEqual(k.h2h.nico, { w: 0, l: 2 });
  const c = JSON.parse(JSON.stringify(old('Before')));
  delete c.best;
  delete c.streak;
  assert.deepEqual(career.restore(c).best, {});
});

test('a match leaves records behind, and says so when one is broken', () => {
  const g = new Game({ level: LEVELS.County, cpu: [true, true], rng: seeded(8), target: 11 }),
    t = career.newTally();
  let fastest = 0,
    longest = 0;
  for (let i = 0; i < 120 * 400 && g.phase !== 'over'; i++) {
    g.step(1 / 120);
    for (const e of g.events.splice(0)) {
      career.tally(t, e, g);
      if (e.type === 'hit' && e.player === 0 && /smash/i.test(e.name)) fastest = Math.max(fastest, e.kmh);
      if (e.type === 'point' && e.winner === 0) longest = Math.max(longest, e.shots);
    }
  }
  assert.equal(t.rally, longest);
  assert.ok(t.top > 150 && t.top <= fastest, `${t.top} of ${fastest}`);
  const c = career.newCareer({ seed: 2 });
  assert.deepEqual(T.markBest(c, true, 'Nico Vale', t), []); // a first time is no record
  const said = T.markBest(c, true, 'Priya Nair', { ...t, top: t.top + 5 });
  assert.equal(said.length, 1);
  assert.match(said[0], new RegExp(`${t.top + 5} km/h`));
  assert.deepEqual(c.best.streak, { v: 2, foe: 'Priya Nair' });
  T.markBest(c, false, 'Priya Nair', career.newTally());
  assert.equal(c.streak, 0);
  assert.equal(c.best.streak.v, 2);
});
