// The character maker: pick every part of a face and a kit, and see it at once on the player standing on court.
import { S, $, save, keep } from './state.js';
import { dress } from './stage.js';
import { Game } from './game.js';
import { LEVELS } from './ai.js';
import { PARTS, PALETTES, OUTFITS, PLAIN, BARE, tidyLook, randomLook, dressed } from './looks.js';
import { portrait } from './portrait.js';
import { STATS, STANDARD } from './stats.js';
import { ORDER, heightOf, reachOf, guardOf, said } from './heights.js';
import './maker.css';

const TABS = {
    Body: ['height', 'build', 'hand', 'skin'],
    Face: ['gaze', 'eyes', 'mouth', 'brows', 'jaw', 'nose', 'mark', 'beard'],
    Hair: ['hairStyle', 'fringe', 'hair', 'dyed', 'dye', 'headwear', 'band', 'ears', 'eyewear'],
    Outfit: ['outfit', 'top', 'shirt', 'second', 'pattern', 'number'],
    Legs: ['bottom', 'shorts', 'socks', 'sock', 'shoe', 'wrist', 'cuff'],
  },
  BODY = ['Body', 'Outfit', 'Legs'],
  // choices that would change nothing with the rest as it is
  idle = {
    dye: l => l.dyed === 'none',
    fringe: l => [...BARE, 'curly'].includes(l.hairStyle),
    band: l => ['none'].includes(l.headwear) && l.mark !== 'paint',
    shorts: l => l.top === 'dress' && ['skirt', 'mini', 'tiered', 'layered'].includes(l.bottom),
    sock: l => l.socks === 'none',
    socks: l => l.bottom === 'pants',
    cuff: l => l.wrist === 'none',
    wrist: l => ['long', 'jacket'].includes(l.top),
  };
const hex = n => `#${n.toString(16).padStart(6, '0')}`,
  esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
let el, look, tab, opts, before;

// An outfit as a small drawing: what is worn on top, what below, and how the colours meet.
const INK = 'stroke="#10242f" stroke-width=".9" stroke-linejoin="round"',
  TOPS = {
    tee: 'M12 4Q20 9 28 4L37 9.5 33.5 17.5 29 15.5V29H11V15.5L6.5 17.5 3 9.5Z',
    sleeveless: 'M13 4Q20 10.5 27 4L30.5 13 29 29H11L9.5 13Z',
    long: 'M12 4Q20 9 28 4L35.5 9 38 28 33.5 29 30 16.5V29H10V16.5L6.5 29 2 28 4.5 9Z',
    dress: 'M13 4Q20 10.5 27 4L30 13 28.5 24 34 41Q20 45 6 41L11.5 24 10 13Z',
  },
  LEGS = {
    shorts: 'M11 28.5H29L31.5 41H21.5L20 35 18.5 41H8.5Z',
    short: 'M11 28.5H29L30.5 37H21.2L20 34 18.8 37H9.5Z',
    baggy: 'M11 28.5H29L32 46H21.5L20 36 18.5 46H8Z',
    skirt: 'M11 28.5H29L34 42Q20 45.5 6 42Z',
    mini: 'M11 28.5H29L33 38.5Q20 41.5 7 38.5Z',
    pants: 'M11.5 28.5H28.5L27.5 51H21.5L20 36 18.5 51H12.5Z',
  };
Object.assign(TOPS, { polo: TOPS.tee, jacket: TOPS.long });
Object.assign(LEGS, { tiered: LEGS.skirt, layered: LEGS.mini, leggings: LEGS.pants });
function drawing(id, { top, bottom, pattern, shirt, second, shorts }) {
  const cut = TOPS[top] ?? TOPS.tee,
    legs = LEGS[bottom] ?? LEGS.shorts,
    two = hex(second),
    mark =
      {
        block: `<path d="M0 0H40V15H0Z" fill="${two}"/>`,
        split: `<path d="M20 0H40V52H20Z" fill="${two}"/>`,
        sash: `<path d="M8 4H16L32 29H24Z" fill="${two}"/>`,
        stripes: `<path d="M0 12H40M0 18H40M0 24H40" stroke="${two}" stroke-width="2.4"/>`,
        pins: `<path d="M13 0V45M16.5 0V45M20 0V45M23.5 0V45M27 0V45" stroke="${two}" stroke-width=".8"/>`,
        fade: `<path d="M0 19H40V45H0Z" fill="${two}" opacity=".55"/><path d="M0 24H40V45H0Z" fill="${two}"/>`,
        plain: '',
      }[pattern] ?? `<path d="M8 13Q14 20 12 45H0V13ZM32 13Q26 20 28 45H40V13Z" fill="${two}"/>`;
  return `<svg viewBox="0 0 40 52" aria-hidden="true"><clipPath id="fit-${id}"><path d="${cut}"/></clipPath>${
    bottom === 'layered' ? `<path d="${LEGS.pants}" fill="#1b2430" ${INK}/>` : ''
  }${top === 'dress' ? '' : `<path d="${legs}" fill="${hex(shorts)}" ${INK}/>`}<path d="${cut}" fill="${hex(shirt)}"/><g clip-path="url(#fit-${id})">${mark}</g><path d="${cut}" fill="none" ${INK}/>${
    top === 'jacket' ? `<path d="M20 7V29" ${INK}/>` : ''
  }<path d="M12.5 4.2Q20 ${top === 'sleeveless' || top === 'dress' ? 10.5 : 9} 27.5 4.2" fill="none" stroke="${two}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
}

const part = (label, html, cls = 'mk-opts') =>
  `<section class="mk-row"><h3>${label}</h3><div class="${cls}">${html}</div></section>`;
// how tall, and what that does to the numbers: the only choice in here that is more than looks
function height() {
  const h = heightOf(look.height),
    bars = [
      ['Reach', reachOf(look.height)],
      ...['smash', 'speed', 'footwork', 'stamina'].map(k => [STATS[k], STANDARD + (h.stats[k] ?? 0)]),
      ['Defence', guardOf(look.height)],
    ];
  return `${part(
    'Height',
    ORDER.map(
      id =>
        `<button class="${look.height === id ? 'on' : ''}" data-id="height" data-v="${id}" ${opts.fixed && look.height !== id ? 'disabled' : ''}>${heightOf(id).cm}<small>cm</small></button>`,
    ).join(''),
    'seg',
  )}
    <div class="mk-tall"><p><em>${h.name}, ${said(look.height)}.</em> ${h.tag}</p>${bars
      .map(
        ([label, n]) =>
          `<span class="${n > STANDARD ? 'good' : n < STANDARD ? 'bad' : ''}">${label}<i class="meter" style="--n:${n}"></i><b>${n}</b></span>`,
      )
      .join(
        '',
      )}<p class="note">${opts.fixed ? 'Your height was settled when this career began.' : opts.career ? 'It counts on court, and stays for the whole career.' : 'It counts on court. No height is better than another.'}</p></div>`;
}
function row(id) {
  if (id === 'height') return height();
  if (id === 'outfit')
    return part(
      'Ready made',
      Object.entries(OUTFITS)
        .map(
          ([v, { label, wear }]) =>
            `<button class="${Object.keys(wear).every(k => wear[k] === look[k]) ? 'on' : ''}" data-fit="${v}">${drawing(v, wear)}${label}</button>`,
        )
        .join(''),
      'mk-fits',
    );
  if (id === 'number')
    return part(
      'Number',
      `<button data-n="-10">-10</button><button data-n="-1">-1</button><b class="score">${look.number}</b><button data-n="1">+1</button><button data-n="10">+10</button>`,
      'mk-count',
    );
  if (PALETTES[id])
    return part(
      { skin: 'Skin', hair: 'Hair colour', dye: 'Dye colour', eyes: 'Eye colour', shirt: 'Top colour', second: 'Second colour', shorts: look.bottom === 'pants' ? 'Trouser colour' : 'Bottom colour', sock: 'Sock colour', shoe: 'Shoes', cuff: 'Wrist colour', band: 'Band colour' }[id] ?? PALETTES[id].label, // prettier-ignore
      PALETTES[id].of
        .map(
          (c, i) =>
            `<button class="${look[id] === c ? 'on' : ''}" style="--c:${hex(c)}" data-id="${id}" data-c="${c}" aria-label="${PALETTES[id].label} ${i + 1}" aria-pressed="${look[id] === c}"></button>`,
        )
        .join(''),
      'mk-dots',
    );
  const all = Object.entries(PARTS[id].of);
  return part(
    PARTS[id].label,
    all
      .map(
        ([v, label]) => `<button class="${look[id] === v ? 'on' : ''}" data-id="${id}" data-v="${v}">${label}</button>`,
      )
      .join(''),
    all.length < 4 ? 'seg' : 'mk-opts',
  );
}
const body = () =>
  part(
    'Body',
    `<button data-w="1" class="${look.woman ? 'on' : ''}">Woman</button><button data-w="" class="${look.woman ? '' : 'on'}">Man</button>`,
    'seg',
  );
function draw(fresh = false) {
  const top = el.querySelector('.mk-list')?.scrollTop ?? 0;
  el.className = fresh ? 'fresh' : '';
  el.innerHTML = `<div class="mk-panel">
    <header>${opts.first ? '' : '<button data-do="cancel" class="back">Back</button>'}${opts.named === false ? '<h2>Your look</h2>' : `<input class="field" maxlength="12" autocomplete="off" enterkeyhint="done" placeholder="Your name" value="${esc(opts.name ?? '')}">`}
      <button data-do="random">Random</button><button data-do="done" class="main">Done</button></header>
    <nav class="seg">${Object.keys(TABS)
      .map(t => `<button data-tab="${t}" class="${t === tab ? 'on' : ''}">${t}</button>`)
      .join('')}</nav>
    <div class="mk-list">${tab === 'Body' ? body() : ''}${TABS[tab]
      .filter(id => !idle[id]?.(look))
      .map(row)
      .join(
        '',
      )}</div></div>${BODY.includes(tab) ? '' : `<img class="face mk-face" alt="" src="${portrait(dressed(look, { name: opts.name || 'You' }))}">`}`;
  el.querySelector('.mk-list').scrollTop = top;
  S.focus = { body: BODY.includes(tab) };
}
const show = () => dress(0, dressed(look, { name: opts.name || 'You', play: opts.play }));

// start: {name, look, play}. done(result) with a name and a look; cancel() if they backed out. first: there is nothing to go back to.
// career: it is for a career, where the height stays. fixed: that career has begun.
export function openMaker(start, { done, cancel, named = true, first = false, career = false, fixed = false }) {
  opts = { ...start, named, first, career, fixed, done, cancel };
  look = tidyLook(start.look ?? PLAIN);
  tab = 'Body';
  el ??= build();
  before = S.game;
  // someone to look at: a player waiting for a serve that never comes
  S.game = new Game({ level: LEVELS.Club, cpu: [false, false] });
  S.game.server = 1;
  S.game.newRally();
  el.hidden = false;
  show();
  draw(true);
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
    if (d.tab) return ((tab = d.tab), (el.querySelector('.mk-list').scrollTop = 0), draw());
    if (d.do === 'random') look = { ...randomLook(), ...(opts.fixed && { height: look.height }) };
    else if (d.fit) look = tidyLook({ ...look, ...OUTFITS[d.fit].wear });
    else if (d.w !== undefined) {
      look = { ...look, woman: !!d.w };
      if (look.woman) look.beard = 'none';
    } else if (d.n) look = { ...look, number: (look.number + +d.n + 100) % 100 };
    else if (d.v) look = { ...look, [d.id]: d.v };
    else if (d.c) {
      look = { ...look, [d.id]: +d.c };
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
