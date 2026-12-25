// Everything about how someone looks that can be chosen. Plain data, no graphics: the career, the online game and the character maker all use it.
export const SKINS = [0xf7d0a8, 0xeab487, 0xd6956a, 0xb5754a, 0x8d5534, 0x5e3823];
export const HAIRS = [
  0x1c1416, 0x4a2618, 0x8a5426, 0xe0a83a, 0xb5421f, 0xaab0bd, 0xf4f0e6, 0x2f63c9, 0x2f9a6a, 0xd8488f, 0x7a45c4,
  0xe33b2e,
];
export const EYES = [0x5a2f18, 0x9a6420, 0x2f7d4a, 0x2f6fc0, 0x7d8896, 0xb8322a];
export const CLOTH = [
  0x2f62b0, 0x27a0c4, 0x2a8a62, 0x8fbf3a, 0xf0b429, 0xe8742c, 0xd23b34, 0xd9548f, 0x7046b8, 0x20242f, 0x7d8698,
  0xf3eee0,
];
// parts that are picked by name, with the words shown for them
export const PARTS = {
  build: { label: 'Build', of: { slim: 'Slim', athletic: 'Athletic', strong: 'Strong' } },
  jaw: { label: 'Jaw', of: { square: 'Square', sharp: 'Sharp', round: 'Round', long: 'Long' } },
  gaze: { label: 'Eyes', of: { fierce: 'Fierce', narrow: 'Narrow', wide: 'Wide', calm: 'Calm' } },
  brows: { label: 'Brows', of: { heavy: 'Heavy', sharp: 'Sharp', flat: 'Flat', thin: 'Thin', split: 'Split' } },
  nose: { label: 'Nose', of: { straight: 'Straight', broad: 'Broad', hooked: 'Hooked', button: 'Button' } },
  mouth: { label: 'Mouth', of: { firm: 'Firm', smirk: 'Smirk', grin: 'Grin', snarl: 'Snarl', full: 'Full' } },
  beard: {
    label: 'Beard',
    of: { none: 'None', stubble: 'Stubble', goatee: 'Goatee', moustache: 'Moustache', chops: 'Chops', full: 'Full' },
  },
  mark: {
    label: 'Marks',
    of: {
      none: 'None',
      scar: 'Scar',
      plaster: 'Plaster',
      paint: 'War paint',
      freckles: 'Freckles',
      lines: 'Age lines',
    },
  },
  hairStyle: {
    label: 'Style',
    of: {
      short: 'Short',
      spiky: 'Spiky',
      slick: 'Slick',
      flattop: 'Flat top',
      mohawk: 'Mohawk',
      afro: 'Afro',
      braids: 'Braids',
      topknot: 'Topknot',
      ponytail: 'Ponytail',
      bun: 'Bun',
      twin: 'Twin buns',
      long: 'Long',
      buzz: 'Buzz',
    },
  },
  headwear: { label: 'Head', of: { none: 'None', band: 'Headband', tied: 'Tied band' } },
  eyewear: { label: 'Glasses', of: { none: 'None', glasses: 'Glasses', shades: 'Shades' } },
  pattern: {
    label: 'Shirt',
    of: { plain: 'Plain', sash: 'Sash', stripes: 'Stripes', split: 'Split', bolt: 'Bolt', flame: 'Flame' },
  },
};
export const PALETTES = {
  skin: { label: 'Skin', of: SKINS },
  hair: { label: 'Colour', of: HAIRS },
  eyes: { label: 'Colour', of: EYES },
  shirt: { label: 'Colour', of: CLOTH },
  second: { label: 'Second', of: CLOTH },
  shorts: { label: 'Shorts', of: CLOTH },
  shoe: { label: 'Shoes', of: CLOTH },
  band: { label: 'Band', of: CLOTH },
};
export const PLAIN = {
  woman: false,
  build: 'athletic',
  jaw: 'square',
  gaze: 'fierce',
  brows: 'heavy',
  nose: 'straight',
  mouth: 'firm',
  beard: 'none',
  mark: 'none',
  hairStyle: 'spiky',
  headwear: 'none',
  eyewear: 'none',
  pattern: 'plain',
  skin: SKINS[2],
  hair: HAIRS[1],
  eyes: EYES[0],
  shirt: CLOTH[0],
  second: CLOTH[11],
  shorts: CLOTH[11],
  shoe: CLOTH[11],
  band: CLOTH[6],
  number: 8,
};
// A look that is certain to be whole and allowed, whatever came in: an old save, or another phone.
export function tidyLook(raw) {
  const out = { ...PLAIN },
    from = raw && typeof raw === 'object' ? raw : {};
  out.woman = from.woman === true;
  for (const [k, p] of Object.entries(PARTS))
    if (typeof from[k] === 'string' && Object.hasOwn(p.of, from[k])) out[k] = from[k];
  for (const [k, p] of Object.entries(PALETTES)) if (p.of.includes(from[k])) out[k] = from[k];
  const n = Math.round(Number(from.number));
  if (n >= 0 && n <= 99) out.number = n;
  return out;
}
export function randomLook(rng = Math.random) {
  const pick = list => list[Math.floor(rng() * list.length)],
    raw = { woman: rng() < 0.5, number: Math.floor(rng() * 99) + 1 };
  for (const [k, p] of Object.entries(PARTS)) raw[k] = pick(Object.keys(p.of));
  for (const [k, p] of Object.entries(PALETTES)) raw[k] = pick(p.of);
  if (raw.woman || rng() < 0.45) raw.beard = 'none';
  for (const k of ['mark', 'headwear', 'eyewear']) if (rng() < 0.6) raw[k] = 'none';
  if (raw.second === raw.shirt) raw.second = CLOTH[11];
  return tidyLook(raw);
}
const shade = (n, k) =>
  [16, 8, 0].reduce((out, s) => out | (Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * k))) << s), 0);
export const bright = n => ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255;
// From choices to what the body, the paint and the portrait need.
export function dressed(look, { name = '', play = 'allrounder', racket = null } = {}) {
  const l = { ...look };
  return {
    ...l,
    play,
    racket,
    name: name.toUpperCase().slice(0, 9),
    number: String(l.number),
    dark: shade(l.shirt, 0.45),
    trim: l.second,
    panel: l.second,
    stripe: l.shirt === l.shorts ? l.second : l.shirt,
    sock: bright(l.second) > 0.5 ? l.second : 0xf6eedd,
    sole: l.shirt,
    headband: l.headwear === 'none' ? null : l.band,
    glasses: l.eyewear !== 'none',
    // numbers that can be read on any shirt
    ink: Math.abs(bright(l.shirt) - bright(l.second)) > 0.25 ? l.second : bright(l.shirt) > 0.5 ? 0x20242f : 0xf7f1e2,
  };
}
