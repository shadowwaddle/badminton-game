import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { makePose } from '../src/character.js';
import { seeded } from '../tools/simulate.js';
import { legs } from '../tools/legs.js';
import { PLAYS, BANK, strokeOf } from '../src/strokes.js';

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

// Plays a stretch of a rally in one style and looks at every frame a screen would show.
function watch(play, seed, seconds, hand = 1) {
  const g = new Game({ level: LEVELS.County, cpu: [true, true], rng: seeded(seed), target: 21 }),
    memo = [{}, {}],
    was = [],
    out = { misses: [], jumps: 0, frames: 0, hits: 0 };
  for (const p of g.players) p.hand = hand;
  for (let i = 0; i < 120 * seconds; i++) {
    g.step(1 / 120);
    g.events.length = 0;
    if (i % 2) continue;
    g.players.forEach((p, k) => {
      const q = Object.create(p);
      q.play = play;
      const pose = makePose(q, g, memo[k], 1 / 60),
        hold = pose.hands[pose.lefty ? 0 : 1],
        sw = p.swing,
        t = sw ? g.now - sw.at : 9;
      if (sw?.pt && !sw.serve && Math.abs(t - 0.015) < 0.009) {
        const tip = hold.clone().addScaledVector(pose.racket, 0.55);
        out.misses.push(tip.distanceTo(sw.pt));
      }
      if (was[k] && g.phase === 'rally' && Math.abs(t) > 0.12) {
        out.frames++;
        if (was[k].hold.distanceTo(hold) > 0.24 || was[k].dir.angleTo(pose.racket) > 0.75) out.jumps++;
      }
      was[k] = { hold: hold.clone(), dir: pose.racket.clone() };
    });
  }
  return out;
}

test('in every style the strings meet the shuttle, and nothing jerks between shots', () => {
  for (const [play, hand] of [...PLAYS.map(p => [p, 1]), [PLAYS[0], -1]]) {
    const w = watch(play, 9, 150, hand),
      sorted = w.misses.sort((a, b) => a - b);
    assert.ok(sorted.length > 10, `${play}: ${sorted.length} hits`);
    assert.ok(
      sorted[(sorted.length * 0.9) | 0] < 0.12,
      `${play}: racket ${sorted[(sorted.length * 0.9) | 0]} m from the shuttle`,
    );
    assert.ok(w.jumps / w.frames < 0.005, `${play}: ${w.jumps} jerks in ${w.frames} frames`);
  }
});

test('the stroke bank is complete, and the styles really differ', () => {
  for (const name of Object.keys(BANK)) {
    const ends = new Set();
    for (const play of PLAYS)
      for (const turn of [0, 0.3, 0.6, 0.9]) {
        const s = strokeOf(name, play, turn);
        for (const k of ['prep', 'load', 'lag', 'out', 'end']) {
          assert.equal(s[k].length, 3);
          assert.ok(s[k].flat().every(Number.isFinite), `${name} ${play} ${k}`);
          assert.ok(Math.hypot(...s[k][0]) < 0.58, `${name} ${play} ${k}: further than an arm`);
        }
        if (!turn) ends.add(JSON.stringify([s.load, s.end, s.hold]));
      }
    assert.ok(ends.size >= 4, `${name} looks the same in too many styles`);
  }
});

test('legs are long, and never pulled out of joint', () => {
  const g = new Game({ level: LEVELS.County, cpu: [true, true], rng: seeded(4) }),
    memo = [{}, {}],
    waist = [];
  for (let i = 0; i < 120 * 40; i++) {
    g.step(1 / 120);
    g.events.length = 0;
    if (i % 2) continue;
    g.players.forEach((p, k) => {
      const q = makePose(p, g, memo[k], 1 / 60);
      for (const j of [0, 1]) {
        assert.ok(Math.abs(q.hips[j].distanceTo(q.knees[j]) - 0.5) < 0.01, 'thigh');
        assert.ok(Math.abs(q.knees[j].distanceTo(q.feet[j]) - 0.5) < 0.01, 'shin');
      }
      waist.push(q.hip.distanceTo(q.chest));
    });
  }
  const usual = waist.sort((a, b) => a - b)[waist.length >> 1];
  assert.ok(usual > 0.3 && usual < 0.46, `back ${usual}`);
});

test('they wait at the net with the racket leg in front, and hop round to put it behind only when sent back', () => {
  for (const hand of [1, -1]) {
    const g = new Game({ level: LEVELS.County, cpu: [true, true], rng: seeded(9), target: 21 }),
      memo = [{}, {}],
      since = [0, 0],
      way = [null, null],
      best = [0, 0],
      seen = { ease: 0, turn: 0 };
    let hops = 0;
    for (const p of g.players) p.hand = hand;
    for (let i = 0; i < 120 * 90; i++) {
      g.step(1 / 120);
      g.events.length = 0;
      if (i % 2) continue;
      g.players.forEach((p, k) => {
        const m = memo[k],
          was = m.pivotAt,
          q = makePose(p, g, m, 1 / 60),
          racket = hand === 1 ? 1 : 0,
          behind = (q.feet[racket].z - q.feet[1 - racket].z) * p.side;
        assert.equal(!!q.lefty, hand === -1);
        since[k] = m.way && m.way === way[k] ? since[k] + 1 : 0;
        way[k] = m.way;
        if (since[k] > 20) {
          seen[m.way]++;
          if (m.way === 'turn') assert.ok(behind > 0, `racket foot in front on the way back at ${g.now}`);
          else assert.ok(behind < 0.1, `racket foot ${behind} behind while waiting at ${g.now}`);
          // and neither foot is left behind, stuck to the floor
          for (const f of q.feet) assert.ok(Math.hypot(f.x - p.x, f.z - p.z) < 0.85, `a foot left behind at ${g.now}`);
        }
        if (m.pivotAt !== was)
          assert.ok(g.hitter !== p.index || p.z * p.side > 4, `a hop at ${g.now} with nothing coming`);
        const up = g.now - m.pivotAt;
        if (m.pivotBig === 1 && up < 0.3 && up >= 0) best[k] = Math.max(best[k], Math.min(q.feet[0].y, q.feet[1].y));
        else if (best[k]) {
          if (best[k] > 0.15) hops++;
          best[k] = 0;
        }
      });
    }
    assert.ok(seen.ease > 200 && seen.turn > 100, JSON.stringify(seen));
    assert.ok(hops > 5, `${hops} clear hops`);
  }
});

test('waiting to serve they stand still: no shaking, however long the match and however tired they are', () => {
  for (const hand of [1, -1]) {
    const g = new Game({ level: LEVELS.County, cpu: [false, true], rng: seeded(3) }),
      memo = [{}, {}];
    g.now = 900; // a quarter of an hour in
    g.server = 0; // the one who waits for a thumb
    g.newRally();
    let past = [[], []],
      lift = 0;
    for (const p of g.players) p.hand = hand;
    for (let i = 0; i < 60 * 9; i++) {
      if (i === 400) g.press(g.players[g.server], 'drop');
      g.step(1 / 120);
      g.step(1 / 120);
      if (g.phase !== 'serve' || g.players[g.server].swing) break;
      g.players.forEach((p, k) => {
        p.stamina = Math.min(1, 0.2 + i * 0.002); // getting their breath back
        const q = makePose(p, g, memo[k], 1 / 60),
          now = [q.hip, q.chest, ...q.hands, ...q.elbows].map(v => v.clone()),
          [a, b] = past[k];
        if (a && i > 60) {
          const jolt = now.map((v, j) => v.clone().sub(b[j]).sub(b[j].clone().sub(a[j])).length());
          if (i < 400)
            assert.ok(Math.max(...jolt) < 0.006, `a jolt of ${Math.max(...jolt)} at frame ${i}, player ${k}`);
          else lift = Math.max(lift, ...jolt);
        }
        past[k] = [b, now];
      });
    }
    assert.ok(lift < 0.06, `the racket comes up smoothly, not in a snap: ${lift}`);
  }
});

test('legs do only what legs can: no crossing through each other, no knees or toes against the hips, no wrung waist', () => {
  for (const hand of [1, -1]) {
    const seen = legs('County', 300, hand);
    for (const name of ['lunge sideways forehand', 'lunge sideways backhand', 'lunge to the net backhand', 'dive'])
      assert.ok(seen[name]?.frames > 50, `never saw: ${name}`);
    for (const [name, { frames, bad, at }] of Object.entries(seen))
      if (frames > 50) assert.ok(bad / frames < 0.12, `${name}: ${bad} of ${frames} frames wrong, first at ${at[0]}`);
  }
});

test('a dash to the racket side keeps the chest to the net; a wide backhand turns the back to it, racket leg across', () => {
  const at = (x, len, hand) => {
    const g = new Game({ level: LEVELS.County, cpu: [false, false], rng: seeded(1) }),
      p = g.players[0],
      memo = {};
    g.newRally();
    g.phase = 'rally';
    p.x = p.z = 0;
    p.z = 3.6;
    p.hand = hand;
    g.launch(g.players[1], { x: 0, y: 1.2, z: -2 }, { x: x * hand * 2, z: 4.4 }, { kind: 'flat' }, 1, 'Drive', 0.1, 0);
    p.swing = {
      from: g.now,
      at: g.now + 0.3,
      pt: { x: x * hand * (len + 0.8), y: 0.8, z: 3.4 },
      stroke: x > 0 ? 'forehand' : 'backhand',
    };
    for (let i = 0; i < 20; i++) makePose(p, g, memo, 1 / 60);
    g.stretch(p, { x: x * hand, z: 0, d: len }, len, 5);
    let q;
    for (let i = 0; i < 34; i++) {
      g.move(p, null, 1 / 120);
      g.now += 1 / 120;
      if (i % 2) q = makePose(p, g, memo, 1 / 60);
    }
    const racket = hand === 1 ? 1 : 0;
    return {
      hips: Math.abs(Math.atan2(q.hipFwd.x, -q.hipFwd.z)),
      leads: (q.feet[racket].x - q.feet[1 - racket].x) * x * hand,
      toe: q.toes[racket].x * x * hand,
    };
  };
  for (const hand of [1, -1]) {
    const fore = at(1, 1.3, hand),
      wide = at(-1, 1.3, hand),
      near = at(-1, 0.6, hand);
    assert.ok(fore.hips < 0.85 && fore.leads > 0.8 && fore.toe > 0.8, JSON.stringify(fore));
    assert.ok(wide.hips > 1.1 && wide.leads > 0.8 && wide.toe > 0.8, JSON.stringify(wide));
    assert.ok(near.hips < 0.85 && near.leads < -0.5, JSON.stringify(near)); // the free foot goes
  }
});
