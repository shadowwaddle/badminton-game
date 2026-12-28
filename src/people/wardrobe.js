// From what someone wears to the files it is made of: which shapes, in which colours, with which print, and what cannot be seen under them.
// wardrobe(k), k from dressed() in looks.js, gives { files: [{ name, kind, colours, print, add }], hides }.
//   name     public/people/<name>.bin, see part() in file.js
//   kind     'cloth', 'hair' or 'hard' (rubber, metal, plastic)
//   colours  {name: 0xrrggbb}: `k` of a file points into its meta.colours, and those names are looked up here
//   print    a canvas or null. It lies on `u` (across / 8191, up / 8191, row 0 of the picture at the top) over the colour, by its alpha
//   add      names of offsets to add besides the build: ['m'] for hair on a man's head, ['band'] for hair pressed flat under a headband
// Cloth is seen from both sides (a skirt from inside, the edge of a sleeve).
import { bright, BARE } from '../looks.js';
import { print } from './print.js';

const mix = (a, b, t) =>
    [16, 8, 0].reduce((o, s) => o | (Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t) << s), 0),
  deep = (c, t = 0.25) => mix(c, 0x141126, t), // the shaded side of a colour
  apart = (a, b) => Math.hypot((a >> 16) - (b >> 16), ((a >> 8) & 255) - ((b >> 8) & 255), (a & 255) - (b & 255)) > 45,
  WHITE = 0xf6f2e8,
  DARK = 0x262834,
  HIGH = ['afro', 'curly'], // styles that stand far off the head
  SHORN = ['buzz', 'mohawk', 'fade', 'flattop', 'topknot'];

export function wardrobe(k) {
  const sex = k.woman ? 'f' : 'm',
    files = [],
    put = (name, kind, colours, more) => files.push({ name, kind, colours, print: null, add: [], ...more }),
    second = k.panel ?? k.second ?? WHITE,
    trim = apart(second, k.shirt) ? second : deep(k.shirt, bright(k.shirt) > 0.3 ? 0.35 : -0.25),
    dress = k.top === 'dress';
  put(
    `top-${k.top}-${sex}`,
    'cloth',
    {
      shirt: k.shirt,
      sleeve: ['block', 'split'].includes(k.pattern) ? second : k.pattern === 'panels' ? deep(k.shirt, 0.3) : k.shirt,
      trim,
      placket: deep(k.shirt, 0.28),
      seam: deep(k.shirt, 0.3),
      button: trim,
      zip: bright(k.shirt) > 0.55 ? DARK : WHITE,
    },
    { print: print(k) },
  );
  // Below: a dress is its bodice and a skirt of the same cloth. Shorts are sewn into every skirt.
  const SKIRTS = ['skirt', 'mini', 'tiered', 'layered'],
    bottom =
      !dress || SKIRTS.includes(k.bottom) ? k.bottom : ['leggings', 'pants'].includes(k.bottom) ? 'layered' : 'skirt',
    cloth = dress ? k.shirt : k.shorts,
    stripe = [k.stripe, second, k.shirt, WHITE, DARK].find(c => c !== undefined && apart(c, cloth)),
    legs = dress ? k.shorts : DARK;
  put(`bottom-${bottom}-${sex}`, 'cloth', {
    shorts: cloth,
    stripe,
    waist: dress ? trim : deep(cloth, 0.14),
    'cuff-leg': deep(cloth, 0.14),
    skirt: cloth,
    hemline: stripe,
    under: apart(cloth, WHITE) ? deep(cloth, 0.35) : 0xd9d6d0,
    leggings: legs,
  });
  // On the feet; socks, sleeves and wristbands are the body's own (paint.js).
  const flash = [k.flash, k.shirt, second, k.shorts, DARK].find(c => c !== undefined && apart(c, k.shoe)),
    on = (...designs) => designs.includes(k.shoeStyle ?? 'stripes'),
    sole = k.tread ?? WHITE;
  put(`worn-shoes${k.shoeCut === 'high' ? '-high' : ''}-${sex}`, 'cloth', {
    shoe: k.shoe,
    accent: on('stripes', 'single', 'bold') ? flash : k.shoe,
    accent2: on('stripes', 'bold') ? flash : k.shoe,
    heel: on('stripes', 'heel', 'bold') ? flash : deep(k.shoe, 0.12),
    'heel-sole': on('plain', 'toe', 'single') ? sole : flash,
    guard: on('toe', 'bold') ? flash : deep(k.shoe, 0.2),
    tongue: on('heel', 'bold') ? deep(flash, 0.15) : deep(k.shoe, 0.3),
    collar: on('heel') ? flash : deep(k.shoe, 0.12),
    lining: DARK,
    lace: k.lace ?? 0xfffdf6,
    sole,
    gum: mix(0xc99a62, flash, 0.25),
  });
  // Hair: the style, and a fringe where the brow is not bare. Dye is only another colour for the ends, a strand or the lowest layer.
  const band = ['band', 'tied', 'visor'].includes(k.headwear),
    add = [...(k.woman ? [] : ['m']), ...(band ? ['band'] : [])],
    dye = k.dyed && k.dyed !== 'none' ? k.dye : k.hair,
    hair = {
      hair: k.hair,
      'hair-dark': mix(k.hair, 0x0c0814, 0.22),
      'hair-light': mix(k.hair, 0xfff2e0, 0.07),
      tips: k.dyed === 'tips' ? dye : k.hair,
      streak: k.dyed === 'streak' ? dye : k.hair,
      // where it is shorn, the skin shines through
      under:
        k.dyed === 'under'
          ? dye
          : SHORN.includes(k.hairStyle)
            ? mix(k.hair, k.skin, 0.28)
            : mix(k.hair, 0x0c0814, 0.22),
      band: k.band ?? second,
    };
  put(`hair-${k.hairStyle}`, 'hair', hair, { add });
  if (!BARE.includes(k.hairStyle)) {
    const curls = k.hairStyle === 'curly' && k.fringe !== 'up';
    put(`hair-fringe-${curls ? 'curls' : k.fringe}`, 'hair', hair, { add });
  }
  const worn = { band: k.band, peak: deep(k.band, 0.12), gold: 0xe9b949, white: WHITE },
    high = HIGH.includes(k.hairStyle) ? '-high' : '';
  if (k.headwear && k.headwear !== 'none')
    put(
      `worn-${k.headwear}${k.headwear === 'bow' ? (['ponytail', 'bun', 'braid'].includes(k.hairStyle) ? '-back' : '') : band ? '' : high}`,
      'cloth',
      worn,
      { add: k.woman ? [] : ['m'] },
    );
  return { files, hides: [] };
}
