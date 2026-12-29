// Every instrument and every footstep, worked out sample by sample the way the real thing makes its sound: a string that loses a little of itself each time
// round, a skin or a board that rings in several places at once. No Web Audio in here, so tests can listen to it. All give a Float32Array.
const TAU = Math.PI * 2;
// so many seconds of silence to write into
const room = (rate, secs) => new Float32Array(Math.ceil(rate * secs));
// The end of a sound is always silent, or it would click.
function finish(out, rate, peak = 0.9, fade = 0.02) {
  const n = Math.min(out.length, Math.ceil(rate * fade));
  let most = 1e-9;
  for (let i = 0; i < n; i++) out[out.length - 1 - i] *= i / n;
  for (const x of out) most = Math.max(most, Math.abs(x));
  for (let i = 0; i < out.length; i++) out[i] *= peak / most;
  return out;
}
// Things that ring: [how high, how loud, how many seconds until it is nearly gone]. drop: how much higher it starts, as a tight skin does.
function ring(out, rate, modes, { drop = 0, attack = 0.0008, rng = Math.random } = {}) {
  for (const [f, loud, secs] of modes) {
    let p = rng() * 0.6;
    for (let i = 0; i < out.length; i++) {
      const t = i / rate,
        a = Math.exp((-4.6 * t) / secs);
      if (a < 0.0004) break;
      p += (TAU * f * (1 + drop * Math.exp(-t / 0.022))) / rate;
      out[i] += Math.sin(p) * loud * a * Math.min(1, t / attack);
    }
  }
  return out;
}
// A short breath of noise with its top and bottom taken off, twice, so that it is air or cloth and not a hiss.
function puff(out, rate, { at = 0, secs, low = 40, high, loud, attack = 0.001, rng = Math.random }) {
  const h = 1 - Math.exp((-TAU * high) / rate),
    l = 1 - Math.exp((-TAU * low) / rate),
    from = Math.floor(at * rate);
  let a = 0,
    b = 0,
    c = 0;
  for (let i = from; i < out.length; i++) {
    const t = (i - from) / rate,
      e = Math.min(1, t / attack) * Math.exp((-4.6 * t) / secs);
    if (t > attack && e < 0.0006) break;
    a += (rng() * 2 - 1 - a) * h;
    b += (a - b) * h;
    c += (b - c) * l;
    out[i] += (b - c) * loud * e * Math.sqrt(4000 / high);
  }
  return out;
}

// A plucked string over a wooden body. bright: 0 felt, 1 a hard pick. hold: how long it rings. damp: a hand laid on it at once.
export function koto(rate, f, { bright = 0.55, secs = 3, damp = false, rng = Math.random } = {}) {
  const out = room(rate, damp ? 0.35 : secs),
    size = rate / f - 0.5,
    n = Math.floor(size),
    part = size - n,
    line = new Float32Array(n + 1),
    keep = Math.pow(0.001, 1 / (f * (damp ? 0.25 : secs * Math.min(1.3, 0.55 + 160 / f)))),
    soft = 0.5 - 0.28 * bright;
  let last = 0;
  for (let i = 0; i <= n; i++) line[i] = last += (rng() * 2 - 1 - last) * (0.25 + 0.7 * bright);
  const pick = Math.max(1, Math.floor(n * 0.13)), // near the bridge
    first = line.slice();
  for (let i = 0; i <= n; i++) line[i] = first[i] - 0.8 * first[(i + pick) % (n + 1)];
  let at = 0,
    was = 0,
    a = 0,
    b1 = 0,
    b2 = 0;
  const w = (TAU * 210) / rate; // the box under the strings
  for (let i = 0; i < out.length; i++) {
    const next = (at + 1) % (n + 1),
      x = line[at] * (1 - part) + line[next] * part,
      y = (x * (1 - soft) + was * soft) * keep;
    was = x;
    line[at] = y;
    at = next;
    a = x * 0.06 + 2 * 0.985 * Math.cos(w) * b1 - 0.9702 * b2;
    b2 = b1;
    b1 = a;
    out[i] = x + a * 0.35;
  }
  puff(out, rate, { secs: 0.012, low: 700, high: 5200, loud: 0.25 * bright, rng }); // the nail
  return finish(out, rate, 0.8, 0.15);
}
// A big barrel drum. f: how low; hard: how hard it is hit.
export function taiko(rate, { f = 62, hard = 0.7, secs = 1.3, rng = Math.random } = {}) {
  const out = room(rate, secs);
  ring(
    out,
    rate,
    [
      [f, 1, secs * 0.95],
      [f * 1.59, 0.55, secs * 0.5],
      [f * 2.14, 0.34, secs * 0.34],
      [f * 2.65, 0.24, secs * 0.24],
      [f * 3.16, 0.17, secs * 0.17],
      [f * 4.1, 0.12 * hard, secs * 0.1],
    ],
    { drop: 0.1 + 0.12 * hard, attack: 0.003, rng },
  );
  puff(out, rate, { secs: 0.06, low: 60, high: 900 + 1500 * hard, loud: 0.9 * hard, rng });
  puff(out, rate, { secs: 0.24, low: 40, high: 260, loud: 0.5, attack: 0.004, rng });
  return finish(out, rate, 0.95, 0.2);
}
// Two blocks of hard wood brought together, as before the curtain goes up.
export function clap(rate, { f = 1050, rng = Math.random } = {}) {
  const out = room(rate, 0.35),
    v = 0.97 + rng() * 0.06;
  ring(out, rate, [[f * v, 1, 0.13], [f * 1.51 * v, 0.7, 0.09], [f * 2.33 * v, 0.45, 0.06], [f * 3.4 * v, 0.25, 0.035], [f * 0.52, 0.3, 0.08]], { rng }); // prettier-ignore
  return finish(puff(out, rate, { secs: 0.008, low: 900, high: 7000, loud: 0.5, rng }), rate, 0.8);
}
// A hollow block, soft and round: for a dry remark, and under a finger.
export function block(rate, { f = 420, rng = Math.random } = {}) {
  const out = room(rate, 0.22);
  ring(out, rate, [[f, 1, 0.09], [f * 1.47, 0.35, 0.06], [f * 2.61, 0.16, 0.03]], { drop: 0.03, attack: 0.0015, rng }); // prettier-ignore
  return finish(puff(out, rate, { secs: 0.01, low: 300, high: 2400, loud: 0.3, rng }), rate, 0.7);
}
// A bowl of beaten bronze. Every tone in it is there twice, a hair apart, which is why it breathes.
export function bowl(rate, f, { secs = 4, rng = Math.random } = {}) {
  const out = room(rate, secs),
    modes = [];
  for (const [k, loud, long] of [
    [1, 1, 1],
    [2.76, 0.42, 0.55],
    [5.4, 0.16, 0.25],
    [8.93, 0.06, 0.1],
  ])
    modes.push([f * k, loud, secs * long], [f * k * 1.0022, loud * 0.55, secs * long]);
  ring(out, rate, modes, { attack: 0.004, rng });
  return finish(out, rate, 0.7, 0.3);
}
// A bamboo flute: breath first, then the note, which bends up into place and only begins to waver when it has been held for a while.
export function flute(rate, f, { secs = 2.4, from = -0.5, rng = Math.random } = {}) {
  const out = room(rate, secs + 0.35);
  let p = 0,
    drift = 0,
    a = 0,
    b = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / rate,
      u = t / secs,
      on = Math.min(1, t / 0.16) ** 1.5 * Math.min(1, Math.max(0, (secs + 0.3 - t) / 0.45)) ** 1.4,
      swell = 0.72 + 0.28 * Math.sin(Math.PI * Math.min(1, u)),
      wave = Math.sin(TAU * 4.7 * t) * Math.min(1, Math.max(0, (t - 0.55) / 0.9));
    drift += (rng() - 0.5 - drift) * 0.0006;
    const bend = from * Math.exp(-t / 0.075) + wave * 0.16 + drift * 6 - Math.max(0, u - 0.9) * 1.5,
      hz = f * 2 ** (bend / 12);
    p += (TAU * hz) / rate;
    const loud = on * swell * (1 + wave * 0.14),
      tone = Math.sin(p) + 0.36 * loud * Math.sin(2 * p + 0.4) + 0.2 * loud * Math.sin(3 * p) + 0.05 * Math.sin(4 * p);
    // breath through the same pipe: noise that rings where the note is
    const g = Math.min(1.2, (TAU * hz * 1.02) / rate),
      x = rng() * 2 - 1;
    a += g * (x - b - 0.35 * a);
    b += g * a;
    out[i] = loud * tone * 0.5 + on * (a * 0.05 + x * 0.006) * (1 + 2.2 * Math.exp(-t / 0.09));
  }
  return finish(out, rate, 0.7, 0.05);
}
// Low strings, several players: slow to begin, and never quite together.
export function bowed(rate, f, { secs = 6, rng = Math.random } = {}) {
  const out = room(rate, secs),
    one = new Float32Array(2049); // a single wave, with everything in it that such a string has
  for (let h = 1; h <= 9 && f * h < 1600; h++)
    for (let i = 0; i < one.length; i++)
      one[i] += (Math.sin((TAU * i * h) / 2048) / h) * Math.exp(-(f * h) / 520) * (h % 2 ? 1 : 0.8);
  for (let k = 0; k < 4; k++) {
    const off = 2 ** ((k - 1.5) * 0.0045),
      rough = 3.7 + rng() * 1.6,
      start = rng() * TAU;
    let p = rng();
    for (let i = 0; i < out.length; i++) {
      const t = i / rate,
        e = Math.min(1, t / (1.1 + k * 0.12)) * Math.min(1, (secs - t) / 1.6);
      p += (f * off * (1 + 0.0022 * Math.sin(TAU * rough * t + start))) / rate;
      p -= p | 0;
      const x = p * 2048,
        n = x | 0;
      out[i] += (one[n] + (one[n + 1] - one[n]) * (x - n)) * e * (0.9 + 0.1 * Math.sin(TAU * 0.23 * t + start));
    }
  }
  return finish(out, rate, 0.6, 0.1);
}

// ---- the court
// A foot on a sprung floor: the boards give and ring low, all at different heights, and the sole pats on top. heavy: 0 a step, 1 a landing.
export function footfall(rate, { heavy = 0, rng = Math.random } = {}) {
  const out = room(rate, 0.2 + heavy * 0.18),
    v = 0.9 + rng() * 0.2,
    some = (f, loud, secs) => [f * v * (0.96 + rng() * 0.08), loud * (0.7 + rng() * 0.6), secs * (1 + heavy * 0.8)];
  ring(
    out,
    rate,
    [
      some(78 - heavy * 14, 0.8 + heavy * 0.4, 0.1),
      some(131, 0.62, 0.075),
      some(196, 0.42, 0.055),
      some(287, 0.26, 0.04),
      some(431, 0.14, 0.028),
    ],
    { attack: 0.0025, rng },
  );
  puff(out, rate, { secs: 0.035 + heavy * 0.03, low: 90, high: 750 + heavy * 350, loud: 1.5, attack: 0.002, rng });
  puff(out, rate, { at: 0.004 + rng() * 0.004, secs: 0.02, low: 700, high: 3000, loud: 0.34 + heavy * 0.2, rng });
  if (heavy > 0.4) puff(out, rate, { at: 0.03, secs: 0.14, low: 50, high: 340, loud: 0.7 * heavy, attack: 0.01, rng });
  return finish(out, rate, 0.9);
}
// Rubber that grips and lets go, hundreds of times a second and never evenly: a chirp with some sand in it.
export function chirp(rate, { secs = 0.09, rng = Math.random } = {}) {
  const out = room(rate, secs + 0.03),
    f0 = 1150 + rng() * 900,
    up = 1.05 + rng() * 0.22;
  let p = 0,
    j = 0,
    low = 0,
    a = 0,
    b = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / rate,
      u = Math.min(1, t / secs),
      e = Math.min(1, t / 0.006) * (1 - u) ** 0.8;
    j += ((rng() - 0.5) * 2 - j) * 0.05;
    const f = f0 * (1 + (up - 1) * Math.sin(u * 2.2)) * (1 + j * 0.09);
    p += (TAU * f) / rate;
    low += ((rng() < 0.5 ? -1 : 1) - low) * 0.02; // it catches and slips
    const y =
        Math.tanh(1.8 * Math.sin(p) + 0.5 * Math.sin(2 * p)) * (0.55 + 1.6 * Math.abs(low)) + (rng() * 2 - 1) * 0.35,
      g = (TAU * f0 * 1.15) / rate;
    a += g * (y - b - 0.8 * a);
    b += g * a;
    out[i] = a * e;
  }
  return finish(out, rate, 0.7, 0.008);
}
// Cloth and skin along a mat.
export function skid(rate, { secs = 0.45, rng = Math.random } = {}) {
  const out = room(rate, secs);
  puff(out, rate, { secs, low: 260, high: 1500, loud: 1, attack: 0.03, rng });
  for (let i = 0; i < out.length; i++)
    out[i] *= 0.75 + 0.25 * Math.sin((TAU * i * 31) / rate + 3 * Math.sin((TAU * i * 7) / rate));
  return finish(out, rate, 0.8);
}
// Cork and feathers coming down.
export function cork(rate, { rng = Math.random } = {}) {
  const out = room(rate, 0.12),
    v = 0.94 + rng() * 0.12;
  ring(out, rate, [[395 * v, 1, 0.03], [690 * v, 0.5, 0.022], [1240 * v, 0.25, 0.012]], { rng }); // prettier-ignore
  puff(out, rate, { secs: 0.012, low: 500, high: 3200, loud: 0.6, rng });
  puff(out, rate, { at: 0.012, secs: 0.05, low: 1800, high: 6000, loud: 0.16, rng });
  return finish(out, rate, 0.8);
}
// The tape gives, the cords shiver.
export function netting(rate, { rng = Math.random } = {}) {
  const out = room(rate, 0.4);
  puff(out, rate, { secs: 0.09, low: 120, high: 900, loud: 1.2, rng });
  for (let i = 0; i < 5; i++)
    puff(out, rate, {
      at: 0.02 + i * 0.035 + rng() * 0.012,
      secs: 0.05,
      low: 900,
      high: 3400,
      loud: 0.3 * 0.72 ** i,
      attack: 0.004,
      rng,
    });
  ring(out, rate, [[92, 0.4, 0.14], [147, 0.22, 0.1]], { attack: 0.004, rng }); // prettier-ignore
  return finish(out, rate, 0.8);
}
