// The screens around an online match, and the glue to the match loop. Loaded only when somebody asks for it.
import { S, $, save } from '../state.js';
import { hall, dress } from '../stage.js';
import { button as clipButton } from '../clip.js';
import { unlock } from '../audio.js';
import { portrait } from '../portrait.js';
import { Session } from './session.js';
import { wait, visit } from './peer.js';
import { newCode, cleanCode, cleanName, CODE, NAME, EMOTES } from './protocol.js';
import { STYLES, statsOf } from './styles.js';
import { STATS } from '../stats.js';
import { heightOf, reachOf } from '../heights.js';
import { fullLook, cleanLook } from './look.js';
import { randomLook } from '../looks.js';
import { openMaker, shutMaker, me, setMe } from '../maker.js';
import './online.css';

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`),
  btn = (act, label, cls = '', more = '') => `<button data-do="${act}" class="${cls}" ${more}>${label}</button>`,
  face = (look, mood = 'happy') => `<img class="face" src="${portrait(look, mood)}" alt="">`;
const TROUBLE = {
  nobody: ['No game with that code', 'Check the code, and ask your friend to keep the game open on their screen.'],
  blocked: [
    'The phones cannot reach each other',
    'One of the networks blocks direct connections. Try the same Wi-Fi, or switch one of you to mobile data.',
  ],
  offline: ['No connection', 'The meeting point did not answer. Check your internet and try again.'],
  taken: ['No free code', 'Please try again.'],
  old: ['This browser cannot do it', 'Playing a friend needs a newer browser.'],
  full: ['That game is full', 'Two people are already playing there. Ask your friend for a new code.'],
  version: ['Different versions', 'One of you has an older version of the game. Reload the page on both phones.'],
  late: ['You were away too long', 'The match has ended.'],
};

// A small save of its own: an online match never reads or writes the career.
const KEY = 'feather-online';
// Name and look are those of "My player" in the menu; the rest is remembered here.
const mine = { name: '', style: 'allrounder', target: 11, look: randomLook() };
try {
  const old = JSON.parse(localStorage.getItem(KEY));
  if (Object.hasOwn(STYLES, old?.style)) mine.style = old.style;
  if (old?.target === 21) mine.target = 21;
} catch {}
const whoAmI = () => {
  const m = me();
  if (m) Object.assign(mine, { name: m.name ?? '', look: cleanLook(m.look) });
};
const remember = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ style: mine.style, target: mine.target }));
  } catch {}
};

// enter: put a game on screen. menu: back to the main menu.
export function initOnline({ enter, menu }) {
  const el = $('online'),
    banner = document.createElement('div'),
    chat = document.createElement('div');
  banner.id = 'on-banner';
  banner.className = 'toast';
  chat.id = 'on-chat';
  chat.innerHTML = EMOTES.map((t, i) => btn('emote', t, '', `data-i="${i}"`)).join('');
  $('hud').append(banner, chat);
  banner.hidden = chat.hidden = true;

  let screen = null, // 'home', 'busy', 'lobby', 'look', 'result', 'trouble', or null in a match
    session = null,
    line = null, // the open connection, to close when we leave
    code = '',
    typed = '',
    trouble = null,
    said = '',
    back = 'home', // where the look screen returns to
    showAt = 0,
    bubble = null,
    turn = 0, // leaving makes everything still on its way stale
    staying = false;

  const lookNow = () => fullLook(mine.look, { name: mine.name, style: mine.style }),
    clash = () => session?.peer?.look.shirt === mine.look.shirt,
    theirLook = () =>
      fullLook(session.peer.look, {
        name: session.peer.name,
        style: session.peer.style,
        clash: clash(),
      });

  const VIEWS = {
    home: () => `
      <header class="head">${btn('menu', 'Back', 'back')}<div><h1>Play a friend</h1></div></header>
      <div class="on-two">
        <section class="pane">${face(lookNow())}
          <label>Your name<input id="on-name" class="field" maxlength="${NAME}" autocomplete="off" enterkeyhint="done" placeholder="Player" value="${esc(mine.name)}"></label>
          ${btn('look', 'Change look')}</section>
        <section class="pane on-go">
          ${btn('create', 'Create game', 'main')}
          <p>or type your friend's code</p>
          <div class="on-row"><input id="on-code" class="field" maxlength="${CODE + 3}" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="CODE" aria-label="Code" value="${esc(typed)}">${btn('join', 'Join')}</div>
        </section>
      </div>
      <p class="note">Just for fun: evenly matched players, and nothing here touches your career. Your phones talk to each other directly.</p>`,
    busy: () =>
      `<div class="dialog on-card on-busy"><h1>${said}</h1><p>This takes a few seconds.</p>${btn('home', 'Cancel')}</div>`,
    trouble: () =>
      `<div class="dialog on-card"><h1>${esc(trouble[0])}</h1><p>${esc(trouble[1])}</p><div class="on-row">${btn('menu', 'Menu')}${btn('home', 'Try again', 'main')}</div></div>`,
    lobby() {
      const s = session,
        p = s.peer,
        tall = heightOf(mine.look.height),
        stats = Object.fromEntries(Object.entries(statsOf(mine.style)).map(([k, v]) => [k, v + (tall.stats[k] ?? 0)])),
        gone = p && !s.wire.link,
        person = (look, name, style, ready) =>
          `${face(look, ready ? 'happy' : 'neutral')}<div><h2>${esc(name)}</h2><p>${STYLES[style].label}, ${heightOf(look.height).cm} cm</p><b class="${ready ? 'on' : ''}">${ready ? 'Ready' : 'Choosing'}</b></div>`;
      return `
      <header class="head">${btn('home', 'Leave', 'back')}<div><h1>${p ? 'Get ready' : 'Your game'}</h1></div><small>Code <b class="score">${code}</b></small></header>
      <div class="on-two">
        <section class="pane">${person(lookNow(), s.me.name, mine.style, s.waiting)}${btn('look', 'Change look')}</section>
        ${
          p
            ? `<section class="pane">${person(theirLook(), p.name, p.style, s.asked)}${gone ? '<em>Reconnecting</em>' : ''}</section>`
            : `<section class="pane on-code"><div><strong>${code}</strong><p>${said || 'Send this code to your friend.'}</p></div><div class="on-ways">${navigator.share ? btn('share', 'Share') : ''}${btn('copy', 'Copy link')}</div></section>`
        }
      </div>
      <div class="seg on-pick" role="group" aria-label="Style">${Object.entries(STYLES)
        .map(([id, x]) => btn('style', x.label, id === mine.style ? 'on' : '', `data-id="${id}"`))
        .join('')}</div>
      <div class="on-stats"><p>${STYLES[mine.style].note} ${tall.name}, ${tall.cm} cm: ${tall.tag}</p>${Object.entries(
        STATS,
      )
        .map(
          ([k, l]) =>
            `<span class="${stats[k] > 6 ? 'good' : stats[k] < 6 ? 'bad' : ''}">${l} <b>${stats[k]}</b></span>`,
        )
        .join(
          '',
        )}<span class="${reachOf(mine.look.height) > 6 ? 'good' : reachOf(mine.look.height) < 6 ? 'bad' : ''}">Reach <b>${reachOf(mine.look.height)}</b></span></div>
      <footer>
        <div class="seg on-pick" role="group" aria-label="Game length">${[11, 21]
          .map(n => btn('target', `To ${n}`, s.target === n ? 'on' : '', `data-n="${n}" ${s.host ? '' : 'disabled'}`))
          .join('')}</div>
        <small>${s.host ? 'Best of three games' : `${esc(p?.name ?? 'Your friend')} picks the length`}</small>
        ${p ? btn('ready', s.waiting ? 'Not ready' : 'Ready', s.waiting ? '' : 'main') : '<em>Waiting for your friend</em>'}
      </footer>`;
    },
    result() {
      const g = session.game,
        p = session.peer,
        ended = session.over,
        won = ended ? null : g.wonBy === 0;
      return `<div class="dialog on-card">
        <h1>${ended ? `${esc(p?.name ?? 'Your friend')} left` : won ? 'You win' : `${esc(p.name)} wins`}</h1>
        <div class="on-vs">${face(lookNow(), won === false ? 'sad' : 'happy')}<strong class="score">${g.games[0]} – ${g.games[1]}</strong>${face(theirLook(), won ? 'sad' : 'happy')}</div>
        <p>${ended ? (g.phase === 'over' ? 'Good game.' : 'The match is yours.') : `Last game ${g.score[0]} – ${g.score[1]}`}</p>
        ${
          ended
            ? `<div class="on-row">${clipButton()}${btn('menu', 'Menu', 'main')}</div>`
            : `<div class="on-row">${btn('home', 'Leave')}${clipButton()}${btn('lobby', 'Change style')}${btn('ready', session.waiting ? `Waiting for ${esc(p.name)}` : 'Rematch', 'main', session.waiting ? 'disabled' : '')}</div>
        <p class="note">${session.asked ? `${esc(p.name)} wants a rematch.` : said}</p>
        <div class="on-row on-say">${chat.innerHTML}</div>`
        }</div>`;
    },
  };

  let drawn = '';
  function render(force = false) {
    if (!screen || !VIEWS[screen]) return;
    const html = VIEWS[screen]();
    if (!force && html === drawn) return;
    drawn = html;
    const focus = document.activeElement?.id,
      caret = document.activeElement?.selectionStart;
    el.className = el.dataset.screen === screen && !el.hidden ? '' : 'fresh';
    el.innerHTML = html;
    el.dataset.screen = screen;
    el.hidden = false;
    $('menu').hidden = true;
    if (/^on-(name|code)$/.test(focus) && $(focus)) {
      $(focus).focus();
      $(focus).setSelectionRange(caret, caret);
    }
  }
  function show(name) {
    if (screen === 'look' && name !== 'look') shutMaker();
    screen = name;
    if (name !== 'lobby') said = name === 'busy' ? said : '';
    if (!name || name === 'look') el.hidden = true;
    render(true);
  }
  // Behind the lobby: the two of them, already dressed.
  function dressUp() {
    if (screen === 'look') return; // the character maker dresses the player itself
    dress(0, lookNow());
    dress(1, session?.peer ? theirLook() : null);
    hall.venue({ kind: 'college' });
  }
  // Out of the match picture, without leaving the friend.
  function stay() {
    staying = true;
    menu();
    staying = false;
    dressUp();
  }
  function hangUp() {
    turn++;
    session?.leave();
    session = null;
    const l = line;
    line = null;
    if (l) setTimeout(l.close, 800); // let the goodbye out
  }
  function fail(why) {
    trouble = TROUBLE[why] ?? TROUBLE.offline;
    hangUp();
    show('trouble');
  }

  function meet(host, dial) {
    const s = (session = new Session({ host, dial, me: mine, target: mine.target }));
    s.onChange = () => {
      if (s !== session) return;
      if (s.over) return ended(s);
      if (screen === 'lobby' || screen === 'result') render();
      if (screen === 'busy' && s.peer) show('lobby');
      if (!S.game.live) dressUp();
    };
    s.onStart = game => {
      unlock();
      game.assist = save.settings.assist === '1';
      show(null);
      dressUp();
      enter(game, s.me.name, s.peer.name);
      showAt = 0;
    };
    s.onEmote = text => pop(`${s.peer?.name}: ${text}`);
    s.hide(document.hidden);
    return s;
  }
  function ended(s) {
    if (s.over === 'me') return;
    if (s.game && s.over !== 'late') {
      // the last score stays on screen with the news
      const g = s.game;
      if (S.game === g) stay();
      session = s;
      show('result');
      const l = line;
      line = null;
      if (l) setTimeout(l.close, 800);
      return;
    }
    if (S.game.live) stay();
    if (s.over === 'left' || s.over === 'gone') {
      trouble = [`${s.peer?.name ?? 'Your friend'} left`, 'The game is closed. You can make a new one.'];
      hangUp();
      show('trouble');
    } else fail(s.over);
  }
  async function create() {
    hangUp();
    const now = turn;
    said = 'Making a game';
    show('busy');
    for (let i = 0; ; i++) {
      code = newCode();
      try {
        const l = await wait(code, link => (now === turn && session ? session.link(link) : link.close()));
        if (now !== turn) return l.close();
        line = l;
        meet(true);
        said = '';
        return show('lobby');
      } catch (e) {
        if (now !== turn) return;
        if (e.why !== 'taken' || i > 3) return fail(e.why);
      }
    }
  }
  async function join() {
    typed = cleanCode($('on-code')?.value ?? typed);
    if (typed.length !== CODE) {
      $('on-code')?.focus();
      $('on-code')?.classList.add('bad');
      return;
    }
    hangUp();
    const now = turn;
    code = typed;
    said = 'Looking for your friend';
    show('busy');
    try {
      const l = await visit(code);
      if (now !== turn) return l.close();
      line = l;
      // The host may be in another app just now, sending the code: keep trying for a while.
      for (const until = performance.now() + 8000; ;) {
        try {
          const link = await l.dial();
          if (now !== turn) return link.close();
          meet(false, l.dial).link(link);
          break;
        } catch (e) {
          if (now !== turn) return;
          if (e.why !== 'nobody' || performance.now() > until) throw e;
          await new Promise(r => setTimeout(r, 2000));
        }
      }
      // Connected, but nobody says hello.
      setTimeout(() => {
        if (now === turn && screen === 'busy') fail('blocked');
      }, 9000);
    } catch (e) {
      if (now === turn) fail(e.why);
    }
  }

  function pop(text) {
    clearTimeout(bubble);
    if (screen === 'result') {
      said = esc(text);
      render();
    }
    let b = $('on-bubble');
    if (!b) {
      b = document.createElement('div');
      b.id = 'on-bubble';
      b.className = 'toast';
      $('hud').append(b);
    }
    b.textContent = text;
    b.hidden = false;
    bubble = setTimeout(() => (b.hidden = true), 2600);
  }
  const link = () => `${location.origin}${location.pathname}?join=${code}`;
  const change = o => {
    Object.assign(mine, o);
    remember();
    session?.tell({ style: mine.style, look: mine.look, target: mine.target, name: cleanName(mine.name) });
  };
  const DO = {
    menu() {
      hangUp();
      screen = null;
      el.hidden = true;
      menu();
    },
    home() {
      hangUp();
      open();
    },
    create,
    join,
    look() {
      back = screen;
      if (session?.waiting) session.ready(false); // no match may start while the maker is open
      show('look');
      const home = () => {
        if (screen !== 'look') return;
        show(back);
        dressUp();
      };
      openMaker(
        { name: mine.name, look: mine.look, play: mine.style },
        {
          named: back === 'home', // the friend in the lobby already knows the name
          done(m) {
            setMe({ name: back === 'home' ? m.name : mine.name, look: m.look });
            whoAmI();
            change({});
            home();
          },
          cancel: home,
        },
      );
    },
    lobby: () => show('lobby'),
    style: b => change({ style: b.dataset.id }),
    target: b => change({ target: +b.dataset.n }),
    ready: () => session.ready(!session.waiting),
    share: () =>
      navigator.share({ title: 'Feather', text: `Play me at badminton. Code ${code}`, url: link() }).catch(() => {}),
    async copy() {
      try {
        await navigator.clipboard.writeText(link());
        said = 'Link copied. Send it to your friend.';
      } catch {
        said = `Your friend can type the code in "Play a friend".`;
      }
      render();
    },
    emote(b) {
      const text = session?.emote(+b.dataset.i);
      if (text) pop(`You: ${text}`);
    },
  };
  const click = e => {
    const b = e.target.closest('button[data-do]');
    if (b && !b.disabled) DO[b.dataset.do](b);
  };
  el.addEventListener('click', click);
  chat.addEventListener('click', click);
  el.addEventListener('input', e => {
    e.target.classList.remove('bad');
    if (e.target.id === 'on-name') {
      mine.name = e.target.value.slice(0, NAME);
      setMe({ name: mine.name, look: mine.look });
    }
    if (e.target.id === 'on-code') typed = cleanCode(e.target.value);
  });
  el.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.code !== 'Enter') return;
    if (e.target.id === 'on-code') join();
    else if (e.target.id === 'on-name') e.target.blur();
  });
  document.addEventListener('visibilitychange', () => session?.hide(document.hidden));
  addEventListener('pagehide', () => session?.hide(true));
  setInterval(() => session?.tick(), 400); // frames stop while the page is hidden, the waiting does not

  function open(join = '') {
    whoAmI();
    if (join) typed = cleanCode(join);
    staying = true;
    menu();
    staying = false;
    dressUp();
    show('home');
  }
  return {
    open,
    get active() {
      return !!screen || !!session;
    },
    event(e) {
      S.replayDue = 0; // the other side does not wait for a replay
      if (e.type === 'match') showAt = performance.now() + 2200;
    },
    frame() {
      const s = session;
      s?.tick();
      if (!s || S.game !== s.game) {
        banner.hidden = chat.hidden = true;
        return;
      }
      if (S.game.phase === 'over') $('choices').hidden = true;
      chat.hidden = !S.menu || S.game.phase === 'over';
      banner.hidden = !s.lost;
      if (s.lost) {
        const text = `Waiting for ${s.peer.name} ${Math.ceil(s.left)}`;
        if (banner.textContent !== text) banner.textContent = text;
      }
      if (showAt && performance.now() >= showAt) {
        showAt = 0;
        stay();
        show('result');
      }
    },
    again() {}, // the result screen asks about a rematch
    quit: () => DO.menu(),
    // the main menu is taking over
    leave() {
      if (staying) return;
      hangUp();
      screen = null;
      el.hidden = banner.hidden = chat.hidden = true;
    },
  };
}
