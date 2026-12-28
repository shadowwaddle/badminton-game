// The people in the hall, as sound. Every reaction is built from voices: a soft throat and a lot of breath, shaped by a mouth into a vowel. A few
// dozen of them, none quite together and blurred into one another, make a crowd: calm and natural, without one voice standing out. They are worked out once, off to the side, when sound is first switched on, and only played back
// after that, so a full arena costs a phone next to nothing.

const RATE = 24000;
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = list => list[(Math.random() * list.length) | 0];

// What mouths do: three resonances each, [frequency, width as Q, loudness].
const VOWELS = {
  oh: [
    [480, 5, 1],
    [860, 7, 0.55],
    [2450, 9, 0.07],
  ],
  ah: [
    [760, 5, 1],
    [1180, 7, 0.6],
    [2600, 9, 0.12],
  ],
  eh: [
    [560, 5, 1],
    [1750, 8, 0.42],
    [2500, 9, 0.16],
  ],
  oo: [
    [330, 5, 1],
    [720, 7, 0.4],
    [2300, 9, 0.03],
  ],
};
// Ways to react. tune: how each voice's pitch moves, as [time, times the pitch]. late: how far apart they start. swell: seconds to full voice.
const CALLS = {
  oh: { vowel: 'oh', to: 'oh', secs: 0.9, late: 0.09, swell: 0.05, tune: [[0, 1.12], [0.12, 1.28], [0.7, 0.86]], air: 0.25 }, // a smash lands on them
  ooh: { vowel: 'oo', to: 'oh', secs: 1.5, late: 0.3, swell: 0.3, tune: [[0, 0.9], [0.6, 1.16], [1.3, 1.0]], air: 0.2 }, // a rally that will not end
  gasp: { vowel: 'ah', to: 'ah', secs: 0.55, late: 0.07, swell: 0.12, tune: [[0, 1.2], [0.3, 1.45]], air: 1.6 }, // breath drawn in
  groan: { vowel: 'ah', to: 'oh', secs: 1.4, late: 0.22, swell: 0.12, tune: [[0, 1.1], [0.35, 1.0], [1.2, 0.68]], air: 0.2 }, // so close
  yeah: { vowel: 'eh', to: 'ah', secs: 1.3, late: 0.25, swell: 0.07, tune: [[0, 1.15], [0.2, 1.5], [1.1, 1.05]], air: 0.35 },
  roar: { vowel: 'ah', to: 'ah', secs: 2.8, late: 0.5, swell: 0.18, tune: [[0, 1.2], [0.5, 1.6], [2.6, 1.15]], air: 0.7 },
  hey: { vowel: 'eh', to: 'eh', secs: 0.34, late: 0.035, swell: 0.02, tune: [[0, 1.35], [0.08, 1.55], [0.3, 1.3]], air: 0.4 }, // all together, short
  whoa: { vowel: 'oh', to: 'ah', secs: 1.1, late: 0.24, swell: 0.14, tune: [[0, 0.95], [0.4, 1.18], [1.0, 0.92]], air: 0.45 }, // cannot believe it
  aww: { vowel: 'ah', to: 'oo', secs: 1.1, late: 0.28, swell: 0.14, tune: [[0, 1.25], [0.9, 0.8]], air: 0.15 },
  ahh: { vowel: 'oh', to: 'ah', secs: 2.7, late: 0.3, swell: 0.5, tune: [[0, 0.85], [1.2, 1.15], [2.5, 1.7]], air: 0.5, hold: 0.9 }, // up they go: it climbs until the hit
  murmur: { vowel: 'oh', to: 'eh', secs: 1.5, late: 0.5, swell: 0.3, tune: [[0, 1], [0.5, 1.12], [1.4, 0.9]], air: 0.5, pulse: 3.1 },
}; // prettier-ignore
// Never one voice alone: by itself a made voice is a buzzer, and only together do they sound like people.
const SIZES = { few: 11, many: 34 };
const CALM = 0.6; // how far voices leave their own pitch: 1 is all that `tune` says, 0 not at all

function hiss(c, secs) {
  const b = c.createBuffer(1, Math.ceil(c.sampleRate * secs), c.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}
// A throat, softly: hardly any of the high tones that make a voice buzz.
function throat(c, f) {
  const o = c.createOscillator(),
    n = 24,
    re = new Float32Array(n),
    im = new Float32Array(n);
  for (let i = 1; i < n; i++) {
    const turn = rnd(0, 6.28),
      v = i ** -1.35 / (1 + (i * f) / 1500) ** 2;
    re[i] = v * Math.cos(turn);
    im[i] = v * Math.sin(turn);
  }
  o.setPeriodicWave(c.createPeriodicWave(re, im));
  return o;
}
// Nobody holds a note: a slow, aimless drift, from -1 to 1, that goes round.
function drift(c, secs = 4) {
  const b = c.createBuffer(1, c.sampleRate * secs, c.sampleRate),
    d = b.getChannelData(0),
    step = c.sampleRate / 14,
    n = Math.round(d.length / step),
    at = Array.from({ length: n }, () => rnd(-1, 1));
  for (let i = 0; i < d.length; i++) {
    const x = i / step,
      k = x | 0,
      t = (1 - Math.cos((x - k) * Math.PI)) / 2;
    d[i] = at[k % n] * (1 - t) + at[(k + 1) % n] * t;
  }
  return b;
}
// Many more people than there are voices: each one is heard again and again, a moment later, from all over the stand. It begins at once, so a shout
// stays on time.
function crowded(c, secs, dry = 0.16) {
  const into = c.createGain(),
    own = c.createGain(),
    all = c.createConvolver(),
    low = c.createBiquadFilter(),
    high = c.createBiquadFilter(),
    b = hiss(c, secs),
    d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] *= Math.exp((-4.5 * i) / d.length);
  all.buffer = b;
  own.gain.value = dry;
  low.type = 'lowpass';
  low.frequency.value = 2300;
  low.Q.value = 0.4;
  high.type = 'highpass';
  high.frequency.value = 260;
  high.Q.value = 0.4;
  into.connect(all).connect(low);
  into.connect(own).connect(low);
  low.connect(high).connect(c.destination);
  return into;
}
// One reaction by `n` people, as a buffer.
async function voices(call, n) {
  const k = CALLS[call],
    secs = k.secs + k.late + 0.5,
    c = new OfflineAudioContext(1, Math.ceil(RATE * secs), RATE),
    out = crowded(c, Math.min(0.32, k.secs * 0.28)),
    wander = drift(c);
  // four kinds of throat, from big to small: without this a crowd sounds like one choir
  const throats = [0.88, 0.98, 1.1, 1.22].map(size => {
    const into = c.createGain();
    VOWELS[k.vowel].forEach(([f, q, g], i) => {
      const b = c.createBiquadFilter(),
        v = c.createGain(),
        [f1] = VOWELS[k.to][i];
      b.type = 'bandpass';
      b.Q.value = q * 0.4;
      b.frequency.setValueAtTime(f * size, 0);
      b.frequency.linearRampToValueAtTime(f1 * size, k.secs * 0.6);
      v.gain.value = g;
      into.connect(b).connect(v).connect(out);
    });
    return into;
  });
  const noise = hiss(c, 1);
  for (let i = 0; i < n; i++) {
    const t = (i / n) ** 1.5 * k.late * rnd(0.6, 1.2),
      deep = i % 5 < 3,
      size = deep ? (i % 2 ? 0 : 1) : 2 + (i % 2),
      f = deep ? rnd(98, 165) : rnd(185, 290),
      long = k.secs * rnd(0.6, 1),
      loud = rnd(0.35, 1),
      air = 0.25 + k.air * 0.3,
      o = throat(c, f),
      wob = c.createBufferSource(),
      deepen = c.createGain(),
      g = c.createGain();
    for (const [at, x] of k.tune) {
      const v = f * x ** CALM * rnd(0.94, 1.06);
      if (at) o.frequency.linearRampToValueAtTime(v, t + at * (long / k.secs));
      else o.frequency.setValueAtTime(v, t);
    }
    wob.buffer = wander;
    wob.loop = true;
    deepen.gain.value = f * rnd(0.03, 0.07);
    wob.connect(deepen).connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(loud, t + k.swell * rnd(0.7, 1.4));
    g.gain.setValueAtTime(loud, t + Math.max(long * (k.hold ?? 0.45), k.swell * 1.5));
    g.gain.exponentialRampToValueAtTime(0.001, t + long + 0.3);
    if (k.pulse) {
      // ha-ha-ha: the voice opens and shuts, everybody at a pace of their own
      const cut = c.createGain(),
        beat = c.createOscillator(),
        deep = c.createGain();
      cut.gain.value = 0.5;
      deep.gain.value = 0.5;
      beat.frequency.value = k.pulse * rnd(0.8, 1.25);
      beat.connect(deep).connect(cut.gain);
      beat.start(t);
      beat.stop(t + long + 0.35);
      o.connect(g).connect(cut).connect(throats[size]);
    } else o.connect(g).connect(throats[size]);
    o.start(t);
    wob.start(t, rnd(0, 3.9));
    for (const q of [o, wob]) q.stop(t + long + 0.35);
    // breath
    const a = c.createBufferSource(),
      ag = c.createGain();
    a.buffer = noise;
    a.loop = true;
    ag.gain.setValueAtTime(0.0001, t);
    ag.gain.linearRampToValueAtTime(loud * air, t + k.swell);
    if (k.hold) ag.gain.setValueAtTime(loud * air, t + long * k.hold);
    ag.gain.exponentialRampToValueAtTime(0.001, t + long);
    a.connect(ag).connect(throats[size]);
    a.start(t, rnd(0, 0.9));
    a.stop(t + long);
  }
  return even(await c.startRendering(), 0.42);
}
// Hands. Each pair has its own tone and its own idea of the beat.
async function claps(n, secs, fade) {
  const c = new OfflineAudioContext(1, Math.ceil(RATE * (secs + 0.2)), RATE),
    noise = hiss(c, 1);
  for (let i = 0; i < n; i++) {
    const f = rnd(650, 1500),
      b = c.createBiquadFilter(),
      g = c.createGain(),
      every = rnd(0.17, 0.29),
      loud = rnd(0.3, 1);
    b.type = 'bandpass';
    b.frequency.value = f;
    b.Q.value = 1.3;
    b.connect(g).connect(c.destination);
    g.gain.value = 0;
    for (let t = rnd(0, 0.35); t < secs; t += every * rnd(0.9, 1.1)) {
      const v = loud * (fade ? Math.max(0, 1 - t / secs) ** 0.8 : 1);
      g.gain.setValueAtTime(v, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
      const s = c.createBufferSource();
      s.buffer = noise;
      s.connect(b);
      s.start(t, rnd(0, 0.9), 0.05);
    }
  }
  return even(await c.startRendering(), 0.5);
}
// Many hands at one moment, for clapping along; or the hollow plastic of inflated sticks.
async function together(n, hollow) {
  const c = new OfflineAudioContext(1, Math.ceil(RATE * 0.3), RATE),
    noise = hiss(c, 0.5);
  for (let i = 0; i < n; i++) {
    const s = c.createBufferSource(),
      b = c.createBiquadFilter(),
      g = c.createGain(),
      t = Math.abs(rnd(-0.03, 0.03) + rnd(-0.02, 0.02));
    b.type = 'bandpass';
    b.frequency.value = hollow ? rnd(420, 900) : rnd(700, 1700);
    b.Q.value = hollow ? 4 : 1.3;
    s.buffer = noise;
    g.gain.setValueAtTime(rnd(0.3, 1), t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (hollow ? 0.07 : 0.04));
    s.connect(b).connect(g).connect(c.destination);
    s.start(t, rnd(0, 0.3), 0.1);
  }
  return even(await c.startRendering(), 0.5);
}
// People talking among themselves, going round for ever: syllables that run into each other, at every pitch, too many to make out a word.
async function chatter(n, secs = 8) {
  const more = 0.6, // what is still sounding at the end is laid over the beginning, so that nobody hears it go round
    c = new OfflineAudioContext(1, RATE * (secs + more), RATE),
    out = crowded(c, 0.4, 0.08),
    noise = hiss(c, 1);
  for (let i = 0; i < n; i++) {
    const deep = Math.random() < 0.6,
      f = deep ? rnd(95, 150) : rnd(170, 235),
      o = throat(c, f),
      breath = c.createBufferSource(),
      air = c.createGain(),
      g = c.createGain(),
      a = c.createBiquadFilter(),
      b = c.createBiquadFilter();
    a.type = b.type = 'bandpass';
    a.Q.value = 1.6;
    b.Q.value = 2.4;
    g.gain.value = 0;
    breath.buffer = noise;
    breath.loop = true;
    air.gain.value = rnd(0.2, 0.4);
    o.connect(g);
    breath.connect(air).connect(g);
    g.connect(a).connect(out);
    g.connect(b).connect(out);
    for (let t = rnd(0, 0.8); t < secs - 0.3;) {
      const d = rnd(0.12, 0.27),
        v = pick(Object.values(VOWELS)),
        loud = rnd(0.5, 1),
        rest = Math.random() < 0.16;
      // from one sound to the next in a glide, as mouths do
      o.frequency.setTargetAtTime(f * rnd(0.9, 1.13), t, 0.05);
      a.frequency.setTargetAtTime(v[0][0], t, 0.035);
      b.frequency.setTargetAtTime(v[1][0], t, 0.035);
      g.gain.setTargetAtTime(loud, t, 0.035);
      g.gain.setTargetAtTime(rest ? 0 : loud * 0.35, t + d * 0.65, 0.045);
      t += d + (rest ? rnd(0.3, 1.1) : 0);
    }
    g.gain.setTargetAtTime(0, secs - 0.05, 0.04);
    o.start(0);
    breath.start(0, rnd(0, 0.9));
  }
  const made = (await c.startRendering()).getChannelData(0),
    loop = c.createBuffer(1, RATE * secs, RATE),
    d = loop.getChannelData(0);
  made.forEach((v, i) => (d[i % d.length] += v));
  return even(loop, 0.25);
}
function even(buffer, top) {
  const d = buffer.getChannelData(0);
  let m = 1e-6;
  for (const v of d) m = Math.max(m, Math.abs(v));
  for (let i = 0; i < d.length; i++) d[i] *= top / m;
  return buffer;
}

let made = null,
  making = null;
// Made one after the other, so that switching sound on never holds up a frame.
export function gather() {
  return (making ??= (async () => {
    const out = { calls: {}, claps: {}, clap: {}, sticks: {}, chat: null };
    out.chat = await chatter(36);
    for (const size in SIZES) {
      out.claps[size] = [await claps(SIZES[size], 1.9, true)];
      out.clap[size] = [await together(SIZES[size], false)];
      out.sticks[size] = [await together(SIZES[size], true)];
      for (const call in CALLS) (out.calls[call] ??= {})[size] = [await voices(call, SIZES[size])];
    }
    made = out; // enough to play with; second takes follow, so nothing is heard twice running
    for (const size in SIZES) {
      for (const call of ['oh', 'hey', 'whoa', 'ooh', 'yeah', 'ahh', 'gasp', 'groan', 'oh', 'hey', 'roar', 'ahh'])
        out.calls[call][size].push(await voices(call, SIZES[size]));
      out.claps[size].push(await claps(SIZES[size], 1.2, true), await claps(SIZES[size], 2.6, true));
    }
    return out;
  })());
}
export const gathered = () => made;

// The hall they sit in: how many came, and how much it means. Set by the match on screen.
const hall = { crowd: 0.4, importance: 0, kind: 'club' };
export function setHall(stage) {
  hall.crowd = stage?.crowd ?? 0.4;
  hall.importance = stage?.importance ?? 0;
  hall.kind = stage?.kind ?? 'club';
}
export const hallNow = () => hall;

// A crowd never answers twice in the same way. For everything that can happen there are several ways to take it, each with a weight, and the last few that
// were used are out of the draw. (c: what is known of the moment. A weight of 0 means: not now.)
const PATTERNS = [
  [0, 0.36, 0.72, 0.9, 1.08],
  [0, 0.24, 0.48, 0.96, 1.2, 1.44],
  [0, 0.3, 0.6, 0.75, 0.9, 1.2],
  [0, 0.42, 0.8, 1.14, 1.44, 1.7, 1.93, 2.13], // faster and faster
];
const WAYS = {
  smash: {
    // nothing but a breath held: what comes next decides
    held: { w: c => 2 + c.importance, go: c => [c.hush(0.9), c.v > 0.4 && c.few('gasp', 0.3, 0.1)] },
    hey: { w: c => 1.5 + c.big * 2.5, go: c => c.call('hey', 0.4 + c.v * 0.6, 0.06) },
    oh: { w: () => 1.6, go: c => c.call('oh', 0.35 + c.v * 0.65, 0.05, 0.94 + c.v * 0.1) },
    whoa: { w: c => c.v * 2.4, go: c => c.call('whoa', 0.3 + c.v * 0.6, 0.12) },
    // one side of the hall starts it, the other answers
    sides: {
      w: c => (c.big > 0.35 ? 2 : 0),
      go: c => [c.side('hey', 0.5 + c.v * 0.4, 0.06, -1), c.side('oh', 0.4 + c.v * 0.4, 0.3, 1)],
    },
    near: { w: c => 1.8 - c.big, go: c => [c.few('oh', 0.45 + c.v * 0.3, 0.08), c.few('claps', 0.25, 0.3)] },
    feet: {
      w: c => (c.v > 0.5 && c.big > 0.4 ? 2 : 0),
      go: c => [['stomp', c.v * c.big, 0.07, 1], c.call('hey', 0.35 + c.v * 0.4, 0.09)],
    },
    sticks: {
      w: c => (c.big > 0.6 ? 1.6 : 0),
      go: c => [c.beat('sticks', [0, 0.11, 0.22], 0.7, 0.05), c.few('oh', 0.4, 0.06)],
    },
    murmur: { w: c => 1.4 - c.v, go: c => c.call('murmur', 0.45, 0.15) },
  },
  // a hard smash that came back
  kept: {
    whoa: { w: () => 2, go: c => c.call('whoa', 0.35 + c.v * 0.6, 0.05, 1.04) },
    rise: { w: () => 1.5, go: c => c.call('ooh', 0.35 + c.v * 0.5, 0, 1.12) },
    gasp: { w: () => 1.4, go: c => [c.call('gasp', 0.4 + c.v * 0.3), c.few('murmur', 0.4, 0.35)] },
    hands: { w: () => 1.2, go: c => c.call('claps', 0.35 + c.v * 0.2, 0.1) },
    sides: { w: c => c.big * 2, go: c => [c.side('whoa', 0.6, 0, 1), c.side('ooh', 0.5, 0.35, -1)] },
  },
  save: {
    gasp: { w: () => 2, go: c => [c.call('gasp', 0.5 + c.v * 0.4), c.call('oh', 0.45 + c.v * 0.4, 0.28, 1.08)] },
    whoa: {
      w: () => 2,
      go: c => [c.call('whoa', 0.5 + c.v * 0.4, 0.05), c.v > 0.5 && c.call('claps', c.v * 0.5, 0.55)],
    },
    hands: { w: () => 1.4, go: c => [c.few('gasp', 0.6), c.call('claps', 0.5 + c.v * 0.3, 0.35)] },
    yeah: { w: c => (c.mine ? 1.4 : 0.6), go: c => [c.call('oh', 0.5, 0), c.call('yeah', 0.3 + c.v * 0.4, 0.4)] },
  },
  rally: {
    ooh: { w: () => 2, go: c => c.call('ooh', 0.18 + c.v * 0.55, 0, 0.92 + c.v * 0.22) },
    murmur: { w: c => 1.6 - c.v, go: c => c.call('murmur', 0.4 + c.v * 0.4) },
    hands: { w: c => c.v, go: c => c.few('claps', 0.4, 0.05) },
    still: { w: c => 0.6 + c.importance * 0.6, go: c => c.hush(1.6) },
    whoa: { w: c => c.v * 2, go: c => c.call('whoa', 0.2 + c.v * 0.5, 0, 0.95 + c.v * 0.15) },
    clapping: { w: c => (c.v > 0.4 ? c.big * 2 : 0), go: c => c.beat('clap', [0, 0.42, 0.84, 1.26], 0.35 + c.v * 0.3) },
  },
  point: {
    // hands for an ordinary point
    ripple: { w: c => (c.v < 0.55 ? 3 : 0), go: c => c.call('claps', 0.3 + c.v * 0.6, 0.12) },
    nod: { w: c => (c.v < 0.45 ? 2 : 0), go: c => [c.few('claps', 0.4, 0.2), c.few('murmur', 0.4, 0.1)] },
    called: {
      w: c => (c.v < 0.6 && c.mine ? 1.6 : 0),
      go: c => [c.few('yeah', 0.45, 0.15), c.call('claps', 0.4, 0.3)],
    },
    cheer: {
      w: c => (c.v > 0.3 ? 2.5 : 0),
      go: c => [
        c.call(c.mine ? 'yeah' : 'ooh', c.v * (c.mine ? 0.85 : 0.5), 0.06),
        c.call('claps', 0.3 + c.v * 0.5, 0.2),
      ],
    },
    whistled: {
      w: c => (c.v > 0.35 ? 1.8 : 0),
      go: c => [
        c.call('hey', c.v * 0.5, 0.06),
        c.call('claps', 0.3 + c.v * 0.5, 0.1),
        c.mine && ['whistle', 0.35 * c.v, 0.5, 1],
      ],
    },
    roar: {
      w: c => (c.v > 0.6 ? 3 : 0),
      go: c => [
        c.call('roar', (c.v - 0.3) * (c.mine ? 1.1 : 0.7), 0.06),
        c.call('claps', 0.8, 0.5),
        ['whistle', 0.3, 0.9, 1],
      ],
    },
    // half a second of nothing while they take it in, and then all of it
    late: {
      w: c => (c.v > 0.65 ? 2 : 0),
      go: c => [c.call('gasp', 0.6), c.call('roar', c.v * (c.mine ? 0.8 : 0.5), 0.45), c.call('claps', 0.7, 0.7)],
    },
    along: {
      w: c => (c.v > 0.4 ? 1 + c.big : 0),
      go: c => [
        c.call('yeah', c.v * (c.mine ? 0.7 : 0.35), 0.05),
        c.beat('clap', c.any(PATTERNS), 0.6 + c.v * 0.3, 0.7),
      ],
    },
    drums: {
      w: c => (c.v > 0.5 && c.big > 0.55 ? 2.5 : 0),
      go: c => [c.call('hey', 0.7, 0.05), ['drums', c.big * 0.8, 0.6, 1], c.beat('sticks', c.any(PATTERNS), 0.7, 0.6)],
    },
  },
  error: {
    groan: {
      w: () => 2,
      go: c => [c.call('groan', 0.25 + c.v * 0.5, 0.05, c.mine ? 1.04 : 0.96), c.few('claps', 0.25, 0.6)],
    },
    aww: { w: () => 2, go: c => [c.call('aww', 0.3 + c.v * 0.45, 0.08), c.few('claps', 0.3, 0.7)] },
    polite: { w: c => 1.6 - c.v, go: c => c.few('claps', 0.4, 0.3) },
    murmur: { w: () => 1.4, go: c => c.call('murmur', 0.5, 0.1) },
    oh: { w: c => c.v * 2, go: c => [c.call('oh', 0.3 + c.v * 0.3, 0.03, 0.9), c.few('murmur', 0.4, 0.5)] },
    cheer: {
      w: c => (c.mine && c.importance ? 1.5 : 0),
      go: c => [c.call('yeah', 0.4, 0.1), c.few('claps', 0.5, 0.2)],
    },
  },
  // nothing is happening: somebody will fill the silence
  wait: {
    nobody: { w: c => 3 - c.big * 2, go: () => [] },
    talk: { w: () => 2, go: c => c.call('murmur', 0.45) },
    hands: { w: () => 1, go: c => c.few('claps', 0.3) },
    whistle: { w: () => 0.8, go: c => [['whistle', 0.25, 0, c.r(0.9, 1.15)]] },
    clapping: { w: c => 0.4 + c.big, go: c => c.beat('clap', c.any(PATTERNS), 0.5) },
    chant: {
      w: c => (c.big > 0.45 ? 1.6 : 0),
      go: c => [0, 0.9, 1.8].flatMap(t => [c.call('hey', 0.4, t + 0.5), c.beat('sticks', [0, 0.25], 0.5, t)]),
    },
    drums: { w: c => (c.big > 0.6 ? 1.4 : 0), go: c => [['drums', c.big * 0.5, 0, 1]] },
  },
};
export const WAYS_OF = Object.fromEntries(Object.entries(WAYS).map(([k, w]) => [k, Object.keys(w)]));
const used = {}; // the last ways of each kind

// Which sounds make up a reaction. `v` is how strongly they feel it, 0 to 1; `mine`: it went the player's way.
// Pure but for `past`, so it can be tested. Returns [what, how loud, delay, speed, side] for each part; side is -1, 1 or nothing for both.
export function reaction(kind, v, { crowd, importance }, mine = true, dice = Math.random, past = used) {
  const big = Math.min(1, crowd * 0.85 + importance * 0.12),
    near = 1 - big * 0.55, // the people by the court, heard one by one
    stands = big ** 1.3 * 1.25,
    r = (a, b) => a + dice() * (b - a),
    few = (name, loud, delay = 0, speed = 1) => [
      [`${name}.few`, loud * near * 0.8, delay + r(0, 0.07), speed * r(0.92, 1.09)],
    ],
    many = (name, loud, delay, speed, side) =>
      stands > 0.12 ? [[`${name}.many`, loud * stands, delay, speed * r(0.94, 1.06), side]] : [],
    c = {
      v,
      big,
      importance,
      mine,
      dice,
      r,
      few,
      any: list => list[Math.min(list.length - 1, (dice() * list.length) | 0)],
      call: (name, loud, delay = 0, speed = 1) => [...few(name, loud, delay, speed), ...many(name, loud, delay, speed)],
      side: (name, loud, delay, side) => [...few(name, loud * 0.7, delay), ...many(name, loud * 1.3, delay, 1, side)],
      hush: secs => [['hush', secs, 0, 1]],
      // a rhythm: the nearest start it, and in a big hall everybody joins
      beat: (what, times, loud, delay = 0) =>
        times.flatMap(t => [
          ...few(what, loud, delay + t).map(p => [p[0], p[1], delay + t, 1]),
          ...many(what, loud, delay + t, 1),
        ]),
    };
  if (kind === 'won')
    return [
      ...c.call('roar', 1, 0.05),
      ...c.call('yeah', 0.8, 0.25, 1.05),
      ...c.call('claps', 0.9, 0.15),
      ...c.call('hey', 0.6, 0.9),
      ...c.call('claps', 0.8, 1.6, 0.96),
      ...c.call('roar', 0.7, 1.7, 0.94),
      ...c.beat('clap', c.any(PATTERNS), 0.7, 3),
      ['whistle', 0.4, 0.6, 1],
      ['whistle', 0.3, 1.5, 1.12],
      ...(big > 0.4 ? [['drums', big, 0.9, 1]] : []),
    ];
  if (kind === 'lost')
    return [...c.call('groan', 0.7, 0.05), ...c.call('aww', 0.4, 0.5, 0.9), ...c.call('claps', 0.6, 1.1)]; // for the winner
  const ways = WAYS[kind],
    before = (past[kind] ??= []);
  let open = Object.keys(ways).filter(k => !before.includes(k) && ways[k].w(c) > 0);
  // little to choose from in a small hall: then at least not the very last one
  if (!open.length) open = Object.keys(ways).filter(k => k !== before.at(-1) && ways[k].w(c) > 0);
  if (!open.length) open = [before.at(-1)];
  let at = dice() * open.reduce((a, k) => a + ways[k].w(c), 0);
  const way = open.find(k => (at -= ways[k].w(c)) < 0) ?? open.at(-1);
  before.push(way);
  // at least two others come first
  if (before.length > Math.min(3, Object.keys(ways).length - 2)) before.shift();
  // some ways come as one part, some as a list of lists: all flat in the end
  const flat = x => (!x ? [] : typeof x[0] === 'string' ? [x] : x.flatMap(flat));
  return flat(ways[way].go(c));
}
