// Career screens, and the glue between a career and the match on screen. The rules of the career are in career.js.
import * as THREE from 'three';
import { S, $, save, keep, touchy } from './state.js';
import { scene, hall, dress } from './stage.js';
import { unlock } from './audio.js';
import { Game } from './game.js';
import { STATS } from './stats.js';
import * as career from './career.js';
import './career.css';

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`),
  hex = n => `#${n.toString(16).padStart(6, '0')}`,
  // what goes on the scoreboard and the back of the shirt
  short = name => name.replace(/^Captain /, '').split(' ')[0];

// enter: put a game on screen. menu: back to the main menu.
export function initCareer({ enter, menu }) {
  const el = $('career');
  let c = career.restore(save.career),
    live = null, // the match or drill on screen
    screen = null; // what this module is showing

  const marker = new THREE.Mesh(
    new THREE.RingGeometry(career.DRILL.radius - 0.09, career.DRILL.radius, 40),
    new THREE.MeshBasicMaterial({ color: 0xffc94d, transparent: true, opacity: 0.9, depthWrite: false }),
  );
  marker.rotation.x = -Math.PI / 2;
  marker.visible = false;
  marker.renderOrder = 3;
  scene.add(marker);

  const store = () => {
    save.career = c;
    keep();
  };
  function dressUp() {
    const rival = career.nextRival(c),
      kit = career.KITS[c.kit];
    dress(0, {
      shirt: kit.shirt,
      dark: kit.dark,
      shorts: kit.shorts,
      name: short(c.name).toUpperCase().slice(0, 9),
    });
    dress(1, { ...rival.look, name: short(rival.name).toUpperCase() });
    hall.venue(career.STAGES[c.stage].venue);
  }
  function show(name, html) {
    screen = name;
    el.innerHTML = html;
    el.className = `cr-${name}`;
    el.hidden = false;
    $('menu').hidden = true;
  }
  // Out of a match (or from the main menu) to a career screen.
  function visit(to) {
    menu();
    if (c) dressUp();
    to();
  }

  function create() {
    let kit = 'blue';
    show(
      'new',
      `<div class="cr-panel cr-box"><h2>New career</h2>
      <p>Start in the school hall. Win, earn coins, buy stats and work up to the world tour.</p>
      <label>Your name <input id="cr-name" maxlength="12" autocomplete="off" enterkeyhint="done" placeholder="You"></label>
      <div class="cr-kits" role="group" aria-label="Kit colour">${Object.entries(career.KITS)
        .map(
          ([id, k]) =>
            `<button data-kit="${id}" class="${id === kit ? 'on' : ''}" style="--kit:${hex(k.shirt)}" aria-label="${k.label}"></button>`,
        )
        .join('')}</div>
      <div class="cr-row"><button data-do="menu">Back</button><button data-do="start" class="cr-main">Start</button></div></div>`,
    );
    el.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.kit) {
        kit = b.dataset.kit;
        for (const o of el.querySelectorAll('[data-kit]')) o.classList.toggle('on', o === b);
      } else if (b.dataset.do === 'start') {
        c = career.newCareer({ name: $('cr-name').value, kit });
        store();
        dressUp();
        home();
      } else menu();
    };
  }

  const bar = (n, extra = '') => `<i class="cr-bar ${extra}" style="--n:${n}"></i>`;
  function home() {
    const s = career.STAGES[c.stage],
      rival = career.nextRival(c),
      style = career.STYLES[rival.style],
      scroll = el.querySelector('.cr-stats')?.scrollTop ?? 0;
    const where = c.champion
      ? 'World champion'
      : rival.final
        ? `${s.name} final`
        : `${s.name}, match ${c.match + 1} of ${s.rivals.length}`;
    show(
      'home',
      `<header>
        <button data-do="menu">Menu</button>
        <div class="cr-title"><h2>${esc(c.name)}</h2><span>${where}</span></div>
        <ol class="cr-ladder" aria-label="Stage ${c.stage + 1} of ${career.STAGES.length}">${career.STAGES.map(
          (_, i) => `<li class="${i < c.stage || c.champion ? 'done' : i === c.stage ? 'now' : ''}"></li>`,
        ).join('')}</ol>
        <b class="cr-coins">${c.coins} coins</b>
      </header>
      <section class="cr-panel cr-rival">
        <div class="cr-who" style="--kit:${hex(rival.look.shirt)}">
          <small>${rival.final ? 'The final' : 'Next rival'}, first to ${s.target}</small>
          <h3>${esc(rival.name)}</h3>
          <p><em>${style.label}.</em> ${style.note}</p>
        </div>
        <ul class="cr-mini">${Object.entries(STATS)
          .map(([k, label]) => `<li><span>${label}</span>${bar(rival.stats[k], 'foe')}<b>${rival.stats[k]}</b></li>`)
          .join('')}</ul>
        <div class="cr-row"><button data-do="drill">Smash drill</button><button data-do="play" class="cr-main">Play</button></div>
      </section>
      <section class="cr-panel cr-stats">
        ${Object.entries(STATS)
          .map(([k, label]) => {
            const n = c.stats[k],
              cost = career.price(n);
            return `<div class="cr-stat"><span>${label}</span>${bar(n)}<b>${n}</b>
            <button data-buy="${k}" ${cost === null || c.coins < cost ? 'disabled' : ''} aria-label="Buy ${label}">${cost === null ? 'Max' : `+ ${cost}`}</button></div>`;
          })
          .join('')}
        <footer><span>Won ${c.won} of ${c.played}</span><button data-do="reset">Start over</button></footer>
      </section>`,
    );
    el.querySelector('.cr-stats').scrollTop = scroll;
    el.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.buy) {
        if (career.buy(c, b.dataset.buy)) {
          store();
          home();
        }
      } else if (b.dataset.do === 'play') play();
      else if (b.dataset.do === 'drill') drill();
      else if (b.dataset.do === 'reset') confirmReset();
      else menu();
    };
  }

  function confirmReset() {
    show(
      'confirm',
      `<div class="cr-panel cr-box"><h2>Start over?</h2>
      <p>${esc(c.name)}'s career, ${c.coins} coins and every stat bought will be gone for good.</p>
      <div class="cr-row"><button data-do="no" class="cr-main">Keep my career</button><button data-do="yes">Delete it</button></div></div>`,
    );
    el.onclick = e => {
      const action = e.target.closest('button')?.dataset.do;
      if (action === 'no') home();
      else if (action === 'yes') {
        c = null;
        store();
        visit(create);
      }
    };
  }

  function begin(next) {
    unlock();
    el.hidden = true;
    screen = null;
    enter(next.game, short(next.me), short(next.foe));
    dressUp();
    live = next;
    $('hud').classList.toggle('drill', !!next.drill);
  }
  function play() {
    const { options, rival } = career.matchSetup(c),
      game = new Game({ ...options, assist: save.settings.assist === '1' });
    begin({ game, me: c.name, foe: rival.name, tally: career.newTally() });
  }
  function drill() {
    const d = new career.SmashDrill(c);
    d.game.assist = save.settings.assist === '1';
    begin({ game: d.game, drill: d, me: c.name, foe: 'Feeder' });
  }

  function result(title, lines, total, note) {
    show(
      'result',
      `<div class="cr-panel cr-box"><h2>${title}</h2>
      <ul class="cr-lines">${lines
        .map((l, i) => `<li style="--i:${i}"><span>${esc(l.label)}</span><b>+${l.coins}</b></li>`)
        .join('')}<li class="cr-total"><span>Coins earned</span><b>${total}</b></li></ul>
      ${note ? `<p>${note}</p>` : ''}
      <div class="cr-row"><button data-do="on" class="cr-main">Continue</button></div></div>`,
    );
    el.onclick = e => {
      if (e.target.closest('button')) visit(home);
    };
  }

  function matchOver(winner) {
    const won = winner === 0,
      [a, b] = live.final,
      foe = live.foe,
      stage = c.stage,
      paid = career.finishMatch(c, { won, ...live.tally });
    store(); // paid for now: closing the page from here loses nothing
    const note = paid.champion
      ? 'You are the champion of the world tour.'
      : paid.stageUp
        ? `${career.STAGES[stage].name} title! Next stop: ${career.STAGES[c.stage].name}.`
        : won
          ? `Next: ${esc(career.nextRival(c).name)}.`
          : 'Spend your coins and have another go.';
    live.show = () =>
      result(`${won ? 'You win' : `${esc(short(foe))} wins`} <small>${a} – ${b}</small>`, paid.lines, paid.total, note);
    live.due = performance.now() + 1800;
  }

  $('careerBtn').onclick = () => visit(c ? home : create);

  return {
    get active() {
      return !!live || !!screen;
    },
    // every event of the match on screen
    event(e) {
      if (!live || live.show) return;
      if (live.drill) {
        live.drill.event(e);
        S.replayDue = 0;
        return;
      }
      career.tally(live.tally, e, live.game);
      if (e.type === 'match') {
        live.final = e.score;
        matchOver(e.winner);
      }
    },
    // once a frame, after everything else has written to the screen
    frame() {
      if (!live) return;
      const d = live.drill;
      if (d) {
        const over = d.tick();
        S.replayDue = 0;
        marker.visible = !d.done;
        marker.position.set(d.target.x, 0.028, d.target.z);
        const count = `Feed ${d.fed}/${career.DRILL.feeds} · ${d.hits} on target`;
        if ($('rally').textContent !== count) $('rally').textContent = count;
        if (!S.paused) {
          const tip =
            d.note ||
            (d.fed === 1 && d.game.shots < 2
              ? `<small>${touchy ? 'Drag down to smash. Lean left or right to aim at the ring.' : 'Smash with →. Hold A or D while you swing to aim at the ring.'}</small>`
              : '');
          if ($('call').innerHTML !== tip) $('call').innerHTML = tip;
        }
        if (over) {
          c.coins += d.coins;
          store();
          live.show = () =>
            result('Smash drill', [{ label: `On target ${d.hits} of ${career.DRILL.feeds}`, coins: d.coins }], d.coins);
          live.due = performance.now() + 300;
        }
      }
      if (live.show) {
        $('choices').hidden = true;
        if (performance.now() >= live.due) this.again();
      }
    },
    // "play again" pressed when a career match has ended
    again() {
      const next = live?.show;
      if (!next) return;
      live = null;
      marker.visible = false;
      S.replay = null;
      S.replayDue = 0;
      $('hud').hidden = true;
      next();
    },
    // left a match part way: no result
    quit() {
      visit(home);
    },
    // the main menu is taking over
    leave() {
      live = null;
      screen = null;
      el.hidden = true;
      marker.visible = false;
      $('hud').classList.remove('drill');
      dress(0);
      dress(1);
      hall.venue();
    },
  };
}
