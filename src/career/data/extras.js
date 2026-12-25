// Things to save up for in the later chapters. Plain data.
// Kits and paint are only for show: they have no stats, and a test keeps it that way.
export const KITS = {
  night: {
    name: 'Night Train',
    note: 'The last one home, with the lights on.',
    price: 180,
    ch: 3,
    wear: { pattern: 'waves', shirt: 0x20242f, second: 0x27a0c4, shorts: 0x20242f, shoe: 0x27a0c4 },
  },
  tiger: {
    name: 'Paper Tiger',
    note: 'Fierce. Do not get it wet.',
    price: 260,
    ch: 3,
    wear: { pattern: 'tiger', shirt: 0xe8742c, second: 0x20242f, shorts: 0x20242f, shoe: 0xe8742c },
  },
  checks: {
    name: 'Checkmate',
    note: 'Always three moves ahead of the washing.',
    price: 380,
    ch: 4,
    wear: { pattern: 'checks', shirt: 0xf3eee0, second: 0x20242f, shorts: 0x20242f, shoe: 0xf3eee0 },
  },
  stars: {
    name: 'Constellation',
    note: 'Every star is a match you nearly lost.',
    price: 520,
    ch: 4,
    wear: { pattern: 'stars', shirt: 0x7046b8, second: 0xf0b429, shorts: 0x20242f, shoe: 0xf0b429 },
  },
  gold: {
    name: 'The Golden Feather',
    note: 'One was made. It took a year and a very patient goose.',
    price: 950,
    ch: 5,
    wear: { pattern: 'feathers', shirt: 0xf0b429, second: 0xf3eee0, shorts: 0xf3eee0, shoe: 0xf0b429 },
  },
};
export const PAINTS = {
  candy: { name: 'Candy stripe', price: 90, ch: 3, paint: [0xd9548f, 0xf3eee0] },
  honey: { name: 'Tar and honey', price: 130, ch: 3, paint: [0x20242f, 0xf0b429] },
  arctic: { name: 'Arctic', price: 170, ch: 4, paint: [0xf3eee0, 0x27a0c4] },
  acid: { name: 'Acid', price: 220, ch: 4, paint: [0x8fbf3a, 0x7046b8] },
  leaf: { name: 'Gold leaf', price: 600, ch: 5, paint: [0xf0b429, 0xf7f1e2] },
};
// Each level makes training count a little more. It goes through the same pace and season limit as all other practice.
export const GYM = [
  { name: 'Garage corner', note: 'A mat, a wall and a very old skipping rope.', price: 220, ch: 3 },
  { name: 'Proper rack', note: 'The neighbours have stopped asking.', price: 420, ch: 4 },
  { name: 'Full rig', note: 'It has a mirror. You practise looking tired.', price: 700, ch: 5 },
];
export const GYM_GAIN = 0.03;
// A physio of your own: paid every week, eases strain every week.
export const PHYSIO = {
  name: 'Femi, your physio',
  note: 'Travels with you. Hums while working.',
  wage: 24,
  ease: 8,
  ch: 4,
};
