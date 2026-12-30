import '@fontsource/shippori-mincho-b1/latin-500.css';
import '@fontsource/shippori-mincho-b1/latin-700.css';
import * as THREE from 'three';
import { Game, PACE, HOLD } from './game.js';
import { LEVELS } from './ai.js';
import { makePose, shown } from './character.js';
import { sizeOf } from './heights.js';
import { PLAYS } from './strokes.js';
import { nudge } from './between.js';
import { unlock } from './audio.js';
import { Touch } from './touch.js';
import { S, $, save, keep, touchy } from './state.js';
import {
  renderer,
  scene,
  camera,
  picture,
  hall,
  shuttle,
  dust,
  under,
  chars,
  spot,
  pulse,
  feet,
  view,
  pace,
  quality,
  watchPace,
  due,
  dress,
  wearing,
} from './stage.js';
import './front.css';
import { moveCamera } from './camera.js';
import { handle, card } from './effects.js';
import * as juice from './juice.js';
import { openSettings, closeSettings, onLearn } from './settings.js';
import { FX } from './surface.js';
import { stroke, follow } from './stroke.js';
import { cover, ready } from './loading.js';
import { KEEP } from './rallies.js';
import { rallies, offered, tick as clipTick, drop as dropClip, able as filming } from './clip.js';
import { openMaker, me, setMe } from './maker.js';
import { randomLook, dressed } from './looks.js';
import { beforeCareer } from './safe.js';
import { initTutorial } from './tutorial/ui.js';

const opts = save.settings;
if (!LEVELS[opts.level]) opts.level = 'Club';
$('level').innerHTML = Object.keys(LEVELS)
  .map(l => `<button data-v="${l}">${l}</button>`)
  .join('');
function paint() {
  for (const k of ['level', 'points'])
    for (const b of $(k).children) {
      b.classList.toggle('on', b.dataset.v === opts[k]);
      b.setAttribute('aria-pressed', b.dataset.v === opts[k]);
    }
  keep();
}
for (const k of ['level', 'points'])
  $(k).onclick = e => {
    if (e.target.dataset.v) {
      opts[k] = e.target.dataset.v;
      paint();
    }
  };
paint();

let frames = [],
  memo = [{}, {}],
  acc = 0;
// how tall the two on court are
const heights = () => chars.map(c => c.k.height);
const demo = () => new Game({ level: LEVELS.County, cpu: [true, true], target: 21, heights: heights() });
S.game = demo();
let foe = opts.level, // the other side's name
  names = ['You', foe];
const evening = () => hall.venue({ kind: 'club', night: true });
evening();
// The front page: the two of them play on behind it. Exhibition has a page of its own.
function front(page) {
  for (const id of ['home', 'versus']) $(id).hidden = id !== page;
  if (page === 'home') stroke($(page).querySelector('nav'));
}
follow($('home').querySelector('nav'), unlock);
// somebody new across the net each time
const rival = () => dress(1, dressed(randomLook(), { play: PLAYS[(Math.random() * PLAYS.length) | 0] }));
rival();
$('versusBtn').onclick = () => front('versus');
$('versusBack').onclick = () => front('home');
$('meBtn').onclick = () => {
  $('menu').hidden = true;
  hall.venue(); // colours are chosen by daylight
  const back = () => {
    dress(0);
    evening();
    $('menu').hidden = false;
  };
  openMaker(me() ?? { name: '' }, { done: m => (setMe(m), back()), cancel: back });
};
// The career, loaded the first time it is asked for. Its matches end by themselves, and leaving one keeps the score.
let story = null,
  told = null; // done when it is back at the menu
const career = {
  get active() {
    return S.story;
  },
  again() {},
  event() {},
  quit() {
    story.leave();
    return told;
  },
};
const saved = () => {
  const s = save.story;
  $('careerBtn').lastChild.textContent = s?.where
    ? `${s.where}${s.part ? `. ${s.part}` : ''}`
    : 'A whole life in badminton';
};
saved();
function tell() {
  cover({}, async () => {
    try {
      story ??= await import('./story/week.js');
    } catch {
      $('careerBtn').lastChild.textContent = 'It could not be loaded';
      return void setTimeout(saved, 2500);
    }
    $('menu').hidden = true;
    told = story
      .start({ $, enter, toMenu })
      .catch(e => console.error(e.stack ?? e)) // up to here everything is saved
      .then(() => {
        dress(0);
        toMenu();
      });
  });
}
$('careerBtn').onclick = () => {
  unlock();
  beforeCareer(tell);
};
const tutorial = initTutorial({
  enter,
  menu: () => toMenu(),
  quick: () => start(),
  career: () => $('careerBtn').click(),
  restore: () => openSettings('save'),
});
onLearn(() => tutorial.welcome());
// Playing a friend, loaded the first time it is asked for. `outer` is whoever the match on screen belongs to.
let online = null;
const outer = () => (tutorial.active ? tutorial : online?.active ? online : career);
const friend = code =>
  cover({}, async () => {
    try {
      online ??= (await import('./online/ui.js')).initOnline({ enter, menu: () => toMenu() });
    } catch {
      $('friendBtn').lastChild.textContent = 'No connection';
      return void setTimeout(() => ($('friendBtn').lastChild.textContent = 'One on one, with a code'), 2500);
    }
    online.open(code);
  });
$('friendBtn').onclick = () => friend();
// Try-outs that are not in the repository: ?try on this computer's own server only. Nothing of this is in a build.
const trying = import.meta.env.DEV && new URLSearchParams(location.search).has('try');
{
  const code = new URLSearchParams(location.search).get('join');
  if (code) {
    history.replaceState(null, '', location.pathname);
    friend(code); // a friend is waiting: the welcome can come another time
  } else if (!save.tutor && !trying) tutorial.welcome();
}
// The sound has to be woken by the tap itself, before anything is waited for.
function start() {
  unlock();
  cover({ names: [me()?.name || 'You', opts.level], line: `Exhibition to ${opts.points}` }, begin);
}
function begin() {
  // a new face, and a different way of playing, each time
  dress(0);
  dress(1, dressed(randomLook(), { name: opts.level, play: PLAYS[(Math.random() * PLAYS.length) | 0] }));
  const game = new Game({
    level: LEVELS[opts.level],
    target: +opts.points,
    assist: opts.assist === '1',
    names: ['You', opts.level],
    heights: heights(),
  });
  enter(game, me()?.name || 'You', opts.level);
}
// Put a match on screen.
function enter(game, me, them) {
  dropClip(); // a friend's rematch does not wait for a film
  if (hall.now()?.night) hall.venue();
  S.game = game;
  foe = them;
  names = [me, them];
  rallies.reset();
  S.mode = 'play';
  first = true;
  S.paused = S.menu = false;
  frames = [];
  S.replay = null;
  S.replayDue = 0;
  S.callUntil = 0;
  held.clear();
  fresh.clear();
  $('menu').hidden = true;
  $('hud').hidden = false;
  $('name0').textContent = me;
  $('name1').textContent = them;
  $('call').textContent = '';
  $('shot').textContent = '';
  $('card').className = '';
  $('play').blur();
}
function toMenu() {
  S.mode = 'menu';
  S.paused = S.menu = false;
  S.game = demo();
  S.replay = null;
  S.replayDue = 0;
  frames = [];
  front('home');
  $('menu').hidden = false;
  $('hud').hidden = true;
  saved();
  online?.leave();
  tutorial.leave();
  evening();
  rival();
}
if (trying) {
  $('menu').hidden = true; // no way into the usual menus while it loads
  document.querySelector('link[rel=manifest]')?.remove(); // an icon on the home screen keeps this address
  import(/* @vite-ignore */ '/private/' + 'try.js')
    .then(m => m.default({ $, S, Game, LEVELS, dress, dressed, hall, enter, cover, unlock, toMenu }))
    .catch(e => {
      console.error(e.stack ?? e);
      const p = document.createElement('p');
      p.style.cssText = 'position:fixed;inset:0;z-index:99;margin:0;padding:15vh 12vw;background:#0a0f1b;color:#f3f7fa';
      p.textContent = `The try-out could not start: ${e.message}`;
      document.body.append(p);
    });
}
// A finished career match moves on; "Menu" in the middle of one goes back to the career, with no result.
const again = () => (outer().active ? outer().again() : start()),
  leave = () => (outer().active ? outer().quit() : toMenu()),
  quit = () => (S.game.live ? leave() : cover({}, leave));
$('play').onclick = start;
document.body.classList.toggle('touch', touchy);
const touch = new Touch($('pads'), {
  active: () => S.mode === 'play' && !S.paused && !S.replay && S.game.phase !== 'over',
  game: () => S.game,
  player: () => S.game.players[0],
});
$('pads').addEventListener('pointerdown', () => {
  unlock();
  if (S.replay && !S.paused) S.replay = null;
});
const SKIP = touchy ? 'Tap to skip' : 'Space to skip',
  PAUSED = `Paused${touchy ? '' : '<small>P to carry on, Esc for the menu</small>'}`;
function pause(on) {
  closeSettings();
  touch.clear();
  held.clear();
  fresh.clear();
  S.game.players[0].key = null;
  if (S.game.live) return void (S.menu = on); // an online match does not stop
  S.paused = on;
  $('call').innerHTML = on ? PAUSED : '';
  S.callUntil = 0;
}
$('pause').onclick = () => {
  if (S.game.phase !== 'over') pause(!(S.paused || S.menu));
};
$('again').onclick = () => {
  if (S.game.phase === 'over') again();
  else pause(false);
};
$('quit').onclick = quit;
document.addEventListener('visibilitychange', () => {
  if (document.hidden && S.mode === 'play' && !S.paused && S.game.phase !== 'over') pause(!S.game.live);
});
for (const t of ['touchmove', 'gesturestart', 'dblclick'])
  document.addEventListener(
    t,
    e => {
      if (S.mode === 'play') e.preventDefault();
    },
    { passive: false },
  );

// Left hand moves (WASD), right hand hits (arrows or IJKL). A direction pressed while a shot key is down aims.
const held = new Set(),
  fresh = new Set(),
  SHOTS = {
    ArrowRight: 'smash',
    KeyL: 'smash',
    ArrowUp: 'clear',
    KeyI: 'clear',
    ArrowDown: 'drop',
    KeyK: 'drop',
    ArrowLeft: 'drive',
    KeyJ: 'drive',
  };
let shotCode = null,
  spaceAt = 0;
addEventListener('keydown', e => {
  if (S.mode !== 'play' || S.hold) return;
  if (/^Arrow|^Space$/.test(e.code)) e.preventDefault();
  if (e.repeat || e.metaKey || e.ctrlKey) return;
  if (S.game.phase === 'over') {
    if (S.story) return;
    if (e.code === 'Enter') again();
    if (e.code === 'Escape') quit();
    return;
  }
  if (e.code === 'KeyP' || e.code === 'Escape') {
    const up = S.paused || S.menu;
    if (up && e.code === 'Escape') return quit();
    pause(!up);
    return;
  }
  if (S.replay) {
    if (e.code === 'Space' || e.code === 'Enter') S.replay = null;
  }
  const me = S.game.players[0];
  if (/^Key[WASD]$/.test(e.code)) {
    held.add(e.code);
    if (S.paused || S.replay) return;
    if (me.key) fresh.add(e.code);
    else {
      const d = axes(held);
      if (d.x || d.y) S.game.tap(me, e.code, d.x, -d.y);
    }
  } else if (S.paused || S.replay) return;
  else if (S.game.phase === 'point') nudge(S.game, me);
  else if (e.code === 'Space') {
    // under a high shuttle, holding it loads the legs and letting go jumps; otherwise there is nothing to wait for
    if (S.game.under(me)) {
      held.add('Space');
      spaceAt = performance.now();
    } else S.game.hop(me);
  } else if (SHOTS[e.code]) {
    S.game.press(me, SHOTS[e.code]);
    if (me.key) {
      shotCode = e.code;
    }
  }
});
addEventListener('keyup', e => {
  if (e.code === 'Space' && held.has('Space') && S.mode === 'play' && !S.paused && !S.replay) {
    const me = S.game.players[0];
    if (me.load && performance.now() - spaceAt >= 240) S.game.spring(me);
    else if (performance.now() - spaceAt < 240) S.game.hop(me);
  }
  held.delete(e.code);
  fresh.delete(e.code);
  if (e.code === shotCode) {
    shotCode = null;
    if (S.mode === 'play' && !S.paused && !S.replay) S.game.release(S.game.players[0]);
    fresh.clear();
  }
});
addEventListener('blur', () => {
  shotCode = null;
  if (S.mode === 'play' && !S.paused && S.game.phase !== 'over') pause(!S.game.live);
});
const axes = s => ({ x: s.has('KeyD') - s.has('KeyA'), y: s.has('KeyW') - s.has('KeyS') });
function input() {
  const m = axes(new Set([...held].filter(k => !fresh.has(k)))),
    a = axes(fresh);
  return {
    x: m.x,
    y: m.y,
    aimX: a.x,
    aimY: a.y,
    crouch: held.has('Space'),
    stick: touchy && !held.size ? touch.axes() : null,
  };
}

function ring(sh) {
  const el = $('ring'),
    me = S.game.players[0],
    wait = S.game.holding(me),
    held = wait > 0 && wait < HOLD * me.can.linger + 0.04;
  let left = null;
  if (S.mode === 'play' && !S.replay && !S.paused) {
    if (S.game.phase === 'serve' && me.key) left = me.keyAt + 0.6 - S.game.now;
    else if (S.game.phase === 'rally' && !me.pending) {
      const c = S.game.contact(me);
      if (c && c.t - S.game.now < 0.75) left = c.t - S.game.now;
    }
  }
  if (held && S.mode === 'play' && !S.replay && !S.paused) left = 0;
  if (left === null) {
    el.style.display = 'none';
    return;
  }
  const v = new THREE.Vector3(sh.x, sh.y, sh.z).project(camera);
  el.style.display = 'block';
  el.style.transform = `translate(${((v.x + 1) / 2) * view.W}px, ${((1 - v.y) / 2) * view.H}px)`;
  el.firstElementChild.style.inset = `${-4 - Math.max(0, left) * 75}px`; // grow the ring, not its line
  el.classList.toggle('hold', held);
  el.style.setProperty('--held', `${Math.min(1, wait / (HOLD * me.can.linger)) * 360}deg`);
  el.classList.toggle('go', !held && Math.abs(left) <= me.perfect + 0.015);
  el.classList.toggle('late', left < -me.perfect - 0.015);
}

// Words on the screen are only touched when they change: every touch is work for the browser.
const text = (el, v) => el.textContent !== v && (el.textContent = v);
let hinted = '';
function hint(html) {
  if (hinted === html && $('call').firstElementChild) return;
  $('call').innerHTML = hinted = html;
}
let lastRaw = performance.now(),
  last = performance.now(),
  first = true;
function frame(ms) {
  requestAnimationFrame(frame);
  if (!due(ms)) return;
  const real = Math.max(0, Math.min(0.05, (ms - last) / 1000)); // the first frame can be stamped before the page finished loading
  last = ms;
  touch.tick();
  if (S.mode === 'play' && !S.paused && !S.hold && !document.hidden) watchPace((ms - lastRaw) / 1000);
  lastRaw = ms;
  if (S.scene) {
    S.scene.frame(ms, S.hold && !S.scene.fps ? 0 : real); // a film keeps its own time
    first = true;
    const film = S.scene;
    if (S.game.live) online?.frame(); // the friend is still there
    draw(ms);
    return film?.drawn?.();
  }
  const dt = S.paused || S.hold ? 0 : real * PACE;
  let sh,
    cut = first;
  first = false;
  if (!S.replay && !S.paused) {
    acc = S.game.live ? S.game.due((performance.now() - ms) / 1000) : acc + dt; // online, the clock is shared
    const inp = S.mode === 'play' ? input() : {};
    while (acc >= 1 / 120) {
      acc -= 1 / 120;
      S.game.players.forEach((p, i) => (p.hand = chars[i].k.hand === 'left' ? -1 : 1)); // whoever is on screen
      S.game.step(1 / 120, inp);
      for (const e of S.game.events.splice(0)) {
        handle(e, { rival: foe, demo });
        if (S.mode === 'play') rallies.note(e, S.game);
        outer().event(e);
      }
    }
    if (S.mode === 'play') offered(rallies.ripe(S.game, frames, () => ({ names, kits: wearing(), venue: hall.now() })));
    if (S.replayDue && S.game.now >= S.replayDue) {
      S.replayDue = 0;
      const f = frames.filter(q => q.t > S.game.now - 2.9);
      if (f.length > 20) {
        S.replay = { f, t: f[0].t, side: 1, z: Math.sign(f.at(-1).sh.z) * -3.2 };
        shuttle.past = [];
      }
    }
  }
  if (S.replay) {
    if (!S.paused) S.replay.t += real * 0.5;
    const i = S.replay.f.findIndex(q => q.t >= S.replay.t);
    if (i < 0) {
      S.replay = null;
      cut = true;
      shuttle.past = [];
    } else {
      const q = S.replay.f[i];
      q.poses.forEach((p, k) => {
        chars[k].update(p);
        under[k].update(p);
      });
      sh = q.sh;
      $('rally').textContent = 'Replay';
      card(SKIP, 0, false);
    }
  }
  if (!S.replay) {
    // Draw the exact moment between two simulation steps, so motion is even at any refresh rate.
    const now = Object.create(S.game);
    now.now = S.game.now + (S.paused ? 0 : acc);
    sh = shown(now);
    const poses = S.game.players.map((p, i) => {
      const q = Object.create(p);
      q.x = p.x + p.vx * acc;
      q.z = p.z + p.vz * acc;
      if (p.y > 0) q.y = Math.max(0.001, p.y + p.vy * acc);
      q.hand = chars[i].k.hand === 'left' ? -1 : 1;
      q.size = sizeOf(chars[i].k.height);
      q.play = chars[i].k.play; // the way they move, from the stroke bank
      const m = memo[i],
        was = m.pivotAt,
        pose = makePose(q, now, m, dt);
      if (m.pivotAt !== was && m.pivotBig === 1) handle({ type: 'pivot', player: i }, {}); // the turning hop belongs to the picture, not the rules
      return pose;
    });
    if (!S.paused) {
      frames.push({ t: S.game.now, poses, sh: { x: sh.x, y: sh.y, z: sh.z }, at: S.game.players.map(p => [p.x, p.z]) });
      while (frames[0].t < S.game.now - KEEP) frames.shift();
    }
    juice.drawn(frames, poses).forEach((p, i) => {
      chars[i].update(p);
      under[i].update(p);
    });
    if ($('shot').textContent === SKIP) {
      $('shot').textContent = $('rally').textContent = '';
      $('card').className = '';
    }
  }
  moveCamera(sh, real, cut);
  if (S.shake > 0.01) {
    camera.position.x += Math.sin(ms * 0.09) * S.shake * 0.032;
    camera.position.y += Math.cos(ms * 0.11) * S.shake * 0.032;
    S.shake *= Math.exp(-real * 15);
  }
  shuttle.update(
    sh,
    real,
    camera,
    S.game.traj && S.game.phase === 'rally' && S.game.now - S.game.traj.pts[0].t < 0.35 ? S.game.last?.kmh : 0,
  );
  juice.update(real, dt, ms);
  dust.update(dt);
  hall.update(ms / 1000, real);
  const me = S.game.players[0],
    go =
      S.mode === 'play' && !S.replay && S.game.phase === 'rally' && S.game.traj.net !== 'net'
        ? S.game.intercept(me)
        : null;
  const lost =
    S.mode === 'play' &&
    !S.replay &&
    S.game.rest?.stage === 'down' &&
    S.game.rest.owner === 0 &&
    S.game.phase === 'point';
  spot.visible = !!go || lost;
  if (lost) {
    spot.position.x = S.game.rest.spot.x;
    spot.position.z = S.game.rest.spot.z;
    spot.material.color.set(0xffc15e);
  }
  if (go) {
    spot.position.x = go.x;
    spot.position.z = go.z;
    const d = Math.hypot(go.x - me.x, go.z - me.z);
    spot.material.color.set(go.pt.y < 1.75 && d < 2.4 ? 0x6ff0bd : go.late > 0 ? 0xffc15e : 0xe4ecff);
  }
  const q = (S.game.now - S.quickAt) / 0.35;
  pulse.visible = S.mode === 'play' && !S.replay && q >= 0 && q < 1; // a well-timed first step
  if (pulse.visible) {
    pulse.position.set(me.x, 0.026, me.z);
    pulse.scale.setScalar(0.6 + q * 2.2);
    pulse.material.opacity = 0.8 * (1 - q);
  }
  const wait =
      S.mode === 'play' &&
      !S.replay &&
      S.game.phase === 'rally' &&
      me.y <= 0 &&
      !me.key &&
      (S.game.hitter === 0 || S.game.now - me.splitAt < 0.3),
    glide = 1 - Math.exp(-real * 18);
  feet.material.opacity += ((wait ? 0.6 : 0) - feet.material.opacity) * glide;
  feet.visible = feet.material.opacity > 0.02;
  feet.position.set(me.x, 0.023, me.z);
  feet.rotation.y += ((me.stance === 'long' ? 0 : Math.PI / 2) - feet.rotation.y) * glide;
  camera.updateMatrixWorld();
  ring(sh);
  $('choices').hidden = !(S.mode === 'play' && (S.paused || S.menu || (S.game.phase === 'over' && !S.story)));
  text($('again'), S.game.phase === 'over' ? 'Play again' : 'Carry on');
  text($('quit'), S.story ? 'Save and leave' : 'Menu');
  $('clipBest').hidden = !(S.game.phase === 'over' && !S.story && rallies.best && filming());
  if (S.mode === 'play') {
    for (const i of [0, 1]) {
      const el = $('s' + i),
        v = String(S.game.score[i]);
      if (el.textContent !== v) {
        el.textContent = v;
        el.classList.remove('up');
        void el.offsetWidth;
        if (v !== '0') el.classList.add('up');
      }
      text($('g' + i), '●'.repeat(S.game.games[i]));
      $('serve' + i).className = S.game.server === i ? 'on' : '';
    }
    for (const [id, p] of [
      ['stamina', me],
      ['foeStamina', S.game.players[1]],
    ]) {
      const el = $(id);
      el.firstElementChild.style.transform = `scaleX(${p.stamina})`;
      el.className = p.stamina < 0.2 ? 'spent' : p.stamina < 0.45 ? 'low' : '';
    }
    if (!S.paused && ms > S.callUntil && S.callUntil) {
      S.callUntil = 0;
      $('call').textContent = '';
    }
    const rest = S.game.phase === 'point' && !S.replay ? S.game.rest : null,
      send = rest?.stage === 'held' && rest.owner === 0 && S.game.server !== 0;
    if (!S.callUntil && !S.paused && (send || (rest?.stage === 'down' && rest.owner === 0)))
      hint(
        `<small class="tip">${send ? (touchy ? 'Tap the right side to send it over' : 'Press a shot to send it over') : 'Pick up the shuttle'}</small>`,
      );
    else if (!S.callUntil && !S.paused) text($('call'), '');
    if (ms > S.meterUntil) $('card').className = '';
  }
  online?.frame();
  tutorial.frame();
  clipTick();
  draw(ms);
}
function draw(ms) {
  FX.time.value = (ms / 1000) % 3600;
  camera.updateMatrixWorld();
  FX.key.value.set(4, 13, 5.5).normalize().transformDirection(camera.matrixWorldInverse);
  picture.render(camera);
}
requestAnimationFrame(frame);
ready();
if (import.meta.env.DEV)
  window.feather = {
    chars,
    hall,
    picture,
    camera,
    pace,
    quality,
    renderer,
    scene,
    THREE,
    get game() {
      return S.game;
    },
    screen: () => {
      const q = S.game.shuttle();
      return new THREE.Vector3(q.x, q.y, q.z).project(camera);
    },
  };
