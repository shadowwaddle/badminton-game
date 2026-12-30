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
test('without any moves nobody jumps, dives, holds or runs in, and the match still ends', () => {
  const s = watch([], 5);
  assert.ok(s.over && s.hits > 30);
  for (const k of ['jump', 'dive', 'charge', 'held', 'rush']) assert.equal(s[k], 0, k);
});
test('a full list is the same match as no list', () => {
  assert.deepEqual(watch(MOVES, 7), watch(null, 7));
  assert.ok(watch(null, 7).jump > 0);
});

test('nobody has to learn to take a high one in the middle as a forehand; the backhand is for when there is no time', () => {
  for (const moves of [[], ['round']]) {
    const g = new Game({ level: LEVELS.Beginner, cpu: [false, false], rng: () => 0.5, moves: [moves, moves] }),
      p = g.players[0];
    const way = (left, away) => {
      g.phase = 'rally';
      p.reset(0, 5);
      p.way = null;
      g.hitter = 1;
      g.traj = { pts: [] };
      g.contact = () => ({ t: g.now + left, pt: { x: -away * p.side, y: 2.4, z: p.z } });
      g.intend(p);
      return !!p.way?.back;
    };
    assert.equal(way(0.9, 0.2), false);
    assert.equal(way(0.6, 0.4), false);
    assert.equal(way(0.9, 0.8), false);
    assert.equal(way(0.35, 1.5), true);
  }
});

test('a high backhand is only a drop for whoever has not learned more', () => {
  for (const [moves, name] of [
    [['round'], /drop/i],
    [['backhand'], /clear/i],
    [null, /clear/i],
  ]) {
    const g = new Game({ level: LEVELS.Club, cpu: [false, false], rng: () => 0.5, moves: [moves, moves] }),
      p = g.players[0];
    g.newRally();
    g.phase = 'rally';
    g.launch(g.players[1], { x: 0, y: 1.2, z: -3 }, { x: -1.5, z: 6 }, { kind: 'loft', elev: 0.8 }, 1, 'Clear', 0.1, 0);
    const pt = g.traj.pts.find(q => q.z > 4.5 && q.y < 2.4);
    p.x = pt.x + 0.5;
    p.z = pt.z + 0.4;
    g.now = pt.t;
    p.swing = { from: g.now - 0.3, at: g.now, pt, stroke: 'high backhand' };
    p.pending = { at: g.now, key: 'clear', charge: 1, err: 0, aim: { x: 0, y: 0 } };
    g.strike(p);
    assert.match(g.last.name, name, `${moves}: ${g.last.name}`);
    assert.match(g.last.name, /backhand/i);
  }
});

test('between round the head and a backhand they change their mind once at most, or the body would twitch', () => {
  const g = new Game({ level: LEVELS.Club, cpu: [false, false], rng: () => 0.5 }),
    p = g.players[0],
    seen = [];
  g.phase = 'rally';
  p.reset(0, 4);
  g.hitter = 1;
  g.traj = { pts: [] };
  for (let i = 0; i < 12; i++) {
    g.contact = () => ({ t: g.now + 0.6, pt: { x: (i % 2 ? -0.2 : -3) * p.side, y: 2.4, z: p.z } });
    g.intend(p);
    seen.push(p.way.back);
  }
  assert.equal(seen.filter((b, i) => i && b !== seen[i - 1]).length, 1);
});

test('a backhand clear that is only just learned is shorter and wilder, and somebody can be told to play to it', () => {
  const deep = k => {
    let sum = 0;
    for (let i = 0; i < 40; i++) {
      const g = new Game({
        level: LEVELS.Club,
        cpu: [false, false],
        rng: seeded(i + 1),
        moves: [['round', 'backhand'], null],
        knacks: [k === null ? {} : { backhand: { k, way: 'high' } }],
      });
      const p = g.players[0];
      p.reset(-1.6, 5.4);
      g.phase = 'rally';
      g.hitter = 1;
      g.traj = { pts: [-1, 0, 1].map(j => ({ t: g.now + j, x: -1.9, y: 2.2, z: 5.6 })) };
      p.swing = { stroke: 'high backhand' };
      p.pending = { charge: 1, err: 0, aim: { x: 0, y: 0 }, at: g.now, key: 'clear' };
      g.strike(p);
      assert.equal(p.shown, 1);
      sum += -g.traj.land.z;
    }
    return sum / 40;
  };
  assert.ok(deep(1) > deep(0.1) + 0.3);
  const g = new Game({ level: { ...LEVELS.Club, corner: 1 }, cpu: [true, true], rng: seeded(3) });
  let left = 0,
    all = 0;
  for (let i = 0; i < 120 * 90 && g.phase !== 'over'; i++) {
    g.step(1 / 120);
    for (const e of g.events.splice(0))
      if (e.type === 'hit' && e.player === 1 && g.shots > 2 && Math.abs(g.traj.land.z) > 4) {
        all++;
        left += g.traj.land.x < 0;
      }
  }
  assert.ok(all > 5 && left / all > 0.8, `${left} of ${all}`);
});

test('a backhand from the back corner is only for whoever is beaten to it: in time they go round the head', () => {
  const way = z => {
    const g = new Game({ level: LEVELS.County, cpu: [false, false], rng: () => 0.5 }),
      p = g.players[0];
    g.phase = 'rally';
    g.launch(
      g.players[1],
      { x: 0.5, y: 1.2, z: -3.2 },
      { x: -1.7, z: 6.3 },
      { kind: 'loft', elev: 0.6 },
      1,
      'Lift',
      0.15,
      0,
    );
    p.reset(z > 4 ? -1 : 0.4, z);
    g.step(1 / 120);
    return p.way;
  };
  assert.ok(way(1.8)?.late, 'caught at the net');
  assert.ok(!way(5)?.back, 'there already');
});

test('a net shot spins only for whoever was taught it, and it is harder to answer', () => {
  const at = knack => {
    const g = new Game({ level: LEVELS.Club, rng: () => 0.5, knacks: [knack, {}], cpu: [false, false] });
    const p = g.players[0];
    g.phase = 'rally';
    g.launch(g.players[1], { x: 0, y: 1.4, z: -2 }, { x: 0.4, z: 1.2 }, { kind: 'loft', elev: 0.7 }, 1, 'Lift', 0.3, 0);
    Object.assign(p, { x: 0, z: 1.9 });
    g.press(p, 'drop');
    for (let i = 0; i < 240 && g.hitter === 1; i++) {
      const c = g.contact(p);
      if (p.key && c && g.now >= c.t - 0.01) g.release(p);
      g.step(1 / 120, {});
    }
    return g;
  };
  const plain = at({}),
    spun = at({ spin: { k: 0.5 } });
  assert.match(plain.last.name, /^(Backhand n|N)et shot$/);
  assert.match(spun.last.name, /^Spinning/);
  assert.ok(spun.sting < plain.sting);
});
