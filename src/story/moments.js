// Pieces of badminton that are not matches: the old final in black and white, a rally that nobody counts, and a pair of shoes that walks across the court.
import * as THREE from 'three';
import { S, $ } from '../state.js';
import { Game } from '../game.js';
import { scene, camera, view, chars, under, hall, dress, shuttle, spot, pulse, feet } from '../stage.js';
import { Character } from '../player.js';
import { Contact } from '../scene.js';
import { makePose } from '../character.js';
import { sizeOf } from '../heights.js';
import { LOOKS } from './looks.js';
import { mind, KNOWS } from './foes.js';
import { match, court, until, over, easy, tools } from './play.js';
import { wallOn } from './set.js';
import * as ui from './ui.js';
import * as sound from './sound.js';

const all = (n, more) => ({ speed: n, footwork: n, jump: n, smash: n, control: n, timing: n, stamina: n, ...more });
export const bw = on => document.body.classList.toggle('wkbw', !!on);

// Somebody who stands or walks on the court without playing. Moved by the same legs as the players.
const made = new Map();
class Beside {
  constructor(id, side, x, z, { empty = false } = {}) {
    const look = LOOKS[id],
      key = `${id}${empty}`;
    let k = made.get(key);
    if (k?.look !== look)
      (k && scene.remove(k.man.group),
        made.set(key, (k = { look, man: new Character(scene, look, { empty }), patch: new Contact(scene) })));
    Object.assign(this, { k, side, home: { x, z }, memo: {}, on: true });
    if (empty) k.man.racket.visible = false;
    this.game = new Game({
      level: mind('Club', 'County', 0.5),
      cpu: [false, false],
      heights: [look.height, look.height],
    });
    this.game.phase = 'rally';
    this.p = this.game.players[side > 0 ? 0 : 1];
    this.p.reset(x, z);
    this.show(true);
  }
  show(on) {
    this.on = on;
    this.k.man.group.visible = on;
    this.k.patch.m.forEach(m => (m.visible = on));
  }
  // to: where they want to be, with at most so many metres a second
  step(dt, to, most = 2.4) {
    const { p, game } = this,
      dx = to.x - p.x,
      dz = to.z - p.z,
      l = Math.hypot(dx, dz),
      v = l < 0.08 ? 0 : Math.min(most, l * 3),
      k = 1 - Math.exp(-dt * 9);
    p.vx += ((l ? (dx / l) * v : 0) - p.vx) * k;
    p.vz += ((l ? (dz / l) * v : 0) - p.vz) * k;
    p.x += p.vx * dt;
    p.z += p.vz * dt;
    game.now += dt;
    const q = Object.create(p);
    q.size = sizeOf(this.k.look.height) * (this.k.look.small ?? 1);
    const pose = makePose(q, game, this.memo, dt);
    this.k.man.update(pose);
    this.k.patch.update(pose);
    return pose;
  }
}
// Whoever stands beside, for as long as `during` runs: they follow the rally with half a step, and never touch it.
async function with_(list, during) {
  let on = true,
    last = performance.now();
  const go = now => {
    if (!on) return;
    requestAnimationFrame(go);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const play = S.mode === 'play' && !S.scene;
    for (const b of list) {
      if (b.on !== play) b.show(play);
      if (!play) continue;
      const s = S.game.phase === 'rally' ? shuttle.g.position : { x: 0 };
      b.game.phase = S.game.phase === 'rally' || S.game.phase === 'serve' ? 'rally' : 'point';
      b.step(S.paused ? 0 : dt, { x: b.home.x + s.x * 0.13, z: b.home.z });
    }
  };
  requestAnimationFrame(go);
  try {
    return await during();
  } finally {
    on = false;
    for (const b of list) b.show(false);
  }
}
const THEIRS = [
  'Rossi looks at the ceiling. He has never lost to anybody he had to look up at.',
  'Nobody claps for that one but his own bench.',
  'Rossi shows you the shuttle, as if you had asked.',
  'Long. No. In.',
];
const OURS = [
  'Marco lifts one finger. One more.',
  'Marco does not turn round. He never turns round when it is good.',
  'Somebody up in the third row says your name.',
  'You look at the door. Why do you look at the door?',
];
// The old final, piece by piece, as Lena. one: a single point. In colour it is something else: an evening long after, with other people (foe, partner, other).
export async function lena({
  from = [0, 0],
  to = 11,
  foe = 'rossi',
  partner = 'young',
  other = null,
  colour = false,
  eye,
  said = {},
  crowd = 0.95,
  one = false,
} = {}) {
  const gentle = colour ? 0.35 : 0.72;
  const f = {
    level: mind(easy.on ? 'Beginner' : 'Club', easy.on ? 'Club' : 'County', easy.on ? 0.4 : gentle),
    stats: all(colour ? 5.5 : 6.4),
    moves: ['jump', 'round', 'backhand'],
  };
  bw(!colour);
  try {
    const list = [];
    const run = () =>
      match(foe, {
        me: colour ? 'mumplays' : 'lena',
        target: to,
        ...(one && { stop: () => true }),
        from,
        foe: f,
        stats: all(colour ? 6 : 7.4, { control: 8, footwork: 8 }),
        moves: ['jump', 'round', 'backhand', 'hold'],
        crowd: colour ? -1 : crowd,
        kind: colour ? 'school' : 'national',
        lamp: colour ? { r: 11 } : { r: 13, dark: 0.93 },
        skipped: [Math.min(to - 1, from[0] + 1), to],
        eye,
        said: { theirs: said.theirs ?? (colour ? [] : OURS), mine: said.mine ?? (colour ? [] : THEIRS) },
      });
    if (partner) list.push(new Beside(partner, 1, -2.7, 1.75));
    if (other) list.push(new Beside(other, -1, 2.7, -1.75));
    return await with_(list, run);
  } finally {
    bw(false);
  }
}

// One rally without a score. She stands on her spot and gives everything back; the longer it lives, the better.
// eye(shots): words, or [who, words], when there is something to tell at that length. Gives the longest one.
export async function slow(id = 'coach', { eye, goes = 3, enough = 40, stats, moves = KNOWS } = {}) {
  if (easy.on) enough = Math.min(enough, 24);
  const game = new Game({
    level: { ...mind('Club', 'County', 0.7), attack: 0, smart: 0, wits: 0 },
    target: 99,
    win: 1,
    names: ['Sen', ui.SHORT(id)],
    heights: [LOOKS.sen.height, LOOKS[id].height],
    stats: [stats ?? all(6), all(6.5, { smash: 0.5, control: 8 })],
    moves: [moves, ['round', 'backhand']],
  });
  await court(game, id, -1, { r: 11 });
  $('hud').classList.add('drill');
  let best = 0,
    heard = 0,
    tries = 0,
    was = 'serve',
    ended = 0;
  try {
    const how = await until(game, () => {
      const n = game.shots;
      $('rally').textContent = n ? word(n) : '';
      if (game.phase === 'rally' && n !== heard && n > best) {
        for (let i = Math.max(heard, best) + 1; i <= n; i++) {
          const told = eye?.(i);
          if (told) ui.bark(...(Array.isArray(told) ? told : [null, told]));
        }
      }
      if (game.phase === 'rally') heard = n;
      best = Math.max(best, n);
      if (game.phase === 'point' && was !== 'point') (tries++, (heard = 0));
      was = game.phase;
      if (best >= enough || tries >= goes) ended ||= performance.now();
      return ended && performance.now() - ended > 1800;
    });
    if (how !== 'end') for (let i = best + 1; i <= enough; i++) (eye?.(i), (best = i));
    await over();
    return best;
  } finally {
    $('hud').classList.remove('drill');
  }
}
const word = n => ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? String(n);

// The controls stop. A pair of brown work shoes comes across the court, and nobody stops it. who: 'sen' or 'lena', whoever has the racket.
export async function shoes(who = 'sen') {
  const old = who === 'lena',
    kind = old ? 'national' : 'world',
    guest = old ? 'shoes' : 'dad';
  await ui.curtain(true);
  ui.hush();
  ui.film(true);
  sound.score(null);
  bw(old);
  dress(0, LOOKS[who]);
  await Promise.all(chars.map(c => c.loaded));
  const me = new Game({ level: mind('Club', 'County', 0.5), cpu: [false, false] }),
    p = me.players[0],
    memo = {},
    man = new Beside(guest, 1, 2.5, 8.1, { empty: true });
  await man.k.man.loaded;
  me.phase = 'point';
  man.game.phase = 'point';
  man.game.phaseAt = me.phaseAt = -9;
  p.reset(-0.35, 4.2);
  // he comes from the door, behind whoever is playing, and stops an arm's length away
  const way = [
    { x: 1.5, z: 6.4 },
    { x: 0.62, z: 4.95 },
  ];
  let t = 0,
    i = 0,
    foot = 0,
    done = () => {};
  for (const o of [shuttle.trail, spot, pulse, feet, chars[1].group, ...under[1].m]) o.visible = false;
  shuttle.g.visible = true;
  shuttle.g.position.set(0.2, 0.03, 5.6); // it lies where it fell
  chars[0].group.visible = true;
  under[0].m.forEach(m => (m.visible = true));
  hall.venue({ kind, crowd: 0.95, night: true });
  hall.lamp({ x: 0, z: 3, r: 12, dark: 0.95, from: [-0.6, 0.95, -0.7], at: 3 });
  wallOn(false);
  const film = {
    fps: 60,
    frame(ms, dt) {
      t += dt;
      const { p: q } = man;
      if (i < way.length && Math.hypot(way[i].x - q.x, way[i].z - q.z) < 0.35 && i < way.length - 1) i++;
      const there = i === way.length - 1 && Math.hypot(way[i].x - q.x, way[i].z - q.z) < 0.14;
      man.step(dt, there ? q : way[i], 1.35);
      if (!there && Math.hypot(q.vx, q.vz) > 0.5 && t - foot > 0.54)
        ((foot = t), sound.shoes(1, 0, 0.55 + 0.4 * Math.min(1, t / 4)));
      me.now += dt;
      const n = Object.create(p);
      n.size = sizeOf(LOOKS[who].height);
      const pose = makePose(n, me, memo, dt);
      (chars[0].update(pose), under[0].update(pose));
      // first only the shoes; then whoever has the racket, and somebody who comes nearer behind; then his face
      const near = t < 2.7;
      chars[0].group.visible = !near;
      under[0].m.forEach(m => (m.visible = !near));
      if (near) {
        camera.position.set(q.x - 1.55, 0.4, q.z - 1.9);
        camera.lookAt(q.x - 0.15, 0.2, q.z - 0.1);
        camera.fov = 30;
      } else {
        const u = Math.min(1, (t - 2.7) / 3);
        camera.position.set(-1.55 + 0.2 * u, 1.55, 1.9 + 0.3 * u);
        camera.lookAt(0.12, 1.32, 4.6);
        camera.fov = (view.W / view.H < 1.3 ? 46 : 36) - 3 * u;
      }
      camera.updateProjectionMatrix();
      hall.update(ms / 1000, dt);
      if (there && !film.at) film.at = t;
      if (film.at && t - film.at > 1.1) done();
    },
  };
  S.mode = 'menu';
  $('menu').hidden = $('hud').hidden = true;
  S.scene = film;
  try {
    await ui.curtain(false);
    await Promise.race([new Promise(r => (done = r)), ui.wait(ui.auto.on ? 500 : 9000)]);
    await ui.curtain(true);
  } finally {
    man.show(false);
    chars[1].group.visible = true;
    S.scene = null;
    bw(false);
  }
}
