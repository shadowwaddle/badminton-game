// The editor's screens: a rail of shortcuts beside every career screen, and the panel where everything can be set.
import * as career from '../index.js';
import * as editor from '../editor.js';
import { STATS } from '../../stats.js';
import { HEIGHTS } from '../../heights.js';
import { btn, esc } from './html.js';

export function rail(c, over) {
  const match = career.current(c).t === 'match' && !over;
  return `<nav class="cr-rail">${btn('edit', over === 'edit' ? 'Done' : 'Edit', 'cr-main')}${btn('toMatch', 'Next match')}${btn('skipWeek', 'Skip week', '', editor.canSkip(c) ? '' : 'disabled')}${
    match ? btn('settle', 'Win', '', 'data-won="1"') + btn('settle', 'Lose') : ''
  }</nav>`;
}

const slider = (key, label, value, min, max) =>
  `<label class="cr-slide"><span>${label}</span><input type="range" data-edit="${key}" min="${min}" max="${max}" step="1" value="${value}"><b>${value}</b></label>`;
const pick = (act, on, label, more) => btn(act, label, on ? 'on' : '', more);

export function panel(c, ui, hasCareer) {
  const here = editor.placeOf(c),
    place = ui.place ?? here,
    spot = editor.PLACES.find(p => p.id === place),
    weeks = career.chapterFor(spot.ch, spot.path ?? c.path ?? 'academy').weeks;
  return `<section class="cr-panel cr-body cr-editor">
    <h3>Go to</h3>
    <div class="cr-chips">${editor.PLACES.map(p => pick('place', p.id === place, p.label, `data-key="${p.id}"`)).join('')}${btn('cross', 'Crossroads')}${btn('choice', 'Trait choice')}${btn('toFinal', 'Next final')}${btn('toDecider', 'One game each')}</div>
    <div class="cr-chips cr-weeks">${weeks
      .map((w, i) =>
        pick(
          'jump',
          place === here && i === c.week,
          `${w.month}<small>${w.play?.name ?? 'Training'}</small>`,
          `data-week="${i}"`,
        ),
      )
      .join('')}</div>
    <div class="cr-sliders">
      <div><h3>Stats</h3>${Object.entries(STATS)
        .map(([k, label]) => slider(k, label, c.stats[k], 1, 10))
        .join('')}
        <div class="cr-chips">${btn('all', 'All 1', '', 'data-n="1"')}${btn('all', `Usual here: ${editor.usual(place)}`, '', `data-n="${editor.usual(place)}"`)}${btn('all', 'All 10', '', 'data-n="10"')}</div></div>
      <div><h3>Everything else</h3>${Object.entries(editor.METERS)
        .map(([k, [label, a, b]]) => slider(k, label, Math.round(c[k]), a, b))
        .join('')}${slider('trust', 'Coach trust', Math.round(c.trust[c.coach] ?? 0), 0, 100)}</div>
    </div>
    <h3>Difficulty</h3>
    <div class="cr-chips">${Object.entries(career.DIFFS)
      .map(([id, d]) => pick('assign', career.diffId(c) === id, d.label, `data-key="diff" data-value="${id}"`))
      .join('')}</div>
    <h3>Coach</h3>
    <div class="cr-chips">${Object.entries(career.COACHES)
      .map(([id, k]) => pick('assign', c.coach === id, esc(k.name), `data-key="coach" data-value="${id}"`))
      .join('')}</div>
    <h3>Traits <small>three at most</small></h3>
    <div class="cr-chips">${Object.entries(career.TRAITS)
      .map(([id, t]) => pick('assign', c.traits.includes(id), t.name, `data-key="trait" data-value="${id}"`))
      .join('')}</div>
    <h3>Height</h3>
    <div class="cr-chips">${Object.entries(HEIGHTS)
      .map(([id, h]) =>
        pick('assign', c.look.height === id, `${h.name} ${h.cm}`, `data-key="height" data-value="${id}"`),
      )
      .join('')}</div>
    <h3>Endings</h3>
    <div class="cr-chips">${Object.entries(career.ENDINGS)
      .map(([id, e]) => btn('finale', e.title, '', `data-key="${id}"`))
      .join('')}</div>
    <h3>Start again</h3>
    <div class="cr-chips">${btn('copy', 'Copy my real career', '', hasCareer ? '' : 'disabled')}${btn('fresh', 'New test career')}</div>
    <p class="cr-note">The editor has its own save. Your real career is never changed.</p>
  </section>`;
}

// A slider moved: no redraw, or the thumb would let go of it.
export function slide(c, input) {
  editor.set(c, input.dataset.edit, input.value);
  input.nextElementSibling.textContent = input.value;
}

// ctx: {ui, get: the career, copy: take the real one, show(screen): save and show it}
export function actions({ ui, get, copy, fresh, show }) {
  const go = change => b => {
    change(get(), b.dataset);
    ui.place = null;
    show(null);
  };
  const edit = change => b => {
    change(get(), b.dataset);
    show('edit');
  };
  return {
    edit: () => show(document.querySelector('.cr-editor') ? null : 'edit'),
    place: edit((c, d) => (ui.place = d.key)),
    jump: go((c, d) => editor.goTo(c, ui.place ?? editor.placeOf(c), +d.week)),
    cross: go(c => editor.goToCrossroads(c)),
    choice: go(c => editor.goToTrait(c)),
    toFinal: go(c => editor.findFinal(c)),
    toDecider: go(c => editor.toDecider(c)),
    finale: go((c, d) => editor.goToEnding(c, d.key)),
    all: edit((c, d) => editor.setAll(c, +d.n)),
    assign: edit((c, d) => editor.set(c, d.key, d.value)),
    copy: edit(() => ((ui.place = null), copy())),
    fresh: edit(() => ((ui.place = null), fresh())),
    skipWeek: go(c => editor.skipWeek(c)),
    toMatch: go(c => {
      // none left in this chapter: on to its end
      if (!editor.toMatch(c)) editor.skipWeek(c);
    }),
  };
}
