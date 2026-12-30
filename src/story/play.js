// The parts of the week with a racket in the hand: matches, the rally with Priya, Coach's four corners.
import { S, $ } from '../state.js';
import { Game } from '../game.js';
import * as THREE from 'three';
import { chars, dress, hall, scene } from '../stage.js';
import { Corners, CORNERS, Lesson } from './corners.js';
import { LOOKS, NAMES } from './looks.js';
import { mind, KNOWS } from './foes.js';
import { watcher } from './growth.js';
import { clear, wallOn } from './set.js';
import { Left } from './today.js';
import * as ui from './ui.js';
import * as sound from './sound.js';

const all = n => ({ speed: n, footwork: n, jump: n, smash: n, control: n, timing: n, stamina: n });
// The very easy setting: everybody is slower, later and wilder. The speed of the game itself stays as it is.
export const easy = { on: false };
let mine = null;
export const forget = () => (mine = null); // somebody else may play before he comes back
// The big evenings: not one seat is free.
export const full = (kind, crowd) => (crowd >= 0.8 && (kind === 'national' || kind === 'world') ? 1.25 : crowd);
export async function court(game, id, crowd, lamp, kind = 'school', me = 'sen') {
  await ui.curtain(true);
  ui.hush();
  ui.showWeek(false);
  ui.film(false);
  sound.place(null);
  sound.score(null);
  const { enter } = court.tools;
  if (mine !== LOOKS[me]) dress(0, (mine = LOOKS[me])); // he may have grown since
  dress(1, LOOKS[id]);
  await Promise.all(chars.map(c => c.loaded));
  clear();
  enter(game, ui.SHORT(me), ui.SHORT(id));
  hall.venue({ kind, crowd: full(kind, crowd), night: !!lamp });
  hall.lamp(lamp ? { dark: 0.95, from: [-0.25, 1, 0.3], ...lamp } : {});
  wallOn(kind === 'school');
  S.stage = { crowd: Math.max(0, crowd), importance: crowd > 0.75 ? 1 : crowd > 0.3 ? 0.6 : 0.2, kind };
  ui.lights(0);
  document.body.classList.remove('wkover');
  await ui.curtain(false);
}
export const tools = t => (court.tools = t);
// watch: called ten times a second; true ends it
// two: a match can be skipped as won or as lost; what is only practice is just skipped
export function until(game, watch, two) {
  return new Promise((done, fail) => {
    let skipped = false;
    const off = ui.skipper(how => (skipped = how), two);
    if (ui.auto.on) setTimeout(() => (skipped = ui.auto.win?.() ?? 'won'), ui.auto.play ?? 900);
    const n = setInterval(() => {
      const stop = v => (clearInterval(n), off(), v);
      if (S.mode === 'menu' || S.game !== game) return stop(fail(new Left()));
      if (skipped) return stop(done(skipped));
      if (!S.paused && watch()) stop(done('end'));
    }, 100);
  });
}
export async function over() {
  document.body.classList.add('wkover');
  S.replay = null;
  await ui.wait(ui.auto.on ? 100 : 1500);
  await ui.curtain(true);
  ui.unbark();
  ui.film(true);
}
// said: { mine: [...], theirs: [...] }: what the other one says after a point of theirs, or of yours; now and then, in order.
// eye(score, won): something to tell instead: words, or [who, words]
// foe: how good the other one is, from foes.js
export async function match(
  id,
  {
    target = 11,
    crowd = -1,
    lamp = null,
    stats,
    foe: f,
    said = {},
    eye,
    skipped,
    moves = KNOWS,
    knack = {},
    from = [0, 0],
    kind,
    stop,
    quiet,
    mute,
    me = 'sen',
    server,
  } = {},
) {
  const game = new Game({
    level: f.level,
    target,
    win: 1,
    names: [ui.SHORT(me), NAMES[id]],
    heights: [LOOKS[me].height, LOOKS[id].height],
    stats: [stats, f.stats],
    moves: [moves, f.moves],
    knacks: [knack, f.knack ?? {}],
  });
  game.score = [...from];
  if (server === 0 || server === 1) game.server = server;
  if (from[0] + from[1]) game.newRally(); // on the right side for this score
  await court(game, id, crowd, lamp, kind, me);
  // quiet: the hall is still there, but all he hears is himself
  // mute: not even that. Only what somebody lets him hear
  const air = mute
    ? (sound.dim(0.012), 1)
    : quiet &&
      (sound.dim(0.07), sound.heart(3), setInterval(() => S.paused || document.hidden || sound.breath(0.13), 2600));
  if (!ui.auto.on && !quiet && !mute) sound.sting('curtain', 1.1);
  try {
    const eyes = watcher();
    let seen = [...from],
      n = [0, 0],
      last = [...from],
      ended = 0,
      silent = 0;
    const how = await until(
      game,
      () => {
        const now = [...game.score];
        eyes.look(game);
        if (now[0] + now[1] > seen[0] + seen[1]) {
          const won = now[0] > seen[0],
            list = (won ? said.theirs : said.mine) ?? [],
            i = won ? 1 : 0;
          seen = last = now;
          const told = eye?.(now, won, game),
            when =
              game.phase === 'over' || stop?.(now) || game.games?.some(Boolean) ? { under: true } : { later: 1650 };
          if (told) (ui.bark(...(Array.isArray(told) ? told : [null, told]), when), (silent = 1));
          else if (silent > 0 && target > 7) silent--;
          else if (list[n[i]]) (ui.bark(id, list[n[i]++], when), (silent = Math.random() < 0.5 ? 1 : 0));
        }
        if (game.phase === 'over' || (stop && now[0] + now[1] > from[0] + from[1] && stop(now)))
          ended ||= performance.now();
        return ended && performance.now() - ended > 1400;
      },
      true,
    );
    if (stop) {
      // it is told from here on. Skipped: as far as it would have gone
      for (let k = 0; how !== 'end' && !stop(last) && k < 60; k++)
        last =
          how === 'won'
            ? [last[0] + 1, last[1] + (k % 3 === 1 ? 1 : 0)]
            : [last[0] + (k % 3 === 1 ? 1 : 0), last[1] + 1];
      await over();
      return { won: null, score: last, stopped: true, shown: game.players[0].shown, work: eyes.work };
    }
    if (how === 'won') last = [target, target - 2];
    else if (how === 'lost') last = skipped ?? [Math.round(target * 0.6), target];
    else if (game.games[0]) last = [Math.max(last[0], target), last[1]];
    else last = [last[0], Math.max(last[1], target)];
    await over();
    if (!mute) sound.sting(last[0] > last[1] ? 'won' : 'lost', 1);
    return { won: last[0] > last[1], score: last, shown: game.players[0].shown, work: eyes.work };
  } finally {
    if (air) (clearInterval(air), sound.dim(1));
  }
}
// Keep it off the floor: so many shots in one rally.
export async function rally(goal, stats, goes = 10) {
  if (easy.on) goal = 8;
  const game = new Game({
    level: { ...mind('Club', 'County', 0.6), attack: 0.05, smart: 0 },
    target: 99,
    win: 1,
    names: ['Sen', 'Priya'],
    heights: [LOOKS.sen.height, LOOKS.priya.height],
    stats: [stats, all(5, { smash: 1 })],
    moves: [KNOWS, []],
  });
  await court(game, 'priya', -1, { r: 13 });
  let best = 0,
    heard = 0,
    tries = 0,
    was = 'serve',
    ended = 0;
  const how = await until(game, () => {
    best = Math.max(best, game.shots);
    if (game.phase === 'rally' && game.shots !== heard && game.shots && game.shots % 5 === 0)
      ((heard = game.shots), ui.bark('priya', `${heard}!`));
    if (game.phase === 'point' && was !== 'point' && !ended) {
      tries++;
      ui.bark(
        'priya',
        game.shots >= goal
          ? 'Yes! Stop! Nobody touch it!'
          : [
              'Again.',
              `${game.shots}. My grandmother does ${game.shots + 1}.`,
              'Again. I can do this all night.',
              'You smashed. Why did you smash?',
              'Again.',
              'One more. I mean it. One more.',
            ][Math.min(5, tries - 1)],
      );
    }
    was = game.phase;
    if (best >= goal || tries >= goes) ended ||= performance.now();
    return ended && performance.now() - ended > 1500;
  });
  await over();
  return how !== 'end' || best >= goal;
}
// Four corners as one rally: she stands still, everything comes back to her, and she sends it round the court. The next corner is lit.
const mark = (r0, r1, k) => {
  const m = new THREE.Mesh(
    new THREE.RingGeometry(r0, r1, 40),
    new THREE.MeshBasicMaterial({ color: 0xf3f7fa, transparent: true, opacity: k, depthWrite: false }),
  );
  m.rotation.x = -Math.PI / 2;
  m.renderOrder = 3;
  return m;
};
let marks = null;
export async function corners(stats, more = 0) {
  const g = new Corners({
    laps: easy.on ? 2 : 4,
    quick: easy.on ? 0 : 0.22 + more,
    misses: 6,
    names: ['Sen', 'Coach'],
    heights: [LOOKS.sen.height, LOOKS.coach.height],
    stats: [stats, all(5)],
    moves: [KNOWS, []],
  });
  await court(g, 'coach', -1, { r: 13 });
  if (!marks) {
    marks = new THREE.Group();
    for (const c of CORNERS) {
      const m = mark(0.42, 0.5, 0.25);
      m.position.set(c.x, 0.028, c.z);
      marks.add(m);
    }
    scene.add(marks);
  }
  marks.visible = true;
  $('hud').classList.add('drill');
  ui.bark(null, 'Everything goes back to Coach. She sends it to the lit corner. Then the middle.');
  const say = [
    'Corner. Middle.',
    'Your feet are talking. Quieter.',
    'Again. Quicker.',
    'I can hear you.',
    'Better.',
    'Again. Quicker.',
    'Do not look at me. Look at the corner.',
    'Last time round.',
  ];
  let line = 0,
    missed = 0,
    got = 0;
  try {
    const how = await until(g, () => {
      marks.children.forEach((m, i) => {
        const on = i === g.got % 4 && !g.done;
        m.material.opacity = on ? 0.95 : 0.22;
        m.scale.setScalar(on ? 1.25 : 1);
      });
      $('rally').textContent = `Corner ${Math.min(g.got + 1, g.laps * 4)} of ${g.laps * 4}`;
      if (g.missed > missed)
        ((missed = g.missed),
          ui.bark(
            'coach',
            [
              'That one again.',
              'Same corner.',
              'Same corner. I have all night.',
              'You were not in the middle.',
              'Again.',
            ][Math.min(4, missed - 1)],
          ));
      else if (g.got > got && g.got % 2 === 0 && line < say.length)
        ui.bark('coach', g.away > 1.7 ? 'Middle!' : say[line++]);
      got = g.got;
      return g.done;
    });
    await over();
    return how !== 'end' || g.clean;
  } finally {
    marks.visible = false;
    $('hud').classList.remove('drill');
  }
}

// What to do with your thumbs, in one breath.
const HOW = {
  backhand: 'It comes to your left, too fast to go round it. Swipe up: a clear, all the way to the back.',
  jump: 'It comes high. Jump first, then hit down.',
  hold: 'Keep your swipe down until the ring has turned green, and a little longer. Then let go. They will have moved already.',
  dive: 'It is too far to run. Swipe big, or a second time: you throw yourself at it.',
  load: 'It hangs high above you. Let your thumb rest on the shot: your knees bend. Then let go, and hit.',
  rush: 'Smash, and run in behind it. The answer is short. Be there.',
  spin: 'It drops just behind the net. Meet it high, with a short, gentle swipe forward: the strings slide under it.',
};
// A new shot, shown by somebody. Gives back how many were good, of how many were needed.
export async function lesson(id, what, { stats, moves, knack, need = 5, said = [] }) {
  const g = new Lesson({
    what,
    need: easy.on ? 3 : need,
    feeds: easy.on ? 14 : 12,
    names: ['Sen', NAMES[id]],
    heights: [LOOKS.sen.height, LOOKS[id].height],
    stats: [stats, all(5)],
    moves: [moves, []],
    knacks: [knack, {}],
  });
  await court(g, id, -1, { r: 13 });
  $('hud').classList.add('drill');
  ui.bark(null, HOW[what]);
  let fed = 0,
    was = null,
    line = 0;
  try {
    const how = await until(g, () => {
      $('rally').textContent = `${g.got} of ${g.need} good, ${Math.max(0, g.feeds - g.fed)} left`;
      if (g.how && g.wait !== null && fed !== g.fed) {
        fed = g.fed;
        if (g.how === 'good')
          ui.bark(id, ['Yes.', 'That one.', 'Again. The same.', 'There it is.', 'Good.'][g.got % 5]);
        else if (g.how !== was || g.fed % 2) ui.bark(id, said[line++ % said.length]);
        was = g.how;
      }
      return g.done;
    });
    await over();
    return how === 'end' ? Math.min(g.got, g.need) / g.need : how === 'lost' ? 0.2 : 0.8;
  } finally {
    $('hud').classList.remove('drill');
  }
}
