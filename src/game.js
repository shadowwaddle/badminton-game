// The match itself: movement, swings, rules and scoring. No rendering in here.
import { COURT, clamp, lerp, gauss, solveShot, velocity, trajectory, sample } from './physics.js';
import { think } from './ai.js';
import { abilities } from './stats.js';
import { startRest, restShuttle, tidy, carry } from './between.js';

export const PACE = 1; // speed of play, the same at every level
export const REACH = 1.3,
  LUNGE_REACH = 1.7,
  DIVE_REACH = 1.95;
export const PERFECT = 0.05,
  WINDOW = 0.18;
export const DROP = 0.27; // how long into a high serve the fingers let go
export const HOLD = 0.3; // longest a set player can keep the racket back past the sweet moment, waiting for the opponent to commit
// Footwork: shuffle steps from the stick or keys; a swipe or double tap explodes into a jump out, big lunge or dive.
const STEP = 0.95,
  LUNGE = 1.4,
  BIG_LUNGE = 2.2,
  DIVE = 2.9,
  JUMP = 2.1,
  JUMP_COST = 0.1,
  TIRED = 0.14;
// The charged jump: get under a high shuttle early, wait there with the legs bent, and let go. LOAD: seconds from the first bend to all of it.
export const LOAD = 0.55;
const BEND = 0.12, // a thumb that only passes through the middle does not bend the knees
  UNDER = 0.95, // how near to the right place is near enough
  SPRING = { up: 0.85, cost: 0.08, pace: 0.1, steep: 0.07, land: 0.16 }; // all of it: extra take-off speed, energy, smash pace and steepness, and the heavier landing
// Backpedalling is slow, and turning round costs a beat: that is what pushes and clears play on. A dash skips both.
const BACKPEDAL = 0.63,
  TURN = 0.12,
  DASH = 2,
  REFLEX = 0.9,
  SAVE = 1.9; // SAVE: how far away a shot will still lunge for the shuttle by itself
// Stance as the other player strikes. 'long': racket foot forward, ready to drive in or push off it, turn and go back. 'square': side by side, ready to cover a smash.
// How well each one starts in each direction.
export const STANCE = { long: { fwd: 1.2, back: 1.12, side: 0.76 }, square: { fwd: 0.84, back: 0.95, side: 1.2 } };
// Every fresh push bursts off the mark; the strides after it are ordinary running. The split-step hop is for show and never holds anyone up.
export const BURST = 1.32;
const RUN = 0.8,
  GRIP = 25, // how fast the body takes up what the feet ask for: nobody starts, turns or stops in an instant
  SETTLED = 3.2,
  SNAP = 0.45;
// Under the thumb: lightly held is soft steps, dragged out past SOFT is a push. HOP is how long the split step has the feet off the floor.
export const SOFT = 0.55;
const HOP = 0.11,
  LOADED = 0.65,
  GALLOP = 0.27;
// Following a smash or drop in: when it comes back short, nobody shuffles. Off the back foot, two running strides and a lunge, straight to the net.
// In 44 filmed matches (ShuttleSet, 2,979 of these runs) it is 3 m in 0.93 s from the reply, 3.7 m/s with the start and the lunge in it.
const DEEP = 4, // how far back such a shot is played
  SHORT = 3.4, // how near the net the reply comes down
  WORTH = 1.5, // and how far away that is at least
  RUSH = 1.42; // how fast, against ordinary footwork
// Distance covered at fraction u of a move. k is how explosive it is: 0 glides, 1.2 bursts and then plants.
const covered = (s, u) => s.len * ((1 + s.k / 2) * u - (s.k / 2) * u * u);
// What each stroke gives up or gains. Early and in the air is best; a high backhand is a rescue.
const STROKES = {
  'jump forehand': { power: 1.12, control: 1, label: '' },
  forehand: { power: 1, control: 1, label: '' },
  'round the head': { power: 0.95, control: 0.93, label: 'Round-the-head' },
  'late forehand': { power: 0.78, control: 0.82, label: 'Late' },
  'high backhand': { power: 0.66, control: 0.78, label: 'Backhand' },
  backhand: { power: 0.95, control: 0.97, label: 'Backhand' },
};
// Round the head or backhand. ROUND: seconds it takes to turn side-on and swing once there. TURNED: from here to the hit, there is no turning back.
const ROUND = 0.2,
  TURNED = 0.5;
// What somebody can have learned, or not yet: Game's `moves`. Without a list a player knows it all, as everywhere outside a career.
// backhand: getting a high one all the way back from there. Whoever has not learned that only has a drop.
export const MOVES = ['jump', 'load', 'round', 'backhand', 'hold', 'dive', 'rush'];
const knows = (p, move) => !p.moves || p.moves.includes(move);
// A move that is new is a weak one: { backhand: { k: 0 to 1, way: 'high' | 'punch' | 'cross' }, jump: { k } }. What is not in there is mastered,
// all but the spinning net shot (spin: { k }), which nobody has who was not taught it.
const green = (p, move) => 1 - (p.knack[move]?.k ?? 1);
const other = p => 1 - p;
export const wentIn = (name, p) => /smash|drop/i.test(name) && p.z * p.side > DEEP;
// Clears and lifts: taken early the racket face is still open and it goes up; taken late it has turned over and it goes flat.
const height = (elev, err) => elev + (err < 0 ? 0.2 * clamp(-err / 0.11, 0, 1) : -0.42 * clamp(err / 0.12, 0, 1));

class Player {
  constructor(index, name, speed, stats, traits, height) {
    this.index = index;
    this.side = index === 0 ? 1 : -1; // side of the net, sign of z
    this.hand = 1; // the racket hand: 1 right, -1 left. Everything about it is a mirror image
    this.name = name;
    this.can = abilities(stats, traits, height); // see stats.js
    this.speed = speed * this.can.speed;
    this.perfect = PERFECT * this.can.ease;
    this.window = WINDOW * this.can.ease;
    this.stamina = 1;
    this.reset(0, this.side * 3.6);
  }
  reset(x, z) {
    this.x = x;
    this.z = z;
    this.vx = this.vz = this.ux = this.uz = 0;
    this.y = this.vy = 0;
    this.step = null;
    this.want = null;
    this.leap = null;
    this.load = null; // knees bent for a charged jump: { at }
    this.jarred = null; // { at, by }: a racket shaken by a hard smash
    this.lift = 0; // how much of a charge the jump they are in had, 0 to 1
    this.restAt = null;
    this.there = null;
    this.moved = null;
    this.stance = 'long';
    this.started = null;
    this.backpedal = BACKPEDAL * this.can.retreat;
    this.push = null;
    this.lastTap = null;
    this.splitAt = -9;
    this.key = null;
    this.keyAt = 0;
    this.aim = { x: 0, y: 0 };
    this.swing = null;
    this.pending = null;
    this.sweet = null;
    this.fooledAt = -9;
    this.busyUntil = 0;
    this.freeAt = 0;
    this.went = null;
    this.wentIn = false; // the last shot was a smash or drop from the back
    this.rushFor = null; // the short reply they run in for
    this.sprint = 0;
    this.way = null; // on the backhand side: { back: a backhand, or round the head; late: beaten to that corner }
    this.lungeUntil = 0;
    this.lungeDir = null;
    this.diving = false;
    this.ai = null;
    this.face = 0;
    this.idle = 9;
    this.fore = 0;
    this.drv = null;
    this.boost = null;
    this.gallop = 0;
    this.paced = 0;
    this.at = null;
    this.sprung = null;
  }
}

export class Game {
  constructor({
    level,
    target = 21,
    assist = false,
    names = ['You', 'Computer'],
    cpu = [false, true],
    rng = Math.random,
    stats = [],
    traits = [], // up to three each: see traits.js
    heights = [], // how tall each of them is: see heights.js
    moves = [], // what each of them has learned so far: see MOVES
    knacks = [], // moves they have only just learned: see `green`
    levels = [], // a computer player of its own strength, in place of `level`
    win = 2, // games needed to take the match
  }) {
    Object.assign(this, { level, target, assist, cpu, rng, win });
    this.players = names.map((n, i) => {
      const own = levels[i] ?? level;
      return Object.assign(new Player(i, n, cpu[i] ? own.speed : 3.7, stats[i], traits[i], heights[i]), {
        level: own,
        moves: moves[i] ?? null,
        knack: knacks[i] ?? {},
        shown: 0, // backhand clears so far
      });
    });
    this.now = 0;
    this.score = [0, 0];
    this.games = [0, 0];
    this.server = rng() < 0.5 ? 0 : 1;
    this.events = [];
    this.newRally();
  }
  emit(type, data = {}) {
    this.events.push({ type, ...data });
  }

  // Where the two of them stand to serve and receive. Even scores serve from the right.
  places() {
    const box = this.score[this.server] % 2 === 0 ? 1 : -1;
    return this.players.map(p =>
      p.index === this.server
        ? { x: p.side * box * 0.75, z: p.side * 2.5 }
        : { x: p.side * box * 1.1, z: p.side * 3.7 },
    );
  }
  newRally(walked = false) {
    const at = this.places();
    this.phase = 'serve';
    this.phaseAt = this.now;
    this.traj = null;
    this.rest = null;
    this.hitter = null;
    this.shots = 0;
    this.serveFlight = false;
    this.sting = 1; // how much the last shot spoils the reply (stats.js)
    this.box = this.score[this.server] % 2 === 0 ? 1 : -1;
    for (const p of this.players) {
      const q = walked ? p : at[p.index],
        face = walked ? p.face : 0;
      p.reset(q.x, q.z);
      p.face = face;
      p.stamina = Math.min(1, p.stamina + 0.12 * p.can.breath);
    } // a breather between points
  }

  // The shuttle before it is served. Short, flick and drive serves are played out of the fingers with a backhand; high ones are dropped into an underarm swing.
  serveHold() {
    const p = this.players[this.server],
      s = p.side,
      f = p.fore,
      u = clamp((this.now - this.phaseAt) / 0.4, 0, 1),
      k = u * u * (3 - 2 * u),
      c = carry(p);
    const to = p.key
        ? { x: lerp(0.06, 0.28, f), y: lerp(1.06, 1.3, f), z: lerp(0.52, 0.8, f) }
        : { x: 0.1, y: 1.12, z: 0.44 },
      q = p.key ? clamp((this.now - p.keyAt) / 0.22, 0, 1) : 1,
      w = q * q * (3 - 2 * q);
    const x = lerp(0.1, to.x, w),
      y = lerp(1.12, to.y, w),
      z = lerp(0.44, to.z, w);
    return { x: lerp(c.x, p.x + s * p.hand * x, k), y: lerp(c.y, y, k), z: lerp(c.z, p.z - s * z, k) };
  }
  serveHand() {
    const p = this.players[this.server],
      h = this.serveHold(),
      t = p.key ? Math.max(0, this.now - p.keyAt - DROP) : 0;
    h.y = Math.max(0.6, h.y - 4.9 * t * t * p.fore);
    return h;
  }
  shuttle() {
    if (this.phase === 'point' && this.rest) return restShuttle(this);
    if (!this.traj) return this.serveHand();
    return sample(this.traj, this.now);
  }

  // After a clear or a lift they can hit down: square up to go side to side. After anything else, and always near the net: racket foot forward.
  readStance(p) {
    return this.traj && Math.abs(p.z) > 2.2 && /clear|lift|high serve|flick serve/i.test(this.last?.name)
      ? 'square'
      : 'long';
  }
  // Push-off from the stance, for the first move after they strike. Going back from a long stance is a turn off the front foot, not a backpedal.
  pushOff(p, x, z) {
    if (this.hitter === p.index || p.started === this.traj || !this.traj) return 1;
    p.started = this.traj;
    const s = STANCE[p.stance],
      f = -z * p.side,
      a = Math.abs(f),
      k = (a * a * (f > 0 ? s.fwd : s.back) + x * x * s.side) / (a * a + x * x || 1);
    if (k < 0.92) this.emit('stuck', { player: p.index });
    return k;
  }
  // Where to wait: a step up behind a tight shot, a step back and towards the straight smash after a high one.
  baseOf(p) {
    const far = this.hitter === p.index && this.traj ? clamp(this.traj.land.x * 0.15, -0.35, 0.35) : 0;
    return { x: far, z: p.side * (p.stance === 'long' ? 3.35 : 3.8) };
  }
  // Somebody else's smash is on its way: low bodies are down there already, long ones have to fold up first (heights.js).
  guard(p) {
    const l = this.last;
    if (this.hitter === p.index || !/mash|kill/i.test(l?.name ?? '')) return 1;
    return lerp(1, p.can.guard, clamp((l.kmh - 220) / 110, 0, 1)); // a slow one is no trouble to anybody
  }
  // Is this the moment to run in? Settled once, as the other one hits.
  follow(p) {
    const { land, net } = this.traj,
      z = land.z * p.side;
    p.rushFor =
      knows(p, 'rush') && p.wentIn && net !== 'net' && z > 0 && z < SHORT && p.z * p.side - z > WORTH
        ? this.traj
        : null;
    p.wentIn = false;
  }
  rushing(p) {
    return !!this.traj && p.rushFor === this.traj && this.phase === 'rally';
  }
  pace(p) {
    return p.speed * this.guard(p);
  }
  reach(p) {
    const far = this.now < p.lungeUntil ? (p.diving ? DIVE_REACH : LUNGE_REACH) : p.y > 0 ? REACH * p.can.span : REACH;
    // Against a smash a short one is down there already and covers as much as anybody; it is never more than that.
    const arm = p.can.arm * this.guard(p);
    return far * (p.can.arm < 1 ? Math.min(1, arm) : arm);
  }

  // A shuttle on the backhand side: go round the head, or turn and take it as a backhand? Whoever is there early goes round it; whoever would be
  // late turns their back. Once the body has begun to turn, that is what it is: nobody spins round again for the other one.
  intend(p) {
    if (this.phase !== 'rally' || !this.traj || this.hitter === p.index) return void (p.way = null);
    if (p.way?.traj !== this.traj) p.way = null;
    if (p.way?.set || p.pending) return;
    // always asked about the high one: whoever turns out to be quick enough after all goes round it
    const was = p.way;
    if (was?.late) p.way = { ...was, late: false };
    const c = this.contact(p) ?? this.intercept(p);
    p.way = was;
    if (!c) return;
    const left = c.t - this.now,
      side = p.side * p.hand,
      right = (c.pt.x - p.x) * side; // from where they stand now, not from where they hope to be
    if (right > -0.1 && !p.way) return;
    // beaten to the back corner: a long lunge with the back to the net, and the shuttle has come down to the shoulder
    let late = !!p.way?.late || (c.pt.z * p.side > 5 && (c.pt.z - p.z) * p.side > 0.5),
      back = true;
    if (c.pt.y > 1.75) {
      // the way to stand under it, a little to the backhand side and not in front of it
      const need = Math.hypot(Math.max(0, -0.3 - right), Math.max(0, (c.pt.z - p.z) * p.side - 0.1));
      const spare = left - ROUND - need / (this.pace(p) * (p.y > 0 ? 1.3 : 0.85));
      // whoever has not learned it goes round all the same, only not at the last moment: a backhand is what is left when there is no time
      back = spare < (knows(p, 'round') ? 0 : 0.06) + (p.way ? (p.way.back ? 0.16 : -0.16) : 0); // no dithering
      late = back;
    }
    // they may think again once, not to and fro
    const again = !!p.way && back !== p.way.back;
    if (again && p.way.again) {
      back = p.way.back;
      late = p.way.late;
    }
    p.way = { traj: this.traj, back, late: back && late, set: left < TURNED, again: !!p.way?.again || again };
  }

  // Beaten to the backhand corner. Nobody stands there and reaches up: it is let down to the shoulder and hit from a lunge, out to the side.
  beaten(p) {
    return !!p.way?.late && p.way.traj === this.traj;
  }

  // Which stroke a contact point calls for. `right` is the racket side. at: where the player will be.
  stroke(p, pt, at = p) {
    const right = (pt.x - at.x) * p.side * p.hand,
      behind = (pt.z - at.z) * p.side,
      air = at.y > 0.05;
    const way = p.way && p.way.traj === this.traj ? p.way : null,
      turned = way?.back;
    if (this.beaten(p) && right < 0.2 && pt.y > 0.9 && pt.z * p.side > 4) return 'high backhand';
    if (pt.y < 1.75) return right < (turned ? 0.2 : -0.05) ? 'backhand' : 'forehand';
    if (turned && right < 0.2 && (behind > -0.2 || right < -0.95)) return 'high backhand';
    if (right < -0.12)
      return behind > (way ? 0.5 : 0.22) || right < (way ? -0.95 : -0.65) ? 'high backhand' : 'round the head';
    return behind > 0.25 ? 'late forehand' : air ? 'jump forehand' : 'forehand';
  }

  // The moment this player would meet the shuttle best from where they are heading.
  contact(p) {
    if (!this.traj || this.phase !== 'rally' || this.hitter === p.index) return null;
    const reach = this.reach(p),
      back = p.way?.traj === this.traj && p.way.back,
      beaten = this.beaten(p);
    let best = null,
      bestCost = Infinity;
    const pts = this.traj.pts,
      first = Math.max(0, Math.floor((this.now - p.window - pts[0].t) * 120));
    for (let i = first; i < pts.length; i++) {
      const q = pts[i];
      if (q.t > this.now + 1) break; // nobody commits to a swing further ahead than this
      if (q.z * p.side < 0.02 || q.y < 0.1) continue;
      const f = this.ahead(p, q.t - this.now);
      if (q.y > (beaten ? 2 : 2.85) * p.can.arm + f.y) continue;
      const px = f.x,
        pz = f.z;
      const d = Math.hypot(q.x - px, q.z - pz);
      if (d > reach) continue;
      const lat = (q.x - px) * p.side * p.hand,
        off = beaten ? lat + 0.7 : back ? lat + 0.4 : q.y > 1.75 ? lat - 0.1 : Math.abs(lat) - 0.45; // overhead in line, low shots out to either side
      const cost =
        Math.hypot(off, q.z - pz + p.side * (beaten ? 0.1 : 0.45)) +
        Math.abs(q.y - (beaten ? 1.55 : 2.5) * p.can.arm - f.y) * 0.55;
      if (cost < bestCost) {
        bestCost = cost;
        best = { t: q.t, pt: q, d };
      }
    }
    return best;
  }

  // Where the step or jump in progress will have put this player.
  ahead(p, dt) {
    if (dt <= 0) return p;
    const s = p.step,
      y = p.y > 0 ? Math.max(0, p.y + p.vy * dt - 4.905 * dt * dt) : 0,
      grip = p.drv?.rate ?? GRIP,
      e = Math.exp(-grip * dt);
    let gx = 0,
      gz = 0,
      ex = 0,
      ez = 0; // what the feet still have to cover, and how fast they will be going by then
    if (s) {
      const u0 = clamp((this.now - s.t0) / s.T, 0, 1),
        u1 = clamp((this.now + dt - s.t0) / s.T, 0, 1),
        d = covered(s, u1) - covered(s, u0),
        v = u1 < 1 ? (s.len / s.T) * (1 + s.k / 2 - s.k * u1) : 0;
      gx = s.x * d;
      gz = s.z * d;
      ex = s.x * v;
      ez = s.z * v;
    } else if (p.drv?.v) {
      // under the thumb: on to the shuttle if that is where they are going, otherwise a stride or so
      const q = p.drv,
        last = q.stop != null ? q.stop / q.v : 0.3,
        t = Math.min(dt, last);
      gx = q.x * q.v * t;
      gz = q.z * q.v * t;
      if (dt < last) {
        ex = q.x * q.v;
        ez = q.z * q.v;
      }
    }
    return { x: p.x + gx + ((p.ux - ex) * (1 - e)) / grip, z: p.z + gz + ((p.uz - ez) * (1 - e)) / grip, y };
  }

  // Where to run: the highest point on the path that can still be reached in time.
  // On foot by default, which is slow going backwards; dash: what an explosive move could reach.
  intercept(p, dash = false) {
    if (!this.traj || this.hitter === p.index) return null;
    const arm = p.side * p.hand,
      turned = p.way?.traj === this.traj && p.way.back,
      beaten = this.beaten(p);
    let best = null,
      bestScore = -Infinity;
    const first = Math.max(0, Math.floor((this.now - this.traj.pts[0].t) * 120));
    for (let i = first; i < this.traj.pts.length; i += 3) {
      const q = this.traj.pts[i];
      if (q.t < this.now || q.z * p.side < 0.05 || q.y > (beaten ? 1.75 : 2.5) * p.can.arm || q.y < 0.25) continue;
      const left = (q.x - p.x) * arm < (turned ? 0.1 : -0.3); // go round the head or take a backhand on that side rather than run past it
      const x = q.x + arm * (beaten ? 0.75 : q.y > 1.75 ? (left ? (turned ? 0.5 : 0.22) : -0.2) : left ? 0.5 : -0.4),
        z = p.side * clamp(q.z * p.side + (beaten ? 0.05 : 0.45), 0.45, 7.4);
      const far = Math.hypot(x - p.x, z - p.z),
        back = far > 0.01 ? clamp(((z - p.z) * p.side) / far, 0, 1) : 0;
      const late =
        Math.max(0, far - 0.5) /
          (this.pace(p) * (p.rushFor === this.traj ? 1.25 : dash ? 1.15 : lerp(1, p.backpedal, back))) +
        0.12 -
        (q.t - this.now);
      const score = late > 0 ? -10 - late * 10 : q.y - (q.t - this.now) * 0.35;
      if (score > bestScore) {
        bestScore = score;
        best = { x, z, t: q.t, pt: q, late };
      }
    }
    return best;
  }

  press(p, key) {
    if (p.key || p.pending || this.now < p.busyUntil) return;
    if (this.phase === 'serve' && (p.index !== this.server || this.now - this.phaseAt < 0.35)) return;
    if (this.phase !== 'serve' && this.phase !== 'rally') return;
    p.key = key;
    p.keyAt = this.now;
    p.aim = { x: 0, y: 0 };
  }
  release(p) {
    if (!p.key) return;
    const held = this.phase === 'rally' ? this.holding(p) : 0,
      key = p.key,
      charge = clamp((this.now - p.keyAt) / 0.45, 0, 1);
    const from = this.phase === 'serve' ? this.serveHand() : null; // where it is now, before they let go
    p.key = null;
    if (from) return this.serve(p, key, this.now - p.keyAt - 0.6, from);
    if (this.phase !== 'rally') return;
    // Set early and still waiting: not late, holding. The price is that the shuttle keeps falling.
    const here = held > 0 ? this.shuttle() : null;
    if (
      here &&
      here.y > 0.12 &&
      here.z * p.side > 0 &&
      Math.hypot(here.x - p.x, here.z - p.z) < REACH * p.can.arm + 0.15
    ) {
      const w = p.sweet,
        turned = w.key !== key || Math.abs(w.x - p.aim.x) > 0.8;
      p.pending = {
        at: this.now,
        key,
        charge,
        err: Math.max(0, held - HOLD * p.can.linger),
        aim: { ...p.aim },
        held: Math.min(held, HOLD * p.can.linger),
        turned,
      };
      p.swing = { from: p.keyAt, at: this.now, pt: here, stroke: this.stroke(p, here) };
      return;
    }
    let c = this.contact(p);
    if (!c && this.reachFor(p, true) === 'lunge') c = this.contact(p);
    const err = c ? this.now - c.t : 0;
    if (!c || err < -p.window * 1.4) {
      // nothing there to hit
      p.swing = { from: p.keyAt, at: this.now + 0.05, pt: null };
      p.busyUntil = this.now + 0.4;
      if (this.hitter !== p.index) this.emit('whiff', { player: p.index });
      return;
    }
    const at = err < 0 ? Math.max(this.now, c.t + (this.beaten(p) ? 0 : err * 0.5)) : this.now; // in the backhand corner it is always let down first
    p.pending = { at, key, charge, err, aim: { ...p.aim } };
    const pt = sample(this.traj, at);
    p.swing = { from: p.keyAt, at, pt, stroke: this.stroke(p, pt, this.ahead(p, at - this.now)) };
  }
  // Seconds this player has been holding a shot past its best moment, or 0. Only someone in position with the racket already back can.
  holding(p) {
    const w = p.sweet;
    if (!p.key || !w || w.traj !== this.traj || !w.set || !knows(p, 'hold')) return 0;
    const t = this.now - w.t;
    return t > p.perfect + 0.015 ? t : 0;
  }
  watchSweet(p) {
    if (!p.key || this.phase !== 'rally' || this.hitter === p.index || p.sweet?.traj === this.traj) return;
    const c = this.contact(p);
    if (!c || this.now < c.t) return;
    const s = p.step,
      steady =
        p.y <= 0 &&
        !(p.diving && this.now < p.lungeUntil) &&
        (s ? s.len < 0.5 || s.t0 + s.T - this.now < 0.06 : !p.drv || Math.hypot(p.vx, p.vz) < 1.1); // a lunge that has arrived counts
    p.sweet = { traj: this.traj, t: c.t, key: p.key, x: p.aim.x, set: steady && c.t - p.keyAt >= 0.18 && c.d < 1.35 };
  }
  // The little hop as the shuttle is struck, if standing or only drifting. Any push cuts straight through it.
  split(p) {
    const s = p.step,
      thumb = !this.cpu[p.index] && p.drv;
    if (
      p.y > 0 ||
      this.now < p.lungeUntil ||
      this.now < p.freeAt ||
      this.now - p.splitAt < 0.36 ||
      (s && (s.kind !== 'step' || s.len / s.T > SETTLED))
    )
      return false;
    p.step = null;
    if (!thumb) p.vx = p.vz = 0;
    p.splitAt = this.now;
    p.went = null;
    this.emit('split', { player: p.index });
    return true;
  }
  // A held shot arrives after the other player has guessed. They hesitate, and may already be going the wrong way.
  fool(foe, hold, turned) {
    if (!this.cpu[foe.index] || foe.y > 0) return; // a person is fooled by their own eyes, not by us
    foe.step = null;
    foe.freeAt = Math.max(foe.freeAt, this.now + 0.06 + 0.16 * Math.min(1, hold));
    if (this.rng() > hold * (1.05 - 0.5 * foe.level.smart) + (turned ? 0.2 : 0)) return;
    const l = this.traj.land,
      dx = foe.x - l.x,
      dz = foe.z - l.z,
      d = Math.hypot(dx, dz);
    if (d < 0.6) return;
    foe.step = {
      kind: 'step',
      x: dx / d,
      z: dz / d,
      len: 0.65,
      t0: this.now,
      T: 0.24,
      k: 0.7,
      ix: dx / d,
      iz: dz / d,
      reflex: true,
    };
    foe.fooledAt = this.now;
    this.emit('fooled', { player: foe.index });
  }
  // A movement key went down. One tap is one step; a second quick tap the same way explodes instead.
  tap(p, code, dx, dz) {
    if (this.phase !== 'rally') return;
    const again = p.lastTap && p.lastTap.code === code && this.now - p.lastTap.at < 0.28;
    p.lastTap = again ? null : { code, at: this.now };
    if (again && this.explode(p, dx, dz)) return;
    const l = Math.hypot(dx, dz) || 1;
    p.want = { x: dx / l, z: dz / l, at: this.now };
  }
  // Pull a direction on to the shuttle if it is roughly that way already.
  steer(p, x, z, far, cone = 0.6, dash = false) {
    if (this.hitter === p.index) {
      // our shot is on its way: moves lead back to base, and stop there
      const dx = -p.x,
        dz = p.side * 3.6 - p.z,
        d = Math.hypot(dx, dz);
      return d > 0.3 && (dx * x + dz * z) / d > 0.5 ? { x: dx / d, z: dz / d, d, i: null } : { x, z, d: far, i: null };
    }
    const i = this.intercept(p, dash);
    if (!i) return { x, z, d: far, i: null };
    const dx = i.x - p.x,
      dz = i.z - p.z,
      d = Math.hypot(dx, dz);
    return d > 0.05 && (dx * x + dz * z) / d > cone
      ? { x: dx / d, z: dz / d, d, i }
      : { x, z, d: d < 0.5 ? 0.5 : far, i: null };
  }
  // Playing a shot at a low shuttle lunges for it if a lunge will get there. Returns 'lunge' once under way, 'near' while still closing in.
  reachFor(p, now = false) {
    if (!this.grounded(p) || p.stamina < 0.05) return null;
    const i = this.intercept(p, true);
    if (!i || i.pt.y > 1.75) return null;
    const dx = i.x - p.x,
      dz = i.z - p.z,
      d = Math.hypot(dx, dz),
      left = i.t - this.now;
    // A smash gives no time for a full lunge: away from the body it takes a reflex step or a dive first.
    if (d < 0.45 || d > (this.last.kmh > 200 ? 0.85 : SAVE)) return null;
    const rate = this.pace(p) * (0.7 + 0.3 * Math.min(1, p.stamina / 0.6)) * 1.45,
      T = Math.min(BIG_LUNGE, d) / rate;
    if (T > left + 0.22) return null;
    const g = { x: dx / d, z: dz / d, d, i };
    if (left > T + 0.1 && !now) return { ...g, exact: true, reach: Math.min(1.2, d) };
    if (left > T + 0.45) return null;
    this.stretch(p, g, BIG_LUNGE, rate, false, 0.04);
    return 'lunge';
  }
  grounded(p) {
    return this.phase === 'rally' && p.y <= 0 && this.now >= p.lungeUntil && this.now >= p.busyUntil;
  }
  // A lift or a clear is on its way down to where they stand, in time to load the legs for it.
  under(p, i = this.intercept(p), near = UNDER) {
    if (!i || !knows(p, 'load') || !this.grounded(p) || this.now < p.freeAt || p.stamina < TIRED + 0.06) return false;
    this.traj.top ??= Math.max(...this.traj.pts.map(q => q.y));
    return (
      this.traj.top > 3 && i.pt.y > 1.9 && i.z * p.side > 1.6 && i.late <= 0 && Math.hypot(i.x - p.x, i.z - p.z) < near
    );
  }
  loading(p) {
    return p.load ? clamp((this.now - p.load.at) / LOAD, 0, 1) : 0;
  }
  crouch(p) {
    p.load = { at: this.now - BEND };
    this.emit('charge', { player: p.index });
  }
  // rest: the thumb lies in the middle of the stick, or the jump key is down. Moving it cancels at once and costs nothing.
  prime(p, rest, i) {
    if (!rest) {
      if (p.load) p.at = { traj: this.traj, x: 0, z: 0, mag: 0, free: true }; // the thumb has something else in mind: see drive()
      return void (p.load = p.restAt = null);
    }
    p.restAt ??= this.now;
    if (p.load) {
      if (!this.under(p, i, UNDER + 0.3)) p.load = null;
    } else if (this.now - p.restAt >= BEND && i && i.t - this.now > 0.15 && this.under(p, i)) this.crouch(p);
  }
  // Letting go. least: how long they must have been resting (seconds), so that a thumb which only stopped for a moment does not jump.
  // Far too early, or with the shuttle already gone, they simply stand up again.
  spring(p, least = 0) {
    const c = this.loading(p),
      held = p.load ? this.now - p.load.at : 0,
      i = p.load && this.intercept(p);
    p.load = null;
    if (!i || held < least || i.t - this.now > 1 || i.t - this.now < 0.05) return false;
    return this.hop(p, c);
  }
  // Straight up, for a jump smash or an early interception. c: how far it was charged.
  hop(p, c = 0) {
    if (this.phase === 'rally' && this.hitter === p.index && p.y <= 0) return this.split(p); // nothing to jump for: a split step
    if (!knows(p, 'jump') || !this.grounded(p) || p.stamina < TIRED) return false;
    const i = this.intercept(p),
      dx = i ? i.x - p.x : 0,
      dz = i ? i.z - p.z : 0,
      d = Math.hypot(dx, dz);
    p.vy = (3.75 + SPRING.up * c) * p.can.spring;
    p.y = 0.001;
    p.lift = c;
    p.stamina = Math.max(0, p.stamina - (0.07 + SPRING.cost * c) * p.can.tire * p.can.legs);
    p.want = null;
    p.step = {
      kind: 'jump',
      x: d ? dx / d : 0,
      z: d ? dz / d : 0,
      len: d < 0.9 ? Math.min(0.35 + 0.2 * c, d) : 0,
      t0: this.now,
      T: 0.7,
      k: 0.3,
    };
    this.emit('jump', { player: p.index, charge: c });
    return true;
  }
  // What a swipe is aimed at. Already under a high shuttle, any swipe means that one.
  aimed(p, x, z) {
    const g = this.steer(p, x, z, 1.5, 0.35, true);
    if (g.i || this.hitter === p.index) return g;
    const i = this.intercept(p, true);
    if (!i || i.pt.y <= 1.85) return g;
    const dx = i.x - p.x,
      dz = i.z - p.z,
      d = Math.hypot(dx, dz);
    return d < 1 ? { x: d > 0.02 ? dx / d : 0, z: d > 0.02 ? dz / d : 0, d, i } : g;
  }
  // A flick and lift: one sharp reflex step, for getting a racket on a smash.
  react(p, dx, dz) {
    if (!this.grounded(p)) return false;
    const l = Math.hypot(dx, dz) || 1,
      g = this.aimed(p, dx / l, dz / l);
    const len = Math.min(REFLEX, g.d);
    if (len < 0.1) return false;
    p.step = {
      kind: 'step',
      x: g.x,
      z: g.z,
      len,
      t0: this.now,
      T: Math.max(0.07, len / (this.pace(p) * 2.5 * this.pushOff(p, g.x, g.z))),
      k: 1.1,
      ix: g.x,
      iz: g.z,
      reflex: true,
    };
    p.want = null;
    if (p.push) p.push.used = true;
    p.stamina = Math.max(0, p.stamina - 0.02 * p.can.tire * p.can.spurt);
    this.emit('step', { player: p.index, burst: true });
    return true;
  }
  jumpOut(p, dx, dz) {
    if (!knows(p, 'jump') || !this.grounded(p) || p.stamina < TIRED) return false;
    const l = Math.hypot(dx, dz) || 1,
      g = this.aimed(p, dx / l, dz / l);
    // Nobody jumps with their back to the net: a late one on the backhand is lunged for.
    if (p.way?.back && p.way.traj === this.traj)
      return this.stretch(p, g, BIG_LUNGE, this.pace(p) * (0.7 + 0.3 * Math.min(1, p.stamina / 0.6)) * 1.7, false);
    p.vy = 3.55 * p.can.spring;
    p.y = 0.001;
    p.lift = 0;
    p.stamina -= JUMP_COST * p.can.tire * p.can.legs;
    p.want = null;
    p.step = { kind: 'jump', x: g.x, z: g.z, len: Math.min(JUMP * p.can.leap, g.d), t0: this.now, T: 0.55, k: 0.9 };
    this.emit('jump', { player: p.index, charge: 0 });
    return true;
  }
  // The explosive move. The shuttle decides which: high behind you, jump out; within a stride, lunge; beyond that, dive.
  explode(p, dx, dz) {
    if (!this.grounded(p)) return false;
    const l = Math.hypot(dx, dz) || 1,
      g = this.aimed(p, dx / l, dz / l),
      i = this.hitter === p.index ? null : g.i;
    if (p.stamina < TIRED) {
      p.want = { x: dx / l, z: dz / l, at: this.now };
      return false;
    }
    const rate = this.pace(p) * (0.7 + 0.3 * Math.min(1, p.stamina / 0.6));
    if (!i) {
      // nothing to hit that way: a hard push back to base
      p.step = {
        kind: 'step',
        x: g.x,
        z: g.z,
        len: Math.min(1.9, g.d),
        t0: this.now,
        T: Math.max(0.14, Math.min(1.9, g.d) / (rate * 1.35)),
        k: 1,
        ix: g.x,
        iz: g.z,
      };
      p.stamina -= 0.03 * p.can.tire * p.can.spurt;
      p.want = null;
      this.emit('step', { player: p.index });
      return true;
    }
    if (p.push) p.push.used = true;
    const kick = this.pushOff(p, g.x, g.z),
      lateral = Math.abs(g.z) < 0.6,
      left = i.t - this.now; // sideways, even a flat shot is cut off in the air
    if (i.pt.y > (lateral ? 1.45 : 1.85)) {
      if (left < 0.5)
        return knows(p, 'jump') ? this.jumpOut(p, dx, dz) : this.stretch(p, g, BIG_LUNGE, rate * kick * 1.55); // feet on the floor: a long last step
      p.leap = { x: g.x, z: g.z, at: this.now };
      p.want = null; // early: drive back now, and take off by itself when the shuttle is there
      if (g.d > 1.1) {
        const len = Math.min(DASH, g.d - 0.6);
        p.step = {
          kind: 'step',
          x: g.x,
          z: g.z,
          len,
          t0: this.now,
          T: Math.max(0.16, len / (rate * 1.4 * kick)),
          k: 0.9,
          ix: g.x,
          iz: g.z,
          dash: true,
        };
        p.stamina -= 0.04 * p.can.tire * p.can.spurt;
        this.emit('dash', { player: p.index });
      }
      return true;
    }
    if (this.rushing(p) && g.d > 2.3 && i.late < 0.05 && -g.z * p.side > 0.5) {
      // too far for one leap, and time enough: the run in, with a lunge at the end of it
      const len = g.d - 1.1;
      p.step = {
        kind: 'step',
        x: g.x,
        z: g.z,
        len,
        t0: this.now,
        T: len / (rate * RUSH),
        k: 0,
        ix: g.x,
        iz: g.z,
        dash: true,
        rush: true,
      };
      p.want = null;
      p.stamina = Math.max(0, p.stamina - 0.05 * p.can.tire * p.can.spurt);
      this.emit('dash', { player: p.index });
      return true;
    }
    const dive = knows(p, 'dive') && g.d > 1.4 && g.z * p.side < 0.7; // nobody dives backwards; shots already lunge for what is near, so a big swipe is for what is not
    return this.stretch(p, g, dive ? DIVE : BIG_LUNGE, rate * kick * (dive ? 1.7 : 1.55), dive);
  }
  // The next swipe after the first movement to this shuttle. High shuttle: jump out to it, no hurry and no need to repeat the direction.
  // Low shuttle: only a quick repeat the same way is a dive. Anything else is a fresh push, which this leaves to the stick.
  second(p, dx, dz, same, soon) {
    const i =
      this.phase === 'rally' && this.hitter !== p.index && p.started === this.traj && !p.leap && this.grounded(p)
        ? this.intercept(p, true)
        : null;
    if (i) {
      const ax = i.x - p.x,
        az = i.z - p.z,
        d = Math.hypot(ax, az),
        toward = (ax * dx + az * dz) / (d * Math.hypot(dx, dz) || 1);
      const go = i.pt.y > 1.85 ? d < 0.8 || (toward > 0.36 && (same || d < 1.7)) : same && soon;
      if (go && this.explode(p, dx, dz)) return true;
    }
    p.push = null;
    return false;
  }
  stretch(p, g, most, rate, dive = false, cost = dive ? 0.13 : 0.06) {
    const len = Math.min(most, g.d),
      T = Math.max(0.18, len / rate);
    p.step = { kind: dive ? 'dive' : 'lunge', x: g.x, z: g.z, len, t0: this.now, T, k: 1.1 };
    p.want = null;
    p.diving = dive;
    p.lungeDir = { x: g.x, z: g.z };
    p.lungeUntil = this.now + T + (dive ? 0.3 : 0.16);
    p.stamina = Math.max(0, p.stamina - cost * p.can.tire * p.can.spurt);
    this.emit(dive ? 'dive' : 'lunge', { player: p.index });
    return true;
  }
  startStep(p, cmd) {
    // Caught going the other way: plant and turn before the feet will go back.
    const w = p.went;
    if (w && this.now - w.at < 0.45 && w.x * cmd.x + w.z * cmd.z < -0.25) {
      p.went = null;
      p.freeAt = this.now + TURN * p.can.turn;
      this.emit('plant', { player: p.index, hard: true });
      return;
    }
    const struck = this.hitter === p.index ? -9 : this.traj.pts[0].t,
      burst = cmd.burst ?? (this.now - (p.lastStep ?? -9) > 0.14 || (this.cpu[p.index] && p.started !== this.traj));
    if (burst) {
      if (p.push) p.push.used = true;
      if (this.now - struck < SNAP) this.emit('quick', { player: p.index });
    }
    const g = cmd.exact ? cmd : this.steer(p, cmd.x, cmd.z, cmd.d ?? STEP),
      turned = p.stance === 'long' && p.started !== this.traj && this.hitter !== p.index,
      kick = this.pushOff(p, g.x, g.z),
      tired = 0.62 + 0.38 * Math.min(1, p.stamina / 0.6);
    const rush = this.rushing(p) && !!g.i && g.d > 0.9 && -g.z * p.side > 0.5;
    const rate = rush
      ? this.pace(p) * tired * RUSH * (burst ? 0.9 : 1)
      : this.pace(p) *
        tired *
        (cmd.pace ?? 1) *
        (burst ? (this.now - struck < SNAP ? BURST : 1.08) * p.can.start : RUN) *
        kick *
        (this.now < p.busyUntil ? 0.75 : 1) *
        (this.cpu[p.index] && g.d > 1.8 && -g.z * p.side > 0.7 ? 1.15 : 1) *
        lerp(1, turned ? 1 : p.backpedal, clamp(g.z * p.side, 0, 1));
    // The last step to a low or distant shuttle is a lunge.
    const left = g.i ? g.i.t - this.now : 9;
    if (g.i && g.d > 0.5 && g.d < LUNGE + 0.4 && left < 0.7 && (g.i.pt.y < 1.5 || g.i.late > 0))
      this.stretch(p, g, LUNGE, rate * 1.25, false, 0.025);
    else {
      const len = rush ? Math.min(1.15, g.d) : Math.min(cmd.reach ?? STEP, g.d);
      if (len < 0.1) {
        p.want = null;
        return;
      }
      const flowing = this.now - (p.lastStep ?? -9) < 0.05;
      p.step = {
        kind: 'step',
        x: g.x,
        z: g.z,
        len,
        t0: this.now,
        T: Math.max(0.12, len / (rate * 0.95)),
        k: flowing || rush ? 0 : burst ? 0.8 : 0.3,
        ix: cmd.x,
        iz: cmd.z,
        burst,
      };
      p.stamina = Math.max(0, p.stamina - 0.019 * len * p.can.tire * (burst ? p.can.spurt : 1));
      this.emit('step', { player: p.index, burst });
    }
    p.want = null;
  }

  serve(p, key, err, from = this.serveHand()) {
    const q = clamp(1 - Math.max(0, Math.abs(err) - 0.06) / 0.4, 0, 1);
    const kind = {
      drop: ['Short serve', 2.3, { kind: 'flat' }],
      clear: ['High serve', 6.15, { kind: 'loft', elev: 1.05 }],
      smash: ['Flick serve', 5.9, { kind: 'loft', elev: 0.72 }],
      drive: ['Drive serve', 5.6, { kind: 'flat' }],
    }[key];
    const boxSide = -p.side * this.box,
      wide = p.aim.x * boxSide;
    const target = {
      x: boxSide * clamp(0.75 + wide * 1.55, 0.3, 2.3),
      z: -p.side * clamp(kind[1] + p.aim.y * 0.35, 2.15, 6.45),
    };
    this.serveFlight = true;
    this.phase = 'rally';
    p.swing = {
      from: this.now - 0.3,
      at: this.now,
      pt: from,
      serve: p.fore > 0.5 ? 'fore' : key === 'smash' ? 'flick' : 'back',
    };
    this.launch(p, from, target, kind[2], q, kind[0], key === 'drop' ? 0.09 : 0.2, err);
  }

  strike(p) {
    const { charge, err, aim, held = 0, turned } = p.pending;
    let { key } = p.pending;
    p.pending = null;
    const pt = sample(this.traj, this.now),
      d = Math.hypot(pt.x - p.x, pt.z - p.z);
    const reach = this.reach(p);
    if (d > reach + 0.2 || pt.y < 0.06 || pt.z * p.side < 0) {
      p.busyUntil = this.now + 0.35;
      this.emit('whiff', { player: p.index });
      return;
    }
    const timing = clamp(1 - Math.max(0, Math.abs(err) - p.perfect) / (p.window - p.perfect), 0.1, 1);
    const stretch = clamp((d - 0.8) / 0.85, 0, 1),
      behind = clamp((pt.z - p.z) * p.side - 0.2, 0, 1);
    const stroke = p.swing?.stroke ?? this.stroke(p, pt),
      run = this.now < p.lungeUntil ? (p.diving ? 0.9 : 0.5) : Math.max(0, Math.hypot(p.vx, p.vz) - 0.9) / 4.3; // settling steps cost nothing
    const behindBack = stroke === 'high backhand',
      way = behindBack ? p.knack.backhand?.way : null;
    if (behindBack && !knows(p, 'backhand')) key = 'drop';
    else if (way && key === 'smash') key = 'clear'; // nobody smashes with a backhand they have just learned
    const before = sample(this.traj, this.now - 1 / 60),
      pace = Math.hypot(pt.x - before.x, pt.y - before.y, pt.z - before.z) * 60;
    const rushed = clamp((pace - 9) / 17, 0, 1); // a fast shuttle is hard to control
    const back = p.y <= 0 && !p.step?.dash ? clamp((p.vz * p.side) / 2.2, 0, 1) : 0; // hitting while backing away: no weight behind it
    const caught = p.stance === 'long' && pace > 24 && Math.abs(pt.x - p.x) > 0.5 ? 0.82 : 1; // a smash wide of a front-to-back stance is awkward to block
    const q0 =
      caught *
      timing *
      (1 - 0.28 * back) *
      (1 - 0.6 * rushed) *
      (1 - 0.5 * stretch * p.can.reachy) *
      (p.diving && this.now < p.lungeUntil ? 0.62 - 0.12 * green(p, 'dive') : 1) *
      (1 - 0.3 * held) *
      (1 - 0.3 * behind) *
      STROKES[stroke].control *
      (stroke === 'round the head' && !knows(p, 'round') ? 0.85 : 1) *
      (behindBack && key !== 'drop' ? 1 - 0.3 * green(p, 'backhand') : 1) *
      (p.y > 0 ? 1 - 0.25 * green(p, 'jump') : 1) *
      (1 - 0.28 * run) *
      (0.75 + 0.25 * p.stamina);
    // a heavy smash is harder to send back, and a poor jumper is all over the place in the air. Both are 1 for standard players.
    const q = Math.min(1, q0 * (p.y > 0 ? p.can.airTouch : 1) * this.sting * this.guard(p));
    if (key === 'smash') p.stamina = Math.max(0, p.stamina - 0.035 * charge * p.can.tire * p.can.swing);
    const depth = Math.abs(pt.z),
      high = pt.y > 1.9 || (behindBack && pt.y > 1.1), // a backhand from the back corner is a clear or a drop, however far it has come down
      sprung = p.y > 0 ? p.lift : 0;
    let name, z, style, margin;
    if (key === 'smash' && (pt.y > 1.9 || (depth < 2 && pt.y > 1.62))) {
      const stick = depth >= 2 && charge < 0.5; // a quick, short swing: steeper and shorter, less pace
      name = depth < 2 ? 'Net kill' : stick ? 'Stick smash' : stroke === 'jump forehand' ? 'Jump smash' : 'Smash';
      style = {
        kind: 'smash',
        deepest: (depth >= 2 && charge < 0.5 ? 4.6 : 6.1) * (p.y > 0 ? p.can.steep : 1) * (1 - SPRING.steep * sprung),
        speed:
          (depth < 2 ? 42 : lerp(60, 100, charge) * STROKES[stroke].power) *
          p.can.power *
          (p.y > 0 ? p.can.air : 1) *
          (1 + SPRING.pace * sprung) *
          (1 - 0.2 * back) *
          lerp(0.55, 1, q) *
          (0.8 + 0.2 * p.stamina),
      };
      z = ((stick ? 3.2 : 4.3) + aim.y * 1.1) * (p.y > 0 ? p.can.steep : 1) * (1 - SPRING.steep * sprung);
      margin = 0.06;
    } else if (key === 'smash') {
      // too low to hit down, so punch it flat and deep behind them
      name = 'Push';
      z = 6.05 + aim.y * 0.3;
      style = { kind: 'flat' };
      margin = lerp(0.24, 0.05, charge);
    } else if (key === 'drive') {
      name = 'Drive';
      z = 5.1 + aim.y * 1;
      style = { kind: 'flat' };
      margin = 0.12;
    } else if (key === 'drop') {
      name = depth < 2.7 ? 'Net shot' : high ? 'Drop' : 'Block';
      z = (depth < 2.7 ? 0.75 : 1.45) + aim.y * 0.45;
      style = { kind: 'flat' };
      margin = 0.07;
    } else {
      const punch = stroke === 'jump forehand' && charge > 0.4;
      name = punch ? 'Punch clear' : high ? 'Clear' : 'Lift';
      z =
        lerp(5, 6.05, charge) *
          (behindBack ? (way ? 0.98 - 0.16 * green(p, 'backhand') : 0.82) : stroke === 'late forehand' ? 0.92 : 1) +
        aim.y * 0.4;
      style = {
        kind: 'loft',
        elev: height(punch ? 0.34 : high ? lerp(0.86, 0.72, charge) : lerp(1.06, 0.92, charge), err) * p.can.lob,
      };
      if (behindBack) p.shown++;
      if (way === 'punch') style.elev *= 0.62; // flat and early: no time for anybody
      if (way === 'cross') aim.x = Math.sign(-pt.x) * Math.max(0.75, Math.abs(aim.x)); // away from the corner they are standing in
      margin = 0.3;
      z *= p.can.depth;
    }
    const straight = clamp(pt.x * 0.75, -1.9, 1.9);
    const x = aim.x ? lerp(straight, Math.sign(aim.x) * 2.35, Math.min(1, Math.abs(aim.x))) : straight;
    // Mistimed: it falls short, sits up, and is pulled off line. Early drags it across the body, late leaks it out wide.
    const miss = 1 - timing,
      pulled = Math.sign(err) * miss * (stroke.includes('backhand') ? -1 : 1) * p.side * p.hand * 0.75;
    if (style.kind === 'loft') z *= 1 - 0.38 * miss;
    else if (key !== 'drop') z *= 1 - 0.12 * miss;
    else z *= 1 + 0.8 * miss;
    this.serveFlight = false;
    p.busyUntil = this.now + (name.includes('mash') ? 0.32 : 0.2);
    const label = STROKES[stroke].label;
    if (label && name !== 'Net kill') name = `${label} ${name.toLowerCase()}`;
    // Off balance the shuttle goes roughly, not exactly, where it was meant to.
    const wild = (p.diving && this.now < p.lungeUntil ? 0.8 : stretch * 0.6 * p.can.reachy) * p.can.loose;
    const to = {
      x: x + pulled + gauss(this.rng) * wild * 0.75,
      z: -p.side * Math.max(0.5, z + gauss(this.rng) * wild * 0.7),
    };
    if (held) name = `Held ${name.toLowerCase()}`;
    // Taken high and clean, a net shot can be brushed so that it tumbles over the tape. Only for whoever has been taught it.
    const spun = p.knack.spin && !held && /net shot$/i.test(name) && pt.y > 0.85 && q > 0.72;
    if (spun) name = `Spinning ${name.toLowerCase()}`;
    this.jar(p, this.traj, this.now, q);
    this.launch(p, pt, to, style, q, name, margin + (1 - q) * 0.4, err, held);
    if (spun) this.sting *= lerp(0.92, 0.78, p.knack.spin.k);
    if (held)
      this.fool(
        this.players[other(p.index)],
        clamp((held - PERFECT) / (HOLD - PERFECT), 0, 1) * p.can.guile * (1 - 0.45 * green(p, 'hold')),
        turned,
      );
  }

  // A hard smash that is only just kept out shakes the racket and pushes the body back. For show: it holds nobody up.
  jar(p, traj, t, q) {
    if (!/mash|kill/i.test(this.last?.name)) return;
    const a = sample(traj, t),
      b = sample(traj, t - 1 / 60),
      pace = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) * 60,
      by = clamp((this.last.kmh - 220) / 150, 0, 1) * clamp((pace - 8) / 9, 0, 1) * clamp(1.3 - q, 0.4, 1);
    if (by < 0.2) return;
    p.jarred = { at: t, by };
    this.emit('jarred', { player: p.index, by });
  }

  launch(p, from, target, style, q, name, margin, err, held = 0) {
    const s = solveShot(from, target, style, margin),
      e = (1 - q) * p.can.loose,
      steady = 0.012 * p.can.loose,
      r = () => gauss(this.rng);
    const speed = s.speed * (1 + r() * (steady + 0.075 * e)),
      elev = s.elev + r() * (0.006 + 0.05 * e);
    const v = velocity(from, target, speed, elev, r() * (steady + 0.07 * e));
    this.traj = trajectory({ x: from.x, y: from.y, z: from.z }, v, this.now);
    this.hitter = p.index;
    this.shots++;
    this.sting = (/mash|kill/.test(name) ? p.can.sting : 1) * (p.y > 0 ? p.can.airSting : 1);
    this.last = { name, kmh: Math.round(speed * 3.6), q, err, held, player: p.index };
    for (const o of this.players) o.ai = null;
    const foe = this.players[other(p.index)];
    foe.pending = null;
    p.wentIn = wentIn(name, p);
    this.follow(foe);
    this.split(foe);
    this.emit('hit', { ...this.last, pt: from });
  }

  step(dt, input = {}) {
    this.now += dt;
    if (this.phase === 'point') tidy(this, dt, input);
    if (this.phase !== 'point') for (const p of this.players) p.face *= Math.exp(-9 * dt);
    if (this.phase === 'serve') {
      // the grip follows the kind of serve; a dropped shuttle will not wait
      const p = this.players[this.server],
        fore = p.key === 'clear' ? 1 : 0; // a flick looks just like a short one until the last moment
      p.fore += (fore - p.fore) * (1 - Math.exp(-22 * dt));
      if (fore && this.now - p.keyAt > 0.86) this.release(p);
    }
    for (const p of this.players) {
      if (p.load && (!this.grounded(p) || this.hitter === p.index)) p.load = null;
      if (this.phase === 'rally' && this.hitter === p.index)
        p.stance = this.cpu[p.index] && p.misread === this.traj ? 'long' : this.readStance(p);
      this.intend(p);
      const cmd = this.cpu[p.index] ? think(this, p) : this.human(p, input);
      this.watchSweet(p);
      this.move(p, cmd, dt);
      if (p.pending && this.now >= p.pending.at && this.phase === 'rally') this.strike(p);
    }
    if (this.phase === 'rally' && this.now >= this.traj.end) this.land();
  }

  human(p, input) {
    const mx = input.x || 0,
      mz = -(input.y || 0);
    if (p.key) {
      p.aim.x = clamp(p.aim.x + (input.aimX || 0) * 0.026, -1, 1);
      p.aim.y = clamp(p.aim.y + (input.aimY || 0) * 0.026, -1, 1);
      if (this.assist && this.phase === 'rally') {
        const c = this.contact(p);
        if (c && this.now >= c.t - 0.045 && this.now - p.keyAt > 0.05) this.release(p);
      }
    }
    const i = this.phase === 'rally' ? this.intercept(p) : null,
      d = i ? Math.hypot(i.x - p.x, i.z - p.z) : 9;
    if (p.leap) {
      // a jump already asked for: hold it until the shuttle is nearly there
      if (!i || this.now - p.leap.at > 1.4) p.leap = null;
      else if (i.t - this.now < 0.44 && this.grounded(p)) {
        p.leap = null;
        if (i.pt.y > 1.4 && this.jumpOut(p, i.x - p.x || p.side * 0.01, i.z - p.z)) return null;
      }
    }
    const st = this.phase === 'rally' ? input.stick : null;
    this.prime(p, this.phase === 'rally' && (st ? st.rest : input.crouch && !mx && !mz), i);
    if (p.load)
      return {
        drive: true,
        x: d > 0.05 ? (i.x - p.x) / d : 0,
        z: d > 0.05 ? (i.z - p.z) / d : 0,
        v: Math.min(1.1, d * 4),
        rate: 16,
        stop: d,
      }; // bent and waiting: only small steps to stay under it
    if (p.key && p.sweet?.traj === this.traj && p.sweet.set)
      return st ? { drive: true, x: 0, z: 0, v: 0, rate: 16 } : null; // set and waiting: feet stay planted
    if (p.key && i) {
      const go = this.reachFor(p);
      if (go === 'lunge') return null;
      if (go && !(st?.mag > 0.15))
        return st ? { drive: true, x: go.x, z: go.z, v: this.pace(p) * 0.95, rate: 16, stop: go.d } : go;
    }
    if (st)
      return p.key && i && d < 0.95
        ? {
            drive: true,
            x: d > 0.02 ? (i.x - p.x) / d : 0,
            z: d > 0.02 ? (i.z - p.z) / d : 0,
            v: Math.min(2.6, d * 7),
            rate: 16,
            stop: d,
          }
        : this.drive(p, st, i);
    if (p.want && this.now - p.want.at < 0.16) return p.want;
    p.want = null;
    // Swinging: small adjusting steps are automatic, getting there is not. Holding a direction: stop once in place instead of dancing past it.
    if (p.key && i && d < 0.95) return d > 0.12 ? { x: (i.x - p.x) / d, z: (i.z - p.z) / d, d } : null;
    if ((!mx && !mz) || d < 0.25) return null;
    const l = Math.hypot(mx, mz);
    return { x: mx / l, z: mz / l };
  }

  // Thumb stick. There are no committed steps here: direction and speed are the thumb's, every tick, and the body follows within a few hundredths
  // of a second. Dragging out past SOFT, or swinging the stick somewhere new, is a push with a burst in it; straight off the split step it is a big one.
  // Never lets go of control except for the lunge at the end. Left alone, the player drifts back to base after a shot.
  drive(p, st, i) {
    p.backpedal = 0.88 * p.can.retreat;
    const now = this.now,
      mine = this.hitter === p.index,
      sx = st.x * p.side,
      sz = -st.y * p.side,
      out = st.mag >= SOFT,
      struck = this.traj.pts[0].t; // stick up is towards the net
    const tired = 0.62 + 0.38 * Math.min(1, p.stamina / 0.6),
      run = this.pace(p) * RUN * tired;
    if (st.mag < 0.12) {
      p.push = null;
      p.gallop = 0;
      if (!mine || now - struck < 0.12) return { drive: true, x: 0, z: 0, v: 0, rate: 15 };
      const b = this.baseOf(p),
        dx = b.x - p.x,
        dz = b.z - p.z,
        d = Math.hypot(dx, dz);
      return {
        drive: true,
        x: d ? dx / d : 0,
        z: d ? dz / d : 0,
        v: d < 0.12 ? 0 : Math.min(run * 0.8, d * 3),
        rate: 9,
        stop: d,
      };
    }
    let x = sx,
      z = sz,
      stop = null,
      held = false,
      l = 9,
      c = 0;
    if (i) {
      const ax = i.x - p.x,
        az = i.z - p.z;
      l = Math.hypot(ax, az);
      c = l > 0.02 ? (ax * sx + az * sz) / l : 1;
    }
    // Pushes
    if (st.mag < SOFT - 0.09) p.push = null;
    const landed = !mine && p.splitAt >= struck && now - p.splitAt >= HOP && p.sprung !== this.traj;
    let shove = false;
    if (out && (!p.push || p.push.x * sx + p.push.z * sz < 0.6)) {
      shove = !p.boost || now - p.boost.at > 0.2;
      p.push = { x: sx, z: sz, at: now };
    } else if (p.push) {
      p.push.x += (sx - p.push.x) * 0.06;
      p.push.z += (sz - p.push.z) * 0.06;
    }
    if (landed) {
      if (out && c > 0.3 && p.started !== this.traj) shove = true;
      p.sprung = this.traj;
    } // already leaning the right way as the feet come down
    if (shove) {
      const quick = !mine && now - struck < LOADED,
        kick = this.pushOff(p, sx, sz);
      p.boost = { at: now, amp: quick ? 0.55 : 0.15, kick };
      p.stamina = Math.max(0, p.stamina - 0.012 * p.can.tire * p.can.spurt);
      if (quick && kick >= 0.92) this.emit('quick', { player: p.index });
      this.emit('step', { player: p.index, burst: true });
      p.paced = 0;
    }
    let v = out ? run * lerp(0.86, 1, (st.mag - SOFT) / (1 - SOFT)) : lerp(0.5, 2, st.mag / SOFT) * tired;
    // From the back of the court to the net you run, not shuffle: it builds over the first stride.
    const f = -sz * p.side,
      far = i && c > 0.6 ? l > 0.9 : Math.abs(p.z) > 2.7;
    p.gallop += ((out && f > 0.7 && far ? 1 : 0) - p.gallop) * 0.06;
    v *= 1 + GALLOP * p.gallop;
    v *=
      lerp(1, 0.93 * p.can.retreat, clamp(-f, 0, 1)) *
      (now < p.busyUntil ? 0.85 : 1) *
      (now - p.splitAt < HOP ? 0.8 : 1);
    const b = p.boost,
      since = b ? now - b.at : 9;
    if (since < 0.45) {
      v *= (1 + b.amp * p.can.start ** 3 * clamp((0.45 - since) / 0.3, 0, 1)) * lerp(1, b.kick, 0.6);
    }
    // The run in after a smash or drop. Pushing that way is enough, the feet know where to go.
    const rush = out && !!i && c > 0.4 && l > 0.35 && this.rushing(p) && (i.z - p.z) * p.side < 0;
    p.sprint = rush ? (p.sprint ?? 0) + (1 - (p.sprint ?? 0)) * 0.14 : 0;
    if (rush)
      v = Math.max(
        v,
        this.pace(p) * tired * lerp(RUN, RUSH, p.sprint) * (since < 0.45 ? 1.15 : 1) * (now < p.busyUntil ? 0.85 : 1),
      );
    if ((i && c > (rush ? 0.4 : 0.7)) || l < 0.35) {
      // roughly towards the shuttle: bend the line a little and do not run past it
      if (l < 0.35) {
        if (p.at?.traj !== this.traj) p.at = { traj: this.traj, x: sx, z: sz, mag: st.mag, free: false };
        if (p.at.x * sx + p.at.z * sz < 0.8 || Math.abs(p.at.mag - st.mag) > 0.3) p.at.free = true; // the thumb has something else in mind
        if (!p.at.free) {
          held = true;
          v = Math.min(v, l * 6);
          x = l > 0.02 ? (i.x - p.x) / l : 0;
          z = l > 0.02 ? (i.z - p.z) / l : 0;
          stop = l;
        }
      } else if (!p.at?.free || p.at.traj !== this.traj) {
        const w = rush ? 0.85 : 0.65 * clamp((c - 0.7) / 0.2, 0, 1);
        x = sx * (1 - w) + ((i.x - p.x) / l) * w;
        z = sz * (1 - w) + ((i.z - p.z) / l) * w;
        const n = Math.hypot(x, z) || 1;
        x /= n;
        z /= n;
        stop = l;
        v = Math.min(v, 0.6 + l * 7);
        // The last stride to a low or distant shuttle is a lunge.
        const left = i.t - now;
        if (
          out &&
          l > 0.5 &&
          l < LUNGE + 0.4 &&
          i.pt.y < 1.85 &&
          (i.pt.y < 1.5 || i.late > 0) &&
          left < Math.max(0.2, l / (run * 1.35)) + 0.16 &&
          this.grounded(p)
        ) {
          this.stretch(
            p,
            { x: (i.x - p.x) / l, z: (i.z - p.z) / l, d: l, i },
            LUNGE,
            Math.max(run * 1.35, v),
            false,
            0.025,
          );
          return null;
        }
      }
    }
    return { drive: true, x, z, v, stop, rate: held ? 18 : since < 0.2 && b.amp > 0.3 ? 22 : 14 };
  }

  move(p, cmd, dt) {
    const was = p.step;
    this.feet(p, cmd, dt);
    if (this.phase === 'point' && !p.step && !was) {
      p.ux = p.vx;
      p.uz = p.vz;
      return;
    }
    this.glide(p, dt);
  }
  // The steps ask for a speed; the body follows with its own weight. Distance is unchanged, only the corners are rounded off.
  glide(p, dt) {
    const k = 1 - Math.exp(-(p.drv?.rate ?? GRIP) * dt);
    p.ux += (p.vx - p.ux) * k;
    p.uz += (p.vz - p.uz) * k;
    p.vx = p.ux;
    p.vz = p.uz;
    p.x += p.vx * dt;
    p.z += p.vz * dt;
    p.x = clamp(p.x, -3.9, 3.9);
    const z = clamp(p.z * p.side, 0.4, 7.8);
    if (z !== p.z * p.side) p.vz = p.uz = 0;
    p.z = z * p.side;
    const v = Math.hypot(p.vx, p.vz);
    if (p.drv && v > 0.6) {
      // running costs breath, and every stride lands
      p.stamina = Math.max(0, p.stamina - (v > 2.2 ? 0.019 : 0.004) * v * dt * p.can.tire);
      p.paced += v * dt;
      if (p.paced > (v > 2.2 ? 1.15 : 0.62)) {
        p.paced = 0;
        this.emit('step', { player: p.index, soft: v < 2.2 });
      }
    } else if (!p.step) p.stamina = Math.min(1, p.stamina + 0.065 * p.can.breath * dt); // breath comes back only while the feet are still
  }
  feet(p, cmd, dt) {
    const was = p.step;
    this.stride(p, cmd, dt);
    const s = p.step;
    if (s && s !== was) {
      const v = (s.len / s.T) * (1 + s.k / 2);
      p.vx = s.x * v;
      p.vz = s.z * v;
    }
  } // no gap between one stride and the next
  stride(p, cmd, dt) {
    p.drv = null;
    if (p.y > 0) {
      p.vy -= 9.81 * dt;
      p.y += p.vy * dt;
      if (p.y <= 0) {
        p.y = 0;
        p.busyUntil = Math.max(p.busyUntil, this.now + (0.1 + SPRING.land * p.lift) * p.can.settle);
        if (p.lift) p.freeAt = Math.max(p.freeAt, this.now + SPRING.land * p.lift * p.can.settle); // from higher up it takes longer to get going again
        this.emit('landed', { player: p.index, charge: p.lift });
        p.lift = 0;
      }
    }
    if (this.phase === 'serve') {
      p.vx = p.vz = 0;
      p.step = null;
      return;
    }
    if (this.phase === 'point' && !p.step) {
      if (p.y <= 0 && this.now >= p.lungeUntil && this.now >= p.freeAt) {
        p.stamina = Math.min(1, p.stamina + 0.065 * p.can.breath * dt);
        return;
      }
      p.vx = p.vz = 0;
    } // walking about: see between.js
    if (cmd?.drive) {
      if (p.step?.kind === 'step' && !p.step.reflex && !p.step.dash) p.step = null;
      if (!p.step && p.y <= 0) {
        const go = this.now >= p.freeAt ? cmd.v : 0;
        p.vx = cmd.x * go;
        p.vz = cmd.z * go;
        p.drv = { rate: cmd.rate, stop: cmd.stop, v: go, x: cmd.x, z: cmd.z };
        return;
      }
      cmd = null;
    }
    const s = p.step;
    if (s) {
      const jolt = s.kind === 'step' && !s.reflex && !s.dash && !s.burst && !!cmd?.burst; // a real push cuts straight through a walk
      const u = (this.now - s.t0) / s.T,
        turn =
          jolt ||
          (s.kind === 'step' &&
            !s.reflex &&
            (u > 0.45 || (cmd?.burst && u > 0.2)) &&
            cmd &&
            cmd.x * s.ix + cmd.z * s.iz < 0.6); // compare with what was asked for, not where it was steered
      if (u >= 1 || turn) {
        if (s.kind === 'lunge' || s.kind === 'dive' || (turn && s.len > 0.6))
          this.emit(s.kind === 'dive' ? 'slide' : 'plant', { player: p.index, hard: s.kind === 'lunge' });
        p.step = null;
        p.vx = p.vz = 0;
        p.lastStep = this.now;
        p.went = { x: s.x, z: s.z, at: this.now };
        const last = s.rush && this.grounded(p) ? this.aimed(p, s.x, s.z) : null;
        if (last?.i && last.d > 0.4) this.stretch(p, last, BIG_LUNGE, this.pace(p) * RUSH * 1.1, false, 0.025);
        else if (s.kind === 'step') {
          if (cmd && p.y <= 0) this.startStep(p, cmd);
        } // flow straight into the next one
        else p.freeAt = this.now + { jump: 0.1 * p.can.settle, lunge: 0.13, dive: 0.65 }[s.kind];
      } else {
        const v = (s.len / s.T) * (1 + s.k / 2 - s.k * u);
        p.vx = s.x * v;
        p.vz = s.z * v;
      }
    } else {
      p.vx = p.vz = 0;
      if (cmd && p.y <= 0 && this.now >= p.freeAt) this.startStep(p, cmd);
    }
  }

  land() {
    const l = this.traj.land,
      h = this.players[this.hitter],
      far = l.z * h.side < 0;
    let good = far && Math.abs(l.x) <= COURT.halfW + 0.02 && Math.abs(l.z) <= COURT.halfL + 0.02,
      why = '';
    if (this.traj.net === 'net') {
      good = false;
      why = 'Net';
    } else if (!far) {
      good = false;
      why = 'Short';
    } else if (!good) why = 'Out';
    if (this.serveFlight && good && (Math.abs(l.z) < COURT.shortLine - 0.02 || l.x * -h.side * this.box < -0.02)) {
      good = false;
      why = 'Service fault';
    }
    const winner = good ? this.hitter : other(this.hitter);
    this.award(winner, good ? (this.serveFlight ? 'Ace' : this.last.name) : why, good, l);
  }
  award(w, why, clean, spot) {
    this.score[w]++;
    this.wonBy = w;
    this.server = w;
    this.phase = 'point';
    this.phaseAt = this.now;
    startRest(this, { x: spot.x, y: 0.04, z: spot.z });
    for (const p of this.players) {
      p.key = null;
      p.pending = null;
      p.want = p.leap = null;
    }
    this.emit('point', { winner: w, why, clean, spot, shots: this.shots });
    const [a, b] = this.score,
      cap = this.target === 21 ? 30 : 15,
      hi = Math.max(a, b);
    if ((hi >= this.target && Math.abs(a - b) >= 2) || hi >= cap) {
      this.games[w]++;
      const final = [...this.score];
      if (this.games[w] === this.win) {
        this.phase = 'over';
        this.emit('match', { winner: w, score: final });
      } else {
        this.emit('game', { winner: w, score: final });
        this.score = [0, 0];
      }
    }
  }
}
