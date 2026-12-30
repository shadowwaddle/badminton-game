// The music: a few quiet pieces for koto, bamboo flute, low strings and drums, written down as notes and played a moment ahead.
// Most of it is silence. Two pieces never play over each other: the old one fades while the new one begins.
import { koto, flute, bowed, taiko, clap, block, bowl } from './instruments.js';

const hz = n => 440 * 2 ** ((n - 69) / 12);
const RATE = 32000;
// what each one sounds like at a certain height
const PLAYERS = {
  koto: n => koto(RATE, hz(n), { bright: 0.45, secs: 3.4 }),
  mute: n => koto(RATE, hz(n), { bright: 0.35, damp: true }),
  flute: n => flute(RATE, hz(n), { secs: 2.6 }),
  long: n => flute(RATE, hz(n), { secs: 4.6, from: -1 }),
  bowed: n => bowed(RATE, hz(n), { secs: 7.5 }),
  bowl: n => bowl(RATE, hz(n), { secs: 5 }),
  taiko: n => taiko(RATE, { f: hz(n), hard: 0.6, secs: 1.6 }),
  soft: n => taiko(RATE, { f: hz(n), hard: 0.12, secs: 1.4 }),
  clap: () => clap(RATE),
  block: n => block(RATE, { f: hz(n) }),
};
// [beat, who, note, how loud]. The scale is D, E flat, G, A, B flat: old, a little sad, and it never has to end.
const D = 50;
const bass = (at, n, v = 0.16) => [at, 'bowed', n, v];
export const PIECES = {
  // the front page: a hall at night, before anybody comes
  menu: {
    beat: 0.92,
    bars: [
      [
        bass(0, 38),
        [0, 'koto', D, 0.3],
        [1, 'koto', D + 7, 0.2],
        [2, 'koto', D + 12, 0.24],
        [3.5, 'koto', D + 13, 0.14],
      ],
      [
        [0, 'koto', D + 8, 0.2],
        [1.5, 'koto', D + 7, 0.18],
        [3, 'koto', D + 5, 0.14],
      ],
      [bass(0, 34, 0.13), [0, 'koto', D - 4, 0.26], [1, 'koto', D + 8, 0.18], [2.5, 'koto', D + 12, 0.2]],
      [
        [0, 'koto', D - 5, 0.24],
        [1.5, 'koto', D + 7, 0.18],
        [3, 'soft', 43, 0.22],
        [3.5, 'soft', 43, 0.14],
      ],
      [
        bass(0, 38),
        [0, 'soft', 41, 0.34],
        [0, 'flute', D + 19, 0.12],
        [0.5, 'koto', D, 0.2],
        [3, 'flute', D + 20, 0.1],
      ],
      [
        [1.5, 'long', D + 19, 0.13],
        [0, 'koto', D + 5, 0.16],
        [3, 'koto', D + 7, 0.12],
      ],
      [bass(0, 39, 0.12), [0, 'koto', D + 1, 0.2], [1, 'flute', D + 17, 0.11], [3.5, 'flute', D + 13, 0.1]],
      [
        bass(0, 38),
        [0.5, 'long', D + 12, 0.13],
        [0, 'koto', D, 0.22],
        [2, 'koto', D + 7, 0.14],
        [3, 'bowl', D + 24, 0.05],
      ],
      [
        [0, 'soft', 41, 0.3],
        [0, 'koto', D + 12, 0.24],
        [0.5, 'koto', D + 13, 0.16],
        [1, 'koto', D + 17, 0.22],
        [2.5, 'koto', D + 19, 0.2],
      ],
      [
        bass(0, 43, 0.12),
        [0, 'koto', D + 17, 0.2],
        [1, 'koto', D + 13, 0.16],
        [2, 'koto', D + 12, 0.18],
        [3.5, 'soft', 43, 0.16],
      ],
      [
        [0, 'soft', 41, 0.3],
        [0, 'koto', D + 8, 0.22],
        [0.5, 'koto', D + 12, 0.15],
        [1.5, 'koto', D + 7, 0.18],
        [3, 'koto', D + 5, 0.15],
      ],
      [bass(0, 38), [0, 'koto', D, 0.26], [2, 'bowl', D + 19, 0.05]],
    ],
  },
  // the hall in the afternoon: one string, now and then
  day: {
    beat: 1.15,
    bars: [
      [
        [0, 'koto', D + 12, 0.17],
        [2.5, 'koto', D + 7, 0.12],
      ],
      [bass(1, 38, 0.07)],
      [
        [0.5, 'koto', D + 13, 0.14],
        [1, 'koto', D + 12, 0.13],
        [3, 'koto', D + 5, 0.12],
      ],
      [],
      [
        [0, 'koto', D + 8, 0.15],
        [2, 'koto', D + 7, 0.12],
      ],
      [bass(0, 43, 0.06), [2.5, 'koto', D + 17, 0.1]],
    ],
  },
  // a few lamps left
  night: {
    beat: 1.3,
    bars: [
      [bass(0, 38, 0.12), [1, 'flute', D + 12, 0.08]],
      [[2, 'koto', D + 7, 0.12]],
      [bass(0, 34, 0.1), [0.5, 'long', D + 8, 0.08]],
      [
        [1, 'koto', D + 1, 0.12],
        [2, 'koto', D, 0.13],
      ],
      [bass(0, 39, 0.09), [3, 'soft', 40, 0.12]],
      [bass(0, 38, 0.11), [1.5, 'bowl', D + 19, 0.03]],
    ],
  },
  // among friends, and with Dad: the same strings in a kinder scale
  warm: {
    beat: 0.78,
    bars: [
      [bass(0, 43, 0.07), [0, 'koto', 55, 0.17], [1, 'koto', 62, 0.13], [2, 'koto', 67, 0.15], [3, 'koto', 69, 0.11]],
      [
        [0, 'koto', 71, 0.15],
        [1.5, 'koto', 69, 0.12],
        [2.5, 'koto', 67, 0.13],
      ],
      [bass(0, 40, 0.06), [0, 'koto', 52, 0.16], [1, 'koto', 59, 0.12], [2, 'koto', 64, 0.14]],
      [
        [0, 'koto', 62, 0.14],
        [2, 'koto', 57, 0.12],
      ],
    ],
  },
  // somebody is not saying something
  tense: {
    beat: 0.86,
    bars: [
      [bass(0, 38, 0.13), [0, 'soft', 38, 0.3], [0.5, 'soft', 38, 0.18]],
      [
        [0, 'soft', 38, 0.26],
        [2, 'koto', D + 1, 0.11],
      ],
      [bass(0, 39, 0.12), [0, 'soft', 38, 0.3], [0.5, 'soft', 38, 0.18], [3, 'mute', D + 13, 0.12]],
      [
        [0, 'soft', 38, 0.26],
        [2.5, 'mute', D + 12, 0.12],
        [3, 'mute', D + 13, 0.1],
      ],
    ],
  },
  // somebody is not coming back: one low string, and long silences
  grief: {
    beat: 1.6,
    bars: [
      [bass(0, 38, 0.12), [2, 'koto', D + 12, 0.1]],
      [[1, 'koto', D + 8, 0.09]],
      [bass(0, 34, 0.11), [2, 'long', D + 7, 0.07]],
      [],
      [bass(0, 31, 0.11), [1, 'koto', D + 5, 0.1], [3, 'koto', D + 1, 0.09]],
      [bass(0, 38, 0.1), [2.5, 'bowl', D + 12, 0.03]],
      [],
    ],
  },
  // under the stands, before a big match: drums far away, and a string that will not settle
  arena: {
    beat: 0.72,
    bars: [
      [bass(0, 38, 0.13), [0, 'soft', 36, 0.42], [1.5, 'soft', 36, 0.2], [2, 'soft', 41, 0.3]],
      [
        [0, 'soft', 36, 0.36],
        [2, 'mute', D + 12, 0.11],
        [2.5, 'mute', D + 13, 0.12],
        [3, 'mute', D + 12, 0.1],
      ],
      [
        bass(0, 39, 0.13),
        [0, 'soft', 36, 0.42],
        [1.5, 'soft', 36, 0.2],
        [2, 'soft', 41, 0.3],
        [3, 'koto', D + 7, 0.12],
      ],
      [
        [0, 'soft', 36, 0.36],
        [1, 'mute', D + 8, 0.11],
        [1.5, 'mute', D + 7, 0.1],
        [3.5, 'block', 74, 0.05],
      ],
    ],
  },
  // the first light: the kinder scale, very slowly, and it goes up
  dawn: {
    beat: 1.25,
    bars: [
      [bass(0, 43, 0.08), [0, 'koto', 55, 0.13], [2, 'koto', 62, 0.12]],
      [
        [0, 'koto', 67, 0.13],
        [2.5, 'koto', 69, 0.1],
      ],
      [bass(0, 40, 0.08), [1, 'long', 71, 0.07]],
      [
        [1, 'koto', 64, 0.11],
        [2, 'koto', 67, 0.12],
        [3, 'koto', 71, 0.11],
      ],
      [bass(0, 36, 0.08), [0, 'koto', 74, 0.12]],
      [
        [1.5, 'koto', 71, 0.1],
        [3, 'bowl', 67, 0.03],
      ],
    ],
  },
  // on the way home: long notes, and the road
  road: {
    beat: 1.4,
    bars: [
      [bass(0, 38, 0.11), [2, 'koto', D + 12, 0.09]],
      [bass(0, 34, 0.1)],
      [bass(0, 31, 0.1), [1, 'koto', D + 8, 0.09], [3, 'koto', D + 7, 0.08]],
      [bass(0, 33, 0.09)],
    ],
  },
};
// Played once, over everything: [seconds, who, note, how loud].
const run = (n, first, last, v0, v1) => {
  // clappers that hurry: far apart at first, then faster and faster
  const out = [];
  for (let i = 0, t = 0; i < n; i++)
    (out.push([t, 'clap', 0, v0 + ((v1 - v0) * i) / n]), (t += first * (last / first) ** (i / n)));
  return out;
};
export const STINGS = {
  // a match is about to begin
  curtain: [...run(9, 0.42, 0.07, 0.1, 0.26), [1.95, 'taiko', 43, 0.8], [2.0, 'clap', 0, 0.3]],
  won: [
    [0, 'taiko', 43, 0.7],
    [0.32, 'taiko', 48, 0.45],
    [0.48, 'taiko', 43, 0.75],
    [0.5, 'bowl', 74, 0.13],
    [0.5, 'koto', 62, 0.22],
    [0.62, 'koto', 67, 0.2],
    [0.74, 'koto', 74, 0.22],
  ],
  lost: [
    [0, 'soft', 41, 0.6],
    [0.1, 'bowed', 38, 0.2],
    [0.9, 'koto', 51, 0.17],
    [1.7, 'koto', 50, 0.16],
  ],
  // you have just seen something that you were not meant to see
  clue: [
    [0, 'bowl', 81, 0.06],
    [0.05, 'koto', 63, 0.17],
    [0.4, 'koto', 62, 0.14],
    [0.05, 'bowed', 39, 0.08],
  ],
  day: [
    [0, 'taiko', 41, 0.4],
    [0.05, 'bowl', 62, 0.09],
  ],
  dry: [
    [0, 'block', 66, 0.24],
    [0.19, 'block', 61, 0.2],
  ],
  pick: [
    [0, 'mute', 62, 0.2],
    [0, 'block', 64, 0.08],
  ],
};
for (const list of Object.values(STINGS)) list.sort((a, b) => a[0] - b[0]);

// ---- playing it
let kept = null, // { ctx, out, hall, takes }
  now = null; // the piece: { name, gain, bar, due }
export const playing = () => now?.name ?? null;
// out: where the music goes in, hall: the same with an echo. Called again for a new context.
export function seat(ctx, out) {
  const n = Math.ceil(ctx.sampleRate * 2.8),
    ir = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let k = 0; k < 2; k++) {
    const d = ir.getChannelData(k);
    let low = 0;
    for (let i = 0; i < n; i++) {
      const u = i / n;
      low += (Math.random() * 2 - 1 - low) * (0.5 - 0.42 * u); // a big wooden room: the top goes first
      d[i] = low * Math.exp(-5.2 * u) * Math.min(1, i / (ctx.sampleRate * 0.018));
    }
  }
  const echo = ctx.createConvolver(),
    wet = ctx.createGain();
  echo.buffer = ir;
  wet.gain.value = 0.75;
  echo.connect(wet).connect(out);
  kept = { ctx, out, hall: echo, takes: {} };
  now = null;
  kept.solo = gate(1);
}
function take(who, note) {
  const key = `${who}.${note}`;
  if (kept.takes[key]) return kept.takes[key];
  const d = PLAYERS[who](note),
    b = kept.ctx.createBuffer(1, d.length, RATE);
  b.copyToChannel(d, 0);
  return (kept.takes[key] = b);
}
function note(to, at, who, n, loud) {
  const { ctx, hall } = kept,
    s = ctx.createBufferSource(),
    g = ctx.createGain(),
    p = ctx.createStereoPanner(),
    w = ctx.createGain();
  s.buffer = take(who, n);
  s.playbackRate.value = 1 + (Math.random() - 0.5) * 0.003;
  g.gain.value = loud * (0.9 + Math.random() * 0.2);
  p.pan.value = { koto: -0.22, mute: -0.22, flute: 0.28, long: 0.28, clap: 0.1, bowl: 0.12 }[who] ?? 0;
  w.gain.value = { flute: 0.85, long: 0.95, bowl: 0.8, bowed: 0.4, block: 0.25 }[who] ?? 0.55;
  s.connect(g).connect(p).connect(to);
  p.connect(w).connect(to.hall ?? hall);
  s.start(Math.max(ctx.currentTime, at + (Math.random() - 0.5) * 0.012));
}
// Everything a piece plays goes through one gate, so that it can fade with its echo.
function gate(loud) {
  const { ctx, out, hall } = kept,
    dry = ctx.createGain(),
    wet = ctx.createGain();
  dry.gain.value = wet.gain.value = loud;
  dry.connect(out);
  wet.connect(hall);
  dry.hall = wet;
  dry.to = (v, secs) => [dry, wet].forEach(g => g.gain.setTargetAtTime(v, ctx.currentTime, secs / 3));
  return dry;
}
// Change to another piece, or to none.
export function score(name, loud = 1) {
  if (!kept || (now?.name ?? null) === (name ?? null)) return;
  if (now) {
    const was = now.gate;
    was.to(0, 1.8);
    setTimeout(() => (was.disconnect(), was.hall.disconnect()), 6000);
  }
  now = null;
  if (!PIECES[name]) return;
  now = { name, loud, gate: gate(0), bar: 0, due: kept.ctx.currentTime + 0.25 };
  now.gate.to(loud, 1.5);
  ahead();
}
// It steps back for something that matters more.
export function hushed(secs, k = 0.12) {
  if (!now) return;
  const mine = now;
  mine.gate.to(mine.loud * k, 0.8);
  clearTimeout(hushed.back);
  hushed.back = setTimeout(() => mine === now && mine.gate.to(mine.loud, 2.5), secs * 1000);
}
export function sting(name, loud = 1) {
  if (!kept || kept.ctx.state === 'suspended') return;
  const { currentTime } = kept.ctx,
    to = gate(loud);
  for (const [at, who, n, v] of STINGS[name]) note(to, currentTime + 0.02 + at, who, n, v);
}
// A single note from a scene. at: how many seconds from now.
export const pluck = (n, at = 0, loud = 0.2, who = 'koto') =>
  kept && note(kept.solo, kept.ctx.currentTime + 0.02 + at, who, n, loud);
// Called again and again: hands over the notes of the next moment. New ones are worked out one at a time, so that nothing ever stutters.
export function ahead(secs = 1.2) {
  if (!now || !kept) return;
  const { beat, bars } = PIECES[now.name],
    { ctx } = kept;
  if (now.due < ctx.currentTime - 1) now.due = ctx.currentTime + 0.1; // the page was asleep
  while (now.due < ctx.currentTime + secs) {
    for (const [at, who, n, v] of bars[now.bar % bars.length]) note(now.gate, now.due + at * beat, who, n, v);
    now.due += 4 * beat;
    now.bar++;
  }
}
// The next sound that will be needed, worked out before it is. False once all of a piece is there.
export function prepare(name) {
  if (!kept) return false;
  for (const [, who, n] of PIECES[name]?.bars.flat() ?? STINGS[name] ?? [])
    if (!kept.takes[`${who}.${n}`]) return (take(who, n), true);
  return false;
}
