// Rain, an engine, wipers and a radio. All of it is made here; nothing is loaded.
const RATE = 32000;
let ctx, out, rain, roof, engine, hum, radio, open, level;
const hz = n => 440 * 2 ** ((n - 69) / 12);

// Eight slow bars: an electric piano, a bass and one small tune. Rendered once, then looped.
async function song() {
  const beat = 60 / 72,
    bar = beat * 4,
    o = new OfflineAudioContext(1, RATE * bar * 8, RATE),
    noise = o.createBuffer(1, RATE, RATE),
    d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const key = (n, t, len, v, kind = 'sine') => {
    for (const [m, a, k] of [
      [1, 1, kind],
      [2.002, 0.22, 'sine'],
      [4, 0.05, 'sine'],
    ]) {
      const s = o.createOscillator(),
        g = o.createGain();
      s.type = k;
      s.frequency.value = hz(n) * m;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v * a, t + 0.012);
      g.gain.exponentialRampToValueAtTime(v * a * 0.25, t + len * 0.5);
      g.gain.linearRampToValueAtTime(0, t + len);
      s.connect(g).connect(o.destination);
      s.start(t);
      s.stop(t + len);
    }
  };
  const chords = [
      [41, 60, 64, 67, 69],
      [40, 59, 62, 67, 71],
      [38, 60, 62, 65, 69],
      [43, 59, 62, 65, 69],
      [41, 60, 64, 67, 72],
      [40, 59, 62, 67, 71],
      [45, 60, 64, 67, 71],
      [43, 58, 62, 65, 69],
    ],
    tune = [
      [0, 1.5, 76, 1],
      [0, 2.5, 74, 0.5],
      [0, 3, 72, 1],
      [1, 1, 71, 2],
      [2, 1.5, 72, 0.5],
      [2, 2, 74, 0.5],
      [2, 2.5, 77, 1.5],
      [3, 1, 76, 1],
      [3, 2, 74, 2],
      [4, 1.5, 76, 1],
      [4, 2.5, 79, 1.5],
      [5, 1, 78, 0.5],
      [5, 1.5, 79, 0.5],
      [5, 2, 74, 2],
      [6, 1, 76, 0.5],
      [6, 1.5, 72, 2],
      [7, 2, 70, 1],
      [7, 3, 69, 1],
    ];
  chords.forEach(([low, ...up], b) => {
    const t = b * bar;
    key(low, t, bar * 0.9, 0.17, 'triangle');
    up.forEach((n, i) => key(n, t + 0.02 * i, bar * 0.95, 0.055));
    up.slice(1).forEach(n => key(n, t + beat * 2.5, beat * 1.4, 0.03));
    for (let i = 0; i < 8; i++) {
      const s = o.createBufferSource(),
        f = o.createBiquadFilter(),
        g = o.createGain(),
        at = t + i * beat * 0.5 + (i & 1 ? 0.03 : 0);
      s.buffer = noise;
      f.type = 'highpass';
      f.frequency.value = i % 4 === 2 ? 2500 : 7000;
      g.gain.setValueAtTime(i % 4 === 2 ? 0.05 : 0.014, at);
      g.gain.exponentialRampToValueAtTime(0.0005, at + (i % 4 === 2 ? 0.16 : 0.05));
      s.connect(f).connect(g).connect(o.destination);
      s.start(at, Math.random() * 0.5, 0.2);
    }
  });
  for (const [b, at, n, len] of tune) key(n, b * bar + at * beat, len * beat + 0.35, 0.085);
  return o.startRendering();
}
const gain = (v, to) => {
  const g = ctx.createGain();
  g.gain.value = v;
  g.connect(to);
  return g;
};
const filter = (type, f, to, q = 0.7) => {
  const b = ctx.createBiquadFilter();
  b.type = type;
  b.frequency.value = f;
  b.Q.value = q;
  b.connect(to);
  return b;
};
const go = (p, v, s) => p.setTargetAtTime(v, ctx.currentTime, s / 3);

export async function start() {
  if (ctx) return ctx.resume();
  ctx = new (window.AudioContext ?? window.webkitAudioContext)();
  ctx.resume();
  const press = ctx.createDynamicsCompressor();
  press.connect(ctx.destination);
  out = gain(0, press);
  // rain: a hiss, and single drops on the roof
  const len = ctx.sampleRate * 5,
    wet = ctx.createBuffer(2, len, ctx.sampleRate);
  for (const c of [0, 1]) {
    const d = wet.getChannelData(c);
    let last = 0;
    for (let i = 0; i < len; i++) d[i] = last = last * 0.55 + (Math.random() * 2 - 1) * 0.2;
    for (let n = 0; n < 850; n++) {
      const at = (Math.random() * (len - 1200)) | 0,
        f = 500 + Math.random() * 1700,
        v = Math.random() ** 3 * 0.5;
      for (let i = 0; i < 700; i++) d[at + i] += Math.sin((i / ctx.sampleRate) * f * 6.283) * v * Math.exp(-i / 95);
    }
  }
  const loop = (b, to) => {
    const s = ctx.createBufferSource();
    s.buffer = b;
    s.loop = true;
    s.connect(to);
    s.start();
    return s;
  };
  rain = gain(0.5, out);
  roof = filter('lowpass', 5200, rain);
  loop(wet, roof);
  // the engine, turning over
  engine = gain(0.16, out);
  const low = filter('lowpass', 170, engine);
  hum = [27, 40.5, 54.3].map((f, i) => {
    const s = ctx.createOscillator();
    s.type = i ? 'triangle' : 'sawtooth';
    s.frequency.value = f;
    s.connect(low);
    s.start();
    return [s, f];
  });
  // the radio: a small tin speaker, until it is the whole film
  level = gain(0.1, out);
  open = [filter('highpass', 520, level), null];
  open[1] = filter('lowpass', 2100, open[0]);
  radio = loop(await song(), open[1]);
}
const noise = (s, f, v, type = 'bandpass', slide = f) => {
  if (!ctx) return;
  const n = (ctx.sampleRate * s) | 0,
    b = ctx.createBuffer(1, n, ctx.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / n);
  const src = ctx.createBufferSource(),
    flt = filter(type, f, gain(v, out), 1.4);
  flt.frequency.linearRampToValueAtTime(slide, ctx.currentTime + s);
  src.buffer = b;
  src.connect(flt);
  src.start();
};
export const sound = {
  in: s => ctx && go(out.gain, 0.9, s),
  out: s => ctx && go(out.gain, 0, s),
  // from the street, or from the seat
  inside(yes) {
    if (!ctx) return;
    go(roof.frequency, yes ? 1500 : 6500, 0.15);
    go(rain.gain, yes ? 0.62 : 0.4, 0.15);
  },
  wiper: () => (noise(0.5, 420, 0.055, 'bandpass', 760), setTimeout(() => noise(0.07, 130, 0.35, 'lowpass'), 560)),
  click: () => noise(0.018, 2600, 0.5),
  clunk: () => (noise(0.05, 300, 0.9, 'lowpass'), setTimeout(() => noise(0.04, 900, 0.3), 45)),
  switch: () => noise(0.03, 900, 0.22),
  drip: () => noise(0.03, 1500, 0.1),
  // 0: a tin speaker. 1: everything
  radio(k, s) {
    if (!ctx) return;
    go(level.gain, 0.1 + 0.95 * k, s);
    go(open[0].frequency, 520 - 490 * k, s);
    go(open[1].frequency, 2100 + 9000 * k, s);
  },
  duck: k => ctx && go(level.gain, k, 0.5),
  off() {
    if (!ctx) return;
    sound.click();
    level.gain.setValueAtTime(0, ctx.currentTime + 0.01);
    level.gain.cancelScheduledValues(ctx.currentTime + 0.02);
  },
  engine(speed) {
    if (!ctx) return;
    for (const [s, f] of hum) go(s.frequency, f * (1 + speed * 0.11), 0.3);
    go(engine.gain, 0.16 + Math.min(0.12, speed * 0.02), 0.3);
  },
  pause: yes => ctx?.[yes ? 'suspend' : 'resume'](),
};
