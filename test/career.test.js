import test from 'node:test';
import assert from 'node:assert/strict';
import * as career from '../src/career.js';
import { STATS, STANDARD, evenStats, abilities } from '../src/stats.js';
import { load, write } from '../src/save.js';
import { seeded } from '../tools/simulate.js';
import { playMatch } from '../tools/ladder.js';

const won = { won: true, long: 0, perfect: 0 };

test('a new player is under standard in everything and can name themselves and pick a kit', () => {
  const c = career.newCareer({ name: '  Sam  ', kit: 'gold' });
  assert.deepEqual([c.name, c.kit, c.coins, c.stage, c.match], ['Sam', 'gold', 0, 0, 0]);
  for (const k of Object.keys(STATS)) assert.ok(c.stats[k] >= 2 && c.stats[k] <= 3 && c.stats[k] < STANDARD, k);
  assert.equal(career.newCareer({ name: ' ', kit: 'nope' }).kit, 'blue');
});

test('a low stat is weaker, never slower to answer the controls', () => {
  const weak = abilities(evenStats(1));
  // nothing in here is a delay: paces, sizes and costs only
  assert.deepEqual(
    Object.keys(weak).sort(),
    'air airSting airTouch depth ease hops leap legs loose power retreat span speed spring start sting tire turn'.split(
      ' ',
    ),
  );
});

test('prices rise, buying costs coins, and ten is the top', () => {
  for (let n = 2; n < 10; n++) assert.ok(career.price(n) > career.price(n - 1));
  assert.equal(career.price(10), null);
  const c = career.newCareer();
  assert.equal(career.buy(c, 'speed'), false);
  c.coins = 10000;
  assert.ok(career.buy(c, 'speed'));
  assert.deepEqual([c.stats.speed, c.coins], [4, 10000 - career.price(3)]);
  while (career.buy(c, 'speed'));
  assert.equal(c.stats.speed, 10);
  assert.equal(career.buy(c, 'nonsense'), false);
});

test('winning pays more than losing, and bonuses are listed line by line', () => {
  const c = career.newCareer(),
    sum = r => career.rewards(c, r).reduce((s, l) => s + l.coins, 0);
  assert.ok(sum(won) > sum({ won: false }) * 2);
  assert.ok(sum({ won: false }) > 0);
  assert.equal(career.rewards(c, { won: true, long: 2, perfect: 6 }).length, career.rewards(c, won).length + 2);
  c.stats = evenStats(1);
  assert.ok(career.rewards(c, won).some(l => l.label === 'Beat a stronger player'));
  c.stats = evenStats(10);
  assert.ok(!career.rewards(c, won).some(l => l.label === 'Beat a stronger player'));
  const game = { players: [{ perfect: 0.05 }] },
    t = career.newTally();
  for (const e of [
    { type: 'point', shots: career.LONG },
    { type: 'point', shots: 3 },
    { type: 'hit', player: 0, err: 0.01, held: 0 },
    { type: 'hit', player: 0, err: 0.2, held: 0 },
    { type: 'hit', player: 1, err: 0, held: 0 },
  ])
    career.tally(t, e, game);
  assert.deepEqual(t, { long: 1, perfect: 1 });
});

test('the ladder: a loss stays put, finals open the next stage, and the last one makes a champion', () => {
  const c = career.newCareer();
  career.finishMatch(c, { won: false });
  assert.deepEqual([c.stage, c.match, c.played, c.won], [0, 0, 1, 0]);
  let stages = 0,
    matches = 0;
  while (!c.champion) {
    const r = career.finishMatch(c, won);
    matches++;
    if (r.stageUp) stages++;
  }
  assert.equal(stages, career.STAGES.length - 1);
  assert.equal(matches, career.STAGES.length * 5);
  const again = career.finishMatch(c, won);
  assert.ok(!again.lines.some(l => /title/.test(l.label)), 'a title is only paid once');
});

test('rivals get stronger stage by stage and play in different styles', () => {
  const styles = new Set();
  let last = 0;
  career.STAGES.forEach((s, stage) => {
    const all = s.rivals.map((_, i) => career.rivalAt(stage, i)),
      mean = all.reduce((n, r) => n + career.average(r.stats), 0) / all.length;
    assert.ok(mean > last, s.name);
    last = mean;
    all.forEach(r => styles.add(r.style));
    assert.equal(all.filter(r => r.final).length, 1);
    assert.equal(s.target, stage ? 11 : 7);
  });
  assert.equal(styles.size, 5);
  const [wall, smasher] = ['wall', 'smasher'].map(id =>
    career.rivalAt(
      0,
      career.STAGES[0].rivals.findIndex(r => r[1] === id),
    ),
  );
  assert.ok(smasher.level.attack > wall.level.attack + 0.3 && smasher.stats.smash > wall.stats.smash);
});

test('a career comes back from the save as it went in, and a broken one is dropped', () => {
  const data = {},
    disk = { getItem: k => data[k] ?? null, setItem: (k, v) => (data[k] = v) },
    save = load(disk),
    c = career.newCareer({ name: 'Ada', kit: 'violet' });
  career.finishMatch(c, won);
  save.career = c;
  write(disk, save);
  assert.deepEqual(career.restore(load(disk).career), c);
  assert.equal(career.restore(null), null);
  assert.equal(career.restore({ junk: 1 }), null);
  const odd = career.restore({ stats: { speed: 99 }, stage: 40, coins: -5 });
  assert.deepEqual([odd.stats.speed, odd.stats.jump, odd.stage, odd.coins], [10, 2, 4, 0]);
});

test('a career match is one game, and the same seed plays it the same way', () => {
  const c = career.newCareer(),
    a = playMatch(c, seeded(3)),
    b = playMatch(c, seeded(3));
  assert.deepEqual(a, b);
  assert.equal(c.played, 0, 'nothing is recorded until the match is finished');
});

test('the smash drill feeds eight shuttles, pays only for smashes, and ends', () => {
  const d = new career.SmashDrill(career.newCareer(), seeded(5));
  let over = false;
  for (let i = 0; i < 120 * 200 && !over; i++) {
    d.game.step(1 / 120);
    for (const e of d.game.events.splice(0)) {
      assert.notEqual(e.player === 1 && e.type === 'hit' && e.name !== 'Lift', true, 'the feeder only feeds');
      d.event(e);
    }
    over = d.tick();
  }
  assert.ok(over);
  assert.deepEqual([d.fed, d.hits, d.coins], [career.DRILL.feeds, 0, 0]);
  assert.ok(career.DRILL.feeds * career.DRILL.on <= career.STAGES[0].win, 'practice never pays better than a match');
});
