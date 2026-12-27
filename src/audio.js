// All sound is synthesised, but for five recorded hits and six swings (sounds/). A bus for every kind, each with its own volume, a short hall echo
// shared between the first two, and a compressor at the end.
import { pickVariant, pingPitch, volumeGain } from './juice-logic.js';
import { HITS, RATE, pock } from './strings.js';
import { gather, gathered, hallNow, reaction, setHall as seat } from './crowd.js';

let ctx, noiseBuf, buses, sends, bed, echo, hits, master, others, slap;
let flying = [null, null]; // the swing in the air on either side of the net: a new one takes its place
let takes = [], // real hits, once they are loaded
  swings = []; // and real rackets swung through the air
let hushed = 0; // until when the hall holds its breath
let quiet = 0; // until when the crowd is busy with its last shout
// Every kind of sound has a volume of its own, 0 to 4, and `all` is over the lot. The numbers are how loud each is at full, measured against the others.
const LEVEL = {
  hit: 1.55,
  swing: 1.5,
  shuttle: 0.9,
  blast: 1,
  move: 0.9,
  chime: 0.9,
  heart: 1.6,
  click: 0.9,
  crowd: 2.3,
  chat: 2.3,
  music: 1.6,
};
const volumes = {
  all: 4,
  hit: 4,
  swing: 4,
  blast: 4,
  move: 4,
  crowd: 3,
  chat: 3,
  chime: 4,
  heart: 4,
  click: 4,
  music: 2,
};
const WHOSE = { shuttle: 'hit' }; // the net and the floor go with the racket
const rnd = (a, b) => a + Math.random() * (b - a);
export function wire(c) {
  // also lets a test render into an offline context
  ctx = c;
  quiet = hushed = 0;
  up = null;
  bed = null;
  noiseBuf = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const press = c.createDynamicsCompressor();
  press.threshold.value = -12;
  press.ratio.value = 4;
  press.attack.value = 0.003;
  press.release.value = 0.12;
  // The browser turns everything up behind a compressor, so a hit out of silence would hit the ceiling and crackle. It is turned back down, and what
  // still goes too high is rounded off instead of cut.
  const down = c.createGain(),
    round = c.createWaveShaper();
  down.gain.value = 0.5;
  round.curve = Float32Array.from({ length: 1025 }, (_, i) => {
    const x = (i / 512 - 1) * 2;
    return Math.sign(x) * (Math.abs(x) < 0.6 ? Math.abs(x) : 0.6 + 0.38 * Math.tanh((Math.abs(x) - 0.6) / 0.38));
  });
  const half = c.createGain();
  half.gain.value = 0.5; // the curve above covers twice full volume
  master = c.createGain();
  others = c.createGain(); // everything but the hits and the blast: it steps back for a moment when a big smash lands
  press.connect(others).connect(down).connect(half).connect(round).connect(master).connect(c.destination);
  const n = (c.sampleRate * 0.9) | 0,
    ir = c.createBuffer(2, n, c.sampleRate);
  for (let k = 0; k < 2; k++) {
    const a = ir.getChannelData(k);
    let low = 0;
    for (let i = 0; i < n; i++) {
      low += (Math.random() * 2 - 1 - low) * 0.35;
      a[i] = low * (1 - i / n) ** 3.2;
    }
  }
  const room = c.createConvolver();
  room.buffer = ir;
  echo = c.createGain();
  echo.connect(room).connect(press);
  // Another echo, only for smashes: a hard hall throwing the crack back. A few clear slaps from the walls, then a bright spray that is gone in half a second.
  const m = (c.sampleRate * 0.7) | 0,
    spray = c.createBuffer(2, m, c.sampleRate);
  for (let k = 0; k < 2; k++) {
    const a = spray.getChannelData(k);
    let was = 0;
    for (let i = 0; i < m; i++) {
      const x = Math.random() * 2 - 1,
        t = i / c.sampleRate;
      a[i] = (x + was * 0.4) * 0.13 * Math.exp(-t / 0.085) * Math.min(1, t / 0.012);
      was = x;
    }
    for (const [ms, g] of [[11, 0.9], [19, -0.7], [27, 0.6], [38, -0.5], [53, 0.4], [71, -0.3]]) a[((ms + k * 1.7) * c.sampleRate / 1000) | 0] += g; // prettier-ignore
  }
  const walls = c.createConvolver(),
    thin = c.createBiquadFilter();
  walls.normalize = false;
  walls.buffer = spray;
  thin.type = 'highpass';
  thin.frequency.value = 480;
  slap = c.createGain();
  // people and curtains swallow the very top
  const soft = c.createBiquadFilter();
  soft.type = 'lowpass';
  soft.frequency.value = 3600;
  soft.Q.value = 0.3;
  slap.connect(thin).connect(soft).connect(walls).connect(half);
  buses = {};
  sends = {};
  // weight at the bottom, and the edge taken off the top
  const low = c.createBiquadFilter(),
    high = c.createBiquadFilter();
  low.type = 'lowshelf';
  low.frequency.value = 190;
  low.gain.value = 3;
  high.type = 'highshelf';
  high.frequency.value = 3200;
  high.gain.value = -2.5;
  low.connect(high).connect(press);
  // The blast of a big smash is driven a little, so that it stays dense without hitting the ceiling.
  const drive = c.createWaveShaper();
  drive.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 1.8) * 0.95);
  drive.connect(half);
  for (const k in LEVEL) {
    buses[k] = c.createGain();
    // Hits go round the compressor: it would press the crack flat, and the crack is all there is to them.
    buses[k].connect(
      /hit|swing/.test(k) ? half : k === 'blast' ? drive : /crowd|chat|music|heart/.test(k) ? press : low,
    );
    sends[k] = c.createGain();
    sends[k].connect(echo);
  }
  // six takes of every kind of hit, so that no two in a row are alike
  hits = {};
  for (const kind in HITS)
    hits[kind] = Array.from({ length: 6 }, () => {
      const b = c.createBuffer(1, RATE * 0.12, RATE);
      b.copyToChannel(pock(kind).subarray(0, b.length), 0);
      return b;
    });
  flying = [null, null];
  takes = [];
  swings = [];
  loaded = tapes(c);
  setVolumes(volumes);
  setHall(hallNow());
}
// Five real hits and six real swings from recordings in the public domain (sources in the README), cut out and evened by hand.
let loaded = null;
const HIT_TAPES = [
    new URL('./sounds/hit-1.wav', import.meta.url),
    new URL('./sounds/hit-2.wav', import.meta.url),
    new URL('./sounds/hit-3.wav', import.meta.url),
    new URL('./sounds/hit-4.wav', import.meta.url),
    new URL('./sounds/hit-5.wav', import.meta.url),
  ],
  // the quick, bright ones first
  SWING_TAPES = [
    new URL('./sounds/swing-2.wav', import.meta.url),
    new URL('./sounds/swing-5.wav', import.meta.url),
    new URL('./sounds/swing-6.wav', import.meta.url),
    new URL('./sounds/swing-1.wav', import.meta.url),
    new URL('./sounds/swing-3.wav', import.meta.url),
    new URL('./sounds/swing-4.wav', import.meta.url),
  ];
const tapes = c =>
  Promise.all(
    [HIT_TAPES, SWING_TAPES].map(list =>
      Promise.all(list.map(async u => c.decodeAudioData(await (await fetch(u)).arrayBuffer()))),
    ),
  ).then(
    ([a, b]) => {
      if (c === ctx) [takes, swings] = [a, b];
    },
    () => {}, // without them the made ones play
  );
// Who is watching, and where: { crowd: 0..1, importance: 0..2, kind }. A big arena answers with more people and a longer echo.
export function setHall(stage) {
  seat(stage);
  const { crowd, kind } = hallNow();
  if (echo) echo.gain.value = 0.38 + crowd * 0.35 + (/world|national/.test(kind) ? 0.15 : 0);
}
// Steps from 0 to 4 for each kind of sound.
export function setVolumes(v) {
  for (const k in volumes) volumes[k] = v[k] ?? volumes[k];
  if (!buses) return;
  master.gain.value = volumeGain(volumes.all);
  for (const k in LEVEL) {
    const g = volumeGain(volumes[WHOSE[k] ?? k]);
    // the blast is turned down after it has been driven, or a quieter one would only growl less
    buses[k].gain.value = LEVEL[k] * g;
    sends[k].gain.value = (k === 'crowd' ? 2 : 1) * g;
  }
}
export function unlock() {
  if (!ctx) {
    wire(new AudioContext());
    gather();
  }
  if (ctx.state !== 'running') ctx.resume();
}
export const ready = () => Promise.all([gather(), loaded]); // for measuring
export const sleep = on => ctx?.[on ? 'suspend' : 'resume']();

// A place in the hall: pan across the court, further away is quieter and echoes more.
function spot(x = 0, far = false, wet = 0.2, bus = group) {
  const p = ctx.createStereoPanner(),
    g = ctx.createGain(),
    w = ctx.createGain();
  p.pan.value = Math.max(-0.7, Math.min(0.7, x / 5));
  g.gain.value = vol * (far ? 0.5 : 1);
  w.gain.value = wet * (far ? 1.6 : 1);
  p.connect(g);
  g.connect(buses[bus]);
  g.connect(w);
  w.connect(sends[bus]);
  return p;
}
function shape(g, t, peak, attack, dur) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + dur);
}
function noise(to, { dur, f, f1 = f, q = 1, gain, type = 'bandpass', attack = 0.001, delay = 0 }) {
  const s = ctx.createBufferSource(),
    b = ctx.createBiquadFilter(),
    g = ctx.createGain(),
    t = ctx.currentTime + delay;
  s.buffer = noiseBuf;
  b.type = type;
  b.Q.value = q;
  b.frequency.setValueAtTime(f, t);
  b.frequency.exponentialRampToValueAtTime(f1, t + attack + dur);
  shape(g, t, gain, attack, dur);
  s.connect(b).connect(g).connect(to);
  s.start(t, Math.random() * 1.5, attack + dur + 0.05);
}
function tone(to, { f, f1 = f, dur, gain, type = 'triangle', attack = 0.001, delay = 0 }) {
  const o = ctx.createOscillator(),
    g = ctx.createGain(),
    t = ctx.currentTime + delay;
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + attack + dur);
  shape(g, t, gain, attack, dur);
  o.connect(g).connect(to);
  o.start(t);
  o.stop(t + attack + dur + 0.02);
}
// Rubber on a court: it grips and slips many times a second, which is a buzz through a narrow, rising band.
function squeak(to, v, dur, delay = 0) {
  const t = ctx.currentTime + delay,
    f = rnd(560, 860),
    o = ctx.createOscillator(),
    w = ctx.createOscillator(),
    wg = ctx.createGain(),
    b = ctx.createBiquadFilter(),
    g = ctx.createGain();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(f, t);
  o.frequency.linearRampToValueAtTime(f * rnd(1.12, 1.35), t + dur * 0.4);
  o.frequency.linearRampToValueAtTime(f * rnd(0.85, 1), t + dur);
  w.type = 'square';
  w.frequency.value = rnd(70, 120);
  wg.gain.value = f * 0.07;
  w.connect(wg).connect(o.frequency);
  b.type = 'bandpass';
  b.frequency.value = f * 1.7;
  b.Q.value = 3;
  shape(g, t, v * 0.55, dur * 0.2, dur * 0.8);
  o.connect(b).connect(g).connect(to);
  for (const n of [o, w]) {
    n.start(t);
    n.stop(t + dur + 0.05);
  }
}
function thud(to, v, delay = 0) {
  weight(to, { f: rnd(135, 170), f1: 56, dur: 0.085, gain: v * 1.05, delay });
  noise(to, { dur: 0.035, f: rnd(330, 520), q: 0.8, gain: v * 0.7, delay });
}
// A body's weight going into the mat: the sprung floor under it gives and booms, low and round, and the mat slaps on top. v: how much weight, 0 to 1.
function mat(to, v, delay = 0) {
  weight(to, { f: 172 - v * 30, f1: 66 - v * 14, dur: 0.1 + v * 0.11, gain: 0.25 + v * 0.5, delay });
  noise(to, { dur: 0.05 + v * 0.05, f: 420, f1: 190, q: 0.7, gain: 0.45 + v * 1.1, delay, attack: 0.003 });
  noise(to, { dur: 0.018, f: 1100, q: 0.7, gain: 0.25 + v * 0.45, delay });
}
// The low end of a hit. A phone's speaker cannot play the lowest notes, but the ear fills them in from the ones an octave and more above, so
// those are played along, quieter.
function weight(to, { f, f1, dur, gain, delay = 0 }) {
  tone(to, { f, f1, dur, gain, type: 'sine', delay, attack: 0.002 });
  tone(to, { f: f * 2, f1: f1 * 2, dur: dur * 0.8, gain: gain * 0.42, type: 'sine', delay, attack: 0.002 });
  tone(to, { f: f * 3, f1: f1 * 3, dur: dur * 0.5, gain: gain * 0.16, type: 'sine', delay, attack: 0.002 });
}
// A struck bell: the umpire's chime and the ping of a perfect hit.
function bell(to, f, gain, dur, delay = 0) {
  tone(to, { f, dur, gain, type: 'sine', delay, attack: 0.004 });
  tone(to, { f: f * 2.01, dur: dur * 0.5, gain: gain * 0.3, type: 'sine', delay });
  tone(to, { f: f * 3.02, dur: dur * 0.25, gain: gain * 0.12, type: 'sine', delay });
}

// The strings: see strings.js. Each take is played a touch higher or lower.
// Which hits are heard: recordings of real ones, or the ones worked out in strings.js (also until the recordings have arrived).
let choice = 'real';
export const setHits = which => void (choice = which);
// How each kind of stroke uses the recordings: speed of the tape, and where the top is taken off.
const TAPE = { soft: [0.94, 5200], clean: [1, 20000], stick: [1.14, 20000], smash: [0.95, 20000] };
function strings(x, far, kind, gain, wet = 0.2, { speed: at = 1, late = 0, from = 0, echo: back = 0 } = {}) {
  const s = ctx.createBufferSource(),
    g = ctx.createGain(),
    p = ctx.createStereoPanner(),
    w = ctx.createGain(),
    real = choice === 'real' && takes.length > 0,
    [speed, top] = TAPE[kind];
  s.buffer = real ? version('real', takes) : version(kind, hits[kind]);
  s.playbackRate.value = (real ? speed : 1) * at * rnd(0.97, 1.03);
  g.gain.value = gain * (far ? 0.55 : 1);
  p.pan.value = Math.max(-0.7, Math.min(0.7, x / 5));
  w.gain.value = wet * (far ? 1.6 : 1);
  if (real && top < 20000) {
    const low = ctx.createBiquadFilter();
    low.type = 'lowpass';
    low.frequency.value = top;
    s.connect(low).connect(g);
  } else s.connect(g);
  g.connect(p).connect(buses.hit);
  p.connect(w).connect(sends.hit);
  if (from) {
    // only the top of it
    const cut = ctx.createBiquadFilter();
    cut.type = 'highpass';
    cut.frequency.value = from;
    g.disconnect();
    g.connect(cut).connect(p);
  }
  if (back) {
    const b = ctx.createGain();
    b.gain.value = back;
    p.connect(b).connect(slap);
  }
  s.start(ctx.currentTime + late);
}
const last = {};
const version = (kind, list) => list[(last[kind] = pickVariant(list.length, last[kind]))];

let group = 'move'; // whose volume it goes by
let vol = 1; // evens out the sounds against each other; measured, not guessed
const on =
  (level, f, of = 'move') =>
  (...a) => {
    if (ctx) {
      vol = level;
      group = of;
      f(...a);
    }
  };

// One recorded reaction. The stands come from both sides, a little apart, which is what makes them wide; the people in front from one place.
function voice(all, name, loud, delay, speed, only) {
  const [what, size] = name.split('.'),
    list = (all[what] ?? all.calls[what])[size];
  if (!list) return; // single voices are the last to arrive
  const take = version(name, list);
  for (const side of only ? [only * 0.8] : size === 'many' ? [-0.65, 0.65] : [rnd(-0.8, 0.8)]) {
    const s = ctx.createBufferSource(),
      g = ctx.createGain(),
      to = spot(side * 5, false, size === 'many' ? 0.5 : 0.25, 'crowd');
    s.buffer = take;
    s.playbackRate.value = speed * (size === 'many' ? rnd(0.96, 1.04) : 1);
    g.gain.value = loud * (size === 'many' ? (only ? 3 : 2.3) : 1.7);
    s.connect(g).connect(to);
    s.start(ctx.currentTime + delay + (side > 0 ? 0.018 : 0));
  }
}
const whistle = (v, delay, speed) => {
  const to = spot(rnd(-4, 4), true, 0.6, 'crowd'),
    f = 1350 * speed;
  tone(to, { f, f1: f * 1.3, dur: 0.16, gain: v * 0.1, type: 'sine', delay, attack: 0.03 });
  tone(to, { f: f * 1.3, f1: f * 0.85, dur: 0.3, gain: v * 0.1, type: 'sine', delay: delay + 0.2, attack: 0.03 });
};
// [when, which drum: 1 is the small one]
const DRUMS = [
  [[0], [0.27], [0.54], [0.675, 1], [0.81]],
  [[0], [0.2, 1], [0.4], [0.6, 1], [0.7, 1], [0.8], [1.2]],
  [[0], [0.5], [0.85, 1], [1.0], [1.35, 1], [1.5]],
  [[0, 1], [0.1, 1], [0.2, 1], [0.3], [0.6, 1], [0.7, 1], [0.8, 1], [0.9]],
];
const drums = (v, delay) => {
  const to = spot(rnd(-3, 3), true, 0.8, 'crowd');
  version('drums', DRUMS).forEach(([t, small]) => {
    weight(to, { f: small ? 135 : 98, f1: 48, dur: 0.16, gain: v * 1.3, delay: delay + t });
    noise(to, { dur: 0.05, f: 320, q: 0.7, gain: v * 0.6, delay: delay + t });
  });
};
const stomp = (v, delay) => {
  const to = spot(0, true, 0.8, 'crowd');
  for (let i = 0; i < 6; i++) {
    const t = delay + rnd(0, 0.09);
    weight(to, { f: rnd(70, 105), f1: 42, dur: 0.12, gain: v * 0.45, delay: t });
    noise(to, { dur: 0.06, f: rnd(150, 280), q: 0.7, gain: v * 0.22, delay: t });
  }
};
// A racket cutting the air: it whistles up to the shuttle and is loudest just as it gets there. The recordings all peak 0.11 seconds in, so one is started
// early enough to peak `lead` seconds from now, or further along if there is no time left. v: how hard the swing is, 0 to 1.
const PEAK = 0.11;
function whip(v, lead, x, far) {
  const s = ctx.createBufferSource(),
    g = ctx.createGain(),
    p = ctx.createStereoPanner(),
    t = ctx.currentTime,
    speed = (0.8 + v * 0.5) * rnd(0.94, 1.06),
    before = PEAK / speed, // how long it takes to its peak at this speed
    skip = Math.max(0, before - Math.max(0, lead));
  if (swings.length) s.buffer = v > 0.6 ? version('whip', swings.slice(0, 3)) : version('swing', swings.slice(3));
  else s.buffer = noiseBuf;
  s.playbackRate.value = speed;
  p.pan.value = Math.max(-0.7, Math.min(0.7, x / 5));
  const loud = (0.14 + v * v * 1.15) * (far ? 0.5 : 1),
    top = t + before - skip;
  if (swings.length) {
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(loud, t + Math.min(0.004, Math.max(0.001, lead)));
    s.connect(g);
  } else {
    // until the recordings are here: noise through a rising band
    const b = ctx.createBiquadFilter();
    b.type = 'bandpass';
    b.Q.value = 1.4;
    b.frequency.setValueAtTime(900, t);
    b.frequency.exponentialRampToValueAtTime(3400, top + 0.005);
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(loud * 0.35, top + 0.002);
    g.gain.exponentialRampToValueAtTime(0.001, top + 0.07);
    s.connect(b).connect(g);
  }
  g.connect(p).connect(buses.swing);
  const other = flying[far ? 1 : 0];
  if (other && other.until > t) {
    other.g.gain.cancelScheduledValues(t);
    other.g.gain.setTargetAtTime(0, t, 0.006);
  }
  flying[far ? 1 : 0] = { g, until: t + 0.3 };
  s.start(t, skip * speed);
  s.stop(t + 0.35);
}
// What a big smash leaves behind the crack: air torn open, bright and gone at once, and one short punch underneath, felt more than heard. The hall does
// the rest (slap). No long boom: that only makes it dull. Everything else steps back for a moment, which makes it bigger than any volume could.
// big: 0 to 1 from 180 to 330 km/h. huge: the last stretch, up to 390.
function blast(x, far, big, huge) {
  const was = [vol, group];
  [vol, group] = [1, 'blast'];
  const k = (0.08 + big * 0.5 + huge * 0.42) * (far ? 0.8 : 1),
    to = spot(x * 0.5, false, 0.15 + big * 0.2);
  noise(to, { dur: 0.05 + big * 0.05, f: 2600, q: 0.35, gain: k * 1.5, delay: 0.0015 }); // the burst
  noise(to, { dur: 0.13 + big * 0.12 + huge * 0.1, f: 4600, f1: 1200, q: 0.5, gain: k * 0.6, delay: 0.004 }); // and its spray
  tone(to, { f: 640, f1: 210, dur: 0.06, gain: k * 0.5, attack: 0.001, delay: 0.001 }); // the snap in the middle
  tone(to, { f: 215, f1: 66, dur: 0.1 + huge * 0.04, gain: k * 0.5, type: 'sine', attack: 0.002, delay: 0.003 }); // the punch
  if (big > 0.4) {
    const t = ctx.currentTime,
      g = others.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(1 - big * 0.6, t);
    g.linearRampToValueAtTime(1 - big * 0.6, t + 0.09);
    g.linearRampToValueAtTime(1, t + 0.3 + huge * 0.15);
  }
  [vol, group] = was;
}
// The breath a crowd draws while somebody rises for a big smash. It climbs until the racket meets the shuttle, and is cut off right there.
let up = null;
function rise(v) {
  const all = gathered(),
    t = ctx.currentTime;
  if (!all) return;
  if (up) {
    up.gain.setTargetAtTime(v, t, 0.07); // from bent knees into the air: louder
    return;
  }
  const { crowd, importance } = hallNow(),
    big = Math.min(1, crowd * 0.85 + importance * 0.12),
    g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.setTargetAtTime(v, t, 0.1);
  g.connect(buses.crowd);
  g.connect(sends.crowd);
  up = { gain: g.gain, on: [] };
  for (const [size, loud, pan] of [
    ['few', 1.5 - big * 0.7, rnd(-0.5, 0.5)],
    ['many', 2.2 * big ** 1.2, -0.6],
    ['many', 2.2 * big ** 1.2, 0.6],
  ]) {
    const s = ctx.createBufferSource(),
      l = ctx.createGain(),
      p = ctx.createStereoPanner();
    s.buffer = version(`ahh.${size}`, all.calls.ahh[size]);
    s.playbackRate.value = rnd(0.94, 1.08);
    l.gain.value = loud;
    p.pan.value = pan;
    s.connect(l).connect(p).connect(g);
    s.start(t, v > 0.32 ? 0.35 : 0); // straight into the air without bending first: they are late, and catch up
    up.on.push(s);
  }
}
function fall(secs) {
  if (!up) return;
  const t = ctx.currentTime;
  up.gain.cancelScheduledValues(t);
  up.gain.setTargetAtTime(0, t, secs / 3);
  for (const s of up.on) s.stop(t + secs * 1.6);
  up = null;
}
export const sfx = {
  rise: on(1, rise, 'crowd'),
  fall: on(1, fall, 'crowd'),
  hit: on(3, (kmh, q, name, x, far) => {
    const p = Math.min(1, kmh / 330),
      n = name.toLowerCase(),
      clean = 0.8 + 0.2 * Math.max(0, Math.min(1, q)); // met in the middle of the strings it rings out
    if (/stick/.test(n))
      strings(x, far, 'stick', 0.85 * clean, 0.25); // a flick of the wrist, not the whole body
    else if (/smash|kill/.test(n)) {
      // The crack is everything: the strings, their top once more a hair later, and the walls throwing it back.
      const big = Math.max(0, Math.min(1, (kmh - 180) / 150)),
        huge = Math.max(0, Math.min(1, (kmh - 300) / 90));
      strings(x, far, 'smash', (1 + big * 0.7) * clean, 0.15 + big * 0.1, {
        speed: 1.04,
        echo: big * 0.3 + huge * 0.25,
      });
      if (big > 0.3) strings(x, far, 'smash', big * 0.9, 0, { speed: 1.32, late: 0.0025, from: 1500, echo: big * 0.3 });
      blast(x, far, big, huge);
    } else if (kmh < 75) strings(x, far, 'soft', 0.3 + (kmh / 75) * 0.18, 0.12);
    else strings(x, far, 'clean', (0.55 + p * 0.35) * clean, 0.22);
  }),
  ping: on(2, (streak, x) => bell(spot(x, false, 0.4), pingPitch(streak) / 2, 0.2, 0.34, 0.03), 'chime'),
  whip: on(1, whip),
  swish: on(1, (v, x) => whip(v * 1.6, 0.05, x, false)),
  step: on(2.1, (v, x, far) => {
    const to = spot(x, far);
    thud(to, v);
    if (Math.random() < 0.12) squeak(to, v * 0.3, rnd(0.04, 0.07), 0.01);
  }),
  split: on(2.2, (x, far) => {
    const to = spot(x, far);
    thud(to, 0.2);
    thud(to, 0.16, 0.018);
  }), // two feet, almost together
  push: on(2.2, (x, far, big = 0) => {
    const to = spot(x, far, 0.2 + big * 0.3);
    if (big) mat(to, big * 0.45);
    else thud(to, 0.42);
    squeak(to, 0.1, 0.08);
    noise(to, { dur: 0.09, f: 500, f1: 1200, q: 0.8, gain: 0.08 + big * 0.08, attack: 0.02 }); // the sole scuffing off
  }),
  plant: on(2.1, (x, far, hard) => {
    const to = spot(x, far, hard ? 0.4 : 0.2);
    if (hard) mat(to, 0.35);
    else thud(to, 0.3);
    squeak(to, hard ? 0.2 : 0.1, hard ? rnd(0.1, 0.16) : rnd(0.05, 0.08), 0.015);
  }),
  // Off the mat: it is pushed down, and throws them up. v: how high they are going.
  // knees bending under a high shuttle: the floor gives and the soles grip
  load: on(1.6, (x, far) => {
    const to = spot(x, far, 0.2);
    thud(to, 0.3);
    squeak(to, 0.1, 0.12, 0.03);
  }),
  // a racket knocked back by a hard smash: a low, dull frame under the strings
  jarred: on(1.6, (by, x, far) => {
    const to = spot(x, far, 0.2);
    weight(to, { f: 170, f1: 95, dur: 0.12, gain: 0.12 + by * 0.2, delay: 0.004 });
  }),
  jump: on(2.2, (x, far, v = 0) => {
    const to = spot(x, far, 0.45);
    mat(to, 0.5 + v * 0.5);
    noise(to, {
      dur: 0.2 + v * 0.12,
      f: 190,
      f1: 620 + v * 250,
      q: 0.7,
      gain: 0.2 + v * 0.18,
      attack: 0.05,
      delay: 0.02,
    }); // the air they rise through
    if (v > 0.5) weight(to, { f: 84, f1: 42, dur: 0.22, gain: v * 0.22, delay: 0.01 });
  }),
  landed: on(1.9, (x, far, v = 0) => {
    // two feet, the first one lighter
    const to = spot(x, far, 0.5);
    mat(to, 0.4 + v * 0.2);
    mat(to, 0.7 + v * 0.3, rnd(0.035, 0.055));
    squeak(to, 0.08, 0.06, 0.07);
  }),
  dive: on(1.9, (x, far) => {
    const to = spot(x, far, 0.4);
    mat(to, 0.7);
    squeak(to, 0.12, 0.1);
    noise(to, { dur: 0.24, f: 260, f1: 760, q: 0.8, gain: 0.24, attack: 0.08 });
  }),
  slide: on(1.9, (x, far) => {
    // chest and arms down, then skidding along the mat
    const to = spot(x, far, 0.6);
    mat(to, 1);
    mat(to, 0.45, 0.075);
    noise(to, { dur: 0.42, f: 1000, f1: 320, q: 0.9, gain: 0.4, attack: 0.03, delay: 0.03 });
    squeak(to, 0.08, 0.2, 0.08);
  }),
  land: on(
    8,
    x => {
      const to = spot(x);
      noise(to, { dur: 0.03, f: 900, q: 1, gain: 0.4 });
      tone(to, { f: 300, f1: 180, dur: 0.04, gain: 0.2 });
    },
    'shuttle',
  ),
  net: on(
    10,
    () => {
      const to = spot(0);
      noise(to, { dur: 0.16, f: 420, q: 0.8, gain: 0.45 });
      noise(to, { dur: 0.08, f: 2400, q: 1, gain: 0.08, delay: 0.02 });
    },
    'shuttle',
  ),
  // The people watching. kind: smash, save, rally, point, error, won, lost (crowd.js). v: how much they feel it. mine: it went your way.
  crowd: on(1, (kind, v = 0.6, mine = true) => {
    const all = gathered(),
      now = ctx.currentTime,
      grand = /won|lost|point|error|kept/.test(kind);
    if (!all || (!grand && now < quiet)) return; // they need a breath between two shouts
    quiet = now + (kind === 'rally' ? 1.6 : 0.8);
    for (const [name, loud, delay, speed, side] of reaction(kind, Math.max(0, Math.min(1, v)), hallNow(), mine)) {
      if (name === 'whistle') whistle(loud, delay, speed);
      else if (name === 'drums') drums(loud, delay);
      else if (name === 'stomp') stomp(loud, delay);
      else if (name === 'hush') hushed = now + loud;
      else voice(all, name, loud, delay, speed, side);
    }
  }),
  // The umpire's chime after a rally: up for your point, down for theirs, a little run for a game or the match.
  chime: on(
    2.4,
    (kind, delay = 0.45) => {
      const notes = {
          you: [659, 880],
          them: [659, 494],
          game: [523, 659, 784],
          match: [523, 659, 784, 1047, 784, 1047],
        }[kind],
        to = spot(0, false, 0.5);
      notes.forEach((f, i) => bell(to, f / 2, 0.17, 0.55, delay + i * 0.15));
    },
    'chime',
  ),
  click: on(
    1,
    () => {
      const to = spot(0, false, 0);
      weight(to, { f: 230, f1: 130, dur: 0.05, gain: 0.55 });
      tone(to, { f: 520, f1: 330, dur: 0.03, gain: 0.3 });
    },
    'click',
  ),
  beat: on(
    1.4,
    () => {
      const to = spot(0, false, 0.1);
      for (const [delay, g] of [
        [0, 0.9],
        [0.22, 0.6],
      ])
        weight(to, { f: 84, f1: 40, dur: 0.16, gain: g, delay });
    },
    'heart',
  ),
};

// The murmur between shouts: people talking, over the low rumble of a full hall. Both follow the rally, and fall away when everybody holds their breath.
let bedAt = 0;
export function crowdBed(level) {
  if (ctx && ctx.currentTime < hushed) level *= 0.12;
  if (!ctx || (!bed && !level) || (bed && Math.abs(level - bedAt) < 0.015 && !(level === 0 && bedAt))) return;
  if (!bed) {
    if (!gathered()) return;
    const loop = (buffer, type, f, q) => {
      const s = ctx.createBufferSource(),
        b = ctx.createBiquadFilter(),
        g = ctx.createGain();
      s.buffer = buffer;
      s.loop = true;
      b.type = type;
      b.frequency.value = f;
      b.Q.value = q;
      g.gain.value = 0;
      s.connect(b).connect(g).connect(buses.chat);
      s.start();
      return { g: g.gain, f: b.frequency };
    };
    bed = { talk: loop(gathered().chat, 'lowpass', 1500, 0.5), rumble: loop(noiseBuf, 'bandpass', 170, 0.5) };
  }
  bedAt = level;
  const { crowd } = hallNow(),
    t = ctx.currentTime;
  bed.talk.g.setTargetAtTime(level * (0.3 + crowd * 0.55), t, 0.35);
  bed.talk.f.setTargetAtTime(900 + level * 1500, t, 0.5);
  bed.rumble.g.setTargetAtTime(level * level * (0.12 + crowd * 0.5), t, 0.5);
  bed.rumble.f.setTargetAtTime(150 + level * 170, t, 0.5);
}

// The menu tune: eight bars over four chords, a plucked bass and a light lead. Call every frame; notes are queued a moment ahead.
const BEAT = 60 / 104 / 2,
  ROOTS = [131, 110, 87.3, 98],
  LEAD = [
    [523, 0, 659, 784, 0, 659, 587, 0],
    [440, 0, 523, 659, 0, 587, 523, 0],
    [349, 440, 0, 523, 659, 0, 523, 0],
    [392, 0, 494, 587, 0, 784, 587, 0],
    [784, 0, 659, 523, 0, 659, 880, 0],
    [659, 0, 523, 440, 0, 523, 659, 0],
    [698, 659, 0, 523, 440, 0, 523, 0],
    [587, 0, 494, 392, 0, 494, 587, 659],
  ];
let step = 0,
  due = 0;
export function music(playing) {
  if (!ctx || ctx.state !== 'running' || !playing || !volumes.music) return void (due = 0);
  const now = ctx.currentTime;
  if (due < now) {
    due = now + 0.08;
    step = 0;
  }
  while (due < now + 0.25) {
    const bar = (step >> 3) % 8,
      i = step % 8,
      root = ROOTS[bar % 4],
      delay = due - now;
    vol = 1;
    const to = spot(0, false, 0.25, 'music');
    if (i % 2 === 0)
      weight(to, {
        f: (i % 4 ? root * 1.5 : root) / 2,
        f1: (i % 4 ? root * 1.5 : root) / 2,
        dur: 0.24,
        gain: 0.2,
        delay,
      });
    if (LEAD[bar][i]) tone(to, { f: LEAD[bar][i] / 2, dur: 0.28, gain: 0.085, delay, attack: 0.008 });
    if (i % 2) noise(to, { dur: 0.025, f: 4500, type: 'highpass', gain: 0.03, delay });
    step++;
    due += BEAT;
  }
}
