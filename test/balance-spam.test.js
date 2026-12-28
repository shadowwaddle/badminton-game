// A big smash is a weapon, not the whole game: from the national circuit on, opponents learn what always comes. tools/spam.js has the full report.
import test from 'node:test';
import assert from 'node:assert/strict';
import { trial } from '../tools/spam.js';

const share = r => r.for / r.points;
for (const ch of [4, 5])
  test(`chapter ${ch}: smashing everything does not beat playing badminton`, () => {
    const all = trial({ ch, games: 16, spam: true }),
      mixed = trial({ ch, games: 16, spam: false });
    // 56% over many games; sixteen of them are two points out either way by luck alone
    assert.ok(share(all) < 0.6, `smashing everything won ${(share(all) * 100).toFixed(0)}% of points`);
    assert.ok(share(all) < share(mixed), 'mixing the shots pays');
    assert.ok(all.ace / all.smashes > 0.1, 'a smash still wins points');
    assert.ok(mixed.ace / mixed.smashes > 0.28, 'and one they did not expect wins plenty');
  });
