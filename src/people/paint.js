// What is drawn on the skin: lips, brows, beard and marks on the face, socks and sleeves on arms and legs. One sheet for each person, laid out by
// tools/people/bodies.py: the face unrolled in the upper three quarters, under it three strips along the legs, the left arm and the right arm.
// Everything is measured in metres on the face itself, x from the nose outwards and y up from the eyes, so it sits where this face has it.
const WIDE = 0.34,
  TOP = 0.085;
export const mix = (a, b, t) =>
  [16, 8, 0].reduce((o, s) => o | (Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t) << s), 0);
export const luma = n => ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255;
const times = (n, r, g, b) =>
    (Math.round((n >> 16) * r) << 16) | (Math.round(((n >> 8) & 255) * g) << 8) | Math.round((n & 255) * b),
  css = (n, a = 1) => `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;

// tones that belong to a skin
export function tones(skin) {
  const l = luma(skin),
    dark = 1 - Math.min(1, Math.max(0, (l - 0.25) / 0.5));
  return {
    line: times(skin, 0.24, 0.13, 0.12), // the thinnest ink
    fold: times(skin, 0.5, 0.36, 0.33),
    lip: mix(times(skin, 0.86, 0.6, 0.6), dark > 0.5 ? 0x9a4e4a : 0xc4645a, 0.45),
    warm: mix(skin, dark > 0.5 ? 0xa0402a : 0xdc6450, 0.5),
    pale: mix(skin, 0xfff3e4, 0.5),
  };
}
// hair on the face: never lighter than looks natural against the skin
export function browTone(k) {
  const c = mix(k.hair, 0x1a0c0c, luma(k.hair) > 0.55 ? 0.55 : 0.62);
  return luma(c) > luma(k.skin) - 0.12 ? mix(c, 0x24130f, 0.62) : c;
}

const lerp = (a, b, t) => a + (b - a) * t,
  part = (line, t) => {
    // a place along a line of points, from 0 to 1
    const x = Math.max(0, Math.min(1, t)) * (line.length - 1),
      i = Math.min(line.length - 2, Math.floor(x));
    return [lerp(line[i][0], line[i + 1][0], x - i), lerp(line[i][1], line[i + 1][1], x - i)];
  };
function smooth(g, pts, start = true) {
  if (start) g.moveTo(...pts[0]);
  else g.lineTo(...pts[0]);
  for (let i = 1; i < pts.length - 1; i++)
    g.quadraticCurveTo(...pts[i], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
  g.lineTo(...pts.at(-1));
}
// A brush stroke along points: wide(t) says how wide from 0 to 1.
function brush(g, pts, wide, colour, a = 1, n = 28) {
  const up = [],
    down = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      p = curve(pts, t),
      q = curve(pts, Math.min(1, t + 0.02)),
      o = curve(pts, Math.max(0, t - 0.02)),
      d = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1,
      w = wide(t) / 2,
      nx = (-(q[1] - o[1]) / d) * w,
      ny = ((q[0] - o[0]) / d) * w;
    up.push([p[0] + nx, p[1] + ny]);
    down.unshift([p[0] - nx, p[1] - ny]);
  }
  g.beginPath();
  for (const [i, p] of [...up, ...down].entries()) i ? g.lineTo(...p) : g.moveTo(...p);
  g.closePath();
  g.fillStyle = css(colour, a);
  g.fill();
}
// smooth through all the points
function curve(p, t) {
  const x = t * (p.length - 1),
    i = Math.min(p.length - 2, Math.floor(x)),
    u = x - i,
    a = p[i - 1] ?? [2 * p[0][0] - p[1][0], 2 * p[0][1] - p[1][1]],
    b = p[i],
    c = p[i + 1],
    d = p[i + 2] ?? [2 * c[0] - b[0], 2 * c[1] - b[1]];
  return [0, 1].map(
    k =>
      0.5 *
      (2 * b[k] +
        (c[k] - a[k]) * u +
        (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u +
        (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3),
  );
}
const both = (g, f) => {
  for (const s of [1, -1]) {
    g.save();
    g.scale(s, 1);
    f(s);
    g.restore();
  }
};
const swell = t => Math.sin(Math.PI * Math.min(1, Math.max(0, t))) ** 0.7;
function glow(g, x, y, rx, ry, colour, a) {
  g.save();
  g.translate(x, y);
  g.scale(rx, ry);
  const f = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  f.addColorStop(0, css(colour, a));
  f.addColorStop(0.45, css(colour, a * 0.62));
  f.addColorStop(1, css(colour, 0));
  g.fillStyle = f;
  g.fillRect(-1, -1, 2, 2);
  g.restore();
}

// [height at the nose, at a quarter, at the peak, at the end (metres above the eye), how thick]
const BROWS = {
  heavy: [0.0148, 0.0168, 0.0192, 0.0156, 0.0052],
  sharp: [0.0144, 0.0172, 0.0212, 0.0164, 0.0038],
  flat: [0.0156, 0.0166, 0.0174, 0.0152, 0.0042],
  soft: [0.0164, 0.0184, 0.0198, 0.0156, 0.0036],
  thin: [0.0152, 0.0182, 0.0208, 0.0152, 0.0026],
  split: [0.0144, 0.0172, 0.0212, 0.0164, 0.0041],
};
function brows(g, k, D, mood) {
  const [a, b, c, d, thick] = BROWS[k.brows] ?? BROWS.sharp,
    ex = (D.hi[0][0] + D.hi.at(-1)[0]) / 2,
    w = thick * (k.woman ? 1 : 1.25),
    drop = k.woman ? 0.0014 : 0.0002,
    [i, o] = { angry: [-0.0045, 0.0012], sad: [0.004, -0.002], surprised: [0.008, 0.0055], happy: [0.0015, 0.001] }[
      mood
    ] ??
      {
        cheerful: [0.002, 0.0018],
        determined: [-0.0024, 0.0006],
        cool: [-0.0014, -0.0012],
        shy: [0.0034, -0.0014],
        dreamy: [0.0026, 0.0012],
        curious: [0.0046, 0.0036],
      }[k.air] ?? [0, 0],
    pts = [
      [ex - 0.0172 + (k.woman ? 0.0012 : 0), a + i],
      [ex - 0.0055, b + i * 0.5],
      [ex + 0.0085, c + o],
      [ex + 0.0205, d + o],
    ].map(([x, y]) => [x, y + drop]),
    colour = browTone(k),
    wide = t =>
      w * (t < 0.03 ? 0.82 + t * 6 : t < 0.45 ? lerp(1, 1.08, t / 0.45) : lerp(1.08, 0.05, ((t - 0.45) / 0.55) ** 1.3));
  both(g, s => {
    if (k.brows === 'split' && s > 0) {
      // a gap in the left one, two thirds along
      g.beginPath();
      g.rect(-0.1, -0.1, ex + 0.0068 + 0.1, 0.2);
      g.save();
      g.clip();
      brush(g, pts, wide, colour);
      g.restore();
      g.save();
      g.beginPath();
      g.moveTo(ex + 0.0096, -0.1);
      g.lineTo(ex + 0.0112, 0.1);
      g.lineTo(ex + 0.1, 0.1);
      g.lineTo(ex + 0.1, -0.1);
      g.clip();
      brush(g, pts, wide, colour);
      g.restore();
    } else brush(g, pts, wide, colour);
  });
}

function beard(g, k, D, low) {
  const kind = k.beard ?? 'none';
  if (kind === 'none') return;
  const colour = mix(browTone(k), k.hair, 0.35),
    mouth = D.seam[10][1],
    top = D.lipTop[10][1],
    bottom = D.lipLow[10][1],
    w = D.seam.at(-1)[0],
    under = low - 0.009, // on, round the chin
    base = D.tip[1] - 0.0115;
  const fill = (f, a = 1, c = colour) => {
    g.beginPath();
    f();
    g.closePath();
    g.fillStyle = css(c, a);
    g.fill();
  };
  // Down from the ear, along the cheek to the corner of the mouth and round it. Half a face; `cheek` is how far up it grows.
  const jaw = (cheek, inner) => {
    g.moveTo(0.12, 0.012);
    g.lineTo(0.109, -0.008);
    g.quadraticCurveTo(0.104, cheek + 0.012, 0.084, cheek + 0.001);
    g.quadraticCurveTo(0.055, cheek - 0.004, inner, mouth + 0.004);
  };
  const stache = (a = 1, droop = 0.004, c = colour) =>
    both(g, () =>
      fill(
        () => {
          g.moveTo(0, base + 0.0005);
          g.bezierCurveTo(0.007, base + 0.002, 0.014, base - 0.004, w + 0.0035, mouth - droop);
          g.quadraticCurveTo(w - 0.003, mouth + 0.0025, 0.009, top + 0.0015);
          g.quadraticCurveTo(0.003, top + 0.002, 0, top + 0.001);
        },
        a,
        c,
      ),
    );
  const chin = (a = 1, c = colour, wide = 0.0165) =>
    both(g, () =>
      fill(
        () => {
          g.moveTo(0, bottom - 0.0045);
          g.lineTo(0.0045, bottom - 0.0045);
          g.quadraticCurveTo(0.0075, bottom - 0.009, wide - 0.003, bottom - 0.0085);
          g.quadraticCurveTo(wide + 0.0035, bottom - 0.02, wide - 0.002, low + 0.002);
          g.quadraticCurveTo(0.009, under + 0.008, 0, under + 0.008);
        },
        a,
        c,
      ),
    );
  if (kind === 'stubble') {
    // drawn small and enlarged, which makes it soft everywhere
    const to = g,
      c = document.createElement('canvas');
    c.width = c.height = 56;
    g = c.getContext('2d');
    g.setTransform(56 / WIDE, 0, 0, -56 / WIDE, 28, (TOP / WIDE) * 56);
    both(g, () =>
      fill(
        () => {
          jaw(-0.05, w + 0.014);
          g.quadraticCurveTo(w + 0.004, base, 0, base - 0.003);
          g.lineTo(0, under);
          g.lineTo(0.075, under + 0.014);
          g.lineTo(0.12, -0.058);
        },
        1,
        mix(k.skin, times(k.hair, 0.4, 0.42, 0.5), 0.8),
      ),
    );
    to.save();
    to.globalAlpha = 0.3;
    to.imageSmoothingQuality = 'high';
    to.transform(1, 0, 0, -1, 0, 0);
    to.drawImage(c, -WIDE / 2, -TOP, WIDE, WIDE);
    to.restore();
    return;
  }
  if (kind === 'moustache') return stache(1, 0.0055);
  if (kind === 'goatee') {
    stache(1, 0.007);
    chin();
    both(g, () =>
      brush(
        g,
        [
          [w + 0.0015, mouth - 0.002],
          [w + 0.0035, mouth - 0.016],
          [0.0135, bottom - 0.012],
        ],
        () => 0.0055,
        colour,
      ),
    );
    return;
  }
  if (kind === 'chops') {
    both(g, () =>
      fill(() => {
        g.moveTo(0.12, 0.014);
        g.lineTo(0.107, 0.01);
        g.quadraticCurveTo(0.103, -0.028, 0.072, mouth + 0.012);
        g.quadraticCurveTo(0.05, mouth + 0.002, 0.052, mouth - 0.02);
        g.quadraticCurveTo(0.09, low + 0.012, 0.118, -0.056);
      }),
    );
    return;
  }
  // full
  both(g, () =>
    fill(() => {
      jaw(-0.046, w + 0.0145);
      g.quadraticCurveTo(w + 0.006, base + 0.001, 0, base + 0.0005);
      g.lineTo(0, top + 0.0012);
      g.quadraticCurveTo(0.01, top + 0.002, w - 0.0005, mouth + 0.0015);
      g.quadraticCurveTo(w + 0.002, mouth - 0.008, 0.008, bottom - 0.0032);
      g.lineTo(0, bottom - 0.0036);
      g.lineTo(0, under);
      g.quadraticCurveTo(0.045, under + 0.003, 0.082, under + 0.014);
      g.quadraticCurveTo(0.112, -0.07, 0.12, -0.05);
    }),
  );
  // a few strokes in it, and skin under the lower lip
  both(g, () => {
    for (let i = 0; i < 9; i++) {
      const x = 0.012 + i * 0.0105;
      brush(
        g,
        [
          [x, lerp(bottom - 0.013, -0.052, (i / 9) ** 0.8)],
          [x + 0.001, lerp(low + 0.004, -0.068, i / 9)],
        ],
        t => 0.0011 * swell(t),
        times(colour, 0.6, 0.6, 0.62),
        0.8,
        6,
      );
    }
  });
}

function mouths(g, k, D, mood, t) {
  const kind =
      {
        happy: ['laugh', 'grin', 'cheeky', 'snarl'].includes(k.mouth) ? k.mouth : 'grin',
        surprised: 'oh',
        angry: k.mouth === 'snarl' ? 'snarl' : 'firm',
        sad: 'firm',
      }[mood] ??
      k.mouth ??
      'firm',
    { seam } = D,
    w = seam.at(-1)[0],
    y = seam[10][1],
    big = ['full', 'bow'].includes(k.mouth) ? 1 : 0.85,
    round = p => seam.map((_, i) => 1 - Math.abs(i / 10 - 1) ** p), // lips run out to the corners, as drawn lips do
    lipTop = round(1.5).map((r, i) => [seam[i][0] * 0.97, seam[i][1] + (D.lipTop[10][1] - y) * big * (r + (Math.abs(i - 10) === 3 ? 0.12 : 0))]), // prettier-ignore
    lipLow = round(2.4).map((r, i) => [seam[i][0] * 0.97, seam[i][1] - (y - D.lipLow[10][1]) * big * 0.88 * r]),
    ink = times(t.lip, 0.26, 0.16, 0.18),
    colour = mix(k.skin, t.lip, ['full', 'bow'].includes(k.mouth) ? 0.8 : k.woman ? 0.55 : 0.3);
  const lips = (up = 0, down = 0) => {
    // up, down: how far they are parted
    g.beginPath();
    smooth(
      g,
      lipTop.map(([x, v], i) => [x, v + up * swell(i / 20) * 0.6]),
    );
    smooth(
      g,
      [...lipLow].reverse().map(([x, v], i) => [x, v - down * swell(i / 20)]),
      false,
    );
    g.closePath();
    g.fillStyle = css(colour);
    g.fill();
    // the shadow under the lower lip, as one short line
    const under = lipLow[10][1] - down - 0.0034;
    brush(g, [[-0.0058, under + 0.0004], [0, under - 0.0004], [0.0058, under + 0.0004]], u => 0.00095 * swell(u), ink, 0.75, 8); // prettier-ignore
  };
  const line = (from = 0, to = 1, wide = 0.0017, bend = p => p) =>
    brush(
      g,
      Array.from({ length: 15 }, (_, i) => bend(part(seam, lerp(from, to, i / 14)), lerp(from, to, i / 14))),
      u =>
        wide *
        (0.45 + 0.75 * Math.abs(Math.cos(u * Math.PI * 1.5 - Math.PI * 0.75)) ** 0.7) *
        Math.min(1, Math.min(u, 1 - u) * 9 + 0.2),
      ink,
    );
  const corners = (a = 0.8) =>
    both(g, () =>
      brush(
        g,
        [
          [w - 0.0034, y + 0.0006],
          [w - 0.0012, y + 0.0002],
          [w - 0.0002, y - 0.0016],
        ],
        u => 0.0011 * swell(u),
        ink,
        a * 0.7,
        8,
      ),
    );
  // an open mouth between the lips. h: how far, teeth: how much of it they fill
  const open = (h, wide, teeth, tongue) => {
    const up = i => part(seam, 0.5 + (i - 0.5) * wide),
      shape = () => {
        g.beginPath();
        const n = 14,
          a = Array.from({ length: n + 1 }, (_, i) => up(i / n)),
          b = a.map(([x, v], i) => [x, v - h * swell(i / n) ** 0.85]).reverse();
        smooth(
          g,
          a.map(([x, v], i) => [x, v + h * 0.12 * swell(i / n)]),
        );
        smooth(g, b, false);
        g.closePath();
      };
    shape();
    g.fillStyle = css(teeth >= 1 ? 0xf4efe9 : 0x4c1620);
    g.fill();
    g.save();
    g.clip();
    if (teeth < 1) {
      if (tongue) glow(g, 0, y - h * 1.05, w * 0.7, h * 0.62, 0xd4666a, 1);
      g.fillStyle = css(0xf6f1ec);
      g.beginPath();
      const a = Array.from({ length: 11 }, (_, i) => up(i / 10));
      smooth(
        g,
        a.map(([x, v]) => [x, v + 0.004]),
      );
      smooth(g, a.map(([x, v], i) => [x * 0.94, v - h * teeth * swell(i / 10)]).reverse(), false);
      g.fill();
    } else {
      // where the rows meet
      brush(g, Array.from({ length: 9 }, (_, i) => { const p = up(i / 8); return [p[0], p[1] - h * 0.56 * swell(i / 8)]; }), () => 0.00055, 0xa58f8c, 0.9); // prettier-ignore
    }
    g.restore();
    shape();
    g.lineWidth = 0.0011;
    g.strokeStyle = css(ink);
    g.stroke();
  };
  if (kind === 'grin') {
    lips(0.0016, 0.0022);
    open(0.0052, 0.86, 1);
    corners();
  } else if (kind === 'laugh') {
    lips(0.0022, 0.0062);
    open(0.0112, 0.84, 0.36, true);
    corners();
  } else if (kind === 'snarl') {
    lips(0.0016, 0.002);
    open(0.0046, 0.84, 0.4);
    // one tooth longer than the rest
    g.beginPath();
    g.moveTo(w * 0.4, y + 0.0002);
    g.lineTo(w * 0.66, y + 0.0002);
    g.lineTo(w * 0.53, y - 0.0052);
    g.closePath();
    g.fillStyle = css(0xfaf6f1);
    g.fill();
    g.lineWidth = 0.0004;
    g.strokeStyle = css(ink, 0.7);
    g.stroke();
    corners();
  } else if (kind === 'oh') {
    lips(0.0018, 0.004);
    open(0.0092, 0.56, 0.16);
  } else if (kind === 'cat') {
    lips();
    line(0.02, 0.98, 0.0015, ([x, v]) => {
      const u = Math.abs(x / w);
      return [x, v + 0.0014 - 0.0034 * Math.sin(Math.PI * Math.min(1, u * 1.15)) + 0.0028 * Math.max(0, u - 0.8) * 5];
    });
    corners(1);
  } else if (kind === 'cheeky') {
    lips();
    line();
    // the tip of a tongue in one corner
    g.beginPath();
    g.moveTo(w * 0.18, y);
    g.bezierCurveTo(w * 0.18, y - 0.0088, w * 0.72, y - 0.0088, w * 0.72, y + 0.0004);
    g.closePath();
    g.fillStyle = css(0xd9696c);
    g.fill();
    g.lineWidth = 0.0009;
    g.strokeStyle = css(ink);
    g.stroke();
    corners();
  } else {
    lips();
    line();
    if (kind === 'smile') corners(0.9);
    if (kind === 'smirk') {
      g.save();
      brush(g, [[w - 0.0026, y + 0.0022], [w - 0.0002, y + 0.001], [w - 0.0004, y - 0.0018]], u => 0.0013 * swell(u), ink, 0.8, 8); // prettier-ignore
      g.restore();
    }
  }
  if (mood === 'angry' && kind === 'firm') corners(0.5);
}

function marks(g, k, D, t) {
  const ex = (D.hi[0][0] + D.hi.at(-1)[0]) / 2,
    tip = D.tip[1];
  if (k.mark === 'freckles') {
    let seed = 5;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 46; i++) {
      const a = rnd() * 2 - 1,
        x = a * 0.042,
        y = tip + 0.012 + (rnd() - 0.5) * 0.024 - Math.abs(a) * 0.004;
      g.beginPath();
      g.ellipse(x, y, 0.0006 + rnd() * 0.0006, 0.0006 + rnd() * 0.0004, 0, 0, 7);
      g.fillStyle = css(t.fold, 0.5 + rnd() * 0.25);
      g.fill();
    }
  }
  if (k.mark === 'mole') {
    g.beginPath();
    g.ellipse(ex + 0.001, D.seam[10][1] + 0.0165, 0.00125, 0.0012, 0, 0, 7);
    g.fillStyle = css(t.line);
    g.fill();
  }
  if (k.mark === 'paint')
    both(g, () => {
      for (const [y, a, b] of [
        [-0.0225, 0.022, 0.058],
        [-0.0325, 0.026, 0.054],
      ]) {
        // prettier-ignore
        brush(g, [[a, y], [(a + b) / 2, y + 0.0012], [b, y + 0.005]], u => 0.0052 * (0.6 + 0.4 * swell(u)), k.band ?? 0xd23b34); // prettier-ignore
      }
    });
  if (k.mark === 'scar') {
    const s = [[ex + 0.0075, 0.034], [ex + 0.0125, 0.012], [ex + 0.012, -0.012], [ex + 0.0075, -0.036]]; // prettier-ignore
    g.save();
    // it passes over the eye without touching it
    g.beginPath();
    g.rect(0, 0.0095, 0.1, 0.1);
    g.rect(0, -0.1, 0.1, 0.0925);
    g.clip();
    brush(g, s, u => 0.0044 * swell(u), mix(t.pale, t.warm, 0.35));
    brush(g, s.map(([x, y]) => [x + 0.0013, y]), u => 0.0008 * swell(u), t.fold, 0.85); // prettier-ignore
    g.restore();
  }
  if (k.mark === 'plaster') {
    g.save();
    g.translate(0.001, tip + 0.0135);
    g.rotate(0.1);
    g.beginPath();
    g.roundRect(-0.0195, -0.0052, 0.039, 0.0104, 0.0046);
    g.fillStyle = css(0xecca9c);
    g.fill();
    g.fillStyle = css(0xd9ae7a);
    g.fillRect(-0.0062, -0.0046, 0.0124, 0.0092);
    g.beginPath();
    g.roundRect(-0.0195, -0.0052, 0.039, 0.0104, 0.0046);
    g.lineWidth = 0.0008;
    g.strokeStyle = css(0x5a3a28, 0.9);
    g.stroke();
    g.restore();
  }
  if (k.mark === 'lines')
    both(g, () => {
      const w = D.seam.at(-1)[0],
        y = D.seam[10][1],
        W = D.wing,
        thin = (pts, wide, a) => brush(g, pts, u => wide * swell(u), t.fold, a);
      thin([[W[0] + 0.003, W[1] - 0.001], [W[0] + 0.0095, W[1] - 0.012], [w + 0.0085, y - 0.002]], 0.0014, 0.85); // prettier-ignore
      thin([[ex - 0.011, -0.0105], [ex, -0.0145], [ex + 0.013, -0.012]], 0.0012, 0.8); // prettier-ignore
      const o = D.hi.at(-1);
      for (const d of [-1, 0, 1]) thin([[o[0] + 0.005, o[1] + d * 0.002], [o[0] + 0.014, o[1] + d * 0.0058 - 0.001]], 0.0009, 0.7); // prettier-ignore
      for (const q of [0.038, 0.047]) thin([[-0.001, q], [0.018, q + 0.0012], [0.034, q - 0.002]], 0.001, 0.55); // prettier-ignore
    });
}

// Hair does not end like a cap: at the temple it comes down before the ear, and round it. The hair itself lies over the rest.
function sides(g, k) {
  const shaved = ['mohawk', 'fade', 'buzz'].includes(k.hairStyle),
    end = k.woman ? -0.004 : shaved ? -0.01 : -0.02,
    grey = Math.round(luma(k.hair) * 255) * 0x10101,
    colour = mix(mix(k.hair, grey, 0.24), 0x0c0810, 0.14);
  g.save();
  g.globalAlpha = shaved ? 0.6 : 1;
  g.beginPath();
  smooth(g, [[0.096, 0.09], [0.102, 0.05], [0.106, 0.024], [0.111, end + 0.012], [0.1165, end], [0.122, end + 0.01], [0.125, 0.012], [0.133, 0.024], [0.148, 0.026], [0.162, 0.012], [0.175, 0]]); // prettier-ignore
  g.lineTo(0.175, 0.09);
  g.closePath();
  g.fillStyle = css(colour);
  g.fill();
  for (const [x, y, long] of [[0.104, 0.03, 0.016], [0.1085, 0.016, 0.018], [0.113, 0.004, 0.018], [0.118, 0, 0.014]]) // prettier-ignore
    brush(g, [[x - 0.001, y + 0.02], [x, y], [x + 0.0022, Math.max(end - 0.004, y - long)]], u => 0.0042 * (1 - u) + 0.0002, colour, 1, 10); // prettier-ignore
  g.restore();
}
// One short line of ink under the cheekbone: only for hard faces and older ones, it adds years.
function cheek(g, k, D, t) {
  const hard = k.mark === 'lines' ? 1 : ({ square: 0.7, sharp: 0.7, long: 0.6 }[k.jaw] ?? 0);
  if (!hard) return;
  const ink = mix(t.line, 0x120a0c, 0.35),
    ex = (D.hi[0][0] + D.hi.at(-1)[0]) / 2;
  brush(g, [[ex + 0.047, -0.027], [ex + 0.038, -0.037], [ex + 0.0315, -0.049]], u => 0.001 * hard * (1 - u) ** 0.6, ink, k.woman ? 0.35 : 0.6, 14); // prettier-ignore
}
// The nose is hardly drawn: the shadow under its tip, two nostrils, and a touch of light. Older and broader ones have wings.
function nose(g, k, D, t) {
  const [, tip] = D.tip,
    w = D.wing[0] * (k.nose === 'broad' ? 0.74 : k.woman ? 0.54 : 0.6),
    low = D.nostril[0][1] - 0.0008,
    ink = mix(t.line, t.warm, 0.2);
  glow(g, 0, tip + 0.002, 0.0115, 0.01, t.warm, 0.3);
  brush(g, [[-w * 0.5, low - 0.0002], [-w * 0.2, low - 0.0016], [0, low - 0.0022], [w * 0.2, low - 0.0016], [w * 0.5, low - 0.0002]], u => 0.00105 * swell(u), ink, 0.85, 20); // prettier-ignore
  both(g, () => brush(g, [[w * 0.38, low + 0.0008], [w * 0.62, low + 0.0014], [w * 0.8, low + 0.0008]], u => 0.0013 * swell(u), ink, 0.8, 10)); // prettier-ignore
  if (k.nose === 'broad' || k.nose === 'hooked' || k.mark === 'lines')
    both(g, () => brush(g, [[w * 0.86, low + 0.001], [w * 1.03, tip], [w * 0.92, tip + 0.0055]], u => 0.001 * swell(u), ink, 0.7, 12)); // prettier-ignore
  glow(g, 0.0012, tip + 0.0055, 0.0028, 0.0034, t.pale, 0.55);
}
function ears(g, t) {
  glow(g, 0.1405, -0.011, 0.0085, 0.015, t.line, 0.55);
  brush(g, [[0.1315, -0.002], [0.136, 0.0105], [0.146, 0.0135], [0.1535, 0.004], [0.1535, -0.013], [0.147, -0.027]], u => 0.0013 * swell(0.08 + u * 0.9), t.line, 0.8); // prettier-ignore
  brush(
    g,
    [
      [0.143, 0.003],
      [0.1475, -0.004],
      [0.1455, -0.017],
    ],
    u => 0.001 * swell(u),
    t.line,
    0.6,
    12,
  );
  brush(
    g,
    [
      [0.1285, 0.004],
      [0.13, -0.012],
      [0.1285, -0.034],
    ],
    u => 0.0011 * swell(u),
    t.line,
    0.7,
    12,
  );
}

export function paintFace(g, k, D, low, mood = 'neutral') {
  const t = tones(k.skin),
    ex = (D.hi[0][0] + D.hi.at(-1)[0]) / 2,
    tip = D.tip[1],
    red =
      k.mark === 'blush'
        ? 0.75
        : ({ happy: 0.42, sad: 0.3 }[mood] ?? { shy: 0.6, cheerful: 0.42 }[k.air] ?? (k.woman ? 0.34 : 0.24));
  g.lineCap = g.lineJoin = 'round';
  // warm where blood is near the skin, cool and dark round the eyes
  both(g, () => {
    glow(g, ex + 0.012, tip + 0.003, 0.028, 0.017, t.warm, red);
    glow(g, 0.122, -0.012, 0.02, 0.03, t.warm, 0.3); // ears
    glow(
      g,
      ex,
      -0.001,
      0.02,
      0.0135,
      times(k.skin, 0.62, 0.46, 0.46),
      (k.mark === 'lines' ? 0.3 : 0.12) + (k.gaze === 'sleepy' ? 0.08 : 0),
    );
    if (k.mark === 'blush')
      for (const d of [-0.006, 0, 0.006])
        brush(g, [[ex + 0.0125 + d, tip + 0.0075], [ex + 0.0105 + d, tip + 0.0005]], u => 0.0011 * swell(u), mix(t.warm, 0xb83048, 0.4), 0.8, 8); // prettier-ignore
  });
  glow(g, 0, tip, 0.012, 0.01, t.warm, red * 0.75);
  beard(g, k, D, low);
  both(g, () => {
    // the fold above the lid, and a hint of the lower lashes
    brush(g, D.fold.slice(2, -1), u => 0.0009 * swell(u), t.line, k.gaze === 'sleepy' ? 1 : 0.7);
    if (mood === 'angry' || k.mark === 'lines') brush(g, [[D.lo[0][0] + 0.0005, D.lo[0][1] - 0.003], [D.lo[0][0] + 0.0055, D.lo[0][1] - 0.0085]], u => 0.0008 * swell(u), t.line, 0.6, 8); // prettier-ignore
    if (k.gaze === 'sleepy' && k.mark === 'lines') brush(g, D.lo.slice(2, 10).map(([a, b]) => [a, b - 0.0042]), u => 0.0009 * swell(u), t.fold, 0.8); // prettier-ignore
    brush(g, D.lo.slice(3).map(([a, b]) => [a, b - 0.0003]), u => 0.0011 * swell(0.05 + u * 0.85), t.line, 0.8); // prettier-ignore
    // brighter where light collects, by the nose
    glow(g, D.hi[0][0] - 0.0012, -0.0024, 0.0014, 0.0014, 0xd98a80, 0.3);
  });
  both(g, () => {
    ears(g, t);
    sides(g, k);
  });
  both(g, () => cheek(g, k, D, t));
  nose(g, k, D, t);
  mouths(g, k, D, mood, t);
  marks(g, k, D, t);
  brows(g, k, D, mood);
}

// Where a sock begins on the strip of the leg (0.5 the knee, 0.96 the ankle).
export const SOCK = { none: 2, ankle: 0.892, crew: 0.74, striped: 0.71, calf: 0.6, knee: 0.52 };
export const hasSleeve = (k, side) =>
  !['long', 'jacket'].includes(k.top) &&
  (k.wrist === 'sleeves' || (k.wrist === 'sleeve' && side === (k.hand === 'left' ? 'Left' : 'Right')));
const second = c => (luma(c) < 0.2 ? mix(c, 0xffffff, 0.2) : mix(c, 0x141a3a, luma(c) > 0.75 ? 0.22 : 0.36));
function limbs(g, k, W) {
  const strip = (row, from, to, c) => {
      g.fillStyle = css(c);
      g.fillRect(from * W, (row - 0.027) * W, (to - from) * W, 0.054 * W);
    },
    s = SOCK[k.socks] ?? SOCK.crew,
    other = Math.abs(luma(k.sock) - luma(k.stripe)) > 0.12 ? k.stripe : second(k.sock);
  if (s < 1) {
    strip(0.79, s, 1, k.sock);
    strip(0.79, s, s + 0.0035, times(k.sock, 0.45, 0.45, 0.5)); // the edge
    if (k.socks === 'crew' || k.socks === 'striped' || k.socks === 'knee')
      strip(0.79, s + 0.034, s + 0.0365, second(k.sock));
    if (k.socks === 'striped') for (const y of [0.052, 0.086]) strip(0.79, s + y, s + y + 0.019, other);
    if (k.socks === 'knee') for (const y of [0.05, 0.074]) strip(0.79, s + y, s + y + 0.012, other);
    if (k.socks === 'calf') {
      strip(0.79, s + 0.05, s + 0.1, other);
      strip(0.79, s + 0.108, s + 0.116, other);
    }
  }
  for (const [side, row] of [
    ['Left', 0.87],
    ['Right', 0.95],
  ]) {
    // prettier-ignore
    if (!hasSleeve(k, side)) continue;
    strip(row, 0.29, 0.965, k.cuff);
    strip(row, 0.29, 0.2935, times(k.cuff, 0.4, 0.4, 0.46));
    strip(row, 0.318, 0.321, second(k.cuff));
    strip(row, 0.955, 0.965, second(k.cuff));
  }
}
// The whole sheet of one person. D, low: from the body's file. size: pixels across.
export function paintSkin(k, D, low, { mood = 'neutral', size = 1024 } = {}) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d'),
    s = size / WIDE;
  limbs(g, k, size);
  g.save();
  g.beginPath();
  g.rect(4, 4, size - 8, size * 0.69);
  g.clip();
  g.setTransform(s, 0, 0, -s, size / 2, TOP * s);
  paintFace(g, k, D, low, mood);
  g.restore();
  return c;
}
