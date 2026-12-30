// The pages between: what the week has changed.
import { w } from './kit.js';
import { CLUES, rank, feel, short, word, track } from './year.js';
import { better, grownup } from './growth.js';
import { NAMES } from './looks.names.js';
import { next2 } from './week2.js';
import { next3 } from './week3.js';
import { next4 } from './week4.js';
import { next5 } from './week5.js';
const NEXT = [() => "Next week: Nico's bag is on your bus. Only you have seen it.", next2, next3, next4, next5];
const li = rows => rows.map(([a, b]) => `<li><b>${a}</b><br>${b}</li>`).join('');
export function sunday() {
  const seen = Object.keys(w.seen)
      .filter(id => !['jo'].includes(id))
      .sort((a, b) => (w.bond[b] ?? 0) - (w.bond[a] ?? 0))
      .slice(0, 3),
    who = ['jo', ...seen];
  const name = id => ({ coach: 'Coach', jo: 'Jo' })[id] ?? short(id);
  const last = new Map(w.changed.map(([a, b]) => [a, b])); // the last word on each of them
  const team = w.ties.map(t => `${t.who} ${t.us}-${t.them}`).join(', ');
  const game = better(),
    played = w.record.filter(r => r.week === w.week),
    won = played.filter(r => r.won).length;
  return `<h1 style="font-size:clamp(1.7rem,7vh,2.7rem)">Sunday</h1><div class="line"></div><div class="two">
<div><h2>This week</h2><ul>${li([...last].slice(game.length ? -4 : -5))}</ul></div>
<div>${game.length ? `<h2>Your game</h2><ul>${li(game)}</ul>` : ''}<h2>Where you stand</h2><ul>${li([
    ['The ladder', `Number ${rank()} of fourteen${rank() <= 10 ? ', in the team' : ', outside the team'}.`],
    [
      'Played',
      `${played.length} match${played.length === 1 ? '' : 'es'} this week, ${won} won. Riverside: ${team || 'no tie yet'}.`,
    ],
  ])}</ul>
<h2>People</h2><ul>${who.map(id => `<li><b>${name(id)}</b> ${feel(id)}.</li>`).join('')}</ul></div></div>
<div class="two" style="grid-template-columns:1fr"><div><h2>What you know</h2><ul>${Object.entries(w.clues)
    .map(([id, c]) => `<li>${CLUES[id]}${c.week === w.week ? ` <i style="color:var(--mist)">${c.how}</i>` : ''}</li>`)
    .join('')}</ul></div></div>
<p>${NEXT[w.week - 1]()}</p>`;
}

// The last page of all: what each of them would say about your year. What you walked past is on it too.
const PASSED = {
  film: 'a light on a wall',
  tapes: 'somebody in front of a cupboard, counting',
  pact: 'a shuttle that did not touch the floor',
  knee: 'something frozen, on the steps, in the dark',
  passed: 'a racket that did not need tape',
  broom: 'a clean floor, being swept',
  heater: 'two hands in front of an empty wall',
  nicoalone: 'one racket, late, behind the corner',
  frontrow: 'a paper sign on a chair',
  exam: 'your name in a notebook',
  chess: 'a game of chess against nobody',
  bhcoach: 'a beautiful shot without a shuttle',
  bhnico: 'ten shuttles in a row',
  bhpriya: 'somebody running backwards',
  tnico: 'five to nothing, for whoever comes',
  tdana: 'something that Dana did not write down',
  tjo: 'a phone, turned over',
  tfemi: 'two people sitting on the floor',
  jnico: 'a basket on your side of the net',
  jmilo: 'a bang, and then a small one',
  jpriya: 'a jump that nobody saw',
};
export function yearbook() {
  const t = w.truth,
    row = [
      ['You', grownup()],
      [
        'Priya',
        w.sheet === 'told'
          ? 'Both of you, all the way. She has started to believe it.'
          : t.asked === 'never'
            ? 'You told her that you did not know. She has not asked again. That is not the same as believing it.'
            : 'She forgave you out loud. Her knee has not.',
      ],
      [
        'Nico',
        t.father === 'now'
          ? 'He turned round, once, because you told him what was there. He is easier to talk to, and harder to beat.'
          : t.father === 'never'
            ? 'He still thinks that his father saw the last point.'
            : 'He knows what you did not say in the car.',
      ],
      [
        'Coach',
        t.key === 'now'
          ? "Monday, nine o'clock. It is written on two hands."
          : 'After the finals, she said. The finals are over.',
      ],
      [
        'Jo',
        w.tells
          ? 'She told you in the middle of the match. It cost her more than it cost you.'
          : 'She told you after. She had learned it from somebody.',
      ],
      ['Mum', w.seenmum ? 'One step, four points, and an elbow.' : 'One step and four points. You have it on film.'],
    ],
    edges = [...new Set(w.edges ?? [])].filter(k => !w.done[k]).slice(0, 5),
    says = { now: 0, wait: 0 };
  for (const v of Object.values(t)) says[v === 'now' ? 'now' : 'wait']++;
  return `<h1 style="font-size:clamp(1.7rem,7vh,2.7rem)">Freshman year</h1><div class="line"></div><p>Number ${rank()}, in ink. ${w.record.filter(r => r.won).length} matches won, ${w.record.filter(r => !r.won).length} lost. ${says.now} time${says.now === 1 ? '' : 's'} you said it, and ${says.wait} time${says.wait === 1 ? '' : 's'} you waited.</p>
<div class="two"><div><h2>What is left of it</h2><ul>${li(row)}</ul></div>${edges.length ? `<div><h2>What you walked past</h2><ul>${edges.map(k => `<li>${PASSED[k][0].toUpperCase()}${PASSED[k].slice(1)}.</li>`).join('')}</ul></div>` : ''}</div>`;
}

// ---- the later chapters
const HEAD = 'style="font-size:clamp(1.7rem,7vh,2.7rem)"';
export function page(c) {
  const last = new Map(w.changed.map(([a, b]) => [a, b])),
    game = better(),
    wk = c.weeks[w.week - 1];
  const now = w.record.filter(r => (r.ch ?? 1) === w.ch && r.week === w.week),
    won = now.filter(r => r.won).length;
  const fresh = Object.entries(w.clues).filter(([, k]) => (k.ch ?? 1) === w.ch),
    old = Object.keys(w.clues).length - fresh.length;
  return `<h1 ${HEAD}>${wk.rest ?? 'Sunday'}</h1><div class="line"></div><div class="two">
<div><h2>What happened</h2><ul>${li([...last].slice(game.length ? -4 : -5))}</ul></div>
<div>${game.length ? `<h2>Your game</h2><ul>${li(game)}</ul>` : ''}<h2>Where you stand</h2><ul>${li([...(c.stand?.() ?? []), ['Played', `${now.length} match${now.length === 1 ? '' : 'es'}, ${won} won.`]])}</ul>
<h2>People</h2><ul>${c
    .people()
    .map(id => [].concat(id))
    .map(([id, how]) => `<li><b>${NAMES[id] ?? id}</b> ${how ?? feel(id)}.</li>`)
    .join('')}</ul></div></div>
${fresh.length ? `<div class="two" style="grid-template-columns:1fr"><div><h2>What you know</h2><ul>${fresh.map(([id, k]) => `<li>${CLUES[id]}${k.week === w.week ? ` <i style="color:var(--mist)">${k.how}</i>` : ''}</li>`).join('')}${old ? `<li style="color:var(--mist)">And ${word(old)} thing${old === 1 ? '' : 's'} from before.</li>` : ''}</ul></div></div>` : ''}
<p>${wk.next()}</p>`;
}
export function book(c) {
  const { line, rows } = c.book(),
    all = w.record.filter(r => (r.ch ?? 1) === w.ch),
    won = all.filter(r => r.won).length,
    passed = Object.entries(w.passed ?? {})
      .filter(([id]) => (w.edges ?? []).includes(id) && !w.done[id])
      .slice(0, 5);
  return `<h1 ${HEAD}>${c.name}</h1><div class="line"></div><p>${line} ${won} match${won === 1 ? '' : 'es'} won, ${all.length - won} lost.</p>
<div class="two"><div><h2>What is left of it</h2><ul>${li([['You', grownup()], ...rows])}</ul></div>${passed.length ? `<div><h2>What you walked past</h2><ul>${passed.map(([, t]) => `<li>${t[0].toUpperCase()}${t.slice(1)}.</li>`).join('')}</ul></div>` : ''}</div>`;
}
