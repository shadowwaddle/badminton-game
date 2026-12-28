// Between points: nobody is frozen and nobody teleports. Whoever has the shuttle on their side fetches it, sends it over if the other player serves,
// and both walk to their places. The next rally starts when they are standing there.
import { clamp, lerp, solveShot, velocity, trajectory, sample } from './physics.js';
const PICK = 0.62,
  WIND = 0.3,
  CATCH = 0.95,
  LIMIT = 9;
const ease = u => {
    u = clamp(u, 0, 1);
    return u * u * (3 - 2 * u);
  },
  mix = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), z: lerp(a.z, b.z, u) });

export function startRest(g, spot) {
  g.rest = { stage: 'down', spot, owner: spot.z > 0 ? 0 : 1, at: g.now, hurry: false };
  for (const p of g.players) {
    p.face = 0;
    p.idle = 9;
  }
}
// In the free hand, wherever the body is facing. face 0 looks at the net.
export function carry(p) {
  const c = Math.cos(p.face ?? 0),
    n = Math.sin(p.face ?? 0),
    s = p.side,
    f = { x: -s * n, z: -s * c },
    r = { x: s * c, z: -s * n };
  return { x: p.x + f.x * 0.27 - r.x * 0.2 * p.hand, y: 1 + p.y, z: p.z + f.z * 0.27 - r.z * 0.2 * p.hand };
}
const feedPoint = p => ({ x: p.x + p.side * p.hand * 0.32, y: 0.95, z: p.z - p.side * 0.5 });
export function restShuttle(g) {
  const r = g.rest,
    p = g.players[r.owner],
    u = g.now - r.at;
  if (r.stage === 'down') return r.spot;
  if (r.stage === 'pick') return mix(r.spot, carry(p), ease((u / PICK - 0.45) / 0.55));
  if (r.stage === 'held') return r.from ? mix(r.from, carry(p), ease(u / 0.22)) : carry(p);
  if (r.stage === 'wind') return mix(carry(p), feedPoint(p), ease(u / WIND));
  return sample(r.traj, g.now);
}
// A tap: send the shuttle over now, or simply hurry things along.
export function nudge(g, p) {
  const r = g.rest;
  if (g.phase !== 'point' || !r || g.now - g.phaseAt < 0.5) return;
  if (r.stage === 'held' && r.owner === p.index && p.index !== g.server) feed(g, p);
  else r.hurry = true;
}
function feed(g, p) {
  const r = g.rest;
  if (r.stage !== 'held') return;
  Object.assign(r, { stage: 'wind', at: g.now });
  p.swing = { from: g.now, at: g.now + WIND, pt: feedPoint(p), feed: true };
}

export function tidy(g, dt, input) {
  const r = g.rest,
    server = g.players[g.server],
    spots = g.places(),
    since = g.now - g.phaseAt,
    age = g.now - r.at,
    set = (stage, more) => Object.assign(r, { stage, at: g.now, from: null }, more),
    home = p => Math.hypot(spots[p.index].x - p.x, spots[p.index].z - p.z);
  if (r.stage === 'wind' && age >= WIND) {
    const p = g.players[r.owner],
      from = feedPoint(p),
      to = { x: spots[server.index].x, z: spots[server.index].z + server.side * 0.5 },
      s = solveShot(from, to, { kind: 'loft', elev: 0.85 }, 0.4);
    p.vx = p.vz = 0;
    set('over', { traj: trajectory(from, velocity(from, to, s.speed, s.elev), g.now) });
    g.emit('feed', { player: p.index, pt: from });
  } else if (r.stage === 'over') {
    const q = sample(r.traj, g.now),
      falling = q.y < sample(r.traj, g.now - 0.02).y;
    if (falling && q.y < 1.3 && q.z * server.side > 0 && Math.hypot(q.x - server.x, q.z - server.z) < CATCH) {
      set('held', { owner: server.index, from: q });
      g.emit('caught', { player: server.index });
    } else if (g.now >= r.traj.end) {
      const l = r.traj.land;
      set('down', { spot: { x: l.x, y: 0.04, z: l.z }, owner: l.z > 0 ? 0 : 1 });
    } // nobody there: go and get it
  } else if (r.stage === 'pick' && age >= PICK) {
    set('held');
  }
  for (const p of g.players) {
    if (p.y > 0 || p.step || g.now < p.lungeUntil || g.now < p.freeAt) {
      if (!g.cpu[p.index]) p.idle = 9;
      continue;
    } // finish the lunge or dive first
    // The player's own thumb comes first. Left alone, they see to it themselves.
    const st =
      g.cpu[p.index] || since > LIMIT
        ? null
        : (input.stick ?? {
            x: input.x || 0,
            y: input.y || 0,
            mag: Math.min(1, Math.hypot(input.x || 0, input.y || 0)),
          });
    const mine = r.owner === p.index,
      busy = mine && (r.stage === 'pick' || r.stage === 'wind'),
      led = !!st && st.mag > 0.15;
    p.idle = led ? 0 : p.idle + dt;
    let tx = 0,
      tz = 0,
      look = null,
      d = 9;
    if (mine && r.stage === 'down') {
      d = Math.hypot(clamp(r.spot.x, -6, 6) - p.x, clamp(Math.abs(r.spot.z), 0.4, 9) * p.side - p.z);
      if (since > 0.5 && d < 0.72) {
        set('pick');
        g.emit('pick', { player: p.index });
        p.vx = p.vz = 0;
        look = r.spot;
        continue;
      }
    }
    if (!busy) {
      if (led) {
        const l = Math.hypot(st.x, st.y) || 1;
        tx = (st.x / l) * p.side * 3.1 * st.mag;
        tz = (-st.y / l) * p.side * 3.1 * st.mag;
      } else if (since > 0.75 && p.idle > 0.3) {
        const fetch = mine && r.stage === 'down',
          to = fetch ? r.spot : spots[p.index],
          dx = to.x - p.x,
          dz = to.z - p.z,
          l = Math.hypot(dx, dz),
          v = Math.min(r.hurry || since > 6 ? 2.9 : l > 3 ? 2.3 : 1.6, l * 3.5); // a walk, and a jog only if they are in a hurry
        if (l > (fetch ? 0.3 : 0.12)) {
          tx = (dx / l) * v;
          tz = (dz / l) * v;
        }
      }
    }
    const k = 1 - Math.exp(-(tx || tz ? 7 : 11) * dt);
    p.vx += (tx - p.vx) * k;
    p.vz += (tz - p.vz) * k;
    p.x = clamp(p.x + p.vx * dt, -6, 6);
    p.z = clamp((p.z + p.vz * dt) * p.side, 0.4, 9) * p.side;
    const v = Math.hypot(p.vx, p.vz);
    if (busy && r.stage === 'pick') look = r.spot;
    const lx = look ? look.x - p.x : p.vx,
      lz = look ? look.z - p.z : p.vz; // turn to walk; face the net to stand
    const want = v > 0.5 || (look && Math.hypot(lx, lz) > 0.15) ? Math.atan2(-lx * p.side, -lz * p.side) : 0,
      turn = want - p.face;
    p.face += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-8 * dt));
    if (mine && r.stage === 'held' && p !== server) {
      // to send it over: wait for the server to be there, but not for ever
      const wait = g.now - r.at;
      if (wait > (g.cpu[p.index] ? 0.4 : 1.1) && ((home(server) < 0.8 && Math.abs(p.x) < 3) || wait > 2.6)) feed(g, p); // and not from beside the stands
    }
  }
  if (since > 16) {
    g.emit('next');
    return g.newRally();
  } // whatever happened, play on
  const inPlace = g.players.every(
    p => home(p) < (p.idle > 0.3 ? 0.16 : 0.5) && Math.hypot(p.vx, p.vz) < (p.idle > 0.3 ? 0.5 : 4) && p.y <= 0,
  );
  if (r.stage === 'held' && r.owner === g.server && g.now - r.at > 0.4 && since > 1.5 && inPlace) {
    g.emit('next');
    g.newRally(true);
  }
}
