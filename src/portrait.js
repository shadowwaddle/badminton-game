// The drawn faces for dialogue and match cards: the face from face.js with hair, neck and kit round it, like a fighter on a select screen.
// portrait(look, mood) returns a data URL; keep that signature. moods: neutral, happy, sad, angry, surprised.
import { drawFace, tones, INK } from './face.js';

const PX = 176,
  UNITS = 74,
  cache = new Map();
const css = (n, k = 1) =>
  `rgb(${[16, 8, 0].map(s => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * k)))).join()})`;

export function portrait(look, mood = 'neutral') {
  const key = JSON.stringify([look, mood]);
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = c.height = PX;
  const g = c.getContext('2d');
  g.scale(PX / UNITS, PX / UNITS);
  g.translate(UNITS / 2, 21);
  g.lineJoin = g.lineCap = 'round';
  draw(g, look, mood);
  const url = c.toDataURL();
  cache.set(key, url);
  if (cache.size > 90) cache.delete(cache.keys().next().value);
  return url;
}

function draw(g, k, mood) {
  const t = tones(k.skin),
    ink = css(INK),
    hair = css(k.hair),
    dim = css(k.hair, 0.55),
    shine = css(k.hair, 1.4),
    woman = !!k.woman,
    slim = woman ? 0.92 : 1,
    style = k.hairStyle ?? 'short';
  // a shape through points; four numbers make a curve. mirror: the right half is given, the left follows.
  const path = pts => {
    g.beginPath();
    pts.forEach((p, i) =>
      i ? (p.length > 2 ? g.quadraticCurveTo(p[0], p[1], p[2], p[3]) : g.lineTo(p[0], p[1])) : g.moveTo(p[0], p[1]),
    );
    g.closePath();
  };
  const fill = (pts, colour, line = 1.1) => {
    path(pts);
    if (line) {
      g.lineWidth = line * 2;
      g.strokeStyle = ink;
      g.stroke();
    }
    g.fillStyle = colour;
    g.fill();
  };
  const ball = (x, y, r) => {
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.lineWidth = 2.2;
    g.strokeStyle = ink;
    g.stroke();
    g.fillStyle = hair;
    g.fill();
    for (const [rr, colour] of [
      [0.68, dim],
      [0.36, dim],
    ]) {
      g.beginPath();
      g.arc(x, y, r * rr, 0.6, 4.6);
      g.lineWidth = 0.8;
      g.strokeStyle = colour;
      g.stroke();
    }
  };
  const lines = (list, colour, w = 0.8) => {
    g.strokeStyle = colour;
    g.lineWidth = w;
    for (const [x0, y0, cx, cy, x1, y1] of list) {
      g.beginPath();
      g.moveTo(x0, y0);
      g.quadraticCurveTo(cx, cy, x1, y1);
      g.stroke();
    }
  };
  // ---- behind: slashes in the shirt's colour
  g.fillStyle = css(k.shirt, 0.3);
  g.fillRect(-60, -40, 120, 120);
  for (const [x, w, l] of [
    [-40, 9, 0.42],
    [-24, 4, 0.52],
    [12, 14, 0.42],
    [33, 5, 0.56],
  ]) {
    g.fillStyle = css(k.shirt, l);
    g.beginPath();
    g.moveTo(x, 60);
    g.lineTo(x + w, 60);
    g.lineTo(x + w + 30, -30);
    g.lineTo(x + 30, -30);
    g.fill();
  }

  // ---- hair behind the head
  const W = 17 * slim;
  if (style === 'afro') {
    g.beginPath();
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      g.moveTo(Math.cos(a) * 21 + 6, 4 + Math.sin(a) * 19);
      g.arc(Math.cos(a) * 21, 4 + Math.sin(a) * 19, 6, 0, 7);
    }
    g.lineWidth = 2.2;
    g.strokeStyle = ink;
    g.stroke();
    g.fillStyle = hair;
    g.fill();
    g.beginPath();
    g.arc(0, 4, 21, 0, 7);
    g.fill();
  }
  if (style === 'long')
    fill(
      [
        [-W - 2, 6],
        [-W - 6, 30, -W - 1, 50],
        [W + 1, 50],
        [W + 6, 30, W + 2, 6],
      ],
      css(k.hair, 0.75),
    );
  if (style === 'braids')
    for (const s of [-1, 1])
      for (const [x, l] of [
        [W - 1, 44],
        [W + 3, 40],
      ])
        fill(
          [
            [s * (x - 1.8), 14],
            [s * (x - 1.6), l],
            [s * x, l + 3],
            [s * (x + 1.8), l],
            [s * (x + 2), 14],
          ],
          hair,
          0.8,
        );
  if (style === 'ponytail')
    fill(
      [
        [6, -6],
        [30, -10, 29, 12],
        [30, 28, 22, 36],
        [23, 20, 18, 8],
      ],
      hair,
    );
  if (style === 'bun') ball(0, -9, 8.5);
  if (style === 'twin') (ball(-15, -6, 8), ball(15, -6, 8));
  if (style === 'topknot') ball(0, -11, 6);
  if (k.headwear === 'tied') {
    const c = css(k.band ?? 0xd23b34);
    fill(
      [
        [W, 6],
        [28, 8, 32, 20],
        [27, 22],
        [24, 12, W, 11],
      ],
      c,
      0.9,
    );
    fill(
      [
        [W, 7],
        [24, 14, 25, 28],
        [20, 27],
        [20, 16, W - 1, 11],
      ],
      css(k.band ?? 0xd23b34, 0.8),
      0.9,
    );
  }

  // ---- neck, shoulders and shirt
  const build = k.build === 'strong' ? 1.18 : k.build === 'slim' ? 0.86 : 1,
    neck = (woman ? 7 : 11.5) * build;
  fill(
    [
      [-neck, 26],
      [-neck - 0.5, 42],
      [-neck - 9, 47],
      [neck + 9, 47],
      [neck + 0.5, 42],
      [neck, 26],
    ],
    css(k.skin),
  );
  path([
    [-neck, 30],
    [-neck, 42],
    [0, 47, neck, 42],
    [neck, 30],
  ]);
  g.fillStyle = css(t.low);
  g.fill();
  const S = 31 * (woman ? 0.86 : 1) * build;
  fill(
    [
      [-neck - 3, 43.5],
      [-S + 6, 46, -S, 54],
      [-S - 3, 70],
      [S + 3, 70],
      [S, 54],
      [S - 6, 46, neck + 3, 43.5],
      [0, 53, -neck - 3, 43.5],
    ],
    css(k.shirt),
  );
  g.save();
  path([
    [-neck - 3, 43.5],
    [-S + 6, 46, -S, 54],
    [-S - 3, 70],
    [S + 3, 70],
    [S, 54],
    [S - 6, 46, neck + 3, 43.5],
    [0, 53, -neck - 3, 43.5],
  ]);
  g.clip();
  const two = css(k.trim ?? 0xf3eee0);
  g.fillStyle = two;
  if (k.pattern === 'split') g.fillRect(0, 40, 50, 40);
  else if (k.pattern === 'stripes') g.fillRect(-50, 56, 100, 3.4);
  else if (k.pattern === 'sash')
    (path([
      [-24, 43],
      [-14, 43],
      [14, 72],
      [2, 72],
    ]),
      g.fill());
  else if (k.pattern === 'bolt')
    (path([
      [8, 44],
      [-5, 56],
      [1, 56],
      [-6, 72],
      [12, 53],
      [5, 53],
      [15, 44],
    ]),
      g.fill());
  else if (k.pattern === 'waves') for (const y of [51, 58, 65]) g.fillRect(-50, y, 100, 2.4);
  else if (k.pattern === 'checks')
    for (let y = 0; y < 5; y++) for (let x = -7 + (y % 2); x < 7; x += 2) g.fillRect(x * 7, 42 + y * 7, 7, 7);
  else if (k.pattern === 'tiger')
    for (const s of [-1, 1])
      for (const y of [48, 56, 64])
        (path([
          [s * 40, y - 2],
          [s * 14, y + 4],
          [s * 40, y + 3],
        ]),
          g.fill());
  else if (k.pattern === 'stars' || k.pattern === 'feathers')
    for (const [x, y] of [
      [-24, 54],
      [-12, 62],
      [2, 58],
      [14, 64],
      [25, 53],
    ])
      (path([
        [x, y - 5],
        [x + 3, y],
        [x, y + 5],
        [x - 3, y],
      ]),
        g.fill());
  else if (k.pattern === 'flame')
    (path([
      [-40, 72],
      [-26, 56],
      [-20, 64],
      [-10, 54],
      [-3, 64],
      [6, 55],
      [14, 64],
      [24, 55],
      [40, 72],
    ]),
      g.fill());
  else
    for (const s of [-1, 1])
      (path([
        [s * 22, 44],
        [s * 27, 44],
        [s * 29, 72],
        [s * 24, 72],
      ]),
        g.fill());
  g.fillStyle = 'rgba(20,5,40,.25)';
  g.fillRect(12, 40, 50, 40);
  g.restore();
  g.beginPath();
  g.moveTo(-neck - 3, 43.5);
  g.quadraticCurveTo(0, 53, neck + 3, 43.5);
  g.lineWidth = 4.4;
  g.strokeStyle = ink;
  g.stroke();
  g.lineWidth = 2.6;
  g.strokeStyle = two;
  g.stroke();

  // ---- ears and head
  for (const s of [-1, 1]) {
    fill(
      [
        [s * (W - 1.5), 15],
        [s * (W + 4.5), 13, s * (W + 3), 20],
        [s * (W + 1.5), 25, s * (W - 1.5), 24],
      ],
      css(k.skin),
    );
    lines([[s * W, 17, s * (W + 2.6), 16.5, s * (W + 0.8), 22]], css(t.deep), 0.7);
  }
  const J = {
    square: [
      [15.4, 30],
      [12.5, 36.6],
      [6, 41.6],
    ],
    sharp: [
      [14, 30],
      [9, 36.8],
      [3.2, 42.6],
    ],
    round: [
      [15.2, 31],
      [11.5, 37.6],
      [5, 40.4],
    ],
    long: [
      [14.4, 31],
      [10.8, 38.4],
      [4.8, 43.6],
    ],
  }[k.jaw ?? 'square'].map(([x, y]) => [x * (woman ? 0.86 : 1), y - (woman ? 0.6 : 0)]);
  const head = [
    [0, -5],
    [W, -5, W, 13],
    [W - 0.4, 24],
    ...J,
    ...[...J].reverse().map(([x, y]) => [-x, y]),
    [-W + 0.4, 24],
    [-W, 13],
    [-W, -5, 0, -5],
  ];
  fill(head, css(k.skin), 1.3);
  g.save();
  path(head);
  g.clip();
  drawFace(g, k, mood);
  g.restore();

  // ---- hair in front
  const w = W + 1.2,
    cap = (top, low, fringe) => [
      [-w, low],
      [-w - 1.5, top * 0.35, -w * 0.62, top + 3],
      [0, top - 3, w * 0.62, top + 3],
      [w + 1.5, top * 0.35, w, low],
      [w - 2.6, low - 2],
      ...fringe,
      [-w + 2.6, low - 2],
    ],
    comb = (n, y0, y1, lean = 0) =>
      Array.from({ length: n }, (_, i) => {
        const x = ((i + 0.5) / n) * 2 - 1;
        return [x * w * 0.86, y0 + x * x * 3, x * w * 0.8, (y0 + y1) / 2 - 2, x * w * 0.5 + lean, y1 + x * x * 5];
      });
  const smooth = [
    [w - 3.4, 9],
    [8, 5.2, 0, 5.2],
    [-8, 5.2, -w + 3.4, 9],
  ];
  if (style === 'buzz' || style === 'mohawk' || style === 'flattop' || style === 'topknot') {
    path(
      cap(-5, 15, [
        [w - 3.8, 9],
        [w - 6, 6.4],
        [-w + 6, 6.4],
        [-w + 3.8, 9],
      ]),
    );
    g.fillStyle = css(k.hair, style === 'buzz' ? 0.85 : 0.6);
    g.fill();
    g.lineWidth = 0.9;
    g.strokeStyle = ink;
    g.stroke();
  }
  if (style === 'mohawk') {
    fill(
      [
        [-5.5, 8],
        [-9, -4],
        [-7, -3],
        [-8, -13],
        [-4, -9],
        [-2, -20],
        [1.5, -12],
        [6, -17],
        [6, -7],
        [9.5, -9],
        [8, 0],
        [5.5, 8],
        [0, 4.5],
      ],
      hair,
    );
    lines(
      [
        [-3, 4, -4, -3, -3.4, -8],
        [1, 3, 1, -5, -0.4, -13],
        [4, 4, 5, -2, 4.6, -9],
      ],
      dim,
    );
    lines([[-1, 1, -1.4, -4, -1.6, -9]], shine, 1.2);
  } else if (style === 'flattop') {
    fill(
      [
        [-w - 0.5, 10],
        [-w - 2, -14],
        [-9, -13],
        [-4, -14.6],
        [3, -13.4],
        [9, -14.8],
        [w + 2, -13.6],
        [w + 0.5, 10],
        [w - 4, 5.6],
        [6, 7],
        [0, 5.4],
        [-6, 7],
        [-w + 4, 5.6],
      ],
      hair,
    );
    lines(
      [
        [-11, 4, -12, -5, -12, -11],
        [-5, 4, -5.6, -5, -5.6, -12],
        [1, 3, 1, -5, 1, -11],
        [7, 4, 7.6, -5, 7.4, -12],
        [12, 3, 13, -5, 13, -11],
      ],
      dim,
    );
    lines([[-14, -8, 0, -10, 14, -8]], shine, 1.6);
  } else if (style === 'topknot') lines(comb(9, 6, -6), hair, 2.6);
  else if (style === 'slick') {
    fill(
      cap(-13, 16, [
        [w - 3.4, 9],
        [10, 4.6, 0, 6],
        [-10, 4.6, -w + 3.4, 9],
      ]),
      hair,
    );
    lines(comb(9, 5, -9, 3), dim);
    lines([[-9, -5, -2, -9, 6, -7]], shine, 1.8);
  } else if (style === 'braids') {
    fill(cap(-6, 17, smooth), hair);
    lines(comb(8, 6, -7), dim, 1.3);
    lines(
      comb(8, 5, -4).map(l => l.map((v, i) => (i % 2 ? v : v + 1.3))),
      shine,
      0.6,
    );
  } else if (['bun', 'twin', 'ponytail'].includes(style)) {
    fill(cap(-6, 17, smooth), hair);
    lines(
      style === 'twin'
        ? [
            [0, 5, 0, 0, 0, -7],
            [-5, 6, -8, 0, -12, -3],
            [5, 6, 8, 0, 12, -3],
            [-10, 8, -13, 4, -15, 1],
            [10, 8, 13, 4, 15, 1],
          ]
        : comb(8, 6, -7),
      dim,
    );
    lines([[-9, 0, -2, -3.6, 5, -2.6]], shine, 1.6);
    for (const s of [-1, 1])
      fill(
        [
          [s * (w - 4.2), 8],
          [s * (w + 0.4), 14],
          [s * (w - 0.6), 29],
          [s * (w - 2.6), 18],
        ],
        hair,
        0.7,
      );
  } else if (style === 'afro') {
    g.beginPath();
    for (let i = 0; i < 9; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      g.moveTo(Math.cos(a) * 15 + 4.5, 9 + Math.sin(a) * 9);
      g.arc(Math.cos(a) * 15, 9 + Math.sin(a) * 9, 4.5, 0, 7);
    }
    g.fillStyle = hair;
    g.fill();
    lines(
      [
        [-20, -4, -18, -9, -13, -10],
        [-7, -14, -2, -17, 3, -14],
        [10, -12, 16, -11, 18, -6],
        [-9, -4, -5, -7, 0, -5],
        [6, -4, 11, -6, 13, -1],
        [22, 4, 24, 8, 22, 12],
        [-22, 6, -24, 10, -21, 14],
      ],
      dim,
      1,
    );
    lines([[-15, -9, -11, -13, -6, -12]], shine, 1.4);
  } else if (style === 'spiky') {
    const spikes = [];
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * (1.08 - (i / 10) * 1.16);
      spikes.push([Math.cos(a) * 17.5, 5 - Math.sin(a) * 11]);
      if (i < 10) {
        const b = a - (Math.PI * 1.16) / 20 + 0.09;
        spikes.push([Math.cos(b) * (27 + (i % 3) * 2), 4 - Math.sin(b) * (21 + ((i * 2) % 3) * 2.4)]);
      }
    }
    fill(
      [
        [-w, 17],
        ...spikes,
        [w, 17],
        [w - 3, 11],
        [11, 6],
        [8.5, 12.5],
        [5, 5.5],
        [0.5, 13],
        [-3, 5.5],
        [-8, 12],
        [-10.5, 6],
        [-w + 3, 11],
      ],
      hair,
    );
    lines(
      [
        [-8, 5, -11, -2, -15, -7],
        [-2, 5, -3, -4, -5, -11],
        [5, 4, 7, -4, 9, -10],
        [11, 5, 14, 0, 18, -4],
      ],
      dim,
      1,
    );
    lines([[-12, -1, -4, -6, 6, -4]], shine, 1.6);
  } else if (style === 'long' || style === 'short') {
    const long = style === 'long';
    fill(
      cap(-9, long ? 34 : 18, [
        [w - 3.2, long ? 20 : 12],
        [12, 7],
        [9.5, long ? 13.5 : 11],
        [6, 6.5],
        [1.5, long ? 14 : 12],
        [-2.5, 6],
        [-8, long ? 13.5 : 11.5],
        [-11, 7.5],
        [-w + 3.2, long ? 20 : 13],
      ]),
      hair,
    );
    lines(
      [
        [-3, 5, -6, -3, -3, -9],
        [5, 5, 4, -3, 1, -9],
        [-11, 6, -14, 0, -10, -6],
        [11, 5, 13, 0, 9, -6],
      ],
      dim,
      1,
    );
    lines([[-11, -1, -3, -5.4, 7, -3.4]], shine, 1.8);
  }
  // ---- headband, glasses
  if (k.headband !== null && k.headband !== undefined) {
    const y = 4;
    fill(
      [
        [-w - 0.4, y + 2],
        [0, y - 3.4, w + 0.4, y + 2],
        [w + 0.2, y + 7.4],
        [0, y + 2.4, -w - 0.2, y + 7.4],
      ],
      css(k.headband),
      0.9,
    );
    lines([[-w, y + 6, 0, y + 1.2, w, y + 6]], css(k.headband, 0.7), 1);
  }
  if (k.glasses) {
    const shades = k.eyewear === 'shades';
    for (const s of [-1, 1]) {
      path([
        [s * 1.9, 15.6],
        [s * 13.6, 14.8],
        [s * 13, 22, s * 8, 23],
        [s * 2.6, 23, s * 1.9, 15.6],
      ]);
      g.fillStyle = shades ? '#14151c' : 'rgba(215,235,255,.16)';
      g.fill();
      g.lineWidth = 1.5;
      g.strokeStyle = '#14151c';
      g.stroke();
      if (shades) lines([[s * 7.4 - 3.4, 20, s * 7.4 - 1, 17.4, s * 7.4 + 1.4, 16.8]], 'rgba(255,255,255,.6)', 1.1);
    }
    lines(
      [
        [-2, 16.6, 0, 15.6, 2, 16.6],
        [-13.6, 16, -W, 16, -W - 1, 17],
        [13.6, 16, W, 16, W + 1, 17],
      ],
      '#14151c',
      1.5,
    );
  }
}
