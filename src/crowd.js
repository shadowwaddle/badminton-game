// The people in the hall, as sound. Every reaction is built from voices: a throat that buzzes at its own pitch, shaped by a mouth into a vowel. A few
// dozen of them, none quite together, make a crowd. They are worked out once, off to the side, when sound is first switched on, and only played back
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
}; // prettier-ignore
const SIZES = { few: 7, many: 34 };

function hiss(c, secs) {
  const b = c.createBuffer(1, Math.ceil(c.sampleRate * secs), c.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}
// One reaction by `n` people, as a buffer.
async function voices(call, n) {
  const k = CALLS[call],
    secs = k.secs + k.late + 0.5,
    c = new OfflineAudioContext(1, Math.ceil(RATE * secs), RATE),
    out = c.createGain();
  out.connect(c.destination);
  // four kinds of throat, from big to small: without this a crowd sounds like one choir
  const throats = [0.88, 0.98, 1.1, 1.22].map(size => {
    const into = c.createGain();
    VOWELS[k.vowel].forEach(([f, q, g], i) => {
      const b = c.createBiquadFilter(),
        v = c.createGain(),
        [f1] = VOWELS[k.to][i];
      b.type = 'bandpass';
      b.Q.value = q * 0.6;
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
      o = c.createOscillator(),
      wob = c.createOscillator(),
      deepen = c.createGain(),
      g = c.createGain();
    o.type = 'sawtooth';
    for (const [at, x] of k.tune) {
      const v = f * x * rnd(0.94, 1.06);
      if (at) o.frequency.linearRampToValueAtTime(v, t + at * (long / k.secs));
      else o.frequency.setValueAtTime(v, t);
    }
    wob.frequency.value = rnd(4, 11);
    deepen.gain.value = f * rnd(0.01, 0.035);
    wob.connect(deepen).connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(loud, t + k.swell * rnd(0.7, 1.4));
    g.gain.setValueAtTime(loud, t + Math.max(long * 0.45, k.swell * 1.5));
    g.gain.exponentialRampToValueAtTime(0.001, t + long + 0.3);
    o.connect(g).connect(throats[size]);
    for (const q of [o, wob]) {
      q.start(t);
      q.stop(t + long + 0.35);
    }
    // breath
    const a = c.createBufferSource(),
      ag = c.createGain();
    a.buffer = noise;
    a.loop = true;
    ag.gain.setValueAtTime(0.0001, t);
    ag.gain.linearRampToValueAtTime(loud * k.air, t + k.swell);
    ag.gain.exponentialRampToValueAtTime(0.001, t + long);
    a.connect(ag).connect(throats[size]);
    a.start(t, rnd(0, 0.9));
    a.stop(t + long);
  }
  return even(await c.startRendering(), 0.5);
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
// People talking among themselves, going round for ever: short syllables at every pitch, too many to make out a word.
async function chatter(n, secs = 6) {
  const c = new OfflineAudioContext(1, RATE * secs, RATE);
  for (let i = 0; i < n; i++) {
    const deep = Math.random() < 0.6,
      o = c.createOscillator(),
      g = c.createGain(),
      a = c.createBiquadFilter(),
      b = c.createBiquadFilter(),
      f = deep ? rnd(95, 150) : rnd(170, 250);
    o.type = 'sawtooth';
    a.type = b.type = 'bandpass';
    a.Q.value = 3;
    b.Q.value = 5;
    g.gain.value = 0;
    o.connect(g);
    g.connect(a).connect(c.destination);
    g.connect(b).connect(c.destination);
    for (let t = rnd(0.02, 0.8); t < secs - 0.35;) {
      const d = rnd(0.09, 0.24),
        v = pick(Object.values(VOWELS)),
        loud = rnd(0.2, 1);
      o.frequency.setValueAtTime(f * rnd(0.85, 1.25), t);
      a.frequency.setValueAtTime(v[0][0], t);
      b.frequency.setValueAtTime(v[1][0], t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(loud, t + 0.03);
      g.gain.linearRampToValueAtTime(0.0001, t + d);
      t += d + (Math.random() < 0.2 ? rnd(0.3, 1.1) : rnd(0.01, 0.06));
    }
    o.start(0);
  }
  return even(await c.startRendering(), 0.35);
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
    const out = { calls: {}, claps: {}, chat: null };
    out.chat = await chatter(16);
    for (const size in SIZES) {
      out.claps[size] = [await claps(SIZES[size], 1.9, true)];
      for (const call in CALLS) (out.calls[call] ??= {})[size] = [await voices(call, SIZES[size])];
    }
    made = out; // enough to play with; second takes follow, so nothing is heard twice running
    for (const size in SIZES)
      for (const call of ['oh', 'ooh', 'yeah']) out.calls[call][size].push(await voices(call, SIZES[size]));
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

// Which sounds make up a reaction. `v` is how strongly they feel it, 0 to 1; `mine`: it went the player's way.
// Pure, so it can be tested. Returns [what, how loud, delay, speed] for each part.
export function reaction(kind, v, { crowd, importance }, mine = true, dice = Math.random) {
  const big = Math.min(1, crowd * 0.85 + importance * 0.12),
    few = 1 - big * 0.55, // the people near the court, heard one by one
    many = big ** 1.3 * 1.25, // the stands
    r = (a, b) => a + dice() * (b - a),
    out = [],
    call = (name, loud, delay = 0, speed = 1) => {
      out.push([`${name}.few`, loud * few * 0.8, delay + r(0, 0.05), speed * r(0.93, 1.07)]);
      if (many > 0.12) out.push([`${name}.many`, loud * many, delay, speed * r(0.95, 1.04)]);
    };
  if (kind === 'smash') {
    // The hit and the shout land together; in a big hall the seats answer.
    call('oh', 0.35 + v * 0.75, 0.05, 0.94 + v * 0.1);
    if (v > 0.55 && big > 0.45) out.push(['stomp', v * big, 0.09, 1]);
    if (v > 0.75) call('yeah', v * 0.4, 0.3, 1);
  } else if (kind === 'save') {
    call('gasp', 0.5 + v * 0.4);
    call(dice() < 0.5 ? 'ooh' : 'oh', 0.45 + v * 0.4, 0.28, 1.08);
    if (v > 0.5) call('claps', v * 0.5, 0.45);
  } else if (kind === 'rally') {
    call('ooh', 0.18 + v * 0.55, 0, 0.92 + v * 0.22); // higher and louder as it goes on
  } else if (kind === 'point') {
    // Not every point is a party: hands for an ordinary one, voices for a good one, everything for a great one.
    call('claps', 0.3 + v * 0.6, 0.12);
    if (v > 0.3) call(mine ? 'yeah' : 'ooh', v * (mine ? 0.85 : 0.5), 0.06);
    if (v > 0.7) call('roar', (v - 0.4) * (mine ? 1.1 : 0.7), 0.1);
    if (mine && v > 0.45 && dice() < 0.6) out.push(['whistle', 0.35 * v, r(0.3, 0.8), r(0.92, 1.1)]);
    if (v > 0.6 && big > 0.6) out.push(['drums', big * 0.8, 0.7, 1]);
  } else if (kind === 'error') {
    call('groan', 0.25 + v * 0.5, 0.05, mine ? 1.04 : 0.96);
    call('claps', 0.12 + v * 0.2, 0.55);
  } else if (kind === 'won') {
    call('roar', 1, 0.05);
    call('yeah', 0.8, 0.25, 1.05);
    call('claps', 0.9, 0.15);
    call('claps', 0.8, 1.6, 0.96);
    call('roar', 0.7, 1.7, 0.94);
    out.push(['whistle', 0.4, 0.6, 1], ['whistle', 0.3, 1.5, 1.12]);
    if (big > 0.4) out.push(['drums', big, 0.9, 1]);
  } else if (kind === 'lost') {
    call('groan', 0.7, 0.05);
    call('ooh', 0.4, 0.5, 0.9);
    call('claps', 0.6, 1.1); // for the winner
  }
  return out;
}
