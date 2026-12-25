// Traits: earned, not farmed; a real gain with a real cost; and the numbers on the screen are the ones in the rules.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as career from '../src/career/index.js';
import { STATS, evenStats, abilities } from '../src/stats.js';
import { TRAITS, says } from '../src/traits.js';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { seeded } from '../tools/simulate.js';
import { run, tossMatch } from '../tools/ladder.js';

const { numbers } = career,
  ids = Object.keys(TRAITS);

test('one trait for every stat, each with something gained and something given up', () => {
  assert.deepEqual(ids.map(t => TRAITS[t].stat).sort(), Object.keys(STATS).sort());
  for (const id of ids) {
    const c = { stats: evenStats(7), traits: [] },
      rows = numbers.withTrait(c, id);
    assert.ok(rows.some(r => r.good) && rows.some(r => !r.good), id);
    assert.ok(rows.length <= 5, `${id}: ${rows.length} lines to read`);
    for (const line of says(id)) assert.match(line, /^[\d.]+% \w/);
  }
});

test('every point in every stat visibly does something, and never harm', () => {
  for (const stat of Object.keys(STATS))
    for (let n = 1; n < 10; n++) {
      const rows = numbers.nextPoint({ stats: { ...evenStats(5), [stat]: n }, traits: [] }, stat);
      assert.equal(rows[0]?.key, numbers.MAIN[stat], `${stat} ${n}`);
      for (const r of rows) assert.ok(r.good, `${stat} ${n}: ${r.label}`);
    }
});

test('the numbers on the screen are what happens on court', () => {
  for (const n of [2, 6, 10]) {
    const g = new Game({ level: LEVELS.Club, rng: seeded(3), stats: [evenStats(n)] }),
      p = g.players[0];
    let off = 0;
    for (let i = 0; i < 1500; i++) {
      g.launch(p, { x: 0, y: 2.4, z: 4.5 }, { x: 0, z: -5.8 }, { kind: 'loft', elev: 0.75 }, 0.85, 'Clear', 0.3, 0);
      off += Math.hypot(g.traj.land.x, g.traj.land.z + 5.8) / 15;
      g.events.length = 0;
    }
    const said = parseFloat(numbers.number('miss', evenStats(n), []));
    assert.ok(Math.abs(off - said) < 4, `misses by ${off.toFixed(0)} cm, says ${said}`);
    assert.ok(Math.abs(2000 * p.perfect - parseFloat(numbers.number('green', evenStats(n), []))) < 1);
  }
});

test('offered from your three best stats, and only what you do not have', () => {
  const c = career.newCareer({ seed: 2 });
  Object.assign(c.stats, { smash: 5, jump: 5, stamina: 4, speed: 3, footwork: 3, control: 2, timing: 3 });
  assert.deepEqual(career.offered(c), ['flyer', 'heavy', 'engine']);
  c.queue = [career.offer(false)];
  assert.equal(career.advance(c).t, 'trait', 'cannot be skipped');
  assert.equal(career.takeTrait(c, 'sharp'), false);
  assert.ok(career.takeTrait(c, 'heavy'));
  assert.equal(career.takeTrait(c, 'flyer'), false, 'one for each checkpoint');
  assert.deepEqual(career.offered(c, 2), ['flyer', 'engine']);
  assert.equal(career.playerLook(c).play, 'smasher');
});

test('a career ends with three, however it goes, and can change one once', () => {
  for (const p of [0.1, 0.9])
    for (let seed = 1; seed <= 6; seed++) {
      const { c } = run(seed, { play: (s, rng) => tossMatch(s, rng, p) });
      assert.equal(new Set(c.traits).size, 3, `${c.traits}`);
      const [first] = c.traits,
        [other] = career.offered(c);
      assert.equal(career.swapTrait(c, first, first), false);
      assert.ok(career.swapTrait(c, first, other));
      assert.equal(career.swapTrait(c, other, first), false, 'once');
    }
});

test('an older career keeps what it has and picks the traits it has earned', () => {
  const c = career.newCareer({ seed: 9 });
  career.jumpTo(c, 5, 40);
  for (const k of Object.keys(STATS)) c.stats[k] = 9;
  delete c.traits;
  delete c.swapped;
  const back = career.restore(JSON.parse(JSON.stringify(c)));
  assert.equal(career.spent(back), 63, 'nothing is taken away');
  assert.equal(career.pace(back, 'smash'), 0);
  for (let n = 0; n < 3; n++) assert.ok(career.takeTrait(back, career.offered(back)[0]));
  assert.notEqual(career.current(back).t, 'trait');
  assert.deepEqual(career.restore(JSON.parse(JSON.stringify(back))).traits, back.traits);
  back.traits = ['heavy', 'heavy', 'cheat', 'wall', 'sharp', 'engine'];
  assert.deepEqual(career.restore(JSON.parse(JSON.stringify(back))).traits, ['heavy', 'wall', 'sharp']);
});

test('traits never slow the answer to the controls, and leave standard players alone', () => {
  for (const id of ids) {
    const can = abilities(evenStats(), [id]);
    assert.ok(can.speed >= 0.97 && can.start >= 1, id);
  }
  assert.ok(Object.values(abilities(evenStats(), [])).every(v => v === 1));
});
