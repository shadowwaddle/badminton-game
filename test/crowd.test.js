import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { reaction, setHall, hallNow, company, WAYS_OF } from '../src/crowd.js';
import { seeded } from '../tools/simulate.js';

const KINDS = ['smash', 'kept', 'save', 'rally', 'point', 'error', 'wait', 'won', 'lost'],
  hall = (crowd, importance = 0) => ({ crowd, importance }),
  many = (kind, where, v = null, n = 300) => {
    const dice = seeded(3),
      past = {};
    return Array.from({ length: n }, () => reaction(kind, v ?? dice(), where, dice() < 0.5, dice, past));
  },
  loud = list => list.flat().reduce((a, [name, x]) => a + (name === 'hush' ? 0 : x), 0) / list.length;

test('an empty hall is silent, whatever happens', () => {
  for (const kind of KINDS) assert.deepEqual(many(kind, hall(0)).flat(), [], kind);
});
test('a small local match has hands and nothing else, and only when a rally is over or saved', () => {
  for (const crowd of [0.12, 0.35, 0.55]) {
    for (const kind of KINDS)
      for (const [name] of many(kind, hall(crowd, 0.6)).flat()) assert.match(name, /^claps\.(handful|few)$/, kind);
    for (const kind of ['smash', 'kept', 'rally', 'wait']) assert.equal(many(kind, hall(crowd)).flat().length, 0, kind);
    assert.ok(
      many('point', hall(crowd)).every(l => l.length),
      'every good point is clapped',
    );
  }
  assert.ok(loud(many('point', hall(0.5))) > loud(many('point', hall(0.12))));
});
test('only a big hall calls out, and nobody ever groans at a mistake', () => {
  const all = KINDS.flatMap(k => many(k, hall(0.9, 2)).flat());
  for (const what of ['oh.many', 'roar.many', 'gasp.many', 'drums', 'stomp'])
    assert.ok(
      all.some(([n]) => n === what),
      what,
    );
  for (const [name] of many('error', hall(0.9, 2)).flat()) assert.match(name, /^claps/);
  assert.ok(loud(many('point', hall(0.9), 1)) > 1.5 * loud(many('point', hall(0.5), 1)));
  assert.ok(loud(many('smash', hall(0.9), 1)) > 1.3 * loud(many('smash', hall(0.9), 0.2)));
});
test('no reaction comes twice in the same way', () => {
  for (const [who, kinds] of Object.entries(WAYS_OF))
    for (const kind in kinds) {
      const dice = seeded(11),
        past = {},
        seen = [];
      for (let i = 0; i < 300; i++) {
        for (const [name, x, delay, speed] of reaction(
          kind,
          dice(),
          hall(who === 'big' ? 0.9 : 0.4),
          dice() < 0.5,
          dice,
          past,
        ))
          assert.ok(x >= 0 && delay >= 0 && speed > 0.5, `${kind}: ${name}`);
        seen.push(past[`${who} ${kind}`].at(-1));
      }
      for (let i = 1; i < seen.length; i++) assert.ok(seen[i] !== seen[i - 1], `${who} ${kind}: ${seen[i]} twice`);
    }
});
test('nothing in the crowd is made from a tone, which would buzz', () => {
  assert.doesNotMatch(
    readFileSync(new URL('../src/crowd.js', import.meta.url), 'utf8'),
    /createOscillator|PeriodicWave/,
  );
});
test('without a match of its own the hall is an ordinary club', () => {
  setHall({ crowd: 0.9, importance: 2, kind: 'world' });
  assert.equal(company(hallNow()), 'big');
  setHall(null);
  assert.equal(company(hallNow()), 'local');
});
