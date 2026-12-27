// The whip of the racket, the first few hundredths of a second of a shot. No whistle and no pitch: a flick of plain noise that opens up faster and faster
// and is gone with the hit. Two bands of it, a low one that has the weight and a high one that has the speed. No graphics, no Web Audio: tests can listen to it.
const soft = u => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
// A band of noise whose middle can move while it sounds (a state-variable filter, trapezoidal). wide: 1 is about two octaves.
function band(rate, wide) {
  let a = 0,
    b = 0;
  return (x, hz) => {
    const g = Math.tan((Math.PI * Math.min(hz, rate * 0.4)) / rate),
      k = wide,
      v = (x - b - (g + k) * a) / (1 + g * (g + k)),
      m = g * v + a,
      l = g * m + b;
    a = g * v + m;
    b = g * m + l;
    return k * m;
  };
}
// v: how hard the swing is, 0 to 1. Gives the sound, and how many seconds into it the racket is fastest.
export function swish(rate, v, rng = Math.random) {
  const vary = 0.94 + rng() * 0.12,
    rise = (0.075 - 0.02 * v) * vary, // hardly there at first, then all at once
    fall = 0.03 * vary,
    out = new Float32Array(Math.ceil((rise + fall) * rate)),
    body = band(rate, 1.5),
    air = band(rate, 1.7),
    top = (2100 + 2300 * v) * vary,
    deep = (650 + 500 * v) * vary;
  let most = 0,
    one = 0,
    two = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / rate - rise,
      fast = t < 0 ? (1 + t / rise) ** 1.8 : soft(1 - t / fall), // the racket's speed
      x = rng() * 2 - 1;
    const y = body(x, 260 + deep * fast) * 0.9 + air(x, 700 + top * fast) * (0.45 + 0.35 * v),
      dull = 1 - Math.exp((-2 * Math.PI * (900 + (1500 + 1900 * v) * fast)) / rate); // air, not hiss: the top is rounded off, twice
    one += (y - one) * dull;
    two += (one - two) * dull;
    out[i] = two * fast ** 1.6;
    most += out[i] ** 2;
  }
  const level = 0.16 / Math.sqrt(most / out.length);
  for (let i = 0; i < out.length; i++) out[i] = Math.tanh(out[i] * level);
  return { sound: out, peak: rise };
}
