import test from 'node:test';
import assert from 'node:assert/strict';
import * as career from '../src/career/index.js';
import { playMatch } from '../tools/ladder.js';
import { seeded } from '../tools/simulate.js';

// Short checks of what tools/ladder.js measures in full.
test('a freshman can win at school, and does not always', () => {
  const rng = seeded(11);
  let won = 0;
  for (let seed = 1; seed <= 20; seed++) {
    const c = career.newCareer({ seed });
    while (career.current(c).t !== 'match') {
      const item = career.current(c);
      if (item.t === 'event') career.decide(c, item.id, 0);
      career.advance(c);
    }
    if (playMatch(career.matchSetup(c), rng).won) won++;
  }
  assert.ok(won >= 8 && won <= 18, `${won} of 20`);
});

test('one maxed stat and nothing else does not rule the world tour', () => {
  for (const stat of ['speed', 'control']) {
    const rng = seeded(99),
      c = career.newCareer({ seed: 4 });
    c.stats[stat] = 10;
    career.jumpTo(c, 5, 40);
    let won = 0;
    while (career.current(c).t !== 'match') career.advance(c);
    const setup = career.matchSetup(c);
    for (let n = 0; n < 6; n++) if (playMatch(setup, rng).won) won++;
    assert.ok(won <= 3, `${stat}: ${won} of 6`);
  }
});
