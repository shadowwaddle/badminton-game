// Fair in play, not only on paper: the computer plays every style against every other one.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { seeded } from '../tools/simulate.js';
import { STYLES, statsOf } from '../src/online/styles.js';

test('no online style runs away with it', () => {
  const ids = Object.keys(STYLES),
    won = Object.fromEntries(ids.map(k => [k, [0, 0]]));
  let seed = 1;
  for (const a of ids)
    for (const b of ids)
      for (let n = 0; a !== b && n < 2; n++) {
        const g = new Game({
          level: LEVELS.County,
          cpu: [true, true],
          rng: seeded(seed++),
          target: 11,
          win: 1,
          stats: [statsOf(a), statsOf(b)],
        });
        while (g.phase !== 'over') {
          g.step(1 / 120);
          g.events.length = 0;
        }
        for (const [k, i] of [
          [a, 0],
          [b, 1],
        ]) {
          won[k][0] += g.score[i];
          won[k][1] += g.score[0] + g.score[1];
        }
      }
  for (const k of ids) {
    const share = won[k][0] / won[k][1];
    assert.ok(share > 0.4 && share < 0.6, `${k} won ${(share * 100).toFixed(0)}% of points`);
  }
});
