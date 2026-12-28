// The first minutes of the game: welcome, your own player, then the coach on court. The lessons themselves are in lessons.js.
import * as THREE from 'three';
import { S, $, save, keep, touchy } from '../state.js';
import { scene, hall, dress } from '../stage.js';
import { unlock } from '../audio.js';
import { cover } from '../loading.js';
import { portrait } from '../portrait.js';
import { openMaker, me, setMe } from '../maker.js';
import { randomLook } from '../looks.js';
import { COACHES } from '../career/data/people.js';
import { CHAPTERS } from '../career/data/chapters.js';
import { Tutorial, LESSONS, TRICKS } from './lessons.js';
import './tutorial.css';

const COACH = COACHES.ruth,
  esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`),
  btn = (act, label, cls = '') => `<button data-do="${act}" class="${cls}">${label}</button>`,
  way = touchy ? 0 : 1;

// enter: put a game on screen. menu, quick, career: where to go afterwards. restore: open the page for backup codes.
export function initTutorial({ enter, menu, quick, career, restore }) {
  const el = $('tutorial'),
    panel = document.createElement('div'),
    thumb = document.createElement('div');
  panel.id = 'tu-panel';
  thumb.id = 'tu-thumb';
  thumb.innerHTML = '<i></i><b></b>';
  $('hud').append(panel, thumb);
  const marker = new THREE.Mesh(
    new THREE.RingGeometry(0.8, 1, 48),
    new THREE.MeshBasicMaterial({ color: 0xecd3a1, transparent: true, opacity: 0.95, depthWrite: false }),
  );
  marker.rotation.x = -Math.PI / 2;
  marker.renderOrder = 3;
  scene.add(marker);

  let t = null, // the tutorial on screen
    card = false, // one of the full screens is up
    drawn = '';
  const show = (on = !!t) => {
    panel.hidden = !on;
    if (!on) thumb.hidden = true;
    marker.visible = false;
    $('hud').classList.toggle('lesson', on);
  };
  show(false);

  el.className = 'over';
  function screen(html) {
    card = true;
    el.innerHTML = `<div class="dialog">${html}</div>`;
    el.hidden = false;
    $('menu').hidden = true;
  }
  const speaks = (title, text, buttons, mood = 'neutral') =>
    screen(
      `<div class="tu-coach"><img class="face" src="${portrait(COACH.look, mood)}" alt=""><div><h1>${title}</h1><p>${text}</p></div></div><div class="acts">${buttons}</div>`,
    );
  function close() {
    card = false;
    el.hidden = true;
  }
  function finish(how) {
    if (save.tutor !== 'done') save.tutor = how;
    keep();
  }

  const DO = {
    code: () => restore(),
    make() {
      unlock();
      close();
      openMaker(
        { name: '', look: randomLook() },
        {
          first: true,
          done: m => {
            setMe({ ...m, name: m.name || 'You' });
            DO.ready();
          },
        },
      );
    },
    ready() {
      const { name } = me();
      speaks(
        `${name === 'You' ? 'Right' : esc(name)}. I am ${COACH.name}`,
        'I will show you how it works, one thing at a time. It takes about three minutes.',
        `${btn('skip', 'I know how to play')}${btn('start', 'Show me', 'main')}`,
      );
    },
    start: () => lessons('First lessons', LESSONS),
    tricks: () => lessons('Three tricks', TRICKS),
    skip() {
      finish('skipped');
      DO.menu();
    },
    menu() {
      close();
      menu();
    },
    quick() {
      close();
      quick();
    },
    career() {
      close();
      menu();
      career();
    },
    step() {
      t.next();
      if (t.done) end();
      else turn();
    },
  };
  function click(e) {
    const b = e.target.closest('button[data-do]');
    if (b) DO[b.dataset.do]();
  }
  el.addEventListener('click', click);
  panel.addEventListener('click', click);

  function lessons(title, which) {
    unlock();
    cover({ title, line: `with ${COACH.name}` }, () => begin(which));
  }
  function begin(lessons) {
    close();
    t = new Tutorial({
      name: me()?.name || 'You',
      coach: 'Coach',
      lessons,
      assist: save.settings.assist === '1',
      height: me()?.look.height,
    });
    turn();
    dress(0);
    dress(1, { ...COACH.look, play: 'allrounder' });
    hall.venue(CHAPTERS[0].venue);
  }
  // A new lesson: the same court goes on, except for the match at the end.
  function turn() {
    if (S.game !== t.game) enter(t.game, t.name, t.coach);
    show(true);
    $('hud').classList.toggle('match', t.lesson.id === 'match');
    drawn = '';
  }
  function end() {
    const basics = t.lessons === LESSONS;
    t = null;
    show(false);
    finish('done');
    menu();
    speaks(
      basics ? 'There. You can play' : 'Now you are dangerous',
      basics
        ? 'Remember: after every shot, back to the middle. The rest is practice. I also know three tricks, if you want them.'
        : 'Use them when they do not expect it. That is the whole idea.',
      `${btn('menu', 'Menu')}${basics ? btn('tricks', 'Three tricks') : ''}${btn('quick', 'Exhibition')}${btn('career', save.career ? 'Career' : 'Start a career', 'main')}`,
      'happy',
    );
  }

  function draw() {
    const l = t.lesson,
      hint = l.hint?.[way],
      text = t.wait !== null && t.note ? t.note : t.misses && hint ? hint : l.say[way],
      dots = Array.from({ length: l.need }, (_, i) => `<i class="${i < t.count ? 'on' : ''}"></i>`).join(''),
      html = `<img class="face" src="${portrait(COACH.look, t.wait !== null && t.ok ? 'happy' : 'neutral')}" alt=""><div><small>${t.at + 1}/${t.lessons.length} · ${l.title} <span>${dots}</span></small><p class="${t.wait !== null && t.note ? (t.ok ? 'good' : 'bad') : ''}">${text}</p></div>${btn('step', 'Skip')}`;
    if (html !== drawn) panel.innerHTML = drawn = html;
  }
  // The thumb that shows the movement, out of the way as soon as a real one is down.
  function demonstrate() {
    const { show: kind, keys } = t.lesson,
      busy = $('pads').querySelector(
        kind === 'roam' || kind === 'push' || kind === 'tap' || kind === 'load' ? '.left.on' : '.right.on',
      ),
      on = !!kind && !S.paused && t.wait === null && t.count === 0 && !busy;
    thumb.hidden = !on;
    if (!on) return;
    const cls = touchy ? kind : 'keys';
    if (thumb.className !== cls) thumb.className = cls;
    const label = touchy ? '' : keys;
    if (thumb.lastChild.textContent !== label) thumb.lastChild.textContent = label;
  }

  return {
    // The very first time: your player, then the lessons. Later only when asked for.
    welcome() {
      if (me()) return DO.ready();
      screen(
        `<h1>Welcome to Feather</h1><p>First, make your player: the face, the hair, the kit. Then a coach shows you how to play.</p><div class="acts">${btn('code', 'I have a backup code')}${btn('make', 'Make your player', 'main')}</div>`,
      );
    },
    get active() {
      return !!t || card;
    },
    event(e) {
      t?.event(e);
    },
    frame() {
      if (!t) return;
      S.replayDue = 0;
      const news = t.tick();
      if (news === 'done') return end();
      if (news === 'lesson') turn();
      draw();
      demonstrate();
      marker.visible = !!t.target && t.wait === null;
      if (t.target) {
        marker.position.set(t.target.x, 0.028, t.target.z);
        marker.scale.setScalar(t.target.r * (1 + 0.08 * Math.sin(performance.now() / 160)));
      }
      if (!S.paused && t.lesson.id !== 'match') $('call').textContent = ''; // the coach does the talking
      if (S.game.phase === 'over') $('choices').hidden = true;
    },
    again() {},
    quit() {
      finish('skipped');
      menu();
    },
    // the main menu is taking over
    leave() {
      t = null;
      card = false;
      el.hidden = true;
      show(false);
    },
  };
}
