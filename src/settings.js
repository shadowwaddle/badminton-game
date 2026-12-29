// Settings, reached from the menu and from the pause screen: how it plays, how it looks, how it sounds, the tips, and keeping the save.
import { ARENA } from './crowd.js';
import './settings.css';
import * as look from './graphics.js';
import { sfx, unlock, setVolumes } from './audio.js';
import { S, $, save, keep } from './state.js';
import { VOLUMES } from './save.js';
import { savePage } from './safe.js';
import { EFFECTS } from './juice-logic.js';
import { buzz, settle, murmur } from './juice.js';

const set = save.settings;
// Every kind of sound: its setting, its name, what it is, and a taste of it when you let go of the slider.
const SOUNDS = [
    ['allVol', 'Everything', 'All of it together', () => sfx.hit(200, 0.9, 'drive', 0, false)],
    ['hitVol', 'Racket', 'Strings, net, shuttle on the floor', () => sfx.hit(200, 0.9, 'drive', 0, false)],
    ['blastVol', 'Smash blast', 'The burst behind a big smash', () => sfx.hit(370, 0.9, 'smash', 0, false)],
    [
      'moveVol',
      'Movement',
      'Steps, jumps, landings, the mat',
      () => (sfx.jump(0, false, 0.8), setTimeout(() => sfx.landed(0, false, 0.6), 450)),
    ],
    ['crowdVol', 'Crowd reactions', 'Clapping, and cheers in big halls', () => sfx.crowd('point', 0.8, true, ARENA)],
    ['chatVol', 'Crowd chatter', 'The murmur of the hall', () => murmur()],
    ['musicVol', 'Music', 'In the menus', null],
    ['chimeVol', 'Chimes', 'Points and perfect streaks', () => sfx.chime('you', 0)],
    ['heartVol', 'Heartbeat', 'At match point', () => sfx.beat()],
    ['clickVol', 'Buttons', 'Every tap in the menus', () => sfx.click()],
  ],
  ROWS = [
    [
      'assist',
      'Swing',
      'When a held shot is hit',
      [
        ['0', 'You let go'],
        ['1', 'Lets go for you'],
      ],
    ],
    ['effects', 'Effects', 'Sparks, marks, a shaking camera', EFFECTS.map(v => [v, v])],
    [
      'vibrate',
      'Vibration',
      'Where the phone can',
      [
        [true, 'On'],
        [false, 'Off'],
      ],
    ],
  ],
  PAGES = { options: 'Options', graphics: 'Graphics', sound: 'Sound', tips: 'How to play', save: 'Save & reset' };

const panel = document.createElement('div');
panel.id = 'settings';
panel.className = 'over';
panel.hidden = true;
panel.innerHTML = `<div class="dialog" role="dialog" aria-label="Settings">
  <nav><h2>Settings</h2>${Object.entries(PAGES)
    .map(([id, name]) => `<button data-tab="${id}">${name}</button>`)
    .join('')}<button class="main done">Done</button></nav>
  <div class="st-page"><div class="options"></div><div class="graphics"></div><div class="sounds"></div><div class="sf-page"></div></div></div>`;
document.body.append(panel);
const at = q => panel.querySelector(q),
  page = at('.st-page'),
  tips = $('tips'),
  pages = {
    options: at('.options'),
    graphics: at('.graphics'),
    sound: at('.sounds'),
    tips,
    save: at('.sf-page'),
  },
  drawSaving = savePage(pages.save);
page.append(tips);
function tab(name) {
  for (const [id, el] of Object.entries(pages)) el.hidden = id !== name;
  if (name === 'save') drawSaving();
  for (const b of panel.querySelectorAll('[data-tab]')) b.classList.toggle('on', b.dataset.tab === name);
  page.scrollTop = 0;
}
panel.addEventListener('click', e => e.target.dataset.tab && tab(e.target.dataset.tab));
const apply = () => {
  setVolumes(Object.fromEntries(SOUNDS.map(([k]) => [k.slice(0, -3), set[k]])));
  settle();
};
function mark(b, on) {
  b.classList.toggle('on', on);
  b.setAttribute('aria-pressed', on);
}
function paint() {
  for (const s of panel.querySelectorAll('[data-vol]')) {
    s.value = set[s.dataset.vol];
    share(s);
  }
  for (const b of panel.querySelectorAll('[data-k]')) mark(b, String(set[b.dataset.k]) === b.dataset.v);
  picture();
}
// a name, a word about it, and one of a few to choose
function row(label, what, options, pick, name = 'k', key = '') {
  const el = document.createElement('div');
  el.className = 'st-row';
  el.innerHTML = `<div><h4>${label}</h4>${what ? `<small>${what}</small>` : ''}</div><div class="seg" role="group" aria-label="${label}">${options
    .map(([value, text]) => `<button data-${name}="${key}" data-v="${value}">${text}</button>`)
    .join('')}</div>`;
  el.lastChild.onclick = e => {
    const chosen = options.find(([value]) => String(value) === e.target.dataset.v);
    if (chosen) pick(chosen[0]);
  };
  return el;
}
for (const [key, label, what, options] of ROWS)
  pages.options.append(
    row(
      label,
      what,
      options,
      value => {
        set[key] = value;
        keep();
        apply();
        paint();
        if (key === 'assist' && S.game && !S.game.live) S.game.assist = value === '1';
        if (key === 'vibrate') buzz(40);
      },
      'k',
      key,
    ),
  );

// ---- the picture: one choice for all of it, and every part by itself for whoever wants that
const WHAT = {
  low: 'The coolest phone and the longest battery.',
  medium: 'A clear picture that any recent phone keeps up with.',
  high: 'A sharper picture with more light in it.',
  ultra: 'Everything there is, for the strongest devices.',
  own: 'Your own mix.',
};
pages.graphics.append(
  row('Picture', '', Object.entries(look.PRESETS), preset => look.choose({ preset }), 'preset'),
  Object.assign(document.createElement('p'), { className: 'note' }),
);
const more = document.createElement('details');
more.innerHTML = '<summary>Choose every part yourself</summary>';
for (const [key, { label, of }] of Object.entries(look.PARTS))
  more.append(
    row(
      label,
      '',
      // number-like keys come first in an object: the words after them keep their order
      Object.entries(of),
      value => look.choose({ [key]: value }),
      'part',
      key,
    ),
  );
pages.graphics.append(more);
function picture() {
  const now = look.graphics();
  for (const b of pages.graphics.querySelectorAll('[data-preset]')) mark(b, b.dataset.v === now.preset);
  for (const b of pages.graphics.querySelectorAll('[data-part]')) mark(b, String(now[b.dataset.part]) === b.dataset.v);
  pages.graphics.querySelector('.note').textContent = WHAT[now.preset] ?? '';
}
look.onChange(picture);

// ---- the sound
for (const [key, label, what, play] of SOUNDS) {
  const el = document.createElement('label');
  el.className = 'st-row vol';
  el.innerHTML = `<div><h4>${label}</h4><small>${what}</small></div><input type="range" min="0" max="4" step="0.2" data-vol="${key}" /><output></output>`;
  const slide = el.querySelector('input');
  slide.oninput = () => {
    set[key] = +slide.value;
    apply();
    share(slide);
  };
  slide.onchange = () => {
    keep();
    unlock();
    if (set[key]) play?.();
  };
  pages.sound.append(el);
}
function share(slide) {
  const part = slide.value / 4;
  slide.style.setProperty('--at', `${part * 100}%`);
  slide.nextElementSibling.textContent = part ? `${Math.round(part * 100)}%` : 'Off';
}
const usual = document.createElement('button');
usual.className = 'usual';
usual.textContent = 'Put the sound back as it was made';
usual.onclick = () => {
  Object.assign(set, VOLUMES);
  keep();
  apply();
  paint();
};
pages.sound.append(usual);

const learn = document.createElement('button');
learn.className = 'learn main';
learn.textContent = 'Play the tutorial';
tips.prepend(learn);
// The tutorial starts from the menu only: in the middle of a match it would throw the match away.
export const onLearn = fn =>
  (learn.onclick = () => {
    panel.hidden = true;
    fn();
  });
export function openSettings(name = 'options') {
  paint();
  tab(name);
  learn.hidden = S.mode !== 'menu';
  panel.hidden = false;
}
// Carrying on the match, or leaving for another screen, closes the panel.
export const closeSettings = () => (panel.hidden = true);
at('.done').onclick = closeSettings;
function open(e) {
  openSettings();
  e.currentTarget.blur();
}
$('settingsOpen').onclick = open;
const pauseBtn = document.createElement('button');
pauseBtn.id = 'settingsPause';
pauseBtn.textContent = 'Settings';
pauseBtn.onclick = open;
$('quit').before(pauseBtn);
addEventListener(
  'keydown',
  e => {
    if (e.code !== 'Escape' || panel.hidden) return;
    closeSettings();
    e.stopImmediatePropagation(); // closing the panel is all it does
  },
  true,
);
apply();
