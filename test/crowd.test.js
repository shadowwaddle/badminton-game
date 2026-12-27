import test from 'node:test';
import assert from 'node:assert/strict';
import { reaction, setHall, hallNow } from '../src/crowd.js';

const mid = () => 0.5,
  sum = l => l.reduce((a, [, loud]) => a + loud, 0),
  names = l => new Set(l.map(([n]) => n.split('.')[0]));

test('a bigger hall and a harder smash are both louder', () => {
  const school = { crowd: 0.18, importance: 0 },
    world = { crowd: 0.9, importance: 2 };
  assert.ok(sum(reaction('smash', 1, world, true, mid)) > 1.4 * sum(reaction('smash', 1, school, true, mid)));
  assert.ok(sum(reaction('smash', 1, world, true, mid)) > 1.7 * sum(reaction('smash', 0.2, world, true, mid)));
  assert.ok(!reaction('smash', 1, school, true, mid).some(([n]) => n === 'stomp'), 'nobody stomps in a school gym');
});

test('the crowd reacts differently to different things, not only louder', () => {
  const hall = { crowd: 0.8, importance: 1 },
    seen = ['smash', 'save', 'rally', 'point', 'error', 'won', 'lost'].map(k => [
      ...names(reaction(k, 0.65, hall, true, mid)),
    ]);
  assert.equal(new Set(seen.map(s => s.sort().join())).size, seen.length);
  assert.notDeepEqual(names(reaction('point', 0.9, hall, true, mid)), names(reaction('point', 0.9, hall, false, mid)));
  assert.ok(names(reaction('point', 0.95, hall, true, mid)).size > names(reaction('point', 0.1, hall, true, mid)).size);
});

test('without a match of its own the hall is an ordinary club', () => {
  setHall({ crowd: 0.9, importance: 2, kind: 'world' });
  assert.equal(hallNow().crowd, 0.9);
  setHall(null);
  assert.deepEqual(hallNow(), { crowd: 0.4, importance: 0, kind: 'club' });
});
