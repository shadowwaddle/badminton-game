// Buying and using what later chapters have to sell: kits, paint, the home gym and a physio. No graphics.
import { KITS, PAINTS, GYM, GYM_GAIN, PHYSIO } from './data/extras.js';

export { GYM, GYM_GAIN, PHYSIO };
const SHOP = { kit: KITS, paint: PAINTS };
export const newExtras = () => ({ kit: null, paint: null, own: [], gym: 0, physio: false });

export const shop = (c, kind) =>
  Object.entries(SHOP[kind])
    .filter(([id, x]) => c.extras.own.includes(id) || x.ch <= c.ch)
    .map(([id, x]) => {
      const have = c.extras.own.includes(id);
      return { id, ...x, have, using: c.extras[kind] === id, why: !have && c.coins < x.price ? `${x.price}c` : null };
    });
// Buy it if it is new, and put it on; or take it off again.
export function wear(c, kind, id) {
  const x = SHOP[kind] && shop(c, kind).find(s => s.id === id);
  if (!x || x.why) return false;
  if (!x.have) {
    c.coins -= x.price;
    c.extras.own.push(id);
  }
  c.extras[kind] = x.using ? null : id;
  return true;
}
export const kitOn = c => KITS[c.extras.kit]?.wear ?? null;
export const paintOn = c => PAINTS[c.extras.paint]?.paint ?? null;

export function nextGym(c) {
  const x = GYM[c.extras.gym];
  if (!x || x.ch > c.ch) return null;
  return { ...x, level: c.extras.gym + 1, why: c.coins < x.price ? `${x.price}c` : null };
}
export function buildGym(c) {
  const x = nextGym(c);
  if (!x || x.why) return false;
  c.coins -= x.price;
  c.extras.gym++;
  return true;
}
export const gymBoost = c => 1 + GYM_GAIN * c.extras.gym;

export const physioOpen = c => c.ch >= PHYSIO.ch;
export function hirePhysio(c, on) {
  if (on === c.extras.physio || (on && (!physioOpen(c) || c.coins < PHYSIO.wage))) return false;
  if (on) c.coins -= PHYSIO.wage; // the first week, in advance: hiring for a day saves nothing
  c.extras.physio = on;
  return true;
}
// Every week: they are paid and do their work, or they are not and they leave.
export function physioWeek(c) {
  if (!c.extras.physio) return null;
  if (c.coins < PHYSIO.wage) {
    c.extras.physio = false;
    return 'left';
  }
  c.coins -= PHYSIO.wage;
  c.strain = Math.max(0, c.strain - PHYSIO.ease);
  return 'worked';
}
// A save from before there was anything to buy, or one that was tampered with.
export function tidyExtras(raw) {
  const x = raw && typeof raw === 'object' ? raw : {},
    own = (Array.isArray(x.own) ? x.own : []).filter(id => Object.hasOwn(KITS, id) || Object.hasOwn(PAINTS, id)),
    worn = (kind, id) => (own.includes(id) && Object.hasOwn(SHOP[kind], id) ? id : null);
  return {
    own,
    kit: worn('kit', x.kit),
    paint: worn('paint', x.paint),
    gym: Math.max(0, Math.min(GYM.length, x.gym | 0)),
    physio: !!x.physio,
  };
}
