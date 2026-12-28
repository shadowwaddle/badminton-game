// The glue between a career and the screen: shows what the career is waiting for, acts on the buttons, and runs matches and drills.
import * as THREE from 'three';
import { S, $, save, keep, touchy } from '../../state.js';
import { beforeCareer } from '../../safe.js';
import { scene, hall, dress, shuttle } from '../../stage.js';
import { unlock, sfx } from '../../audio.js';
import { Game } from '../../game.js';
import * as career from '../index.js';
import * as views from './views.js';
import { room } from './room.js';
import * as lab from './editor.js';
import { lookOf } from './html.js';
import { Coach } from './figure.js';
import { walkOn, finale, breather } from './scenes.js';
import { openMaker, me, setMe } from '../../maker.js';
import { randomLook } from '../../looks.js';
import { cover } from '../../loading.js';
import { button as clipButton } from '../../clip.js';
import '../career.css';

// The editor is only there while developing: a published game does not contain it.
const EDITOR = import.meta.env.DEV;
const short = name => name.split(' ')[0];

// enter: put a game on screen. menu: back to the main menu.
export function initCareer({ enter, menu }) {
  const el = $('career');
  let slot = 'career', // or 'lab', the editor's own career: the two never mix
    c = career.restore(save.career),
    live = null, // the match or drill on screen
    open = false, // career screens are up
    over = null; // a screen on top of the story: 'draw', 'room', 'reset' or 'edit'
  const ui = {
    tab: 'Stats',
    drop: null,
    swap: null,
    pick: null,
    stat: null,
    said: '',
    draft: null,
    place: null,
    room: 'Cups',
    cup: null,
  };

  const marker = new THREE.Mesh(
    new THREE.RingGeometry(0.8, 1, 40),
    new THREE.MeshBasicMaterial({ color: 0xecd3a1, transparent: true, opacity: 0.9, depthWrite: false }),
  );
  marker.rotation.x = -Math.PI / 2;
  marker.visible = false;
  marker.renderOrder = 3;
  scene.add(marker);
  const goal = document.createElement('div');
  goal.id = 'cr-goal';
  goal.hidden = true;
  $('hud').append(goal);

  // the coach at the side of the court, made when first needed
  let coach = null;
  function seat() {
    const { look } = career.coach(c);
    if (coach?.who === JSON.stringify(look)) return coach;
    coach?.dispose();
    return (coach = new Coach(scene, look));
  }
  const noCoach = () => {
    coach?.dispose();
    coach = null;
  };
  // A scene: its words go where the screens are, and a tap anywhere ends it.
  function film(make, done) {
    el.dataset.screen = 'film';
    el.className = 'cr-film';
    el.hidden = false;
    $('hud').hidden = $('menu').hidden = true;
    make({ words: html => (el.innerHTML = views.film(html)), done });
  }

  const store = () => {
    save[slot] = c;
    keep();
  };
  function dressUp(foe = 'nico', venue) {
    dress(0, career.playerLook(c));
    dress(1, { ...lookOf(c, foe), play: career.styleOf(c, foe) });
    hall.venue(venue ?? career.chapter(c).venue);
  }

  function render() {
    open = true;
    const item = c ? career.current(c) : null;
    if (item) store();
    let name, html;
    if (over === 'room') [name, html] = ['room', room(career.trophies.everyone(save.past, c), ui)];
    else if (!c) {
      const m = me();
      ui.draft ??= { name: m?.name ?? '', look: m?.look ?? randomLook() };
      [name, html] = ['new', views.create(ui, save.past)];
    } else if (EDITOR && over === 'edit' && slot === 'lab') [name, html] = ['edit', lab.panel(c, ui, !!save.career)];
    else if (over === 'reset') [name, html] = ['card', views.confirmReset(c)];
    else if (over === 'draw' && c.cup) [name, html] = ['draw', views.bracket(c, c.cup)];
    else if (over === 'swap' && career.canSwap(c)) [name, html] = ['cross', views.swap(c, ui)];
    else if (item.t === 'plan') [name, html] = ['hub', views.hub(c, ui)];
    else if (item.t === 'match') {
      const setup = career.matchSetup(c);
      store(); // someone met once is remembered
      dressUp(setup.id, setup.venue);
      [name, html] = career.between(c) ? ['break', views.interval(c, setup)] : ['match', views.prematch(c, setup)];
    } else
      [name, html] = {
        title: () => ['card', views.title(c)],
        event: () => ['event', views.event(c, item)],
        result: () => ['result', views.result(c, item.data, clipButton())],
        recap: () => ['card', views.recap(c)],
        trait: () => ['cross', views.trait(c, item)],
        crossroads: () => ['cross', views.crossroads(c)],
        ending: () => ['card', views.ending(c)],
      }[item.t]();
    S.stage = name === 'break' ? stageOf(career.fixture(c)) : null;
    if (name === 'break') {
      if (!S.scene) breather(seat());
    } else S.scene?.end();
    const same = el.dataset.screen === name,
      scrolls = same
        ? [...el.querySelectorAll('[class]')].filter(x => x.scrollTop).map(x => [x.className, x.scrollTop])
        : [];
    el.innerHTML = EDITOR && slot === 'lab' && c ? lab.rail(c, over) + html : html;
    el.dataset.screen = name;
    // a new page fades in; the same page with a change on it does not
    const turned = !same || el.hidden || /^(event|card|cross)$/.test(name);
    el.className = `cr-${name}${slot === 'lab' && c ? ' cr-lab' : ''}${turned ? ' fresh' : ''}`;
    el.hidden = false;
    for (const [cls, top] of scrolls) {
      const x = [...el.querySelectorAll('[class]')].find(n => n.className === cls);
      if (x) x.scrollTop = top;
    }
    if (!same) el.scrollTop = 0;
    $('menu').hidden = true;
  }
  // Out of a match (or from the main menu) to the career screens.
  let last = null, // the setup of the match that was on screen
    moving = false; // between a match and the screens: everybody stays dressed, and the hall stays up
  function backstage() {
    moving = true;
    menu();
    moving = false;
  }
  function visit() {
    backstage();
    if (c) dressUp();
    render();
  }
  // A final that is over has a moment of its own.
  function curtain() {
    const item = career.current(c),
      { data } = item;
    if (item.t !== 'result' || data.level < 2) return visit();
    const words = views.finalWords(c, data);
    store();
    backstage();
    dressUp(data.foe, last?.venue);
    if (last) S.stage = stageOf(last);
    sfx.crowd(data.won ? 'won' : 'lost', 1, data.won);
    film(on => finale(data.won, data.champion, words, on), visit);
  }
  function next() {
    career.advance(c);
    ui.pick = ui.stat = null;
    ui.said = '';
    ui.tab = 'Stats';
    store();
    render();
  }

  function doActivity(id, opt) {
    const said = career.act(c, id, opt);
    ui.pick = ui.stat = null;
    ui.said = said ?? '';
    store();
    render();
  }

  const DO = {
    // new careers, and a new look whenever you like
    design() {
      if (!c) readName();
      const from = c ? { name: c.name, look: c.look } : ui.draft;
      el.hidden = true;
      openMaker(from, {
        named: !c,
        career: true,
        fixed: !!c && career.grown(c),
        done(m) {
          if (c) {
            c.look = m.look;
            store();
            dressUp();
          } else Object.assign(ui.draft, m);
          render();
        },
        cancel() {
          if (c) dressUp();
          render();
        },
      });
      return false;
    },
    trait(b) {
      if (!career.takeTrait(c, b.dataset.key)) return;
      ui.said = `${career.TRAITS[b.dataset.key].name}. Remember it when you choose your shots.`;
      store();
      dressUp();
    },
    drop(b) {
      const stat = b.dataset.key;
      if (ui.drop !== stat) return void (ui.drop = stat); // asks once more
      ui.drop = null;
      if (career.drop(c, stat)) store();
    },
    swap() {
      over = 'swap';
      ui.swap = null;
    },
    giveUp: b => void (ui.swap = b.dataset.key),
    swapFor(b) {
      if (career.swapTrait(c, ui.swap, b.dataset.key)) {
        store();
        dressUp();
      }
      over = ui.swap = null;
    },
    start() {
      readName();
      cover({ title: 'Career', line: ui.draft.name || 'You' }, () => (DO.found(), render()));
      return false;
    },
    found() {
      c = career.newCareer({ ...ui.draft, name: ui.draft.name || 'You' });
      if (slot === 'career' && !me()) setMe(ui.draft); // the same face in quick matches, unless there is one already
      ui.draft = null;
      store();
      dressUp();
    },
    menu: () => (menu(), false),
    next: () => (next(), false),
    close: () => void (over = null),
    draw: () => void (over = 'draw'),
    room() {
      if (!c) readName();
      over = 'room';
      ui.room = 'Cups';
      ui.cup = null;
    },
    wall: b => void ((ui.room = b.dataset.key), (ui.cup = null)),
    cup: b => void (ui.cup = b.dataset.key),
    reset: () => void (over = 'reset'),
    wipe() {
      if (slot === 'career') save.past = career.trophies.remember(save.past, c);
      c = null;
      over = null;
      store();
    },
    tab(b) {
      ui.tab = b.dataset.key;
      ui.drop = null;
      // read once they have been looked at
      if (ui.tab !== 'Phone') for (const m of c.feed) m.new = false;
    },
    help(b) {
      ui.said = `${b.dataset.key}: ${views.HELP[b.dataset.key]}`;
      ui.pick = ui.stat = null;
    },
    act(b) {
      const id = b.dataset.key;
      if (id === 'train' || id === 'lesson') ui.pick = id;
      else return (doActivity(id), false);
    },
    back() {
      if (ui.stat) ui.stat = null;
      else ui.pick = null;
    },
    stat(b) {
      ui.stat = b.dataset.key;
    },
    skip: () => (doActivity(ui.pick, { stat: ui.stat }), false),
    drill() {
      unlock();
      cover({ title: 'Practice', line: career.coach(c).name }, drill);
      return false;
    },
    buy(b) {
      if (career.buy(c, b.dataset.key)) store();
    },
    gear(b) {
      if (career.gear.take(c, b.dataset.kind, b.dataset.key)) {
        store();
        dressUp();
      }
    },
    wear(b) {
      if (career.extras.wear(c, b.dataset.kind, b.dataset.key)) {
        store();
        dressUp();
      }
    },
    gym() {
      if (career.extras.buildGym(c)) store();
    },
    team() {
      if (career.extras.hirePhysio(c, !c.extras.physio)) store();
    },
    sign(b) {
      if (career.gear.sign(c, b.dataset.key)) {
        store();
        dressUp();
      }
    },
    hire(b) {
      if (career.hire(c, b.dataset.key)) {
        ui.said = `${career.coach(c).name}: "${career.coach(c).hello}"`;
        store();
      }
    },
    choose(b) {
      career.decide(c, career.current(c).id, +b.dataset.i);
      store();
    },
    answer(b) {
      if (career.talk.answer(c, career.matchSetup(c), b.dataset.key)) store();
    },
    tactic(b) {
      if (career.setTactic(c, b.dataset.key)) store();
    },
    diff(b) {
      if (!c) ui.draft.diff = b.dataset.key;
      else if (career.setDiff(c, b.dataset.key)) store();
    },
    path(b) {
      if (career.takePath(c, b.dataset.key)) {
        store();
        dressUp();
      }
    },
    play: () => (play(), false),
    ...(EDITOR &&
      lab.actions({
        ui,
        get: () => c,
        copy() {
          c = career.restore(JSON.parse(JSON.stringify(save.career))) ?? c;
        },
        fresh() {
          c = career.newCareer({ name: 'Tester' });
        },
        show(what) {
          over = what;
          ui.pick = ui.stat = null;
          ui.said = '';
          store();
          dressUp();
        },
      })),
  };
  // won or lost from the editor, with the ending that a final has
  if (EDITOR)
    DO.settle = b => {
      last = career.matchSetup(c);
      career.editor.settle(c, !!b.dataset.won);
      store();
      curtain();
      return false;
    };
  const readName = () => ($('cr-name') ? (ui.draft.name = $('cr-name').value) : null);
  el.addEventListener('click', e => {
    if (S.scene && !S.scene.calm) return S.scene.end();
    const b = e.target.closest('button[data-do]');
    if (!b || b.disabled) return;
    if (DO[b.dataset.do](b) !== false) render();
  });
  el.addEventListener('input', e => {
    if (e.target.id === 'cr-name') ui.draft.name = e.target.value;
    if (EDITOR && slot === 'lab' && e.target.dataset.edit) lab.slide(c, e.target);
  });

  function begin(game, them, extra) {
    unlock();
    el.hidden = true;
    open = false;
    over = null;
    enter(game, short(c.name), them);
    live = extra;
    last = extra.setup ?? null;
    live.game = game;
    $('hud').classList.toggle('drill', !!extra.drill);
  }
  function play() {
    // left twice already: this one is gone
    if (career.startsUsed(c) >= career.STARTS && career.walkover(c, career.matchSetup(c))) {
      store();
      return render();
    }
    const setup = career.matchSetup(c),
      walk = career.stake.walkFor(c, setup),
      card = { names: [short(c.name), setup.foe.short], line: [setup.title, setup.round].filter(Boolean).join(', ') };
    unlock();
    if (!walk) return void cover(career.between(c) ? {} : card, court);
    cover(card, () => {
      store();
      S.stage = stageOf(setup);
      sfx.crowd('point', 0.5 + setup.level * 0.2);
      film(on => walkOn(views.walkWords(c, setup), { ...walk, ...on }), court);
    });
  }
  const stageOf = ({ venue, level }) => ({ crowd: venue.crowd, importance: level, kind: venue.kind });
  function court() {
    career.startMatch(c);
    store();
    const setup = career.matchSetup(c),
      game = career.carryOn(new Game({ ...setup.options, assist: save.settings.assist === '1' }), setup.games);
    S.scene?.end();
    begin(game, setup.foe.short, { setup, tally: { ...career.newTally(), ...career.progress(c).tally } });
    dressUp(setup.id, setup.venue);
    S.stage = stageOf(setup);
    seat();
  }
  function drill() {
    const stat = ui.stat,
      d = new career.Drill(career.DRILL_FOR[stat], career.effective(c).stats, {
        name: c.name,
        traits: c.traits,
        height: c.look.height,
      });
    d.game.assist = save.settings.assist === '1';
    begin(d.game, 'Feeder', { drill: d, stat });
    dressUp(c.coach);
  }
  function endScreen(show, wait) {
    live.show = show;
    live.due = performance.now() + wait;
  }

  function openSlot(name) {
    slot = name;
    c = career.restore(save[slot]);
    over = null;
    ui.pick = ui.stat = ui.draft = ui.place = null;
    ui.said = '';
    ui.tab = 'Stats';
  }
  $('careerBtn').onclick = () =>
    beforeCareer(() =>
      cover({}, () => {
        openSlot('career');
        visit();
      }),
    );
  if (EDITOR) $('labBtn').hidden = false;
  else $('labBtn').remove();
  if (EDITOR)
    $('labBtn').onclick = () => {
      openSlot('lab');
      c ??= career.restore(JSON.parse(JSON.stringify(save.career))) ?? career.newCareer({ name: 'Tester' });
      over = 'edit';
      store();
      visit();
    };

  return {
    get active() {
      return !!live || open;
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
      if (e.type === 'point') coach?.react(e.winner === 0, live.setup.level, e.clean && e.shots >= 8);
      if (e.type === 'game') {
        // saved now: a finished game stays finished, whatever happens next
        career.finishGame(c, e.score, live.tally);
        store();
        S.replayDue = 0;
        endScreen(visit, 2600);
      } else if (e.type === 'match') {
        // paid for now: closing the page from here loses nothing
        const { setup } = live,
          games = [...setup.games, e.score];
        career.finishMatch(c, setup, {
          won: e.winner === 0,
          score: setup.win > 1 ? career.gamesWon(games) : e.score,
          games: setup.win > 1 ? games : [],
          tally: live.tally,
        });
        store();
        endScreen(curtain, 1800);
      }
    },
    // once a frame, after everything else has written to the screen
    frame() {
      if (!live) {
        goal.hidden = true;
        return;
      }
      const d = live.drill;
      goal.hidden = !!d;
      if (d) {
        const done = d.tick();
        S.replayDue = 0;
        marker.visible = !d.done;
        marker.scale.setScalar(d.spec.radius);
        marker.position.set(d.target.x, 0.028, d.target.z);
        const count = `${d.spec.title} ${d.fed}/${d.spec.feeds} · ${d.hits} good`;
        if ($('rally').textContent !== count) $('rally').textContent = count;
        if (!S.paused) {
          const tip =
            d.note ||
            (d.fed === 1 && d.game.shots < 2 ? `<small class="tip">${d.spec.tip[touchy ? 0 : 1]}</small>` : '');
          if ($('call').innerHTML !== tip) $('call').innerHTML = tip;
        }
        if (done && !live.show) {
          const { stat } = live,
            score = d.score,
            hits = `${d.hits} of ${d.spec.feeds}`;
          const said = career.act(c, 'train', { stat, drill: score });
          ui.pick = ui.stat = null;
          ui.said = `${d.spec.title}: ${hits} good. ${said ?? ''}`;
          store();
          endScreen(visit, 900);
        }
      } else {
        const now = performance.now();
        if (!S.paused) coach?.update(Math.min(0.1, (now - (live.seen ?? now)) / 1000), shuttle.g.position);
        live.seen = now;
        const g = live.setup.goal,
          n = career.goalProgress(g, live.tally),
          text = `${g.label} <b>${n}/${g.n}</b>`;
        if (goal.innerHTML !== text) goal.innerHTML = text;
        goal.className = (g.kind === 'tidy' ? n > g.n : n >= g.n) ? (g.kind === 'tidy' ? 'lost' : 'met') : '';
      }
      if (live.show) {
        $('choices').hidden = true;
        if (performance.now() >= live.due) this.again();
      }
    },
    // "play again" pressed when a career match has ended
    again() {
      const show = live?.show;
      if (!show) return;
      live = null;
      marker.visible = false;
      S.replay = null;
      S.replayDue = 0;
      $('hud').hidden = true;
      show();
    },
    // left part way. A drill counts as far as it got; a match can be begun again once, and after that it is lost.
    quit() {
      if (live?.drill && !live.show) {
        const said = career.act(c, 'train', { stat: live.stat, drill: live.drill.score });
        ui.pick = ui.stat = null;
        ui.said = `Left early. ${said ?? ''}`;
        store();
      } else if (live?.setup && !live.show && career.walkover(c, live.setup)) store();
      live = null;
      visit();
    },
    // the main menu is taking over
    leave() {
      live = null;
      S.stage = null;
      if (moving) return; // only as far as the career screens
      S.scene?.end();
      noCoach();
      open = false;
      el.hidden = true;
      marker.visible = false;
      goal.hidden = true;
      $('hud').classList.remove('drill');
      dress(0);
      dress(1);
      hall.venue();
    },
  };
}
