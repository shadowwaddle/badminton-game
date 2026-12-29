// What the other phone may say, and fair teams.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { STATS } from '../src/stats.js';
import { PLAYS } from '../src/strokes.js';
import { seeded, simulate } from '../tools/simulate.js';
import { STYLES, TOTAL, statsOf } from '../src/online/styles.js';
import { cleanLook, fullLook } from '../src/online/look.js';
import { randomLook, CLOTH } from '../src/looks.js';
import * as talk from '../src/online/protocol.js';
import { Wire } from '../src/online/wire.js';

test('styles are fair on paper', () => {
  assert.deepEqual(Object.keys(STYLES).sort(), [...PLAYS].sort());
  for (const { stats } of Object.values(STYLES)) {
    assert.deepEqual(Object.keys(stats), Object.keys(STATS));
    const n = Object.values(stats);
    assert.equal(
      n.reduce((a, b) => a + b),
      TOTAL,
    );
    assert.ok(n.every(x => x >= 5 && x <= 7));
  }
  assert.ok(Object.values(statsOf('allrounder')).every(x => x === 6));
  assert.deepEqual(statsOf('god mode'), statsOf('allrounder'));
});

test('codes are easy to read out', () => {
  for (let i = 0; i < 50; i++) {
    const c = talk.newCode();
    assert.match(c, /^[A-HJKMNP-Z2-9]{5}$/);
    assert.equal(talk.cleanCode(` ${c.toLowerCase().slice(0, 3)}-${c.slice(3)} `), c);
  }
});

test('names are short and harmless', () => {
  assert.equal(talk.cleanName('<img src=x onerror=1>'), 'img srcx one');
  assert.equal(talk.cleanName('  Zoë  '), 'Zoë');
  assert.equal(talk.cleanName({}), 'object Objec');
  for (const x of [null, '', '<>', '\u202e\u0000']) assert.equal(talk.cleanName(x), 'Player');
});

test('a look is picked from the list or not at all', () => {
  const l = cleanLook({ kit: '__proto__', skin: '#fff"><script>', hair: NaN, hairStyle: 'wig', woman: 'yes', x: 1 });
  assert.deepEqual(l, cleanLook(null));
  for (const x of [undefined, 7, 'a', []]) assert.deepEqual(cleanLook(x), cleanLook(null));
  for (const shirt of CLOTH) {
    assert.equal(fullLook({ shirt }).shirt, shirt);
    assert.notEqual(fullLook({ shirt }, { clash: true }).shirt, shirt);
  }
  const mine = randomLook();
  assert.deepEqual(cleanLook(JSON.parse(JSON.stringify(mine))), mine, 'and arrives as it was sent');
});

test('every shot in the game has a name the other side knows', () => {
  for (const s of Object.keys(simulate('Elite', [1], undefined, 11).shots)) assert.equal(talk.shotName(s), s);
  assert.equal(talk.shotName('<b>'), 'Shot');
});

const hit = {
  k: 'hit',
  r: 1001,
  s: 2,
  t: 5,
  p: [1, 2, 3],
  v: [1, 2, -30],
  name: 'Clear',
  kmh: 100,
  q: 1,
  err: 0,
  held: 0,
  air: 0,
  serve: 0,
};
test('a hit is turned round, and nonsense is dropped', () => {
  const e = talk.cleanEvent(hit);
  assert.deepEqual([e.p.x, e.p.z, e.v.x, e.v.z], [-1, -3, -1, 30]);
  const fast = talk.cleanEvent({ ...hit, v: [0, 0, -9000], p: [99, 99, 99], name: 'Death ray' });
  assert.ok(Math.hypot(fast.v.x, fast.v.y, fast.v.z) <= talk.TOP_SPEED + 1e-9);
  assert.ok(Math.abs(fast.p.x) <= 5 && fast.p.y <= 9 && fast.p.z >= -9);
  assert.equal(fast.name, 'Shot');
  for (const bad of [
    { t: NaN },
    { t: null },
    { p: [1, 2] },
    { p: 'abc' },
    { v: [1, 2, '3'] },
    { s: 1.5 },
    { r: -1 },
    { q: {} },
  ])
    assert.equal(talk.cleanEvent({ ...hit, ...bad }), null, JSON.stringify(bad));
  for (const bad of [null, 1, 'x', [], {}, { k: 'constructor' }, { k: '__proto__' }])
    assert.equal(talk.cleanEvent(bad), null);
});

test('how a player moves survives the trip', () => {
  const g = new Game({ level: LEVELS.County, cpu: [true, true], rng: seeded(3) });
  g.rally = 1001;
  for (let i = 0; i < 5000; i++) {
    g.step(1 / 120);
    if (i % 5) continue;
    const s = talk.cleanState(JSON.parse(JSON.stringify(talk.packState(g)))),
      p = g.players[0];
    assert.ok(s, `step ${i}`);
    if (Math.abs(p.x) < 6 && p.z < 9) assert.ok(Math.abs(s.x + p.x) < 0.01 && Math.abs(s.z + p.z) < 0.01);
    assert.equal(s.stance, p.stance);
  }
  const s = talk.packState(g);
  for (const bad of [
    { p: null },
    { v: [1, Infinity, 1] },
    { w: [1] },
    { k: 9 },
    { m: [9, 1, 1, 1, 1, 1, 1] },
    { t: 'now' },
  ])
    assert.equal(talk.cleanState({ ...s, ...bad }), null);
  assert.equal(talk.cleanState(null), null);
});

test('a flood is ignored, repeats count once', () => {
  let now = 10;
  const w = new Wire({ clock: () => now, main: true }),
    got = [];
  w.onEvent = e => got.push(e.k);
  const packet = q => JSON.stringify({ q, t: 1, a: 0, x: [[1, { k: 'bye' }]] });
  w.receive(packet(1));
  w.receive(packet(2));
  assert.deepEqual(got, ['bye']);
  for (const x of ['{', 'null', '[]', '{"q":"1"}', 7, 'x'.repeat(9000)]) w.receive(x);
  assert.equal(w.dropped, 6);
  for (let i = 3; i < 1000; i++) w.receive(packet(i));
  assert.ok(w.dropped > 700);
  now += 5;
  w.receive(packet(2000));
  assert.equal(w.last, 2000);
});

test('every kind of serve reaches the other phone', () => {
  for (const [key, serve] of [
    ['drop', 'back'],
    ['drive', 'back'],
    ['smash', 'flick'],
    ['clear', 'fore'],
  ]) {
    const g = new Game({ level: LEVELS.County, cpu: [false, true], rng: seeded(3) });
    g.server = 0;
    g.rally = 1001; // online every rally has a number
    for (let i = 0; i < 1200 && (g.phase !== 'serve' || g.now - g.phaseAt < 0.5); i++) g.step(1 / 120);
    const me = g.players[0];
    g.press(me, key);
    for (let i = 0; i < 84; i++) g.step(1 / 120);
    if (g.phase === 'serve') g.release(me);
    for (let i = 0; i < 6; i++) g.step(1 / 120);
    assert.equal(me.swing?.serve, serve, key);
    assert.equal(talk.cleanState(JSON.parse(JSON.stringify(talk.packState(g))))?.swing.serve, serve, key);
  }
});
