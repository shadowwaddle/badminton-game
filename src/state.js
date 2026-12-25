// What the match on screen is doing, shared by the match loop, the camera and the effects. And the player's save.
import { load, write } from './save.js';

export const $ = id => document.getElementById(id);
export const S = {
  game: null,
  mode: 'menu', // 'menu' or 'play'
  paused: false,
  menu: false, // the pause menu is up over an online match, which plays on
  replay: null,
  replayDue: 0,
  callUntil: 0, // when the big message goes away
  meterUntil: 0, // when the shot card goes away
  shake: 0,
  quickAt: -9,
  focus: null, // {body}: the camera looks at the player from the front, close or whole
};
export const save = load(localStorage);
export const keep = () => write(localStorage, save);
export const touchy = matchMedia('(pointer: coarse)').matches;
