// A small drawn face for dialogue and match cards. portrait(look, mood) returns a data URL; keep that signature.
// Drawn on a 32 by 32 grid and scaled up with hard edges. moods: neutral, happy, sad, angry, surprised.
const SIZE = 32,
  SCALE = 4,
  cache = new Map();
const hex = n => `#${(n >>> 0).toString(16).padStart(6, '0')}`,
  shade = (n, k) =>
    [16, 8, 0].reduce((out, s) => out | (Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * k))) << s), 0);

export function portrait(look, mood = 'neutral') {
  const key = JSON.stringify([look, mood]);
  if (cache.has(key)) return cache.get(key);
  const small = document.createElement('canvas');
  small.width = small.height = SIZE;
  draw(small.getContext('2d'), look, mood);
  const big = document.createElement('canvas');
  big.width = big.height = SIZE * SCALE;
  const g = big.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(small, 0, 0, big.width, big.height);
  const url = big.toDataURL();
  cache.set(key, url);
  return url;
}

function draw(g, look, mood) {
  const box = (x, y, w, h, colour) => {
      g.fillStyle = hex(colour);
      g.fillRect(x, y, w, h);
    },
    // rows of [y, left, right], both ends included
    rows = (list, colour) => list.forEach(([y, a, b]) => box(a, y, b - a + 1, 1, colour));
  const { skin = 0xd6956a, hair = 0x2b1a14, hairStyle = 'short', shirt = 0x35609c, trim = 0xf3e6c8 } = look,
    deep = shade(skin, 0.72),
    ink = 0x1a1420,
    lock = shade(hair, 0.65),
    shine = shade(hair, 1.45),
    woman = look.woman;

  // hair behind the head
  if (hairStyle === 'long') {
    rows([[8, 8, 23]], hair);
    box(7, 9, 18, 17, hair);
    box(7, 24, 4, 3, lock);
    box(21, 24, 4, 3, lock);
  }
  if (hairStyle === 'ponytail') {
    box(22, 8, 5, 4, hair);
    box(24, 11, 4, 9, hair);
    box(25, 19, 2, 3, lock);
  }
  if (hairStyle === 'bun') {
    box(12, 1, 8, 5, hair);
    box(13, 0, 6, 1, hair);
    box(13, 2, 3, 1, shine);
  }

  // shoulders and shirt
  rows(
    [
      [26, 9, 22],
      [27, 6, 25],
      [28, 5, 26],
      [29, 4, 27],
      [30, 4, 27],
      [31, 4, 27],
    ],
    shirt,
  );
  box(4, 29, 3, 3, shade(shirt, 0.7));
  box(25, 29, 3, 3, shade(shirt, 0.7));
  box(13, 22, 6, 5, deep); // neck
  rows(
    [
      [26, 12, 19],
      [27, 13, 18],
    ],
    trim,
  );
  box(14, 26, 4, 1, deep);

  // head
  const chin = woman
    ? [
        [21, 10, 21],
        [22, 11, 20],
        [23, 13, 18],
      ]
    : [
        [21, 9, 22],
        [22, 10, 21],
        [23, 12, 19],
      ];
  rows([[6, 12, 19], [7, 10, 21], ...Array.from({ length: 13 }, (_, i) => [8 + i, 9, 22]), ...chin], skin);
  box(8, 13, 1, 4, skin);
  box(23, 13, 1, 4, skin);
  box(8, 14, 1, 2, deep);
  box(23, 14, 1, 2, deep);
  box(21, 12, 1, 9, shade(skin, 0.88)); // the side away from the light

  // hair on top
  const cap = [
    [4, 12, 19],
    [5, 10, 21],
    [6, 9, 22],
    [7, 8, 23],
    [8, 8, 23],
    [9, 8, 23],
  ];
  if (hairStyle === 'buzz') {
    rows(
      [
        [5, 12, 19],
        [6, 10, 21],
        [7, 9, 22],
        [8, 9, 22],
      ],
      shade(hair, 1.15),
    );
    box(9, 9, 1, 3, lock);
    box(22, 9, 1, 3, lock);
  } else {
    rows(cap, hair);
    box(8, 10, 2, 4, hair);
    box(22, 10, 2, 4, hair);
    box(12, 5, 5, 1, shine);
    if (hairStyle === 'spiky')
      for (const [x, y] of [
        [9, 3],
        [13, 1],
        [17, 2],
        [21, 3],
      ]) {
        box(x, y + 1, 3, 3, hair);
        box(x + 1, y, 1, 1, hair);
      }
    if (hairStyle === 'short' || hairStyle === 'spiky') rows([[10, 10, 15]], hair);
    if (woman || hairStyle === 'long') {
      rows(
        [
          [10, 10, 13],
          [10, 18, 21],
        ],
        hair,
      );
      box(8, 10, 2, 9, hair);
      box(22, 10, 2, 9, hair);
    }
  }
  if (look.headband !== null && look.headband !== undefined) {
    box(8, 9, 16, 2, look.headband);
    box(8, 10, 16, 1, shade(look.headband, 0.8));
  }

  // brows, eyes, mouth
  const brow = shade(hair, 0.8);
  if (mood === 'angry') {
    box(11, 12, 2, 1, brow);
    box(13, 13, 2, 1, brow);
    box(19, 12, 2, 1, brow);
    box(17, 13, 2, 1, brow);
  } else if (mood === 'sad') {
    box(11, 13, 2, 1, brow);
    box(13, 12, 2, 1, brow);
    box(19, 13, 2, 1, brow);
    box(17, 12, 2, 1, brow);
  } else {
    const y = mood === 'surprised' ? 11 : 12;
    box(11, y, 4, 1, brow);
    box(17, y, 4, 1, brow);
  }
  if (mood === 'happy') {
    for (const x of [11, 17]) {
      box(x, 15, 1, 1, ink);
      box(x + 1, 14, 2, 1, ink);
      box(x + 3, 15, 1, 1, ink);
    }
  } else
    for (const x of [12, 18]) {
      box(x - 1, 14, 4, mood === 'surprised' ? 3 : 2, 0xfff8ec);
      box(x, 14, 2, 2, ink);
      box(x, 14, 1, 1, 0x4a3a56);
    }
  if (woman && mood !== 'happy') {
    box(10, 14, 1, 1, ink);
    box(21, 14, 1, 1, ink);
  }
  box(15, 17, 2, 2, shade(skin, 0.85));
  const lip = woman ? shade(skin, 0.6) | 0x300000 : deep;
  if (mood === 'happy') {
    box(13, 20, 6, 2, ink);
    box(14, 20, 4, 1, 0xfff8ec);
    box(12, 19, 1, 1, ink);
    box(19, 19, 1, 1, ink);
  } else if (mood === 'sad') {
    box(14, 20, 4, 1, ink);
    box(13, 21, 1, 1, ink);
    box(18, 21, 1, 1, ink);
  } else if (mood === 'surprised') box(15, 20, 2, 2, ink);
  else if (mood === 'angry') box(13, 20, 6, 1, ink);
  else box(14, 20, 4, 1, lip);

  if (look.glasses) {
    const rim = 0x2a2f49;
    for (const x of [10, 17]) {
      box(x, 13, 5, 1, rim);
      box(x, 16, 5, 1, rim);
      box(x, 13, 1, 4, rim);
      box(x + 4, 13, 1, 4, rim);
    }
    box(15, 14, 2, 1, rim);
  }
}
