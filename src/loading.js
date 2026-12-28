// The loading screen: up from the first moment the page exists (index.html draws it, so nothing has to arrive first), and again whenever something
// slow is put on screen. Everything that moves on it is a transform, which the browser keeps moving while the game is busy building.
import { S, $, touchy } from './state.js';

const el = $('load'),
  say = (id, text = '') => ($(id).textContent = text),
  wait = ms => new Promise(r => setTimeout(r, ms));
// n frames have been shown
export const frames = async n => {
  while (n--) await new Promise(r => requestAnimationFrame(r));
};
const TIPS = [
  'After every shot, back to the middle.',
  'Hit early and it goes high. Hit late and it goes flat.',
  'Tired legs are slow legs. Stand still to recover.',
  'Hold a shot past green, and they have to guess.',
  'Make them run, then smash.',
  'Shots at full stretch go astray more.',
  'A quick smash is steeper. A long one is harder.',
  'A clear buys you time. Use it to breathe.',
  touchy ? 'Drag right out as they hit for a fast start.' : 'Double-tap a direction to lunge, jump out or dive.',
  touchy ? 'Lean the drag left or right to aim.' : 'Hold a shot and lean left or right to aim.',
];
// What else has to be there before a covered screen is shown again: functions that give a promise.
export const needs = [];
const arrived = () => Promise.race([Promise.allSettled(needs.map(f => f())), wait(5000)]); // on a bad connection, go on without it
let up = true; // the first load
let tip = Math.floor(Math.random() * TIPS.length);

// A step of the first load is done (0 to 1). Resolves once that can be seen, so the picture is never left standing for all of it at once.
export function step(k) {
  $('loadBar').style.transform = `scaleX(${k})`;
  return frames(2);
}
function lift() {
  el.classList.add('gone');
  setTimeout(() => el.classList.contains('gone') && (el.hidden = true), 260);
}
// The game is there: let its first pictures be drawn, which is when the graphics chip does its own preparing, and show it.
export async function ready() {
  await arrived();
  await step(1);
  await frames(3);
  await wait(700 - performance.now()); // on a fast connection: long enough not to be a flicker
  window.feathered = true; // index.html stops watching for trouble
  up = false;
  lift();
}

// Do slow work out of sight. names: the two sides of a match. title: anything else that is starting. Neither: only a moment.
// The match on screen stands still meanwhile. Not for online matches, whose clock is shared.
export async function cover({ names, title, line, least = names ? 1300 : title ? 800 : 0 }, work) {
  if (up) return void (await work()); // part of something that is already covered
  up = S.hold = true;
  document.activeElement?.blur();
  say('loadYou', names?.[0]);
  say('loadThem', names?.[1]);
  say('loadTitle', title);
  say('loadLine', line);
  say('loadTip', names || title ? TIPS[(tip = (tip + 1) % TIPS.length)] : '');
  el.className = names ? 'match' : title ? 'page' : 'quick';
  el.hidden = false;
  const from = performance.now();
  try {
    await frames(2);
    await work();
    await arrived();
    await frames(4); // the new scene draws its first, slow pictures
    await wait(least - (performance.now() - from));
  } finally {
    up = S.hold = false;
    lift();
  }
}
