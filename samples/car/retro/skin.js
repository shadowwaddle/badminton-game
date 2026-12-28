// Paints a player: one sheet of fine pixels laid out like the original art (128 units square), in any colours. A second sheet says what is skin and
// what is hair, so that light treats them differently.
import * as THREE from 'three';
import { paint } from './paint.js';
import { drawFace, tones, tone, mix } from './face.js';
import { swatch } from './wear.js';
import { SOCKS, SLEEVE } from './body.js';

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
    sock = k.sock ?? 0xf4f1ea,
    shorts = k.shorts,
    sleeved = k.top === 'long' || k.top === 'jacket',
    legs = k.bottom === 'pants' || k.bottom === 'leggings' || k.bottom === 'layered',
    dip = (hex, n = 0.8) => mix(hex, 0x1a0b3a, 1 - n); // the shaded side of a colour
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
    for (let i = 0; i < w * h * 0.5; i++) {
      const u = x + rnd() * w,
        v = y + rnd() * h;
      box(u, v, 0.5 + rnd(), 0.25, rnd() < 0.5 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,25,.05)');
    }
    for (let v = 0; v < h * HD; v += 2)
      for (let u = v & 2 ? 1 : 0; u < w * HD; u += knit ? 2 : 4)
        box(x + u * P, y + v * P, P * (knit ? 1 : 2), P, knit ? 'rgba(0,0,25,.09)' : 'rgba(0,0,25,.045)');
  }
  function crease(x, y, len, lean, dark = 0.17, wide = 0.9) {
    dark *= 0.6;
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
  // Muscle, as an anime paints it: a few flat shapes of shade and light where one muscle ends and the next begins. Each is [middle, y, half as wide,
  // half as high, how strong, lean]; more than nothing is light, less is shade. x runs from the back, round the front at the middle, to the back again.
  function muscle(x, y, w, h, list) {
    const t = tones(k.skin),
      power = (k.build === 'slim' ? 0.75 : k.build === 'strong' ? 1.25 : 1) * (k.woman ? 0.72 : 1);
    clip(x, y, w, h, () => {
      for (const [mx, my, rx, ry, a, lean = 0] of list)
        for (const o of [-w, 0, w]) {
          g.fillStyle = css(a < 0 ? t.low : t.high, 1, Math.min(0.8, Math.abs(a) * power));
          g.beginPath();
          g.ellipse(x + mx + o, my, rx, ry, lean, 0, 7);
          g.fill();
        }
    });
  }
  const shadeOver = (x, y, w, h, a0, a1, vertical = true) => {
    const s = vertical ? g.createLinearGradient(0, y, 0, y + h) : g.createLinearGradient(x, 0, x + w, 0);
    s.addColorStop(0, `rgba(20,5,25,${a0})`);
    s.addColorStop(1, `rgba(20,5,25,${a1})`);
    g.fillStyle = s;
    g.fillRect(x, y, w, h);
  };

  const poly2 = (pts, c) => {
    g.fillStyle = c;
    g.beginPath();
    for (const p of pts) g.lineTo(...p);
    g.fill();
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
    if (k.pattern === 'panels')
      // a second tone over the shoulders, its edge cut like the barbs of a feather, and down the sides, in at the waist
      for (const m of [16, 48]) {
        const wing = [
            [10.4, 2.6],
            [9.4, 8],
            [7.4, 6.8],
            [6.6, 11.2],
            [4.8, 9.8],
            [4, 14.4],
          ],
          flank = Array.from({ length: 15 }, (_, i) => [3.6 + 3 * Math.cos((i / 14) * 5.6 + 0.3), 13.4 + i * 1.9]),
          second = css(tone(k.shirt));
        for (const edge of [wing, flank]) {
          poly([...edge.map(([x, y]) => [m - x, y]), ...edge.map(([x, y]) => [m + x, y]).reverse()], second);
          g.strokeStyle = c;
          g.lineWidth = 0.75;
          g.lineJoin = 'miter';
          for (const s of [-1, 1]) {
            g.beginPath();
            for (const [x, y] of edge) g.lineTo(m + s * x, y);
            g.stroke();
          }
        }
      }
    if (k.pattern === 'sides')
      for (const x of [11, 45]) {
        box(x, 10, 8, 30, c);
        for (const e of [x - 0.6, x + 8]) box(e, 10, 0.6, 30, d);
      }
    if (k.pattern === 'fade') {
      const f = g.createLinearGradient(0, 9, 0, 37);
      f.addColorStop(0, css(panel, 1, 0));
      f.addColorStop(1, c);
      g.fillStyle = f;
      g.fillRect(0, 0, 64, 40);
    }
    if (k.pattern === 'block') {
      box(0, 0, 64, 14, c);
      box(0, 14, 64, 0.9, d);
    }
    if (k.pattern === 'pins') for (let x = 1; x < 64; x += 4) box(x, 0, 0.7, 40, css(panel, 1, 0.85));
    if (k.pattern === 'argyle')
      for (let y = 4; y < 44; y += 10)
        for (let x = 0; x <= 64; x += 8) {
          poly(
            [
              [x, y - 5],
              [x + 4, y],
              [x, y + 5],
              [x - 4, y],
            ],
            css(panel, 1, 0.8),
          );
          g.strokeStyle = css(k.dark ?? k.shirt, 1, 0.45);
          g.lineWidth = 0.35;
          g.beginPath();
          g.moveTo(x - 8, y - 5);
          g.lineTo(x, y + 5);
          g.lineTo(x + 8, y - 5);
          g.stroke();
        }
    if (k.pattern === 'petals' || k.pattern === 'hearts')
      for (const o of [0, 32])
        for (const [x, y, r, turn] of [
          [4, 8, 2.1, 0.3],
          [12.5, 5, 1.5, -0.6],
          [20, 11, 2.3, 0.9],
          [28, 6, 1.6, -0.2],
          [9, 17, 1.6, 1.4],
          [25.5, 19, 1.9, 0.4],
          [3, 27, 1.8, -0.9],
          [15.5, 24, 2.1, 0.1],
          [28, 30, 2.2, 1.1],
          [9.5, 34, 2.2, -0.4],
          [20, 35, 1.6, 0.6],
        ]) {
          g.save();
          g.translate(x + o, y);
          g.scale(r, r);
          g.fillStyle = c;
          if (k.pattern === 'hearts') {
            g.rotate(turn * 0.35);
            g.beginPath();
            g.moveTo(0, 1);
            g.bezierCurveTo(-1.7, -0.2, -0.9, -1.5, 0, -0.5);
            g.bezierCurveTo(0.9, -1.5, 1.7, -0.2, 0, 1);
            g.fill();
          } else {
            // a blossom of five petals
            g.rotate(turn);
            for (let i = 0; i < 5; i++) {
              g.rotate((Math.PI * 2) / 5);
              g.beginPath();
              g.ellipse(0, -0.62, 0.42, 0.55, 0, 0, 7);
              g.fill();
            }
            g.fillStyle = css(0xf5c542);
            g.beginPath();
            g.arc(0, 0, 0.24, 0, 7);
            g.fill();
          }
          g.restore();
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
      for (const [x, y, l, s] of [
        [22, 27, 11, 2.5],
        [41, 27, 11, -2.5],
        [55, 26, 13, -2],
        [9, 26, 13, 2],
        [16, 24, 14, 1],
        [48, 24, 14, -1],
      ])
        crease(x, y, l, s);
      // neck, front and hem, by the kind of top
      if (k.top === 'jacket') {
        box(0, 35.6, 64, 4.4, css(light));
        for (let x = 0; x < 64; x += 1) box(x, 35.6, 0.3, 4.4, 'rgba(0,0,30,.13)');
        box(31.2, 0, 1.6, 36, css(light));
        box(31.8, 0, 0.4, 36, css(k.dark ?? k.shirt));
        box(31.4, 6, 1.2, 2, css(0xf5c542));
      } else if (k.top === 'polo') {
        box(0, 0, 64, 2, css(light));
        box(30.4, 0, 3.2, 10, css(light));
        box(33.3, 0, 0.4, 10, 'rgba(0,0,30,.28)');
        for (const y of [3.6, 7]) box(31.6, y, 0.9, 0.9, css(k.dark ?? k.shirt));
      } else if (k.top === 'dress') {
        poly2(
          [
            [27, 0],
            [37, 0],
            [32, 7.5],
          ],
          css(k.skin),
        );
        for (const s of [-1, 1])
          poly2(
            [
              [32 + s * 5, 0],
              [32 + s * 6.6, 0],
              [32, 9.4],
              [32, 7.5],
            ],
            css(light),
          );
        box(0, 0, 25.4, 1.5, css(light));
        box(38.6, 0, 25.4, 1.5, css(light));
        box(0, 33, 64, 2.4, css(light));
        box(0, 35.2, 64, 0.3, 'rgba(0,0,30,.25)');
      } else {
        box(0, 0, 64, k.top === 'sleeveless' ? 1.8 : 2.6, css(light));
        box(0, k.top === 'sleeveless' ? 1.8 : 2.6, 64, 0.3, 'rgba(0,0,30,.3)');
        box(0, 38.6, 64, 1.4, css(light));
      }
      // badge: a shuttlecock on a shield
      const at = k.pattern === 'panels' ? -3.4 : 0; // clear of the shoulder panel
      box(at + 37.5, 9.5, 4.5, 4.5, css(light));
      box(at + 38, 14, 3.5, 0.5, css(light));
      box(at + 38, 10, 3.5, 3.5, css(k.dark ?? k.shirt));
      for (const [x, y, w] of [
        [38.5, 10.5, 2.5],
        [38.75, 11, 2],
        [39, 11.5, 1.5],
        [39.25, 12.25, 1],
      ])
        box(at + x, y, w, 0.4, css(light));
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
          const room = k.pattern === 'panels' ? 14 : 16.5;
          if (wide > room) size *= room / wide;
          g.font = `${size}px "Jersey 10", monospace`;
          if (k.pattern && k.pattern !== 'plain') g.strokeText(k.name, x, 11);
          g.fillStyle = ink;
          g.fillText(k.name, x, 11);
        }
      }
      shadeOver(0, 30, 64, 10, 0, 0.12);
    });
    // ---- sleeve
    const arm =
      k.pattern === 'block' || k.pattern === 'split' ? panel : k.pattern === 'panels' ? tone(k.shirt) : k.shirt;
    clip(96, 40, 32, 16, () => {
      fabric(96, 40, 32, 16, arm);
      for (const x of [100, 113, 125]) crease(x, 41, 8, (rnd() - 0.5) * 3, 0.13);
      if (!sleeved) {
        box(96, 53, 32, 3, css(arm === panel ? k.shirt : light));
        box(96, 52.7, 32, 0.3, 'rgba(0,0,30,.3)');
      }
    });
    // ---- shorts, and the seat that joins them
    clip(0, 40, 32, 24, () => {
      fabric(0, 40, 32, 24, shorts);
      for (const x of [7.4, 23.4])
        if (k.pattern === 'panels') {
          // the feather again: a blade that widens towards the hem
          const blade = side => [
            [x + 1.1 + side * 0.4, 44],
            [x + 1.1 + side * 1.7, 53],
            [x + 1.1 + side * 3.6, 62],
          ];
          poly2([...blade(-1), ...blade(1).reverse()], css(tone(shorts)));
          g.strokeStyle = css(stripe);
          g.lineWidth = 0.6;
          for (const s of [-1, 1]) {
            g.beginPath();
            for (const p of blade(s)) g.lineTo(...p);
            g.stroke();
          }
        } else {
          box(x, 40, 2.2, 24, css(stripe));
          box(x - 0.3, 40, 0.3, 24, 'rgba(0,0,30,.22)');
        }
      for (const [x, l, s] of [
        [3, 14, 1.5],
        [18, 12, 1],
        [29, 14, -1],
      ])
        crease(x, 43, l, s, 0.2, 1.1);
      box(0, 61.6, 32, 2.4, css(stripe));
      box(0, 61.3, 32, 0.3, 'rgba(0,0,30,.25)');
    });
    // ---- legs: skin, or the cloth of leggings and trousers, with close shorts under any skirt
    const long = k.bottom === 'layered' ? 0x2a2638 : shorts;
    if (legs) {
      fabric(0, 64, 32, 16, long);
      fabric(32, 64, 32, 32, long);
      if (k.bottom === 'layered') {
        flesh(32, 80, 32, 16);
        box(32, 79, 32, 1, css(light));
      } else
        for (const [o, h] of [
          [0, 16],
          [32, 32],
        ])
          for (const x of [7, 23]) {
            box(o + x, 64, k.bottom === 'pants' ? 2.6 : 1.4, h, css(stripe));
            if (k.bottom === 'pants') box(o + x + 1.05, 64, 0.5, h, css(shorts));
          }
      if (k.bottom === 'pants') {
        for (const x of [36, 45, 57]) crease(x, 80, 12, 1.5, 0.22, 1.1);
        box(32, 91.6, 32, 4.4, css(dip(shorts, 0.86)));
        for (let x = 32; x < 64; x += 1) box(x, 91.6, 0.3, 4.4, 'rgba(0,0,30,.15)');
      }
    } else {
      flesh(0, 64, 32, 16);
      muscle(0, 64, 32, 16, [
        [16, 70, 3.2, 8, 0.34], // front of the thigh
        [9.2, 72, 0.7, 7, -0.5, -0.06],
        [22.8, 72, 0.7, 7, -0.5, 0.06],
        [12.2, 77, 1.7, 2.6, 0.3, -0.35], // the two drops over the knee
        [19.8, 77, 1.7, 2.6, 0.3, 0.35],
        [16, 79.4, 3.4, 0.7, -0.4],
        [0, 72, 0.6, 7, -0.5], // hamstrings
        [4.6, 71, 1.6, 6, 0.22],
        [27.4, 71, 1.6, 6, 0.22],
      ]);
      flesh(32, 64, 32, 32);
      muscle(32, 64, 32, 32, [
        [16, 65.6, 2.6, 2, 0.42], // kneecap
        [13.2, 67.6, 0.8, 1.6, -0.5, -0.5],
        [18.8, 67.6, 0.8, 1.6, -0.5, 0.5],
        [16, 78, 0.8, 9, 0.35], // shin
        [0, 73, 0.6, 5, -0.55], // the two halves of the calf, and where they end
        [3.6, 73, 2, 5.4, 0.3, 0.05],
        [28.4, 73, 2, 5.4, 0.3, -0.05],
        [3.4, 79.4, 3, 0.8, -0.5, 0.3],
        [28.6, 79.4, 3, 0.8, -0.5, -0.3],
        [8.6, 75, 0.6, 6, -0.4],
        [23.4, 75, 0.6, 6, -0.4],
      ]);
      if (k.skirt) {
        fabric(0, 64, 32, 6.4, dip(k.skirt, 0.72));
        box(0, 70.2, 32, 0.3, 'rgba(0,0,30,.3)');
      } else shadeOver(0, 64, 32, 6, 0.2, 0);
    }
    fabric(0, 82, 32, 10, shorts);
    box(0, 80, 32, 2, css(legs ? shorts : stripe));
    // ---- socks: where they start, on a leg that runs from 64 at the knee to 96 at the ankle
    const from = SOCKS[k.socks] ?? 81;
    if (k.bottom !== 'pants' && from < 96)
      clip(32, from, 32, 96 - from, () => {
        fabric(32, from, 32, 96 - from, sock, { knit: true });
        for (let x = 32; x < 64; x += 1) box(x, from, 0.25, 96 - from, 'rgba(0,0,30,.06)');
        box(32, from, 32, 1.5, css(k.socks === 'crew' || k.socks === 'knee' ? sock : sock, 0.93));
        box(32, from + 1.5, 32, 0.3, 'rgba(0,0,30,.2)');
        if (k.socks === 'striped') for (const y of [82, 85]) box(32, y, 32, 1.7, css(stripe));
        if (k.socks === 'calf') {
          // a deep band under the knee, a thin one below it, and a second tone up the back
          const second = css(tone(sock));
          poly2(
            [
              [32, from],
              [37.5, from],
              [35, 84],
              [33.4, 96],
              [32, 96],
            ],
            second,
          );
          poly2(
            [
              [64, from],
              [58.5, from],
              [61, 84],
              [62.6, 96],
              [64, 96],
            ],
            second,
          );
          box(
            32,
            from,
            32,
            3.2,
            css(luma(sock) - luma(stripe) < 0.12 && luma(stripe) - luma(sock) < 0.12 ? light : stripe),
          );
          box(32, from + 4, 32, 0.8, css(light === sock ? stripe : light));
        }
        if (k.socks === 'knee') for (const y of [68.8, 70.6]) box(32, y, 32, 0.9, css(stripe));
      });
    // ---- arms and hands
    flesh(64, 40, 32, 16);
    flesh(64, 56, 32, 16);
    if (sleeved) {
      fabric(64, 40, 32, 16, arm);
      fabric(64, 56, 32, 15, arm);
      for (const x of [68, 78, 89]) crease(x, 58, 8, 1.5, 0.18);
      if (k.top === 'jacket')
        for (const x of [71, 87])
          for (const [y, h] of [
            [40, 16],
            [56, 12],
          ])
            box(x, y, 1.8, h, css(light));
      box(64, 68, 32, 3, css(light));
      box(64, 67.7, 32, 0.3, 'rgba(0,0,30,.3)');
    } else {
      for (const s of [8, 24])
        muscle(64, 40, 32, 16, [
          [s, 43.4, 3, 3.2, 0.3], // shoulder
          [s, 47, 2.6, 0.7, -0.5],
        ]);
      muscle(64, 40, 32, 16, [
        [16, 49.4, 3, 3.6, 0.34], // biceps
        [11, 49.6, 0.6, 4.4, -0.5],
        [21, 49.6, 0.6, 4.4, -0.5],
        [16, 54.4, 3, 0.7, -0.45],
        [0, 48.6, 0.6, 4, -0.45], // triceps
        [4, 48.6, 1.8, 3.8, 0.24],
        [28, 48.6, 1.8, 3.8, 0.24],
      ]);
      muscle(64, 56, 32, 12, [
        [8, 60, 2.6, 3.6, 0.3],
        [24, 60, 2.6, 3.6, 0.3],
        [12.4, 61, 0.6, 4.6, -0.45, 0.08],
        [19.6, 61, 0.6, 4.6, -0.45, -0.08],
        [0, 61, 0.6, 5, -0.4],
      ]);
      if (k.top === 'sleeveless') {
        // the edge of the armhole
        box(64, 40, 32, 1.7, css(arm));
        box(64, 41.7, 32, 0.8, css(light));
      }
    }
    if (k.wrist === 'sleeve' || k.wrist === 'sleeves') {
      // arm sleeves: tight cloth, seams that follow the muscle, a grip band at the top
      const [x, y, w, h] = SLEEVE,
        c = k.cuff ?? light,
        second = css(tone(c));
      fabric(x, y, w, h, c, { knit: true });
      for (const m of [8, 24])
        poly2(
          [
            [x + m - 2.4, y],
            [x + m + 2.4, y],
            [x + m + 0.9, y + h * 0.7],
            [x + m, y + h],
            [x + m - 0.9, y + h * 0.7],
          ],
          second,
        );
      for (const m of [0, 16, 32]) crease(x + m, y + 2, h * 0.6, 0.6, 0.16);
      box(x, y, w, 1.8, second);
      box(x, y + 1.8, w, 0.45, css(light === c ? stripe : light));
      box(x, y + h - 1.2, w, 1.2, second);
    }
    flesh(96, 88, 32, 18); // neck and ears
    flesh(96, 56, 32, 16);
    for (let x = 100; x < 128; x += 4) {
      box(x, 64.5, 0.4, 5, 'rgba(80,25,10,.5)');
      box(x + 1.7, 68.7, 1.2, 1, 'rgba(255,225,205,.4)'); // nails
    }
    // ---- one flat square of each colour, for collars, bands and trinkets
    for (const [name, c] of Object.entries({
      second: light,
      cuff: k.cuff ?? light,
      band: k.band ?? stripe,
      gold: 0xf5c542,
      white: 0xfbf8f2,
      shirt: k.shirt,
      shorts,
      dark: 0x20242f,
    })) {
      const [x, y] = swatch(name);
      box(x, y, 8, 8, css(c));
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
    // ---- skirt: a waistband, folds in two flat tones and a line or two of trim
    if (k.skirt) {
      fabric(0, 96, 48, 24, k.skirt);
      const n = k.bottom === 'tiered' ? 14 : 24;
      for (let i = 0; i < n; i++) {
        const x = (i / n) * 47.6 + 0.2,
          w = 47.6 / n;
        poly2(
          [
            [x + w * 0.5, 99],
            [x + w * 0.94, 120],
            [x + w * 0.5, 120],
          ],
          css(dip(k.skirt, 0.8)),
        );
        box(x + w * 0.5, 99, 0.12, 21, css(dip(k.skirt, 0.55)));
      }
      const waist = k.top === 'dress' ? light : dip(k.skirt, 0.88);
      box(0, 96, 48, 2.2, css(waist));
      box(0, 98.2, 48, 0.3, 'rgba(0,0,30,.25)');
      const trim = luma(k.skirt) > 0.8 && luma(light) > 0.8 ? k.shirt : light === k.skirt ? k.shirt : light;
      if (k.bottom === 'tiered') box(0, 118.4, 48, 1.6, css(trim));
      else {
        box(0, 116, 48, 0.8, css(trim));
        box(0, 118, 48, 2, css(trim));
      }
    }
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
      const socks = Math.min(96, SOCKS[k.socks] ?? 81),
        bare = [
          [64, 0, 64, 40],
          [96, 56, 32, 16],
          [96, 88, 32, 18],
        ];
      if (!sleeved) bare.push([64, 40, 32, 16], [64, 56, 32, 16]);
      if (!legs) bare.push([0, k.skirt ? 70.5 : 64, 32, 16], [32, 64, 32, socks - 64]);
      if (k.bottom === 'layered') bare.push([32, 80, 32, Math.max(0, socks - 80)]);
      for (const r of bare) m.fillRect(...r);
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
