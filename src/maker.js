// The character maker: pick every part of a face and a kit, and see it at once on the player standing on court.
import { S, $, save, keep } from './state.js';
import { dress } from './stage.js';
import { Game } from './game.js';
import { LEVELS } from './ai.js';
import { PARTS, PALETTES, PLAIN, BARE, tidyLook, randomLook, dressed } from './looks.js';
import { portrait } from './portrait.js';
import './maker.css';

const TABS = {
  Face: ['skin', 'gaze', 'eyes', 'mouth', 'brows', 'jaw', 'nose', 'build'],
  Hair: ['hairStyle', 'fringe', 'hair', 'dyed', 'dye'],
  Extras: ['mark', 'eyewear', 'beard', 'headwear', 'band'],
  Kit: ['pattern', 'shirt', 'second', 'shorts', 'shoe', 'number'],
};
const hex = n => `#${n.toString(16).padStart(6, '0')}`,
  esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
let el, look, tab, opts, before;

function row(id) {
  if (id === 'number')
    return `<div class="mk-row"><span>Number</span><div><button data-n="-10">-10</button><button data-n="-1">-1</button><b>${look.number}</b><button data-n="1">+1</button><button data-n="10">+10</button></div></div>`;
  if (PALETTES[id])
    return `<div class="mk-row"><span>${PALETTES[id].label}</span><div>${PALETTES[id].of
      .map(
        (c, i) =>
          `<button class="mk-dot ${look[id] === c ? 'on' : ''}" style="--c:${hex(c)}" data-id="${id}" data-c="${c}" aria-label="${PALETTES[id].label} ${i + 1}"></button>`,
      )
      .join('')}</div></div>`;
  return `<div class="mk-row"><span>${PARTS[id].label}</span><div>${Object.entries(PARTS[id].of)
    .map(
      ([v, label]) => `<button class="${look[id] === v ? 'on' : ''}" data-id="${id}" data-v="${v}">${label}</button>`,
    )
    .join('')}</div></div>`;
}
function draw() {
  const top = el.querySelector('.mk-list')?.scrollTop ?? 0;
  el.innerHTML = `<div class="mk-panel">
    <header>${opts.named === false ? '' : `<input maxlength="12" autocomplete="off" enterkeyhint="done" placeholder="Your name" value="${esc(opts.name ?? '')}">`}
      <button data-do="random">Random</button>${opts.first ? '' : '<button data-do="cancel">Back</button>'}<button data-do="done" class="mk-main">Done</button></header>
    <nav>${Object.keys(TABS)
      .map(t => `<button data-tab="${t}" class="${t === tab ? 'on' : ''}">${t}</button>`)
      .join('')}</nav>
    <div class="mk-list">${tab === 'Face' ? `<div class="mk-row"><span>Body</span><div><button data-w="" class="${look.woman ? '' : 'on'}">A</button><button data-w="1" class="${look.woman ? 'on' : ''}">B</button></div></div>` : ''}${TABS[
      tab
    ]
      .filter(
        id =>
          (id !== 'dye' || look.dyed !== 'none') && (id !== 'fringe' || ![...BARE, 'curly'].includes(look.hairStyle)),
      )
      .map(row)
      .join(
        '',
      )}</div></div><img class="mk-face" alt="" src="${portrait(dressed(look, { name: opts.name || 'You' }), tab === 'Kit' ? 'happy' : 'neutral')}">`;
  el.querySelector('.mk-list').scrollTop = top;
  S.focus = { body: tab === 'Kit' };
}
const show = () => dress(0, dressed(look, { name: opts.name || 'You', play: opts.play }));

// start: {name, look, play}. done(result) with a name and a look; cancel() if they backed out. first: there is nothing to go back to.
export function openMaker(start, { done, cancel, named = true, first = false }) {
  opts = { ...start, named, first, done, cancel };
  look = tidyLook(start.look ?? PLAIN);
  tab = 'Face';
  el ??= build();
  before = S.game;
  // someone to look at: a player waiting for a serve that never comes
  S.game = new Game({ level: LEVELS.Club, cpu: [false, false] });
  S.game.server = 1;
  S.game.newRally();
  el.hidden = false;
  show();
  draw();
}
// Something more important came up: put the maker away without an answer.
export function shutMaker() {
  if (!el || el.hidden) return;
  el.hidden = true;
  S.focus = null;
  if (S.game && !S.game.live) S.game = before;
}
function close(result) {
  el.hidden = true;
  S.focus = null;
  S.game = before;
  (result ? opts.done : opts.cancel)?.(result);
}
function build() {
  const e = document.createElement('div');
  e.id = 'maker';
  document.body.append(e);
  e.addEventListener('input', ev => (opts.name = ev.target.value));
  e.addEventListener('click', ev => {
    const b = ev.target.closest('button'),
      d = b?.dataset;
    if (!b) return;
    if (d.do === 'done') return close({ name: (opts.name ?? '').trim().slice(0, 12), look });
    if (d.do === 'cancel') return close(null);
    if (d.tab) return ((tab = d.tab), draw());
    if (d.do === 'random') look = randomLook();
    else if (d.w !== undefined) {
      look = tidyLook({ ...look, woman: !!d.w });
      if (look.woman) look.beard = 'none';
    } else if (d.n) look = { ...look, number: (look.number + +d.n + 100) % 100 };
    else if (d.v) look = { ...look, [d.id]: d.v };
    else if (d.c) {
      look = { ...look, [d.id]: +d.c };
      if (d.id === 'band' && look.headwear === 'none') look.headwear = 'band';
    }
    show();
    draw();
  });
  return e;
}

// The player's own character outside the career: quick matches and games with a friend.
export const me = () => save.me;
export const setMe = m => {
  save.me = { name: m.name, look: tidyLook(m.look), play: m.play ?? save.me?.play ?? 'allrounder' };
  keep();
  return save.me;
};
