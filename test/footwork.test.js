import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { trajectory, velocity, solveShot } from '../src/physics.js';

function rally() {
  // a high shuttle on its way to the near player's forehand rear corner
  const g = new Game({ level: LEVELS.Club, rng: () => 0.4 }),
    p = g.players[0];
  g.phase = 'rally';
  g.hitter = 1;
  g.last = { name: 'Clear' };
  p.x = 0;
  p.z = 3.6;
  g.traj = trajectory({ x: 0, y: 1, z: -4 }, { x: 5, y: 26, z: 26 }, g.now);
  return {
    g,
    p,
    run(s, input) {
      for (let i = 0; i < s * 120; i++) g.step(1 / 120, input);
    },
  };
}

test('one tap is one step, not a glide', () => {
  const { p, g, run } = rally();
  g.tap(p, 'KeyA', -1, 0);
  run(0.5);
  assert.ok(p.x < -0.7 && p.x > -1.25, `moved ${p.x}`);
  const x = p.x;
  run(0.2);
  assert.ok(Math.abs(p.x - x) < 0.01);
});
test('double tap jumps out to a shuttle that is nearly there, at a price', () => {
  const { g, p, run } = rally();
  p.x = 0.9;
  p.z = 4.9;
  while (g.intercept(p, true).t - g.now > 0.45) g.step(1 / 120, {});
  g.tap(p, 'KeyD', 1, 1);
  run(0.08);
  g.tap(p, 'KeyD', 1, 1);
  assert.ok(p.y > 0);
  const legs = p.stamina;
  run(0.2);
  assert.ok(p.y > 0.2);
  assert.ok(legs < 0.92);
});
test('walking backwards is slow, dashing is not', () => {
  const walk = rally(),
    dash = rally();
  for (const r of [walk, dash]) r.p.z = 1.7;
  walk.run(0.35, { x: 0, y: -1 });
  dash.g.explode(dash.p, 0.4, 1);
  dash.run(0.35, {});
  assert.ok(dash.p.z - 1.7 > (walk.p.z - 1.7) * 1.3, `${dash.p.z} v ${walk.p.z}`);
});
test('slow taps do not jump, and spent legs cannot', () => {
  const a = rally();
  a.g.tap(a.p, 'KeyA', -1, 0);
  a.run(0.4);
  a.g.tap(a.p, 'KeyA', -1, 0);
  assert.equal(a.p.y, 0);
  const b = rally();
  b.p.stamina = 0.05;
  b.g.tap(b.p, 'KeyA', -1, 0);
  b.run(0.05);
  b.g.tap(b.p, 'KeyA', -1, 0);
  assert.equal(b.p.y, 0);
});
test('a low, wide shuttle brings a lunge', () => {
  const { g, p, run } = rally();
  g.traj = trajectory({ x: 0, y: 1.9, z: -1 }, { x: 3.5, y: 1.5, z: 8 }, g.now);
  run(0.1);
  g.tap(p, 'KeyD', 1, -1);
  g.tap(p, 'KeyD', 1, -1);
  p.y = 0;
  p.step = null;
  g.startStep(p, { x: 0.7, z: -0.7 });
  assert.equal(p.step.kind, 'lunge');
});
test('holding a direction gives full, even steps', () => {
  const { g, run } = rally();
  g.events.length = 0;
  run(0.6, { x: 0.8, y: -0.6 });
  const n = g.events.filter(e => e.type === 'step' && e.player === 0).length;
  assert.ok(n >= 2 && n <= 4, `${n} steps`);
});
test('a jump on the spot goes up, not away', () => {
  const { g, p, run } = rally();
  assert.ok(g.hop(p));
  run(0.25);
  assert.ok(p.y > 0.3);
  assert.ok(Math.hypot(p.x, p.z - 3.6) < 0.4);
});
test('a swipe at a distant low shuttle dives, and getting up takes time', () => {
  const { g, p, run } = rally();
  p.x = -2;
  g.traj = trajectory({ x: 0, y: 1.6, z: -1 }, { x: 5, y: 2, z: 10 }, g.now);
  g.explode(p, 1, -0.3);
  assert.equal(p.step.kind, 'dive');
  run(0.9, {});
  assert.ok(p.freeAt > g.now - 0.6);
});
test('strokes are told apart', () => {
  const { g, p } = rally(),
    at = (x, y, z, air = 0) => g.stroke(p, { x: p.x + x, y, z: p.z + z }, { x: p.x, z: p.z, y: air });
  assert.equal(at(0.2, 2.5, -0.3), 'forehand');
  assert.equal(at(0.2, 2.7, -0.3, 0.3), 'jump forehand');
  assert.equal(at(-0.3, 2.5, 0), 'round the head');
  assert.equal(at(0.5, 2.2, 0.5), 'late forehand');
  assert.equal(at(-0.6, 2.1, 0.5), 'high backhand');
  assert.equal(at(-0.6, 0.8, -0.4), 'backhand');
});
test('standing still gets stamina back', () => {
  const { p, run } = rally();
  p.stamina = 0.4;
  run(1, {});
  assert.ok(p.stamina > 0.44);
});
const stick = (x, y, mag = 1) => ({ x, y, mag });
test('stick: about three strides across the court, then a drift back to the middle that can be overruled', () => {
  const go = () => {
    const r = rally();
    r.p.x = -2;
    r.g.hitter = 0;
    r.g.traj.end = 99;
    r.g.events.length = 0;
    return r;
  };
  const { g, p, run } = go();
  let n = 0;
  while (p.x < 1.4 && n++ < 400) run(1 / 120, { stick: stick(1, 0) });
  const strides = g.events.filter(e => e.player === 0 && e.type === 'step').length;
  assert.ok(strides >= 3 && strides <= 4, `${strides} strides`);
  run(2, { stick: stick(0, 0, 0) });
  assert.ok(Math.hypot(p.x, p.z - 3.6) < 0.45, `drifted to ${p.x}, ${p.z}`);
  const b = go();
  b.run(0.3, { stick: stick(0, 0, 0) });
  assert.ok(b.p.x > -1.95);
  b.run(0.6, { stick: stick(-1, 0) });
  assert.ok(b.p.x < -2, `${b.p.x}`);
});
test('off the split step a push is a big one, otherwise it is measured, holding just runs, and a light touch walks', () => {
  const go = (mag, split) => {
    const { g, p, run } = rally(),
      flight = () => ({
        pts: [
          { t: g.now, x: 0, y: 3, z: -3 },
          { t: g.now + 99, x: 0, y: 3, z: -3 },
        ],
        land: { x: 0, z: -3 },
        end: g.now + 99,
      });
    p.x = -1.5;
    g.hitter = 0;
    g.last = { name: 'Lift', kmh: 60 };
    g.traj = flight();
    run(0.1, { stick: stick(0, 0, 0) });
    if (split) {
      g.traj = flight();
      g.hitter = 1;
      p.splitAt = -9;
      g.split(p);
    }
    p.ux = p.uz = p.vx = p.vz = 0;
    g.events.length = 0;
    const x = p.x;
    run(0.15, { stick: stick(1, 0, mag) });
    const first = p.x - x;
    run(0.5, { stick: stick(1, 0, mag) });
    return { first, steps: g.events.filter(e => e.type === 'step' && e.player === 0).map(e => !!e.burst) };
  };
  const big = go(1, true),
    full = go(1),
    light = go(0.4);
  assert.ok(big.first > full.first * 1.5, `${big.first} v ${full.first}`);
  assert.ok(full.first > light.first * 2, `${full.first} v ${light.first}`);
  assert.equal(full.steps[0], true);
  assert.ok(full.steps.slice(1).every(b => !b));
  assert.ok(!light.steps.includes(true));
});
test('the hop never delays a push, and turning the stick bursts the new way', () => {
  const { g, p, run } = rally();
  p.splitAt = -9;
  g.split(p);
  const x = p.x;
  run(0.05, { stick: stick(1, 0) });
  assert.ok(p.x > x + 0.06, `${p.x - x}`);
  run(0.2, { stick: stick(1, 0) });
  g.events.length = 0;
  run(0.2, { stick: stick(0, -1) });
  assert.ok(g.events.some(e => e.type === 'step' && e.burst));
});
test('playing a lift at a low shuttle lunges to it if it is close, and not if the feet have not done their work', () => {
  const lift = z => {
    const { g, p, run } = rally();
    p.z = z;
    g.traj = trajectory({ x: 0, y: 1.5, z: -1 }, { x: 3, y: 3.2, z: 3.6 }, g.now);
    g.events.length = 0;
    run(0.15, { stick: stick(0, 0, 0) });
    g.press(p, 'clear');
    assert.equal(p.key, 'clear');
    for (let i = 0; i < 140 && g.hitter === 1 && g.phase === 'rally'; i++) {
      const c = g.contact(p);
      if (p.key && c && g.now >= c.t - 0.01) g.release(p);
      g.step(1 / 120, { stick: stick(0, 0, 0) });
    }
    return {
      hit: g.hitter === 0 && /lift/i.test(g.last.name),
      lunged: g.events.some(e => e.type === 'lunge' && e.player === 0),
    };
  };
  assert.deepEqual(lift(2.5), { hit: true, lunged: true });
  assert.deepEqual(lift(3.2), { hit: false, lunged: false });
});
test('no jump without a swipe; stick back then swipe jumps into the shot', () => {
  for (const [swipe, key, name] of [
    [false, 'smash', /smash/i],
    [true, 'smash', /jump smash/i],
    [true, 'clear', /punch clear/i],
  ]) {
    const { g, p } = rally();
    g.traj = trajectory({ x: 0, y: 1.2, z: -3 }, { x: 1.6, y: 17, z: 24 }, g.now);
    g.events.length = 0;
    let swiped = false;
    for (let i = 0; i < 400 && g.hitter === 1 && g.phase === 'rally'; i++) {
      const it = g.intercept(p),
        c = g.contact(p);
      if (swipe && !swiped && i > 40 && it) swiped = g.explode(p, 0.2, 1);
      if (!p.key && c && c.t - g.now < 0.5) g.press(p, key);
      if (p.key && c && g.now >= c.t - 0.01) g.release(p);
      g.step(1 / 120, { stick: stick(0.1, -1) });
    }
    assert.equal(
      g.events.some(e => e.type === 'jump'),
      swipe,
    );
    assert.match(g.last.name, name);
  }
});
test('already under a high shuttle, a swipe still jumps', () => {
  const { g, p } = rally();
  g.traj = trajectory({ x: 0, y: 1.2, z: -3 }, { x: 1.6, y: 17, z: 24 }, g.now);
  const i = g.intercept(p, true);
  p.x = i.x + 0.05;
  p.z = i.z + 0.2;
  g.explode(p, 0, 1);
  let up = false;
  for (let k = 0; k < 200 && !up; k++) {
    g.step(1 / 120, { stick: stick(0, -1) });
    up = p.y > 0;
  }
  assert.ok(up);
});
test('a small swipe is a quick reflex step, a big one at the same shuttle is a dive', () => {
  const make = () => {
    const r = rally();
    r.p.x = -0.6;
    r.p.stance = 'square';
    r.g.traj = trajectory({ x: 0, y: 2.6, z: -4.5 }, { x: 13, y: -7, z: 62 }, r.g.now);
    r.run(0.12, { stick: stick(0, 0, 0) });
    return r;
  };
  const a = make(),
    b = make();
  a.g.react(a.p, 1, 0);
  assert.equal(a.p.step.kind, 'step');
  assert.ok(a.p.step.T < 0.16);
  a.run(0.14, { stick: stick(0, 0, 0) });
  assert.ok(a.p.x > 0.1, `${a.p.x}`);
  assert.ok(a.p.y === 0);
  b.g.explode(b.p, 1, 0);
  assert.equal(b.p.step.kind, 'dive');
});
test('a smash away from the body needs a reflex step to block', () => {
  const block = swipe => {
    const { g, p } = rally();
    g.last = { name: 'Smash', kmh: 300 };
    p.x = -0.4;
    g.traj = trajectory({ x: 0, y: 2.6, z: -4.5 }, { x: 13, y: -7, z: 62 }, g.now);
    let done = false;
    for (let i = 0; i < 160 && g.hitter === 1 && g.phase === 'rally'; i++) {
      if (swipe && !done && i > 24) done = g.react(p, 1, 0);
      if (!p.key && i > 28) g.press(p, 'drop');
      const c = g.contact(p);
      if (p.key && c && g.now >= c.t - 0.01) g.release(p);
      g.step(1 / 120, { stick: stick(0, 0, 0) });
    }
    return g.hitter === 0 ? g.last : null;
  };
  const still = block(false),
    swiped = block(true);
  assert.ok(swiped, 'blocked with a swipe');
  assert.ok(!still || still.q < swiped.q - 0.05, `${still?.q} v ${swiped.q}`);
});
test('a drop from the back of the court takes a quick start and a run; from base it is easy', () => {
  const get = (z, react = 0.3) => {
    const { g, p } = rally();
    p.z = z;
    const a = { x: 0, y: 2.6, z: -5 },
      t = { x: 1.2, z: 1.4 },
      k = solveShot(a, t, { kind: 'flat' }, 0.08);
    g.traj = trajectory(a, velocity(a, t, k.speed, k.elev, 0), g.now);
    const t0 = g.now;
    for (let i = 0; i < 300 && g.hitter === 1 && g.phase === 'rally'; i++) {
      const it = g.intercept(p),
        c = g.contact(p);
      let s = stick(0, 0, 0);
      if (it && g.now - t0 > react) {
        const dx = it.x - p.x,
          dz = it.z - p.z,
          d = Math.hypot(dx, dz);
        if (d > 0.15) s = stick(dx / d, -dz / d);
        if (!p.key && it.t - g.now < 0.5) g.press(p, 'clear');
      }
      if (p.key && c && g.now >= c.t - 0.005) g.release(p);
      g.step(1 / 120, { stick: s });
    }
    return g.hitter === 0;
  };
  assert.equal(get(3.6), true);
  assert.equal(get(6, 0.2), true);
  assert.equal(get(6.4, 0.6), false);
});
test('mistiming a clear leaves it short', () => {
  const depth = err => {
    const { g, p } = rally();
    p.x = 0;
    p.z = 5.4;
    const pt = { x: 0.2, y: 2.4, z: 5 };
    g.traj = {
      pts: [
        { t: 0, ...pt },
        { t: 99, ...pt },
      ],
      land: pt,
      end: 99,
    };
    p.pending = { at: 0, key: 'clear', charge: 1, err, aim: { x: 0, y: 0 } };
    g.strike(p);
    return Math.abs(g.traj.land.z);
  };
  assert.ok(depth(0.02) > 5.5);
  assert.ok(depth(0.13) < 5);
  assert.ok(depth(-0.13) < 5);
});
test('square after a clear or a lift, racket foot forward after anything else or near the net', () => {
  const after = (name, z = 4) => {
    const { g, p } = rally();
    p.z = z;
    g.hitter = 0;
    g.last = { name, kmh: 60 };
    g.traj.end = 99;
    g.step(1 / 120, { stick: stick(0, 0, 0) });
    return p.stance;
  };
  for (const n of ['Clear', 'Punch clear', 'Backhand lift', 'Held lift', 'High serve'])
    assert.equal(after(n), 'square', n);
  for (const n of ['Net shot', 'Smash', 'Drop', 'Drive', 'Push', 'Block']) assert.equal(after(n), 'long', n);
  assert.equal(after('Lift', 1.5), 'long');
});
test('each stance is quick one way and slow the other', () => {
  const go = (stance, x, z) => {
    const { g, p } = rally();
    p.stance = stance;
    p.started = null;
    p.splitAt = -9;
    g.startStep(p, { x, z, d: 1, exact: true, reach: 1, i: null });
    return p.step.len / p.step.T;
  };
  assert.ok(go('long', 0, -1) > go('square', 0, -1) * 1.3);
  assert.ok(go('long', 0, 1) > go('square', 0, 1) * 1.1);
  assert.ok(go('square', 1, 0) > go('long', 1, 0) * 1.4);
  const { g, p } = rally();
  p.stance = 'long';
  g.startStep(p, { x: 1, z: 0, d: 1, exact: true, reach: 1, i: null });
  const slow = p.step.T;
  p.step = null;
  p.went = null;
  g.startStep(p, { x: 1, z: 0, d: 1, exact: true, reach: 1, i: null });
  assert.ok(p.step.T < slow, 'only the first stride');
});
test('a thumb sliding out through the walking zone still bursts at once', () => {
  const { g, p, run } = rally();
  p.x = -1.5;
  g.hitter = 0;
  g.last = { name: 'Lift', kmh: 60 };
  g.traj.end = 99;
  p.step = null;
  p.lastStep = -9;
  p.splitAt = -9;
  g.events.length = 0;
  const x = p.x;
  run(0.03, { stick: stick(1, 0, 0.3) });
  run(0.15, { stick: stick(1, 0) });
  assert.ok(g.events.some(e => e.type === 'step' && e.burst && e.player === 0));
  assert.ok(p.x - x > 0.32, `${p.x - x}`);
});
test('the next swipe after moving jumps at a high shuttle, in any useful direction; the first one never does', () => {
  const high = (px, pz) => {
    const r = rally();
    r.p.x = px;
    r.p.z = pz;
    r.g.traj = trajectory({ x: 0, y: 1.2, z: -3 }, { x: 1.6, y: 17, z: 24 }, r.g.now);
    r.p.started = null;
    return r;
  };
  const jumps = r => {
    for (let i = 0; i < 260; i++) {
      r.g.step(1 / 120, { stick: stick(0, 0, 0) });
      if (r.p.y > 0) return true;
    }
    return false;
  };
  const a = high(0, 3.6);
  assert.equal(a.g.second(a.p, 0, 1, true, true), false);
  const b = high(0, 4.8);
  b.p.started = b.g.traj;
  assert.equal(b.g.second(b.p, 0.8, 0.6, false, false), true);
  assert.ok(jumps(b));
  const c = high(-2.5, 1.5);
  c.p.started = c.g.traj;
  assert.equal(c.g.second(c.p, 0.6, 0.8, false, false), false, 'putting a wrong guess right is a run, not a jump');
});
test('running is smooth: no jerks between strides, and clears go high early, flat late', () => {
  const { g, p } = rally();
  p.x = -2.4;
  g.hitter = 0;
  g.last = { name: 'Drop', kmh: 60 };
  g.traj.end = 99;
  let v = 0;
  const vs = [];
  for (let i = 0; i < 160; i++) {
    const x = p.x;
    g.step(1 / 120, { stick: stick(1, 0) });
    const w = (p.x - x) * 120;
    if (i > 6) assert.ok(Math.abs(w - v) < 0.5, `${v} to ${w}`);
    v = w;
    vs.push(w);
  }
  assert.ok(Math.max(...vs.slice(80, 150)) - Math.min(...vs.slice(80, 150)) < 0.4);
  const top = err => {
    const { g, p } = rally();
    p.x = 0;
    p.z = 5.4;
    const pt = { x: 0.2, y: 2.4, z: 5 };
    g.traj = {
      pts: [
        { t: 0, ...pt },
        { t: 99, ...pt },
      ],
      land: pt,
      end: 99,
    };
    p.pending = { at: 0, key: 'clear', charge: 1, err, aim: { x: 0, y: 0 } };
    g.strike(p);
    return Math.max(...g.traj.pts.map(q => q.y));
  };
  assert.ok(top(-0.05) > top(0) && top(0) > top(0.05) + 0.7);
});
test('the thumb is in charge: reversing is immediate, and speed follows how far it is dragged', () => {
  const go = mag => {
    const { g, p, run } = rally();
    p.x = -1.5;
    g.hitter = 0;
    g.last = { name: 'Drop', kmh: 60 };
    g.traj.end = 99;
    run(0.8, { stick: stick(1, 0, mag) });
    return { p, run };
  };
  const v = [0.2, 0.35, 0.5, 0.7, 1].map(m => go(m).p.vx);
  for (let i = 1; i < v.length; i++) assert.ok(v[i] > v[i - 1] + 0.1, v.join());
  const a = go(1);
  a.run(0.07, { stick: stick(-1, 0) });
  assert.ok(a.p.vx < 0, `${a.p.vx}`);
});
test('the split step happens on the move, keeps the momentum, and dragging out afterwards is a big push', () => {
  const { g, p, run } = rally();
  p.x = -1.5;
  g.hitter = 0;
  g.last = { name: 'Lift', kmh: 60 };
  g.traj.end = 99;
  run(0.5, { stick: stick(1, 0, 0.4) });
  const soft = p.vx;
  assert.ok(soft > 1);
  g.traj = trajectory({ x: 0, y: 2.4, z: -4 }, { x: 14, y: 7, z: 22 }, g.now);
  g.hitter = 1;
  g.events.length = 0;
  assert.ok(g.split(p));
  let low = 9;
  for (let i = 0; i < 24; i++) {
    g.step(1 / 120, { stick: stick(1, 0, 0.4) });
    low = Math.min(low, p.vx);
  }
  assert.ok(low > soft * 0.6, `${low} of ${soft}`);
  run(0.12, { stick: stick(1, 0) });
  assert.ok(p.vx > soft * 2.5, `${p.vx}`);
  assert.ok(g.events.some(e => e.type === 'quick' && e.player === 0));
});

test('on the backhand side: early they go round the head, late it is a backhand, and once turned there is no spinning back', () => {
  for (const hand of [1, -1]) {
    const g = new Game({ level: LEVELS.County, cpu: [false, false], rng: () => 0.5 }),
      [p, o] = g.players;
    // left: seconds until the shuttle is there. away: how far to the backhand side it comes down
    const way = (left, away) => {
      g.phase = 'rally';
      p.reset(0, 4);
      o.reset(0, -4);
      p.hand = hand;
      g.hitter = 1;
      g.traj = { pts: [] };
      const c = { t: g.now + left, pt: { x: -away * hand * p.side, y: 2.4, z: p.z } };
      g.contact = () => c;
      g.intend(p);
      return p.way;
    };
    assert.equal(way(1, 0.6).back, false);
    assert.equal(way(0.35, 1.4).back, true);
    assert.equal(p.way.set, true);
    // it hangs there after all: still a backhand
    g.contact = () => ({ t: g.now + 1, pt: { x: 0, y: 2.4, z: p.z } });
    g.intend(p);
    assert.equal(p.way.back, true);
    // and nobody jumps with their back to the net
    g.aimed = () => ({ x: -hand * p.side, z: 0, d: 1 });
    p.stamina = 1;
    g.jumpOut(p, -hand * p.side, 0.3);
    assert.equal(p.y, 0);
  }
});
