import test from 'node:test';
import assert from 'node:assert/strict';
import { STATS, evenStats, abilities } from '../src/stats.js';
import { load, write, VERSION } from '../src/save.js';
import { simulate } from '../tools/simulate.js';

test('a standard player is exactly the player the rules were tuned for', () => {
  for (const [k, v] of Object.entries(abilities(evenStats()))) assert.equal(v, 1, k);
  assert.deepEqual(abilities(), abilities(evenStats()));
});

test('every step up in a stat changes something, always in the same direction', () => {
  for (const stat of Object.keys(STATS)) {
    const at = n => Object.values(abilities({ ...evenStats(), [stat]: n }));
    for (let n = 3; n <= 10; n++)
      at(n).forEach((v, i) => {
        const now = v - at(n - 1)[i],
          before = at(n - 1)[i] - at(n - 2)[i];
        assert.ok(now * before >= 0, `${stat} at ${n}`);
      });
    assert.notDeepEqual(at(1), at(10), stat);
  }
});

test('a much stronger player wins most points from either side of the net', () => {
  const won = [0, 0];
  for (const flip of [0, 1]) {
    const pair = [evenStats(9), evenStats(3)],
      r = simulate('County', [1, 2], flip ? pair.reverse() : pair, 11);
    won[0] += r.points[flip];
    won[1] += r.points[1 - flip];
  }
  assert.ok(won[0] > won[1] * 1.8, `${won}`);
});

const disk = (data = {}) => ({ data, getItem: k => data[k] ?? null, setItem: (k, v) => (data[k] = v) });
test('saves come back as they went in, and old settings are carried over', () => {
  const d = disk({ feather: '{"level":"Elite"}', 'feather-quality': '[2,5]' }),
    s = load(d);
  assert.equal(s.version, VERSION);
  assert.deepEqual([s.settings.level, s.settings.points, s.quality], ['Elite', '11', [2, 5]]);
  s.settings.points = '21';
  assert.ok(write(d, s));
  assert.deepEqual(load(d), s);
});
test('a broken or refused save never stops the game', () => {
  assert.equal(load(disk({ 'feather-save': '{oops' })).settings.level, 'Club');
  assert.equal(
    write(
      {
        setItem() {
          throw new Error('full');
        },
      },
      {},
    ),
    false,
  );
});
