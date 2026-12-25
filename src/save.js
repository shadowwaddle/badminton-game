// Everything the game remembers, in one place, with a version number so that an update can carry old saves forward and never wipes them.
import { fromOld } from './career/legacy.js';

const KEY = 'feather-save';
export const VERSION = 2;
const fresh = () => ({
  version: VERSION,
  settings: {
    level: 'Club',
    points: '11',
    assist: '0',
    // effects and sound; volumes go from 0 to 4
    effects: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'Low' : 'Full',
    effectsVol: 4,
    crowdVol: 3,
    musicVol: 2,
    vibrate: true,
  },
  quality: null,
  me: null, // your own character for quick matches: {name, look, play}
  tutor: null, // the tutorial: null until it was 'done' or 'skipped'
  career: null,
  lab: null, // the editor's own career
});
// UPGRADES[n] turns a version n save into version n + 1. Add one whenever the shape changes; never edit an old one.
const UPGRADES = {
  // the five-stage ladder became the story of a whole career
  1: data => ({ ...data, career: fromOld(data.career) }),
};

export function load(store) {
  let data = null;
  const read = k => {
    try {
      return JSON.parse(store.getItem(k));
    } catch {
      return null;
    }
  };
  data = read(KEY);
  if (!data?.version) {
    // before there was one save file
    const settings = read('feather');
    data = { ...fresh(), quality: read('feather-quality') };
    Object.assign(data.settings, settings);
  }
  while (UPGRADES[data.version]) data = { ...UPGRADES[data.version](data), version: data.version + 1 };
  const base = fresh();
  if (data.tutor === undefined && (data.me || data.career)) data.tutor = 'skipped'; // they were here before there was one
  return { ...base, ...data, settings: { ...base.settings, ...data.settings } };
}
export function write(store, data) {
  try {
    store.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false; // private browsing or a full disk: play on without saving
  }
}
