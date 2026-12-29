// The charged jump: rest the thumb under a high shuttle, let go, go up higher.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, LOAD } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { Touch } from '../src/touch.js';
import { makePose } from '../src/character.js';
import { packState, cleanState } from '../src/online/protocol.js';
import { seeded } from '../tools/simulate.js';
import { smash } from '../tools/charge.js';

const REST = { x: 0, y: 0, mag: 0, rest: true },
  AWAY = { x: 0, y: 0, mag: 0, rest: false };
// A shuttle on its way to the near player, who stands `off` metres to the side of where it can be met.
function lifted({ off = 0, elev = 1.05, z = 4.4 } = {}) {
  const g = new Game({ level: LEVELS.Club, rng: seeded(3) }),
    p = g.players[0];
  g.newRally();
  g.phase = 'rally';
  p.z = z - 0.2;
  g.launch(g.players[1], { x: 0, y: 0.8, z: -2.6 }, { x: 0.2, z }, { kind: 'loft', elev }, 1, 'Lift', 0.3, 0);
  const i = g.intercept(p);
  p.x = i.x + off;
  p.z = i.z;
  g.events.length = 0;
  return { g, p };
}
const run = (g, seconds, stick) => {
  for (let i = 0; i < seconds * 120; i++) g.step(1 / 120, { stick });
};
const types = g => g.events.map(e => e.type);

test('the longer it is held the higher it goes, and the smash is met higher, comes down sooner and is a little faster', () => {
  const [floor, tap, half, full] = [null, 0, 0.5, 1].map(c => smash(c));
  assert.ok(tap.height > floor.height + 0.3, 'a jump still beats the floor');
  assert.ok(
    half.height > tap.height && full.height > half.height + 0.05,
    `${tap.height} ${half.height} ${full.height}`,
  );
  assert.ok(full.lands < tap.lands && full.time < tap.time, 'steeper');
  assert.ok(full.kmh > tap.kmh && full.kmh < tap.kmh * 1.12, `${tap.kmh} to ${full.kmh}`);
  assert.ok(full.stamina < tap.stamina - 0.05, 'and it costs more');
});

test('resting under a lift loads the legs, letting go jumps, and both are announced', () => {
  const { g, p } = lifted();
  run(g, 0.05, REST);
  assert.equal(p.load, null, 'not for a thumb that is only passing');
  run(g, 0.15 + LOAD, REST);
  assert.equal(g.loading(p), 1);
  assert.equal(types(g).filter(t => t === 'charge').length, 1);
  while (g.intercept(p).t - g.now > 0.45) run(g, 1 / 120, REST);
  assert.ok(g.spring(p));
  assert.equal(g.events.findLast(e => e.type === 'jump').charge, 1);
  let top = 0;
  for (let i = 0; i < 130 && p.y > 0; i++) (run(g, 1 / 120, AWAY), (top = Math.max(top, p.y)));
  assert.ok(top > 0.95 && top < 1.2, `${top} m`);
  assert.ok(p.freeAt > g.now + 0.1, 'a heavier landing');
});

test('dragging out cancels, and is obeyed in the very same step', () => {
  const { g, p } = lifted(),
    { g: h, p: q } = lifted(),
    out = { x: 1, y: 0, mag: 1, rest: false };
  run(g, 0.5, REST);
  run(h, 0.5, AWAY);
  assert.ok(g.loading(p) > 0.5);
  g.step(1 / 120, { stick: out });
  h.step(1 / 120, { stick: out });
  assert.equal(p.load, null);
  assert.ok(p.drv.x > 0.95 && p.drv.v > 2, `the feet go at once: ${JSON.stringify(p.drv)}`);
  run(g, 0.1, out);
  run(h, 0.1, out);
  assert.ok(p.vx > q.vx * 0.9, `${p.vx} against ${q.vx} without a charge`);
  assert.ok(p.stamina > q.stamina - 0.01, 'and it cost nothing');
});

test('no jump by surprise', () => {
  const wide = lifted({ off: 2 });
  run(wide.g, 0.6, REST);
  assert.equal(wide.p.load, null, 'not under it');
  const flat = lifted({ elev: 0.25 });
  run(flat.g, 0.4, REST);
  assert.equal(flat.p.load, null, 'not a high one');
  const brief = lifted();
  run(brief.g, 0.15, REST);
  assert.equal(brief.g.spring(brief.p, 0.22), false, 'the thumb hardly stopped');
  const early = lifted();
  run(early.g, 0.3, REST);
  assert.equal(early.g.spring(early.p), false, 'far too early: they stand up again');
  assert.ok(!types(early.g).includes('jump') && early.p.y === 0 && early.p.load === null);
  const mine = lifted();
  mine.g.hitter = 0;
  run(mine.g, 0.5, REST);
  assert.equal(mine.p.load, null, 'our own shot is in the air');
});

test('a thumb near the middle rests only when it has stopped, and may tremble a little once the legs are loaded', () => {
  const player = { load: null },
    at = (dx, ago) =>
      Touch.prototype.axes.call({
        move: { dx, dy: 0, still: { t: performance.now() - ago } },
        hooks: { player: () => player },
      });
  assert.equal(at(12, 200).rest, true);
  assert.equal(at(12, 10).rest, false);
  assert.equal(at(20, 200).rest, false);
  assert.ok(at(20, 200).mag > 0.2, 'soft steps are still soft steps');
  player.load = { at: 0 };
  assert.equal(at(20, 10).rest, true);
  assert.equal(at(30, 200).rest, false);
});

test('the other side sees it: knees bent, on the same court and over the line', () => {
  const { g, p } = lifted(),
    { g: h, p: q } = lifted(),
    memo = [{}, {}];
  let a, b;
  for (let i = 0; i < 42; i++) {
    run(g, 1 / 60, REST);
    run(h, 1 / 60, AWAY);
    a = makePose(p, g, memo[0], 1 / 60);
    b = makePose(q, h, memo[1], 1 / 60);
  }
  assert.ok(a.hip.y < b.hip.y - 0.12, `hips at ${a.hip.y} against ${b.hip.y}`);
  g.rally = 1;
  const s = cleanState(packState(g));
  assert.ok(Math.abs(s.load - p.load.at) < 1e-3 && s.lift === 0);
  p.load = null;
  g.hop(p, 0.8);
  assert.equal(cleanState(packState(g)).lift, 0.8);
});

test('computer players load their legs from County up, and never below', () => {
  // over several matches: in a single one it may not come up
  const seen = level => {
    let n = 0;
    for (let seed = 1; seed <= 5; seed++) {
      const g = new Game({ level: LEVELS[level], cpu: [true, true], rng: seeded(seed) });
      for (let i = 0; i < 120 * 200 && g.phase !== 'over'; i++) {
        g.step(1 / 120);
        for (const e of g.events.splice(0)) n += e.type === 'jump' && e.charge > 0.3;
      }
    }
    return n;
  };
  assert.equal(seen('Club'), 0);
  assert.ok(seen('County') > 2);
  assert.ok(seen('Elite') > 8);
});

test('only a hard smash jars the racket of whoever keeps it out, and it never holds them up', () => {
  const block = (kmh, name) => {
    const { g, p } = lifted();
    g.launch(
      g.players[1],
      { x: 0, y: 2.8, z: -4 },
      { x: 0.3, z: 4 },
      { kind: 'smash', speed: kmh / 3.6, deepest: 6 },
      1,
      name,
      0.06,
      0,
    );
    g.last.kmh = kmh;
    g.events.length = 0;
    const free = p.freeAt,
      t = g.traj.pts.find(q => q.z > 2.6).t;
    g.jar(p, g.traj, t, 0.4);
    assert.equal(p.freeAt, free);
    return g.events.find(e => e.type === 'jarred')?.by ?? 0;
  };
  assert.equal(block(190, 'Smash'), 0);
  assert.equal(block(380, 'Clear'), 0);
  assert.ok(block(380, 'Jump smash') > block(300, 'Smash') && block(380, 'Jump smash') > 0.5);
});
