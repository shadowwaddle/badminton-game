import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { makePose } from '../src/character.js';
import { seeded } from '../tools/simulate.js';

test('a frame with a strange length never breaks a body', () => {
  const g = new Game({ level: LEVELS.Club, cpu: [true, true], rng: seeded(4) }),
    memo = [{}, {}],
    lengths = [1 / 60, 0, -0.4, 0.05];
  for (let i = 0; i < 120 * 30; i++) {
    g.step(1 / 120);
    g.events.length = 0;
    if (i % 3) continue;
    g.players.forEach((p, k) => {
      const pose = makePose(Object.create(p), g, memo[k], lengths[(i / 3) % 4]);
      for (const joint of [...pose.elbows, ...pose.knees, pose.hip])
        assert.ok(Number.isFinite(joint.x + joint.y + joint.z));
    });
  }
});
