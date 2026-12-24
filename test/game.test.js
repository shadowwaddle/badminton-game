import { LEVELS } from '../src/ai.js';
import { Game } from '../src/game.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { solveShot, fly, COURT, trajectory, velocity } from '../src/physics.js';

test('shuttle slows sharply', () => {
  const tr = trajectory({ x: 0, y: 2.6, z: 5 }, { x: 0, y: -8, z: -69 }, 0);
  const at = i => Math.hypot(tr.pts[i + 1].z - tr.pts[i].z, tr.pts[i + 1].y - tr.pts[i].y) * 120;
  assert.ok(at(24) < at(0) * 0.45, `${at(0)} -> ${at(24)}`);
});

test('solved shots clear the net and land on target', () => {
  const cases = [
    [{ x: 1, y: 2.6, z: 5.5 }, { x: -2, z: -6 }, { kind: 'loft', elev: 0.8 }, 0.3],
    [{ x: 1, y: 2.6, z: 5.5 }, { x: 0, z: -1.4 }, { kind: 'flat' }, 0.07],
    [{ x: 0, y: 0.5, z: 1 }, { x: 0, z: -0.7 }, { kind: 'flat' }, 0.07],
    [{ x: 0, y: 2.6, z: 4 }, { x: 2, z: -4.3 }, { kind: 'smash', speed: 75 }, 0.06],
  ];
  for (const [p, t, style, m] of cases) {
    const s = solveShot(p, t, style, m),
      tr = trajectory(p, velocity(p, t, s.speed, s.elev), 0);
    assert.equal(tr.net, null);
    assert.ok(Math.abs(tr.land.z - t.z) < 0.15, `${tr.land.z} vs ${t.z}`);
  }
});

test('between points nobody teleports, a shuttle hit miles wide is still fetched, and the next rally starts', () => {
  for (const spot of [
    { x: 5.4, z: 6 },
    { x: -5.8, z: 7.9 },
    { x: 0, z: 0.06 },
    { x: 1, z: -5 },
    { x: -2, z: 3 },
  ])
    for (const winner of [0, 1]) {
      const g = new Game({ level: LEVELS.Club, cpu: [false, true], rng: () => 0.4 });
      g.phase = 'rally';
      g.hitter = winner;
      g.shots = 3;
      g.players[0].x = -2;
      g.award(winner, 'Smash', true, spot);
      let was = g.players.map(p => [p.x, p.z]),
        shuttle = g.shuttle(),
        t = 0;
      while (g.phase === 'point' && t < 14) {
        g.step(1 / 120, {});
        t += 1 / 120;
        const s = g.shuttle();
        assert.ok(Math.hypot(s.x - shuttle.x, s.y - shuttle.y, s.z - shuttle.z) < 0.25);
        shuttle = s;
        g.players.forEach((p, i) => {
          assert.ok(Math.hypot(p.x - was[i][0], p.z - was[i][1]) < 0.1);
          was[i] = [p.x, p.z];
        });
      }
      assert.equal(g.phase, 'serve');
      assert.ok(t < 12, `${t}`);
      assert.equal(g.server, winner);
    }
});

test('the game runs at the same speed at every level; only the opponent changes', () => {
  for (const l of Object.values(LEVELS)) assert.ok(!('pace' in l));
});
