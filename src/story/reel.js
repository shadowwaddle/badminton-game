// Jo's film: his whole life in a minute. The people are as old as they were, the opponents and the scores are the ones he really had.
import { S, $ } from '../state.js';
import { Game } from '../game.js';
import { LEVELS } from '../ai.js';
import { chars, under, hall, camera, view, shuttle, dress, spot, pulse, feet } from '../stage.js';
import { makePose, shown } from '../character.js';
import { sizeOf } from '../heights.js';
import { w, open, bw } from './kit.js';
import * as set from './set.js';
import * as ui from './ui.js';
import * as sound from './sound.js';
import { LOOKS, NAMES } from './looks.js';
import { spot as place, CAM } from './places.names.js';

export const remember = () => {}; // everything it needs is in w
const AGE = ['', 'Fourteen', 'Seventeen', 'Nineteen', 'Twenty-one', 'Twenty-two'],
  KIND = ['', 'school', 'school', 'college', 'national', 'world'],
  FULL = ['', 0.3, 0.5, 0.45, 0.85, 1];
const dice = seed => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
// words in the corner, in her own hand
function caption(text) {
  document.querySelector('#wk .jocap')?.remove();
  if (!text) return;
  const c = Object.assign(document.createElement('div'), { className: 'jocap', textContent: text });
  c.style.cssText =
    "position:absolute;left:max(var(--l),1.6rem);bottom:calc(var(--b) + 1.5rem);font:400 1.7rem/1.2 'Marker Felt','Segoe Print',cursive;color:#f4efe2;text-shadow:0 1px 3px #000,0 0 14px #000;transform:rotate(-1.5deg);animation:wkin .5s both";
  document.querySelector('#wk').append(c);
}
// A few seconds that end in a smash. The same dice give the same rally: once to find it, once to look at it.
function rallyOf(me, them, level) {
  const make = seed => {
    const g = new Game({
      level,
      cpu: [true, true],
      rng: dice(seed),
      heights: [me.height, them.height],
      stats: Array(2).fill({ speed: 7, footwork: 7, jump: 7, smash: 7, control: 7, timing: 7, stamina: 8 }),
    });
    return g;
  };
  for (let seed = (w.seed % 1000) + 1, tries = 0; tries < 12; seed++, tries++) {
    const g = make(seed);
    for (let i = 0; i < 120 * 40; i++) {
      g.step(1 / 120, {});
      const hit = g.events
        .splice(0)
        .some(e => e.type === 'hit' && e.player === 0 && /smash/i.test(e.name ?? g.last?.name ?? ''));
      if (hit && g.shots > 3) {
        const again = make(seed);
        for (let k = 0; k < i - 230; k++) (again.step(1 / 120, {}), (again.events.length = 0));
        return again;
      }
    }
  }
  return make(1);
}
const stopped = () => new Promise(r => addEventListener('pointerup', r, { once: true }));
const span = ms => Promise.race([ui.wait(ui.auto.on ? 120 : ms), stopped()]);
async function played(ch, rec) {
  set.look(ch);
  await ui.curtain(true);
  caption('');
  set.clear();
  dress(0, LOOKS.sen);
  dress(1, LOOKS[rec.id] ?? LOOKS.nico);
  await Promise.all(chars.map(c => c.loaded));
  const g = rallyOf(LOOKS.sen, LOOKS[rec.id] ?? LOOKS.nico, LEVELS[ch > 3 ? 'Elite' : 'County']),
    memo = [{}, {}];
  hall.venue({ kind: KIND[ch], crowd: FULL[ch], night: ch !== 1 });
  hall.lamp({ x: 0, z: 0, r: 13, dark: ch === 1 ? 0.5 : 0.93, from: [-0.25, 1, 0.3], at: 3 });
  set.wallOn(false);
  shuttle.past = [];
  for (const o of [spot, pulse, feet]) o.visible = false;
  let acc = 0,
    t = 0,
    eye = null;
  S.mode = 'menu';
  $('menu').hidden = $('hud').hidden = true;
  S.scene = {
    fps: 60,
    frame(ms, dt) {
      t += dt;
      acc += dt * 0.8;
      for (; acc >= 1 / 120; acc -= 1 / 120) (g.step(1 / 120, {}), (g.events.length = 0));
      const poses = g.players.map((p, i) => {
        const q = Object.create(p);
        q.size = sizeOf(chars[i].k.height);
        q.hand = chars[i].k.hand === 'left' ? -1 : 1;
        return makePose(q, g, memo[i], dt * 0.8);
      });
      poses.forEach((p, i) => (chars[i].update(p), under[i].update(p)));
      const s = shown(g),
        me = g.players[0],
        u = Math.min(1, t / 4);
      // he is always in it: she had learned to follow him
      const k = eye ? 1 - Math.exp(-dt * 3.2) : 1;
      eye ??= { x: me.x, z: me.z };
      ((eye.x += (me.x - eye.x) * k), (eye.z += (me.z - eye.z) * k));
      camera.position.set(4.6 - 0.4 * u + eye.x * 0.35, 1.75, 8.3 - 0.8 * u);
      camera.lookAt(eye.x * 0.72 - 0.15, 1.2, eye.z * 0.52 - 0.3);
      camera.fov = view.W / view.H < 1.3 ? 50 : 40;
      camera.updateProjectionMatrix();
      shuttle.update(s, dt, camera, 0);
      hall.update(ms / 1000, dt);
    },
  };
  await ui.curtain(false);
  caption(`${AGE[ch]}. ${NAMES[rec.id]}, ${rec.score.join('-')}.`);
  await span(4300);
}
async function still(ch, text, where, who, more, cam, ms = 3600) {
  set.look(ch);
  await ui.curtain(true);
  caption('');
  await open(where, who, { score: null, ...more }, cam);
  caption(text);
  await span(ms);
}
// the match of a chapter that one remembers: the latest that counted
const best = ch => {
  const l = w.record.filter(r => (r.ch ?? 1) === ch && r.score && LOOKS[r.id]);
  return l.filter(r => /^(trial|cup|tie)/.test(r.kind)).at(-1) ?? l.at(-1);
};
export async function reel() {
  const f = w.fate,
    chapters = [1, 2, 3, 4, 5].map(ch => [ch, best(ch)]),
    hall_ = (a, b, more = {}) => ({
      [a]: { x: -0.7, z: -9.6, turn: 0.95, look: b, ...more[a] },
      [b]: { x: 0.7, z: -9.6, turn: -0.95, look: a, ...more[b] },
    });
  sound.tune(0);
  const music = setInterval(() => sound.tune(Math.floor(performance.now() / 9000) % 3), 9500);
  try {
    await still(
      5,
      'Seven.',
      'yard',
      {
        little: place('yard', 'little', { do: 'hold', racket: true, look: 'dadyard' }),
        dadyard: place('yard', 'dad', { do: 'hold', racket: true, look: 'little' }),
      },
      {},
      CAM.yard.wide,
    );
    for (const [ch, rec] of chapters) {
      if (rec) await played(ch, rec);
      if (ch === 1)
        await still(
          1,
          'She came in.',
          'home',
          { mum: set.atTable(-0.45, { look: 'coat' }), coat: set.atTable(0.45, { look: 'mum' }) },
          {},
          CAM.home.table,
        );
      if (ch === 2)
        await still(
          2,
          f.knee === 'spoke' ? 'He said it.' : 'Nobody said it.',
          'hall',
          hall_('priya', 'sen', { priya: { do: f.knee === 'spoke' ? 'cross' : 'tired' } }),
          { night: true },
          ['priya', 'sen'],
        );
      if (ch === 3)
        await still(
          3,
          'One in the morning.',
          'shop',
          { sen: place('shop', 'me', { look: 'rin' }), rin: place('shop', 'rin', { look: 'sen', do: 'cross' }) },
          { night: true },
          CAM.shop.wide,
        );
      if (ch === 4)
        await still(
          4,
          f.ten === 'now'
            ? 'Ten minutes. He said it.'
            : f.ten === 'half'
              ? 'Nine minutes too late.'
              : '"What?" "Nothing."',
          'corridor',
          {
            sen: place('corridor', 'me', { do: 'lap', look: 'nico' }),
            nico: place('corridor', 'nico', { do: 'study' }),
          },
          {},
          CAM.corridor.wide,
        );
      // she had stopped by then: the red light goes out, and there is nothing after it
      if (ch === 3 && f.jo === 'off') {
        await still(
          3,
          '',
          'street',
          { coat: place('street', 'me', { do: 'worn', look: [0, 1.4, 4] }) },
          { snow: true, night: true },
          CAM.street.long,
          3200,
        );
        await ui.curtain(true);
        clearInterval(music);
        await span(4200);
        break;
      }
      if (ch === 5) {
        const there = [
            ['mum', f.mum !== 'gone' || f.end !== 'gold'],
            ['dad', true],
            ['jo', f.jo !== 'off'],
            ['nico', f.door !== false && (f.ten === 'now' || f.door)],
            ['priya', f.knee === 'spoke'],
          ]
            .filter(p => p[1] && LOOKS[p[0]])
            .map(p => p[0])
            .slice(0, 4),
          at = ['b', 'c', 'd', 'e'];
        await still(
          5,
          'Look up.',
          'row',
          Object.fromEntries(there.map((id, i) => [id, place('row', at[i], { do: 'lap' })])),
          {},
          CAM.row.wide,
          5200,
        );
      }
    }
    await ui.curtain(true);
    caption('');
  } finally {
    clearInterval(music);
    caption('');
    set.look(w.ch);
    bw(false);
    S.scene = null;
  }
}
