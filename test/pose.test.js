import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { makePose, LATE } from '../src/character.js';
import { seeded } from '../tools/simulate.js';
import { legs } from '../tools/legs.js';
import { PLAYS, BANK, strokeOf } from '../src/strokes.js';
import { ORDER, sizeOf } from '../src/heights.js';
import { survey, armOf } from '../tools/arms.js';
import { strain } from '../src/arm.js';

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
      if (sw?.pt && !sw.serve && Math.abs(t - LATE) < 0.009) {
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
    for (let i = 0; i < 120 * 110; i++) {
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

// One shuttle to one player, who answers it with the shot asked for. Returns every frame a screen would show, timed from the hit, and the hit itself.
// at: where they stand. from, to, style: the shuttle. hold: seconds the swing is held, which is how big a lift gets.
function answer(
  { at, from, to, style, name = 'Net shot', margin = 0.12, speed = 3.3 },
  key,
  { hold = 0.3, hand = 1, height = 'medium', play } = {},
) {
  const level = { speed, react: 0.15, timing: 0, smart: 0.5, attack: 0, holds: 0 },
    g = new Game({ level, cpu: [true, false], rng: seeded(5), heights: [height, 'medium'] }),
    [p, foe] = g.players,
    memo = {},
    frames = [];
  g.newRally();
  Object.assign(g, { phase: 'rally', now: 5 });
  Object.assign(p, { hand, x: at[0] * hand, z: at[1], stance: name === 'Smash' ? 'square' : 'long' });
  const { press, release } = g;
  g.press = q => press.call(g, q, key);
  g.release = q => {
    Object.assign(q, { key, aim: { x: 0, y: 0 }, keyAt: g.now - hold });
    release.call(g, q);
  };
  g.explode = g.jumpOut = () => false;
  g.launch(
    foe,
    { x: from[0] * hand, y: from[1], z: from[2] },
    { x: to[0] * hand, z: to[1] },
    style,
    1,
    name,
    margin,
    0,
  );
  let hit = null;
  for (let i = 0; i < 300 && !(hit && g.now - hit.at > 0.5); i++) {
    g.step(1 / 120);
    if (g.events.splice(0).some(e => e.type === 'hit' && e.player === 0)) hit = { ...p.swing, len: p.step?.len ?? 0 };
    if (i % 2) continue;
    const q = Object.create(p);
    Object.assign(q, { play, size: sizeOf(height) });
    const o = makePose(q, g, memo, 1 / 60),
      hold = o.hands[hand === 1 ? 1 : 0],
      head = hold.clone().addScaledVector(o.racket, 0.55);
    frames.push({
      now: g.now,
      hold: hold.clone().sub(o.chest),
      head: head.clone().sub(o.chest),
      miss: hit ? head.multiplyScalar(o.size).distanceTo(hit.pt) : 9,
      ahead: o.chest.z - hold.z, // how far in front of the chest the racket hand is
      turn: Math.atan2(o.fwd.x, -o.fwd.z),
      hips: Math.abs(Math.atan2(o.hipFwd.x, -o.hipFwd.z)),
      gap: (o.feet[1].x - o.feet[0].x) * o.size, // right foot to the right of the left one: below 0 they have crossed
      feet: o.feet.map(f => f.clone().multiplyScalar(o.size)),
      chest: o.chest.clone(),
      kind: p.step?.kind,
      len: p.step?.len ?? 0,
    });
  }
  assert.ok(hit, `nothing hit: ${name} ${to}`);
  for (const f of frames) f.t = f.now - hit.at;
  return { frames, hit, met: Math.min(...frames.filter(f => Math.abs(f.t - LATE) < 0.012).map(f => f.miss)) };
}
const swing = ({ frames }, from = -0.35, to = 0.45) => {
  const f = frames.filter(f => f.t > from && f.t < to),
    out = { path: 0, hand: 0, turn: 0 };
  for (let i = 1; i < f.length; i++) {
    out.path += f[i].head.distanceTo(f[i - 1].head);
    out.hand = Math.max(out.hand, f[i].hold.distanceTo(f[i - 1].hold) * 60);
    const a = f[i].turn - f[i - 1].turn;
    out.turn = Math.max(out.turn, Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) * 60);
  }
  return out;
};
const NET = {
  forehand: { at: [0.1, 3.5], from: [0.3, 0.9, -1.2], to: [1, 0.95], style: { kind: 'flat' } },
  backhand: { at: [0.1, 3.5], from: [-0.3, 0.9, -1.2], to: [-1.1, 0.95], style: { kind: 'flat' } },
  'high one': { at: [0.2, 2.6], from: [0.2, 1, -1.6], to: [0.9, 2.3], style: { kind: 'flat' }, margin: 0.42 },
};

test('at the net the racket is out in front early, looks the same whatever comes, and only taps', () => {
  for (const play of PLAYS)
    for (const hand of [1, -1])
      for (const [side, feed] of Object.entries(NET)) {
        const name = `${play} ${hand} ${side}`,
          tap = answer(feed, 'drop', { hand, play }),
          push = answer(feed, 'smash', { hand, play }),
          lift = answer(feed, 'clear', { hand, play, hold: 0.2 }),
          big = answer(feed, 'clear', { hand, play, hold: 0.5 });
        for (const f of tap.frames)
          if (f.t > -0.45 && f.t < 0) assert.ok(f.ahead > 0.15, `${name}: hand ${f.ahead} in front at ${f.t}`);
        for (const other of [push, lift, big])
          tap.frames.forEach((f, i) => {
            if (f.t < -0.01)
              assert.ok(f.head.distanceTo(other.frames[i].head) < 1e-6, `${name}: gives it away at ${f.t}`);
          });
        const [a, b, c, d] = [tap, push, lift, big].map(x => swing(x));
        assert.ok(a.path < 1.4, `${name}: a net shot moves the racket ${a.path} m`); // was 4 to 6 for all of them
        assert.ok(b.path < 2 && c.path < 2, `${name}: push ${b.path}, lift ${c.path}`);
        if (play !== 'wall' && play !== 'trickster') assert.ok(d.path > a.path * 1.8, `${name}: big lift ${d.path}`);
        assert.ok(Math.max(tap.met, push.met, lift.met, big.met) < 0.05, `${name}: strings miss`);
      }
});

test('taken late, and on the high backhand, the stroke is slow and steady and still meets the shuttle', () => {
  const loft = { kind: 'loft', elev: 0.62 },
    feeds = {
      'late forehand': { at: [0.2, 3], from: [0.6, 1.2, -3.2], to: [1.3, 6.3], style: loft, margin: 0.15, speed: 1.6 },
      'high backhand': {
        at: [0.2, 3],
        from: [-0.5, 1.2, -3.2],
        to: [-1.1, 6.3],
        style: loft,
        margin: 0.15,
        speed: 2.2,
      },
    };
  for (const [stroke, feed] of Object.entries(feeds))
    for (const play of PLAYS)
      for (const hand of [1, -1]) {
        const a = answer(feed, 'clear', { hand, play, hold: 0.4 }),
          s = swing(a, -0.3);
        assert.equal(a.hit.stroke, stroke);
        // the backhand is a whole drive the other way round, from behind the free shoulder to out past the racket one: a longer way
        // before: path 4.5 m, hand 21 to 22 m/s, and shoulders at 8 to 13 radians a second
        assert.ok(s.path < (stroke === 'high backhand' ? 4.8 : 3.1), `${play} ${stroke}: racket path ${s.path}`);
        assert.ok(s.hand < 18, `${play} ${stroke}: hand at ${s.hand}`);
        assert.ok(s.turn < 7, `${play} ${stroke}: shoulders at ${s.turn}`);
        assert.ok(a.met < 0.06, `${play} ${stroke}: ${a.met} from the shuttle`);
      }
});

// x: how far to the side the smash comes down.
const smash = x => ({
  at: [0, 3.7],
  from: [-0.4 * Math.sign(x), 2.6, -3.9],
  to: [x, 4.7],
  style: { kind: 'smash', speed: 62, deepest: 6 },
  margin: 0.06,
  name: 'Smash',
  speed: 4.2,
});

test('defending a smash: a hop when it is close, a side lunge when it is wide, legs crossed only far out on the backhand', () => {
  for (const height of ORDER)
    for (const hand of [1, -1]) {
      const who = `${height} ${hand}`;
      for (const [x, kind] of [
        [0.8, 'close'],
        [-0.8, 'close'],
        [1.06, 'close'],
        [-1.06, 'close'],
        [1.74, 'wide'],
        [-1.74, 'wide'],
        [2.41, 'far'],
        [-2.45, 'far'],
      ]) {
        const name = `${who} ${kind} ${x}`,
          a = answer(smash(x), 'drop', { hand, height, hold: 0.4 }),
          reach = Math.max(...a.frames.filter(f => f.t < 0).map(f => f.len)),
          near = a.frames.filter(f => f.now > 5.06 && f.t < 0.25),
          crossed = Math.min(...near.map(f => f.gap)),
          // the foot on that side steps out, which on the backhand is the free one; only far out there is it the racket foot
          lead = (kind === 'far' && x < 0) !== x * hand > 0 ? 1 : 0;
        assert.ok(a.met < 0.08, `${name}: strings ${a.met} from the shuttle`);
        for (const f of near)
          if (f.now > 5.12 && f.t < 0.02) assert.ok(f.ahead > 0.02, `${name}: racket hand behind the chest at ${f.t}`);
        if (kind === 'far' && x < 0) assert.ok(crossed < -0.05 && reach > 1.1, `${name}: ${crossed} after ${reach}`);
        else assert.ok(crossed > 0.08, `${name}: feet ${crossed} apart after ${reach}`);
        if (kind === 'close')
          for (const f of near) assert.ok(f.hips < 0.45, `${name}: hips turned ${f.hips} at ${f.t}`);
        // lunging, the foot on that side is well out in front of the other one
        if (kind === 'wide') assert.ok(Math.max(...near.map(f => f.gap)) > 0.9, `${name}: no lunge`);
        for (let i = 1; i < near.length; i++) {
          const p = near[i],
            q = near[i - 1],
            // on the floor in both frames. In a lunge the far foot is dragged along on its inside edge, as it should be
            slid = p.feet.map((f, n) => {
              const down = f.y < 0.09 && q.feet[n].y < 0.09,
                dragged = kind !== 'close' && n !== lead;
              return down && !dragged ? Math.hypot(f.x - q.feet[n].x, f.z - q.feet[n].z) : 0;
            });
          assert.ok(Math.max(...slid) < 0.08, `${name}: a foot slides ${slid} at ${p.t}`);
          assert.ok(
            p.chest.distanceTo(q.chest) < 0.3,
            `${name}: the body jumps ${p.chest.distanceTo(q.chest)} at ${p.t}`,
          );
          if (Math.abs(p.t) > 0.05)
            assert.ok(
              p.hold.distanceTo(q.hold) < 0.24,
              `${name}: the hand jumps ${p.hold.distanceTo(q.hold)} at ${p.t}`,
            );
        }
      }
    }
});

test('arms do only what arms can: no joint turned too far, no hand through the body, no elbow swinging right round', () => {
  PLAYS.forEach((play, i) => {
    const rows = survey({ play, seconds: 40, seed: 3 + i, hand: i % 2 ? -1 : 1 });
    for (const racket of [true, false]) {
      const mine = rows.filter(r => r.racket === racket),
        part = f => mine.filter(f).length / mine.length,
        name = `${play}, ${racket ? 'racket' : 'free'} arm`;
      assert.ok(part(r => r.strain > 0.5) < 0.02, `${name}: out of joint in ${part(r => r.strain > 0.5)} of frames`);
      assert.ok(part(r => r.through) < 0.003, `${name}: hand in the body in ${part(r => r.through)}`);
      assert.ok(part(r => r.swing > 0.5 && r.when !== 'hit') < 0.012, `${name}: elbow whips round`);
      assert.ok(Math.max(...mine.map(r => r.wrist)) < 2.55, `${name}: wrist bent double`);
    }
  });
});

test('between points they walk like anybody: feet close to one line, long quiet steps, no rolling from side to side', () => {
  const g = new Game({ level: LEVELS.County, cpu: [true, true], rng: seeded(5), target: 21 }),
    memo = [{}, {}],
    apart = [],
    roll = [],
    was = [1, 1];
  let steps = 0,
    secs = 0;
  for (let i = 0; i < 120 * 330; i++) {
    g.step(1 / 120);
    g.events.length = 0;
    if (i % 2) continue;
    const [q] = g.players.map((p, k) => makePose(p, g, memo[k], 1 / 60)),
      p = g.players[0],
      v = Math.hypot(p.vx, p.vz),
      feet = memo[0].feet;
    if (g.phase === 'point' && g.now - g.phaseAt > 1.2 && v > 1.2) {
      const [a, b] = q.feet;
      apart.push(Math.abs((a.x - b.x) * p.vz - (a.z - b.z) * p.vx) / v);
      roll.push(Math.abs(q.hips[0].y - q.hips[1].y));
      steps += feet.filter((f, k) => f.t < was[k]).length;
      secs += 1 / 60;
    }
    feet?.forEach((f, k) => (was[k] = f.t));
  }
  const middle = l => l.sort((a, b) => a - b)[l.length >> 1];
  assert.ok(secs > 10, `${secs} s of walking`);
  assert.ok(middle(apart) < 0.18, `feet ${middle(apart)} m apart`);
  assert.ok(middle(roll) < 0.02, `hips roll ${middle(roll)} m`);
  assert.ok(steps / secs > 1.8 && steps / secs < 3.6, `${steps / secs} steps a second`);
});

test('out of a lunge at the net the back foot goes first, and the leg that lunged stays down to push', () => {
  let seen = 0,
    wrong = 0;
  for (const seed of [2, 3]) {
    const g = new Game({ level: LEVELS.County, cpu: [true, true], rng: seeded(seed), target: 21 }),
      memo = [{}, {}],
      from = [null, null];
    for (let i = 0; i < 120 * 70; i++) {
      g.step(1 / 120);
      g.events.length = 0;
      if (i % 2) continue;
      g.players.forEach((p, k) => {
        const m = memo[k],
          had = m.shove;
        makePose(p, g, m, 1 / 60);
        const push = m.shove;
        if (push && !push.deep && g.now > p.lungeUntil + 0.06 && !p.diving) from[k] ??= { foot: push.foot, order: [] };
        const w = from[k];
        if (!w) return;
        m.feet?.forEach((f, n) => f.t < 1 && !w.order.includes(n) && w.order.push(n));
        if (!m.shove || w.order.length === 2) {
          if (had && w.order.length) {
            if (w.order[0] === w.foot) wrong++; // about one in 150: they are already on the way to the next one
            seen++;
          }
          from[k] = null;
        }
      });
    }
  }
  assert.ok(seen > 20, `${seen} seen`);
  // where the body kept its distance from the shuttle, the back foot is under it already and need not go first: about three in a hundred
  assert.ok(wrong <= 2, `the foot that lunged left first ${wrong} times in ${seen}`);
});

test('a shot held early for one at the back: the racket goes up behind the head and stays there, whatever was played before', () => {
  for (const hand of [1, -1])
    for (const x of [0.3, 2.1]) {
      const g = new Game({ level: LEVELS.County, cpu: [false, false], rng: () => 0.5 }),
        [p, o] = g.players,
        m = {},
        lift = (from, to, elev, name) => {
          g.phase = 'rally';
          g.launch(o, from, to, { kind: 'loft', elev }, 1, name, 0.1, 0);
        };
      p.reset(0, 1.9);
      o.reset(0, -3);
      p.hand = hand;
      lift({ x: 0, y: 0.9, z: -1.2 }, { x: 0.4 * hand, z: 1 }, 0.8, 'Net'); // the racket is out in front for this one
      for (let i = 0; i < 70; i++) {
        g.step(1 / 120);
        if (i % 2) makePose(p, g, m, 1 / 60);
      }
      lift({ x: 0, y: 0.5, z: -1.5 }, { x: x * hand, z: 5.9 }, 0.95, 'Lift');
      p.busyUntil = 0;
      g.press(p, 'smash');
      for (let i = 0; i < 160; i++) {
        const to = g.intercept(p),
          l = to ? Math.hypot(to.x - p.x, to.z - p.z) : 0;
        g.step(1 / 120, l > 0.15 ? { stick: { x: (to.x - p.x) / l, y: -(to.z - p.z) / l, mag: 1 } } : {});
        if (!(i % 2)) continue;
        const q = makePose(p, g, m, 1 / 60),
          top = q.hands[q.lefty ? 0 : 1].clone().addScaledVector(q.racket, 0.5);
        if (i > 40)
          assert.ok(top.z - q.head.z > 0.25 && top.y > 1.4, `${hand} ${x}: racket in front after ${i / 120} s`);
      }
    }
});

test('to the backhand corner: racket leg across first, shuffle steps, no hop, back to the net on the way, and a lunge on the racket leg', () => {
  const loft = { kind: 'loft', elev: 0.62 },
    feed = { at: [0.1, 3.4], from: [-0.5, 1.2, -3.2], to: [-1.7, 6.3], style: loft, margin: 0.15, name: 'Clear' };
  for (const speed of [2.2, 2.5])
    for (const hand of [1, -1])
      for (const height of ['short', 'tall']) {
        const { frames, hit, met } = answer({ ...feed, speed }, 'clear', { hand, height, hold: 0.4 }),
          racket = hand === 1 ? 1 : 0,
          who = `${speed} ${hand} ${height}`,
          along = f =>
            (f.feet[racket].z - f.feet[1 - racket].z) * 0.8 - (f.feet[racket].x - f.feet[1 - racket].x) * hand * 0.6; // towards that corner
        assert.equal(hit.stroke, 'high backhand', who);
        assert.ok(hit.pt.y > 0.9 && hit.pt.y < 2, `${who}: hit at ${hit.pt.y}, not at the shoulder`);
        // step and close: once the racket foot is in front it stays there, all the way to the lunge
        const first = frames.findIndex(f => f.t > -1 && along(f) > 0.05),
          after = frames.slice(first).filter(f => f.t < 0);
        assert.ok(first > 0 && after.every(f => along(f) > -0.06), `${who}: the feet pass each other`);
        assert.ok(
          frames.some(f => f.t < -0.3 && f.hips > 1.4),
          `${who}: hips never turned round on the way`,
        );
        // both feet off the floor at once only in the split step
        assert.ok(
          !frames.some(f => f.t > -0.85 && f.t < -0.3 && f.feet[0].y > 0.17 && f.feet[1].y > 0.17),
          `${who}: hopped`,
        );
        const struck = frames.reduce((a, b) => (Math.abs(b.t - 0.08) < Math.abs(a.t - 0.08) ? b : a));
        assert.ok(along(struck) > 0.45, `${who}: racket foot ${along(struck)} ahead at the hit`);
        assert.ok(met < 0.06, `${who}: ${met} from the shuttle`);
      }
});

test('under a high shuttle they wait with the racket leg behind them, whatever they played before', () => {
  for (const hand of [1, -1]) {
    const g = new Game({ level: LEVELS.County, cpu: [true, true], rng: seeded(21), target: 21 }),
      memo = [{}, {}],
      since = [0, 0],
      seen = { long: 0, square: 0 },
      racket = hand === 1 ? 1 : 0;
    let starts = 0,
      shots = 0;
    for (const p of g.players) p.hand = hand;
    for (let i = 0; i < 120 * 110; i++) {
      g.step(1 / 120);
      shots += g.events.splice(0).filter(e => e.type === 'hit').length;
      if (i % 2) continue;
      g.players.forEach((p, k) => {
        const was = memo[k].loaded,
          q = makePose(p, g, memo[k], 1 / 60);
        if (memo[k].loaded && !was) starts++;
        since[k] = memo[k].loaded ? since[k] + 1 : 0;
        if (since[k] <= 20) return;
        seen[p.stance]++;
        const behind = (q.feet[racket].z - q.feet[1 - racket].z) * p.side;
        assert.ok(behind > 0.1, `racket foot only ${behind} behind at ${g.now}`);
      });
    }
    assert.ok(seen.long > 60, JSON.stringify(seen)); // the hard case: racket leg in front after their own drop or smash
    assert.ok(starts < shots, `${starts} times in ${shots} shots: no changing their mind`);
  }
});

// One of theirs, from half a second before the hit to half a second after it.
function serveOf(key, hand = 1) {
  const g = new Game({ level: LEVELS.County, cpu: [false, false], rng: () => 0.5 }),
    p = g.players[0],
    m = {},
    rows = [];
  p.hand = hand;
  g.server = 0;
  g.newRally();
  for (let i = 0; i < 330 && !(p.swing && g.now > p.swing.at + 0.5); i++) {
    if (i === 90) g.press(p, key);
    const before = g.shuttle();
    if (p.key && g.phase === 'serve' && g.now - p.keyAt >= 0.6) {
      g.release(p);
      rows.shuttle = Math.hypot(p.swing.pt.x - before.x, p.swing.pt.y - before.y, p.swing.pt.z - before.z);
    }
    g.step(1 / 120);
    if (i % 2) rows.push({ t: g.now, arm: armOf(makePose(p, g, m, 1 / 60), hand > 0 ? 1 : 0) });
  }
  return Object.assign(rows, { at: p.swing.at });
}
test('serving, the racket arm stays in its joints and the elbow never jumps, and neither does the shuttle', () => {
  for (const key of ['drop', 'clear'])
    for (const hand of [1, -1]) {
      const rows = serveOf(key, hand);
      assert.ok(rows.shuttle < 0.01, `${key}: the shuttle jumps ${rows.shuttle} m`);
      rows.forEach(({ t, arm }, i) => {
        if (t < rows.at - 0.6) return;
        const s = strain(arm.u, arm.f),
          u = rows[i - 1].arm.u,
          turn = Math.acos(Math.min(1, u[0] * arm.u[0] + u[1] * arm.u[1] + u[2] * arm.u[2])) * 57.3;
        assert.ok(s < 0.4, `${key}: out of joint by ${s} at ${t - rows.at}`);
        assert.ok(turn < 34, `${key}: the elbow swings ${turn} degrees in one picture, at ${t - rows.at}`);
      });
    }
});
test('after the hit the racket flows on and comes home: it never stands still like a statue', () => {
  const still = {};
  for (const seed of [3, 4]) {
    const g = new Game({ level: LEVELS.County, cpu: [true, true], rng: seeded(seed), target: 21 }),
      memo = [{}, {}],
      was = [null, null];
    for (let i = 0; i < 120 * 90; i++) {
      g.step(1 / 120);
      g.events.length = 0;
      if (i % 2) continue;
      g.players.forEach((p, k) => {
        const q = makePose(p, g, memo[k], 1 / 60),
          r = q.lefty ? 0 : 1,
          tip = q.hands[r].clone().addScaledVector(q.racket, 0.55).sub(q.shoulders[r]),
          t = p.swing ? g.now - p.swing.at : 9;
        if (was[k] && t > 0.1 && t < 0.45 && /clear|drive|smash/.test(memo[k].shot) && !memo[k].net && !p.swing.serve) {
          const l = (still[memo[k].stroke] ??= [0, 0]);
          l[1]++;
          if (tip.distanceTo(was[k]) * 60 < 0.8) l[0]++;
        }
        was[k] = tip;
      });
    }
  }
  for (const [stroke, [n, all]] of Object.entries(still))
    assert.ok(n / all < 0.12, `${stroke}: still in ${n} of ${all}`);
});
