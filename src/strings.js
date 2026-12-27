// The shuttle on the strings. Measured on seven recordings of real hits, near and far, and they all agree: it is a crack, not a note. A spike less than a
// millisecond long, as strong at 8000 Hz as at 800, seven times higher than what follows; then noise that dies in about 20 ms, the top of it first. Only
// a trace of a pitch is left behind, from the string bed. No sound library here: sums only, so it can be tested.

export const RATE = 44100;
// Noise in seven bands: [centre in Hz, how strong at the start, how long it takes to fall to a third, in ms].
const BANDS = [
  [450, 1, 9],
  [850, 1.45, 8.5],
  [1500, 1.35, 8],
  [2700, 1.15, 7],
  [4800, 1, 6],
  [8000, 0.75, 5],
  [12500, 0.5, 3.5],
];
// The string bed: hardly more than a colour in the noise.
const BED = [
  [520, 0.24, 8],
  [1080, 0.24, 6],
  [1730, 0.15, 5],
];
// crack: the spike. bright: how the top compares with the middle. long: how slowly it dies. tail: air left hanging, very quiet.
export const HITS = {
  soft: { pitch: 0.85, crack: 0.8, bright: 0.78, long: 0.8, tail: 0.02 }, // a drop, a net shot, a block: a tick
  clean: { pitch: 1, crack: 1.25, bright: 1, long: 1, tail: 0.035 }, // a clear, a drive, a lift
  stick: { pitch: 1.12, crack: 1.45, bright: 1.15, long: 0.72, tail: 0.02 }, // short and dry
  smash: { pitch: 0.96, crack: 1.5, bright: 1.1, long: 1.35, tail: 0.06 }, // everything the strings have
};
// Two passes through a narrow filter turn white noise into one band of it.
function band(x, f, q) {
  const w = (2 * Math.PI * f) / RATE,
    al = Math.sin(w) / (2 * q),
    b0 = al / (1 + al),
    a1 = (-2 * Math.cos(w)) / (1 + al),
    a2 = (1 - al) / (1 + al);
  let x1 = 0,
    x2 = 0,
    y1 = 0,
    y2 = 0,
    sum = 0;
  for (let i = 0; i < x.length; i++) {
    const y = b0 * (x[i] - x2) - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x[i];
    y2 = y1;
    y1 = y;
    x[i] = y;
    sum += y * y;
  }
  const level = Math.sqrt(sum / x.length) || 1;
  for (let i = 0; i < x.length; i++) x[i] /= level;
  return x;
}
export function pock(kind, random = Math.random) {
  const k = HITS[kind],
    n = Math.ceil(RATE * 0.12),
    out = new Float32Array(n),
    lead = 200, // the filters settle before the hit begins
    near = w => 1 + (random() * 2 - 1) * w,
    pitch = k.pitch * near(0.06); // where on the strings it was met
  for (const [f, a, ms] of BANDS) {
    const x = band(
        Float32Array.from({ length: n + lead }, () => random() * 2 - 1),
        Math.min(15000, f * pitch),
        1.1,
      ),
      loud = 0.17 * a * near(0.25) * k.bright ** Math.log2(f / 1500),
      tau = (ms / 1000) * k.long * near(0.15) * RATE;
    for (let i = 0; i < n; i++)
      out[i] += loud * x[i + lead] * (Math.exp(-i / tau) + k.tail * Math.exp(-i / (RATE * 0.03)));
  }
  for (const [f, a, ms] of BED) {
    const w = (2 * Math.PI * f * pitch * near(0.03)) / RATE,
      tau = (ms / 1000) * k.long * RATE;
    for (let i = 0; i < n; i++) out[i] += a * near(0) * Math.exp(-i / tau) * Math.sin(w * i);
  }
  // The cork meets the strings, and a moment later leaves them: a spike one way and a smaller one back.
  const top = 5 + ((random() * 4) | 0),
    gap = top + Math.round(RATE * (0.00035 + random() * 0.00025)),
    wide = 3.2 / k.bright;
  for (let i = 0; i < 90; i++) {
    const a = (i - top) / wide,
      b = (i - gap) / (wide * 1.5);
    out[i] += k.crack * ((1 - a * a) * Math.exp((-a * a) / 2) - 0.55 * (1 - b * b) * Math.exp((-b * b) / 2));
  }
  let most = 1e-6;
  for (let i = 0; i < n; i++) {
    out[i] *= Math.min(1, (n - i) / (RATE * 0.03));
    most = Math.max(most, Math.abs(out[i]));
  }
  for (let i = 0; i < n; i++) out[i] /= most;
  return out;
}
