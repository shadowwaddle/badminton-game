// The shuttle on the strings: the short, crisp "pock" that badminton is known by. Worked out from the way real hits measure (four recordings, halls and
// close by): it starts at once, sits between 400 and 1200 Hz with an edge up to 6000, has next to no bass, and is 20 dB down within 20 to 40 ms.
// A cork hitting a stretched net of strings sets many small notes going, which all die within a few hundredths of a second. No sound library: sums only,
// so it can be tested.

export const RATE = 44100;
// [frequency, how strong, how long it rings in ms]. The first are the string bed, the last the hoop and the shaft.
const NOTES = [
  [555, 0.5, 6.5],
  [705, 0.36, 5.5],
  [860, 0.72, 6.5],
  [1015, 0.74, 6],
  [1160, 0.74, 5.5],
  [1425, 0.8, 6],
  [1880, 0.8, 5.6],
  [2280, 0.7, 5.2],
  [2890, 0.62, 4.8],
  [3900, 0.5, 4],
  [5200, 0.4, 3.4],
];
// bright: how much of the top. long: how slowly it dies. click: the cork's first touch. ring: the frame singing on, faintly.
export const HITS = {
  soft: { pitch: 0.86, bright: 0.5, long: 0.95, click: 0.25, ring: 0.03 }, // a drop, a net shot, a block
  clean: { pitch: 1, bright: 0.95, long: 1.1, click: 0.6, ring: 0.05 }, // a clear, a drive, a lift
  stick: { pitch: 1.12, bright: 1.15, long: 0.85, click: 1, ring: 0.03 }, // short and dry
  smash: { pitch: 1.04, bright: 1.3, long: 1.25, click: 1.25, ring: 0.09 }, // everything the strings have
};
export function pock(kind, random = Math.random) {
  const k = HITS[kind],
    n = Math.ceil(RATE * 0.12),
    out = new Float32Array(n),
    near = w => 1 + (random() * 2 - 1) * w,
    pitch = k.pitch * near(0.035); // where on the strings it was met
  for (const [f0, a0, ms] of NOTES) {
    const f = f0 * pitch * near(0.025),
      top = Math.max(0, Math.log2(f0 / 1000)),
      a = a0 * near(0.3) * k.bright ** top * (top ? k.bright ** 0.35 : 1),
      tau = (ms / 1000) * k.long * near(0.15),
      turn = random() * 0.9,
      w = (2 * Math.PI * f) / RATE;
    for (let i = 0; i < n; i++) out[i] += a * Math.exp(-i / RATE / tau) * Math.sin(w * i + turn);
  }
  for (const [f0, a] of [
    [560, 1],
    [1130, 0.55],
  ]) {
    const w = (2 * Math.PI * f0 * pitch) / RATE;
    for (let i = 0; i < n; i++) out[i] += k.ring * 4 * a * Math.exp(-i / RATE / 0.022) * Math.sin(w * i);
  }
  let was = 0;
  for (let i = 0; i < RATE * 0.012; i++) {
    const x = random() * 2 - 1;
    out[i] += k.click * 1.7 * (x - was * 0.6) * Math.exp(-i / RATE / 0.0011); // the touch itself, a thousandth of a second
    was = x;
  }
  let most = 1e-6;
  for (let i = 0; i < n; i++) {
    out[i] *= Math.min(1, i / (RATE * 0.0003)) * Math.min(1, (n - i) / (RATE * 0.01));
    most = Math.max(most, Math.abs(out[i]));
  }
  for (let i = 0; i < n; i++) out[i] /= most;
  return out;
}
