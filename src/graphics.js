// What the player chose for the picture. The hall decides what each choice does; Settings only shows them.
import { save, keep } from './state.js';

export const PRESETS = { low: 'Low', medium: 'Medium', high: 'High', ultra: 'Ultra' };
export const PARTS = {
  floor: { label: 'Floor', of: { matt: 'Matt', satin: 'Satin', glossy: 'Glossy', mirror: 'Polished' } },
  shadows: { label: 'Shadows', of: { simple: 'Simple', soft: 'Soft', sharp: 'Sharp' } },
  sharpness: { label: 'Sharpness', of: { low: 'Low', medium: 'Medium', high: 'High' } },
  crowd: { label: 'Crowd', of: { few: 'Few', full: 'Full' } },
  glow: { label: 'Glow', of: { off: 'Off', on: 'On' } },
  fps: { label: 'Smoothness', of: { 60: '60', max: 'As fast as the screen' } },
};
// What each of the four stands for.
const SETS = {
  low: { floor: 'matt', shadows: 'simple', sharpness: 'low', crowd: 'few', glow: 'off', fps: '60' },
  medium: { floor: 'satin', shadows: 'soft', sharpness: 'medium', crowd: 'full', glow: 'off', fps: '60' },
  high: { floor: 'glossy', shadows: 'soft', sharpness: 'high', crowd: 'full', glow: 'on', fps: '60' },
  ultra: { floor: 'mirror', shadows: 'sharp', sharpness: 'high', crowd: 'full', glow: 'on', fps: 'max' },
};
// The choice is kept as settings.picture, which stays on this device when a save moves to another one. It used to be one of three words,
// and that is still what a new save starts with: Balanced on phones and tablets, Best on computers.
const OLD = { Best: 'high', Balanced: 'medium', Saver: 'low' };
const listeners = new Set();
export const onChange = f => (listeners.add(f), () => listeners.delete(f));
// { preset: one of PRESETS or 'own', floor, shadows, sharpness, crowd, glow, fps }
export function graphics() {
  const p = save.settings.picture,
    own = p && typeof p === 'object' ? p : { preset: OLD[p] ?? 'medium' },
    all = { preset: own.preset, ...(SETS[own.preset] ?? { ...SETS.medium, ...own }) };
  for (const k in PARTS) if (!(all[k] in PARTS[k].of)) all[k] = SETS.medium[k];
  return all;
}
// choose({ preset: 'high' }) takes all of it; choose({ floor: 'mirror' }) changes one part, and the preset becomes 'own' unless that makes another one of the four.
export function choose(change) {
  const { preset, ...parts } = { ...graphics(), ...(SETS[change.preset] ?? {}), ...change };
  for (const k in parts) parts[k] = String(parts[k]);
  const same = Object.keys(SETS).find(n => Object.keys(PARTS).every(k => SETS[n][k] === parts[k]));
  save.settings.picture = same ? { preset: same } : { preset: 'own', ...parts };
  keep();
  for (const f of listeners) f(graphics());
}
