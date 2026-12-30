// Coach's four corners as one long rally. She stands on one spot. Whatever you play goes back to her, and she sends it to the next corner, always
// in the same order. A corner you miss comes again, out of her hand.
import { Game } from '../game.js';
import { LEVELS } from '../ai.js';

export const HER = { x: 0, z: -3.2 },
  MIDDLE = { x: 0, z: 3.6 },
  CORNERS = [
    { x: -1.95, z: 1.55, name: 'front left', elev: 0.95 },
    { x: 1.95, z: 1.55, name: 'front right', elev: 0.95 },
    { x: 1.95, z: 5.95, name: 'back right', elev: 1.02 },
    { x: -1.95, z: 5.95, name: 'back left', elev: 1.02 },
  ];
export class Corners extends Game {
  constructor({ laps = 3, misses = 6, quick = 0.05, ...more }) {
    super({ level: { ...LEVELS.Club, react: 1e9 }, target: 99, win: 1, ...more });
    Object.assign(this, {
      laps,
      most: misses,
      quick,
      got: 0,
      missed: 0,
      lost: null,
      back: null,
      done: false,
      told: null,
    });
    this.server = 1;
    this.newRally();
    Object.assign(this.players[0], MIDDLE);
    Object.assign(this.players[1], HER);
    this.phase = 'rally';
    this.send({ x: HER.x - 0.3, y: 1.3, z: HER.z + 0.45 });
  }
  get corner() {
    return CORNERS[this.got % 4];
  }
  get lap() {
    return Math.floor(this.got / 4);
  }
  get clean() {
    return this.got >= this.laps * 4 && this.missed <= 2;
  }
  // From her racket to the corner whose turn it is. Each lap is a little flatter, so there is a little less time.
  send(from) {
    const p = this.players[1],
      c = this.corner,
      me = this.players[0];
    this.away = Math.hypot(me.x - MIDDLE.x, me.z - MIDDLE.z);
    p.swing = { from: this.now - 0.3, at: this.now, pt: from, stroke: p.swing?.stroke ?? 'forehand' };
    super.launch(p, from, c, { kind: 'loft', elev: c.elev - this.quick * this.lap }, 1, 'Feed', 0.3, 0);
    this.back = null;
  }
  baseOf(p) {
    return p.index ? HER : MIDDLE;
  }
  split(p) {
    return p.index ? false : super.split(p); // she does not hop
  }
  // Every shot of yours goes to her, high enough to give you time to get back to the middle.
  launch(p, from, target, style, q, name, margin, err, held) {
    if (p.index) return super.launch(p, from, target, style, q, name, margin, err, held);
    super.launch(
      p,
      from,
      { x: HER.x, z: HER.z - 0.75 },
      { kind: 'loft', elev: (Math.abs(from.z) > 3.5 ? 0.62 : 0.95) - this.quick * this.lap },
      1,
      name,
      0.35,
      err,
      held,
    );
    this.got++;
    if (this.got % 4 === 0) p.stamina = Math.min(1, p.stamina + 0.7); // a breath after each lap
    const her = this.players[1];
    let best = null;
    for (const pt of this.traj.pts) {
      const far = Math.hypot(pt.x - her.x - 0.25 * her.side, pt.z - her.z - 0.35);
      if (pt.z < -0.5 && pt.y > 0.7 && pt.y < 2.3 && (!best || far < best.far)) best = { far, pt };
    }
    this.back = best?.pt ?? null;
    if (this.back)
      her.swing = { from: this.back.t - 0.32, at: this.back.t, pt: this.back, stroke: this.stroke(her, this.back) };
  }
  land() {
    if (this.lost !== null) return;
    this.lost = this.now;
    if (this.hitter === 1) this.missed++;
  }
  step(dt, input) {
    super.step(dt, input);
    const over = this.got >= this.laps * 4 || this.missed >= this.most;
    if (over && (this.lost !== null || (this.back && this.now >= this.back.t))) return void (this.done = true);
    if (this.back && this.now >= this.back.t) this.send({ x: this.back.x, y: this.back.y, z: this.back.z });
    else if (this.lost !== null && this.now - this.lost > 0.9) {
      this.lost = null;
      this.send({ x: HER.x - 0.3, y: 1.3, z: HER.z + 0.45 });
    }
  }
}

const inside = g => g.traj.net !== 'net' && -g.traj.land.z < 6.8 && Math.abs(g.traj.land.x) < 2.7 && g.traj.land.z < 0;
// One new shot, over and over: she (or he) feeds, you play it, and only the good ones count.
export const TASKS = {
  // deep to the backhand, flat enough that there is no time to go round it
  backhand: {
    to: () => ({ x: -1.95, z: 5.75 }),
    elev: 0.72,
    good: g =>
      /backhand clear/i.test(g.last.name) &&
      -g.traj.land.z > 4.3 &&
      Math.abs(g.traj.land.x) < 2.7 &&
      -g.traj.land.z < 6.8 &&
      g.traj.net !== 'net',
  },
  // high in front of you: it can only be reached in time by leaving the floor
  jump: {
    to: n => ({ x: [0.5, -0.35, 0.9, 0][n % 4], z: 4.1 }),
    elev: 1.12,
    good: g =>
      /mash/i.test(g.last.name) &&
      g.players[0].y > 0.05 &&
      g.traj.net !== 'net' &&
      -g.traj.land.z < 6.8 &&
      Math.abs(g.traj.land.x) < 2.7,
  },
  // under it in time, and then it is held back until the other one has gone
  hold: {
    to: n => ({ x: [0.6, -0.5, 0.9, 0][n % 4], z: [4.3, 2.2, 4.6, 2.4][n % 4] }),
    elev: 1.0,
    good: g => g.last.held > 0 && inside(g),
  },
  // wide and short: two metres too far for anybody who stays on their feet
  dive: {
    to: n => ({ x: n % 2 ? 2.25 : -2.25, z: [2.7, 2.3, 3, 2.5][n % 4] }),
    elev: 0.5,
    good: g => g.players[0].diving && g.now < g.players[0].lungeUntil + 0.05 && inside(g),
  },
  // so high that there is time to bend the knees
  load: {
    to: n => ({ x: [0.3, -0.4, 0.8, 0][n % 4], z: [4.3, 4.7, 4.4, 4.9][n % 4] }),
    elev: 1.24,
    good: g => /mash/i.test(g.last.name) && g.players[0].y > 0.05 && g.players[0].lift > 0.45 && inside(g),
  },
  // a lift to the back; what you hit comes back short, and you have to be there before it falls
  rush: {
    to: n => ({ x: [0.8, -0.6, 1.3, 0][n % 4], z: 5.4 }),
    elev: 1.1,
    two: n => ({ x: n % 2 ? 1.15 : -1.15, z: 1.35 }),
    good: (g, z) => z < 2.4 && inside(g),
  },
  spin: {
    to: n => ({ x: n % 2 ? 1.25 : -1.25, z: 1 }),
    elev: 0.6,
    good: g => /Spinning/.test(g.last.name) && inside(g),
  },
};
export class Lesson extends Game {
  constructor({ what, need = 6, feeds = 14, ...more }) {
    super({ level: { ...LEVELS.Club, react: 1e9 }, target: 99, win: 1, ...more });
    Object.assign(this, {
      what,
      need,
      feeds,
      task: TASKS[what],
      got: 0,
      fed: 0,
      wait: null,
      done: false,
      how: null,
      back: null,
      second: false,
    });
    this.server = 1;
    this.newRally();
    Object.assign(this.players[0], MIDDLE);
    Object.assign(this.players[1], HER);
    this.phase = 'rally';
    this.feed();
  }
  feed() {
    const p = this.players[1],
      from = { x: HER.x - 0.3, y: 1.3, z: HER.z + 0.45 },
      me = this.players[0];
    p.swing = { from: this.now - 0.3, at: this.now, pt: from, stroke: 'forehand' };
    me.stamina = Math.min(1, me.stamina + 0.25);
    super.launch(p, from, this.task.to(this.fed), { kind: 'loft', elev: this.task.elev }, 1, 'Feed', 0.3, 0);
    this.fed++;
    this.wait = null;
  }
  baseOf(p) {
    return p.index ? HER : MIDDLE;
  }
  split(p) {
    return p.index ? false : super.split(p);
  }
  intend(p) {
    super.intend(p);
    if (this.what === 'backhand' && p.index === 0 && p.way) p.way.back = true;
  }
  launch(p, from, target, style, ...rest) {
    const first = !p.index && this.task.two && !this.back && !this.second;
    // the first of two goes to her, whatever it was
    super.launch(p, from, first ? { x: HER.x + 0.35, z: HER.z - 0.9 } : target, style, ...rest);
    if (p.index) return;
    if (first && this.traj.net !== 'net' && /mash|rop/.test(this.last.name)) {
      const pt = this.traj.pts.filter(q => q.z < HER.z + 0.3 && q.y > 0.35).at(-1) ?? this.traj.pts.at(-2),
        her = this.players[1];
      this.back = pt;
      her.swing = { from: pt.t - 0.25, at: pt.t, pt, stroke: this.stroke(her, pt) };
      return;
    }
    this.how = !first && this.task.good(this, Math.abs(from.z)) ? 'good' : 'bad';
    this.second = false;
    if (this.how === 'good') this.got++;
    this.wait = this.now + 1.5;
  }
  land() {
    if (this.wait !== null || this.back) return;
    this.second = false;
    this.how = 'missed';
    this.wait = this.now + 0.9;
  }
  step(dt, input) {
    super.step(dt, input);
    if (this.back && this.now >= this.back.t) {
      const { x, y, z } = this.back;
      this.back = null;
      this.second = true;
      super.launch(
        this.players[1],
        { x, y, z },
        this.task.two(this.fed),
        { kind: 'loft', elev: 0.8 },
        1,
        'Block',
        0.25,
        0,
      );
    }
    if (this.wait === null || this.now < this.wait) return;
    if (this.got >= this.need || this.fed >= this.feeds) this.done = true;
    else this.feed();
  }
}
