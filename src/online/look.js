// What a player looks like in an online match. For now: a kit, a skin tone, hair and its colour, picked in the lobby.
// myLook() is what we send, cleanLook() is the only way in for what the other phone sends.
import { KITS, SKINS, HAIRS, HAIR_STYLES } from '../career/data/people.js';
import { STYLES } from './styles.js';

export { KITS, SKINS, HAIRS, HAIR_STYLES };
export const PLAIN = { kit: 'blue', woman: false, skin: SKINS[2], hair: HAIRS[1], hairStyle: 'short' };
const pick = (v, all, or) => (all.includes(v) ? v : or);

// Only the choices themselves travel, each from a fixed list. Colours and the rest are looked up here.
export function cleanLook(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  return {
    kit: Object.hasOwn(KITS, r.kit) ? String(r.kit) : PLAIN.kit,
    woman: r.woman === true,
    skin: pick(r.skin, SKINS, PLAIN.skin),
    hair: pick(r.hair, HAIRS, PLAIN.hair),
    hairStyle: pick(r.hairStyle, HAIR_STYLES, PLAIN.hairStyle),
  };
}
// Somebody new: not everyone in the same shirt.
export function anyLook(rng = Math.random) {
  const any = list => list[(rng() * list.length) | 0],
    woman = rng() < 0.5;
  return cleanLook({
    kit: any(Object.keys(KITS)),
    woman,
    skin: any(SKINS),
    hair: any(HAIRS),
    hairStyle: any(woman ? ['ponytail', 'bun', 'long'] : ['short', 'spiky', 'buzz']),
  });
}
// The choices saved on this phone, ready to send.
export const myLook = saved => cleanLook(saved);
// The full look for dress() in stage.js and for the drawn portrait. `clash`: the other player's shirt is the same, so wear the change kit.
export function fullLook(raw, { name = '', style = 'allrounder', number = '8', clash = false } = {}) {
  const l = cleanLook(raw),
    k = KITS[clash ? (l.kit === 'white' ? 'black' : 'white') : l.kit];
  return {
    woman: l.woman,
    skin: l.skin,
    hair: l.hair,
    hairStyle: l.hairStyle,
    headband: null,
    glasses: false,
    shirt: k.shirt,
    dark: k.dark,
    shorts: k.shorts,
    trim: 0xf3e6c8,
    sock: 0xf6eedd,
    shoe: 0xe9e2d2,
    play: Object.hasOwn(STYLES, style) ? style : 'allrounder',
    name: name.split(' ')[0].toUpperCase().slice(0, 9),
    number,
  };
}
