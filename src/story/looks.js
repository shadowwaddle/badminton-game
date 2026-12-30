// Everybody in the first week, in the new look.
import { dressed } from '../looks.js';
import { RIVALS, FOLK, COACHES, extraLook, EXTRAS } from '../career/data/people.js';
const BLACK = 0x20242f,
  WHITE = 0xf3eee0,
  GREY = 0x7d8698,
  WOOD = 0x9a5a34;
const face = {
  hair: 0x1c1416,
  skin: 0xfddcc6,
  eyes: 0x33283a,
  hairStyle: 'messy',
  fringe: 'cross',
  jaw: 'diamond',
  gaze: 'sleepy',
  brows: 'flat',
  mouth: 'firm',
  air: 'none',
  nose: 'straight',
  beard: 'none',
  mark: 'none',
  headwear: 'none',
  eyewear: 'none',
  wrist: 'none',
  height: 'short',
  build: 'slim',
  shoeCut: 'low',
  shoeStyle: 'plain',
  racketHead: 'oval',
  racketStyle: 'plain',
  socks: 'crew',
  bottom: 'baggy',
  top: 'tee',
  pattern: 'plain',
  number: 14,
  frame: WOOD,
  frame2: WOOD,
  shirt: GREY,
  second: GREY,
  shorts: BLACK,
  trim: WHITE,
  shoe: WHITE,
};
const as = (base, more, name) => dressed({ ...base, ...more }, { name });
export const LOOKS = {
  sen: as(face, {}, 'Arai'),
  robe: as(face, { top: 'jacket', shirt: 0x7e1f3c, second: 0x7e1f3c, trim: WHITE }, 'Arai'),
  coat: as(face, { top: 'jacket', shirt: BLACK, second: BLACK, bottom: 'pants' }, 'Arai'),
  nico: as(
    RIVALS.nico.look,
    {
      height: 'compact',
      headwear: 'none',
      shirt: WHITE,
      second: WHITE,
      shorts: WHITE,
      trim: GREY,
      sock: WHITE,
      shoe: WHITE,
      mouth: 'firm',
      pattern: 'plain',
      number: 1,
    },
    'Vale',
  ),
  coach: as(COACHES.ruth.look, { mouth: 'firm', build: 'slim', shirt: 0x1d2c60, second: 0x1d2c60 }, 'Okafor'),
  jo: FOLK.jo.look,
  priya: RIVALS.priya.look,
  mum: as(
    FOLK.mum.look,
    {
      mouth: 'firm',
      top: 'jacket',
      bottom: 'pants',
      shirt: 0x2f4f55,
      second: 0x2f4f55,
      trim: 0x2f4f55,
      wrist: 'none',
      jaw: 'diamond',
      gaze: 'almond',
      hair: 0x1c1416,
      skin: 0xfddcc6,
    },
    'Arai',
  ),
  dad: as(
    FOLK.dad.look,
    { top: 'polo', shirt: 0x8d5534, second: 0x8d5534, hair: 0x4a2618, beard: 'none', jaw: 'oval', mouth: 'smile' },
    'Arai',
  ),
};
const extra = name => {
  const i = EXTRAS.findIndex(e => e[0] === name);
  return extraLook(i);
};
for (const [id, name] of Object.entries({
  owen: 'Owen Price',
  femi: 'Femi Adeyemi',
  hill: 'Lukas Weber',
  milo: 'Milo Baptiste',
  greta: 'Greta Holm',
  arjun: 'Arjun Mehta',
  zofia: 'Zofia Kowal',
  daniel: 'Daniel Kwon',
  carmen: 'Carmen Ortiz',
  aoife: 'Aoife Brennan',
  declan: 'Declan Moss',
  east: 'Kenji Mori',
  mei: 'Mei Lin Zhou',
  salt: 'Ingrid Dahl',
}))
  LOOKS[id] = extra(name);
LOOKS.salt = as(
  LOOKS.salt,
  { headwear: 'none', eyewear: 'none', hairStyle: 'ponytail', hair: 0xd9c08a, mouth: 'firm', gaze: 'calm' },
  'Dahl',
);
LOOKS.declan = as(
  LOOKS.declan,
  { hairStyle: 'curly', hair: 0xb8743a, gaze: 'calm', brows: 'flat', mouth: 'smile', dyed: 'none' },
  'Moss',
);
LOOKS.dana = as(
  extra('Rosa Lind'),
  {
    hairStyle: 'ponytail',
    hair: 0x2a1a16,
    height: 'medium',
    gaze: 'calm',
    brows: 'flat',
    mouth: 'firm',
    headwear: 'none',
    eyewear: 'none',
    shirt: 0x3f5f4a,
    second: 0x3f5f4a,
    shorts: BLACK,
    trim: WHITE,
  },
  'Reyes',
);
// One world for all of them: hair that grows like that, and the school's dark blue with one quiet colour of their own. Only Nico is in white.
const INK = 0x263149,
  plain = {
    dyed: 'none',
    pattern: 'plain',
    eyewear: 'none',
    headwear: 'none',
    shorts: BLACK,
    sock: WHITE,
    shoe: WHITE,
    wrist: 'none',
    racketStyle: 'plain',
  };
const team = (id, name, own, more) =>
  (LOOKS[id] = as(
    LOOKS[id],
    {
      ...plain,
      top: 'tee',
      shirt: INK,
      second: INK,
      trim: own,
      cuff: own,
      band: own,
      frame: own,
      frame2: BLACK,
      mouth: 'firm',
      ...more,
    },
    name,
  ));
team('priya', 'Nair', 0xb4783a, {
  hair: 0x1b1213,
  hairStyle: 'braid',
  fringe: 'parted',
  jaw: 'oval',
  gaze: 'almond',
  brows: 'soft',
  mouth: 'soft',
  wrist: 'right',
  eyes: 0x4a2f22,
  bottom: 'shorts',
});
team('jo', '', 0x9b5f74, {
  hair: 0x2c1c22,
  hairStyle: 'bob',
  fringe: 'straight',
  eyewear: 'round',
  mouth: 'soft',
  shirt: 0x3a3a48,
  second: 0x3a3a48,
  bottom: 'pants',
  eyes: 0x3d2a26,
});
team('owen', 'Price', 0x7d93a6, {
  hair: 0x5b4231,
  hairStyle: 'messy',
  fringe: 'swept',
  gaze: 'calm',
  brows: 'soft',
  eyes: 0x4b5a63,
});
team('femi', 'Adeyemi', 0x5c8a74, {
  hair: 0x15100f,
  hairStyle: 'fade',
  fringe: 'up',
  gaze: 'calm',
  mouth: 'soft',
  eyes: 0x2b1c18,
});
team('milo', 'Baptiste', 0x9a4a42, { hair: 0x1d1412, hairStyle: 'braids', mouth: 'smirk', eyes: 0x33231c });
team('greta', 'Holm', 0x8fa3b8, { hair: 0xb59b6e, hairStyle: 'bun', fringe: 'swept', gaze: 'calm', eyes: 0x5a7183 });
team('arjun', 'Mehta', 0x6f7fae, { hair: 0x17110f, hairStyle: 'short', fringe: 'swept', eyes: 0x33231c });
team('zofia', 'Kowal', 0x7a6a9a, {
  hair: 0x4a2d22,
  hairStyle: 'ponytail',
  fringe: 'swept',
  gaze: 'narrow',
  eyes: 0x4f5e52,
});
team('daniel', 'Kwon', 0x8a8f98, {
  hair: 0x17131a,
  hairStyle: 'wolf',
  fringe: 'cross',
  gaze: 'sleepy',
  eyes: 0x2c2226,
});
team('carmen', 'Ortiz', 0xa65a3c, { hair: 0x24150f, hairStyle: 'wavy', fringe: 'swept', eyes: 0x3f281c });
team('aoife', 'Brennan', 0x5f8f86, {
  hair: 0x7a3f25,
  hairStyle: 'long',
  fringe: 'parted',
  gaze: 'calm',
  eyes: 0x4d6a58,
});
team('declan', 'Moss', 0xa9834a, { hair: 0x8a5a35, hairStyle: 'curly', mouth: 'soft', eyes: 0x4f5e52 });
team('dana', 'Reyes', 0x6d8f72, { hair: 0x201412, hairStyle: 'ponytail', gaze: 'calm', brows: 'flat', eyes: 0x33231c });
// the others have colours of their own
team('mei', 'Zhou', 0x7f9fb8, {
  hair: 0x16131a,
  hairStyle: 'ponytail',
  fringe: 'straight',
  gaze: 'narrow',
  shirt: 0xe4e6e6,
  second: 0xe4e6e6,
  top: 'polo',
  eyes: 0x2b2024,
});
team('hill', 'Weber', 0xd8d2c2, {
  hair: 0x8b6f4c,
  hairStyle: 'short',
  shirt: 0x5c2730,
  second: 0x5c2730,
  eyes: 0x55656e,
});
team('east', 'Mori', 0xd8d2c2, {
  hair: 0x16131a,
  hairStyle: 'slick',
  shirt: 0x31483f,
  second: 0x31483f,
  eyes: 0x2b2024,
});
team('salt', 'Dahl', 0x8fb3a6, {
  hair: 0xc4ab7a,
  hairStyle: 'ponytail',
  gaze: 'calm',
  shirt: BLACK,
  second: BLACK,
  top: 'jacket',
  bottom: 'pants',
  eyes: 0x5f7f86,
});
LOOKS.nico = as(
  LOOKS.nico,
  {
    ...plain,
    shorts: WHITE,
    hair: 0x5a1c20,
    hairStyle: 'messy',
    fringe: 'parted',
    gaze: 'narrow',
    eyes: 0x5a3a2a,
    cuff: GREY,
    frame: 0x7e1f3c,
  },
  'Vale',
);
// Nico's father. Grey at the sides, a good coat, and he stands like somebody who once played.
LOOKS.father = as(
  RIVALS.nico.look,
  {
    hairStyle: 'slick',
    hair: 0x73737e,
    height: 'tall',
    build: 'athletic',
    jaw: 'square',
    gaze: 'calm',
    brows: 'heavy',
    mouth: 'firm',
    headwear: 'none',
    top: 'jacket',
    bottom: 'pants',
    shirt: 0x8a7a66,
    second: 0x8a7a66,
    shorts: BLACK,
    trim: 0x8a7a66,
    pattern: 'plain',
    shoe: BLACK,
  },
  'Vale',
);
export { NAMES } from './looks.names.js';
import { NAMES } from './looks.names.js';
// clothes for the street and the bench carry no name and no number
for (const id of ['robe', 'coat', 'coach', 'jo', 'mum', 'dad', 'father'])
  LOOKS[id] = { ...LOOKS[id], name: '', number: '' };
// their own clothes, without the club's feather
for (const id of ['mum', 'dad', 'father']) LOOKS[id].bare = true;
