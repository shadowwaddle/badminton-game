// What a scene sounds like. All of it is worked out here; nothing is loaded.
import { plug, dim } from '../audio.js';
export { dim };
import { score as piece, sting, pluck, hushed, ahead } from '../score.js';
import { footfall, cork, block, taiko } from '../instruments.js';
export { sting };
const on = {}; // sounds that last
const rnd = (a, b) => a + Math.random() * (b - a);
function lasting(name, make, level, secs = 0.8) {
  const p = plug('move');
  if (!p) return;
  if (!on[name] && level) {
    const g = p.ctx.createGain();
    g.gain.value = 0;
    g.connect(p.out);
    make(p, g);
    on[name] = g;
  }
  on[name]?.gain.setTargetAtTime(level, p.ctx.currentTime, secs / 3);
}
const loop = (p, to, type, f, gain, q = 0.7) => {
  const s = p.ctx.createBufferSource(),
    b = p.ctx.createBiquadFilter(),
    g = p.ctx.createGain();
  Object.assign(s, { buffer: p.noise, loop: true });
  b.type = type;
  b.frequency.value = f;
  b.Q.value = q;
  g.gain.value = gain;
  s.connect(b).connect(g).connect(to);
  s.start(0, rnd(0, 2));
};
// the rain on the roof of a car: a hush, and a patter over it
export const rain = k =>
  lasting(
    'rain',
    (p, to) => (
      loop(p, to, 'lowpass', 900, 0.5),
      loop(p, to, 'bandpass', 2600, 0.16, 0.5),
      loop(p, to, 'bandpass', 190, 0.5, 1.2)
    ),
    k * 0.36,
    1.4,
  );
export const engine = k =>
  lasting('engine', (p, to) => (loop(p, to, 'lowpass', 120, 1.6), loop(p, to, 'bandpass', 340, 0.25)), k * 0.08, 1.2);
// old lamps: the fewer there are, the more you hear them
function hit(kind, { f, f1 = f, dur, gain, at = 0, type = 'sine', noise, q = 1, wet = 0.4, attack = 0.003 }) {
  const p = plug(kind);
  if (!p) return;
  const t = p.ctx.currentTime + at,
    g = p.ctx.createGain(),
    w = p.ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + dur);
  w.gain.value = wet;
  g.connect(p.out);
  g.connect(w).connect(p.hall);
  const s = noise ? Object.assign(p.ctx.createBufferSource(), { buffer: p.noise }) : p.ctx.createOscillator();
  let last = s;
  if (noise) {
    last = p.ctx.createBiquadFilter();
    last.type = noise;
    last.Q.value = q;
    s.connect(last);
  } else s.type = type;
  (noise ? last : s).frequency.setValueAtTime(f, t);
  (noise ? last : s).frequency.exponentialRampToValueAtTime(f1, t + attack + dur);
  last.connect(g);
  s.start(t, ...(noise ? [rnd(0, 1.5)] : []));
  s.stop(t + attack + dur + 0.05);
}
// things that are struck: worked out once, played with an echo of the hall
const RATE = 32000,
  made = {};
const MAKE = {
  step: () => footfall(RATE),
  fall: () => footfall(RATE, { heavy: 1 }),
  cork: () => cork(RATE),
  clock: () => block(RATE, { f: 900 }),
  switch: () => block(RATE, { f: 260 }),
  beam: () => block(RATE, { f: 118 }),
  drum: () => taiko(RATE, { f: 62, hard: 0.5 }),
};
function once(name, { gain, at = 0, wet = 0.5, speed = 1, pan = 0 }) {
  const p = plug('move');
  if (!p) return;
  const list = (made[name] ??= Array.from({ length: 3 }, () => {
    const d = MAKE[name](),
      b = p.ctx.createBuffer(1, d.length, RATE);
    b.copyToChannel(d, 0);
    return b;
  }));
  const s = p.ctx.createBufferSource(),
    g = p.ctx.createGain(),
    w = p.ctx.createGain(),
    q = p.ctx.createStereoPanner();
  s.buffer = list[Math.floor(Math.random() * 3)];
  s.playbackRate.value = speed * rnd(0.95, 1.05);
  g.gain.value = gain;
  w.gain.value = wet;
  q.pan.value = pan;
  s.connect(g).connect(q).connect(p.out);
  q.connect(w).connect(p.hall);
  s.start(p.ctx.currentTime + at);
}
// a big switch at the other end of the hall
export const clunk = () => (
  once('switch', { gain: 0.9, wet: 1.6 }),
  once('fall', { gain: 0.7, wet: 1.5, speed: 0.8 }),
  once('drum', { gain: 0.3, wet: 1.4, at: 0.01 })
);
export function steps(n = 4, gap = 0.52, gain = 0.3) {
  for (let i = 0; i < n; i++)
    once('step', { gain: gain * (i % 2 ? 0.9 : 1.05), at: i * gap + rnd(0, 0.03), wet: 0.8, pan: i % 2 ? 0.1 : -0.1 });
}
export const wiper = () => {
  hit('move', { noise: 'bandpass', f: 380, f1: 620, dur: 0.5, attack: 0.16, gain: 0.13, q: 2, wet: 0 });
  hit('move', { f: 90, f1: 70, dur: 0.06, gain: 0.1, at: 0.62, wet: 0 });
  hit('move', { noise: 'bandpass', f: 640, f1: 360, dur: 0.5, attack: 0.16, gain: 0.11, at: 0.72, q: 2, wet: 0 });
};
export const tick = () => [0, 0.38].forEach(at => once('clock', { gain: 0.12, at, wet: 0 }));
// One tune for the whole story. It is never finished until somebody finishes it: the last note is missing.
const TUNE = [
  [
    [62, 0],
    [69, 0],
    [65, 0.9],
    [64, 1.8],
    [57, 1.8],
    [62, 3],
  ],
  [
    [58, 0],
    [69, 0],
    [65, 0.9],
    [67, 1.8],
    [55, 1.8],
    [64, 3.1],
  ],
  [
    [53, 0],
    [72, 0],
    [70, 0.9],
    [69, 1.8],
    [57, 1.8],
    [65, 2.7],
    [64, 3.6],
  ],
];
// Everything else steps back for it.
export const tune = (n = 0, gain = 0.17, slow = 1) => (
  hushed(6.5 * slow, 0),
  TUNE[n % 3].forEach(([k, at], i) => pluck(k, 0.35 + at * slow, gain * 2.4 * (i % 2 ? 0.85 : 1)))
);
export const low = (note = 38, gain = 0.24) => (
  hushed(3),
  pluck(note, 0, gain, 'bowed'),
  pluck(note + 12, 0.05, gain * 0.7)
);

// ---- things that are heard once
// an old telephone on a wall or a desk: two bells and a clapper
export const phone = (n = 1) => {
  for (let r = 0; r < n; r++)
    for (let i = 0; i < 18; i++) {
      const at = r * 2.6 + i * 0.052 + (i > 8 ? 0.22 : 0);
      (hit('move', { f: i % 2 ? 1180 : 1420, dur: 0.16, gain: 0.05, at, type: 'triangle', wet: 0.7, attack: 0.001 }),
        hit('move', { noise: 'bandpass', f: 3200, dur: 0.012, gain: 0.03, at, q: 2, wet: 0.3, attack: 0.001 }));
    }
};
// a mobile telephone on a wooden bench: it is the wood that you hear
export const buzz = (n = 1) => {
  for (let r = 0; r < n * 2; r++)
    for (let i = 0; i < 16; i++)
      hit('move', {
        noise: 'bandpass',
        f: 210 + (i % 3) * 25,
        dur: 0.018,
        gain: 0.64,
        at: r * 0.62 + i * 0.024,
        q: 3,
        wet: 0.25,
        attack: 0.003,
      });
};
// a racket breaks
export const snap = () => {
  (hit('move', { noise: 'highpass', f: 1800, dur: 0.05, gain: 0.9, wet: 0.9, attack: 0.001 }),
    hit('move', { noise: 'bandpass', f: 900, f1: 420, dur: 0.12, gain: 0.7, q: 2, wet: 0.9, attack: 0.001 }),
    once('switch', { gain: 0.8, wet: 1.4, speed: 1.6 }),
    once('clock', { gain: 0.5, wet: 1, at: 0.19, speed: 0.8 }),
    once('clock', { gain: 0.3, wet: 1, at: 0.31, speed: 0.7 }));
};
export const heart = (n = 4, gap = 0.86) => {
  for (let i = 0; i < n; i++)
    (hit('heart', { f: 62, f1: 42, dur: 0.14, gain: 0.55, at: i * gap, wet: 0.1 }),
      hit('heart', { f: 54, f1: 38, dur: 0.12, gain: 0.36, at: i * gap + 0.21, wet: 0.1 }));
};
// one breath in, one out
export const breath = (gain = 0.1) => (
  hit('heart', { noise: 'bandpass', f: 1500, f1: 2100, dur: 0.35, attack: 0.5, gain: gain * 0.7, q: 0.8, wet: 0.05 }),
  hit('heart', { noise: 'bandpass', f: 1100, f1: 520, dur: 0.75, attack: 0.18, gain, at: 1.05, q: 0.7, wet: 0.05 })
);
// over your head, and away
export const train = () => {
  (hit('move', { noise: 'lowpass', f: 90, f1: 160, dur: 3.2, attack: 2.2, gain: 0.55, wet: 0.5 }),
    hit('move', { noise: 'bandpass', f: 420, f1: 260, dur: 2.8, attack: 2.2, gain: 0.05, q: 1.2, wet: 0.4 }));
  for (let i = 0; i < 6; i++)
    for (const d of [0, 0.13])
      once('beam', {
        gain: 0.12 + 0.1 * Math.sin((i / 5) * Math.PI),
        wet: 0.7,
        at: 0.9 + i * 0.62 + d,
        speed: 1.5,
        pan: -0.5 + i * 0.2,
      });
};
// a hall that is not pleased: low voices without words, made of breath
export const boo = () => {
  for (let i = 0; i < 26; i++) {
    const at = rnd(0, 0.9),
      f = rnd(260, 390);
    (hit('crowd', {
      noise: 'bandpass',
      f,
      f1: f * 0.86,
      dur: rnd(0.9, 1.7),
      attack: rnd(0.15, 0.4),
      gain: 0.16,
      at,
      q: 5,
      wet: 0.9,
    }),
      i % 2 &&
        hit('crowd', {
          noise: 'bandpass',
          f: f * 2.3,
          f1: f * 2,
          dur: 1,
          attack: 0.3,
          gain: 0.04,
          at,
          q: 5,
          wet: 0.9,
        }));
  }
};
export const door = () => (
  once('switch', { gain: 0.5, wet: 1 }),
  hit('move', { noise: 'lowpass', f: 240, f1: 90, dur: 0.22, gain: 0.7, at: 0.05, wet: 0.9 }),
  once('clock', { gain: 0.16, at: 0.02, wet: 0.6 })
);
// leather on a wooden floor
export const shoes = (n = 1, gap = 0.6, gain = 0.5) => {
  for (let i = 0; i < n; i++)
    (once('step', { gain, at: i * gap, wet: 1.3, speed: 0.8 }),
      once('clock', { gain: gain * 0.34, at: i * gap, wet: 1.2, speed: 0.55 }),
      once('clock', { gain: gain * 0.16, at: i * gap + 0.09, wet: 1.2, speed: 0.72 }));
};
export const car = () => (
  hit('move', { noise: 'lowpass', f: 180, f1: 340, dur: 2.4, attack: 0.5, gain: 0.5, wet: 0.2 }),
  hit('move', { noise: 'bandpass', f: 90, f1: 150, dur: 2.2, attack: 0.4, gain: 0.5, q: 2, wet: 0.2 }),
  once('switch', { gain: 0.5, wet: 0.5, speed: 0.8 })
);
// paper that is folded open
export const paper = () => {
  for (const [at, g] of [
    [0, 0.1],
    [0.12, 0.06],
    [0.3, 0.12],
  ])
    hit('move', { noise: 'highpass', f: 2600, f1: 4200, dur: 0.09, gain: g, at, wet: 0.2, attack: 0.02 });
};

// ---- where they are: what a place sounds like when nobody speaks
const wind = k =>
  lasting(
    'wind',
    (p, to) => {
      const o = p.ctx.createOscillator(),
        g = p.ctx.createGain(),
        slow = p.ctx.createGain();
      o.frequency.value = 0.11;
      g.gain.value = 0.35;
      slow.gain.value = 0.6;
      o.connect(g).connect(slow.gain);
      o.start();
      slow.connect(to);
      (loop(p, slow, 'bandpass', 210, 0.9, 0.9), loop(p, slow, 'bandpass', 520, 0.18, 3));
    },
    k,
    2,
  );
const far = { x: -1, rally: 0 };
// [every so many seconds, what happens]
const LIFE = {
  // other people are still playing, at the far end
  day: [
    0.62,
    () => {
      if (far.rally-- > 0)
        (once('cork', { gain: 0.06, wet: 1.5, pan: (far.x *= -1) * 0.5, speed: 0.9 }),
          Math.random() < 0.5 && once('step', { gain: 0.05, wet: 1.3, pan: far.x * 0.4 }));
      else if (far.rally < -4 && Math.random() < 0.4) far.rally = 3 + Math.floor(Math.random() * 7);
    },
  ],
  // wood that cools down
  night: [
    5.5,
    () =>
      Math.random() < 0.6 && once('beam', { gain: rnd(0.04, 0.1), wet: 2, pan: rnd(-0.7, 0.7), speed: rnd(0.8, 1.3) }),
  ],
  corridor: [
    6.5,
    () => Math.random() < 0.7 && once('drum', { gain: rnd(0.05, 0.12), wet: 2, pan: rnd(-0.3, 0.3), speed: 1.2 }),
  ], // they are stamping their feet up there
  hospital: [4.2, () => Math.random() < 0.5 && steps(2 + Math.floor(Math.random() * 3), 0.5, 0.07)],
  shop: [19, () => train()],
  care: [1, () => once('clock', { gain: 0.03, wet: 0.2, pan: -0.5, speed: (far.x *= -1) > 0 ? 0.9 : 0.84 })],
  train: [1.05, () => [0, 0.14].forEach(at => once('beam', { gain: 0.09, wet: 0.2, at, speed: 1.7 }))],
  home: [1, () => once('clock', { gain: 0.035, wet: 0.2, pan: 0.5, speed: (far.x *= -1) > 0 ? 1 : 0.93 })],
};
let life = null,
  alive = null;
export function place(what) {
  if (what === life) return;
  life = what;
  clearInterval(alive);
  alive = null;
  wind({ night: 0.05, grave: 0.16, street: 0.07, station: 0.08 }[what] ?? 0);
  lasting(
    'rails',
    (p, to) => (loop(p, to, 'lowpass', 130, 1.2), loop(p, to, 'bandpass', 420, 0.12)),
    what === 'train' ? 0.1 : 0,
    1.5,
  );
  if (LIFE[what]) alive = setInterval(() => document.hidden || LIFE[what][1](), LIFE[what][0] * 1000);
}
const LOUD = { grief: 2.8, arena: 1.8, dawn: 2.8, day: 3, night: 2.6, warm: 2.3, tense: 1.8, road: 3 };
let going = null;
export function score(name) {
  piece(name, LOUD[name] ?? 1);
  clearInterval(going);
  going = name ? setInterval(ahead, 300) : null;
}
export const clue = () => (hushed(2.5, 0.3), sting('clue', 3));
export const dry = () => sting('dry', 2.8);
export const quiet = () => (rain(0), engine(0), place(null), score(null));
