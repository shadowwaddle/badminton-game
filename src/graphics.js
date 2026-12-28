// What the player chose for the picture. The hall decides what each choice does; Settings only shows them.
import { save, keep } from './state.js';

export const PRESETS = { low: 'Low', medium: 'Medium', high: 'High', ultra: 'Ultra' };
export const PARTS = {
  floor: { label: 'Floor', of: { matt: 'Matt', satin: 'Satin', glossy: 'Glossy', mirror: 'Mirror' } },
  shadows: { label: 'Shadows', of: { simple: 'Simple', soft: 'Soft', sharp: 'Sharp' } },
  sharpness: { label: 'Sharpness', of: { low: 'Low', medium: 'Medium', high: 'High' } },
  crowd: { label: 'Crowd', of: { few: 'Few', full: 'Full' } },
  glow: { label: 'Glow', of: { off: 'Off', on: 'On' } },
  fps: { label: 'Smoothness', of: { 60: '60', max: 'As fast as the screen' } },
};
const listeners = new Set();
export const onChange = f => (listeners.add(f), () => listeners.delete(f));
// { preset: 'medium' or 'own', floor, shadows, ... }
export const graphics = () => ({ preset: 'medium', ...save.settings.graphics });
export function choose(change) {
  save.settings.graphics = { ...graphics(), ...change };
  keep();
  for (const f of listeners) f(graphics());
}
