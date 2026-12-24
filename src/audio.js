// All sound is synthesised, so there are no audio files. Three buses (effects, crowd, music), each with its own volume, a short hall echo
// shared between the first two, and a compressor at the end.
import { pickVariant, pingPitch, volumeGain } from './juice-logic.js';

let ctx, noiseBuf, buses, sends, bed;
const volumes = { effects: 4, crowd: 3, music: 2 };
const rnd = (a, b) => a + Math.random() * (b - a);
export function wire(c) {
  // also lets a test render into an offline context
  ctx = c;
  bed = null;
  noiseBuf = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const press = c.createDynamicsCompressor();
  press.threshold.value = -14;
  press.ratio.value = 5;
  press.attack.value = 0.002;
  press.release.value = 0.12;
  press.connect(c.destination);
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
  const echo = c.createGain();
  echo.gain.value = 0.5;
  echo.connect(room).connect(press);
  buses = {};
  sends = {};
  for (const k in volumes) {
    buses[k] = c.createGain();
    buses[k].connect(press);
    sends[k] = c.createGain();
    sends[k].connect(echo);
  }
  setVolumes(volumes);
}
// Steps from 0 to 4 for each of effects, crowd and music.
export function setVolumes(v) {
  for (const k in volumes) {
    volumes[k] = v[k] ?? volumes[k];
    if (!buses) continue;
    buses[k].gain.value = 0.9 * volumeGain(volumes[k]);
    sends[k].gain.value = volumeGain(volumes[k]);
  }
}
export function unlock() {
  if (!ctx) wire(new AudioContext());
  if (ctx.state !== 'running') ctx.resume();
}
export const sleep = on => ctx?.[on ? 'suspend' : 'resume']();

// A place in the hall: pan across the court, further away is quieter and echoes more.
function spot(x = 0, far = false, wet = 0.2, bus = 'effects') {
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
    f = rnd(1150, 1750),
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
  shape(g, t, v, dur * 0.15, dur * 0.85);
  o.connect(b).connect(g).connect(to);
  for (const n of [o, w]) {
    n.start(t);
    n.stop(t + dur + 0.05);
  }
}
function thud(to, v, delay = 0) {
  tone(to, { f: rnd(150, 185), f1: 62, dur: 0.075, gain: v, type: 'sine', delay });
  noise(to, { dur: 0.035, f: rnd(480, 700), q: 0.8, gain: v * 0.75, delay });
}
// A struck bell: the umpire's chime and the ping of a perfect hit.
function bell(to, f, gain, dur, delay = 0) {
  tone(to, { f, dur, gain, type: 'sine', delay, attack: 0.004 });
  tone(to, { f: f * 2.01, dur: dur * 0.5, gain: gain * 0.3, type: 'sine', delay });
  tone(to, { f: f * 3.02, dur: dur * 0.25, gain: gain * 0.12, type: 'sine', delay });
}

// Three versions of every kind of hit, each with its own strings and frame.
const SMASH = [
    { snap: 4200, crack: 2300, ring: 1150, body: 330, air: 2600 },
    { snap: 5000, crack: 2750, ring: 980, body: 290, air: 3100 },
    { snap: 3600, crack: 1950, ring: 1340, body: 370, air: 2200 },
  ],
  DRIVE = [
    { f: 2000, ring: 820, fall: 260, wave: 'triangle' },
    { f: 2500, ring: 940, fall: 320, wave: 'triangle' },
    { f: 1650, ring: 690, fall: 230, wave: 'square' },
  ],
  SOFT = [
    { f: 1500, ring: 560, fall: 330 },
    { f: 1150, ring: 470, fall: 290 },
    { f: 1900, ring: 650, fall: 380 },
  ];
const last = {};
const version = (kind, list) => list[(last[kind] = pickVariant(list.length, last[kind]))];

let vol = 1; // evens out the sounds against each other; measured, not guessed
const on =
  (level, f) =>
  (...a) => {
    if (ctx) {
      vol = level;
      f(...a);
    }
  };
export const sfx = {
  hit: on(2.3, (kmh, q, name, x, far) => {
    const p = Math.min(1, kmh / 330),
      n = name.toLowerCase(),
      jitter = rnd(0.95, 1.06);
    if (/smash|kill/.test(n)) {
      // crack of the strings, the ring of the frame, the weight behind it, the hall answering: all of it grows with the speed
      const big = Math.max(0, Math.min(1, (kmh - 180) / 150));
      vol = 2.3 - big; // the layers pile up: keep the hardest smash just under what a speaker can play cleanly
      const s = version('smash', SMASH),
        to = spot(x, far, 0.75),
        v = 0.5 + p * 0.45 + big * 0.3;
      noise(to, { dur: 0.014, f: s.snap, q: 0.5, gain: 1.5 * v, type: 'highpass' });
      noise(to, { dur: 0.05 + big * 0.03, f: s.crack * jitter, f1: 900, q: 0.9, gain: 1.7 * v });
      tone(to, { f: s.ring * jitter, f1: 420, dur: 0.05, gain: 0.55 * v, type: 'square' });
      tone(to, { f: s.body, f1: 85 - big * 35, dur: 0.11 + big * 0.12, gain: (0.85 + big * 0.5) * v, type: 'sine' });
      if (big > 0.5) {
        tone(to, { f: 105, f1: 38, dur: 0.28, gain: big * 0.9, type: 'sine' });
        noise(to, { dur: 0.01, f: 6000, type: 'highpass', gain: big * 1.4, delay: 0.022 }); // a second snap, like a whip
      }
      if (q > 0.6) tone(to, { f: 2480 * jitter, f1: 2380, dur: 0.13, gain: 0.09, type: 'sine' });
      noise(to, { dur: 0.16 + big * 0.14, f: s.air, f1: 700, q: 0.7, gain: 0.1 + big * 0.14, delay: 0.02 }); // the shuttle leaving
    } else if (kmh < 75) {
      vol = 7;
      const s = version('soft', SOFT),
        to = spot(x, far);
      noise(to, { dur: 0.03, f: s.f * jitter, q: 1.4, gain: 0.45 });
      tone(to, { f: s.ring * jitter, f1: s.fall, dur: 0.05, gain: 0.22 });
    } // a brush of the strings
    else {
      vol = 6;
      const s = version('drive', DRIVE),
        to = spot(x, far, 0.35);
      noise(to, { dur: 0.045, f: s.f * jitter + p * 700, f1: 1100, q: 1, gain: 0.7 + p * 0.5 });
      tone(to, {
        f: s.ring * jitter,
        f1: s.fall,
        dur: 0.055,
        gain: (s.wave === 'square' ? 0.5 : 1) * (0.32 + p * 0.2),
        type: s.wave,
      });
      if (q > 0.85) tone(to, { f: 1900 * jitter, dur: 0.08, gain: 0.05, type: 'sine' });
    }
  }),
  ping: on(0.9, (streak, x) => bell(spot(x, false, 0.4), pingPitch(streak), 0.22, 0.32, 0.03)),
  swish: on(2.5, (v, x) => noise(spot(x), { dur: 0.1, f: 700, f1: 2000, q: 1.1, gain: v, attack: 0.05 })),
  step: on(4, (v, x, far) => {
    const to = spot(x, far);
    thud(to, v);
    if (Math.random() < 0.28) squeak(to, v * 0.32, rnd(0.04, 0.07), 0.01);
  }),
  split: on(4, (x, far) => {
    const to = spot(x, far);
    thud(to, 0.2);
    thud(to, 0.16, 0.018);
  }), // two feet, almost together
  push: on(3.4, (x, far) => {
    const to = spot(x, far);
    thud(to, 0.42);
    squeak(to, 0.13, 0.08);
    noise(to, { dur: 0.09, f: 900, f1: 2100, q: 0.8, gain: 0.08, attack: 0.02 }); // the sole scuffing off
  }),
  plant: on(3.4, (x, far, hard) => {
    const to = spot(x, far);
    thud(to, hard ? 0.5 : 0.3);
    squeak(to, hard ? 0.24 : 0.14, hard ? rnd(0.12, 0.18) : rnd(0.06, 0.1), 0.015);
  }),
  jump: on(3.2, (x, far) => {
    const to = spot(x, far);
    thud(to, 0.5);
    squeak(to, 0.12, 0.05);
    noise(to, { dur: 0.14, f: rnd(380, 470), f1: 900, q: 0.7, gain: 0.12, attack: 0.05 }); // breath
  }),
  landed: on(1.25, (x, far) => {
    const to = spot(x, far, 0.4);
    thud(to, 0.75);
    thud(to, 0.5, rnd(0.035, 0.06));
    squeak(to, 0.12, 0.06, 0.06);
  }),
  dive: on(4, (x, far) => {
    const to = spot(x, far);
    thud(to, 0.5);
    squeak(to, 0.2, 0.1);
    noise(to, { dur: 0.22, f: 500, f1: 1100, q: 0.8, gain: 0.16, attack: 0.08 });
  }),
  slide: on(1.35, (x, far) => {
    // chest and arms down, then skidding along the mat
    const to = spot(x, far, 0.5);
    tone(to, { f: 140, f1: 48, dur: 0.16, gain: 1, type: 'sine' });
    noise(to, { dur: 0.08, f: 380, q: 0.7, gain: 0.9 });
    thud(to, 0.4, 0.07);
    noise(to, { dur: 0.42, f: 1700, f1: 450, q: 0.9, gain: 0.32, attack: 0.03, delay: 0.03 });
    squeak(to, 0.1, 0.2, 0.08);
  }),
  land: on(8, x => {
    const to = spot(x);
    noise(to, { dur: 0.03, f: 900, q: 1, gain: 0.4 });
    tone(to, { f: 300, f1: 180, dur: 0.04, gain: 0.2 });
  }),
  net: on(10, () => {
    const to = spot(0);
    noise(to, { dur: 0.16, f: 420, q: 0.8, gain: 0.45 });
    noise(to, { dur: 0.08, f: 2400, q: 1, gain: 0.08, delay: 0.02 });
  }),
  gasp: on(4, (v = 1) =>
    noise(spot(0, true, 0.6, 'crowd'), { dur: 0.5, f: 700, f1: 1500, q: 0.8, gain: 0.3 * v, attack: 0.18 }),
  ),
  cheer: on(3.6, v => {
    const to = spot(0, false, 0.5, 'crowd');
    for (const f of [650, 1050, 1700])
      noise(to, { dur: 1.1 + v, f, f1: f * 0.8, q: 0.8, gain: 0.07 + v * 0.1, attack: 0.22 });
    for (let i = 0; i < 14 + v * 26; i++)
      noise(to, { dur: 0.02, f: rnd(1200, 2400), q: 1.2, gain: rnd(0.05, 0.13), delay: rnd(0.05, 0.9 + v * 0.9) });
  }),
  // The umpire's chime after a rally: up for your point, down for theirs, a little run for a game or the match.
  chime: on(1, (kind, delay = 0.45) => {
    const notes = {
        you: [659, 880],
        them: [659, 494],
        game: [523, 659, 784],
        match: [523, 659, 784, 1047, 784, 1047],
      }[kind],
      to = spot(0, false, 0.5);
    notes.forEach((f, i) => bell(to, f, 0.16, 0.5, delay + i * 0.15));
  }),
  click: on(1, () => {
    const to = spot(0, false, 0);
    tone(to, { f: 900, f1: 600, dur: 0.035, gain: 0.8, type: 'square' });
  }),
  beat: on(1, () => {
    const to = spot(0, false, 0.1, 'crowd');
    for (const [delay, g] of [
      [0, 0.9],
      [0.22, 0.6],
    ])
      tone(to, { f: 92, f1: 44, dur: 0.13, gain: g, type: 'sine', delay, attack: 0.01 });
  }),
};

// The murmur of the crowd: one looping noise whose loudness follows the rally.
let bedAt = 0;
export function crowdBed(level) {
  if (!ctx || (!bed && !level) || (bed && Math.abs(level - bedAt) < 0.015 && !(level === 0 && bedAt))) return;
  if (!bed) {
    const s = ctx.createBufferSource(),
      band = ctx.createBiquadFilter(),
      g = ctx.createGain();
    s.buffer = noiseBuf;
    s.loop = true;
    band.type = 'bandpass';
    band.Q.value = 0.6;
    band.frequency.value = 500;
    g.gain.value = 0;
    s.connect(band).connect(g).connect(buses.crowd);
    s.start();
    bed = { g: g.gain, f: band.frequency };
  }
  bedAt = level;
  bed.g.setTargetAtTime(level * level * 0.5 + level * 0.06, ctx.currentTime, 0.35);
  bed.f.setTargetAtTime(420 + level * 650, ctx.currentTime, 0.5);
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
    if (i % 2 === 0) tone(to, { f: i % 4 ? root * 1.5 : root, dur: 0.22, gain: 0.17, delay, attack: 0.008 });
    if (LEAD[bar][i]) tone(to, { f: LEAD[bar][i], dur: 0.26, gain: 0.075, delay, attack: 0.008 });
    if (i % 2) noise(to, { dur: 0.025, f: 7000, type: 'highpass', gain: 0.04, delay });
    step++;
    due += BEAT;
  }
}
