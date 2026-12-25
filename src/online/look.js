// What a player looks like in an online match: their own player from the character maker.
// cleanLook() is the only way in for what the other phone sends: every part comes from a fixed list (looks.js), or is replaced.
import { CLOTH, tidyLook, dressed } from '../looks.js';
import { STYLES } from './styles.js';

export const cleanLook = tidyLook;
// The full look for dress() in stage.js and for the drawn portrait. `clash`: the other player's shirt is the same, so wear the change kit.
export function fullLook(raw, { name = '', style = 'allrounder', clash = false } = {}) {
  const l = cleanLook(raw),
    white = CLOTH[11],
    black = CLOTH[9];
  if (clash) [l.shirt, l.second] = l.shirt === white ? [black, white] : [white, black];
  return dressed(l, { name: name.split(' ')[0], play: Object.hasOwn(STYLES, style) ? style : 'allrounder' });
}
