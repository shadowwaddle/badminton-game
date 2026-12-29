// Height: a trade, not a prize; the picture reaches as far as the rules do; and in a career it is chosen once.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as career from '../src/career/index.js';
import { HEIGHTS, ORDER, sizeOf, reachOf, guardOf, taller, inFeet } from '../src/heights.js';
import { abilities, evenStats } from '../src/stats.js';
import { tidyLook, randomLook } from '../src/looks.js';
import { Game, REACH } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { makePose, LATE } from '../src/character.js';
import { cleanEvent } from '../src/online/protocol.js';
import { seeded } from '../tools/simulate.js';

test('taller reaches further and hits harder, shorter is quicker, and medium is what the game always was', () => {
  const can = ORDER.map(h => abilities(evenStats(), [], h));
  for (let i = 1; i < can.length; i++) {
    assert.ok(can[i].arm > can[i - 1].arm && can[i].power >= can[i - 1].power, ORDER[i]);
    assert.ok(can[i].speed < can[i - 1].speed && can[i].start < can[i - 1].start, ORDER[i]);
  }
  assert.ok(can[0].power < can[2].power && can[2].power < can[4].power);
  assert.deepEqual(abilities(evenStats(), [], 'medium'), abilities(evenStats()));
  assert.deepEqual(abilities(evenStats(), [], 'constructor'), abilities(evenStats()));
  for (const h of Object.values(HEIGHTS)) assert.ok(Object.values(h.stats).every(v => Math.abs(v) <= 1.5));
  assert.ok(ORDER.every(h => reachOf(h) >= 1 && reachOf(h) <= 10));
  assert.equal(inFeet(183), `6'0"`);
});

test('at both ends of the scale height still counts', () => {
  for (const n of [1, 10]) {
    const [a, b] = ['short', 'towering'].map(h => abilities(evenStats(n), [], h));
    assert.ok(a.speed > b.speed && a.power < b.power, `all ${n}`);
  }
});

test('a fast smash is easier for a short one to keep out, a slow one is no different', () => {
  const g = new Game({ level: LEVELS.Club, heights: ['short', 'towering'] }),
    [short, tall] = g.players,
    from = (hitter, name, kmh) => ((g.hitter = hitter), (g.last = { name, kmh }));
  from(1, 'Jump smash', 340);
  assert.ok(g.pace(short) > short.speed * 1.15);
  assert.ok(Math.abs(g.reach(short) - REACH) < 1e-9, 'as wide as a medium one, never wider');
  from(0, 'Smash', 340);
  assert.ok(g.pace(tall) < tall.speed && g.reach(tall) < REACH * tall.can.arm);
  assert.equal(g.pace(short), short.speed, 'your own smash changes nothing for you');
  from(1, 'Smash', 215);
  assert.equal(g.guard(short), 1);
  from(1, 'Clear', 340);
  assert.equal(g.guard(short), 1);
  assert.deepEqual(
    ORDER.map(guardOf),
    [...ORDER.map(guardOf)].sort((a, b) => b - a),
  );
  assert.equal(guardOf('medium'), 6);
});

test('short ones can jump about: it costs them far less', () => {
  const cost = ORDER.map(h => abilities(evenStats(), [], h)).map(a => [a.tire * a.legs, a.tire * a.spurt, 1 / a.leap]);
  for (const i of [0, 1, 2]) {
    assert.ok(cost[0][i] < cost[1][i] && cost[1][i] < cost[2][i]);
    assert.equal(cost[2][i], 1);
  }
  assert.ok(cost[0][0] < 0.62, 'a jump for a short one');
});

test('the rules give long arms their reach', () => {
  const g = new Game({ level: LEVELS.Club, heights: ['short', 'towering'] });
  assert.ok(Math.abs(g.reach(g.players[0]) - REACH * (160 / 176)) < 1e-9);
  assert.ok(Math.abs(g.reach(g.players[1]) - REACH * (192 / 176)) < 1e-9);
});

test('at every height the strings meet the shuttle and standing feet stay put', () => {
  for (const [height, hand] of [
    ['short', 1],
    ['towering', 1],
    ['towering', -1],
  ]) {
    const misses = [];
    let slid = 0,
      frames = 0;
    // three matches: in a single one, a handful of shots from behind the back can be a tenth of them all
    for (const seed of [9, 10, 11]) {
      const g = new Game({
          level: LEVELS.County,
          cpu: [true, true],
          rng: seeded(seed),
          heights: [height, height],
        }),
        memo = [{}, {}],
        was = [];
      for (const p of g.players) p.hand = hand;
      for (let i = 0; i < 120 * 90; i++) {
        g.step(1 / 120);
        g.events.length = 0;
        if (i % 2) continue;
        g.players.forEach((p, k) => {
          const q = Object.create(p);
          q.size = sizeOf(height);
          const pose = makePose(q, g, memo[k], 1 / 60),
            real = v => v.clone().multiplyScalar(pose.size),
            sw = p.swing;
          if (sw?.pt && !sw.serve && Math.abs(g.now - sw.at - LATE) < 0.009)
            misses.push(
              real(pose.hands[pose.lefty ? 0 : 1].clone().addScaledVector(pose.racket, 0.55)).distanceTo(sw.pt),
            );
          const feet = pose.feet.map(real);
          assert.ok(
            Math.hypot(pose.hip.x * pose.size - p.x, pose.hip.z * pose.size - p.z) < 1.3,
            'the body is where the rules say',
          );
          if (was[k] && g.phase === 'rally' && p.y <= 0) {
            frames++;
            // one foot at least is still, or both are off the floor
            if (Math.min(...feet.map((f, n) => (f.y > 0.09 ? 0 : f.distanceTo(was[k][n])))) > 0.05) slid++;
          }
          was[k] = feet;
        });
      }
    }
    misses.sort((a, b) => a - b);
    assert.ok(misses.length > 75, `${misses.length} hits`);
    assert.ok(misses[Math.floor(misses.length * 0.9)] < 0.12, `${height}: ${misses[Math.floor(misses.length * 0.9)]}`);
    assert.ok(slid / frames < 0.06, `${height}: feet slid in ${slid} of ${frames} frames`);
  }
});

test('a career keeps the height it began with, and an old one may choose once', () => {
  const c = career.newCareer({ seed: 3, look: { height: 'tall' } });
  assert.ok(career.grown(c));
  assert.equal(c.look.height, 'tall');
  const old = JSON.parse(JSON.stringify(career.newCareer({ seed: 3 })));
  delete old.look.height;
  delete old.grown;
  const back = career.restore(old);
  assert.equal(back.look.height, 'medium');
  assert.ok(!career.grown(back));
  back.look.height = 'short';
  assert.ok(career.grown(career.restore(JSON.parse(JSON.stringify(back)))));
});

test('in a career both heights go on court, and people say something about it', () => {
  const said = new Set();
  for (let seed = 1; seed <= 40; seed++) {
    const c = career.newCareer({ seed, look: { height: seed % 2 ? 'towering' : 'short' } });
    career.editor.goTo(c, '4', seed % 8);
    career.editor.toMatch(c);
    const s = career.matchSetup(c);
    assert.deepEqual(s.options.heights, [c.look.height, s.foe.look.height]);
    assert.equal(!!career.talk.heightTip(c, s), taller(s.foe.look.height, 'medium') !== 0);
    said.add(career.talk.before(c, s));
  }
  assert.ok(said.size > 5);
  assert.equal(new Set(Object.values(career.RIVALS).map(r => r.look.height)).size >= 4, true);
});

test('a height is one of the five, from an old save or another phone too', () => {
  for (const height of [undefined, 'giant', 7, '__proto__']) assert.equal(tidyLook({ height }).height, 'medium');
  const seen = new Set(Array.from({ length: 300 }, (_, i) => randomLook(seeded(i)).height));
  assert.equal(seen.size, ORDER.length);
  const start = {
    k: 'start',
    match: 1,
    target: 11,
    server: 0,
    styles: ['wall', 'wall'],
    heights: ['tall', 'toString'],
  };
  assert.deepEqual(cleanEvent(start).heights, ['tall', 'medium']);
  assert.equal(cleanEvent({ ...start, heights: undefined }), null);
});
