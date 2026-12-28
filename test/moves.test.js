// What a player has not learned yet, they cannot do; without a list everything is as it always was.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, MOVES } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { seeded } from '../tools/simulate.js';

function watch(moves, seed) {
  const g = new Game({
      level: LEVELS.Elite,
      cpu: [true, true],
      rng: seeded(seed),
      target: 7,
      win: 1,
      moves: [moves, moves],
    }),
    seen = { jump: 0, dive: 0, charge: 0, held: 0, round: 0, rush: 0, hits: 0 };
  for (let i = 0; i < 120 * 60 * 12 && g.phase !== 'over'; i++) {
    g.step(1 / 120);
    if (g.players.some(p => p.rushFor)) seen.rush++;
    for (const e of g.events.splice(0)) {
      if (e.type in seen) seen[e.type]++;
      if (e.type === 'hit') {
        seen.hits++;
        if (/^Held/.test(e.name)) seen.held++;
        if (/round-the-head/i.test(e.name)) seen.round++;
      }
    }
  }
  return { ...seen, over: g.phase === 'over', score: g.score.join(), games: g.games.join() };
}
test('without any moves nobody jumps, dives, holds, runs in or goes round the head, and the match still ends', () => {
  const s = watch([], 5);
  assert.ok(s.over && s.hits > 30);
  for (const k of ['jump', 'dive', 'charge', 'held', 'round', 'rush']) assert.equal(s[k], 0, k);
});
test('a full list is the same match as no list', () => {
  assert.deepEqual(watch(MOVES, 7), watch(null, 7));
  assert.ok(watch(null, 7).jump > 0);
});
