// Learning to play, on the real court with the real rules: one thing at a time, and the next one comes when it has been done.
// No graphics here: ui.js shows it, and the tests play through it.
import { Game } from '../game.js';
import { LEVELS } from '../ai.js';

// say: [touch, keyboard]. show: the thumb movement to demonstrate. need: how many times. shot: what counts. keys: the key to show without touch.
export const LESSONS = [
  {
    id: 'move',
    title: 'Move',
    say: ['Your left thumb moves you. Run to the light.', 'W, A, S and D move you. Run to the light.'],
    show: 'roam',
    keys: 'W A S D',
    need: 3,
  },
  {
    id: 'time',
    title: 'Hit',
    say: [
      'Your right thumb hits. Hold it down, and let go when the ring turns green.',
      'Hold ↑ as the shuttle comes. Let go when the ring turns green.',
    ],
    show: 'hold',
    keys: '↑',
    need: 3,
  },
  {
    id: 'clear',
    title: 'Clear',
    say: [
      'Drag up, let go on green: high and deep, to buy time.',
      'Hold ↑, let go on green: high and deep, to buy time.',
    ],
    show: 'up',
    keys: '↑',
    need: 2,
    shot: /clear|lift/i,
    hint: ['Drag further up before you let go.', 'Use ↑ for this one.'],
  },
  {
    id: 'drop',
    title: 'Drop',
    say: [
      'Only a tiny drag, let go on green: it falls just over the net.',
      'Hold ↓, let go on green: it falls just over the net.',
    ],
    show: 'short',
    keys: '↓',
    need: 2,
    shot: /drop|net shot|block/i,
    hint: ['Hardly move your thumb: just hold and let go.', 'Use ↓ for this one.'],
  },
  {
    id: 'smash',
    title: 'Smash',
    say: [
      'Drag down while it is high. Hold longer for more power.',
      'Hold → while it is high. Hold longer for more power.',
    ],
    show: 'down',
    keys: '→',
    need: 2,
    shot: /smash|kill/i,
    hint: ['Drag down, and meet it while it is still high.', 'Use →, and meet it while it is still high.'],
  },
  {
    id: 'aim',
    title: 'Aim',
    say: [
      'Lean your drag left or right. Hit it to the lit side.',
      'While you hold a shot, press A or D. Hit it to the lit side.',
    ],
    show: 'lean',
    keys: '↑ + A / D',
    need: 2,
    hint: ['Drag up and well over to the side of the light.', 'Keep A or D down for the whole swing.'],
  },
  {
    id: 'run',
    title: 'Chase',
    say: [
      'Now they make you run. Push the left stick right out for a fast start, then hit.',
      'Now they make you run. Double-tap a direction for a fast start, then hit.',
    ],
    show: 'push',
    keys: 'D D',
    need: 3,
    hint: ['Go as soon as they hit it, and push right to the edge.', 'Go as soon as they hit it.'],
  },
  {
    id: 'serve',
    title: 'Serve',
    say: [
      'Your serve. Hold the right side, let go on green. A tiny drag is short, up is high.',
      'Your serve. Hold ↓ for short or ↑ for high, and let go on green.',
    ],
    show: 'hold',
    keys: '↓',
    need: 2,
    hint: ['Let go just as the ring meets the shuttle.', 'Let go just as the ring meets the shuttle.'],
  },
  {
    id: 'match',
    title: 'Play',
    say: [
      'A real one: first to 3. After each shot, go back to the middle.',
      'A real one: first to 3. After each shot, go back to the middle.',
    ],
    show: null,
    need: 1,
  },
];
export const TRICKS = [
  {
    id: 'jump',
    title: 'Jump smash',
    say: ['Tap the left side to jump, and smash from the air.', 'Space to jump, and smash with → from the air.'],
    show: 'tap',
    keys: 'Space, then →',
    need: 2,
    hint: ['Jump first, then let go of the smash in the air.', 'Jump first, then let go of the smash in the air.'],
  },
  {
    id: 'charge',
    title: 'Big jump',
    say: [
      'Get under it, then rest your left thumb in the middle: your legs load. Lift it, and smash from up there.',
      'Get under it and hold Space: your legs load. Let go of it, and smash with → from up there.',
    ],
    show: 'load',
    keys: 'Hold Space, then →',
    need: 2,
    hint: [
      'Thumb still in the middle until the ring at your feet is green. Lift it as the shuttle comes down.',
      'Keep Space down until the ring at your feet is green. Let go as the shuttle comes down.',
    ],
  },
  {
    id: 'fake',
    title: 'Hold and fool',
    say: [
      'Get there early, and keep holding past green until it turns violet. They will not know where it is going.',
      'Get there early, and keep holding past green until it turns violet. They will not know where it is going.',
    ],
    show: 'wait',
    keys: '↓',
    need: 2,
    hint: [
      'Start holding earlier, stand still, and let go a moment after green.',
      'Start holding earlier, stand still, and let go a moment after green.',
    ],
  },
];
export const EASIER = 3; // misses in a row before it is made easier

const SPOTS = [
  { x: 1.8, z: 2.2 },
  { x: -1.8, z: 4.4 },
  { x: 0.6, z: 5.9 },
];
const CORNERS = [
  { x: 1.7, z: 1.7 },
  { x: -1.5, z: 5.2 },
  { x: 1.9, z: 4.9 },
  { x: -1.7, z: 1.8 },
];

export class Tutorial {
  constructor({ name = 'You', coach = 'Coach', lessons = LESSONS, assist = false, rng = Math.random, height } = {}) {
    Object.assign(this, { name, coach, lessons, assist, rng, height });
    this.at = -1;
    this.done = false;
    this.next();
  }
  get lesson() {
    return this.lessons[this.at];
  }
  // They send shuttles over and never answer.
  court() {
    const feeder = { ...LEVELS.Beginner, react: 1e9 };
    return new Game({
      level: feeder,
      cpu: [false, true],
      names: [this.name, this.coach],
      heights: [this.height],
      target: 99,
      assist: this.assist,
      rng: this.rng,
    });
  }
  next() {
    this.at++;
    this.count = this.misses = 0;
    this.note = '';
    this.target = null;
    this.wait = null;
    if (!this.lesson) return void (this.done = true);
    if (this.lesson.id === 'match') {
      this.game = new Game({
        level: LEVELS.Beginner,
        names: [this.name, this.coach],
        heights: [this.height],
        target: 3,
        win: 1,
        assist: this.assist,
        rng: this.rng,
      });
      this.game.server = 0;
      this.game.newRally();
      return;
    }
    this.game = this.playing ?? (this.playing = this.court());
    this.feed();
  }
  get stuck() {
    return this.misses >= EASIER;
  }
  // The next shuttle, or the next place to run to.
  feed() {
    const g = this.game,
      { id } = this.lesson,
      me = g.players[0],
      near = Math.hypot(me.x, me.z - 3.7) < 2,
      n = this.count + this.misses,
      r = () => this.rng() * 2 - 1;
    this.wait = null;
    this.note = '';
    this.hit = null;
    g.score = [0, 0];
    g.server = id === 'serve' ? 0 : 1;
    g.newRally(near && id !== 'serve'); // carry on from where they stand, unless that is far away
    me.stamina = 1;
    if (id === 'serve') return;
    g.phase = 'rally';
    if (id === 'move') {
      // nothing in the air: the coach is holding the shuttle
      const c = g.players[1],
        q = { x: c.x - 0.1, y: 1.05, z: c.z + 0.4 };
      g.traj = {
        pts: [
          { ...q, t: g.now - 1 },
          { ...q, t: g.now + 1e6 },
        ],
        net: null,
        land: { ...q },
        end: g.now + 1e6,
      };
      g.hitter = 0;
      this.target = { ...SPOTS[this.count % SPOTS.length], r: 0.6 };
      return;
    }
    let to = { x: 0.35 + r() * 0.3, z: 4.4 + r() * 0.2 },
      elev = 1.08;
    if (id === 'aim') {
      this.side = n % 2 ? -1 : 1;
      this.target = { x: this.side * 1.7, z: -4.4, r: 1 };
      to.x = 0.2;
    } else if (id === 'run') {
      to = { ...CORNERS[n % CORNERS.length] };
      if (this.stuck) to = { x: to.x * 0.65, z: 3.7 + (to.z - 3.7) * 0.6 };
      elev = 1.02;
    } else if (id === 'fake') to = { x: 0.5, z: 3.9 };
    g.launch(g.players[1], { x: 0, y: 1.1, z: -2.8 }, to, { kind: 'loft', elev }, 1, 'Lift', 0.3, 0);
  }
  // Every event of this.game.
  event(e) {
    const { id, shot } = this.lesson ?? {};
    if (this.done || this.wait !== null) return;
    if (id === 'match') {
      if (e.type === 'match') this.good(e.winner === 0 ? 'You won!' : 'Good match!');
      return;
    }
    const me = this.game.players[0];
    if (e.type === 'hit' && e.player === 0) {
      const err = e.err / me.perfect;
      this.hit = {
        name: e.name,
        early: err < 0,
        clean: Math.abs(err) <= (this.stuck ? 4 : 1.35),
        held: e.held,
        air: me.y > 0,
        lift: me.lift,
      };
      if (id === 'time') {
        if (this.hit.clean || this.assist) this.good('Good timing');
        else this.miss(this.hit.early ? 'Too early. Wait for green.' : 'Too late. Let go on green.');
      }
      if (id === 'fake') e.held > 0 ? this.good('They had no idea') : this.miss();
    }
    if (e.type !== 'point' || this.wait !== null) return;
    const h = this.hit;
    if (!h) return this.miss(id === 'serve' ? null : 'Missed it. Go to the light on the floor, and hold.');
    if (shot && !shot.test(h.name)) return this.miss();
    if (id === 'charge' && !(h.lift > 0.4 && /smash|kill/i.test(h.name))) return this.miss();
    if (id === 'jump' && !(h.air && /smash|kill/i.test(h.name))) return this.miss();
    if (e.winner !== 0) {
      const off = h.clean ? '' : h.early ? ' You were early.' : ' You were late.';
      return this.miss(`${e.why === 'Net' ? 'Into the net.' : 'Not in.'}${off}`);
    }
    if (id === 'aim' && e.spot.x * this.side < (this.stuck ? 0.2 : 0.7)) return this.miss();
    this.good();
  }
  good(note) {
    this.count++;
    this.misses = 0;
    this.over(note ?? ['Yes!', 'That is it', 'Lovely'][this.count % 3], true);
  }
  // no reason: say how it is done again
  miss(reason) {
    this.misses++;
    this.over(reason ?? null, false);
  }
  over(note, ok) {
    this.note = note;
    this.ok = ok;
    this.again = !note; // the page puts the hint of the lesson there
    this.wait = this.game.now + (ok ? 1.1 : 1.7);
  }
  // Once a frame, after the game has moved. Returns 'lesson' when a new one begins, 'done' at the end.
  tick() {
    const g = this.game;
    if (this.done) return null;
    if (this.lesson.id === 'move' && this.wait === null) {
      const p = g.players[0];
      if (Math.hypot(p.x - this.target.x, p.z - this.target.z) < this.target.r) this.good();
    }
    if (this.wait === null || (g.now < this.wait && g.phase !== 'serve')) return null;
    if (this.count < this.lesson.need) return void this.feed();
    this.next();
    return this.done ? 'done' : 'lesson';
  }
}
