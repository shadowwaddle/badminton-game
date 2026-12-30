// Words on the screen: the talk, the choices, the days, the rain and the dark.
import { $ } from '../state.js';
import { NAMES } from './looks.js';
import * as sound from './sound.js';
const css = `
#wk { position: fixed; inset: 0; z-index: 30; pointer-events: none; color: var(--foam); font: 400 1rem/1.45 var(--plain); }
#wk > * { position: absolute; }
#wk button { pointer-events: auto; }
#wk .veil { inset: 0; pointer-events: auto; }
#wk .days { top: var(--t); left: 0; right: 0; display: flex; justify-content: center; gap: 1.6rem; font: 500 0.9rem/1 var(--soft); color: var(--mist); text-shadow: 0 0 3px #0a0f1b, 0 0 10px #0a0f1b, 0 0 16px #0a0f1b; }
#wk .days b { font-weight: 500; padding-bottom: 0.4rem; border-bottom: 2px solid transparent; }
#wk .days .on { color: var(--foam); border-color: var(--foam); }
#wk .days .done { opacity: 0.75; }
#wk .talk { left: max(var(--l), 50% - 23rem); right: max(var(--r), 50% - 23rem); bottom: 0; padding: 0 1.15rem calc(var(--b) + 0.7rem); min-height: calc(var(--b) + 5.6rem); box-sizing: border-box; text-align: center; text-shadow: 0 1px 2px #04070f, 0 0 12px #04070fcc; }
#wk .talk::before { content: ''; position: fixed; left: 0; right: 0; bottom: 0; height: 46vh; z-index: -1; background: linear-gradient(transparent, #04070f8c 45%, #04070fe0); pointer-events: none; }
#wk .edge { inset: 0; opacity: 0; transition: opacity 0.4s; background: linear-gradient(#04070fb8, transparent 17%), radial-gradient(ellipse 78% 92% at 50% 46%, transparent 55%, #04070f9e 100%); }
body.wkfilm #wk .edge { opacity: 1; }
#wk .talk .who { font: 500 0.92rem/1.2 var(--soft); letter-spacing: 0.08em; color: var(--ice); margin-bottom: 0.3rem; }
#wk .talk p { margin: 0; font: 500 1.3rem/1.38 var(--soft); animation: wkin 0.35s both; }
#wk .talk.told p { font: italic 400 1.14rem/1.45 var(--soft); color: #d5deea; }
#wk .talk .next { position: absolute; right: 0.4rem; bottom: calc(var(--b) + 0.9rem); width: 0.5rem; height: 0.5rem; border: solid var(--ice); border-width: 0 2px 2px 0; transform: rotate(45deg); opacity: 0.8; }
#wk .ask { display: flex; flex-direction: column; gap: 0.45rem; right: max(var(--r), 50% - 23rem); bottom: calc(var(--b) + 6.9rem); width: min(23rem, 62vw); }
#wk .ask button { text-align: left; min-height: 46px; padding: 0.55rem 1rem; background: linear-gradient(90deg, #0c1426f0, #0c1426b8); border: 0; border-left: 3px solid var(--ice); border-radius: 2px; color: inherit; font: 500 1.12rem/1.3 var(--soft); animation: wkin 0.3s both; }
#wk .ask button small { display: block; font: 400 0.84rem/1.35 var(--plain); color: var(--mist); }
#wk .dark, #wk .rain, #wk .tint { inset: 0; transition: opacity 1.1s; }
#wk .dark { background: radial-gradient(ellipse 52% 60% at var(--x, 50%) var(--y, 58%), transparent 22%, rgb(4 7 15 / 0.97) 100%); opacity: 0; }
#wk canvas.rain { width: 100%; height: 100%; opacity: 0; transition: opacity 0.3s; }
#wk .tint { opacity: 0; background: linear-gradient(#16264d99, #0a0f1b33 55%, #0a0f1b66); }
body.wkrain #view { filter: saturate(0.95); }
#wk .glow { inset: 0; mix-blend-mode: screen; opacity: 0; transition: opacity 0.35s; }
#wk .wipe { left: 50%; bottom: -8vh; width: 7px; height: 78vh; background: #05070d; border-radius: 4px; transform-origin: 50% 100%; animation: wkwipe 2.9s infinite; display: none; }
#wk .wipe + .wipe { left: 8%; }
#wk.wet .wipe { display: block; }
#wk .black { inset: 0; background: #05080f; opacity: 0; transition: opacity 0.38s; }
#wk .card { inset: 0; display: grid; place-content: safe center; touch-action: pan-y; justify-items: center; text-align: center; gap: 0.7rem; padding: 1rem var(--r) 1rem var(--l); pointer-events: auto; overflow: auto; }
#wk .card h1 { margin: 0; font: 500 clamp(2.6rem, 13vh, 5.4rem)/1.05 var(--soft); animation: wkin 0.7s both; }
#wk .card p { margin: 0; max-width: 36rem; color: var(--mist); font-size: 1.06rem; animation: wkin 0.7s 0.25s both; }
#wk .card .line { width: 7rem; height: 2px; background: var(--foam); animation: wkline 0.7s 0.15s both; }
#wk .card ul { margin: 0.3rem 0; padding: 0; list-style: none; text-align: left; max-width: 38rem; }
#wk .card li { padding: 0.5rem 0; border-top: 1px solid var(--line); font-size: 1rem; }
#wk .card li b { font: 500 1.08rem/1.3 var(--soft); }
#wk .row { display: flex; flex-wrap: wrap; gap: 0.6rem; justify-content: center; }
#wk .row button { min-height: 46px; padding: 0.5rem 1.2rem; border: 1px solid var(--ice); border-radius: 4px; background: #17213a; color: inherit; font: 500 1.06rem/1.2 var(--soft); }
#wk .card > .row { position: sticky; bottom: -1rem; justify-self: stretch; justify-content: center; padding: 1.2rem 0.8rem 1.4rem; background: linear-gradient(transparent, #05080f 30%); }
#wk .pick { display: flex; gap: 0.2rem; margin-bottom: 0.5rem; }
#wk .pick button { min-height: 52px; padding: 0.45rem 0.85rem; border: 0; border-bottom: 2px solid transparent; background: none; color: var(--mist); font: 500 1.1rem/1.25 var(--soft); }
#wk .pick button.on { color: var(--foam); border-color: var(--foam); }
#wk .pick small { display: block; white-space: nowrap; font: 400 0.82rem/1.3 var(--plain); color: var(--mist); }
#wk .row button.main { background: var(--foam); color: var(--ink); }
#wk .bark { left: 50%; top: calc(var(--t) + 4.2rem); transform: translateX(-50%); max-width: min(30rem, 58vw); padding: 0.45rem 1rem; border-radius: 4px; background: var(--glass); font: 500 1.16rem/1.35 var(--soft); text-align: center; opacity: 0; transition: opacity 0.25s; }
#wk .bark.under { top: calc(var(--t) + 10.4rem); }
#wk .bark i { font-style: normal; color: var(--ice); margin-right: 0.5rem; }
#wk .bark.told { font: 400 1rem/1.4 var(--plain); }
#wk .skip { right: var(--r); top: calc(var(--t) + 6.6rem); padding: 0.4rem 0.8rem; min-height: 40px; border: 1px solid var(--line); border-radius: 4px; background: var(--glass); color: var(--mist); font: 400 0.84rem/1 var(--plain); }
body:has(#choices:not([hidden])) #wk .skip { display: none; }
#wk .skip.s1 { top: calc(var(--t) + 9.5rem); }
#wk .out { display: none; pointer-events: auto; left: var(--l); top: var(--t); width: 44px; height: 44px; padding: 0; border: 0; background: none; opacity: 0.55; z-index: 3; }
#wk .out::before { content: ''; position: absolute; inset: 14px 15px; border: solid var(--foam); border-width: 0 4px; filter: drop-shadow(0 0 4px #04070f); }
body.wkfilm #wk .out { display: block; }
#wk .place { left: calc(var(--l) + 3.2rem); top: calc(var(--t) + 0.72rem); font: 500 1.02rem/1.2 var(--soft); color: var(--foam); text-shadow: 0 0 4px #04070f, 0 0 14px #04070f; opacity: 0; transition: opacity 0.6s; }
#wk .stop { inset: 0; z-index: 4; display: grid; place-content: center; text-align: center; background: #05080fd9; pointer-events: auto; animation: wkfade 0.2s; }
#wk .stop h2 { margin: 0; font: 500 2.2rem/1.2 var(--soft); }
#wk .stop p { margin: 0.5rem 0 1.3rem; color: var(--mist); }
#wk .news { font-size: 0.95rem !important; font-style: italic; }
#wk .two { display: grid; grid-template-columns: 1fr 1fr; gap: 0 1.6rem; text-align: left; width: min(46rem, 90vw); }
#wk .two h2 { margin: 0.4rem 0 0.2rem; font: 500 1.1rem/1.3 var(--soft); color: var(--ice); }
#wk .two ul { margin: 0; }
#wk .two li { padding: 0.32rem 0; font-size: 0.92rem; line-height: 1.35; }
body.wkover #choices, body.wkover #call, body.wkon #clipOffer, body.wkon #clipBest { display: none !important; }
body.wkfilm #ring, body.wkfilm #burst { display: none !important; }
body.wkbw #view { filter: grayscale(1) contrast(1.16) brightness(1.04); }
body.wkbw #wk .talk .who, body.wkbw #wk .bark i { color: #dfe3e8; }
#wk .days span.ch { color: var(--mist); }
/* the clock in the corner */
#wk .clock { top: calc(var(--t) + 0.2rem); right: max(var(--r), 1.1rem); font: 500 1.7rem/1 var(--soft); font-variant-numeric: tabular-nums; letter-spacing: 0.04em; color: var(--foam); text-shadow: 0 0 4px #04070f, 0 0 14px #04070f; transition: color 0.6s; }
#wk .clock small { display: block; margin-top: 0.25rem; height: 2px; background: var(--foam); transform-origin: 100% 50%; opacity: 0.7; }
#wk .clock.late { color: #e58a86; }
#wk .clock.late small { background: #e58a86; }
/* paper: something to read */
#wk .sheet { inset: 0; display: grid; place-items: safe center; overflow: auto; padding: calc(var(--t) + 0.6rem) var(--r) calc(var(--b) + 0.6rem) var(--l); background: radial-gradient(ellipse at 50% 45%, #05080fb0, #05080fee 75%); pointer-events: auto; animation: wkfade 0.35s both; }
#wk .sheet > div { position: relative; box-sizing: border-box; width: min(27rem, 82vw); padding: 1.7rem 1.8rem 1.9rem; color: #23242c; background: radial-gradient(ellipse at 30% 10%, #fffdf400, #a08a6433 130%), linear-gradient(#f4ecd9, #ebe0c8); box-shadow: 0 1.2rem 3rem #000b, 0 0 0 1px #0002; transform: rotate(-1.1deg); animation: wkpaper 0.55s cubic-bezier(0.2, 0.8, 0.3, 1) both; }
#wk .sheet p { margin: 0 0 0.7rem; font-size: 1.22rem; line-height: 1.42; }
#wk .sheet p:last-child { margin: 0; }
#wk .sheet .ruth { font-family: 'Bradley Hand', 'Segoe Print', 'Comic Neue', cursive; font-weight: 700; font-size: 1.4rem; letter-spacing: 0.01em; }
#wk .sheet .marco { font-family: 'Snell Roundhand', 'Savoye LET', 'Segoe Script', 'Dancing Script', cursive; font-weight: 700; font-size: 1.75rem; line-height: 1.3; color: #1e2c58; transform: skewX(-6deg) rotate(-1.5deg); transform-origin: 0 50%; }
#wk .sheet .mum { font-family: Noteworthy, 'Segoe Print', 'Dancing Script', cursive; font-weight: 300; font-size: 1.25rem; color: #35424a; }
#wk .sheet .jo { font-family: 'Marker Felt', 'Segoe Print', 'Coming Soon', cursive; font-size: 1.3rem; color: #6a2c48; transform: rotate(0.8deg); }
#wk .sheet .sen { font-family: 'Bradley Hand', 'Segoe Print', cursive; font-size: 1.3rem; color: #2b2d36; transform: rotate(-0.7deg); }
#wk .sheet .print { font-family: var(--soft); font-weight: 500; }
#wk .sheet .note::before { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1.1rem; background: linear-gradient(#0000, #00000014 48%, #ffffff80 52%, #0000); pointer-events: none; }
#wk .sheet .note { width: min(21rem, 78vw); padding: 2.2rem 1.9rem; }
#wk .sheet .card_ { background: linear-gradient(#fbf8ef, #f0eadb); border-radius: 3px; text-align: center; }
#wk .sheet .programme { border-top: 0.9rem solid #7e1f3c; text-align: center; }
#wk .sheet .programme .print:first-child { font-size: 1.5rem; letter-spacing: 0.08em; }
#wk .sheet .news { background: linear-gradient(#d9d6cc, #cbc7bb); width: min(30rem, 86vw); font-style: normal; transform: rotate(0.7deg); }
#wk .sheet .news p { font-size: 1.02rem; text-align: justify; hyphens: auto; }
#wk .sheet .news p:first-child { font: 700 1.75rem/1.12 var(--soft); text-align: left; padding-bottom: 0.7rem; border-bottom: 2px solid #23242c; }
#wk .sheet .poster { text-align: center; padding: 2.6rem 1.8rem; background: linear-gradient(#efe8d8, #e2d8c2); }
#wk .sheet .poster p:first-child { font: 700 2.3rem/1.1 var(--soft); letter-spacing: 0.04em; }
#wk .sheet .log { background: repeating-linear-gradient(#0000 0 2.05rem, #4d6c9340 2.05rem calc(2.05rem + 1px)), linear-gradient(90deg, #0000 2.4rem, #b0484840 2.4rem calc(2.4rem + 1px), #0000 calc(2.4rem + 1px)), linear-gradient(#f2ecda, #e8dfc8); padding: 0.55rem 1.4rem 1.6rem 3.1rem; }
#wk .sheet .log p { margin: 0; line-height: 2.05rem; font-size: 1.22rem; }
#wk .sheet .torn { clip-path: polygon(0 0, 100% 0, 100% 91%, 93% 95%, 86% 91%, 77% 96%, 69% 92%, 58% 97%, 49% 92%, 38% 96%, 29% 91%, 19% 96%, 9% 92%, 0 95%); padding-bottom: 2.9rem; }
#wk .sheet .phone { width: min(22rem, 82vw); padding: 1.4rem 1rem 1.5rem; border-radius: 1.5rem; background: #0d121d; box-shadow: 0 0 0 2px #39435a, 0 1.2rem 3.5rem #000c, 0 0 5rem #7f9ed033; color: #e7ecf4; transform: none; }
#wk .sheet .phone p { width: fit-content; max-width: 84%; margin: 0 0 0.45rem; padding: 0.5rem 0.85rem; border-radius: 1rem 1rem 1rem 0.25rem; background: #222c40; font: 400 1.04rem/1.35 var(--plain); }
#wk .sheet .phone p.me { margin-left: auto; border-radius: 1rem 1rem 0.25rem 1rem; background: #3d5580; }
#wk .sheet .phone p b { display: block; font: 500 0.78rem/1.3 var(--plain); color: #9fb0cc; }
#wk .kicker { font: 500 1.02rem/1 var(--soft) !important; letter-spacing: 0.14em; color: var(--ice) !important; }
@keyframes wkfade { from { opacity: 0; } }
@keyframes wkpaper { from { opacity: 0; transform: translateY(2.5rem) rotate(2deg); } }
@keyframes wkin { from { opacity: 0; transform: translateY(6px); } }
@keyframes wkline { from { transform: scaleX(0); } }
@keyframes wkwipe { 0%, 43%, 100% { transform: rotate(-82deg); } 21% { transform: rotate(24deg); } }
@media (max-height: 430px) { #wk .talk p { font-size: 1.12rem; } #wk .talk { min-height: calc(var(--b) + 4.7rem); padding: 0 1rem calc(var(--b) + 0.35rem); } #wk .ask { bottom: calc(var(--b) + 5.7rem); } #wk .ask button { min-height: 42px; padding: 0.35rem 0.9rem; font-size: 1.02rem; } }
@media (prefers-reduced-motion: reduce) { #wk .wipe { animation: none; } }
`;
document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
const el = document.createElement('div');
el.id = 'wk';
document.body.append(el);
const add = (cls, tag = 'div') => el.appendChild(Object.assign(document.createElement(tag), { className: cls }));
const edge = add('edge'),
  tint = add('tint'),
  glowing = add('glow'),
  rainy = add('rain', 'canvas');
add('wipe');
add('wipe');
const dark = add('dark'),
  barkEl = add('bark'),
  black = add('black'),
  days = add('days');
export const wait = ms => new Promise(r => setTimeout(r, ms));
export const auto = { on: false }; // goes through by itself, for checking
export const film = on => document.body.classList.toggle('wkfilm', on);

export const curtain = async down => {
  black.style.opacity = down ? 1 : 0;
  await wait(auto.on ? 60 : 390);
};
// k: 0 all the lamps, 1 only one. x, y: where it is, in percent
export function lights(k, x = 50, y = 58) {
  dark.style.opacity = k;
  dark.style.setProperty('--x', `${x}%`);
  dark.style.setProperty('--y', `${y}%`);
}
let rainOn = false;
// inside: one hears it on the glass, and nobody gets wet
export function rain(on, { wipers = false, engine = true, inside = false } = {}) {
  rainy.style.opacity = on && !inside ? 1 : 0;
  tint.style.opacity = on && !inside ? 0.3 : 0;
  document.body.classList.toggle('wkrain', !!on && !inside);
  el.classList.toggle('wet', !!wipers);
  sound.rain(on ? (inside ? 0.45 : 1) : 0);
  sound.engine(on && engine ? 0.55 : 0);
  if (on && !inside && !rainOn) {
    rainOn = true;
    const g = rainy.getContext('2d'),
      drops = Array.from({ length: 90 }, () => [Math.random(), Math.random(), 0.5 + Math.random()]);
    let last = performance.now();
    const draw = now => {
      if (!rainOn) return;
      requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000),
        W = (rainy.width = innerWidth),
        H = (rainy.height = innerHeight);
      last = now;
      g.strokeStyle = 'rgba(200,218,240,.34)';
      g.lineWidth = 1.2;
      g.beginPath();
      for (const d of drops) {
        d[1] += dt * d[2] * 1.7;
        if (d[1] > 1.05) ((d[1] = -0.05), (d[0] = Math.random()));
        g.moveTo(d[0] * W, d[1] * H);
        g.lineTo(d[0] * W - 3, d[1] * H + 26 * d[2]);
      }
      g.stroke();
    };
    requestAnimationFrame(draw);
  } else if (!on || inside) rainOn = false;
}
// a light seen through a wet windscreen
export function glow(colour, k = 0.5) {
  if (colour)
    glowing.style.background = `radial-gradient(circle at 74% 16%, ${colour} 0, transparent 7%), radial-gradient(circle at 74% 16%, ${colour}, transparent 50%)`;
  glowing.style.opacity = colour ? k : 0;
}
el.querySelector('.wipe').addEventListener('animationiteration', () => el.classList.contains('wet') && sound.wiper());
// names: of the days, when it is not simply a week at school. head: what stands in front
export function week(i, n = 1, names, head = `Week ${n}`) {
  if (names && i >= 0) {
    const short = names.map(d => (/day$/.test(d) && !/ /.test(d) ? d.slice(0, 3) : d)),
      long = short.join('').length > 34;
    days.innerHTML =
      `<span class="ch">${head}</span>` +
      short
        .map((d, k) => (long && k !== i ? '' : `<b class="${k === i ? 'on' : k < i ? 'done' : ''}">${d}</b>`))
        .join('');
    return;
  }
  days.innerHTML =
    i < 0
      ? ''
      : `<span>Week ${n}</span>` +
        ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
          .map((d, n) => `<b class="${n === i ? 'on' : n < i ? 'done' : ''}">${d}</b>`)
          .join('');
}
// where this is, for a few seconds
const placeName = add('place');
let placeOff = 0;
export const place = name => {
  clearTimeout(placeOff);
  placeName.textContent = name ?? '';
  placeName.style.opacity = name ? 1 : 0;
  if (name) placeOff = setTimeout(() => (placeName.style.opacity = 0), 4200);
};
export const showWeek = on => (days.style.display = on ? '' : 'none');

const tap = () =>
  new Promise(r => {
    if (auto.on) return void (auto.hold ? auto.hold(box).then(r) : setTimeout(r, auto.pace ?? 140));
    const v = add('veil'),
      from = performance.now();
    const go = e => {
      if (held.on || (e.type === 'keydown' && !/^(Space|Enter|ArrowRight)$/.test(e.code))) return;
      if (performance.now() - from < 180) return;
      e.preventDefault();
      e.stopPropagation();
      v.remove();
      removeEventListener('keydown', go, true);
      r();
    };
    v.addEventListener('pointerup', go);
    addEventListener('keydown', go, true);
  });
let box = null;
function words(who, text) {
  // a line that ends in ~ is a dry one: two knocks on wood after it
  if (text.endsWith('~')) (setTimeout(sound.dry, 420 + text.length * 12), (text = text.slice(0, -1)));
  box?.remove();
  box = add(`talk${who ? '' : ' told'}`);
  box.innerHTML = `${who ? `<div class="who">${NAMES[who] ?? who}</div>` : ''}<p></p><span class="next"></span>`;
  box.querySelector('p').textContent = text;
}
export const hush = () => (box?.remove(), (box = null));
export async function speak(who, text) {
  words(who, text);
  await tap();
}
// options: words, or [words, small print]. Resolves to the number of the one that was chosen.
export function choose(options, { until } = {}) {
  return new Promise(r => {
    box?.querySelector('.next')?.remove();
    const a = add('ask'),
      close = () => ticking && ((ticking.asked = false), (ticking.out = null));
    if (until && ticking) ((ticking.asked = true), (ticking.out = () => (close(), a.remove(), hush(), r(null))));
    options.forEach((o, i) => {
      const b = document.createElement('button'),
        [big, small] = [].concat(o);
      b.textContent = big;
      if (small) b.append(Object.assign(document.createElement('small'), { textContent: small }));
      b.onclick = () => (sound.sting('pick', 1.8), a.remove(), close(), r(i));
      a.append(b);
    });
    if (auto.on) setTimeout(() => (close(), a.remove(), r(auto.pick?.(options) ?? 0)), 200);
  });
}
// Something to read. rows: [{ text, hand }]
export async function paper(rows, { kind = 'note', torn = false } = {}) {
  box?.querySelector('.next')?.remove();
  sound.paper();
  const s = add('sheet'),
    p = document.createElement('div');
  p.className = `${kind === 'card' ? 'card_' : kind}${torn ? ' torn' : ''}`;
  for (const r of [].concat(rows)) {
    const { text, hand = 'print' } = typeof r === 'string' ? { text: r } : r,
      l = document.createElement('p'),
      said = kind === 'phone' && text.match(/^([^:]{1,18}): (.+)$/s);
    l.className = hand;
    if (said) {
      if (/^(you|sen)$/i.test(said[1])) l.className += ' me';
      else if (p.dataset.who !== said[1])
        l.append(Object.assign(document.createElement('b'), { textContent: said[1] }));
      p.dataset.who = said[1];
      l.append(said[2]);
    } else l.textContent = text;
    p.append(l);
  }
  s.append(p);
  hush();
  if (!auto.on) await wait(500); // nobody reads that fast
  await tap();
  s.remove();
}
// A clock that runs while they talk. One of its minutes is short; the last one waits for whoever still has something to say.
const MINUTE = 14;
let ticking = null;
export const clock = {
  start(minutes) {
    clock.stop();
    const face = add('clock'),
      all = minutes * 60;
    let left = all,
      last = performance.now(),
      told = 99;
    ticking = {
      face,
      get left() {
        return left;
      },
      set left(v) {
        left = v;
      },
      asked: false,
    };
    ticking.n = setInterval(() => {
      const now = performance.now(),
        dt = document.hidden || held.on ? 0 : Math.min(0.5, (now - last) / 1000);
      last = now;
      left = Math.max(ticking.asked ? 0 : 60, left - (dt * 60) / MINUTE);
      const m = Math.floor(left / 60),
        s = Math.floor(left % 60);
      face.innerHTML = `${m}:${String(s).padStart(2, '0')}<small style="transform:scaleX(${left / all})"></small>`;
      face.classList.toggle('late', left < 121);
      clock.wall?.(left);
      if (left < 121 && Math.ceil(left / 8) < told) ((told = Math.ceil(left / 8)), sound.tick());
      if (left <= 0) ticking.out?.();
    }, 100);
  },
  skip: m => ticking && (ticking.left = Math.max(60, ticking.left - m * 60)),
  left: () => ticking?.left ?? 0,
  stop() {
    if (!ticking) return;
    (clearInterval(ticking.n), ticking.face.remove());
    ticking = null;
  },
  hide: on => ticking && (ticking.face.hidden = on),
};
// a page of its own. buttons: [words...]; without any, a tap goes on
export async function card(html, buttons) {
  const c = add('card');
  c.style.background = '#05080f';
  c.innerHTML =
    html +
    (buttons
      ? `<div class="row">${buttons.map((b, i) => `<button data-i="${i}" class="${i ? '' : 'main'}">${b}</button>`).join('')}</div>`
      : '');
  const n =
    buttons && !(auto.on && buttons.quick !== false)
      ? await new Promise(
          r =>
            (c.onclick = e => {
              const x = e.target.closest('button')?.dataset ?? {};
              if (x.set)
                (auto.set(x.set),
                  [...e.target.closest('button').parentNode.children].forEach(o =>
                    o.classList.toggle('on', o === e.target.closest('button')),
                  ));
              else if (x.i) r(+x.i);
            }),
        )
      : (await tap(), 0);
  black.style.transition = 'none';
  black.style.opacity = 1;
  c.remove();
  void black.offsetWidth;
  black.style.transition = '';
  return n;
}
let quiet, coming;
export const SHORT = who => NAMES[who].split(' ')[0];
// later: after so many ms, when the big words of a point have gone. under: or below them, when there is no later
export function bark(who, text, { later = 0, under = false } = {}) {
  clearTimeout(coming);
  if (later && !auto.on) return void (coming = setTimeout(bark, later, who, text));
  barkEl.className = `bark${who ? '' : ' told'}${under ? ' under' : ''}`;
  barkEl.innerHTML = who ? `<i>${SHORT(who)}</i>` : '';
  barkEl.append(text);
  barkEl.style.opacity = 1;
  clearTimeout(quiet);
  quiet = setTimeout(() => (barkEl.style.opacity = 0), Math.max(2700, 1100 + text.length * 48));
}
export const unbark = () => (clearTimeout(coming), (barkEl.style.opacity = 0));
export const trying = { on: false }; // matches can be skipped, while developing
export function skipper(go, two) {
  if (!trying.on && two) return () => {};
  const all = (
    two
      ? [
          ['Skip: won', 'won'],
          ['Skip: lost', 'lost'],
        ]
      : [['Enough for today', 'won']]
  ).map(([text, how], i) => {
    const b = add(`skip s${i}`, 'button');
    b.textContent = text;
    b.onclick = () => go(how);
    return b;
  });
  return () => all.forEach(b => b.remove());
}
// ---- the way out of a scene
const out = add('out', 'button');
out.setAttribute('aria-label', 'Pause');
export const held = { on: false };
let leave = () => {};
export const leaves = f => (leave = f);
out.onclick = () => {
  if (held.on) return;
  held.on = true;
  const p = add('stop');
  p.innerHTML =
    '<div><h2>Paused</h2><p>Saved. You come back to this line.</p><div class="row"><button class="main">Carry on</button><button data-out>Save and leave</button></div></div>';
  p.onclick = e => {
    if (e.target !== p && !e.target.closest('button')) return;
    p.remove();
    held.on = false;
    if (e.target.closest('[data-out]')) leave();
  };
};
export const gone = () => {
  place(null);
  held.on = false;
  hush();
  clock.stop();
  el.querySelectorAll('.sheet, .ask, .veil, .card, .stop, .skip').forEach(n => n.remove());
  week(-1);
  lights(0);
  rain(false);
  glow();
  sound.quiet();
  black.style.opacity = 0;
  unbark();
};
