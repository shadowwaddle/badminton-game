// All sound is synthesised, so there are no audio files. Everything goes through one bus with a short hall echo.
let ctx, out, echo, noiseBuf;
const rnd = (a, b) => a + Math.random() * (b - a);
export function wire(c) {
  // also lets a test render into an offline context
  ctx = c;
  noiseBuf = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const press = c.createDynamicsCompressor();
  press.threshold.value = -14;
  press.ratio.value = 5;
  press.attack.value = 0.002;
  press.release.value = 0.12;
  press.connect(c.destination);
  out = c.createGain();
  out.gain.value = 0.9;
  out.connect(press);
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
  echo.gain.value = 0.5;
  echo.connect(room).connect(press);
}
export function unlock() {
  if (!ctx) wire(new AudioContext());
  if (ctx.state !== 'running') ctx.resume();
}

// A place in the hall: pan across the court, further away is quieter and echoes more.
function spot(x = 0, far = false, wet = 0.2) {
  const p = ctx.createStereoPanner(),
    g = ctx.createGain(),
    w = ctx.createGain();
  p.pan.value = Math.max(-0.7, Math.min(0.7, x / 5));
  g.gain.value = vol * (far ? 0.5 : 1);
  w.gain.value = wet * (far ? 1.6 : 1);
  p.connect(g);
  g.connect(out);
  g.connect(w);
  w.connect(echo);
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
      // crack of the strings, the ring of the frame, the weight behind it, the hall answering
      const to = spot(x, far, 0.75),
        v = 0.6 + p * 0.5;
      noise(to, { dur: 0.014, f: 4200, q: 0.5, gain: 1.5 * v, type: 'highpass' });
      noise(to, { dur: 0.06, f: 2300 * jitter, f1: 900, q: 0.9, gain: 1.7 * v });
      tone(to, { f: 1150 * jitter, f1: 420, dur: 0.05, gain: 0.55 * v, type: 'square' });
      tone(to, { f: 330, f1: 85, dur: 0.12, gain: 0.95 * v, type: 'sine' });
      if (q > 0.6) tone(to, { f: 2480 * jitter, f1: 2380, dur: 0.13, gain: 0.09, type: 'sine' });
      noise(to, { dur: 0.16, f: 2600, f1: 700, q: 0.7, gain: 0.12 * v, delay: 0.02 }); // the shuttle leaving
    } else if (kmh < 75) {
      vol = 7;
      const to = spot(x, far);
      noise(to, { dur: 0.03, f: 1500 * jitter, q: 1.4, gain: 0.45 });
      tone(to, { f: 560 * jitter, f1: 330, dur: 0.05, gain: 0.22 });
    } // a brush of the strings
    else {
      vol = 6;
      const to = spot(x, far, 0.35);
      noise(to, { dur: 0.045, f: 2000 * jitter + p * 700, f1: 1100, q: 1, gain: 0.7 + p * 0.5 });
      tone(to, { f: 820 * jitter, f1: 260, dur: 0.055, gain: 0.32 + p * 0.2 });
      if (q > 0.85) tone(to, { f: 1900 * jitter, dur: 0.08, gain: 0.05, type: 'sine' });
    }
  }),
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
    noise(to, { dur: 0.14, f: 420, f1: 900, q: 0.7, gain: 0.12, attack: 0.05 });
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
  gasp: on(4, () => noise(spot(0, true, 0.6), { dur: 0.5, f: 700, f1: 1500, q: 0.8, gain: 0.3, attack: 0.18 })),
  cheer: on(3.6, v => {
    const to = spot(0, false, 0.5);
    for (const f of [650, 1050, 1700])
      noise(to, { dur: 1.1 + v, f, f1: f * 0.8, q: 0.8, gain: 0.07 + v * 0.1, attack: 0.22 });
    for (let i = 0; i < 14 + v * 26; i++)
      noise(to, { dur: 0.02, f: rnd(1200, 2400), q: 1.2, gain: rnd(0.05, 0.13), delay: rnd(0.05, 0.9 + v * 0.9) });
  }),
};
