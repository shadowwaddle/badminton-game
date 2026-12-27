// Draws a face the way an anime would: big clear eyes, a small nose, clean ink lines and flat colour. The same drawing goes on the head on court
// and on the portraits. Units: the middle of the face is x 0, the crown y 0 and the chin y 40; the eyes sit at x 7.4, y 22.4.
export const hex = (n, a = 1) => `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
export const mix = (a, b, t) =>
  [16, 8, 0].reduce((o, s) => o | (Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t) << s), 0);
export const INK = 0x1d1020;
// The second tone of a two-tone kit: a deeper one, or a paler one where the cloth is nearly black.
export const tone = n => {
  const l = ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255;
  return l < 0.2 ? mix(n, 0xffffff, 0.17) : mix(n, 0x1a0b3a, l > 0.75 ? 0.2 : 0.34);
};
export const tones = skin => ({
  base: skin,
  low: mix(skin, 0xa8405c, 0.3),
  deep: mix(skin, 0x4a1030, 0.6),
  high: mix(skin, 0xfff6e6, 0.45),
  warm: mix(skin, 0xff4a4a, 0.42),
});
const EYE = 22.4;
// how open, how far the outer corner lifts, how high the lid is at the inner corner, how far the lid is flattened
const GAZE = {
  wide: [9.2, 0.4, 0.5, 0],
  bright: [9.8, 0.7, 0.5, 0],
  calm: [7.6, -0.3, 0.46, 0.1],
  fierce: [6.9, 1.5, 0.22, 0.12],
  sly: [5.7, 1.9, 0.26, 0.2],
  narrow: [5, 1, 0.26, 0.3],
  sleepy: [5.2, -0.2, 0.42, 0.5],
};
const BROWS = { heavy: [1.75, 1.2], sharp: [1.3, 2.3], flat: [1.25, 0.1], thin: [0.75, 1.1], split: [1.5, 1.7] };

function eyeOf(k, mood) {
  let [open, tilt, inner, flat] = GAZE[k.gaze] ?? GAZE.calm;
  if (!k.woman) open *= 0.88;
  if (mood === 'surprised') [open, inner, flat] = [Math.max(8.6, open * 1.15), 0.5, 0];
  if (mood === 'angry') [open, tilt, inner] = [Math.min(open, 6.6), tilt + 0.5, 0.16];
  if (mood === 'sad') [tilt, inner] = [-0.8, 0.52];
  return { open, tilt, inner, flat };
}
// a brush stroke: thin, thick, thin
const brush = (g, x0, y0, cx, cy, x1, y1, w, colour = INK, a = 1) => {
  g.beginPath();
  g.moveTo(x0, y0);
  g.quadraticCurveTo(cx, cy - w, x1, y1);
  g.quadraticCurveTo(cx, cy + w, x0, y0);
  g.fillStyle = hex(colour, a);
  g.fill();
};
const oval = (g, x, y, rx, ry, colour) => {
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, 7);
  g.fillStyle = colour;
  g.fill();
};

// Brows are drawn apart from the rest: on a portrait they go over the fringe, so a mood can always be read.
export function drawBrows(g, k, mood = 'neutral') {
  const { open } = eyeOf(k, mood),
    [thick, slope] = BROWS[k.brows] ?? BROWS.sharp,
    w = thick * (k.woman ? 0.72 : 1.1),
    lift = { surprised: -2.1, happy: -1, sad: -0.8, angry: 1.5 }[mood] ?? 0,
    steep = { surprised: 0, happy: 0.1, sad: -2.6, angry: 1.7 }[mood] ?? 0,
    y = EYE - open * 0.5 - 3 + lift,
    out = y - slope - steep,
    colour = mix(k.hair, INK, 0.42),
    t = tones(k.skin);
  for (const s of [-1, 1]) {
    // a little uneven: one brow a touch higher gives a face its opinion
    const up = s > 0 && ['smirk', 'snarl', 'cheeky'].includes(k.mouth) && mood === 'neutral' ? -0.9 : 0;
    g.beginPath();
    g.moveTo(s * 3.1, y - w * 0.35);
    g.lineTo(s * 3.4, y - w * 0.6);
    g.quadraticCurveTo(s * 8.4, out - 0.9 - w * 0.7 + up, s * 13, out + 1.5 + up);
    g.quadraticCurveTo(s * 8.4, out + w * 0.45 + up, s * 3.3, y + w * 0.5);
    g.closePath();
    g.fillStyle = hex(colour);
    g.fill();
    if (k.brows === 'split' && s > 0) {
      g.beginPath();
      g.moveTo(9.7, out - 3);
      g.lineTo(10.7, out - 3);
      g.lineTo(10, out + 2.6);
      g.lineTo(9, out + 2.6);
      g.fillStyle = hex(t.base);
      g.fill();
    }
  }
}

function drawEye(g, k, mood, s, t) {
  const { open, tilt, inner, flat } = eyeOf(k, mood),
    woman = !!k.woman,
    y = EYE,
    a = 3.1,
    b = woman ? 11.9 : 11.6,
    top = y - open * 0.5,
    low = y + open * 0.46;
  g.save();
  g.scale(s, 1);
  const wink = mood === 'happy' && (k.mouth === 'cheeky' || k.gaze === 'sly') && s < 0;
  if ((mood === 'happy' && !['bright', 'sly'].includes(k.gaze) && k.mouth !== 'cheeky') || wink) {
    // shut with a smile
    brush(g, a - 0.1, y + 1.6, 7.5, y - 4.2, b + 0.5, y + 1.2, woman ? 1 : 0.85);
    if (woman) {
      brush(g, b - 0.6, y + 0.2, b + 0.6, y - 0.2, b + 1.8, y - 1, 0.35);
      brush(g, b - 1.5, y - 0.8, b - 0.6, y - 1.3, b + 0.6, y - 2.5, 0.35);
    }
    g.restore();
    return;
  }
  const lid = up => {
    // the edge of the upper lid, from the inner corner to the outer
    g.bezierCurveTo(
      a + 0.7,
      y - open * inner - up,
      5.4 + flat,
      top - 0.4 + flat * 1.2 - up,
      7.9,
      top + flat * 0.6 - up,
    );
    g.quadraticCurveTo(b - 0.9, top + 0.3 + flat * 0.3 - tilt * 0.3 - up * 0.9, b, y - tilt - 0.2 - up * 0.25);
  };
  const shape = () => {
    g.beginPath();
    g.moveTo(a, y + open * 0.1);
    lid(0);
    g.quadraticCurveTo(b - 0.9, low - tilt * 0.25, 8, low);
    g.quadraticCurveTo(4.6, low, a, y + open * 0.1);
    g.closePath();
  };
  shape();
  g.fillStyle = '#fdfbff';
  g.fill();
  g.save();
  g.clip();
  // iris: tall, dark at the top and lit from below
  const c = k.eyes ?? 0x5a2f18,
    small = mood === 'surprised' ? 0.74 : mood === 'angry' ? 0.9 : 1,
    rx = (woman ? 3.4 : 3.05) * small,
    ry = Math.max(3.5, Math.min(4.75, open * 0.52)) * small,
    x = 7.35,
    cy = y + (open < 6 ? 0.1 : -0.25); // tucked under the lid, or it stares
  oval(g, x, cy, rx + 0.32, ry + 0.32, hex(mix(c, INK, 0.78)));
  const f = g.createLinearGradient(0, cy - ry, 0, cy + ry);
  f.addColorStop(0, hex(mix(c, INK, 0.6)));
  f.addColorStop(0.42, hex(c));
  f.addColorStop(1, hex(mix(c, 0xffffff, 0.5)));
  oval(g, x, cy, rx, ry, f);
  g.beginPath(); // a bright ring low in the iris
  g.ellipse(x, cy + ry * 0.12, rx * 0.7, ry * 0.7, 0, 0.35, Math.PI - 0.35);
  g.lineWidth = 0.55;
  g.strokeStyle = hex(mix(c, 0xffffff, 0.72), 0.9);
  g.stroke();
  oval(g, x, cy - ry * 0.05, rx * 0.4, ry * 0.42, hex(mix(c, INK, 0.9)));
  // the lid's shadow
  g.beginPath();
  g.moveTo(a, y + open * 0.1);
  lid(0);
  g.lineWidth = 2.5;
  g.strokeStyle = 'rgba(58,40,104,.36)';
  g.stroke();
  // catchlights: always from the same side, so undo the mirror
  oval(g, x - 1.05 * s, cy - ry * 0.4, 1.05 * small, 1.3 * small, '#fff');
  oval(g, x + 1.15 * s, cy + ry * 0.42, 0.55, 0.62, 'rgba(255,255,255,.92)');
  if (k.gaze === 'bright') oval(g, x - 1.5 * s, cy + ry * 0.35, 0.42, 0.45, 'rgba(255,255,255,.85)');
  if (mood === 'sad') oval(g, x, low - 0.5, 2.4, 0.75, 'rgba(255,255,255,.7)');
  g.restore();
  // lashes: one heavy line that thickens to the outer corner
  const T = woman ? 1.35 : 1.05;
  g.beginPath();
  g.moveTo(a - 0.25, y + open * 0.12 + 0.2);
  lid(T);
  g.lineTo(b + (woman ? 1.7 : 0.75), y - tilt - (woman ? 1.5 : 0.7));
  g.quadraticCurveTo(b + 0.7, y - tilt + 0.5, b - 0.15, y - tilt + 0.9);
  g.quadraticCurveTo(b - 1.2, top + 0.6 + flat * 0.3 - tilt * 0.3, 7.9, top + 0.3 + flat * 0.6);
  g.bezierCurveTo(5.4 + flat, top + flat * 1.2, a + 1, y - open * inner + 0.4, a - 0.25, y + open * 0.12 + 0.2);
  g.closePath();
  g.fillStyle = hex(INK);
  g.fill();
  if (woman) {
    brush(g, b - 0.9, y - tilt - 1.4, b + 0.5, y - tilt - 2, b + 1.6, y - tilt - 3.2, 0.42);
    brush(g, b - 0.2, y - tilt + 0.5, b + 0.8, y - tilt + 0.7, b + 1.7, y - tilt + 0.3, 0.32);
  }
  brush(g, 6.6, low + 0.1, 9.4, low + 0.25, b - 0.1, y - tilt + 1.2, 0.3, INK, 0.8); // lower lashes
  brush(
    g,
    a + 1.4,
    top - T - 0.5 + (0.5 - inner) * 4,
    7.4,
    top - T - 1.7,
    b - 0.4,
    top - T + 0.1 - tilt * 0.4,
    0.17,
    t.deep,
    0.75,
  ); // fold of the lid
  g.restore();
}

// wide: a mouth on a real chin is seen on a curve, so it is drawn wider there
function drawMouth(g, k, mood, t, wide) {
  const y = 34.4,
    woman = !!k.woman,
    W = (woman ? 0.92 : 1.08) * wide,
    dark = 0x641828,
    lip = mix(t.warm, 0xd03a5c, 0.45);
  const kind =
    { happy: k.mouth === 'cheeky' ? 'cheeky' : 'laugh', angry: 'teeth', sad: 'sad', surprised: 'oh' }[mood] ??
    k.mouth ??
    'firm';
  const under = (w = 1.5, d = 2.3) => brush(g, -w, y + d, 0, y + d + 0.35, w, y + d, 0.28, t.deep, 0.5);
  // an open mouth: flat on top, round below
  const open = (w, h, { up = 0.9, fang = false, tongue = true, shut = false } = {}) => {
    const path = () => {
      g.beginPath();
      g.moveTo(-w, y - up);
      g.quadraticCurveTo(0, y + up * 0.7, w, y - up);
      g.bezierCurveTo(w * 0.86, y + h * 0.75, w * 0.45, y + h, 0, y + h);
      g.bezierCurveTo(-w * 0.45, y + h, -w * 0.86, y + h * 0.75, -w, y - up);
      g.closePath();
    };
    path();
    g.fillStyle = shut ? '#fff' : hex(dark);
    g.fill();
    g.save();
    g.clip();
    if (shut) {
      g.lineWidth = 0.28;
      g.strokeStyle = 'rgba(90,60,90,.45)';
      g.beginPath();
      g.moveTo(-w, y + h * 0.3);
      g.quadraticCurveTo(0, y + h * 0.62, w, y + h * 0.3);
      g.stroke();
    } else {
      if (tongue) oval(g, 0, y + h + 0.5, w * 0.62, h * 0.55, '#f27a86');
      g.beginPath(); // top teeth
      g.moveTo(-w, y - up - 0.3);
      g.lineTo(w, y - up - 0.3);
      g.lineTo(w * 0.8, y + h * 0.12);
      g.quadraticCurveTo(0, y + h * 0.5, -w * 0.8, y + h * 0.12);
      g.fillStyle = '#fff';
      g.fill();
    }
    if (fang) {
      g.beginPath();
      g.moveTo(w * 0.36, y - 0.2);
      g.lineTo(w * 0.76, y - 0.5);
      g.lineTo(w * 0.6, y + h * 0.86);
      g.closePath();
      g.fillStyle = '#fff';
      g.fill();
      g.lineWidth = 0.3;
      g.strokeStyle = hex(INK, 0.75);
      g.stroke();
    }
    g.restore();
    path();
    g.lineWidth = 0.6;
    g.lineJoin = 'round';
    g.strokeStyle = hex(INK);
    g.stroke();
    under(w * 0.35, h + 1.3);
  };
  if (kind === 'laugh') open(4.4 * W, 4.1);
  else if (kind === 'grin') open(4.7 * W, 2.7, { up: 1.2, shut: true });
  else if (kind === 'snarl') open(4.5 * W, 3.2, { up: 1.2, fang: true });
  else if (kind === 'teeth') {
    // gritted
    g.beginPath();
    g.moveTo(-3.8 * W, y + 1.7);
    g.quadraticCurveTo(-3.4 * W, y - 0.9, 0, y - 0.8);
    g.quadraticCurveTo(3.4 * W, y - 0.9, 3.8 * W, y + 1.7);
    g.quadraticCurveTo(0, y + 0.9, -3.8 * W, y + 1.7);
    g.closePath();
    g.fillStyle = '#fff';
    g.fill();
    g.lineWidth = 0.6;
    g.strokeStyle = hex(INK);
    g.stroke();
    under(1.4, 2.9);
  } else if (kind === 'oh') {
    oval(g, 0, y + 0.8, 1.9, 2.5, hex(INK));
    oval(g, 0, y + 0.8, 1.45, 2.05, hex(dark));
    oval(g, 0, y + 2.1, 1, 0.8, '#f27a86');
  } else if (kind === 'sad') {
    brush(g, -2.9, y + 1, 0, y - 1.3, 2.9, y + 1, 0.4);
    under(1.2, 2.5);
  } else if (kind === 'smirk') {
    brush(g, -3 * W, y + 0.5, 0.8, y + 1.6, 4.1 * W, y - 1.3, 0.42);
    brush(g, 4.4 * W, y - 2.3, 5.2 * W, y - 1.4, 4.6 * W, y - 0.2, 0.2, t.deep, 0.8);
    under();
  } else if (kind === 'cat') {
    for (const s of [-1, 1]) brush(g, 0, y - 0.6, s * 1.9, y + 2.6, s * 3.5, y - 0.7, 0.36);
    under(1.1, 2.6);
  } else if (kind === 'cheeky') {
    brush(g, -3.7 * W, y - 0.6, 0, y + 1.9, 3.7 * W, y - 0.9, 0.42);
    g.beginPath();
    g.moveTo(0.3, y + 0.5);
    g.bezierCurveTo(0.2, y + 3.6, 3, y + 3.5, 2.7, y);
    g.closePath();
    g.fillStyle = '#f27a86';
    g.fill();
    g.lineWidth = 0.45;
    g.strokeStyle = hex(INK);
    g.stroke();
    brush(g, 1.4, y + 0.7, 1.5, y + 1.3, 1.6, y + 2, 0.14, 0xb03a50);
  } else if (kind === 'pout') {
    brush(g, -2.1, y + 0.6, 0, y - 0.9, 2.1, y + 0.6, 0.4);
    under(1.1, 1.9);
  } else if (kind === 'full') {
    g.beginPath();
    g.moveTo(-3.3, y);
    g.quadraticCurveTo(-1.2, y - 1.5, 0, y - 0.7);
    g.quadraticCurveTo(1.2, y - 1.5, 3.3, y);
    g.quadraticCurveTo(0, y + 3.3, -3.3, y);
    g.fillStyle = hex(lip, 0.85);
    g.fill();
    brush(g, -3.5, y - 0.1, 0, y + 0.7, 3.5, y - 0.1, 0.34);
    oval(g, -0.5, y + 1.15, 0.8, 0.25, 'rgba(255,255,255,.55)');
  } else if (kind === 'smile') {
    brush(g, -3.6 * W, y - 0.8, 0, y + 1.9, 3.6 * W, y - 0.8, 0.42);
    under();
  } else {
    brush(g, -3 * W, y, 0, y + 0.5, 3 * W, y - 0.1, 0.42);
    under();
  }
}

export function drawFace(g, k, mood = 'neutral', { brows = true, wide = 1 } = {}) {
  g.save();
  g.lineCap = g.lineJoin = 'round';
  const t = tones(k.skin),
    woman = !!k.woman,
    old = k.mark === 'lines';

  // ---- warmth in the cheeks
  const rosy = k.mark === 'blush' ? 0.75 : ({ happy: 0.6, sad: 0.35 }[mood] ?? (woman ? 0.34 : 0.12));
  for (const s of [-1, 1]) {
    const f = g.createRadialGradient(s * 10, 0, 0, s * 10, 0, 4.3);
    f.addColorStop(0, hex(t.warm, rosy));
    f.addColorStop(0.5, hex(t.warm, rosy * 0.7));
    f.addColorStop(1, hex(t.warm, 0));
    g.save();
    g.translate(0, 29);
    g.scale(1, 0.62);
    g.fillStyle = f;
    g.fillRect(s * 10 - 5, -5, 10, 10);
    g.restore();
    if (k.mark === 'blush' || (mood === 'happy' && woman))
      for (const d of [-1.7, 0, 1.7])
        brush(g, s * 10 + d + 0.5, 28, s * 10 + d, 29, s * 10 + d - 0.5, 30, 0.2, mix(t.warm, 0xc02040, 0.4), 0.8);
  }

  // ---- nose: hardly there
  const n = 30;
  if (k.nose === 'button') brush(g, -0.8, n - 0.2, 0.1, n + 0.7, 1, n - 0.3, 0.3, t.deep, 0.85);
  else if (k.nose === 'broad') {
    for (const s of [-1, 1]) brush(g, s * 0.8, n + 0.2, s * 1.8, n + 0.5, s * 2.5, n - 0.7, 0.32, t.deep, 0.9);
    brush(g, -1, n + 0.7, 0, n + 1.3, 1, n + 0.7, 0.35, t.low);
  } else {
    // one flat shadow to the side of the bridge
    const long = k.nose === 'hooked' ? 6.6 : 3.4;
    g.beginPath();
    g.moveTo(0.3, n - long);
    g.quadraticCurveTo(k.nose === 'hooked' ? 1.8 : 1, n - long * 0.45, 1.75, n - 0.1);
    g.quadraticCurveTo(0.9, n + 0.7, -0.3, n + 0.4);
    g.quadraticCurveTo(0.8, n - 0.4, 0.3, n - long);
    g.fillStyle = hex(t.low);
    g.fill();
    brush(g, -0.6, n + 0.25, 0.4, n + 0.85, 1.7, n - 0.1, 0.24, t.deep, 0.9);
  }
  oval(g, -0.35, n - 1.3, 0.36, 0.5, hex(t.high, 0.8));

  // ---- marks that lie under the eyes and brows
  if (k.mark === 'freckles')
    for (const s of [-1, 1])
      for (const [x, y] of [
        [6, 28.2],
        [7.8, 29.3],
        [9.6, 28.1],
        [11.2, 29.2],
        [8.6, 30.6],
        [6.7, 30.3],
      ])
        oval(g, s * x, y, 0.32, 0.3, hex(t.deep, 0.75));
  if (k.mark === 'mole') oval(g, 8.3, 30.6, 0.48, 0.48, hex(INK, 0.9));
  if (k.mark === 'paint')
    for (const s of [-1, 1])
      for (const [y, x0, x1] of [
        [28.2, 6, 13.4],
        [30.6, 7, 12.8],
      ]) {
        g.beginPath();
        g.moveTo(s * x0, y);
        g.lineTo(s * x1, y - 1);
        g.lineTo(s * (x1 - 0.2), y + 0.4);
        g.lineTo(s * (x0 + 0.3), y + 1.3);
        g.closePath();
        g.fillStyle = hex(k.band ?? 0xd23b34);
        g.fill();
      }

  // ---- beard, flat and tidy
  const beard = k.beard ?? 'none',
    hair = mix(k.hair, INK, 0.22),
    fill = (pts, a = 1) => {
      g.beginPath();
      pts.forEach((p, i) => (i ? g.quadraticCurveTo(...p) : g.moveTo(...p)));
      g.closePath();
      g.fillStyle = hex(hair, a);
      g.fill();
    };
  const sides = (a, inner) => {
    for (const s of [-1, 1])
      fill(
        [
          [s * 18, 21],
          [s * 14.6, 21, s * 14.4, 25],
          [s * 13.6, 30, s * inner, 34],
          [s * (inner - 1), 38, s * inner, 44],
          [s * 18, 44, s * 18, 21],
        ],
        a,
      );
  };
  if (beard === 'stubble') {
    sides(0.2, 8);
    fill(
      [
        [-9, 37.4],
        [0, 36.4, 9, 37.4],
        [9, 45, 0, 45],
        [-9, 45, -9, 37.4],
      ],
      0.2,
    );
    fill(
      [
        [-4, 33],
        [0, 30.6, 4, 33],
        [0, 32.4, -4, 33],
      ],
      0.2,
    );
  }
  if (beard === 'chops') sides(1, 11.6);
  if (beard === 'full') {
    sides(1, 7);
    fill([
      [-8, 36.6],
      [0, 38.8, 8, 36.6],
      [9, 46, 0, 46],
      [-9, 46, -8, 36.6],
    ]);
  }
  if (beard === 'goatee')
    fill([
      [-2.7, 37.8],
      [0, 37, 2.7, 37.8],
      [2.4, 41.5, 0, 42.6],
      [-2.4, 41.5, -2.7, 37.8],
    ]);
  if (['moustache', 'goatee', 'full'].includes(beard))
    for (const s of [-1, 1])
      fill([
        [0, 31.9],
        [s * 3, 31.2, s * 5.6, 34.6],
        [s * 3, 33.6, 0, 33.3],
        [0, 32.6, 0, 31.9],
      ]);

  drawMouth(g, k, mood, t, wide);
  for (const s of [-1, 1]) drawEye(g, k, mood, s, t);
  if (old)
    for (const s of [-1, 1]) {
      brush(g, s * 4.6, 28.4, s * 6.2, 30.4, s * 6.4, 33.2, 0.22, t.deep, 0.75);
      brush(g, s * 4.4, 27.6, s * 7, 28.6, s * 9.6, 27.8, 0.16, t.deep, 0.6);
    }

  // ---- marks on top
  if (k.mark === 'scar') {
    g.lineWidth = 1.15;
    g.strokeStyle = hex(mix(t.warm, t.high, 0.4));
    g.beginPath();
    g.moveTo(9, 12.5);
    g.quadraticCurveTo(10.6, 21, 9.6, 31);
    g.stroke();
    brush(g, 9.6, 12.4, 11.3, 21, 10, 31, 0.2, t.deep, 0.8);
  }
  if (k.mark === 'plaster') {
    g.save();
    g.translate(0.2, 27.7);
    g.rotate(-0.1);
    g.beginPath();
    g.roundRect(-4.3, -1.35, 8.6, 2.7, 1.2);
    g.fillStyle = '#f6d9a8';
    g.fill();
    g.lineWidth = 0.32;
    g.strokeStyle = hex(INK, 0.8);
    g.stroke();
    g.fillStyle = '#e3b377';
    g.fillRect(-1.4, -1.15, 2.8, 2.3);
    g.restore();
  }
  if (mood === 'surprised' || mood === 'sad') {
    // a bead of sweat
    g.beginPath();
    g.moveTo(13.6, 14);
    g.bezierCurveTo(16.2, 18, 15, 19.6, 13.6, 19.6);
    g.bezierCurveTo(12.2, 19.6, 11.2, 18, 13.6, 14);
    g.fillStyle = '#bfe9ff';
    g.fill();
    g.lineWidth = 0.35;
    g.strokeStyle = '#3c6d96';
    g.stroke();
  }
  if (brows) drawBrows(g, k, mood);
  g.restore();
}
