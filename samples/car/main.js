// A sample, not part of the game: one conversation in Mum's car. The story is in film(), further down, and reads like a script.
import '@fontsource/jersey-10/latin-400.css';
import * as THREE from 'three';
import { FOLK } from '../../src/career/data/people.js';
import { playerLook } from '../../src/career/core.js';
import { PLAIN, dressed } from '../../src/looks.js';
import { Sitter, LAMP, eyes } from './people.js';
import { buildCar, buildWorld, GAP } from './set.js';
import { Film, PANE, WIPE } from './glass.js';
import { start as listen, sound } from './sound.js';

const $ = id => document.getElementById(id),
  V = (x, y, z) => new THREE.Vector3(x, y, z);
const renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: false, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.NoToneMapping;
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // Film does the rest
const scene = new THREE.Scene(),
  camera = new THREE.PerspectiveCamera(30, 1, 0.05, 260),
  picture = new Film(renderer);
scene.background = new THREE.Color(0x0a0f24);
scene.fog = new THREE.Fog(0x0a0f24, 25, 130);

// ---- who is in it. Your own player if there is one on this address: the career's first. The save is only read.
function mine() {
  try {
    const save = JSON.parse(localStorage.getItem('feather-save'));
    if (save?.career) return playerLook(save.career);
    if (save?.me) return dressed(save.me.look, { name: save.me.name || 'You', play: save.me.play });
  } catch {
    /* a save that cannot be read is no reason not to watch */
  }
  return dressed({ ...PLAIN, pattern: 'sash' }, { name: 'You' });
}
const OLD = [0x7a4a30, 0xcdbf98], // the racket from the lost property box
  mum = new Sitter(
    scene,
    {
      ...FOLK.mum.look,
      mouth: 'firm',
      top: 'jacket',
      bottom: 'pants',
      skirt: null,
      shirt: 0x3d5a4c,
      trim: 0x2c4238,
      panel: 0x3d5a4c,
    },
    {
      x: 0.37,
      from: V(0.9, 0.35, 0.45),
      lit: [1.05, 0.72, 0.46],
      shade: [0.17, 0.2, 0.4],
      hands: [
        [0.53, 0.89, 0.42],
        [0.215, 0.89, 0.42],
      ],
    },
  ),
  you = new Sitter(
    scene,
    { ...mine(), mouth: 'firm', racket: OLD },
    {
      x: -0.37,
      from: V(-0.9, 0.35, 0.4),
      lit: [0.72, 0.74, 0.98],
      shade: [0.15, 0.17, 0.35],
      hands: [
        [-0.3, 0.66, 0.36],
        [-0.45, 0.68, 0.36],
      ],
      racket: true,
    },
  );
const car = buildCar(scene),
  world = buildWorld(scene);
scene.add(new THREE.HemisphereLight(0x5a6cb0, 0x15121c, 1.5));
const street = new THREE.DirectionalLight(0xffa860, 1.5),
  dash = new THREE.PointLight(0xffa050, 0.25, 1.2),
  passing = new THREE.PointLight(0xffa050, 0, 6);
street.position.set(5, 5, 1);
dash.position.set(0, 0.82, 0.45);
scene.add(street, dash, passing);

// what is scratched into the handle, just above the hand
const scratch = Object.assign(document.createElement('canvas'), { width: 192, height: 96 });
{
  const g = scratch.getContext('2d'),
    cut = (pts, w, a) => {
      g.beginPath();
      pts.forEach(p => g.lineTo(...p));
      g.lineWidth = w;
      g.strokeStyle = `rgba(255,226,170,${a})`;
      g.stroke();
    };
  g.lineCap = g.lineJoin = 'round';
  g.fillStyle = '#5b3524';
  g.fillRect(0, 0, 192, 96);
  cut([[42, 18], [39, 73], [70, 70]], 8, 1); // prettier-ignore
  cut([[45, 22], [41, 68]], 3, 1); // prettier-ignore
  cut([[84, 72], [85, 73]], 9, 1); // prettier-ignore
  for (let i = 0; i < 26; i++) {
    // the second letter has been rubbed out on purpose
    const x = 104 + Math.random() * 40,
      y = 20 + Math.random() * 50;
    cut([[x, y], [x + 12 + Math.random() * 14, y - 9 + Math.random() * 6]], 2 + Math.random() * 3, 0.2 + Math.random() * 0.3); // prettier-ignore
  }
  const t = new THREE.CanvasTexture(scratch);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  // round the shaft, read along it
  const band = new THREE.CylinderGeometry(0.0179, 0.0179, 0.062, 20, 1, true, -0.95, 1.9);
  const uv = band.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), 1 - uv.getX(i));
  const m = new THREE.Mesh(band, new THREE.MeshLambertMaterial({ map: t }));
  m.position.y = 0.092;
  const back = m.clone();
  back.rotation.y = Math.PI;
  you.man.racket.add(m, back);
}
// a drop falls from her hair now and then
const drip = new THREE.Mesh(
  new THREE.SphereGeometry(0.0042, 8, 6).scale(1, 1.6, 1),
  new THREE.MeshBasicMaterial({ color: 0xffd9a8 }),
);
drip.visible = false;
scene.add(drip);

// ---- the camera. [from, looking at] at the start and at the end of a slow move; wide: degrees from side to side; focus: what stays sharp.
const SHOTS = {
  outside: { a: [[4.3, 1.15, 6.4], [-0.9, 1.35, 0]], b: [[3.7, 1.1, 5.6], [-0.7, 1.3, 0]], s: 9, wide: 52, focus: [0.55, 0.45, 0.75] },
  front: { a: [[0.05, 1.3, 3.15], [0, 1.12, 0]], b: [[0.02, 1.27, 2.75], [0, 1.12, 0]], s: 8, wide: 36, focus: [0.5, 0.5, 0.62] },
  you: { a: [[0.34, 1.2, 0.86], [-0.33, 1.12, 0]], b: [[0.27, 1.2, 0.8], [-0.34, 1.14, 0]], s: 7, wide: 44, focus: [0.5, 0.55, 0.42] },
  mum: { a: [[-0.34, 1.2, 0.86], [0.33, 1.12, 0]], b: [[-0.27, 1.2, 0.8], [0.34, 1.14, 0]], s: 7, wide: 44, focus: [0.5, 0.55, 0.42] },
  close: { a: [[-0.1, 1.2, 0.72], [0.355, 1.12, 0]], b: [[-0.06, 1.2, 0.66], [0.355, 1.18, 0]], s: 6, wide: 38, focus: [0.5, 0.55, 0.4] },
  over: { a: [[-0.72, 1.25, 0.6], [0.06, 1.14, -0.12]], b: [[-0.7, 1.25, 0.57], [0.08, 1.15, -0.12]], s: 7, wide: 50, focus: [0.68, 0.55, 0.42] },
  hand: { a: [[-0.3, 0.98, 0.02], [0.03, 0.63, 0.36]], b: [[-0.26, 0.95, 0.04], [0.03, 0.63, 0.36]], s: 5, wide: 44, focus: [0.5, 0.5, 0.4] },
  radio: { a: [[-0.14, 0.95, 0.12], [0.03, 0.79, 0.62]], b: [[-0.12, 0.93, 0.16], [0.04, 0.79, 0.62]], s: 4, wide: 42, focus: [0.5, 0.5, 0.42] },
  racket: { s: 7, wide: 34, focus: [0.5, 0.5, 0.4] },
}; // prettier-ignore
let shot = SHOTS.outside,
  since = 0;
const cut = name => {
  shot = SHOTS[name];
  since = 0;
  sound.inside(name !== 'outside');
  // what would be in the way of the picture is taken out of it
  car.charm.visible = ['outside', 'front'].includes(name);
  you.man.racket.visible = name !== 'over';
};
const eye = V(0, 0, 0),
  aim = V(0, 0, 0),
  W = V(0, 0, 0);
function film_(t) {
  // named so as not to be mistaken for the story below
  const k = Math.min(1, since / shot.s);
  if (shot === SHOTS.racket) {
    // near the handle, wherever the hands hold it
    const r = you.man.racket;
    r.updateMatrixWorld();
    r.localToWorld(aim.set(0, 0.085, 0));
    r.localToWorld(eye.set(0.04, 0.12, 0.36 - 0.05 * k));
    if (eye.z < aim.z) r.localToWorld(eye.set(-0.04, 0.12, -0.36 + 0.05 * k));
  } else {
    eye.set(...shot.a[0]).lerp(W.set(...shot.b[0]), k);
    aim.set(...shot.a[1]).lerp(W.set(...shot.b[1]), k);
  }
  // a hand holds the camera
  const h = eye.distanceTo(aim) * 0.0035;
  aim.x += (Math.sin(t * 0.9) + Math.sin(t * 2.3) * 0.4) * h;
  aim.y += (Math.sin(t * 1.1 + 2) + Math.sin(t * 2.9) * 0.3) * h;
  camera.position.copy(eye);
  camera.up.set(0, 1, 0);
  if (shot === SHOTS.racket) {
    // turned so that the letters can be read
    const along = V(0.985, 0.17, 0);
    camera.up
      .copy(V(0, 1, 0).applyQuaternion(you.man.racket.quaternion))
      .cross(eye.clone().sub(aim))
      .multiplyScalar(-along.x);
    camera.up.addScaledVector(V(0, 1, 0).applyQuaternion(you.man.racket.quaternion), along.y * eye.distanceTo(aim));
  }
  camera.lookAt(aim);
  camera.fov = (Math.atan(Math.tan((shot.wide * Math.PI) / 360) / camera.aspect) * 360) / Math.PI;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  picture.u.uFocus.value.set(...shot.focus);
  world.uPix.value = renderer.domElement.height / (2 * Math.tan((camera.fov * Math.PI) / 360));
}

// ---- time. The story waits on this clock, so it stops when the page is hidden.
let clock = 0,
  waits = [],
  black = 1,
  dark = 1, // where black is going, and how fast
  fade = 1,
  speed = 0,
  pedal = 0,
  gone = 0;
const wait = (s, skip = true) => new Promise(done => waits.push({ at: clock + s, done, skip, from: clock }));
function hurry() {
  for (const w of waits) if (w.skip && clock - w.from > 0.35) w.at = clock;
}
addEventListener('pointerdown', e => !e.target.closest('button') && hurry());
addEventListener('keydown', e => e.key === ' ' && !e.target.closest('button') && hurry());

// ---- what people say
const NAME = { mum: ['Mum', '#ffb765'], you: ['You', '#a9c4ff'] };
async function say(who, text, { mood, after = 0.35, hold = 0 } = {}) {
  const el = $('line'),
    man = { mum, you }[who];
  el.className = who ? '' : 'thought';
  el.style.setProperty('--who', NAME[who]?.[1] ?? '#fff');
  el.innerHTML = (who ? `<b>${NAME[who][0]}</b>` : '') + [...text].map(c => (c === ' ' ? ' ' : `<i>${c}</i>`)).join('');
  // keep words whole although every letter is on its own
  el.innerHTML = el.innerHTML.replace(/(?:<i>[^<]*<\/i>)+/g, w => `<span style="white-space:nowrap">${w}</span>`);
  if (man && mood) man.mood = mood;
  if (man) man.talking = true;
  const letters = [...el.querySelectorAll('i')],
    from = clock,
    pace = who ? 0.036 : 0.03;
  typing = () => letters.forEach((l, i) => clock - from > i * pace && (l.style.opacity = 1));
  await wait(letters.length * pace);
  if (man) man.talking = false;
  letters.forEach(l => (l.style.opacity = 1));
  typing = null;
  await wait(0.9 + text.length * 0.026 + hold);
  el.innerHTML = '';
  await wait(after, false);
}
let typing = null,
  asking = null;
// Three answers that fade while you think. The last one is also what happens if you do nothing.
function ask(options, seconds = 9) {
  return new Promise(done => {
    const box = $('ask'),
      from = clock,
      pick = i => {
        if (!asking) return;
        asking = null;
        box.children[i].classList.add('picked');
        for (const b of box.children) b.disabled = true;
        wait(0.45, false).then(() => {
          box.innerHTML = '';
          done(i);
        });
      };
    box.innerHTML = '';
    options.forEach((o, i) => {
      const b = document.createElement('button');
      b.textContent = o;
      b.onclick = () => pick(i);
      box.append(b);
    });
    asking = () => {
      const left = 1 - (clock - from) / seconds;
      box.style.setProperty('--left', Math.max(0, left));
      if (left <= 0) pick(options.length - 1);
    };
    asking.pick = pick;
  });
}
function glare(who, mood) {
  const box = $('eyes');
  box.classList.remove('on');
  eyes(box.firstElementChild, who.k, mood, who === mum ? ['#5f6aa8', '#ffc58c'] : ['#a9b8f0', '#4d568e']);
  void box.offsetWidth;
  box.classList.add('on');
}
const place = (a, b) => {
  $('place').innerHTML = `${a}<small>${b}</small>`;
  $('place').classList.add('on');
};
// where they look
const ROAD = V(0.37, 1.12, 5),
  MUM = V(0.4, 1.2, 0.12),
  YOU = V(-0.4, 1.2, 0.12),
  LAP = V(-0.42, 0.78, 0.42),
  WINDOW = V(-2.2, 1.15, 1.5),
  HER_WINDOW = V(1.5, 1.1, 2.3);
const look = (who, at, { turn = 0, down = 0, quick = 5, lean = 0 } = {}) => {
  who.want.look.copy(at);
  Object.assign(who.want, { turn, down, quick, lean });
};
let drops = false;

// ---- the scene
export async function film(answer) {
  for (const p of [mum, you]) p.reset();
  you.want.grip.set(-0.32, 0.9, 0.12);
  look(mum, ROAD);
  look(you, LAP, { down: 1 });
  speed = pedal = gone = 0;
  drops = false;
  car.radio.knob.rotation.z = 0;
  sound.engine(0);
  sound.radio(0, 0.1);
  let on = 10;
  world.windows(on);
  cut('outside');
  [dark, fade] = [0, 2.2];
  sound.in(2);
  await wait(1.2);
  place('Freshman year', 'October. After the match.');
  await wait(1.6);
  while (on > 0) {
    world.windows((on -= on > 2 ? 2 : 1));
    sound.switch();
    await wait(0.34);
  }
  $('place').classList.remove('on');
  await wait(0.9);

  cut('front');
  await wait(2);
  look(mum, V(-0.1, 1.05, 2), { turn: -0.05 });
  await wait(0.8);
  look(mum, ROAD);
  await say('mum', 'You dropped your elbow in the second game.', { after: 0.6 });

  cut('you');
  you.mood = 'surprised';
  look(you, V(-0.2, 1.12, 1), { quick: 4 });
  await wait(0.9);
  you.mood = 'neutral';
  look(you, MUM, { turn: 0.42, quick: 4.5 });
  await say('', 'You never told her about the second game.', { after: 0.2 });
  await say('', 'She waited in the car. She always waits in the car.', { after: 0.1 });
  const said = await (answer === undefined
    ? ask(['"You were watching?"', '"How do you know about elbows?"', 'Say nothing'])
    : wait(0.5).then(() => answer));

  if (said === 0) {
    await say('you', 'You were watching?', { hold: 0.2 });
    cut('mum');
    look(mum, V(0.1, 1.1, 2));
    await wait(1.1);
    mum.mood = 'surprised';
    glare(mum, 'surprised');
    await wait(1.5, false);
    mum.mood = 'neutral';
    look(mum, HER_WINDOW, { turn: 0.1, quick: 3 });
    await say('mum', 'There’s a window. Round the back, by the bins.');
    cut('you');
    look(you, V(0.3, 1.02, 0.1), { turn: 0.42 });
    await wait(0.5);
    you.mood = 'sad';
    await say('you', 'It’s been raining all night.');
    cut('close');
    drops = true;
    look(mum, V(0.15, 0.95, 1.4), { quick: 3 });
    await wait(2.4);
    look(mum, YOU, { turn: -0.4, quick: 4 });
    mum.mood = 'happy';
    await say('mum', 'Has it?', { hold: 0.5 });
    drops = false;
  } else if (said === 1) {
    await say('you', 'How do you know about elbows?', { hold: 0.1 });
    cut('mum');
    mum.mood = 'surprised';
    await wait(1.2);
    mum.mood = 'neutral';
    await say('mum', 'Everybody knows about elbows.');
    cut('over');
    await say('you', 'Dad doesn’t.', { after: 0.2 });
    mum.want.right.set(-0.014, 0.672, 0.36);
    mum.want.grip.set(0, 1, 0.12);
    look(mum, HER_WINDOW, { turn: 0.1 });
    await wait(0.7);
    cut('hand');
    await wait(0.9);
    await say('', 'Nobody holds a gear stick like that.', { after: 0.15 });
    await say('', 'That’s how you hold a racket.', { hold: 0.3 });
    cut('close');
    glare(mum, 'sad');
    await wait(1.5, false);
    look(mum, YOU, { turn: -0.35 });
    await say('mum', 'It’s late. Let’s get you home.');
  } else {
    look(you, LAP, { down: 0.8, turn: 0.1, quick: 3 });
    await wait(1.6);
    cut('front');
    await wait(2.6);
    look(mum, YOU, { turn: -0.35, quick: 3 });
    await wait(1.8);
    look(mum, ROAD, { quick: 3 });
    await wait(0.9);
    cut('close');
    await wait(0.6);
    mum.mood = 'sad';
    await say('mum', 'It was a good drop, though. At nine all.', { hold: 0.3 });
    cut('you');
    look(you, MUM, { turn: 0.42, quick: 7 });
    you.mood = 'surprised';
    glare(you, 'surprised');
    await wait(1.5, false);
    you.mood = 'neutral';
    await say('', 'Nine all. The doors were shut.');
  }

  // she turns the radio up
  cut('radio');
  look(mum, V(0.05, 0.9, 1.2), { turn: -0.25, lean: 0.17 });
  mum.want.right.set(0.105, 0.785, 0.545);
  mum.want.grip.set(0, 1, -0.2);
  await wait(0.75);
  sound.click();
  turning = 1;
  sound.radio(1, 3.5);
  await wait(1.5);
  mum.want.right.set(-0.014, 0.672, 0.36);
  look(mum, ROAD);
  await wait(0.6);
  sound.clunk();
  cut('front');
  mum.mood = 'neutral';
  you.mood = 'neutral';
  look(you, WINDOW, { turn: -0.15, quick: 2.5 });
  pedal = 8.5;
  await wait(1.1);
  mum.want.right.set(...mum.rest[1]);
  await wait(3.6);

  cut('racket');
  look(you, LAP, { down: 1 });
  await wait(1);
  await say('', 'Lost property, the coach said. Take whichever fits.', { hold: 0.6 });
  await wait(0.6);
  cut('close');
  mum.mood = 'neutral';
  await wait(0.7);
  look(mum, V(-0.42, 0.95, 0.5), { turn: -0.3, quick: 4 });
  await wait(1.1);
  mum.mood = 'sad';
  await wait(1.7);
  look(mum, ROAD, { quick: 3.2 });
  await wait(1.5);
  sound.off();
  sound.out(1.6);
  [dark, fade] = [1, 0.05];
  await wait(1.8, false);
  return said;
}
let turning = 0;

// ---- every frame
function resize() {
  const W = innerWidth,
    H = innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio, Math.sqrt(1.7e6 / (W * H))));
  renderer.setSize(W, H, false);
  picture.resize(renderer.domElement.width, renderer.domElement.height);
  camera.aspect = W / H;
}
addEventListener('resize', resize);
resize();
let last = performance.now(),
  swing = -1,
  fall = 0;
export const test = { rate: 1, frames: 0, slow: 0, dt: [] };
function frame(ms) {
  requestAnimationFrame(frame);
  const real = (ms - last) / 1000;
  last = ms;
  if (document.hidden) return;
  test.dt.push(real);
  const dt = Math.min(0.05, Math.max(0, real)) * test.rate;
  clock += dt;
  since += dt;
  typing?.();
  asking?.();
  for (const w of waits.filter(w => w.at <= clock)) {
    waits.splice(waits.indexOf(w), 1);
    w.done();
  }
  black += Math.sign(dark - black) * Math.min(Math.abs(dark - black), dt / fade);
  picture.u.uBlack.value = black;
  speed += Math.sign(pedal - speed) * Math.min(Math.abs(pedal - speed), dt * 2.6);
  gone = (gone + speed * dt) % 170;
  if (speed) sound.engine(speed);
  if (turning) {
    turning = Math.max(0, turning - dt / 0.8);
    car.radio.knob.rotation.z += dt * 2.6;
  }
  const n = Math.floor(clock / WIPE.every);
  if (n !== swing) {
    swing = n;
    if (black < 1) sound.wiper();
  }
  PANE.uTime.value = clock;
  // the nearest street lamp goes from the front of the car to the back
  const z = GAP / 2 - ((gone + GAP / 2) % GAP);
  LAMP.uLampZ.value = z * 0.62;
  const k = Math.min(1, speed / 5);
  LAMP.uLamp.value.setRGB(1.1 * k, 0.62 * k, 0.28 * k);
  passing.intensity = k * 9;
  passing.position.set(1.6, 1.9, z * 0.62);
  film_(clock);
  mum.update(dt, camera, k);
  you.update(dt, camera, k);
  car.wheel.rotation.z = Math.sin(clock * 0.8) * 0.02 * k;
  fall += dt;
  if (fall > 1.25) {
    fall = 0;
    if (drops) sound.drip();
  }
  drip.visible = drops && fall < 0.36;
  drip.position.set(0.3, 1.16 - fall * fall * 4.2, 0.09);
  car.update(clock, speed);
  world.update(clock, gone, speed, camera.position);
  picture.draw(scene, camera, car.panes);
}
requestAnimationFrame(frame);
document.addEventListener('visibilitychange', () => sound.pause(document.hidden));

const DID = [
  'You asked if she was watching.',
  'You asked how she knows about elbows.',
  'You said nothing. She told you more than she meant to.',
];
$('go').onclick = async () => {
  $('go').disabled = true;
  $('card').classList.add('off');
  await Promise.race([listen().catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
  const said = await film();
  $('card').querySelector('h1').textContent = 'Who is L.?';
  $('card').querySelector('p').textContent = `${DID[said]} Two other answers go somewhere else.`;
  $('go').textContent = 'Play again';
  $('go').disabled = false;
  $('card').classList.remove('off');
};
// for looking at one moment while working on it
export const work = { cut, mum, you, look, camera, SHOTS, car, world, glare, renderer, lit: () => ([dark, fade] = [0, 0.01]), drive: v => (speed = pedal = v), at: () => clock, pick: i => asking?.pick(i), MUM, YOU, ROAD, LAP }; // prettier-ignore
