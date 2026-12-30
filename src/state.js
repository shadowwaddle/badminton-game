// What the match on screen is doing, shared by the match loop, the camera and the effects. And the player's save.
import { load, write, swap, before } from './save.js';

export const $ = id => document.getElementById(id);
export const S = {
  game: null,
  mode: 'menu', // 'menu' or 'play'
  paused: false,
  hold: false, // the loading screen is up: time stands still behind it
  menu: false, // the pause menu is up over an online match, which plays on
  replay: null,
  replayDue: 0,
  callUntil: 0, // when the big message goes away
  meterUntil: 0, // when the shot card goes away
  shake: 0,
  quickAt: -9,
  scene: null, // a short scene in the hall that draws in place of the match: {frame(ms, seconds), calm: drawn at the pace of a menu}
  stage: null, // a career match on screen, for the sound: {crowd: 0 to 1, importance: 0, 1 or 2, kind: of hall}
  story: false, // the career is on: its matches end by themselves, and nothing is filmed
  focus: null, // {body}: the camera looks at the player from the front, close or whole
};
export const save = load(localStorage);
let moved = false; // the save was replaced and the page is about to load again: the old one must not be written over it
export const keep = () => !moved && write(localStorage, save);
export const replaceSave = data => (moved = swap(localStorage, save, data));
export const previous = () => before(localStorage);
export const touchy = matchMedia('(pointer: coarse)').matches;
