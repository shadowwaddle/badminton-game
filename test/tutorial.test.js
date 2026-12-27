// Somebody who does what the coach says gets through, and somebody who does not is told why and is never stuck.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Tutorial, LESSONS, TRICKS, EASIER } from '../src/tutorial/lessons.js';
import { seeded } from '../tools/simulate.js';

const KEY = {
  time: 'clear',
  clear: 'clear',
  drop: 'drop',
  smash: 'smash',
  aim: 'clear',
  run: 'clear',
  jump: 'smash',
  charge: 'smash',
  fake: 'drop',
};
// A pupil with a thumb on each stick. late: seconds after green that they let go. wrong: always plays the same shot.
function pupil(t, { late = 0, wrong = null, idle = false } = {}) {
  const g = t.game,
    p = g.players[0],
    id = t.lesson.id,
    stick = (x, z) => {
      const d = Math.hypot(x - p.x, z - p.z);
      return d < 0.15 ? { x: 0, y: 0, mag: 0 } : { x: (x - p.x) / d, y: -(z - p.z) / d, mag: d > 0.8 ? 1 : 0.5 };
    };
  if (idle) return { stick: { x: 0, y: 0, mag: 0 } };
  if (id === 'move') return { stick: stick(t.target.x, t.target.z) };
  if (g.phase === 'serve' && g.server === 0) {
    if (!p.key) g.press(p, 'drop');
    else if (g.now - p.keyAt >= 0.6 + late) g.release(p);
    return {};
  }
  if (g.phase !== 'rally' || g.hitter === 0) return { stick: { x: 0, y: 0, mag: 0 } };
  const i = g.intercept(p),
    c = g.contact(p);
  if (id === 'charge' && i && p.y <= 0) {
    if (p.load && i.t - g.now < 0.4) g.spring(p);
    else if (Math.hypot(i.x - p.x, i.z - p.z) < 0.5) return { stick: { x: 0, y: 0, mag: 0, rest: true } };
  }
  if (id === 'jump' && i && i.t - g.now < 0.4 && p.y <= 0) g.hop(p);
  if (c && !p.key && c.t - g.now < 0.6) g.press(p, wrong ?? KEY[id] ?? (c.pt.y > 1.9 ? 'smash' : 'drop'));
  if (p.key && t.side && id === 'aim') p.aim = { x: t.side * 0.8, y: 0 };
  const hold = id === 'fake' ? 0.15 : late;
  if (p.key && (p.sweet?.traj === g.traj ? g.now >= p.sweet.t + hold : c && g.now >= c.t + hold)) g.release(p);
  return { stick: i ? stick(i.x, i.z) : { x: 0, y: 0, mag: 0 } };
}
function play(t, how, { until = () => t.done, seconds = 240 } = {}) {
  let time = 0;
  const lost = {},
    spent = {};
  for (; time < seconds && !until(); time += 1 / 120) {
    t.game.step(1 / 120, pupil(t, how));
    for (const e of t.game.events.splice(0)) t.event(e);
    spent[t.lesson?.id] = time;
    const was = t.misses,
      { id } = t.lesson ?? {};
    t.tick();
    lost[id] = Math.max(lost[id] ?? 0, was);
  }
  return { time, lost, spent };
}

test('doing what the coach says gets you through in about two minutes', () => {
  for (let seed = 1; seed <= 6; seed++) {
    const t = new Tutorial({ rng: seeded(seed) }),
      r = play(t, {});
    assert.ok(t.done, `seed ${seed} is stuck at ${t.lesson?.id}: ${JSON.stringify(r.lost)}`);
    assert.ok(r.time < 200, `${r.time.toFixed(0)} seconds: ${JSON.stringify(r.spent)}`);
  }
});

test('the two tricks can be done as they are described', () => {
  for (let seed = 1; seed <= 6; seed++) {
    const t = new Tutorial({ lessons: TRICKS, rng: seeded(seed) }),
      r = play(t, {}, { seconds: 90 });
    assert.ok(t.done, `seed ${seed} is stuck at ${t.lesson?.id}: ${JSON.stringify(r.lost)}`);
  }
});

const only = id => ({ lessons: LESSONS.filter(l => l.id === id), rng: seeded(4) });
test('the wrong shot does not count, and says so', () => {
  for (const [id, wrong] of [
    ['clear', 'drop'],
    ['drop', 'clear'],
    ['smash', 'clear'],
  ]) {
    const t = new Tutorial(only(id));
    play(t, { wrong }, { until: () => t.done || t.misses >= 2, seconds: 40 });
    assert.equal(t.count, 0, id);
    assert.ok(t.misses >= 2, id);
    assert.ok(t.lesson.hint.length === 2);
  }
});

test('poor timing is told which way it was, and is let through after a few tries', () => {
  const t = new Tutorial(only('time'));
  play(t, { late: -0.1 }, { until: () => t.misses === 1, seconds: 20 });
  assert.match(t.note, /early/);
  play(t, { late: -0.1 }, { seconds: 60 });
  assert.ok(t.done, `still at ${t.count} after ${t.misses} misses`);
});

test('standing still never breaks it', () => {
  for (const l of [...LESSONS, ...TRICKS].filter(l => l.id !== 'match')) {
    const t = new Tutorial({ lessons: [l], rng: seeded(2) });
    play(t, { idle: true }, { seconds: 25 });
    assert.equal(t.done, false, l.id);
    if (!['move', 'serve'].includes(l.id)) assert.ok(t.misses > EASIER, l.id);
  }
});
