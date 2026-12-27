import test from 'node:test';
import assert from 'node:assert/strict';
import { reaction, setHall, hallNow, WAYS_OF } from '../src/crowd.js';
import { seeded } from '../tools/simulate.js';

const sum = l => l.reduce((a, [name, loud]) => a + (name === 'hush' ? 0 : loud), 0),
  names = l => [...new Set(l.map(([n]) => n.split('.')[0]))].sort().join(),
  // how loud a reaction is on average, over every way there is to have it
  usual = (kind, v, hall, mine = true) => {
    const dice = seeded(3),
      past = {};
    let all = 0;
    for (let i = 0; i < 400; i++) all += sum(reaction(kind, v, hall, mine, dice, past));
    return all / 400;
  };
const school = { crowd: 0.18, importance: 0 },
  world = { crowd: 0.9, importance: 2 };

test('a bigger hall and a harder smash are both louder', () => {
  assert.ok(usual('smash', 1, world) > 1.4 * usual('smash', 1, school));
  assert.ok(usual('smash', 1, world) > 1.3 * usual('smash', 0.2, world));
  assert.ok(usual('point', 1, world) > 1.5 * usual('point', 0.2, world));
  for (let i = 0; i < 200; i++)
    assert.ok(
      !reaction('smash', 1, school).some(([n]) => /stomp|drums|sticks/.test(n)),
      'nobody stomps in a school gym',
    );
});

test('no two smashes in a row, nor three, get the same answer', () => {
  for (const kind in WAYS_OF)
    for (const hall of [school, world]) {
      const dice = seeded(11),
        past = {},
        seen = [];
      for (let i = 0; i < 300; i++) {
        const parts = reaction(kind, dice(), hall, dice() < 0.5, dice, past);
        for (const [name, loud, delay, speed] of parts)
          assert.ok(
            typeof name === 'string' && loud >= 0 && delay >= 0 && speed > 0.5,
            `${kind}: ${name} ${loud} ${delay} ${speed}`,
          );
        seen.push(past[kind].at(-1));
      }
      for (let i = 2; i < seen.length; i++) assert.ok(seen[i] !== seen[i - 1], `${kind}: ${seen[i]} twice`);
      assert.ok(new Set(seen).size >= Math.min(4, WAYS_OF[kind].length - 1), `${kind}: only ${[...new Set(seen)]}`);
    }
  const dice = seeded(4),
    past = {},
    sounds = Array.from({ length: 40 }, () => names(reaction('smash', 0.8, world, true, dice, past)));
  assert.ok(new Set(sounds).size >= 6, `${[...new Set(sounds)]}`);
});

test('without a match of its own the hall is an ordinary club', () => {
  setHall({ crowd: 0.9, importance: 2, kind: 'world' });
  assert.equal(hallNow().crowd, 0.9);
  setHall(null);
  assert.deepEqual(hallNow(), { crowd: 0.4, importance: 0, kind: 'club' });
});
