// Practice on the real court, under a minute each: a feeder sends shuttles to a lit spot. The feeder never plays anything back.
import { LEVELS } from '../ai.js';
import { Game } from '../game.js';

export const DRILLS = {
  smash: {
    title: 'Smash targets',
    feeds: 8,
    radius: 1,
    tip: [
      'Drag down to smash. Lean left or right to aim at the ring.',
      'Smash with →. Hold A or D as you swing to aim at the ring.',
    ],
  },
  footwork: {
    title: 'Footwork',
    feeds: 10,
    radius: 0.55,
    tip: [
      'Get to the lit spot and play any shot. Push the stick out for a big first step.',
      'Get to the lit spot and play any shot. Double-tap to explode.',
    ],
  },
  net: {
    title: 'Touch and timing',
    feeds: 8,
    radius: 0.9,
    tip: [
      'Let go when the ring is green. A short drag drops it tight to the net.',
      'Let go when the ring is green. ↓ drops it tight to the net.',
    ],
  },
};
// where the feed lands, in your half
const SPOTS = [
  [-1.9, 1.5],
  [1.9, 5.7],
  [-1.9, 5.7],
  [1.9, 1.5],
  [-2.2, 3.6],
  [2.2, 3.6],
  [0, 6],
  [0, 1.4],
];

export class Drill {
  constructor(kind, stats, { name = 'You', traits = [], height, rng = Math.random } = {}) {
    this.kind = kind;
    this.spec = DRILLS[kind];
    this.rng = rng;
    this.fed = 0;
    this.points = 0;
    this.hits = 0;
    this.done = false;
    this.note = '';
    const feeder = { ...LEVELS.Club, react: 1e9 }; // never gets round to answering
    this.game = new Game({
      level: feeder,
      levels: [undefined, feeder],
      cpu: [false, true],
      stats: [{ ...stats }],
      traits: [traits],
      heights: [height],
      names: [name, 'Feeder'],
      target: 99,
      rng,
    });
    this.feed();
  }
  // 0 to 1: how much of what could be had was had
  get score() {
    return this.points / (this.spec.feeds * 3);
  }
  feed() {
    const g = this.game,
      r = () => this.rng() * 2 - 1;
    g.score = [0, 0];
    g.server = 1;
    g.newRally();
    g.players[0].stamina = 1;
    this.fed++;
    this.note = '';
    this.wait = null;
    this.got = false;
    this.last = null;
    g.phase = 'rally';
    let from, to, shot, name;
    if (this.kind === 'smash') {
      this.target = { x: (Math.floor(this.rng() * 3) - 1) * 1.7, z: -4.2 };
      [from, to, shot, name] = [
        { x: 0, y: 1, z: -2.6 },
        { x: r() * 0.9, z: 4.4 + r() * 0.4 },
        { kind: 'loft', elev: 1.05 },
        'Lift',
      ];
    } else if (this.kind === 'net') {
      to = { x: r() * 1.7, z: 1.25 + this.rng() * 0.5 };
      this.target = { x: -to.x * 0.6, z: -1.3 };
      [from, shot, name] = [{ x: 0, y: 1.2, z: -1.8 }, { kind: 'loft', elev: 0.95 }, 'Lift'];
    } else {
      const spot = SPOTS[(Math.floor(this.rng() * 3) + this.fed * 3) % SPOTS.length];
      to = { x: spot[0], z: spot[1] };
      this.target = { ...to };
      // the later ones are flatter, so there is less time
      [from, shot, name] = [{ x: 0, y: 1.5, z: -3 }, { kind: 'loft', elev: 1 - this.fed * 0.03 }, 'Lift'];
    }
    g.launch(g.players[1], from, to, shot, 1, name, 0.3, 0);
  }
  // Give it every event of this.game.
  event(e) {
    if (this.done || this.wait !== null) return;
    const me = this.game.players[0];
    if (e.type === 'hit' && e.player === 0) {
      this.last = { smash: /mash/i.test(e.name), perfect: !e.held && Math.abs(e.err) <= me.perfect };
      if (this.kind === 'footwork') {
        this.got = true;
        this.end(this.last.perfect ? 3 : 2, this.last.perfect ? 'There, and on time' : 'Got there');
      }
    }
    if (e.type !== 'point') return;
    const mine = e.winner === 0 && !!this.last,
      off = Math.hypot(e.spot.x - this.target.x, e.spot.z - this.target.z),
      ring = off <= this.spec.radius;
    if (this.kind === 'smash') {
      if (mine && this.last.smash) this.end(ring ? 3 : 1, ring ? 'On target' : 'In, but wide of the ring', ring);
      else this.end(0, mine ? 'Only a smash counts' : 'No good');
    } else if (this.kind === 'net') {
      if (!mine) return this.end(0, 'No good');
      const tight = Math.abs(e.spot.z) < 2.2,
        n = 1 + (this.last.perfect ? 1 : 0) + (tight ? 1 : 0);
      this.end(n, [this.last.perfect ? 'Perfect timing' : 'In', tight ? 'and tight' : ''].join(' ').trim(), n === 3);
    } else this.end(0, 'Too slow');
  }
  end(points, note, hit = points >= 2) {
    this.points += points;
    if (hit) this.hits++;
    this.note = note;
    this.wait = this.game.now + (this.kind === 'footwork' ? 0.9 : 1.4);
  }
  // Call after stepping the game. True once, when the last feed is over.
  tick() {
    if (this.done || this.wait === null || (this.game.now < this.wait && this.game.phase !== 'serve')) return false;
    if (this.fed < this.spec.feeds) {
      this.feed();
      return false;
    }
    return (this.done = true);
  }
}
