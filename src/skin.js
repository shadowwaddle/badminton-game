// Paints a player: one sheet of fine pixels laid out like the original art (128 units square), in any colours. A second sheet says what is skin and
// what is hair, so that light treats them differently.
import * as THREE from 'three';
import { paint } from './room.js';
import { drawFace, tones, mix } from './face.js';

const HD = 8,
  P = 1 / HD; // one real pixel
const css = (hex, l = 1, a = 1) => {
  const f = v => Math.max(0, Math.min(255, Math.round(v * l)));
  return `rgba(${f(hex >> 16)},${f((hex >> 8) & 255)},${f(hex & 255)},${a})`;
};
const seeded = s => () => ((s = (s * 16807) % 2147483647) & 0xffffff) / 0x1000000;
export const luma = hex => ((hex >> 16) * 0.3 + ((hex >> 8) & 255) * 0.59 + (hex & 255) * 0.11) / 255;

export function skinSheet(k) {
  const rnd = seeded(77),
    snap = v => Math.round(v * HD) / HD,
    light = k.trim ?? 0xf4f1ea,
    panel = k.panel ?? light,
    stripe = k.stripe ?? k.shirt,
    sock = k.sock ?? 0xf4f1ea;
  let g;
  const box = (x, y, w, h, c) => {
    g.fillStyle = c;
    g.fillRect(snap(x), snap(y), snap(w), snap(h));
  };
  const clip = (x, y, w, h, f) => {
    g.save();
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();
    f();
    g.restore();
  };
  // woven cloth: a tight check, a slower mottle, and long soft creases drawn as rows of pixels
  function fabric(x, y, w, h, hex, { knit = false } = {}) {
    box(x, y, w, h, css(hex));
    for (let i = 0; i < w * h * 1.6; i++) {
      const u = x + rnd() * w,
        v = y + rnd() * h;
      box(u, v, 0.5 + rnd(), 0.25, rnd() < 0.5 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,25,.05)');
    }
    for (let v = 0; v < h * HD; v += 2)
      for (let u = v & 2 ? 1 : 0; u < w * HD; u += knit ? 2 : 4)
        box(x + u * P, y + v * P, P * (knit ? 1 : 2), P, 'rgba(0,0,25,.13)');
  }
  function crease(x, y, len, lean, dark = 0.17, wide = 0.9) {
    for (let i = 0; i < len * HD; i++) {
      const t = i / (len * HD),
        a = Math.sin(Math.PI * t),
        u = x + lean * t + Math.sin(t * 5 + x) * 0.25;
      box(u, y + i * P, wide * a, P, `rgba(0,0,25,${dark * a})`);
      box(u - 0.55 * a, y + i * P, 0.5 * a, P, `rgba(255,255,255,${dark * 0.75 * a})`);
    }
  }
  const stitch = (x, y, n, dx, dy, c = 'rgba(0,0,20,.3)') => {
    for (let i = 0; i < n; i++) box(x + dx * i, y + dy * i, dx ? 0.25 : P, dy ? 0.25 : P, c);
  };
  function flesh(x, y, w, h) {
    box(x, y, w, h, css(k.skin));
    for (let i = 0; i < w * h * 2; i++)
      box(x + rnd() * w, y + rnd() * h, 0.25, 0.25, rnd() < 0.5 ? 'rgba(255,225,190,.05)' : 'rgba(110,30,20,.045)');
  }
  // muscle, as flat shapes of light and shade: repeated round the limb, so it reads from any side
  function muscle(x, y, w, h, n = 4) {
    const t = tones(k.skin),
      part = w / n;
    for (let i = 0; i < n; i++)
      for (const [at, wide, colour, a] of [
        [0, 0.16, t.low, 0.6],
        [0.42, 0.24, t.high, 0.34],
      ]) {
        g.fillStyle = css(colour, 1, a);
        g.beginPath();
        g.ellipse(x + part * (i + at + wide / 2), y + h / 2, (part * wide) / 2, h * 0.42, 0, 0, 7);
        g.fill();
      }
  }
  const shadeOver = (x, y, w, h, a0, a1, vertical = true) => {
    const s = vertical ? g.createLinearGradient(0, y, 0, y + h) : g.createLinearGradient(x, 0, x + w, 0);
    s.addColorStop(0, `rgba(20,5,25,${a0})`);
    s.addColorStop(1, `rgba(20,5,25,${a1})`);
    g.fillStyle = s;
    g.fillRect(x, y, w, h);
  };

  // chest in the middle (32), back at both ends
  function pattern() {
    const c = css(panel),
      d = css(k.dark ?? k.shirt),
      poly = (pts, colour) => {
        g.fillStyle = colour;
        g.beginPath();
        pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
        g.fill();
      };
    for (const o of [-32, 0, 32]) {
      const m = 32 + o; // the middle of the chest, and of the back
      if (k.pattern === 'sash') {
        poly(
          [
            [m - 14, 3],
            [m - 6, 3],
            [m + 14, 34],
            [m + 14, 40],
            [m + 9, 40],
          ],
          c,
        );
        poly(
          [
            [m - 14, 3],
            [m - 13, 3],
            [m + 10, 40],
            [m + 9, 40],
          ],
          d,
        );
      }
      if (k.pattern === 'stripes')
        for (const y of [15, 21, 27]) {
          box(m - 16, y, 32, 3, c);
          box(m - 16, y + 3, 32, 0.4, 'rgba(0,0,30,.3)');
        }
      if (k.pattern === 'bolt') {
        poly(
          [
            [m + 8, 3],
            [m - 7, 19],
            [m - 0.5, 19],
            [m - 9, 38],
            [m + 10, 16],
            [m + 3, 16],
            [m + 14, 3],
          ],
          d,
        );
        poly(
          [
            [m + 8.6, 3],
            [m - 5.4, 18],
            [m + 1, 18],
            [m - 6, 34],
            [m + 8, 17],
            [m + 1.8, 17],
            [m + 13, 3],
          ],
          c,
        );
      }
      if (k.pattern === 'flame')
        for (const [h, colour] of [
          [20, d],
          [17, c],
          [9, css(k.shirt)],
        ])
          poly(
            [
              [m - 16, 40],
              [m - 16, 40 - h * 0.7],
              [m - 12, 40 - h * 0.4],
              [m - 9, 40 - h],
              [m - 5, 40 - h * 0.45],
              [m, 40 - h * 1.25],
              [m + 4, 40 - h * 0.5],
              [m + 8, 40 - h * 0.95],
              [m + 12, 40 - h * 0.4],
              [m + 16, 40 - h * 0.7],
              [m + 16, 40],
            ],
            colour,
          );
    }
    // the kits of the career shop: all the way round, so they repeat every 32 units
    if (k.pattern === 'waves')
      for (let y = 8; y < 40; y += 6) {
        g.strokeStyle = y % 12 < 6 ? c : css(panel, 0.6);
        g.lineWidth = 1.5;
        g.beginPath();
        for (let x = 0; x <= 64; x++) g.lineTo(x, y + Math.sin((x / 16) * Math.PI) * 1.8 + (y - 20) * 0.05);
        g.stroke();
      }
    if (k.pattern === 'tiger')
      for (const o of [-32, 0, 32])
        for (let i = 0; i < 6; i++)
          for (const s of [-1, 1]) {
            const m = 32 + o,
              y = 5 + i * 6 + (s > 0 ? 2 : 0);
            poly(
              [
                [m + s * 16, y - 1.6],
                [m + s * 9, y + 0.4],
                [m + s * (3 + (i % 2) * 2.5), y + 3.6],
                [m + s * 10, y + 2.6],
                [m + s * 16, y + 1.8],
              ],
              c,
            );
          }
    if (k.pattern === 'checks')
      for (let y = 0; y < 10; y++) for (let x = y % 2; x < 16; x += 2) box(x * 4, y * 4, 4, 4, c);
    if (k.pattern === 'stars')
      for (const o of [0, 32]) {
        const at = [
          [5, 7, 1.6],
          [13, 13, 2.6],
          [24, 9, 1.8],
          [28, 19, 2.8],
          [17, 24, 1.7],
          [7, 29, 2.5],
          [22, 34, 2],
        ];
        g.strokeStyle = css(panel, 1, 0.45);
        g.lineWidth = 0.5;
        g.beginPath();
        for (const [x, y] of at) g.lineTo(x + o, y);
        g.stroke();
        for (const [x, y, r] of at)
          poly(
            Array.from({ length: 10 }, (_, i) => {
              const a = (i * Math.PI) / 5 - Math.PI / 2,
                q = i % 2 ? r * 0.42 : r;
              return [x + o + Math.cos(a) * q, y + Math.sin(a) * q];
            }),
            c,
          );
      }
    if (k.pattern === 'feathers')
      for (let row = 6; row >= 0; row--)
        for (let i = -1; i < 9; i++) {
          const x = i * 8 + (row % 2) * 4 + 4,
            y = row * 6 + 1;
          g.fillStyle = row % 2 ? css(k.shirt) : css(k.shirt, 0.86);
          g.beginPath();
          g.ellipse(x, y, 4.2, 6.5, 0, 0, Math.PI);
          g.fill();
          g.strokeStyle = c;
          g.lineWidth = 0.7;
          g.stroke();
          box(x - 0.25, y, 0.5, 5.4, c);
        }
    if (k.pattern === 'split') {
      box(32, 0, 32, 40, c);
      for (const x of [31.7, 63.6]) box(x, 0, 0.6, 40, d);
      box(0, 0, 0.4, 40, d);
    }
  }

  function draw(c) {
    g = c;
    // ---- shirt: x 32 is the chest, the back joins up at 0 and 64
    clip(0, 0, 64, 40, () => {
      fabric(0, 0, 64, 40, k.shirt);
      pattern();
      for (const x of ['split', 'waves', 'tiger', 'checks', 'stars', 'feathers'].includes(k.pattern) ? [] : [12, 44]) {
        fabric(x, 13, 9, 27, panel);
        for (const e of [x - 0.5, x + 9]) box(e, 13, 0.5, 27, css(k.dark ?? k.shirt, 0.75));
        stitch(x + 0.5, 13.5, 60, 0, 0.45);
        stitch(x + 8.4, 13.5, 60, 0, 0.45);
      }
      for (const [x, y, l, s] of [
        [23, 27, 11, 2.5],
        [40, 27, 11, -2.5],
        [27, 31, 8, 1],
        [36, 30, 9, -1],
        [22, 8, 7, 3.5],
        [41, 8, 7, -3.5],
        [55, 26, 13, -2],
        [9, 26, 13, 2],
        [59, 31, 8, -0.6],
        [4, 31, 8, 0.6],
        [16, 24, 14, 1],
        [48, 24, 14, -1],
      ])
        crease(x, y, l, s);
      box(0, 0, 64, 3, css(light)); // collar
      for (let x = 0; x < 64; x += 0.5) box(x, 0, 0.25, 2.6, 'rgba(0,0,30,.1)');
      box(0, 2.75, 64, 0.35, 'rgba(0,0,30,.35)');
      stitch(0, 3.5, 128, 0.5, 0);
      box(0, 38, 64, 2, css(light));
      box(0, 37.75, 64, 0.25, 'rgba(0,0,30,.35)');
      stitch(0, 38.6, 128, 0.5, 0);
      // badge: a shuttlecock on a shield
      box(37.5, 9.5, 4.5, 4.5, css(light));
      box(38, 14, 3.5, 0.5, css(light));
      box(38, 10, 3.5, 3.5, css(k.dark ?? k.shirt));
      for (const [x, y, w] of [
        [38.5, 10.5, 2.5],
        [38.75, 11, 2],
        [39, 11.5, 1.5],
        [39.25, 12.25, 1],
      ])
        box(x, y, w, 0.4, css(light));
      if (k.logo) {
        // the sponsor, across the chest
        g.textAlign = 'center';
        g.textBaseline = 'alphabetic';
        let size = 9;
        g.font = `${size}px "Jersey 10", monospace`;
        const wide = g.measureText(k.logo).width;
        if (wide > 21) size *= 21 / wide;
        g.font = `${size}px "Jersey 10", monospace`;
        g.lineWidth = 1.2;
        g.lineJoin = 'round';
        g.strokeStyle = typeof k.ink === 'number' && luma(k.ink) < 0.4 ? '#f7f1e2' : '#1a1622';
        g.strokeText(k.logo, 32, 23);
        g.fillStyle = typeof k.ink === 'number' ? css(k.ink) : css(light);
        g.fillText(k.logo, 32, 23);
      }
      // number and name across the back
      const ink = typeof k.ink === 'number' ? css(k.ink) : (k.ink ?? css(light)),
        n = String(k.number ?? '');
      g.textAlign = 'center';
      g.textBaseline = 'alphabetic';
      for (const x of [0, 64]) {
        g.font = `${n.length > 1 ? 20 : 23}px "Jersey 10", monospace`;
        if (k.pattern && k.pattern !== 'plain') {
          g.lineWidth = 1.6;
          g.strokeStyle = typeof k.ink === 'number' && luma(k.ink) < 0.4 ? '#f7f1e2' : '#1a1622';
          g.lineJoin = 'round';
          g.strokeText(n, x, 27.5);
        }
        g.fillStyle = 'rgba(0,0,30,.28)';
        g.fillText(n, x + 0.4, 27.9);
        g.fillStyle = ink;
        g.fillText(n, x, 27.5);
        if (k.name) {
          let size = 7.5;
          g.font = `${size}px "Jersey 10", monospace`;
          const wide = g.measureText(k.name).width;
          if (wide > 16.5) size *= 16.5 / wide;
          g.font = `${size}px "Jersey 10", monospace`;
          if (k.pattern && k.pattern !== 'plain') g.strokeText(k.name, x, 11);
          g.fillStyle = ink;
          g.fillText(k.name, x, 11);
        }
      }
      shadeOver(0, 30, 64, 10, 0, 0.12);
    });
    // ---- sleeve
    clip(96, 40, 32, 16, () => {
      fabric(96, 40, 32, 16, k.shirt);
      for (const x of [100, 106, 113, 119, 125]) crease(x, 41, 8, (rnd() - 0.5) * 3, 0.13);
      box(96, 51, 32, 0.4, 'rgba(0,0,30,.35)');
      box(96, 52.5, 32, 3.5, css(light));
      stitch(96, 53, 64, 0.5, 0);
      box(96, 54.4, 32, 0.5, css(stripe, 0.95));
      box(96, 55.4, 32, 0.6, 'rgba(0,0,30,.25)');
    });
    // ---- shorts, and the seat that joins them
    clip(0, 40, 32, 24, () => {
      fabric(0, 40, 32, 24, k.shorts);
      for (const x of [7, 23]) {
        box(x, 40, 3, 24, css(stripe));
        box(x - 0.25, 40, 0.25, 24, 'rgba(0,0,30,.3)');
        box(x + 3, 40, 0.25, 24, 'rgba(0,0,30,.3)');
      }
      for (const [x, l, s] of [
        [3, 14, 1.5],
        [13, 16, -1.5],
        [18, 12, 1],
        [29, 14, -1],
      ])
        crease(x, 43, l, s, 0.2, 1.1);
      box(0, 61, 32, 2.4, css(stripe));
      box(0, 60.7, 32, 0.3, 'rgba(0,0,30,.3)');
      stitch(0, 61.6, 64, 0.5, 0);
      box(0, 63.4, 32, 0.6, 'rgba(0,0,30,.35)');
    });
    // ---- thigh, waistband and seat
    flesh(0, 64, 32, 16);
    muscle(0, 64, 32, 16, 3);
    shadeOver(0, 64, 32, 5, 0.22, 0);
    fabric(0, 82, 32, 10, k.skirt ?? k.shorts);
    box(0, 80, 32, 2, css(k.skirt ? light : stripe));
    for (let x = 0; x < 32; x += 0.5) box(x, 80, 0.25, 2, 'rgba(0,0,30,.12)');
    // ---- shin and sock
    flesh(32, 64, 32, 12);
    box(45, 64.5, 6, 3, 'rgba(255,205,175,.16)'); // kneecap
    box(45, 68, 6, 0.4, 'rgba(90,20,10,.2)');
    clip(32, 75, 32, 21, () => {
      fabric(32, 75, 32, 21, sock, { knit: true });
      for (let x = 32; x < 64; x += 0.75) box(x, 75, 0.25, 21, 'rgba(0,0,30,.1)'); // ribs
      box(32, 75, 32, 0.5, 'rgba(0,0,30,.3)');
      for (const y of [78, 82]) {
        box(32, y, 32, 2, css(stripe));
        for (let x = 32; x < 64; x += 0.75) box(x, y, 0.25, 2, 'rgba(0,0,30,.16)');
      }
      crease(40, 88, 6, 2, 0.15);
      crease(54, 87, 6, -2, 0.15);
    });
    // ---- arms and hands
    flesh(64, 40, 32, 16);
    flesh(64, 56, 32, 16);
    if (!k.woman || k.build === 'strong') muscle(64, 40, 32, 16, 3);
    muscle(64, 56, 32, 10, 3);
    for (let i = 0; i < 90; i++) box(64 + rnd() * 32, 57 + rnd() * 9, P, 0.5, css(k.hair, 1, 0.13));
    clip(64, 66, 32, 6, () => {
      fabric(64, 67, 32, 3, light, { knit: true });
      box(64, 68.2, 32, 0.6, css(stripe));
      box(64, 66.6, 32, 0.4, 'rgba(70,20,10,.4)');
      box(64, 70, 32, 0.4, 'rgba(70,20,10,.4)');
    });
    flesh(96, 56, 32, 16);
    for (let x = 100; x < 128; x += 4) {
      box(x, 64.5, 0.4, 5, 'rgba(80,25,10,.5)');
      box(x + 0.4, 64.5, 0.3, 5, 'rgba(255,220,190,.16)');
      box(x + 1.6, 63.5, 1.4, 0.3, 'rgba(80,25,10,.25)'); // knuckles
      box(x + 1.7, 68.7, 1.2, 1, 'rgba(255,225,205,.4)'); // nails
    }
    // ---- hair: locks of strands
    clip(32, 40, 32, 24, () => {
      // flat colour, a few long strands, and one hard band of shine: hair as an anime paints it
      const pale = luma(k.hair) < 0.25 ? css(mix(k.hair, 0xa9b4ff, 0.3)) : css(mix(k.hair, 0xffffff, 0.4));
      box(32, 40, 32, 24, css(k.hair));
      for (let x = 38; x < 64; x += 1) {
        if (rnd() < 0.45) box(x, 40, 1, 24, css(k.hair, 0.86));
        box(x, 40, 1, 1 + rnd() * 3, css(k.hair, 0.7));
        if (rnd() < 0.62) box(x + 0.1, 46 + rnd() * 1.4, 0.8, 2 + rnd() * 2.2, pale);
        if (rnd() < 0.3) box(x, 42 + rnd() * 6, 0.25, 22, css(k.hair, 0.55));
      }
      const dye = k.dye ?? 0xd8488f;
      if (k.dyed === 'tips') {
        const f = g.createLinearGradient(0, 51.5, 0, 57);
        f.addColorStop(0, css(dye, 1, 0));
        f.addColorStop(1, css(dye));
        g.fillStyle = f;
        g.fillRect(38, 51.5, 26, 13);
      }
      box(32, 40, 6, 24, css(k.dyed === 'streak' ? dye : k.hair));
      for (let x = 32.5; x < 38; x += 1.7) box(x, 41, 0.3, 23, css(k.dyed === 'streak' ? dye : k.hair, 0.72));
    });
    // ---- shoes: toe at the top, laces down the middle, soles at the sides
    clip(64, 72, 32, 24, () => {
      box(64, 72, 32, 24, css(0xb98a4e));
      for (let y = 72; y < 96; y += 1) for (const x of [64, 91]) box(x, y, 6, 0.4, 'rgba(60,30,0,.3)'); // gum tread
      for (const x of [70, 89]) box(x, 72, 2, 24, '#eef0ee');
      const shoe = k.shoe ?? 0xfaf8f2,
        flash = k.flash ?? k.shirt;
      fabric(72, 72, 17, 24, shoe);
      box(72, 72, 17, 5, css(k.sole ?? 0xe8623a));
      for (let x = 72.5; x < 89; x += 1)
        for (let y = 73; y < 76.5; y += 1) box(x + (y % 2) * 0.5, y, 0.25, 0.25, 'rgba(0,0,30,.3)');
      box(72, 77, 17, 0.3, 'rgba(0,0,30,.35)');
      box(77, 78.5, 7, 11, css(shoe, 0.86)); // tongue
      for (let y = 79.5; y < 89; y += 1.6) {
        box(77.5, y, 6, 0.6, '#ffffff');
        box(77.5, y + 0.6, 6, 0.3, 'rgba(0,0,30,.35)');
        for (const x of [77, 83.5]) box(x, y, 0.5, 0.5, css(flash));
      }
      for (const [x, d] of [
        [72, 1],
        [84.5, -1],
      ])
        for (let i = 0; i < 4.5 * HD; i++) {
          const y = 84.5 + (d > 0 ? i : 4.5 * HD - i) * P * 0.5;
          box(x + i * P, y, P, 2.2, css(flash));
          box(x + i * P, y + 2.7, P, 0.7, css(flash));
        }
      box(72, 92, 17, 4, css(flash));
      stitch(72, 91.5, 34, 0.5, 0);
    });
    // ---- headband, or more hair where there is none
    clip(64, 96, 32, 8, () => {
      const band = k.headband === undefined ? light : k.headband;
      if (band === null) {
        box(64, 96, 32, 8, css(k.hair, 0.8));
      } else {
        fabric(64, 96, 32, 8, band, { knit: true });
        box(64, 98.6, 32, 0.8, css(stripe));
        box(64, 102.4, 32, 1.6, 'rgba(0,0,30,.22)');
      }
    });
    // ---- skirt: pleats
    clip(0, 96, 48, 24, () => {
      const cloth = k.skirt ?? k.shorts;
      fabric(0, 96, 48, 24, cloth);
      for (let x = 0; x < 48; x += 4) {
        box(x, 98, 1.6, 22, 'rgba(0,0,20,.34)');
        box(x + 1.6, 98, 0.35, 22, 'rgba(0,0,20,.5)');
        box(x + 2, 98, 0.4, 22, 'rgba(255,255,255,.17)');
      }
      box(0, 96, 48, 2, css(light));
      box(0, 116.2, 48, 0.6, css(stripe));
      box(0, 117.3, 48, 2.7, css(light));
      stitch(0, 117.8, 96, 0.5, 0);
    });
    face();
  }

  function face() {
    flesh(64, 0, 64, 40);
    clip(64, 0, 64, 40, () => {
      g.translate(96, 0);
      drawFace(g, k, 'neutral', { wide: 1.3 });
    });
  }

  const map = paint(128, 128, draw, { repeat: false, hd: HD, soft: true });
  map.flipY = false;
  map.userData.redraw = () => {
    draw(map.image.getContext('2d'));
    map.needsUpdate = true;
  };
  // red: skin, green: hair, blue: the face, which takes light in two flat steps
  const mask = paint(
    128,
    128,
    m => {
      m.fillStyle = '#000';
      m.fillRect(0, 0, 128, 128);
      m.fillStyle = '#f00';
      for (const r of [
        [64, 0, 64, 40],
        [64, 40, 32, 27],
        [64, 70, 32, 2],
        [96, 56, 32, 16],
        [0, 64, 32, 16],
        [32, 64, 32, 11],
      ])
        m.fillRect(...r);
      m.fillStyle = '#f0f';
      m.fillRect(64, 0, 64, 40);
      m.fillStyle = '#0f0';
      m.fillRect(32, 40, 32, 24);
      if (k.headband === null) m.fillRect(64, 96, 32, 8);
    },
    { repeat: false },
  );
  mask.flipY = false;
  mask.colorSpace = THREE.NoColorSpace;
  return { map, mask };
}
