// The people in the hall, as sound: hands, and in a big hall the breath and shout of many. Nothing here has a tone of its own: every part is made of
// noise, shaped as hands and mouths shape it, because voices made from tones buzz. Who is there decides what is heard, see `company`. It is all worked
// out once, off to the side, when sound is first switched on, and only played back after that.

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
// What a big crowd calls. tune: how the sound of the mouths rises and falls, as [time, times]. late: how far apart they start. swell: seconds to the
// loudest.
const CALLS = {
  oh: { vowel: 'oh', to: 'oh', secs: 0.8, late: 0.09, swell: 0.06, tune: [[0, 1.1], [0.12, 1.25], [0.7, 0.85]] }, // a smash lands on them
  gasp: { vowel: 'ah', to: 'ah', secs: 0.5, late: 0.07, swell: 0.14, tune: [[0, 1.2], [0.3, 1.45]] }, // breath drawn in
  yeah: { vowel: 'eh', to: 'ah', secs: 1.4, late: 0.25, swell: 0.1, tune: [[0, 1.05], [0.25, 1.3], [1.2, 1]] },
  roar: { vowel: 'ah', to: 'ah', secs: 2.9, late: 0.5, swell: 0.22, tune: [[0, 1.05], [0.5, 1.3], [2.6, 1]] },
  whoa: { vowel: 'oh', to: 'ah', secs: 1.1, late: 0.24, swell: 0.16, tune: [[0, 0.95], [0.4, 1.18], [1.0, 0.9]] }, // cannot believe it
  ahh: { vowel: 'oh', to: 'ah', secs: 2.7, late: 0.3, swell: 0.5, tune: [[0, 0.85], [1.2, 1.1], [2.5, 1.5]], hold: 0.9 }, // up they go: it climbs until the hit
}; // prettier-ignore
const HANDS = { handful: 4, few: 11, many: 34 }; // pairs of them
const VOICES = 40;

function hiss(c, secs) {
  const b = c.createBuffer(1, Math.ceil(c.sampleRate * secs), c.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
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
// One call by `n` people, as a buffer.
async function voices(call, n) {
  const k = CALLS[call],
    secs = k.secs + k.late + 0.5,
    c = new OfflineAudioContext(1, Math.ceil(RATE * secs), RATE),
    out = crowded(c, Math.min(0.32, k.secs * 0.28)),
    noise = hiss(c, 2);
  for (let i = 0; i < n; i++) {
    const t = (i / n) ** 1.5 * k.late * rnd(0.6, 1.2),
      long = k.secs * rnd(0.6, 1),
      loud = rnd(0.35, 1),
      size = rnd(0.84, 1.24), // big people and small ones
      s = c.createBufferSource(),
      g = c.createGain();
    s.buffer = noise;
    s.loop = true;
    VOWELS[k.vowel].forEach(([f, q, v], m) => {
      const b = c.createBiquadFilter(),
        l = c.createGain(),
        [f1] = VOWELS[k.to][m];
      b.type = 'bandpass';
      b.Q.value = q * 0.5;
      for (const [at, x] of k.tune) {
        const on = Math.min(1, at / (k.secs * 0.6)),
          to = (f + (f1 - f) * on) * size * x;
        if (at) b.frequency.linearRampToValueAtTime(to, t + at * (long / k.secs));
        else b.frequency.setValueAtTime(to, 0);
      }
      l.gain.value = v;
      s.connect(b).connect(l).connect(g);
    });
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(loud, t + k.swell * rnd(0.7, 1.4));
    g.gain.setValueAtTime(loud, t + Math.max(long * (k.hold ?? 0.45), k.swell * 1.5));
    g.gain.exponentialRampToValueAtTime(0.001, t + long + 0.3);
    g.connect(out);
    s.start(t, rnd(0, 1.9));
    s.stop(t + long + 0.35);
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
    const breath = c.createBufferSource(),
      g = c.createGain(),
      a = c.createBiquadFilter(),
      b = c.createBiquadFilter();
    a.type = b.type = 'bandpass';
    a.Q.value = 1.6;
    b.Q.value = 2.4;
    g.gain.value = 0;
    breath.buffer = noise;
    breath.loop = true;
    breath.connect(g);
    g.connect(a).connect(out);
    g.connect(b).connect(out);
    for (let t = rnd(0, 0.8); t < secs - 0.3;) {
      const d = rnd(0.12, 0.27),
        v = pick(Object.values(VOWELS)),
        loud = rnd(0.5, 1),
        rest = Math.random() < 0.16;
      // from one sound to the next in a glide, as mouths do
      a.frequency.setTargetAtTime(v[0][0], t, 0.035);
      b.frequency.setTargetAtTime(v[1][0], t, 0.035);
      g.gain.setTargetAtTime(loud, t, 0.035);
      g.gain.setTargetAtTime(rest ? 0 : loud * 0.35, t + d * 0.65, 0.045);
      t += d + (rest ? rnd(0.3, 1.1) : 0);
    }
    g.gain.setTargetAtTime(0, secs - 0.05, 0.04);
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
    // hands first: they are all that a small hall needs
    for (const size in HANDS) {
      out.claps[size] = [await claps(HANDS[size], 1.9, true), await claps(HANDS[size], 1.2, true)];
      out.clap[size] = [await together(HANDS[size], false)];
      out.sticks[size] = [await together(HANDS[size], true)];
    }
    for (const call in CALLS) out.calls[call] = { many: [await voices(call, VOICES)] };
    out.chat = await chatter(36);
    made = out; // enough to play with; second takes follow, so nothing is heard twice running
    for (const size in HANDS) out.claps[size].push(await claps(HANDS[size], 2.6, true));
    for (const call in CALLS) out.calls[call].many.push(await voices(call, VOICES));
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

// Who is there. Nobody: not a sound. A local match: hands, and nothing else. Only a big hall calls out, holds its breath and drums.
export const company = ({ crowd }) => (crowd <= 0.02 ? 'nobody' : crowd < 0.6 ? 'local' : 'big');
export const ARENA = { crowd: 0.9, importance: 1, kind: 'national' }; // to try the sounds in Settings

// A crowd never answers twice in the same way. For everything that can happen there are several ways to take it, each with a weight, and the last few that
// were used are out of the draw. (c: what is known of the moment. A weight of 0 means: not now.)
const PATTERNS = [
  [0, 0.36, 0.72, 0.9, 1.08],
  [0, 0.24, 0.48, 0.96, 1.2, 1.44],
  [0, 0.3, 0.6, 0.75, 0.9, 1.2],
  [0, 0.42, 0.8, 1.14, 1.44, 1.7, 1.93, 2.13], // faster and faster
];
const silent = { w: () => 1, go: () => [] };
const WAYS = {
  // Parents, friends, whoever plays next: they clap when a rally is over.
  local: {
    save: { silent, one: { w: () => 1, go: c => c.hands(0.35, 0.3) }, still: silent },
    point: {
      short: { w: c => 2 - c.v, go: c => c.hands(0.4 + c.v * 0.3, 0.25, 1.05) },
      ripple: { w: () => 2, go: c => c.hands(0.5 + c.v * 0.4, 0.15) },
      slow: { w: () => 1, go: c => c.hands(0.45 + c.v * 0.3, 0.45, 0.94) },
      twice: { w: c => c.v * 2, go: c => [c.hands(0.6 + c.v * 0.3, 0.12), c.hands(0.35, 0.8)] },
    },
    error: { silent, polite: { w: () => 1, go: c => c.hands(0.25, 0.4) }, still: silent },
  },
  big: {
    smash: {
      // nothing but a breath held: what comes next decides
      held: { w: c => 2 + c.importance, go: c => [c.hush(0.9), c.v > 0.4 && c.call('gasp', 0.3, 0.1)] },
      oh: { w: () => 2, go: c => c.call('oh', 0.35 + c.v * 0.65, 0.05, 0.94 + c.v * 0.1) },
      whoa: { w: c => 0.4 + c.v * 2, go: c => c.call('whoa', 0.3 + c.v * 0.6, 0.12) },
      // one side of the hall starts it, the other answers
      sides: { w: () => 1.5, go: c => [c.side('oh', 0.5 + c.v * 0.4, 0.06, -1), c.side('oh', 0.4 + c.v * 0.4, 0.3, 1)] },
      feet: { w: c => (c.v > 0.5 ? 1.5 : 0), go: c => [['stomp', c.v * 0.8, 0.07, 1], c.call('oh', 0.35 + c.v * 0.4, 0.09)] },
    },
    // a hard smash that came back
    kept: {
      whoa: { w: () => 2, go: c => c.call('whoa', 0.35 + c.v * 0.6, 0.05, 1.04) },
      gasp: { w: () => 1.4, go: c => c.call('gasp', 0.4 + c.v * 0.3) },
      hands: { w: () => 1.2, go: c => c.hands(0.35 + c.v * 0.2, 0.1) },
      sides: { w: () => 1.6, go: c => [c.side('whoa', 0.6, 0, 1), c.side('oh', 0.5, 0.35, -1)] },
    },
    save: {
      gasp: { w: () => 2, go: c => [c.call('gasp', 0.5 + c.v * 0.4), c.call('oh', 0.45 + c.v * 0.4, 0.28, 1.08)] },
      whoa: { w: () => 2, go: c => [c.call('whoa', 0.5 + c.v * 0.4, 0.05), c.v > 0.5 && c.hands(c.v * 0.5, 0.55)] },
      hands: { w: () => 1.4, go: c => c.hands(0.5 + c.v * 0.3, 0.2) },
      yeah: { w: c => (c.mine ? 1.4 : 0.6), go: c => c.call('yeah', 0.3 + c.v * 0.4, 0.2) },
    },
    rally: {
      still: { w: c => 1 + c.importance * 0.6, go: c => c.hush(1.6) },
      oh: { w: () => 1.5, go: c => c.call('oh', 0.2 + c.v * 0.4, 0, 0.95) },
      whoa: { w: c => 0.3 + c.v * 2, go: c => c.call('whoa', 0.2 + c.v * 0.5, 0, 0.95 + c.v * 0.15) },
      hands: { w: c => 0.3 + c.v, go: c => c.hands(0.3, 0.05) },
    },
    point: {
      ripple: { w: c => (c.v < 0.55 ? 3 : 0.3), go: c => c.hands(0.45 + c.v * 0.5, 0.12) },
      cheer: { w: () => 2.5, go: c => [c.call('yeah', (0.2 + c.v * 0.6) * (c.mine ? 1 : 0.6), 0.06), c.hands(0.4 + c.v * 0.5, 0.2)] },
      roar: { w: c => (c.v > 0.6 ? 3 : 0), go: c => [c.call('roar', c.v * (c.mine ? 0.9 : 0.6), 0.06), c.hands(0.8, 0.5)] },
      // half a second of nothing while they take it in, and then all of it
      late: { w: c => (c.v > 0.65 ? 2 : 0), go: c => [c.call('gasp', 0.6), c.call('roar', c.v * (c.mine ? 0.8 : 0.5), 0.45), c.hands(0.7, 0.7)] },
      along: { w: c => (c.v > 0.4 ? 1.6 : 0), go: c => [c.call('yeah', c.v * 0.5, 0.05), c.beat('clap', c.any(PATTERNS), 0.6 + c.v * 0.3, 0.7)] },
      drums: { w: c => (c.v > 0.5 && c.crowd > 0.7 ? 2 : 0), go: c => [c.call('yeah', 0.7, 0.05), ['drums', 0.7, 0.6, 1], c.beat('sticks', c.any(PATTERNS), 0.7, 0.6)] },
      hands: { w: () => 1, go: c => c.hands(0.5 + c.v * 0.3, 0.3, 0.95) },
    },
    // nobody makes a sound of pity: there is a little applause for the other one, or nothing
    error: { silent, polite: { w: () => 2, go: c => c.hands(0.35, 0.35) }, late: { w: () => 1, go: c => c.hands(0.3, 0.7, 0.95) } },
    // nothing is happening: somebody may fill the silence
    wait: {
      silent: { w: () => 3, go: () => [] },
      still: { w: () => 2, go: () => [] },
      clapping: { w: () => 1, go: c => c.beat('clap', c.any(PATTERNS), 0.5) },
      drums: { w: c => (c.crowd > 0.7 ? 1 : 0), go: () => [['drums', 0.4, 0, 1]] },
    },
  },
}; // prettier-ignore
export const WAYS_OF = Object.fromEntries(
  Object.entries(WAYS).map(([who, kinds]) => [
    who,
    Object.fromEntries(Object.entries(kinds).map(([k, w]) => [k, Object.keys(w)])),
  ]),
);
const used = {}; // the last ways of each kind

// Which sounds make up a reaction. `v` is how strongly they feel it, 0 to 1; `mine`: it went the player's way.
// Pure but for `past`, so it can be tested. Returns [what, how loud, delay, speed, side] for each part; side is -1, 1 or nothing for both.
export function reaction(kind, v, hall, mine = true, dice = Math.random, past = used) {
  const { crowd, importance } = hall,
    who = company(hall);
  if (who === 'nobody') return [];
  const big = who === 'big',
    stands = crowd ** 1.3 * 1.25,
    r = (a, b) => a + dice() * (b - a),
    call = (name, loud, delay = 0, speed = 1, side) => [
      [`${name}.many`, loud * stands, delay, speed * r(0.94, 1.06), side],
    ],
    hands = (loud, delay = 0, speed = 1, what = 'claps') => {
      const near = [
        `${what}.${crowd < 0.3 ? 'handful' : 'few'}`,
        loud * (big ? 0.5 : 0.4 + crowd * 0.6),
        delay,
        speed * r(0.96, 1.05),
      ];
      return big ? [near, [`${what}.many`, loud * stands, delay, speed * r(0.96, 1.05)]] : [near];
    },
    c = {
      v,
      crowd,
      importance,
      mine,
      call,
      hands,
      any: list => list[Math.min(list.length - 1, (dice() * list.length) | 0)],
      side: (name, loud, delay, side) => call(name, loud * 1.3, delay, 1, side),
      hush: secs => [['hush', secs, 0, 1]],
      // a rhythm that everybody joins
      beat: (what, times, loud, delay = 0) => times.flatMap(t => hands(loud, delay + t, 1, what)),
    };
  if (kind === 'won' || kind === 'lost') {
    const won = kind === 'won';
    if (!big)
      return [...hands(won ? 1 : 0.8, 0.2), ...hands(won ? 0.9 : 0.6, 1.3, 0.96), ...(won ? hands(0.6, 2.5) : [])];
    if (!won) return [...hands(0.7, 0.4), ...hands(0.6, 1.6, 0.96)]; // for the winner
    return [
      ...call('roar', 1, 0.05),
      ...call('yeah', 0.7, 0.3, 1.05),
      ...hands(0.9, 0.15),
      ...hands(0.8, 1.6, 0.96),
      ...call('roar', 0.7, 1.7, 0.94),
      ...c.beat('clap', c.any(PATTERNS), 0.7, 3),
      ...(crowd > 0.7 ? [['drums', 0.9, 0.9, 1]] : []),
    ];
  }
  const ways = WAYS[who][kind];
  if (!ways) return [];
  const before = (past[`${who} ${kind}`] ??= []);
  let open = Object.keys(ways).filter(k => !before.includes(k) && ways[k].w(c) > 0);
  // little to choose from: then at least not the very last one
  if (!open.length) open = Object.keys(ways).filter(k => k !== before.at(-1) && ways[k].w(c) > 0);
  if (!open.length) open = [before.at(-1)];
  let at = dice() * open.reduce((a, k) => a + ways[k].w(c), 0);
  const way = open.find(k => (at -= ways[k].w(c)) < 0) ?? open.at(-1);
  before.push(way);
  if (before.length > Math.min(3, Math.max(1, Object.keys(ways).length - 2))) before.shift();
  // some ways come as one part, some as a list of lists: all flat in the end
  const flat = x => (!x ? [] : typeof x[0] === 'string' ? [x] : x.flatMap(flat));
  return flat(ways[way].go(c));
}
