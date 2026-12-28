// The trophy room, as HTML: cups, rivals, records and everybody who ever had a career here.
import * as career from '../index.js';
import { trophy } from './trophy.js';
import { esc, face, btn } from './html.js';

const { trophies: T } = career,
  WALLS = ['Cups', 'Rivals', 'Records', 'Players'];

const line = w =>
  `<b>${esc(w.who)}</b> beat ${esc(w.beat)}${w.score.length === 2 ? ` ${w.score[0]}-${w.score[1]}` : ''}`;
function cups(all, ui) {
  const won = T.cupsWon(all),
    shelf = list =>
      `<div class="cr-plank">${list
        .map(
          s =>
            `<section style="--n:${s.cups.length}"><h4>${s.label}</h4><div>${s.cups
              .map(({ name }) => {
                const n = T.wins(all, name).length;
                return `<button data-do="cup" data-key="${name}" class="cr-cup ${n ? '' : 'none'} ${ui.cup === name ? 'on' : ''}" aria-label="${name}, ${n ? 'won' : 'not won yet'}">${trophy(name)}${n > 1 ? `<i>x${n}</i>` : ''}<span>${name.replace(/hampionships/, 'hamps')}</span></button>`;
              })
              .join('')}</div></section>`,
        )
        .join('')}</div>`;
  const at = T.CUPS.find(s => s.cups.some(c => c.name === ui.cup)),
    who = ui.cup && T.wins(all, ui.cup);
  const text = !ui.cup
    ? won === T.HOW_MANY
      ? 'Every cup there is. There is no more shelf.'
      : won
        ? `${won} of ${T.HOW_MANY} cups. College, academy and turning pro each have their own, so nobody wins them all in one career.`
        : 'Nothing here yet but dust and good intentions. Win a cup and it stays, whatever comes after.'
    : who.length
      ? `${ui.cup}: ${who.slice(0, 3).map(line).join(' · ')}${who.length > 3 ? `, and ${who.length - 3} more` : ''}`
      : `${ui.cup}: not won yet. ${at.road ? `Only on the ${at.label === 'Turned pro' ? 'pro' : at.label.toLowerCase()} road.` : `Played in ${at.cups.find(c => c.name === ui.cup).month}.`}`;
  return `<div class="cr-shelves">${shelf(T.CUPS.slice(0, 4))}${shelf(T.CUPS.slice(4))}</div><p class="cr-tale" role="status">${text}</p>`;
}

function rivals(all) {
  return `<div class="cr-foes">${Object.entries(career.RIVALS)
    .map(([id, r]) => {
      const { w, l } = T.rivalry(all, id),
        n = w + l,
        mood = !n ? 'neutral' : w > l ? 'sad' : w < l ? 'happy' : 'neutral';
      return `<figure class="${n ? '' : 'none'}">${face(r.look, mood)}<h4>${r.name}</h4><small>${career.STYLES[r.style].label}</small>
        ${n ? `<b class="score">${w} – ${l}</b><i class="cr-duel" style="--w:${Math.round((100 * w) / n)}%"></i><p>${w > l ? 'You lead' : w < l ? `${r.short} leads` : 'All square'}</p>` : '<b>–</b><p>Not met yet</p>'}</figure>`;
    })
    .join('')}</div>`;
}

function records(all) {
  const many = all.length > 1,
    best = (key, label, unit) => {
      const b = T.bestOf(all, key);
      return `<div class="${b ? '' : 'none'}"><small>${label}</small><b class="score">${b ? b.v : '–'}${b && unit ? `<em>${unit}</em>` : ''}</b><p>${
        b ? `${many ? `${esc(b.who)}, against` : 'Against'} ${esc(b.foe)}` : 'Waiting for your next match'
      }</p></div>`;
    },
    played = T.total(all, 'played'),
    won = T.total(all, 'won');
  return `<div class="cr-bests">${best('smash', 'Fastest smash', 'km/h')}${best('rally', 'Longest rally won', 'shots')}${best('run', 'Points in a row')}
    ${best('streak', 'Wins in a row')}
    <div><small>Matches won</small><b class="score">${won}</b><p>of ${played} played${played ? `, ${Math.round((100 * won) / played)}%` : ''}</p></div>
    <div><small>Coach's goals</small><b class="score">${T.total(all, 'goals')}</b><p>met, and quietly admired</p></div></div>`;
}

function players(all) {
  const found = new Set(all.map(k => k.ending).filter(Boolean));
  return `<div class="cr-hall">${all
    .map(
      k => `<div class="item cr-person ${k.now && !k.ending ? 'mine' : ''}">${face(career.playerLook(career.newCareer({ ...k, seed: 1 })), k.ending && k.ending !== 'quiet' ? 'happy' : 'neutral')}
        <div><h4>${esc(k.name)} <small>${k.ending ? career.ENDINGS[k.ending].title : k.now ? 'Playing now' : 'Left the tour'}</small></h4>
        <p>${career.TITLES[k.ch]}, age ${k.age}. Won ${k.won} of ${k.played}.</p>
        <p class="note">${k.titles.length} ${k.titles.length === 1 ? 'title' : 'titles'} · ${career.DIFFS[k.diff].label}</p></div></div>`,
    )
    .join('')}</div>
    <h3>Endings <small>${found.size} of ${Object.keys(career.ENDINGS).length}</small></h3>
    <div class="cr-ends">${Object.entries(career.ENDINGS)
      .map(([id, e]) =>
        found.has(id)
          ? `<div><h4>${e.title}</h4><p>${e.text}</p></div>`
          : `<div class="none"><h4>? ? ?</h4><p>${T.HINTS[id]}</p></div>`,
      )
      .join('')}</div>`;
}

export function room(all, ui) {
  const wall = { Cups: cups, Rivals: rivals, Records: records, Players: players }[ui.room];
  return `<header class="head">${btn('close', 'Back', 'back')}<div class="cr-title"><h2>Trophy room</h2></div>
      <div class="seg cr-tabs">${WALLS.map(t => btn('wall', t, t === ui.room ? 'on' : '', `data-key="${t}" aria-pressed="${t === ui.room}"`)).join('')}</div></header>
    <div class="cr-body cr-wall">${wall(all, ui)}</div>`;
}
