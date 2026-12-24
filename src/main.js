import '@fontsource/jersey-10/latin-400.css';
import * as THREE from 'three';
import { Game, PACE, PERFECT, WINDOW, HOLD } from './game.js';
import { LEVELS } from './ai.js';
import { buildHall, ShuttleView, Dust, Contact } from './scene.js';
import { Character, makePose } from './character.js';
import { nudge } from './between.js';
import { sfx, unlock } from './audio.js';
import { Touch } from './touch.js';
import { Picture } from './picture.js';
import { FX } from './surface.js';

const $ = id => document.getElementById(id);
const renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: false, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.info.autoReset = true;
const scene = new THREE.Scene(),
  camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
{
  // what glossy things reflect: a dim hall with bright strips overhead
  const env = new THREE.Scene(),
    put = (w, h, d, x, y, z, c, k = 1) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }),
      );
      m.position.set(x, y, z);
      env.add(m);
    };
  put(30, 12, 30, 0, 5, 0, 0x5d7476, 0.6);
  put(30, 0.1, 30, 0, -0.9, 0, 0x6f8a82, 0.6);
  for (const x of [-5, 5]) put(0.7, 0.1, 24, x, 9, 0, 0xffffff, 14);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(env, 0.02).texture;
  scene.environmentIntensity = 0.55;
  pm.dispose();
}
const picture = new Picture(renderer, scene);
const hall = buildHall(scene),
  shuttle = new ShuttleView(scene),
  dust = new Dust(scene),
  under = [new Contact(scene), new Contact(scene)];
const looks = [
  {
    skin: 0xd6956a,
    shirt: 0x35609c,
    panel: 0xf3e6c8,
    shorts: 0xf1e7d2,
    sock: 0xf6eedd,
    stripe: 0x2f5fa8,
    shoe: 0xe9e2d2,
    sole: 0xc7553a,
    hair: 0x2b1a14,
    trim: 0xf3e6c8,
    dark: 0x1c3560,
    ink: '#f7edd6',
    name: 'FEATHER',
    number: '8',
  },
  {
    skin: 0xdda277,
    shirt: 0xc24a44,
    panel: 0xf5e6c6,
    shorts: 0x2a2f49,
    skirt: 0x2f3654,
    sock: 0xf5eee0,
    shoe: 0xf2c14d,
    sole: 0xf5eee0,
    hair: 0x3f2117,
    trim: 0xf5e6c6,
    dark: 0x7a2024,
    ink: '#f9ecd0',
    name: 'RIVAL',
    number: '21',
    long: true,
    slim: true,
  },
];
const chars = looks.map(l => new Character(scene, l));
const spot = new THREE.Mesh(
  new THREE.RingGeometry(0.26, 0.33, 24),
  new THREE.MeshBasicMaterial({ color: 0xcdf5ff, transparent: true, opacity: 0.85 }),
);
spot.rotation.x = -Math.PI / 2;
spot.position.y = 0.025;
scene.add(spot);
const pulse = new THREE.Mesh(spot.geometry, new THREE.MeshBasicMaterial({ color: 0x6ff0bd, transparent: true }));
pulse.rotation.x = -Math.PI / 2;
scene.add(pulse);

// Which way the feet are set, drawn on the floor under the player while waiting.
const feet = new THREE.Mesh(
  new THREE.PlaneGeometry(0.075, 1.5),
  new THREE.MeshBasicMaterial({ color: 0x6ff0bd, transparent: true, opacity: 0 }),
);
feet.rotation.order = 'YXZ';
feet.rotation.x = -Math.PI / 2;
scene.add(feet);
let baseFov = 46,
  crisp = 1;
// Measured from the page itself: right after a phone is turned, the window can still report its old size.
let W = 1,
  H = 1;
function resize() {
  const v = $('view');
  W = v.clientWidth || innerWidth;
  H = v.clientHeight || innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio, Math.max(1.5, 1080 / H)) * crisp);
  renderer.setSize(W, H, false);
  picture.resize();
  camera.aspect = W / H;
  camera.fov = baseFov = W / H < 1.3 ? 58 : 46;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe($('view'));
addEventListener('orientationchange', () => setTimeout(resize, 350));
resize();
// If a device cannot keep up, give things up one at a time: the floor's mirror, the glow, then some sharpness. If that does not help (a phone saving
// its battery runs at half rate whatever we do), the drawing was not the problem, so put it all back. What worked is remembered for next time.
const STEPS = [
    [0, 0.68],
    [1, 0.84],
    [2, 1],
    [3, 1],
  ],
  pace = { n: 0, sum: 0, start: 0, tries: 0, next: null, done: false },
  DAY = 864e5;
let step = 3;
function quality(n) {
  step = n;
  [picture.level, crisp] = STEPS[n];
  resize();
}
const keep = () => localStorage.setItem('feather-quality', JSON.stringify([step, Date.now()]));
try {
  const [n, when] = JSON.parse(localStorage.getItem('feather-quality'));
  if (STEPS[n] && Date.now() - when < DAY) quality(n);
} catch {
  /* nothing kept yet */
} // after a day, start from the best again
function watchPace(dt) {
  if (pace.next !== null) {
    if (game.phase === 'rally') return;
    quality(pace.next);
    pace.next = null;
    pace.n = pace.sum = 0;
    return;
  } // never change anything in the middle of a rally
  if (pace.done || dt > 0.06) return;
  if (++pace.n <= 20) return;
  pace.sum += dt;
  if (pace.n < 110) return; // the first moments after a change do not count
  const avg = pace.sum / (pace.n - 20);
  pace.n = pace.sum = 0;
  if (avg < 0.0192) {
    if (pace.tries) {
      keep();
      pace.tries = 0;
    }
    return;
  } // fine now, but keep watching: phones slow down as they warm up
  if (!pace.tries) pace.start = avg;
  if (step > 0) {
    pace.tries++;
    pace.next = step - 1;
    return;
  }
  pace.done = true;
  if (avg > pace.start * 0.88) pace.next = Math.min(3, step + pace.tries);
  else keep();
}

const opts = { level: 'Club', points: '11', assist: '0', ...JSON.parse(localStorage.getItem('feather') || '{}') };
if (!LEVELS[opts.level]) opts.level = 'Club';
$('level').innerHTML = Object.keys(LEVELS)
  .map(l => `<button data-v="${l}">${l}</button>`)
  .join('');
function paint() {
  for (const k of ['level', 'points', 'assist'])
    for (const b of $(k).children) {
      b.classList.toggle('on', b.dataset.v === opts[k]);
      b.setAttribute('aria-pressed', b.dataset.v === opts[k]);
    }
  localStorage.setItem('feather', JSON.stringify(opts));
}
for (const k of ['level', 'points', 'assist'])
  $(k).onclick = e => {
    if (e.target.dataset.v) {
      opts[k] = e.target.dataset.v;
      paint();
    }
  };
paint();

let game,
  mode = 'menu',
  paused = false,
  memo = [{}, {}],
  frames = [],
  replay = null,
  replayDue = 0,
  callUntil = 0,
  meterUntil = 0,
  acc = 0;
const demo = () => new Game({ level: LEVELS.County, cpu: [true, true], target: 21 });
game = demo();
function begin() {
  unlock();
  game = new Game({
    level: LEVELS[opts.level],
    target: +opts.points,
    assist: opts.assist === '1',
    names: ['You', opts.level],
  });
  mode = 'play';
  first = true;
  paused = false;
  frames = [];
  replay = null;
  replayDue = 0;
  callUntil = 0;
  held.clear();
  fresh.clear();
  $('menu').hidden = true;
  $('hud').hidden = false;
  $('name1').textContent = opts.level;
  $('call').textContent = '';
  $('shot').textContent = '';
  $('card').className = '';
  $('play').blur();
}
function toMenu() {
  mode = 'menu';
  game = demo();
  replay = null;
  replayDue = 0;
  frames = [];
  $('menu').hidden = false;
  $('hud').hidden = true;
}
$('play').onclick = begin;
const touchy = matchMedia('(pointer: coarse)').matches;
document.body.classList.toggle('touch', touchy);
const touch = new Touch($('pads'), {
  active: () => mode === 'play' && !paused && !replay && game.phase !== 'over',
  game: () => game,
  player: () => game.players[0],
});
$('pads').addEventListener('pointerdown', () => {
  unlock();
  if (replay && !paused) replay = null;
});
const SKIP = touchy ? 'Tap to skip' : 'Space to skip',
  PAUSED = `Paused<small>${touchy ? '' : 'P to carry on, Esc for the menu'}</small>`;
function pause(on) {
  paused = on;
  touch.clear();
  held.clear();
  fresh.clear();
  game.players[0].key = null;
  $('call').innerHTML = on ? PAUSED : '';
  callUntil = 0;
}
$('pause').onclick = () => {
  if (game.phase !== 'over') pause(!paused);
};
$('again').onclick = () => {
  if (game.phase === 'over') begin();
  else pause(false);
};
$('quit').onclick = toMenu;
document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode === 'play' && !paused && game.phase !== 'over') pause(true);
});
for (const t of ['touchmove', 'gesturestart', 'dblclick'])
  document.addEventListener(
    t,
    e => {
      if (mode === 'play') e.preventDefault();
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
let shotCode = null;
addEventListener('keydown', e => {
  if (mode !== 'play') return;
  if (/^Arrow|^Space$/.test(e.code)) e.preventDefault();
  if (e.repeat || e.metaKey || e.ctrlKey) return;
  if (game.phase === 'over') {
    if (e.code === 'Enter') begin();
    if (e.code === 'Escape') toMenu();
    return;
  }
  if (e.code === 'KeyP' || e.code === 'Escape') {
    if (paused && e.code === 'Escape') return toMenu();
    pause(!paused);
    return;
  }
  if (replay) {
    if (e.code === 'Space' || e.code === 'Enter') replay = null;
  }
  const me = game.players[0];
  if (/^Key[WASD]$/.test(e.code)) {
    held.add(e.code);
    if (paused || replay) return;
    if (me.key) fresh.add(e.code);
    else {
      const d = axes(held);
      if (d.x || d.y) game.tap(me, e.code, d.x, -d.y);
    }
  } else if (paused || replay) return;
  else if (game.phase === 'point') nudge(game, me);
  else if (e.code === 'Space') game.hop(me);
  else if (SHOTS[e.code]) {
    game.press(me, SHOTS[e.code]);
    if (me.key) {
      shotCode = e.code;
    }
  }
});
addEventListener('keyup', e => {
  held.delete(e.code);
  fresh.delete(e.code);
  if (e.code === shotCode) {
    shotCode = null;
    if (mode === 'play' && !paused && !replay) game.release(game.players[0]);
    fresh.clear();
  }
});
addEventListener('blur', () => {
  shotCode = null;
  if (mode === 'play' && !paused && game.phase !== 'over') pause(true);
});
const axes = s => ({ x: s.has('KeyD') - s.has('KeyA'), y: s.has('KeyW') - s.has('KeyS') });
function input() {
  const m = axes(new Set([...held].filter(k => !fresh.has(k)))),
    a = axes(fresh);
  return { x: m.x, y: m.y, aimX: a.x, aimY: a.y, stick: touchy && !held.size ? touch.axes() : null };
}

function say(big, small, secs) {
  const c = $('call');
  c.textContent = big;
  const s = document.createElement('small');
  s.textContent = small;
  c.append(s);
  callUntil = performance.now() + secs * 1000;
}
function handle(e) {
  const loud = mode === 'play',
    who = game.players[e.player],
    x = who?.x ?? 0,
    far = e.player === 1;
  if (e.type === 'landed') dust.puff(x, who.z, 5);
  else if (e.type === 'slide') dust.puff(x, who.z, 9, (who.lungeDir?.x ?? 0) * 0.8, (who.lungeDir?.z ?? 0) * 0.8);
  else if (e.type === 'plant' && e.hard) dust.puff(x, who.z, 3);
  if (e.type === 'hit') {
    if (!loud) return;
    sfx.hit(e.kmh, e.q, e.name, e.pt.x, far);
    card(e.name, e.kmh, e.player === 0);
    $('rally').textContent = `Shot ${game.shots}`;
    if (e.player === 0) meter(e.err, e.held);
    // Impact: a kick of the camera and a buzz. Never a freeze, which reads as a stutter.
    const heavy = /mash|kill/.test(e.name) ? Math.min(1, e.kmh / 320) : 0,
      clean = e.player === 0 && Math.abs(e.err) <= PERFECT && !e.held;
    if (e.player === 0) navigator.vibrate?.(heavy ? 25 : 10);
    shake = Math.max(shake, heavy * (e.player === 0 ? 1 : 0.5));
    if (clean) {
      const b = $('burst'),
        v = new THREE.Vector3(e.pt.x, e.pt.y, e.pt.z).project(camera);
      b.style.left = `${(v.x + 1) * 50}%`;
      b.style.top = `${(1 - v.y) * 50}%`;
      b.classList.remove('go');
      void b.offsetWidth;
      b.classList.add('go');
    }
  } else if (e.type === 'feed' && loud) sfx.hit(40, 0.5, 'feed', x, far);
  else if ((e.type === 'caught' || e.type === 'pick') && loud) sfx.swish(0.12, x);
  else if (e.type === 'whiff' && loud) {
    sfx.swish(0.3, x);
    if (e.player === 0) {
      card('Missed', 0, false);
    }
  } else if (e.type === 'fooled' && loud) {
    sfx.gasp();
    $('timing').textContent = 'Wrong-footed!';
    $('timing').className = 'held';
  } else if (e.type === 'stuck') {
    if (loud && e.player === 0) {
      quickAt = game.now;
      pulse.material.color.set(0xff8a5c);
    }
  } else if (e.type === 'quick' && loud) {
    quickAt = game.now;
    pulse.material.color.set(0x6ff0bd);
  } else if (e.type === 'split' && loud) sfx.split(x, far);
  else if (e.type === 'step' && e.burst) {
    dust.puff(x, who.z, 2);
    if (loud) sfx.push(x, far);
  } else if (e.type === 'step' && loud) sfx.step(e.soft ? 0.1 : far ? 0.2 : 0.26, x, far);
  else if (loud && /^(plant|landed|dive|slide|jump)$/.test(e.type)) sfx[e.type](x, far, e.hard);
  else if ((e.type === 'lunge' || e.type === 'dash') && loud) sfx.push(x, far);
  else if (e.type === 'point') {
    const joy = Math.min(1, 0.25 + e.shots / 22 + (e.clean ? 0.2 : 0));
    hall.cheer(joy * 1.6);
    if (!loud) return;
    if (e.why === 'Net') sfx.net();
    else sfx.land(e.spot.x);
    sfx.cheer(joy);
    say(
      e.clean ? (e.winner === 0 ? 'Your point' : `${opts.level}'s point`) : e.why,
      e.clean ? `${e.why}, ${e.shots} shots` : e.winner === 0 ? 'Your point' : `${opts.level}'s point`,
      1.6,
    );
    if (e.clean && (e.shots >= 9 || /smash|kill/i.test(e.why))) replayDue = game.now + 0.8;
  } else if (e.type === 'game' && loud)
    say(e.winner === 0 ? 'Game to you' : `Game to ${opts.level}`, `${e.score[0]} – ${e.score[1]}`, 3);
  else if (e.type === 'match') {
    if (!loud) {
      game = demo();
      return;
    }
    say(
      e.winner === 0 ? 'You win the match' : `${opts.level} wins the match`,
      touchy ? '' : 'Enter to play again, Esc for the menu',
      1e6,
    );
  } else if (e.type === 'next') {
    $('rally').textContent = '';
  }
}
function card(name, kmh, mine) {
  $('shot').textContent = name;
  if (kmh) {
    const s = document.createElement('small');
    s.textContent = `${kmh} km/h`;
    $('shot').append(s);
  }
  $('card').className = mine ? 'on mine' : 'on';
  meterUntil = performance.now() + 1500;
}
function meter(err, held) {
  // a dot springs out from the middle of the line to where the swing met the shuttle
  const perfect = Math.abs(err) <= PERFECT,
    dot = $('needle');
  dot.style.left = `${50 + Math.max(-1, Math.min(1, err / WINDOW)) * 48}%`;
  dot.classList.remove('go');
  void dot.offsetWidth;
  dot.classList.add('go');
  $('timing').textContent = perfect
    ? 'Perfect'
    : `${Math.abs(err) < PERFECT * 2 ? 'A touch ' : ''}${err < 0 ? 'early' : 'late'}`.replace(/^./, c =>
        c.toUpperCase(),
      );
  $('timing').className = perfect ? 'perfect' : '';
  if (held) {
    $('timing').textContent = err > 0.02 ? 'Held too long' : 'Held';
    $('timing').className = 'held';
  }
}

const camAt = new THREE.Vector3(0, 5, 13),
  camTo = new THREE.Vector3(0, 1, 0),
  tmp = new THREE.Vector3(),
  camGo = new THREE.Vector3(0, 5, 13),
  lookGo = new THREE.Vector3(0, 1, 0);
let peek = 1;
let lift = 0;
function moveCamera(sh, dt, cut) {
  if (replay) {
    camera.fov = baseFov;
    camera.updateProjectionMatrix();
    const s = replay.side;
    camera.position.set(s * 5.6, 1.5, replay.z);
    camera.lookAt(sh.x * 0.5, 1 + sh.y * 0.25, sh.z * 0.55);
    return;
  }
  const me = game.players[0],
    play = mode !== 'menu';
  if (!play) tmp.set(-6.4, 4.4, 9.6);
  else {
    // over the player's shoulder, close enough to feel the footwork
    const foe = game.players[1],
      go = game.phase === 'rally' && game.hitter === 1 && game.traj?.net !== 'net' ? game.intercept(me) : null,
      need = go ? Math.max(me.z, me.z + (go.z - me.z) * 0.9) : me.z; // drop back early when the shuttle is going over the player's head
    const z = need + 4.8 + lift * 1.1,
      r = (z - me.z) / (z - foe.z),
      x = me.x * 0.84 + (go ? (go.x - me.x) * 0.3 : 0),
      off = x + (foe.x - x) * r - me.x;
    if (peek * off < -0.45) peek = -peek;
    tmp.set(x + peek * Math.min(1.1, Math.max(0, 0.55 - peek * off) / (1 - r)), 2.6 + lift * 0.5, z); // lean out a little when the player would hide the rival
  }
  const ease = 1 - Math.exp(-dt * (play ? 9 : 7)),
    ease2 = 1 - Math.exp(-dt * (play ? 9 : 5));
  camGo.lerp(tmp, cut ? 1 : ease);
  camAt.lerp(camGo, cut ? 1 : ease2);
  camera.position.copy(camAt); // eased twice, so it never starts or stops sharply
  if (play) tmp.set(camGo.x * 0.62 + sh.x * 0.2 + me.x * 0.12, 0.98, camGo.z - 10);
  else tmp.set(-2.6, 0.9, 0);
  lookGo.lerp(tmp, cut ? 1 : ease);
  camTo.lerp(lookGo, cut ? 1 : ease2);
  camera.lookAt(camTo); // the eyes follow the shuttle from side to side
  // For a high shuttle the picture grows upwards only: its bottom edge stays put, so the player's feet never leave it.
  const half = ((baseFov / 2) * Math.PI) / 180,
    flatD = Math.max(0.6, Math.hypot(sh.x - camera.position.x, camera.position.z - sh.z)),
    rise = Math.atan2(sh.y - camera.position.y, camera.position.z - sh.z > 0 ? flatD : 0.6) - camera.rotation.x;
  const over = play ? Math.min(0.6, Math.max(0, rise - half * 0.82)) : 0,
    fast = cut ? 1 : 1 - Math.exp(-dt * (over > lift ? 11 : 3.5));
  lift += (over - lift) * fast;
  camera.rotateX(lift / 2);
  camera.fov = baseFov + (lift * 180) / Math.PI;
  camera.updateProjectionMatrix();
}
function ring(sh) {
  const el = $('ring'),
    me = game.players[0],
    wait = game.holding(me),
    held = wait > 0 && wait < HOLD + 0.04;
  let left = null;
  if (mode === 'play' && !replay && !paused) {
    if (game.phase === 'serve' && me.key) left = me.keyAt + 0.6 - game.now;
    else if (game.phase === 'rally' && !me.pending) {
      const c = game.contact(me);
      if (c && c.t - game.now < 0.75) left = c.t - game.now;
    }
  }
  if (held && mode === 'play' && !replay && !paused) left = 0;
  if (left === null) {
    el.style.display = 'none';
    return;
  }
  const v = new THREE.Vector3(sh.x, sh.y, sh.z).project(camera);
  el.style.display = 'block';
  el.style.transform = `translate(${((v.x + 1) / 2) * W}px, ${((1 - v.y) / 2) * H}px)`;
  el.firstElementChild.style.inset = `${-4 - Math.max(0, left) * 75}px`; // grow the ring, not its line
  el.classList.toggle('hold', held);
  el.style.setProperty('--held', `${Math.min(1, wait / HOLD) * 360}deg`);
  el.classList.toggle('go', !held && Math.abs(left) <= PERFECT + 0.015);
  el.classList.toggle('late', left < -PERFECT - 0.015);
}

let lastRaw = performance.now(),
  last = performance.now(),
  first = true,
  shake = 0,
  quickAt = -9;
function frame(ms) {
  requestAnimationFrame(frame);
  const real = Math.min(0.05, (ms - last) / 1000);
  last = ms;
  touch.tick();
  if (mode === 'play' && !paused && !document.hidden) watchPace((ms - lastRaw) / 1000);
  lastRaw = ms;
  const dt = paused ? 0 : real * PACE;
  let sh,
    cut = first;
  first = false;
  if (!replay && !paused) {
    acc += dt;
    const inp = mode === 'play' ? input() : {};
    while (acc >= 1 / 120) {
      acc -= 1 / 120;
      game.step(1 / 120, inp);
      for (const e of game.events.splice(0)) handle(e);
    }
    if (replayDue && game.now >= replayDue) {
      replayDue = 0;
      const f = frames.filter(q => q.t > game.now - 2.9);
      if (f.length > 20) {
        replay = { f, t: f[0].t, side: 1, z: Math.sign(f.at(-1).sh.z) * -3.2 };
        shuttle.past = [];
      }
    }
  }
  if (replay) {
    if (!paused) replay.t += real * 0.5;
    const i = replay.f.findIndex(q => q.t >= replay.t);
    if (i < 0) {
      replay = null;
      cut = true;
      shuttle.past = [];
    } else {
      const q = replay.f[i];
      q.poses.forEach((p, k) => {
        chars[k].update(p);
        under[k].update(p);
      });
      sh = q.sh;
      $('rally').textContent = 'Replay';
      card(SKIP, 0, false);
    }
  }
  if (!replay) {
    // Draw the exact moment between two simulation steps, so motion is even at any refresh rate.
    const view = Object.create(game);
    view.now = game.now + (paused ? 0 : acc);
    sh = view.shuttle();
    const poses = game.players.map((p, i) => {
      const q = Object.create(p);
      q.x = p.x + p.vx * acc;
      q.z = p.z + p.vz * acc;
      if (p.y > 0) q.y = Math.max(0.001, p.y + p.vy * acc);
      return makePose(q, view, memo[i], dt);
    });
    poses.forEach((p, i) => {
      chars[i].update(p);
      under[i].update(p);
    });
    if (!paused) {
      frames.push({ t: game.now, poses, sh: { x: sh.x, y: sh.y, z: sh.z } });
      while (frames[0].t < game.now - 4) frames.shift();
    }
    if ($('shot').textContent === SKIP) {
      $('shot').textContent = $('rally').textContent = '';
      $('card').className = '';
    }
  }
  moveCamera(sh, real, cut);
  if (shake > 0.01) {
    camera.position.x += Math.sin(ms * 0.09) * shake * 0.032;
    camera.position.y += Math.cos(ms * 0.11) * shake * 0.032;
    shake *= Math.exp(-real * 11);
  }
  shuttle.update(
    sh,
    real,
    camera,
    game.traj && game.phase === 'rally' && game.now - game.traj.pts[0].t < 0.35 ? game.last?.kmh : 0,
  );
  dust.update(dt);
  hall.update(ms / 1000, real);
  const me = game.players[0],
    go = mode === 'play' && !replay && game.phase === 'rally' && game.traj.net !== 'net' ? game.intercept(me) : null;
  const lost =
    mode === 'play' && !replay && game.rest?.stage === 'down' && game.rest.owner === 0 && game.phase === 'point';
  spot.visible = !!go || lost;
  if (lost) {
    spot.position.x = game.rest.spot.x;
    spot.position.z = game.rest.spot.z;
    spot.material.color.set(0xffc15e);
  }
  if (go) {
    spot.position.x = go.x;
    spot.position.z = go.z;
    const d = Math.hypot(go.x - me.x, go.z - me.z);
    spot.material.color.set(go.pt.y < 1.75 && d < 2.4 ? 0x6ff0bd : go.late > 0 ? 0xffc15e : 0xe4ecff);
  }
  const q = (game.now - quickAt) / 0.35;
  pulse.visible = mode === 'play' && !replay && q >= 0 && q < 1; // a well-timed first step
  if (pulse.visible) {
    pulse.position.set(me.x, 0.026, me.z);
    pulse.scale.setScalar(0.6 + q * 2.2);
    pulse.material.opacity = 0.8 * (1 - q);
  }
  const wait =
      mode === 'play' &&
      !replay &&
      game.phase === 'rally' &&
      me.y <= 0 &&
      !me.key &&
      (game.hitter === 0 || game.now - me.splitAt < 0.3),
    glide = 1 - Math.exp(-real * 18);
  feet.material.opacity += ((wait ? 0.6 : 0) - feet.material.opacity) * glide;
  feet.visible = feet.material.opacity > 0.02;
  feet.position.set(me.x, 0.023, me.z);
  feet.rotation.y += ((me.stance === 'long' ? 0 : Math.PI / 2) - feet.rotation.y) * glide;
  camera.updateMatrixWorld();
  ring(sh);
  $('choices').hidden = !(mode === 'play' && (paused || game.phase === 'over'));
  $('again').textContent = game.phase === 'over' ? 'Play again' : 'Carry on';
  if (mode === 'play') {
    for (const i of [0, 1]) {
      const el = $('s' + i),
        v = String(game.score[i]);
      if (el.textContent !== v) {
        el.textContent = v;
        el.classList.remove('up');
        void el.offsetWidth;
        if (v !== '0') el.classList.add('up');
      }
      $('g' + i).textContent = '●'.repeat(game.games[i]);
      $('serve' + i).className = game.server === i ? 'on' : '';
    }
    for (const [id, p] of [
      ['stamina', me],
      ['foeStamina', game.players[1]],
    ]) {
      const el = $(id);
      el.firstElementChild.style.transform = `scaleX(${p.stamina})`;
      el.className = p.stamina < 0.2 ? 'spent' : p.stamina < 0.45 ? 'low' : '';
    }
    if (!paused && ms > callUntil && callUntil) {
      callUntil = 0;
      $('call').textContent = '';
    }
    const rest = game.phase === 'point' && !replay ? game.rest : null,
      send = rest?.stage === 'held' && rest.owner === 0 && game.server !== 0;
    if (!callUntil && !paused && (send || (rest?.stage === 'down' && rest.owner === 0)))
      $('call').innerHTML =
        `<small>${send ? (touchy ? 'Tap the right side to send it over' : 'Press a shot to send it over') : 'Pick up the shuttle'}</small>`;
    else if (!callUntil && !paused && game.phase === 'serve' && game.server === 0 && !me.key)
      $('call').innerHTML = touchy
        ? '<small>Your serve: hold the right side, let go on green.<br>Short drag: short. Up: high. Down: flick.</small>'
        : '<small>Your serve: hold ↓ short, ↑ high, → flick or ← drive</small>';
    else if (!callUntil && !paused) $('call').textContent = '';
    if (ms > meterUntil) $('card').className = '';
  }
  FX.time.value = (ms / 1000) % 3600;
  camera.updateMatrixWorld();
  FX.key.value.set(4, 13, 5.5).normalize().transformDirection(camera.matrixWorldInverse);
  picture.render(camera);
}
requestAnimationFrame(frame);
if (import.meta.env.DEV)
  window.feather = {
    chars,
    picture,
    camera,
    pace,
    quality,
    renderer,
    scene,
    THREE,
    get game() {
      return game;
    },
    screen: () => {
      const q = game.shuttle();
      return new THREE.Vector3(q.x, q.y, q.z).project(camera);
    },
  };
