// Two whole games joined by a bad line, both played by the computer: they must agree on everything, and nothing may jump on screen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Session, GRACE } from '../src/online/session.js';
import { VERSION } from '../src/online/protocol.js';
import { fakeLink } from '../tools/fakelink.js';
import { seeded } from '../tools/simulate.js';
import { LEVELS } from '../src/ai.js';

function pair({ delay = 0, jitter = 0, loss = 0, seed = 1, win = 1, styles = ['smasher', 'runner'] } = {}) {
  let now = 100;
  const rng = seeded(seed),
    clock = () => now,
    net = fakeLink({ delay, jitter, loss, rng, clock }),
    links = [net],
    logs = [[], []],
    worst = { run: 0, seen: [] },
    last = [null, null],
    side = i =>
      new Session({
        host: i === 0,
        me: { name: ['Ann', 'Bob'][i], look: {}, style: styles[i] },
        // Two phones never have the same idea of the time.
        clock: i ? () => now * 1.0001 + 5000 : clock,
        options: { win, level: LEVELS.County, cpu: [true, false], rng: seeded(seed * 100 + i) },
        dial: i ? async () => relink() : null,
      }),
    s = [side(0), side(1)];
  function relink() {
    const l = fakeLink({ delay, jitter, loss, rng, clock });
    links.push(l);
    s[0].link(l.ends[0]);
    return l.ends[1];
  }
  s[0].link(net.ends[0]);
  s[1].link(net.ends[1]);
  // What one side saw of a point, told from the host's side.
  const flip = (i, a) => (i ? [a[1], a[0]] : [...a]);
  function look(i) {
    const g = s[i].game;
    if (!g) return;
    for (let due = g.due(); due >= 1 / 120; due -= 1 / 120) {
      const before = { r: g.rally, x: g.players[1].x, z: g.players[1].z };
      g.step(1 / 120);
      const p = g.players[1];
      if (before.r === g.rally) worst.run = Math.max(worst.run, Math.hypot(p.x - before.x, p.z - before.z));
      assert.ok(Number.isFinite(p.x + p.z + g.shuttle().x + g.shuttle().y));
      for (const e of g.events.splice(0)) {
        if (e.type === 'match' || e.type === 'game')
          logs[i].push([e.type, i ? 1 - e.winner : e.winner, flip(i, e.score)].join());
        if (e.type === 'point')
          logs[i].push(
            [i ? 1 - e.winner : e.winner, e.why, g.shots, flip(i, g.games), i ? 1 - g.server : g.server].join(),
          );
      }
    }
    last[i] = g;
  }
  async function run(done, seconds) {
    for (const end = now + seconds; now < end && !done();) {
      now += 1 / 60;
      for (const l of links) l.pump(now);
      s.forEach((x, i) => (x.tick(), look(i)));
      if (s.some(x => x.dialling)) await null;
    }
    return done();
  }
  return { s, run, logs, worst, net, links, now: () => now };
}
async function started(o) {
  const p = pair(o);
  assert.ok(await p.run(() => p.s.every(x => x.peer && x.wire.offset !== null), 10), 'they meet');
  assert.equal(p.s[1].peer.name, 'Ann');
  p.s.forEach(x => x.ready());
  assert.ok(await p.run(() => p.s.every(x => x.game), 5), 'the match starts');
  return p;
}
const over = p => () => p.s.every(x => x.game.phase === 'over');

// [name, the line, the largest visible correction of the shuttle in metres]
for (const [name, line, most] of [
  ['no delay', {}, 0.3],
  ['60 to 100 ms each way', { delay: 0.06, jitter: 0.04, win: 2, seed: 3 }, 1],
  ['100 to 140 ms each way, 5% lost', { delay: 0.1, jitter: 0.04, loss: 0.05, seed: 4 }, 2.6],
  // Hopeless for playing, but it still has to add up.
  ['200 to 250 ms each way, 5% lost', { delay: 0.2, jitter: 0.05, loss: 0.05, seed: 5 }, Infinity],
])
  test(`a match over a line with ${name}`, async () => {
    const p = await started(line);
    assert.ok(await p.run(over(p), 2400), 'it finishes');
    const [a, b] = p.s.map(x => x.game);
    assert.ok(p.logs[0].length > 11);
    assert.deepEqual(p.logs[0], p.logs[1], 'every point, server, game and the winner');
    assert.deepEqual(a.score, [...b.score].reverse());
    assert.deepEqual(a.games, [...b.games].reverse());
    assert.equal(a.wonBy, 1 - b.wonBy);
    // Nobody runs 11 m/s: the other player never jumps.
    assert.ok(p.worst.run < 11 / 120, `the other player moved ${p.worst.run.toFixed(3)} m in a step`);
    for (const g of [a, b]) assert.ok(g.worst < most, `the shuttle was put right by ${g.worst.toFixed(2)} m`);
    for (const x of p.s) assert.equal(x.wire.dropped, 0);
  });

// One match says little: the largest correction is a hard smash returned at once, just as a packet is lost, about once in five matches.
test('on a poor line the shuttle is seldom put right by much', async () => {
  const worst = [];
  for (let seed = 20; seed < 26; seed++) {
    const p = await started({ delay: 0.1, jitter: 0.04, loss: 0.05, seed });
    assert.ok(await p.run(over(p), 2400), 'it finishes');
    worst.push(...p.s.map(x => x.game.worst));
  }
  worst.sort((a, b) => a - b);
  assert.ok(worst[6] < 0.9, `half of the matches stay under ${worst[6].toFixed(2)} m`);
  assert.ok(worst.at(-1) < 2.6, `the worst was ${worst.at(-1).toFixed(2)} m`);
});

test('a line that breaks is picked up again and the rally is replayed', async () => {
  const p = await started({ delay: 0.04, seed: 8 });
  await p.run(() => p.s[0].game.score[0] + p.s[0].game.score[1] >= 3 && p.s[0].game.phase === 'rally', 400);
  const score = [...p.s[0].game.score],
    rally = p.s[0].game.rally;
  p.net.set({ loss: 1 });
  assert.ok(await p.run(() => p.s.every(x => x.lost), 6), 'both stop and wait');
  assert.deepEqual(p.s[0].game.score, score);
  assert.ok(await p.run(() => p.s.every(x => !x.lost), 12), 'and go on');
  assert.ok(p.links.length > 1);
  assert.ok(p.s[0].game.rally > rally);
  assert.deepEqual(p.s[1].game.score, [...score].reverse());
  assert.ok(await p.run(over(p), 1500));
  assert.deepEqual(p.logs[0], p.logs[1]);
});

test('a hidden page stops the match for both, and not for ever', async () => {
  const p = await started({ delay: 0.04, seed: 9 });
  await p.run(() => p.s[0].game.phase === 'rally', 60);
  p.s[1].hide(true);
  assert.ok(await p.run(() => p.s[0].lost, 1));
  p.s[1].hide(false);
  assert.ok(await p.run(() => p.s.every(x => !x.lost), 3));
  p.s[1].hide(true);
  assert.ok(await p.run(() => p.s[0].over, GRACE + 3));
  assert.equal(p.s[0].over, 'gone');
});

test('a rematch, and leaving', async () => {
  const p = await started({ seed: 6 });
  p.s[0].game.score = [10, 0];
  p.s[1].game.score = [0, 10];
  assert.ok(await p.run(over(p), 1500));
  p.s[1].ready();
  await p.run(() => false, 0.2);
  assert.ok(p.s[0].asked);
  assert.equal(p.s[0].match, 1);
  p.s[0].ready();
  assert.ok(await p.run(() => p.s.every(x => x.match === 2 && x.game.phase === 'serve'), 2));
  assert.deepEqual(p.s[1].game.score, [0, 0]);
  p.s[0].leave();
  assert.ok(await p.run(() => p.s[1].over === 'left', 1));
});

test('a third person, an old version', async () => {
  const p = await started();
  const knock = (v, key) => {
    const said = [];
    p.s[0].raw({ send: t => said.push(JSON.parse(t)), close() {} }, JSON.stringify({ hi: 1, v, key }));
    return said[0];
  };
  assert.deepEqual(knock(VERSION, null), { no: 'full' });
  assert.deepEqual(knock(VERSION, 'guess'), { no: 'full' });
  assert.deepEqual(knock(99, null), { no: 'version' });
});
