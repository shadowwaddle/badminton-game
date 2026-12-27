// The cups, drawn: ink round flat colours, like the faces in portrait.js. trophy(name) returns an SVG.
const METAL = {
    gold: ['#ffc94d', '#e0922f', '#fff0b0'],
    silver: ['#d5dcec', '#97a2c2', '#ffffff'],
    bronze: ['#dd9860', '#a95f3a', '#ffd3a8'],
  },
  INK = '#1b1620';
const p = (d, fill, w = 2.6) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}"/>`,
  flat = (d, fill) => `<path d="${d}" fill="${fill}"/>`,
  // a wooden foot with a little plate
  foot = (w = 22, y = 100) =>
    p(`M${50 - w} ${y} h${w * 2} l3 14 h${-w * 2 - 6}Z`, '#6b3b2a') +
    flat(`M${51.5} ${y + 1.5} h${w - 2.5} l2.2 11 h${-w}Z`, '#4c281f') +
    flat(`M42 ${y + 4.5} h16 v5.5 h-16Z`, '#ffc94d'),
  shuttle = (x, y, k, c = '#fff3dc') =>
    `<g transform="translate(${x} ${y}) scale(${k})">${p('M-7 -9 L7 -9 L3.4 5 H-3.4Z', c, 2.2 / k)}${flat('M-1 -8 h2 v12 h-2Z', '#1b162055')}${p('M-3.8 5 H3.8 Q4 11 0 11 Q-4 11 -3.8 5Z', '#d8433f', 2.2 / k)}</g>`,
  star = (x, y, r, fill, w = 2) => {
    const a = Array.from({ length: 10 }, (_, i) => {
      const q = i % 2 ? r * 0.45 : r;
      return `${(x + Math.sin((i * Math.PI) / 5) * q).toFixed(1)} ${(y - Math.cos((i * Math.PI) / 5) * q).toFixed(1)}`;
    });
    return p(`M${a.join('L')}Z`, fill, w);
  };
// Bodies. m: [colour, its shadow, its shine]
const BODY = {
  // the classic with two ears
  cup: m =>
    [-1, 1]
      .map(
        s =>
          `<path d="M${50 + s * 24} 34 C${50 + s * 46} 28 ${50 + s * 42} 62 ${50 + s * 17} 62" fill="none" stroke="${INK}" stroke-width="9"/><path d="M${50 + s * 24} 34 C${50 + s * 46} 28 ${50 + s * 42} 62 ${50 + s * 17} 62" fill="none" stroke="${m[s > 0 ? 1 : 0]}" stroke-width="4"/>`,
      )
      .join('') +
    p('M44 70 H56 L58 100 H42Z', m[1]) +
    p('M24 24 H76 Q77 70 50 77 Q23 70 24 24Z', m[0]) +
    flat('M61 25.5 H74.6 Q75 66 52 75.4 Q63 60 61 25.5Z', m[1]) +
    flat('M30 30 h6 q0 20 6 32 q-12 -10 -12 -32Z', m[2]) +
    p('M21 18 H79 V26 H21Z', m[0]) +
    p('M40 84 H60 V90 H40Z', m[0]),
  // tall and slim, with a lid
  tall: m =>
    p('M45 72 H55 L58 100 H42Z', m[1]) +
    p('M33 24 H67 Q66 62 54 76 H46 Q34 62 33 24Z', m[0]) +
    flat('M58 25.4 H65.6 Q64.4 62 53.4 74.6 H51 Q59 56 58 25.4Z', m[1]) +
    flat('M38 29 h5 q0 22 5 36 q-9 -12 -10 -36Z', m[2]) +
    p('M30 18 H70 V25 H30Z', m[0]) +
    p('M36 18 Q50 2 64 18Z', m[1]) +
    p('M46.5 6 a3.5 3.5 0 1 1 7 0 a3.5 3.5 0 1 1 -7 0Z', m[0]) +
    p('M39 80 H61 V86 H39Z', m[0]),
  bowl: m =>
    p('M43 74 H57 L62 100 H38Z', m[1]) +
    p('M14 40 H86 Q82 76 50 78 Q18 76 14 40Z', m[0]) +
    flat('M66 41.4 H84.2 Q80 74 54 76.6 Q66 64 66 41.4Z', m[1]) +
    flat('M21 46 h7 q2 14 11 22 q-15 -5 -18 -22Z', m[2]) +
    p('M10 33 H90 V41 H10Z', m[0]),
  plate: m =>
    p('M30 104 L38 84 H62 L70 104Z', '#6b3b2a') +
    p('M50 16 a38 38 0 1 0 .01 0Z', m[0]) +
    flat('M50 17.4 a36.6 36.6 0 0 1 0 73.2 a46 46 0 0 0 0 -73.2Z', m[1]) +
    p('M50 27 a27 27 0 1 0 .01 0Z', m[2], 1.8) +
    flat('M20 44 q5 -14 17 -19 l3 4 q-11 5 -15 17Z', '#ffffffaa'),
  shield: m =>
    p('M50 12 Q66 20 84 19 Q88 66 50 98 Q12 66 16 19 Q34 20 50 12Z', '#6b3b2a') +
    p('M50 22 Q62 28 75 27.6 Q77 62 50 86 Q23 62 25 27.6 Q38 28 50 22Z', m[0]) +
    flat('M50 23.4 Q62 29 73.8 28.8 Q75 61 50 84.4Z', m[1]),
  column: m =>
    p('M38 52 H62 V100 H38Z', m[0]) +
    flat('M54 53.4 H60.7 V98.6 H54Z', m[1]) +
    flat('M42 56 h4 v40 h-4Z', m[2]) +
    p('M32 45 H68 V53 H32Z', m[1]),
};
const G = METAL.gold,
  S = METAL.silver,
  B = METAL.bronze;
const flake = (x, y, r) =>
  `<path d="${[0, 1, 2].map(i => `M${(x - r * Math.sin(i * 1.047)).toFixed(1)} ${(y - r * Math.cos(i * 1.047)).toFixed(1)} L${(x + r * Math.sin(i * 1.047)).toFixed(1)} ${(y + r * Math.cos(i * 1.047)).toFixed(1)}`).join('')}" stroke="#3d6fb4" stroke-width="4.4" stroke-linecap="round"/>`;
const ART = {
  'District meet': () => BODY.cup(B) + shuttle(50, 45, 1) + foot(),
  'District championships': () => BODY.cup(S) + star(50, 46, 12, '#d8433f') + foot(),
  'State championships': () => BODY.tall(G) + star(50, 43, 9, '#fff3dc') + foot(20),
  'Winter Invitational': () => BODY.plate(S) + flake(50, 54, 17) + foot(24, 101),
  'Collegiate Championships': () =>
    BODY.shield(G) +
    p('M32 44 Q42 40 50 45 Q58 40 68 44 V64 Q58 60 50 65 Q42 60 32 64Z', '#fff3dc', 2.2) +
    flat('M49 45 h2 v19 h-2Z', INK) +
    foot(22, 101),
  'Junior Nationals': () => BODY.column(B) + star(50, 25, 20, G[0], 2.6) + foot(),
  'Selection Trophy': () => BODY.tall(S) + p('M42 45 L48 52 L60 36', 'none', 5) + foot(20),
  'City Open': () =>
    BODY.bowl(B) + p('M34 70 V54 H42 V48 H50 V58 H57 V51 H66 V70 Q50 76 34 70Z', '#fff3dc', 2.2) + foot(24),
  'Regional Open': () => BODY.shield(S) + shuttle(50, 50, 1.6) + foot(22, 101),
  'Northern Masters': () =>
    BODY.plate(G) + p('M50 30 L55 49 L74 54 L55 59 L50 78 L45 59 L26 54 L45 49Z', '#2f7d67', 2.2) + foot(24, 101),
  'Harbor Open': () =>
    BODY.bowl(S) +
    `<path d="M50 48 V70 M42 53 H58 M38 61 Q40 71 50 71 Q60 71 62 61" fill="none" stroke="#2b4c8c" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="47" r="3" fill="none" stroke="#2b4c8c" stroke-width="3"/>` +
    foot(24),
  'Tatra Cup': () =>
    p('M12 100 L34 46 L43 60 L58 18 L88 100Z', '#9fd0e8') +
    flat('M58 21 L86 98.6 H62 L66 66Z', '#5f94bd') +
    flat('M34 49 L42 62 L36 98.6 H28 L33 70Z', '#5f94bd') +
    p('M58 18 L68 45 L61 40 L56 48 L49 43Z', '#fff', 2.2) +
    foot(36),
  'National Championships': () => BODY.cup(G) + p('M50 34 L62 40 V52 Q60 62 50 66 Q40 62 38 52 V40Z', '#d8433f', 2.2) + star(50, 49, 8, '#fff3dc', 1.6) + foot(26), // prettier-ignore
  'Lantern Open': () =>
    p('M42 12 H58 V22 H42Z', G[0]) +
    p('M34 22 H66 Q86 52 66 84 H34 Q14 52 34 22Z', '#e0483c') +
    flat('M57 23.4 H65 Q83 52 65 82.6 H57 Q68 52 57 23.4Z', '#a92c33') +
    flat('M38 23.4 h5 Q34 52 43 82.6 h-5 Q23 52 38 23.4Z', '#ff8d6b') +
    p('M36 84 H64 V91 H36Z', G[0]) +
    p('M46 91 H54 V101 H46Z', G[1]) +
    shuttle(50, 51, 1.3) +
    foot(),
  'Meridian Masters': () =>
    p('M45 78 H55 L59 100 H41Z', G[1]) +
    p('M50 18 a30 30 0 1 0 .01 0Z', '#2f7d67') +
    flat('M50 19.4 a28.6 28.6 0 0 1 0 57.2 a38 38 0 0 0 0 -57.2Z', '#1f5a4c') +
    `<path d="M50 18 V78 M20 48 H80 M50 18 Q30 48 50 78 M50 18 Q70 48 50 78" fill="none" stroke="${G[0]}" stroke-width="3"/>` +
    `<ellipse cx="50" cy="48" rx="42" ry="11" transform="rotate(-24 50 48)" fill="none" stroke="${INK}" stroke-width="9"/><ellipse cx="50" cy="48" rx="42" ry="11" transform="rotate(-24 50 48)" fill="none" stroke="${G[0]}" stroke-width="4"/>` +
    foot(),
  'World Championships': () =>
    p('M40 100 Q48 82 30 60 L40 55 Q46 66 50 66 Q54 66 60 55 L70 60 Q52 82 60 100Z', G[1]) +
    p('M50 8 a27 27 0 1 0 .01 0Z', G[0]) +
    flat('M50 9.4 a25.6 25.6 0 0 1 0 51.2 a36 36 0 0 0 0 -51.2Z', G[1]) +
    p(
      'M34 22 q8 -7 15 -3 q-1 8 -8 9 q-1 8 -6 6 q-6 -5 -1 -12Z M56 34 q10 -3 13 4 q-3 11 -11 13 q-6 -8 -2 -17Z',
      '#fff0b0',
      1.8,
    ) + // prettier-ignore
    foot(26),
  'Concord Games': () =>
    p('M22 4 H42 L56 48 H44Z', '#2b4c8c') +
    p('M78 4 H58 L44 48 H56Z', '#d8433f') +
    p('M50 42 a33 33 0 1 0 .01 0Z', G[0]) +
    flat('M50 43.4 a31.6 31.6 0 0 1 0 63.2 a42 42 0 0 0 0 -63.2Z', G[1]) +
    p('M50 51 a24 24 0 1 0 .01 0Z', G[2], 1.8) +
    shuttle(50, 74, 1.7),
};
const made = new Map();
export function trophy(name) {
  if (!made.has(name))
    made.set(
      name,
      `<svg viewBox="0 0 100 116" preserveAspectRatio="xMidYMax meet" stroke-linejoin="round" aria-hidden="true">${(ART[name] ?? ART['District meet'])()}</svg>`,
    );
  return made.get(name);
}
