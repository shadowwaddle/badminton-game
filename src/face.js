// Draws a face the way a fighting game would: flat planes of light and shadow, ink lines, heavy brows. The same drawing goes on the
// head on court and on the portraits. Units: the middle of the face is x 0, the crown y 0 and the chin y 40; the eyes sit at x 7, y 19.
const hex = (n, a = 1) => `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
const mix = (a, b, t) =>
  [16, 8, 0].reduce((o, s) => o | (Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t) << s), 0);
export const INK = 0x1a0f16;
export const tones = skin => ({
  base: skin,
  low: mix(skin, 0x5a1430, 0.36),
  deep: mix(skin, 0x2a0820, 0.62),
  high: mix(skin, 0xfff2d2, 0.42),
  warm: mix(skin, 0xe0402c, 0.3),
});

export function drawFace(g, k, mood = 'neutral') {
  g.save();
  const t = tones(k.skin),
    woman = !!k.woman,
    old = k.mark === 'lines';
  // a closed shape through points; a point with four numbers is a curve: [control x, control y, x, y]
  const shape = (pts, colour, a = 1) => {
    g.beginPath();
    pts.forEach((p, i) =>
      i ? (p.length > 2 ? g.quadraticCurveTo(p[0], p[1], p[2], p[3]) : g.lineTo(p[0], p[1])) : g.moveTo(p[0], p[1]),
    );
    g.closePath();
    g.fillStyle = hex(colour, a);
    g.fill();
  };
  const both = (pts, colour, a) => {
    for (const s of [-1, 1])
      shape(
        pts.map(p => (p.length > 2 ? [p[0] * s, p[1], p[2] * s, p[3]] : [p[0] * s, p[1]])),
        colour,
        a,
      );
  };
  // a brush stroke: thin, thick, thin
  const stroke = (x0, y0, cx, cy, x1, y1, w, colour = INK, a = 1) =>
    shape(
      [
        [x0, y0],
        [cx, cy - w, x1, y1],
        [cx, cy + w, x0, y0],
      ],
      colour,
      a,
    );
  const jawW = { square: 1.6, sharp: 0, round: 1, long: 0.4 }[k.jaw] ?? 1;

  // features drawn a little larger than life
  g.translate(0, 22);
  g.scale(1.1, 1.06);
  g.translate(0, -22);

  // ---- planes: the sides of the face, the hollow of the cheek, under the lip. Each in two steps, so the edge is drawn but not harsh.
  const firm = woman ? 0.2 : 0.34;
  for (const d of [0, 1.1]) {
    both(
      [
        [18, 9],
        [13.6 + d, 15],
        [13.4 + d, 21],
        [18, 24],
      ],
      t.low,
      0.26,
    );
    both(
      [
        [18, 23],
        [12.2 + d, 25.4],
        [9.6 + jawW + d, 29.6],
        [10.6 + jawW + d, 35],
        [18, 41],
      ],
      t.low,
      firm,
    );
  }
  if (!woman)
    both(
      [
        [18, 28],
        [14.4, 29],
        [13.2 + jawW, 33],
        [14 + jawW, 38],
        [18, 40],
      ],
      t.deep,
      0.3,
    );
  both(
    [
      [8, 38.4],
      [5, 36.8, 0, 37],
      [0, 42],
      [12, 42],
    ],
    t.low,
    0.5,
  ); // under the chin
  both(
    [
      [6.8, 24.6],
      [11, 23.2, 13.2, 21.8],
      [12.6, 24.4, 9, 25.8],
    ],
    t.high,
    0.5,
  ); // cheekbone
  shape(
    [
      [-5, 7.4],
      [0, 6.2, 5, 7.4],
      [4, 11, 0, 11],
      [-4, 11, -5, 7.4],
    ],
    t.high,
    0.2,
  );
  if (woman)
    both(
      [
        [7.4, 27],
        [10, 25, 13, 25.2],
        [12, 28.4, 7.4, 27],
      ],
      t.warm,
      0.4,
    );

  // ---- the shadow the brows throw
  both(
    [
      [1.4, 15.6],
      [6, 13.8],
      [12.6, 14.8],
      [12.8, 19.5],
      [10.5, 21.8],
      [4, 22],
      [1.8, 19.5],
    ],
    t.low,
    woman ? 0.5 : 0.78,
  );

  // ---- nose
  const N = { straight: [2.3, 26, 0], broad: [3.5, 26, 0.5], hooked: [2.5, 26.9, 1], button: [2, 25, 0] }[k.nose] ?? [
      2.3, 26, 0,
    ],
    [nw, ny, hook] = N;
  shape(
    [
      [-0.9, 15],
      [0.9, 15],
      [1.15, 21],
      [nw * 0.55, ny - 1.6],
      [0, ny - 0.4],
      [-nw * 0.55, ny - 1.6],
      [-1.15, 21],
    ],
    t.high,
    0.75,
  );
  shape(
    [
      [1, 15.5],
      [2.6, 17.5],
      [1.9, 21.5],
      [nw + 0.9, ny - 0.6],
      [nw * 0.5, ny - 0.8],
      [1.15, 21],
    ],
    t.low,
    0.9,
  );
  if (hook)
    shape(
      [
        [-1.5, 19.6],
        [0, 18.6, 1.5, 19.6],
        [0, 21, -1.5, 19.6],
      ],
      t.high,
      0.7,
    );
  shape(
    [
      [-nw - 0.6, ny - 0.4],
      [0, ny - 0.7],
      [nw + 0.8, ny - 0.4],
      [nw, ny + 1.4],
      [0, ny + 1.9],
      [-nw, ny + 1.4],
    ],
    t.low,
    0.95,
  );
  both(
    [
      [0.5, ny + 0.5],
      [nw * 0.6, ny - 0.7, nw, ny + 0.3],
      [nw * 0.6, ny + 0.9, 0.5, ny + 0.5],
    ],
    INK,
    0.95,
  );
  both(
    [
      [nw + 0.3, ny + 0.6],
      [nw + 1.5, ny - 0.6, nw + 0.5, ny - 2.2],
      [nw + 0.9, ny - 0.8, nw + 0.3, ny + 0.6],
    ],
    t.deep,
    0.9,
  );

  // ---- eyes: [height, how far the outer corner lifts, how much of the iris the lid hides]
  const E = { fierce: [3.5, 1.1, 0.42], narrow: [2.3, 0.9, 0.4], wide: [4.8, 0.3, 0.12], calm: [3.3, -0.2, 0.36] }[
    k.gaze
  ] ?? [3.5, 1, 0.4];
  let [open, tilt, hide] = E;
  if (woman) open += 0.6;
  if (mood === 'surprised') [open, hide] = [open + 1.6, 0];
  if (mood === 'angry') [tilt, hide] = [tilt + 0.6, 0.5];
  if (mood === 'sad') tilt = -0.9;
  for (const s of [-1, 1]) {
    g.save();
    g.scale(s, 1);
    const y = 19.2,
      a = 3.1,
      b = 10.9; // inner and outer corners
    if (mood === 'happy') {
      stroke(a, y + 0.9, 7, y - 2.6, b, y + 0.5, 1, INK);
      stroke(a + 1, y + 2.4, 7, y + 1.4, b - 1, y + 2.1, 0.3, t.deep);
    } else {
      const top = y - open * 0.62,
        lid = [
          [a, y + 0.9],
          [a + 1.7, top + 0.3, 7.2, top - 0.1],
          [b - 1, top - tilt * 0.3, b, y - tilt],
        ];
      g.save();
      g.beginPath();
      g.moveTo(...lid[0]);
      g.quadraticCurveTo(...lid[1]);
      g.quadraticCurveTo(...lid[2]);
      g.quadraticCurveTo(8.6, y + open * 0.62, 6, y + open * 0.5);
      g.quadraticCurveTo(4, y + open * 0.4, a, y + 0.9);
      g.closePath();
      g.fillStyle = '#f7f2ea';
      g.fill();
      g.clip();
      const r = 2.05,
        ex = 6.5,
        ey = y - 0.15 - (0.5 - hide) * 0.5; // level, looking at you from under the lid
      const disc = (x, yy, rr, c) => {
        g.beginPath();
        g.arc(x, yy, rr, 0, 7);
        g.fillStyle = c;
        g.fill();
      };
      disc(ex, ey, r + 0.35, hex(INK));
      disc(ex, ey, r, hex(k.eyes ?? 0x5a2f18));
      disc(ex, ey + 0.7, r * 0.68, hex(mix(k.eyes ?? 0x5a2f18, 0xffe9b0, 0.45)));
      disc(ex, ey, r * 0.5, hex(INK));
      g.fillStyle = 'rgba(30,10,30,.42)'; // the lid's shadow on the eye
      g.fillRect(a, top - 1, 9, 1.75);
      disc(ex - 0.75 * s, ey - 0.6, 0.55, '#ffffff');
      g.restore();
      // ink: a heavy upper lid that runs out past the corner, a light lower one
      shape(
        [
          [a - 0.5, y + 1.2],
          [a + 1.6, top - 0.6, 7.2, top - 1.05],
          [b - 0.6, top - tilt * 0.3 - 0.8, b + (woman ? 1.7 : 0.7), y - tilt - (woman ? 1.2 : 0.1)],
          [b - 0.4, y - tilt + 0.5],
          [b - 1.2, top - tilt * 0.3 + 0.5, 7.2, top + 0.4],
          [a + 1.9, top + 0.8, a - 0.5, y + 1.2],
        ],
        INK,
      );
      stroke(a + 2.2, y + open * 0.5 + 0.1, 8, y + open * 0.72, b - 0.3, y - tilt + 0.7, 0.28, t.deep);
      if (!woman)
        stroke(a + 0.6, y + open * 0.5 + 1.5, 6, y + open * 0.5 + 2.9, b - 2, y + open * 0.5 + 1.7, 0.2, t.deep, 0.7);
    }
    // ---- brow
    const B = { heavy: [2.5, 1.1], sharp: [1.9, 1.9], flat: [2.1, 0.1], thin: [1, 1], split: [2.2, 1.2] }[k.brows] ?? [
        2, 1,
      ],
      lift = mood === 'surprised' ? -2.2 : mood === 'happy' ? -1 : 0,
      drop = mood === 'angry' ? 1.5 : mood === 'sad' ? -1.7 : 0,
      w = B[0] * (woman ? 0.62 : 1),
      inY = 17.1 + lift + drop - (woman ? 1 : 0) - (open > 4.5 ? 0.9 : 0),
      outY = inY - B[1] - 0.4 - drop * 0.7;
    const brow = mix(k.hair, INK, 0.5);
    shape(
      [
        [1.9, inY - w * 0.35],
        [2.4, inY - w],
        [8.5, outY - w * 0.95],
        [13.3, outY + 1.7],
        [8.8, outY + w * 0.35],
        [2.2, inY + w * 0.25],
      ],
      brow,
    );
    if (k.brows === 'split' && s > 0)
      shape(
        [
          [9.6, outY - 3],
          [10.6, outY - 3],
          [9.8, outY + 2.4],
          [8.8, outY + 2.4],
        ],
        t.base,
      );
    g.restore();
  }
  // frown lines between the brows
  if (!woman && mood !== 'happy' && mood !== 'surprised')
    for (const s of [-1, 1]) stroke(s * 0.7, 15.8, s * 1.25, 14.2, s * 0.8, 12.9, 0.22, t.deep, 0.85);

  // ---- mouth
  const my = 31,
    lipLow = woman ? mix(t.warm, 0xc02848, 0.6) : t.low;
  const open3 = (w, up, h, teeth) => {
    // an open mouth, with teeth
    const m = [
      [-w, my - up],
      [0, my + 0.5 - up * 0.2, w, my - up],
      [w * 0.7, my + h, 0, my + h + 0.2],
      [-w * 0.7, my + h, -w, my - up],
    ];
    shape(m, INK);
    if (teeth)
      shape(
        [
          [-w * 0.82, my - up + 0.55],
          [0, my + 0.9, w * 0.82, my - up + 0.55],
          [w * 0.62, my + h * 0.62, 0, my + h * 0.72],
          [-w * 0.62, my + h * 0.62, -w * 0.82, my - up + 0.55],
        ],
        0xf7f2ea,
      );
    stroke(-w * 0.5, my + h + 1.2, 0, my + h + 2, w * 0.5, my + h + 1.2, 0.35, t.deep, 0.8);
  };
  const line = (lx, ly, cy, rx, ry, w = 0.75) => {
    if (woman || k.mouth === 'full') {
      shape(
        [
          [lx * 0.86, ly],
          [-1.6, my - 1.9, -0.5, my - 1.4],
          [0, my - 1.1],
          [0.5, my - 1.4],
          [1.6, my - 1.9, rx * 0.86, ry],
          [0, cy, lx * 0.86, ly],
        ],
        mix(lipLow, INK, 0.18),
      );
      shape(
        [
          [lx * 0.76, ly],
          [0, cy + 0.6, rx * 0.76, ry],
          [0, cy + 4.6, lx * 0.76, ly],
        ],
        lipLow,
      );
      shape(
        [
          [-1.6, my + 1.1],
          [0, my + 0.7, 1.6, my + 1.1],
          [0, my + 1.9, -1.6, my + 1.1],
        ],
        t.high,
        0.6,
      );
    } else {
      shape(
        [
          [lx * 0.62, my + 1.5],
          [0, my + 1.1, rx * 0.62, my + 1.5],
          [0, my + 3.3, lx * 0.62, my + 1.5],
        ],
        t.low,
      );
      shape(
        [
          [-1.8, my + 1.4],
          [0, my + 1.1, 1.8, my + 1.4],
          [0, my + 2, -1.8, my + 1.4],
        ],
        t.high,
        0.5,
      );
    }
    stroke(lx, ly, 0, cy, rx, ry, w);
    stroke(lx - 0.5, ly - 0.7, lx - 0.3, ly + 0.1, lx + 0.4, ly + 0.5, 0.35);
    stroke(rx + 0.5, ry - 0.7, rx + 0.3, ry + 0.1, rx - 0.4, ry + 0.5, 0.35);
  };
  if (mood === 'happy') open3(5.6, 1.4, 2.6, true);
  else if (mood === 'surprised') open3(2.6, -0.2, 3.6, false);
  else if (mood === 'angry') open3(5, -0.4, 2.2, true);
  else if (mood === 'sad') line(-4.4, my + 1.1, my - 1.3, 4.4, my + 1.1);
  else if (k.mouth === 'grin') open3(5, 1, 1.9, true);
  else if (k.mouth === 'snarl') open3(4.8, -0.5, 1.9, true);
  else if (k.mouth === 'smirk') {
    line(-3.8, my + 0.5, my + 0.9, 5.2, my - 1.3);
    stroke(6.3, my - 2.6, 7.2, my - 1.2, 6.6, my + 0.4, 0.25, t.deep);
  } else line(-4.5, my + 0.4, my - 0.3, 4.5, my + 0.4, 0.85);
  // from nose to mouth
  if (!woman || mood === 'happy' || mood === 'angry')
    for (const s of [-1, 1]) stroke(s * 4.2, 26.6, s * 6, 28, s * 6.4, 30.6, 0.3, t.deep, old ? 1 : 0.6);
  if (!woman) stroke(-0.1, 35.4, 0.3, 36.2, 0, 37.4, 0.3, t.deep, 0.8); // cleft chin

  // ---- beard
  const hair = mix(k.hair, INK, 0.34),
    grain = (n, inside, a) => {
      let s = 7;
      const r = () => ((s = (s * 16807) % 2147483647) & 0xffffff) / 0x1000000;
      g.fillStyle = hex(hair, a);
      for (let i = 0; i < n; i++) {
        const x = (r() * 2 - 1) * 16,
          y = 25 + r() * 14;
        if (inside(Math.abs(x), y)) g.fillRect(x, y, 0.3, 0.55);
      }
    },
    tash = () =>
      both(
        [
          [0, 27.9],
          [2.6, 27.5, 5.6, 30.2],
          [6.6, 32],
          [3.6, 30.2, 0, 29.9],
        ],
        hair,
      );
  const beard = k.beard ?? (k.bearded ? 'full' : 'none');
  if (beard === 'stubble')
    grain(
      2400,
      (x, y) => (y > 33 || x > 6 - (y - 27) * 0.1 || (y > 27.6 && y < 29.6)) && y > 24.5 + (x < 6 ? 3 : 0),
      0.62,
    );
  if (beard === 'moustache' || beard === 'goatee' || beard === 'full') tash();
  if (beard === 'goatee')
    shape(
      [
        [-3.4, 34],
        [0, 33.2, 3.4, 34],
        [3, 40],
        [-3, 40],
      ],
      hair,
    );
  if (beard === 'chops')
    both(
      [
        [17, 18],
        [13.6, 19],
        [13, 25],
        [8.6, 30.6],
        [10.6, 34.6],
        [17, 36],
      ],
      hair,
    );
  if (beard === 'full') {
    both(
      [
        [17, 18],
        [14, 20],
        [13.2, 27],
        [8.6, 29.4],
        [6.5, 32.6],
        [4.6, 34.2, 0, 33.8],
        [0, 41],
        [17, 41],
      ],
      hair,
    );
    both(
      [
        [14.6, 24],
        [12, 30],
        [11.8, 36],
        [13.4, 30],
      ],
      mix(k.hair, 0xffffff, 0.16),
      0.7,
    );
  }

  // ---- marks
  if (k.mark === 'scar') {
    shape(
      [
        [8.2, 12.4],
        [9.2, 12.2],
        [10.4, 26.4],
        [9.5, 26.6],
      ],
      t.high,
    );
    stroke(9.3, 12, 10.7, 19, 10.4, 26.8, 0.25, t.deep);
  }
  if (k.mark === 'plaster') {
    shape(
      [
        [-5, 21.4],
        [5, 20.6],
        [5.2, 23.6],
        [-4.8, 24.4],
      ],
      0xf0cf9e,
    );
    shape(
      [
        [-1.7, 21.1],
        [1.7, 20.9],
        [1.9, 23.8],
        [-1.5, 24.1],
      ],
      0xd9a870,
    );
    stroke(-5, 24.5, 0, 24.3, 5.2, 23.7, 0.15, t.deep);
  }
  if (k.mark === 'paint') {
    both(
      [
        [5, 24.4],
        [13.6, 23.2],
        [13.4, 25],
        [5.4, 26],
      ],
      k.band ?? 0xd23b34,
    );
    both(
      [
        [6, 27],
        [13, 26.2],
        [12.6, 27.8],
        [6.6, 28.4],
      ],
      k.band ?? 0xd23b34,
    );
  }
  if (k.mark === 'freckles')
    for (const s of [-1, 1])
      for (const [x, y] of [
        [4.6, 24],
        [6.2, 25.3],
        [7.8, 24.2],
        [9.4, 25.5],
        [10.8, 24.1],
        [5.6, 26.6],
        [8.6, 26.7],
        [2.6, 23],
      ])
        shape(
          [
            [s * x - 0.4, y],
            [s * x, y - 0.4],
            [s * x + 0.4, y],
            [s * x, y + 0.4],
          ],
          t.deep,
          0.75,
        );
  if (old) {
    for (const y of [8.4, 10.6]) stroke(-5.5, y + 0.4, 0, y - 0.7, 5.5, y + 0.4, 0.22, t.deep, 0.8);
    for (const s of [-1, 1])
      for (const d of [-1.2, 0.4, 2])
        stroke(s * 12, 19.4 + d * 0.5, s * 13, 19.4 + d, s * 14.6, 19.2 + d * 1.6, 0.18, t.deep, 0.8);
  }
  g.restore();
}
