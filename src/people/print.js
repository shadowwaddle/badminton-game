// What is printed on a shirt: its pattern, the name and number on the back, a small number and a feather in front. A canvas that lies on the flat cut of every
// top (see wardrobe.js). Drawn in centimetres: x 0 to 48 is the front, their right to their left, 48 to 96 the back, and it closes at their right side seam;
// y runs from the shoulders (0) to the hem (56). Only what is printed is drawn, the cloth shows wherever nothing is.
const W = 96,
  H = 56,
  FRONT = 24,
  BACK = 72;
// sturdy narrow letters that are on every iPhone, iPad and Mac, then what other systems have
const LETTERS =
  '"Avenir Next Condensed", "DIN Condensed", "Roboto Condensed", "Arial Narrow", "Helvetica Neue", Impact, sans-serif';
const rgb = n => [(n >> 16) & 255, (n >> 8) & 255, n & 255],
  css = (n, a = 1) => `rgba(${rgb(n)},${a})`,
  mix = (a, b, t) => rgb(a).reduce((o, v, i) => o * 256 + Math.round(v * (1 - t) + rgb(b)[i] * t), 0),
  light = n => (rgb(n)[0] * 0.3 + rgb(n)[1] * 0.59 + rgb(n)[2] * 0.11) / 255,
  far = (a, b) => Math.hypot(...rgb(a).map((v, i) => (v - rgb(b)[i]) / 255)) + Math.abs(light(a) - light(b)) * 1.5,
  INK = 0x1c1f2a,
  PAPER = 0xfaf6ec;

// ---- shapes
let g;
const shape = (points, colour) => {
    g.fillStyle = colour;
    g.beginPath();
    for (const p of points) g.lineTo(...p);
    g.closePath();
    g.fill();
  },
  line = (points, colour, wide) => {
    g.strokeStyle = colour;
    g.lineWidth = wide;
    g.lineJoin = 'miter';
    g.lineCap = 'butt';
    g.beginPath();
    for (const p of points) g.lineTo(...p);
    g.stroke();
  },
  bar = (x, y, w, h, colour) => {
    g.fillStyle = colour;
    g.fillRect(x, y, w, h);
  },
  at = (x, y, size, turn, draw) => {
    g.save();
    g.translate(x, y);
    g.rotate(turn);
    g.scale(size, size);
    draw();
    g.restore();
  },
  // again on the other side of the seam where the cloth closes
  round = draw => {
    for (const o of [-W, 0, W]) {
      g.save();
      g.translate(o, 0);
      draw();
      g.restore();
    }
  },
  // the same on the front and, turned over like a cut-out, on the back: it meets itself at both side seams and over the shoulders
  folded = draw =>
    [1, -1].forEach(s => {
      g.save();
      if (s < 0) (g.translate(W, 0), g.scale(-1, 1));
      g.beginPath();
      g.rect(-0.02, 0, W / 2 + 0.04, H);
      g.clip();
      draw(s);
      g.restore();
    }),
  steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n, i)),
  wave = (n, f) => steps(n, t => [t * W, f(t * Math.PI * 2)]);

// small motifs strewn over the cloth, but never behind the name and number
const STREWN = [
  [6, 9, 2.4], [15, 16, 1.6], [34, 11, 2.0], [43, 17, 2.7], [3, 24, 1.8], [12, 29, 2.8], [24, 25, 1.7], [35, 30, 2.4], [46, 33, 1.6], [6, 40, 2.3], [18, 41, 1.8],
  [28, 38, 2.8], [40, 43, 2.1], [2, 51, 2.7], [12, 54, 1.9], [23, 52, 2.3], [34, 55, 1.8], [45, 53, 2.6], [53, 9, 1.9], [55, 21, 2.4], [52, 43, 1.8], [60, 47, 2.6],
  [70, 50, 1.9], [80, 46, 2.5], [90, 10, 2.2], [89, 24, 1.7], [91, 37, 2.5], [56, 34, 1.7], [64, 56, 1.8], [76, 56, 2.4], [87, 53, 1.9],
]; // prettier-ignore
const strew = draw =>
  round(() => STREWN.forEach(([x, y, r], i) => at(x, y, r, (((i * 7) % 11) / 11 - 0.5) * 1.4, () => draw(i))));

function star(colour) {
  shape(
    steps(9, (_, i) => {
      const a = (i * Math.PI) / 5 - Math.PI / 2,
        r = i % 2 ? 0.45 : 1.05;
      return [Math.cos(a) * r, Math.sin(a) * r];
    }),
    colour,
  );
}
function heart(colour) {
  g.fillStyle = colour;
  g.beginPath();
  g.moveTo(0, 1);
  g.bezierCurveTo(-1.9, -0.25, -0.95, -1.6, 0, -0.55);
  g.bezierCurveTo(0.95, -1.6, 1.9, -0.25, 0, 1);
  g.fill();
}
function blossom(colour, heartColour) {
  g.fillStyle = colour;
  for (let i = 0; i < 5; i++) {
    g.beginPath(); // a petal with a notch in its edge
    g.moveTo(0, 0);
    g.bezierCurveTo(-0.75, -0.45, -0.6, -1.15, -0.14, -1.15);
    g.lineTo(0, -0.98);
    g.lineTo(0.14, -1.15);
    g.bezierCurveTo(0.6, -1.15, 0.75, -0.45, 0, 0);
    g.fill();
    g.rotate((Math.PI * 2) / 5);
  }
  g.fillStyle = heartColour;
  g.beginPath();
  g.arc(0, 0, 0.22, 0, 7);
  g.fill();
}
// The feather of the game: two halves with a gap for the quill, and barbs that part near the end.
function feather(colour) {
  g.fillStyle = colour;
  for (const s of [1, -1]) {
    g.save();
    g.scale(s, 1);
    g.beginPath();
    g.moveTo(0.05, -1);
    g.bezierCurveTo(0.42, -0.72, 0.5, -0.2, 0.36, 0.18);
    g.lineTo(0.2, 0.12);
    g.lineTo(0.3, 0.36);
    g.lineTo(0.05, 0.58);
    g.closePath();
    g.fill();
    g.restore();
  }
  bar(-0.035, 0.5, 0.07, 0.5, colour);
}

// ---- patterns. c the second colour, d a darker and l a lighter tone of the shirt
const PATTERNS = {
  plain() {},
  sash: ({ c, d }) =>
    folded(() => {
      const band = (a, b) => [[2 + a, 0], [2 + b, 0], [33 + b, H], [33 + a, H]]; // prettier-ignore
      shape(band(0, 12), c);
      shape(band(13.2, 14.6), c);
      shape(band(-2.4, 0), d);
    }),
  stripes({ c }) {
    for (const [y, h] of [[15.5, 6.4], [24, 3.6], [29.7, 2], [33.8, 1]]) bar(0, y, W, h, c); // prettier-ignore
  },
  split({ c, d }) {
    bar(FRONT, 0, W / 2, H, c); // the seam runs down the middle, front and back
    for (const x of [FRONT, BACK]) bar(x - 0.35, 0, 0.7, H, d);
  },
  bolt: ({ c, d }) =>
    folded(() => {
      const flash = [[36, 0], [17, 25], [26, 25], [11, H], [39, 20.5], [29.5, 20.5], [47, 0]]; // prettier-ignore
      g.save();
      g.translate(-2.2, 1.4);
      shape(flash, d);
      g.restore();
      shape(flash, c);
    }),
  flame({ c, d, second, shirt }) {
    // tongues of different height that lick to one side, three fires one before the other
    const fire = (high, colour, shift, n) =>
      round(() => {
        const w = W / n;
        g.fillStyle = colour;
        g.beginPath();
        g.moveTo(0, H + 1);
        for (let i = 0; i < n; i++) {
          const x = i * w,
            low = H - high * 0.22,
            tip = H - high * (0.62 + 0.38 * Math.sin(i * 2.6 + shift));
          g.lineTo(x, low);
          g.bezierCurveTo(
            x + w * 0.02,
            low - (low - tip) * 0.45,
            x + w * 0.42,
            low - (low - tip) * 0.55,
            x + w * 0.36,
            tip,
          );
          g.bezierCurveTo(x + w * 0.85, low - (low - tip) * 0.62, x + w * 1.02, low - (low - tip) * 0.4, x + w, low);
        }
        g.lineTo(W, H + 1);
        g.fill();
      });
    fire(44, d, 0.9, 9);
    fire(33, c, 0.9, 9);
    fire(17, css(mix(second, shirt, 0.45)), 2.2, 12);
  },
  panels: ({ c, d }) =>
    folded(face => {
      // a second tone over the shoulders, its edge cut like the barbs of a feather, and down the sides, in at the waist
      for (const s of [0, 1]) {
        g.save();
        if (s) (g.translate(48, 0), g.scale(-1, 1));
        const wing = [[17.5, 0], [15.6, 8], [12.6, 6.6], [11, 14.4], [8, 12.6], [6, 21.5], [3.4, 19.5], [0, 27]].map(([x, y]) => [face < 0 ? x * 0.6 : x, y]), // prettier-ignore
          flank = steps(16, t => [3.2 + 4.6 * Math.abs(t - 0.42) ** 1.4 * 2.2, 26 + t * 36]);
        shape([[-1, 0], ...wing, [-1, 27]], d);
        shape([[-1, 31], ...flank, [-1, H + 2]], d);
        line(wing, c, 0.9);
        line([[-1, 29.5], ...flank], c, 0.9);
        g.restore();
      }
    }),
  sides: ({ c, d }) =>
    folded(() => {
      for (const s of [0, 1]) {
        g.save();
        if (s) (g.translate(48, 0), g.scale(-1, 1));
        const edge = o => steps(20, t => [5.6 + o + 5.2 * (t - 0.5) ** 2 * 3.4 - (t < 0.12 ? (0.12 - t) * 30 : 0), 12 + t * 49]); // prettier-ignore
        shape([[-1, 12], ...edge(0), [-1, H + 1]], c);
        line(edge(1.3), c, 0.55);
        shape([[-1, 12], ...edge(-4.6), [-1, H + 1]], d);
        g.restore();
      }
    }),
  fade({ c, second }) {
    const f = g.createLinearGradient(0, 24, 0, 58);
    f.addColorStop(0, css(second, 0));
    f.addColorStop(1, c);
    g.fillStyle = f;
    g.fillRect(0, 0, W, H);
    // its edge breaks up into diamonds that grow towards the hem
    g.fillStyle = c;
    g.beginPath();
    for (let j = 0; j < 14; j++)
      for (let i = 0; i <= 32; i++) {
        const x = i * 3 + (j % 2) * 1.5,
          y = 27 + j * 2.3,
          r = 0.22 + (j / 13) * 1.35;
        g.moveTo(x, y - r);
        g.lineTo(x + r, y);
        g.lineTo(x, y + r);
        g.lineTo(x - r, y);
        g.closePath();
      }
    g.fill();
  },
  block: ({ c, d }) =>
    folded(() => {
      const edge = o => [[-1, 19.5 + o], [24, 25.5 + o], [49, 19.5 + o]]; // prettier-ignore
      shape([[-1, 0], ...edge(0), [49, 0]], c);
      line(edge(1.9), c, 1);
      line(edge(0.2), d, 0.5);
    }),
  pins({ second }) {
    for (let x = 0; x < W; x += 3) bar(x + 1.25, 0, 0.42, H, css(second, 0.9));
  },
  petals: ({ c, second, shirt }) => strew(i => blossom(i % 3 ? c : css(second, 0.6), css(far(second, 0xf0b429) > 0.5 ? 0xf0b429 : shirt))), // prettier-ignore
  hearts: ({ c, second }) => strew(i => heart(i % 3 ? c : css(second, 0.6))),
  argyle({ c, second, dark }) {
    for (let j = -1; j < 4; j++)
      for (let i = 0; i <= 8; i++) {
        const x = i * 12,
          y = 9 + j * 18;
        shape([[x, y - 9], [x + 6, y], [x, y + 9], [x - 6, y]], (i + j) % 2 ? c : css(second, 0.45)); // prettier-ignore
      }
    g.setLineDash([1.5, 0.9]);
    for (let i = -9; i <= 17; i++) for (const s of [1, -1]) line(steps(1, t => [i * 12 + 6 + s * (t - 0.5) * 48, -9 + t * 72]), css(dark, 0.5), 0.34); // prettier-ignore
    g.setLineDash([]);
  },
  // from the shop of the career
  waves({ c, second }) {
    for (let i = 0; i < 6; i++)
      line(
        wave(120, a => 17 + i * 7.6 + Math.sin(a * 4 + i * 0.7) * 2.3),
        i % 2 ? c : css(second, 0.55),
        1 + i * 0.42,
      );
  },
  tiger: ({ c }) =>
    folded(() => {
      for (let i = 0; i < 7; i++)
        for (const s of [0, 1]) {
          const y = 5 + i * 8 + s * 4,
            long = 13 + ((i * 5 + s * 3) % 4) * 2.2;
          g.save();
          if (s) (g.translate(48, 0), g.scale(-1, 1));
          g.fillStyle = c;
          g.beginPath();
          g.moveTo(-1, y - 2.4);
          g.bezierCurveTo(long * 0.4, y - 2.6, long * 0.7, y + 0.6, long, y + 5);
          g.bezierCurveTo(long * 0.6, y + 2.6, long * 0.35, y + 1.8, -1, y + 1.7);
          g.fill();
          g.restore();
        }
    }),
  checks({ c }) {
    for (let y = 0; y < 10; y++) for (let x = y % 2; x < 16; x += 2) bar(x * 6, y * 6, 6, 6, c);
  },
  stars({ c, second }) {
    round(() => {
      for (const way of [[0, 4, 5, 9, 13], [1, 2, 3], [7, 6, 11, 12], [18, 19, 27, 20]]) line(way.map(i => STREWN[i].slice(0, 2)), css(second, 0.4), 0.35); // prettier-ignore
    });
    strew(() => star(c));
  },
  feathers({ c, d, shirt }) {
    for (let row = 9; row >= -1; row--)
      for (let i = -1; i <= 12; i++) {
        const x = i * 8 + (Math.abs(row) % 2) * 4,
          y = row * 6.6;
        g.fillStyle = row % 2 ? css(shirt) : d;
        g.beginPath();
        g.moveTo(x - 4, y);
        g.bezierCurveTo(x - 4, y + 5, x - 1.6, y + 8.4, x, y + 9.4);
        g.bezierCurveTo(x + 1.6, y + 8.4, x + 4, y + 5, x + 4, y);
        g.fill();
        g.strokeStyle = c;
        g.lineWidth = 0.6;
        g.stroke();
        bar(x - 0.2, y + 1, 0.4, 7.4, c);
      }
  },
};
// where the back is covered by the second colour, so that ink has to be readable on both
const TWO = [
  'sash',
  'split',
  'bolt',
  'argyle',
  'checks',
  'fade',
  'stripes',
  'tiger',
  'waves',
  'block',
  'flame',
  'feathers',
];

// ---- numbers: broad strokes with cut corners, the same on every device
const DIGITS = [
  [[[0.2, 0], [0.8, 0], [1, 0.13], [1, 0.87], [0.8, 1], [0.2, 1], [0, 0.87], [0, 0.13], 0]],
  [[[0.12, 0.2], [0.56, 0.02], [0.56, 1.1]]],
  [[[0, 0.28], [0, 0.13], [0.2, 0], [0.8, 0], [1, 0.13], [1, 0.36], [0, 0.8], [0, 1], [1.1, 1]]],
  [[[0, 0.26], [0, 0.13], [0.2, 0], [0.8, 0], [1, 0.13], [1, 0.37], [0.82, 0.48], [1, 0.6], [1, 0.87], [0.8, 1], [0.2, 1], [0, 0.87], [0, 0.74]], [[0.3, 0.48], [0.86, 0.48]]],
  [[[0.74, 1.1], [0.74, 0.02], [0, 0.7], [1.14, 0.7]]],
  [[[1.05, 0], [0.04, 0], [0.04, 0.42], [0.8, 0.42], [1, 0.55], [1, 0.87], [0.8, 1], [0.2, 1], [0, 0.87], [0, 0.76]]],
  [[[1, 0.24], [1, 0.13], [0.8, 0], [0.2, 0], [0, 0.13], [0, 0.87], [0.2, 1], [0.8, 1], [1, 0.87], [1, 0.57], [0.8, 0.44], [0.02, 0.44]]],
  [[[-0.1, 0], [1, 0], [1, 0.12], [0.4, 1.1]]],
  [[[0.2, 0], [0.8, 0], [1, 0.12], [1, 0.36], [0.82, 0.48], [0.18, 0.48], [0, 0.36], [0, 0.12], 0], [[0.18, 0.48], [0.82, 0.48], [1, 0.6], [1, 0.87], [0.8, 1], [0.2, 1], [0, 0.87], [0, 0.6], 0]],
  [[[0, 0.76], [0, 0.87], [0.2, 1], [0.8, 1], [1, 0.87], [1, 0.13], [0.8, 0], [0.2, 0], [0, 0.13], [0, 0.43], [0.2, 0.56], [0.98, 0.56]]],
]; // prettier-ignore
function number(text, x, y, high, ink, edge) {
  const digits = [...String(text)].filter(d => d >= '0' && d <= '9').map(Number),
    thick = high * 0.2,
    tall = high - thick,
    wide = high * 0.4,
    step = wide + thick * 1.55,
    all = digits.length * step - thick * 0.55;
  for (const [colour, more] of [
    [edge, high * 0.09],
    [ink, 0],
  ])
    // prettier-ignore
    digits.forEach((d, i) => {
      g.save();
      g.translate(x - all / 2 + thick / 2 + i * step, y - tall / 2);
      g.strokeStyle = colour;
      g.lineWidth = thick + more;
      g.lineJoin = 'miter';
      g.miterLimit = 2.2;
      g.lineCap = 'butt';
      for (const way of DIGITS[d]) {
        g.beginPath();
        for (const p of way) p ? g.lineTo(p[0] * wide, p[1] * tall) : g.closePath();
        g.stroke();
      }
      g.restore();
    });
}
// A word no wider than `wide`, its capitals `high`.
function word(text, x, y, high, wide, ink, edge, space = 0.06) {
  const size = high / 0.71;
  g.save();
  g.font = `900 ${size}px ${LETTERS}`;
  g.textBaseline = 'alphabetic';
  const letters = [...text],
    ws = letters.map(c => g.measureText(c).width + size * space),
    all = ws.reduce((a, b) => a + b, 0) - size * space,
    k = Math.min(1, wide / all);
  g.translate(x, y + high / 2);
  g.scale(k, 1);
  for (const over of [0, 1]) {
    let at = -all / 2;
    letters.forEach((c, i) => {
      if (over) ((g.fillStyle = ink), g.fillText(c, at, 0));
      else if (edge)
        ((g.strokeStyle = edge), (g.lineJoin = 'round'), (g.lineWidth = high * 0.17), g.strokeText(c, at, 0));
      at += ws[i];
    });
  }
  g.restore();
}

const kept = new Map();
export function print(k, high = 1024) {
  const name = String(k.name ?? '').toUpperCase(),
    text = String(k.number ?? ''),
    second = k.panel ?? k.second ?? PAPER,
    dark = k.dark ?? mix(k.shirt, 0x141126, 0.55),
    key = [k.shirt, second, dark, k.ink, k.pattern, k.top, k.woman, name, text, k.logo, k.bare, high].join();
  if (kept.has(key)) return kept.get(key);
  if (typeof document === 'undefined') return null; // in the tests
  const canvas = document.createElement('canvas');
  canvas.width = high * 2;
  canvas.height = high;
  g = canvas.getContext('2d');
  g.scale(canvas.width / W, high / H);
  const how = {
    shirt: k.shirt,
    second,
    dark,
    c: css(second),
    d: css(mix(k.shirt, light(k.shirt) > 0.12 ? 0x141126 : 0x8a90a8, 0.3)),
  };
  PATTERNS[k.pattern]?.(how);

  // ink that can be read on all that lies under it, with an edge of the opposite tone
  const under = TWO.includes(k.pattern) ? [k.shirt, second] : [k.shirt],
    worth = i => Math.min(...under.map(u => far(i, u))),
    first = k.ink ?? second,
    ink = worth(first) > 0.75 ? first : worth(PAPER) >= worth(INK) ? PAPER : INK,
    edge = css(light(ink) > 0.45 ? mix(dark, 0x10121c, 0.35) : PAPER);
  if (name) word(name, BACK, 12.4, 5.2, 24.5, css(ink), edge);
  if (text) number(text, BACK, 27.6, 18, css(ink), edge);
  // in front: nothing over a zip or a row of buttons
  const breast = (k.top === 'sleeveless' || k.top === 'dress' ? 7 : 8.6) + (k.woman ? 0.6 : 0),
    high_ = k.woman ? 13.6 : 17.5; // on the flat of the chest
  if (k.logo && k.top !== 'jacket') word(k.logo, FRONT, 21, 4.6, 23, css(ink), edge);
  else {
    if (text) number(text, FRONT - breast, high_, k.woman ? 4.6 : 5.2, css(ink), edge);
    if (k.logo) word(k.logo, FRONT + 9.5, high_, 2.7, 12.5, css(ink), edge);
    else if (!k.bare) at(FRONT + breast, high_, 3.6, 0.42, () => feather(css(ink))); // bare: ordinary clothes, not the club's
  }
  // the top of the sheet stays empty: whatever carries no print looks there
  g.clearRect(0, 0, W, H * 0.012);
  kept.set(key, canvas);
  if (kept.size > 6) kept.delete(kept.keys().next().value);
  return canvas;
}
