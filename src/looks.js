// Everything about how someone looks that can be chosen. Plain data, no graphics: the career, the online game and the character maker all use it.
import { HEIGHTS, MIDDLE } from './heights.js';

export const SKINS = [0xf7d0a8, 0xeab487, 0xd6956a, 0xb5754a, 0x8d5534, 0x5e3823, 0xfddcc6, 0xc68a5e];
export const HAIRS = [
  0x1c1416, 0x4a2618, 0x8a5426, 0xe0a83a, 0xb5421f, 0xaab0bd, 0xf4f0e6, 0x2f63c9, 0x2f9a6a, 0xd8488f, 0x7a45c4,
  0xe33b2e, 0xe9dcc0, 0xffa3c0, 0x232a63, 0xff8a1f, 0x9fd9ec, 0x5fcfae, 0x8f1f3a,
];
export const EYES = [
  0x5a2f18, 0x9a6420, 0x2f7d4a, 0x2f6fc0, 0x7d8896, 0xb8322a, 0xf0a51e, 0x8a4fe0, 0xe84c93, 0x1fb58a, 0x35aef0,
  0x33283a,
];
export const CLOTH = [
  0x2f62b0, 0x27a0c4, 0x2a8a62, 0x8fbf3a, 0xf0b429, 0xe8742c, 0xd23b34, 0xd9548f, 0x7046b8, 0x20242f, 0x7d8698,
  0xf3eee0, 0xf7b9cf, 0xbba8ea, 0xa9dcf0, 0xaee4c8, 0xfbe3a0, 0xf6ab8e, 0x7e1f3c, 0x1d2c60,
];
// a racket can be of wood or metal as well
export const FRAMES = [...CLOTH, 0x9a5a34, 0xc79a63, 0x5a3626, 0xc9a24a, 0x0f1116];
export const bright = n => ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255;
// parts that are picked by name, with the words shown for them
export const PARTS = {
  height: { label: 'Height', of: Object.fromEntries(Object.entries(HEIGHTS).map(([id, h]) => [id, h.name])) }, // changes how they play: heights.js
  hand: { label: 'Plays', of: { right: 'Right-handed', left: 'Left-handed' } },
  build: { label: 'Build', of: { slim: 'Slim', athletic: 'Athletic', strong: 'Strong' } },
  jaw: {
    label: 'Face shape',
    of: {
      oval: 'Oval',
      heart: 'Heart',
      diamond: 'Diamond',
      soft: 'Soft',
      round: 'Round',
      sharp: 'Sharp',
      square: 'Square',
      long: 'Long',
    },
  },
  air: {
    label: 'Expression',
    of: {
      none: 'Natural',
      cheerful: 'Cheerful',
      determined: 'Determined',
      cool: 'Cool',
      shy: 'Shy',
      dreamy: 'Dreamy',
      curious: 'Curious',
    },
  },
  gaze: {
    label: 'Eyes',
    of: {
      fierce: 'Fierce',
      narrow: 'Narrow',
      wide: 'Wide',
      calm: 'Gentle',
      bright: 'Bright',
      sly: 'Sly',
      sleepy: 'Sleepy',
      doe: 'Big',
      almond: 'Almond',
    },
  },
  brows: {
    label: 'Brows',
    of: { heavy: 'Heavy', sharp: 'Sharp', flat: 'Flat', soft: 'Soft', thin: 'Thin', split: 'Split' },
  },
  nose: { label: 'Nose', of: { straight: 'Straight', broad: 'Broad', hooked: 'Hooked', button: 'Small' } },
  mouth: {
    label: 'Mouth',
    of: {
      firm: 'Calm',
      soft: 'Soft smile',
      smile: 'Smile',
      smirk: 'Smirk',
      grin: 'Grin',
      snarl: 'Fang',
      laugh: 'Laugh',
      cat: 'Cat',
      cheeky: 'Cheeky',
      pout: 'Pout',
      full: 'Lips',
      bow: 'Bow',
    },
  },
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
      blush: 'Blush',
      mole: 'Beauty mark',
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
      messy: 'Messy',
      wolf: 'Wolf cut',
      bob: 'Bob',
      curly: 'Curly',
      wavy: 'Wavy',
      tails: 'Twin tails',
      side: 'Side tail',
      braid: 'One braid',
      fade: 'Curly fade',
    },
  },
  fringe: {
    label: 'Fringe',
    of: {
      swept: 'Swept',
      parted: 'Parted',
      choppy: 'Choppy',
      straight: 'Straight',
      cross: 'Over the nose',
      up: 'Up',
    },
  },
  dyed: { label: 'Dye', of: { none: 'None', tips: 'Tips', streak: 'Streak', under: 'Underneath' } },
  headwear: {
    label: 'Head',
    of: {
      none: 'None',
      band: 'Headband',
      tied: 'Tied band',
      visor: 'Visor',
      bow: 'Bow',
      flower: 'Flower',
      clips: 'Hair clips',
    },
  },
  ears: { label: 'Earrings', of: { none: 'None', studs: 'Studs', hoops: 'Hoops', drops: 'Drops' } },
  eyewear: { label: 'Glasses', of: { none: 'None', glasses: 'Glasses', shades: 'Shades' } },
  top: {
    label: 'Top',
    of: {
      tee: 'T-shirt',
      polo: 'Polo',
      sleeveless: 'Sleeveless',
      long: 'Long sleeves',
      jacket: 'Track jacket',
      dress: 'Dress',
    },
  },
  bottom: {
    label: 'Bottom',
    of: {
      shorts: 'Shorts',
      short: 'Short shorts',
      baggy: 'Long shorts',
      skirt: 'Skirt',
      mini: 'Short skirt',
      tiered: 'Ruffle skirt',
      layered: 'Skirt + leggings',
      leggings: 'Leggings',
      pants: 'Track pants',
    },
  },
  socks: {
    label: 'Socks',
    of: { none: 'Hidden', ankle: 'Ankle', crew: 'Crew', striped: 'Striped', calf: 'Calf, banded', knee: 'Knee' },
  },
  shoeCut: { label: 'Cut', of: { low: 'Low', high: 'High-top' } },
  shoeStyle: {
    label: 'Design',
    of: { stripes: 'Stripes', single: 'One stripe', toe: 'Toe cap', heel: 'Heel', bold: 'Bold', plain: 'Plain' },
  },
  // the racket: only how it looks, never how it plays
  racketHead: { label: 'Head', of: { oval: 'Oval', square: 'Square', drop: 'Drop' } },
  racketStyle: {
    label: 'Design',
    of: {
      two: 'Two-tone',
      plain: 'One colour',
      temper: 'Temper line',
      fade: 'Fade',
      tip: 'Tip',
      rings: 'Rings',
      flecks: 'Flecks',
      bands: 'Bands',
      half: 'Half and half',
    },
  },
  racketFinish: {
    label: 'Finish',
    of: { lacquer: 'Lacquer', matte: 'Matte', steel: 'Steel', pearl: 'Pearl', wood: 'Wood' },
  },
  racketMetal: { label: 'Fittings', of: { gold: 'Gold', silver: 'Silver', copper: 'Copper', black: 'Black' } },
  racketWrap: { label: 'Handle', of: { tape: 'Tape', leather: 'Leather', cord: 'Crossed cord' } },
  stringMark: {
    label: 'Mark on the strings',
    of: { none: 'None', moon: 'Moon', feather: 'Feather', wave: 'Wave', blossom: 'Blossom', crane: 'Wings' },
  },
  wrist: {
    label: 'Wrists',
    of: {
      none: 'None',
      one: 'Wristband',
      both: 'Two wristbands',
      bangles: 'Bangles',
      sleeve: 'One arm sleeve',
      sleeves: 'Two arm sleeves',
    },
  },
  pattern: {
    label: 'Pattern',
    of: {
      plain: 'Plain',
      sash: 'Sash',
      stripes: 'Stripes',
      split: 'Split',
      bolt: 'Bolt',
      flame: 'Flame',
      panels: 'Feather panels',
      sides: 'Side panels',
      fade: 'Fade',
      block: 'Colour block',
      pins: 'Pinstripe',
      petals: 'Petals',
      hearts: 'Hearts',
      argyle: 'Argyle',
    },
  },
};
export const PALETTES = {
  skin: { label: 'Skin', of: [...SKINS].sort((a, b) => bright(b) - bright(a)) },
  hair: { label: 'Colour', of: HAIRS },
  dye: { label: 'Dye colour', of: HAIRS },
  eyes: { label: 'Colour', of: EYES },
  shirt: { label: 'Colour', of: CLOTH },
  second: { label: 'Second', of: CLOTH },
  shorts: { label: 'Colour', of: CLOTH },
  sock: { label: 'Colour', of: CLOTH },
  shoe: { label: 'Shoes', of: CLOTH },
  flash: { label: 'Shoe accent', of: CLOTH },
  tread: { label: 'Sole', of: CLOTH },
  lace: { label: 'Laces', of: CLOTH },
  frame: { label: 'Frame', of: FRAMES },
  frame2: { label: 'Second', of: FRAMES },
  grip: { label: 'Grip', of: FRAMES },
  strings: { label: 'Strings', of: CLOTH },
  cuff: { label: 'Colour', of: CLOTH },
  band: { label: 'Colour', of: CLOTH },
};
// Colours nobody has chosen yet go with the rest of the kit.
export const MATCH = {
  flash: l => l.shirt,
  tread: () => CLOTH[11],
  lace: () => CLOTH[11],
  frame: l => l.shirt,
  frame2: l => l.second,
  grip: () => CLOTH[9],
  strings: () => CLOTH[11],
};
export const colourOf = (look, id) => look[id] ?? MATCH[id]?.(look);
export const PLAIN = {
  height: MIDDLE,
  woman: false,
  hand: 'right',
  build: 'athletic',
  jaw: 'oval',
  air: 'none',
  gaze: 'almond',
  brows: 'soft',
  nose: 'straight',
  mouth: 'soft',
  beard: 'none',
  mark: 'none',
  hairStyle: 'messy',
  fringe: 'choppy',
  dyed: 'none',
  headwear: 'none',
  eyewear: 'none',
  ears: 'none',
  top: 'tee',
  bottom: 'shorts',
  socks: 'crew',
  shoeCut: 'low',
  shoeStyle: 'stripes',
  racketHead: 'square',
  racketStyle: 'two',
  racketFinish: 'lacquer',
  racketMetal: 'gold',
  racketWrap: 'tape',
  stringMark: 'none',
  wrist: 'one',
  pattern: 'plain',
  skin: SKINS[2],
  hair: HAIRS[1],
  dye: HAIRS[9],
  eyes: EYES[1],
  shirt: CLOTH[0],
  second: CLOTH[11],
  shorts: CLOTH[11],
  sock: CLOTH[11],
  shoe: CLOTH[11],
  cuff: CLOTH[11],
  band: CLOTH[6],
  number: 8,
};
// Clothes that go together, put on with one tap. Any of it can be changed afterwards.
const [
  SKY,
  AQUA,
  GREEN,
  LIME,
  GOLD,
  ORANGE,
  RED,
  PINK,
  VIOLET,
  BLACK,
  GREY,
  CREAM,
  BLUSH,
  LILAC,
  ICE,
  MINT,
  BUTTER,
  PEACH,
  WINE,
  NAVY,
  CEDAR,
  HONEY,
  WALNUT,
  BRASS,
  JET,
] = FRAMES;
const kit = (top, bottom, pattern, [shirt, second, shorts, sock, shoe, cuff], socks = 'crew', wrist = 'one') => ({
  top,
  bottom,
  pattern,
  shirt,
  second,
  shorts,
  sock,
  shoe,
  cuff,
  socks,
  wrist,
});
export const OUTFITS = {
  classic: { label: 'Classic', wear: kit('polo', 'shorts', 'plain', [CREAM, NAVY, NAVY, CREAM, CREAM, NAVY]) },
  sakura: {
    label: 'Sakura',
    wear: kit('sleeveless', 'mini', 'petals', [BLUSH, CREAM, CREAM, CREAM, BLUSH, CREAM], 'ankle'),
  },
  midnight: {
    label: 'Midnight',
    wear: kit('tee', 'layered', 'fade', [NAVY, VIOLET, NAVY, BLACK, LILAC, VIOLET], 'ankle', 'both'),
  },
  ribbon: {
    label: 'Ribbon',
    wear: kit('dress', 'tiered', 'plain', [CREAM, BLUSH, BLUSH, CREAM, BLUSH, BLUSH], 'knee', 'bangles'),
  },
  breeze: { label: 'Breeze', wear: kit('polo', 'skirt', 'block', [ICE, CREAM, CREAM, CREAM, CREAM, ICE], 'striped') },
  sprint: {
    label: 'Sprint',
    wear: kit('sleeveless', 'short', 'sides', [RED, BLACK, BLACK, CREAM, RED, BLACK], 'ankle', 'both'),
  },
  street: {
    label: 'Street',
    wear: kit('jacket', 'pants', 'sides', [BLACK, MINT, BLACK, CREAM, MINT, MINT], 'ankle', 'none'),
  },
  ace: { label: 'Ace', wear: kit('dress', 'skirt', 'argyle', [LILAC, CREAM, LILAC, CREAM, CREAM, LILAC], 'ankle') },
  sunset: {
    label: 'Sunset',
    wear: kit('tee', 'shorts', 'fade', [ORANGE, PINK, WINE, CREAM, PEACH, WINE], 'crew', 'both'),
  },
  varsity: {
    label: 'Varsity',
    wear: kit('jacket', 'mini', 'block', [WINE, CREAM, CREAM, CREAM, WINE, CREAM], 'knee', 'none'),
  },
  storm: { label: 'Storm', wear: kit('long', 'baggy', 'bolt', [NAVY, AQUA, BLACK, CREAM, AQUA, AQUA], 'crew', 'one') },
  mint: { label: 'Mint', wear: kit('tee', 'mini', 'pins', [MINT, CREAM, CREAM, CREAM, MINT, CREAM], 'striped') },
  sweet: {
    label: 'Sweetheart',
    wear: kit('polo', 'short', 'hearts', [CREAM, RED, RED, CREAM, RED, RED], 'ankle', 'both'),
  },
  yoga: {
    label: 'Flow',
    wear: kit('sleeveless', 'leggings', 'plain', [LILAC, NAVY, NAVY, CREAM, LILAC, NAVY], 'none', 'bangles'),
  },
  coach: {
    label: 'Coach',
    wear: kit('jacket', 'pants', 'block', [SKY, CREAM, NAVY, CREAM, CREAM, CREAM], 'crew', 'none'),
  },
  surge: {
    label: 'Surge',
    wear: kit('tee', 'shorts', 'panels', [GREEN, BUTTER, BLACK, GREEN, BUTTER, BLACK], 'calf', 'sleeve'),
  },
  orchid: {
    label: 'Orchid',
    wear: kit('sleeveless', 'mini', 'panels', [VIOLET, BLUSH, CREAM, VIOLET, CREAM, VIOLET], 'calf', 'sleeve'),
  },
  ember: {
    label: 'Ember',
    wear: kit('polo', 'baggy', 'panels', [RED, GOLD, BLACK, BLACK, GOLD, BLACK], 'calf', 'sleeves'),
  },
  frost: {
    label: 'Frost',
    wear: kit('tee', 'short', 'panels', [CREAM, AQUA, NAVY, CREAM, AQUA, NAVY], 'calf', 'sleeves'),
  },
  sunny: {
    label: 'Sunny',
    wear: kit('tee', 'tiered', 'stripes', [BUTTER, CREAM, BUTTER, CREAM, GOLD, GOLD], 'ankle', 'bangles'),
  },
};
// Rackets that are ready made, each in one tap as well.
const blade = (racketStyle, racketFinish, racketMetal, racketWrap, stringMark, [frame, frame2, grip, strings]) => ({
  racketStyle,
  racketFinish,
  racketMetal,
  racketWrap,
  stringMark,
  frame,
  frame2,
  grip,
  strings,
  racketHead: racketFinish === 'wood' ? 'oval' : 'square',
});
export const RACKETS = {
  night: { label: 'Night blade', wear: blade('temper', 'lacquer', 'gold', 'tape', 'none', [JET, CREAM, JET, CREAM]) }, // prettier-ignore
  moon: { label: 'Moonlight', wear: blade('temper', 'steel', 'silver', 'tape', 'moon', [GREY, CREAM, NAVY, ICE]) },
  crane: { label: 'Crane', wear: blade('tip', 'lacquer', 'gold', 'tape', 'crane', [CREAM, RED, WINE, CREAM]) },
  plum: { label: 'Plum', wear: blade('flecks', 'lacquer', 'gold', 'tape', 'blossom', [WINE, BLUSH, BLACK, CREAM]) },
  sea: { label: 'Deep sea', wear: blade('fade', 'pearl', 'silver', 'tape', 'wave', [NAVY, AQUA, NAVY, ICE]) },
  jade: { label: 'Jade', wear: blade('rings', 'lacquer', 'gold', 'tape', 'none', [GREEN, BUTTER, CREAM, CREAM]) },
  dust: { label: 'Gold dust', wear: blade('flecks', 'matte', 'gold', 'tape', 'none', [JET, BRASS, JET, BUTTER]) },
  shell: { label: 'Shell', wear: blade('fade', 'pearl', 'gold', 'tape', 'feather', [CREAM, BLUSH, CREAM, CREAM]) },
  cedar: { label: 'Cedar', wear: blade('rings', 'wood', 'copper', 'leather', 'none', [CEDAR, WALNUT, WALNUT, BUTTER]) },
  ash: { label: 'Ash', wear: blade('plain', 'wood', 'copper', 'tape', 'none', [HONEY, HONEY, JET, CREAM]) },
  shadow: { label: 'Shadow', wear: blade('plain', 'matte', 'black', 'leather', 'none', [BLACK, BLACK, BLACK, GREY]) },
};
// What was worn before there was a choice: a skirt or shorts, by the body.
const whole = look => ({ ...PLAIN, bottom: look?.woman === true ? 'skirt' : 'shorts', ...look });
// A look that is certain to be whole and allowed, whatever came in: an old save, or another phone.
export function tidyLook(raw) {
  const from = raw && typeof raw === 'object' ? raw : {},
    out = whole({ woman: from.woman === true });
  for (const [k, p] of Object.entries(PARTS))
    if (typeof from[k] === 'string' && Object.hasOwn(p.of, from[k])) out[k] = from[k];
  for (const [k, p] of Object.entries(PALETTES)) if (p.of.includes(from[k])) out[k] = from[k];
  const n = Math.round(Number(from.number));
  if (n >= 0 && n <= 99) out.number = n;
  return out;
}
// styles with no hair hanging over the brow, so the fringe makes no difference to them
export const BARE = ['buzz', 'flattop', 'mohawk', 'slick', 'topknot', 'afro', 'braids', 'fade'];
export function randomLook(rng = Math.random) {
  const pick = list => list[Math.floor(rng() * list.length)],
    raw = { woman: rng() < 0.5, number: Math.floor(rng() * 99) + 1 };
  for (const [k, p] of Object.entries(PARTS)) raw[k] = pick(Object.keys(p.of));
  for (const [k, p] of Object.entries(PALETTES)) raw[k] = pick(p.of);
  if (raw.woman || rng() < 0.45) raw.beard = 'none';
  for (const k of ['mark', 'headwear', 'eyewear', 'dyed']) if (rng() < 0.6) raw[k] = 'none';
  if (rng() < 0.75) raw.beard = 'none';
  if (raw.mark === 'lines') raw.mark = 'none'; // young players
  raw.height = pick(['short', 'compact', 'compact', 'medium', 'medium', 'medium', 'tall', 'tall', 'towering']);
  raw.hand = rng() < 0.12 ? 'left' : 'right'; // about as many as there are
  // clothes that match, with a small change now and then
  Object.assign(raw, pick(Object.values(OUTFITS)).wear);
  if (rng() < 0.3) raw.pattern = pick(Object.keys(PARTS.pattern.of));
  for (const k in MATCH) if (rng() < 0.75) delete raw[k]; // mostly in the colours of the kit
  raw.band = pick([raw.second, raw.shirt, raw.cuff]);
  if (rng() < 0.7) Object.assign(raw, pick(Object.values(RACKETS)).wear);
  return tidyLook(raw);
}
const shade = (n, k) =>
  [16, 8, 0].reduce((out, s) => out | (Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * k))) << s), 0);
// From choices to what the body, the paint and the portrait need.
export function dressed(look, { name = '', play = 'allrounder', racket = null } = {}) {
  const l = whole(look); // looks saved before a choice existed go without it
  return {
    ...l,
    ...Object.fromEntries(Object.keys(MATCH).map(id => [id, colourOf(l, id)])),
    play,
    racket: racket ?? [colourOf(l, 'frame'), colourOf(l, 'frame2')],
    name: name.toUpperCase().slice(0, 9),
    number: String(l.number),
    dark: shade(l.shirt, 0.45),
    trim: l.second,
    panel: l.second,
    stripe: l.shirt === l.shorts ? l.second : l.shirt,
    skirt:
      ['skirt', 'mini', 'tiered', 'layered'].includes(l.bottom) || l.top === 'dress'
        ? l.top === 'dress'
          ? l.shirt
          : l.shorts
        : null,
    sole: l.shirt,
    headband: ['band', 'tied', 'visor'].includes(l.headwear) ? l.band : null,
    glasses: l.eyewear !== 'none',
    // numbers that can be read on any shirt
    ink: Math.abs(bright(l.shirt) - bright(l.second)) > 0.25 ? l.second : bright(l.shirt) > 0.5 ? 0x20242f : 0xf7f1e2,
  };
}
