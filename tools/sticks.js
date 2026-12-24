// Plays a match the way a thumb would, at human speed: stick, shots that lunge, and swipes back to jump. Usage: node tools/sticks.js Club
import { Game, PACE } from '../src/game.js';
import { LEVELS } from '../src/ai.js';
import { gauss } from '../src/physics.js';
import { seeded } from './simulate.js';

const d2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
function play(name, swipes, seed, react, good = false) {
  const rng = seeded(seed),
    g = new Game({ level: LEVELS[name], target: 11, rng }),
    me = g.players[0],
    n = { won: 0, total: 0, shots: 0, moves: 0, kinds: {}, trips: 0, steps: 0 };
  let flight = null,
    swiped = null,
    seen = 0,
    err = 0,
    serveAt = 0,
    off = 0,
    st = { x: 0, y: 0, mag: 0 };
  for (let i = 0; i < 120 * 500 && g.phase !== 'over'; i++) {
    if (g.traj !== flight) {
      flight = g.traj;
      seen = g.now;
      err = gauss(rng) * (good ? 0.042 : 0.056) * PACE;
      off = gauss(rng) * 0.25;
    }
    if (g.phase === 'serve') {
      st = { x: 0, y: 0, mag: 0 };
      if (g.server === 0) {
        if (!me.key && g.now - g.phaseAt > 0.7) {
          g.press(me, 'clear');
          serveAt = g.now + 0.6 + err;
        } else if (me.key && g.now >= serveAt) g.release(me);
      }
    } else if (g.phase === 'rally' && g.now - seen > react * PACE) {
      const mine = g.hitter === 0,
        it = mine ? null : g.intercept(me),
        c = g.contact(me),
        from = me,
        to = it ?? { x: 0, z: 3.6 };
      const dx = to.x - from.x,
        dz = to.z - from.z,
        d = Math.hypot(dx, dz);
      if (d < 0.25 || mine) st = { x: 0, y: 0, mag: 0 };
      else {
        const a = Math.atan2(-dz, dx) + off;
        const was = st.mag;
        st = { x: Math.cos(a), y: Math.sin(a), mag: 1 };
        if (!was) n.trips++;
      }
      if (swipes && it && it.pt.y > 1.9 && it.z > 4.4 && swiped !== flight && it.t - g.now < 0.7 && me.stamina > 0.35) {
        swiped = flight;
        g.explode(me, it.x - me.x, it.z - me.z);
      }
      if (swipes && it && g.last.kmh > 200 && swiped !== flight && d2(it, me) > 0.8) {
        swiped = flight;
        if (d2(it, me) > 1.9) g.explode(me, it.x - me.x, it.z - me.z);
        else g.react(me, it.x - me.x, it.z - me.z);
      }
      const near = it && it.pt.y < 1.75 && Math.hypot(it.x - me.x, it.z - me.z) < 2.3 && it.t - g.now < 0.6;
      if (!mine && !me.key && ((c && c.t - g.now < 0.3) || near)) {
        g.press(me, 'drop');
        me.key = ['drop', 'clear', 'clear', 'smash', 'smash'][(rng() * 5) | 0];
        me.aim = { x: good ? (g.players[1].x > 0 ? -1 : 1) * (0.4 + rng() * 0.45) : rng() * 1.6 - 0.8, y: 0 };
      }
      if (me.key && c && g.now >= c.t + err) g.release(me);
    }
    g.step(1 / 120, { stick: st });
    for (const e of g.events.splice(0)) {
      if (e.type === 'point') {
        n.total++;
        n.won += e.winner === 0;
        n.shots += e.shots;
      }
      if (e.player === 0 && /^(step|jump|lunge|dive|quick)$/.test(e.type)) {
        n.kinds[e.type] = (n.kinds[e.type] || 0) + 1;
        if (e.type !== 'quick') n.steps++;
      }
    }
  }
  return n;
}
// A learner reacts slowly and hits anywhere; a decent player is quicker, cleaner, and aims away from the opponent.
for (const l of process.argv.slice(2))
  for (const [who, mode, react, good] of [
    ['learner', true, 0.38, false],
    ['decent ', true, 0.26, true],
  ]) {
    const a = [1, 2, 3, 4].map(s => play(l, mode, s, react, good)),
      sum = k => a.reduce((x, y) => x + y[k], 0);
    console.log(
      l.padEnd(9),
      `${who}: won ${((100 * sum('won')) / sum('total')).toFixed(0)}%, rally ${(sum('shots') / sum('total')).toFixed(1)}, strides per shot ${(sum('steps') / (sum('shots') / 2)).toFixed(1)}`,
      JSON.stringify(a[0].kinds),
    );
  }
