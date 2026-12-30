// Everything the game remembers, in one place, with a version number so that an update can carry old saves forward and never wipes them.
import { fromOld } from './career/legacy.js';
import { tidyPast } from './career/trophies.js';

const KEY = 'feather-save',
  BEFORE = 'feather-before'; // what a backup code or a reset replaced
export const VERSION = 2;
// How loud each kind of sound is, from 0 to 4.
export const VOLUMES = {
  allVol: 4,
  hitVol: 4,
  blastVol: 4,
  moveVol: 4,
  crowdVol: 3,
  chatVol: 3,
  chimeVol: 4,
  heartVol: 4,
  clickVol: 4,
  musicVol: 2,
};
// Before 2026-12-27 one number stood for all but crowd and music.
function volumes(old = {}) {
  const from = { crowdVol: old.crowdVol, chatVol: old.crowdVol, musicVol: old.musicVol, allVol: undefined };
  return Object.fromEntries(
    Object.entries(VOLUMES).map(([k, usual]) => {
      const v = [old[k], k in from ? from[k] : old.effectsVol].find(n => Number.isFinite(n));
      return [k, Math.min(4, Math.max(0, v ?? usual))];
    }),
  );
}
const fresh = () => ({
  version: VERSION,
  settings: {
    level: 'Club',
    points: '11',
    assist: '0',
    // effects and sound; volumes go from 0 to 4
    effects: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'Low' : 'Full',
    // how much work goes into the picture: phones and tablets get warm
    picture: globalThis.matchMedia?.('(pointer: coarse)').matches ? 'Balanced' : 'Best',
    ...VOLUMES,
    vibrate: true,
  },
  quality: null,
  me: null, // your own character for quick matches: {name, look, play}
  tutor: null, // the tutorial: null until it was 'done' or 'skipped'
  career: null, // the career of before 2026-12-29, kept as it was left
  story: null, // the career: src/story/week.js
  past: [], // careers that are over, for the trophy room: trophies.js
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
  return {
    ...base,
    ...data,
    past: tidyPast(data.past),
    settings: { ...base.settings, ...data.settings, ...volumes(data.settings) },
  };
}
export function write(store, data) {
  try {
    store.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false; // private browsing or a full disk: play on without saving
  }
}

// A new start: no player, no career, and the welcome again. Sound and controls stay as they were set.
export const blank = now => ({ ...fresh(), settings: now.settings });
// Put another save in place (from a backup code, or a blank one), and set the old one aside. What belongs to this device stays.
export function swap(store, now, data) {
  const old = JSON.stringify(now);
  try {
    if (now.me || now.career || now.story || now.past?.length) store.setItem(BEFORE, old);
    store.setItem(
      KEY,
      JSON.stringify({
        ...data,
        settings: { ...data.settings, picture: now.settings.picture },
        quality: now.quality,
        lab: now.lab,
        homeAsked: now.homeAsked,
      }),
    );
    return true;
  } catch {
    return false; // setItem changes nothing when it fails
  }
}
export function before(store) {
  try {
    const data = JSON.parse(store.getItem(BEFORE));
    return data?.version ? load({ getItem: k => (k === KEY ? JSON.stringify(data) : null) }) : null;
  } catch {
    return null;
  }
}
