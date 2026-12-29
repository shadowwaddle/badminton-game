// A page to look at every shot one at a time, as slowly as you like, and to write down the moments that look wrong.
import * as THREE from 'three';
import { Character } from '/src/player.js';
import { dressed } from '/src/looks.js';
import { PLAYS } from '/src/strokes.js';
import { COURT } from '/src/physics.js';
import { SHOTS, playShot } from './play.js';
import { Expert, LIKE } from './expert.js';

const $ = id => document.getElementById(id),
  el = (tag, more) => Object.assign(document.createElement(tag), more);
const renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: true }),
  scene = new THREE.Scene(),
  camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
scene.background = new THREE.Color(0x24324d);
scene.add(new THREE.HemisphereLight(0xffffff, 0x8792a8, 2));
const sun = new THREE.DirectionalLight(0xffffff, 2.3);
sun.position.set(-3, 8, 4);
scene.add(sun);
{
  const flat = (w, d, x, z, colour, y = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: colour }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    scene.add(m);
  };
  flat(16, 24, 0, 0, 0x2b3b59, -0.004);
  flat(COURT.doublesHalfW * 2, COURT.halfL * 2, 0, 0, 0x37636f, -0.002);
  const L = 0.04,
    W = COURT.doublesHalfW,
    H = COURT.halfL;
  for (const x of [-W, W, -COURT.halfW, COURT.halfW]) flat(L, H * 2, x, 0, 0xe8edf2);
  for (const s of [-1, 1]) {
    for (const z of [H, COURT.shortLine, COURT.doublesLong]) flat(W * 2, L, 0, s * z, 0xe8edf2);
    flat(L, H - COURT.shortLine, 0, (s * (H + COURT.shortLine)) / 2, 0xe8edf2);
  }
  const net = new THREE.Mesh(
    new THREE.PlaneGeometry(W * 2, 0.76),
    new THREE.MeshBasicMaterial({ color: 0xdfe6ee, transparent: true, opacity: 0.16, side: THREE.DoubleSide }),
  );
  net.position.y = COURT.netH - 0.38;
  const tape = new THREE.Mesh(
    new THREE.BoxGeometry(W * 2, 0.05, 0.02),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  );
  tape.position.y = COURT.netH;
  scene.add(net, tape);
}
const shade = new THREE.Mesh(
    new THREE.CircleGeometry(0.34, 28),
    new THREE.MeshBasicMaterial({ color: 0x0b1120, transparent: true, opacity: 0.32 }),
  ),
  shuttle = new THREE.Mesh(new THREE.SphereGeometry(0.035, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }));
shade.rotation.x = -Math.PI / 2;
shade.position.y = 0.004;
scene.add(shade, shuttle);
const man = new Character(
  scene,
  dressed(
    { hairStyle: 'messy', build: 'slim', shirt: 0x8d9ab0, shorts: 0x20242f, height: 'medium' },
    { name: '', number: 1 },
  ),
);
const expert = new Expert(scene);

// ---- what is playing
const now = {
    group: '',
    name: '',
    clip: null,
    t: 0,
    run: true,
    speed: 0.5,
    hand: 1,
    style: PLAYS[0],
    next: false,
    beside: true,
  },
  eye = { turn: 0.25, up: 0.22, zoom: 1, at: new THREE.Vector3(0, 1.05, 3.4) };
const between = (a, b, k) =>
  a?.isVector3 ? a.clone().lerp(b, k)
  : Array.isArray(a) ? a.map((v, i) => between(v, b[i], k))
  : typeof a === 'number' && typeof b === 'number' ? a + (b - a) * k
  : a; // prettier-ignore
const LIST = Object.entries(SHOTS).flatMap(([g, l]) => Object.keys(l).map(n => [g, n])),
  made = new Map();
function load(group, name, keep = false) {
  const key = [name, now.hand, now.style].join();
  if (!made.has(key)) made.set(key, playShot(SHOTS[group][name], { hand: now.hand, play: now.style }));
  Object.assign(now, { group, name, clip: made.get(key) });
  const f = now.clip.frames;
  $('at').min = f[0].t;
  $('at').max = f.at(-1).t;
  now.t = keep ? Math.min(Math.max(now.t, f[0].t), f.at(-1).t) : f[0].t;
  // the thumb of a slider does not quite reach its ends
  $('mark').style.left = `calc(8px + (100% - 16px) * ${-f[0].t / (f.at(-1).t - f[0].t)} - 1px)`;
  $('name').textContent = name;
  $('expert').hidden = !LIKE[name];
  document.querySelectorAll('#list button').forEach(b => b.classList.toggle('on', b.textContent === name));
}
const partOf = t =>
  t < -0.5
    ? 'Getting there'
    : t < -0.02
      ? 'Racket back'
      : t < 0.05
        ? 'The hit'
        : t < 0.5
          ? 'Follow-through'
          : 'Going back';
const when = t =>
  Math.abs(t) < 0.009 ? 'at the hit' : `${Math.abs(t).toFixed(2)} s ${t < 0 ? 'before' : 'after'} the hit`;
function draw(dt) {
  const f = now.clip.frames;
  let i = f.findIndex(q => q.t > now.t);
  i = i < 0 ? f.length - 1 : Math.max(1, i);
  const a = f[i - 1],
    b = f[i],
    k = Math.min(1, Math.max(0, (now.t - a.t) / (b.t - a.t || 1)));
  man.update(between(a.pose, b.pose, k));
  shuttle.position.set(...['x', 'y', 'z'].map(c => between(a.shuttle[c], b.shuttle[c], k)));
  const x = between(a.at[0], b.at[0], k),
    z = between(a.at[1], b.at[1], k);
  shade.position.set(x, 0.004, z);
  // the expert stands level with where ours hits it, on the free side
  const two = now.beside && !!LIKE[now.name],
    hit = f.find(q => q.t >= 0).at,
    X = hit[0] - 1.75 * now.hand;
  if (two) expert.show(now.name, now.t, X, hit[1], now.hand);
  else expert.group.visible = false;
  // racket, player and floor in the part above the controls, also while they are in the air
  const rise = Math.max(0, between(a.pose.head.y, b.pose.head.y, k) - 1.75),
    room = 1 - $('bar').offsetHeight / document.querySelector('main').clientHeight,
    far = (3 / room / 2 / Math.tan(Math.PI / 12)) * eye.zoom * (two ? 1.12 : 1);
  eye.at.lerp(
    new THREE.Vector3(two ? (x + X) / 2 : x, 1.22 + rise * 0.7, two ? (z + hit[1]) / 2 : z),
    dt > 0.5 ? 1 : 1 - Math.exp(-dt * 9),
  );
  camera.position.set(Math.sin(eye.turn) * Math.cos(eye.up), Math.sin(eye.up), Math.cos(eye.turn) * Math.cos(eye.up)).multiplyScalar(far).add(eye.at); // prettier-ignore
  camera.lookAt(eye.at);
  $('at').value = now.t;
  $('part').textContent = `${partOf(now.t)}, ${when(now.t)}`;
  renderer.render(scene, camera);
}
let last = 0;
function frame(ms) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (ms - last) / 1000);
  last = ms;
  if (!now.clip) return;
  if (now.run) {
    now.t += dt * now.speed;
    if (now.t > +$('at').max + 0.25 * now.speed) {
      now.t = +$('at').min;
      if (now.next) load(...LIST[(LIST.findIndex(q => q[1] === now.name) + 1) % LIST.length]);
    }
  }
  draw(dt);
}
const size = () => {
  const { clientWidth: w, clientHeight: h } = document.querySelector('main');
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // the controls lie over the bottom of the picture: the player stands above them
  camera.setViewOffset(w, h, 0, $('bar').offsetHeight * 0.5, w, h);
  camera.updateProjectionMatrix();
};
addEventListener('resize', size);

// ---- buttons
const run = on => ((now.run = on), ($('play').textContent = on ? 'Pause' : 'Play'));
const choose = (id, list, is, pick) =>
  list.forEach(([text, v]) => {
    const b = el('button', { textContent: text });
    b.classList.toggle('on', v === is);
    b.onclick = () => (
      document.querySelectorAll(`#${id} button`).forEach(x => x.classList.toggle('on', x === b)),
      pick(v)
    );
    $(id).append(b);
  });
for (const [group, shots] of Object.entries(SHOTS)) {
  $('list').append(el('h2', { textContent: group }));
  for (const name in shots)
    $('list').append(el('button', { textContent: name, onclick: () => (load(group, name), run(true)) }));
}
choose('views', [['Behind', 0.25], ['Right', 1.2], ['Front', 2.9], ['Left', -1.2]], 0.25, v => Object.assign(eye, { turn: v, up: 0.12, zoom: 1 })); // prettier-ignore
choose(
  'speed',
  [
    ['Full', 1],
    ['Half', 0.5],
    ['Slow', 0.2],
  ],
  now.speed,
  v => ((now.speed = v), run(true)),
);
choose(
  'hand',
  [
    ['Right hand', 1],
    ['Left hand', -1],
  ],
  1,
  v => ((now.hand = v), load(now.group, now.name, true)),
);
for (const p of PLAYS) $('style').append(el('option', { value: p, textContent: p[0].toUpperCase() + p.slice(1) }));
$('style').onchange = e => ((now.style = e.target.value), load(now.group, now.name, true));
const step = d => (run(false), (now.t = Math.min(+$('at').max, Math.max(+$('at').min, now.t + d / 60))));
$('back').onclick = () => step(-1);
$('on').onclick = () => step(1);
$('play').onclick = () => run(!now.run);
$('next').onclick = () => ((now.next = !now.next), $('next').classList.toggle('on', now.next), run(true));
$('expert').classList.add('on');
$('expert').onclick = () => $('expert').classList.toggle('on', (now.beside = !now.beside));
$('at').oninput = e => (run(false), (now.t = +e.target.value));
addEventListener('keydown', e => {
  if (e.target.matches('input:not([type=range]), select')) return;
  if (e.key === 'ArrowLeft') (e.preventDefault(), step(-1));
  else if (e.key === 'ArrowRight') (e.preventDefault(), step(1));
  else if (e.key === ' ') (e.preventDefault(), run(!now.run));
});
// one finger turns round them, two come closer
const fingers = new Map();
$('view').onpointerdown = e => (fingers.set(e.pointerId, e), $('view').setPointerCapture(e.pointerId));
$('view').onpointerup = $('view').onpointercancel = e => fingers.delete(e.pointerId);
const gap = () => (l => Math.hypot(l[0].clientX - l[1].clientX, l[0].clientY - l[1].clientY))([...fingers.values()]);
const nearer = k => (eye.zoom = Math.min(2, Math.max(0.4, eye.zoom * k)));
$('view').onpointermove = e => {
  const was = fingers.get(e.pointerId);
  if (!was) return;
  const wide = fingers.size === 2 ? gap() : 0;
  fingers.set(e.pointerId, e);
  if (fingers.size === 2) return void nearer(wide / gap());
  eye.turn -= (e.clientX - was.clientX) * 0.008;
  eye.up = Math.min(1.3, Math.max(0.02, eye.up + (e.clientY - was.clientY) * 0.006));
};
$('view').addEventListener('wheel', e => (e.preventDefault(), nearer(Math.exp(e.deltaY * 0.001))), { passive: false });

// ---- what looks wrong: kept on this device until it is thrown away
const KEY = 'feather-shot-notes';
let notes = [];
try {
  notes = JSON.parse(localStorage.getItem(KEY)) ?? [];
} catch {}
const keep = () => localStorage.setItem(KEY, JSON.stringify(notes));
const lines = () =>
  notes.map(n => `${n.shot}, ${n.when}${n.how ? ` (${n.how})` : ''}: ${n.text || 'looks wrong'}`).join('\n');
let open = false;
function show(adding = null) {
  const box = $('notes');
  box.replaceChildren();
  box.hidden = !adding && !(open && notes.length);
  $('all').hidden = !notes.length;
  $('all').textContent = `Notes: ${notes.length}`;
  if (adding) {
    const text = el('input', { placeholder: 'What looks wrong?', enterKeyHint: 'done' }),
      add = () => (notes.push({ ...adding, text: text.value.trim() }), keep(), show());
    // (returning false from here would swallow the key)
    text.onkeydown = e => {
      if (e.key === 'Enter') add();
    };
    const row = el('div', { className: 'set' });
    row.append(
      el('button', { textContent: 'Add', className: 'on', onclick: add }),
      el('button', { textContent: 'Cancel', onclick: () => show() }),
    );
    box.append(el('b', { textContent: `${adding.shot}, ${adding.when}` }), text, row);
    if (matchMedia('(pointer: fine)').matches) text.focus();
    return;
  }
  notes.forEach((n, i) => {
    const p = el('p', { textContent: `${n.shot}, ${n.when}: ${n.text || 'looks wrong'}` });
    p.append(el('button', { textContent: 'Remove', onclick: () => (notes.splice(i, 1), keep(), show()) }));
    box.append(p);
  });
  if (notes.length) {
    const b = el('button', { textContent: 'Copy all', className: 'on' });
    b.onclick = () => {
      // pages on the home network may not use the newer clipboard
      const t = el('textarea', { value: lines() });
      document.body.append(t);
      t.select();
      b.textContent = document.execCommand('copy') ? 'Copied' : 'Could not copy: take a screenshot';
      t.remove();
    };
    box.append(b);
  }
}
$('all').onclick = () => ((open = !open), show());
$('flag').onclick = () => {
  run(false);
  const how = [now.hand < 0 && 'left-handed', now.style !== PLAYS[0] && now.style].filter(Boolean).join(', ');
  show({ shot: now.name, when: when(now.t), how });
};

await Promise.all([man.loaded, expert.load()]);
load('From the middle', 'Backhand drive');
run(true);
size();
show();
requestAnimationFrame(frame);
window.shots = { now, eye, load, run, draw };
