// Who says what around a match, and what you can answer. Whatever is said is kept, so that nobody repeats themselves. No graphics.
import * as core from './core.js';
import { RIVALS } from './data/people.js';
import { banter, progress, gamesWon } from './match.js';
import { RIVAL_TALK, STRANGER_TALK, REPLIES, LAST_WORDS, HEIGHT_TALK, HEIGHT_TIPS } from './data/talk.js';
import { taller, MIDDLE } from '../heights.js';

const MEMORY = 30;
// Not from the seed of the career: what is said must never change what happens.
const mark = s => [...s].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);
const fill = (c, id, text) => {
  const last = c.h2h[id]?.last;
  return text
    .replaceAll('{score}', last ? `${Math.max(...last.score)}-${Math.min(...last.score)}` : '')
    .replaceAll('{where}', last ? `the ${last.where}` : '')
    .replaceAll('{name}', c.name);
};
// One of a list that has not been heard lately, the same one however often the page is drawn.
export function pickLine(c, list, salt) {
  const fresh = list.filter(l => !c.told.includes(l)),
    // all of them heard: one of those heard longest ago
    old = [...list].sort((a, b) => c.told.indexOf(b) - c.told.indexOf(a)).slice(0, Math.ceil(list.length / 2)),
    from = fresh.length ? fresh : old,
    line = from[mark(salt) % from.length];
  c.told = [line, ...c.told.filter(l => l !== line)].slice(0, MEMORY);
  return line;
}
const here = c => `${c.seasons}.${c.ch}.${c.week}.${c.cup?.round ?? 0}`;
const keep = (c, key, make) => {
  if (c.talk?.key !== key) c.talk = { key, text: make(), reply: null };
  return c.talk.text;
};

// Before the match. s: the setup.
export function before(c, s) {
  const { id } = s.foe,
    key = `before ${here(c)}`;
  return keep(c, key, () => {
    const by = taller(c.look.height, s.foe.look.height),
      lines =
        Math.abs(by) >= 1
          ? (HEIGHT_TALK[id] ?? HEIGHT_TALK.stranger)[by > 0 ? 'up' : 'down'].filter(l => !c.told.includes(l))
          : [];
    if (lines.length && s.level < 2 && mark(`tall ${key}`) % 4 === 0) return pickLine(c, lines, key);
    if (!RIVALS[id]) return mark(key) % 5 < 2 ? pickLine(c, STRANGER_TALK.before, key) : '';
    if (s.level === 2 && mark(key) % 3) return fill(c, id, pickLine(c, RIVAL_TALK[id].huge, key));
    return banter(c, id);
  });
}
// What the coach adds about how tall they are, or nothing.
export function heightTip(c, s) {
  const by = taller(s.foe.look.height, MIDDLE),
    list = HEIGHT_TIPS[by > 0 ? 'tall' : 'short'];
  return by ? list[mark(`tip ${here(c)}`) % list.length] : '';
}
// Between two games of a best of three.
export function during(c, s) {
  const { id } = s.foe,
    [a, b] = gamesWon(s.games),
    key = `games ${here(c)} ${s.games.length}`;
  if (!RIVALS[id]) return '';
  return keep(c, key, () =>
    fill(c, id, pickLine(c, RIVAL_TALK[id][a > b ? 'behind' : a < b ? 'ahead' : 'level'], key)),
  );
}
// At the handshake.
export function after(c, id, won, level) {
  const key = `after ${here(c)} ${c.played}`,
    moment = won ? 'lost' : 'won';
  if (RIVALS[id]) return pickLine(c, RIVAL_TALK[id][moment], key);
  return level || mark(key) % 2 ? pickLine(c, STRANGER_TALK[moment], key) : '';
}
export const lastWords = (c, won) => pickLine(c, LAST_WORDS[won ? 'won' : 'lost'], `end ${here(c)} ${c.played}`);

// ---- answering a rival, once, before a match that matters
export const TONES = {
  warm: { bond: 4, form: 0, trust: 0 },
  cool: { bond: 0, form: 0, trust: 1 },
  fire: { bond: -4, form: 2, trust: 0 },
};
export function replies(c, s) {
  if (!s.level || !RIVALS[s.foe.id] || progress(c).games.length || !c.talk?.key.startsWith('before') || !c.talk.text)
    return [];
  return Object.entries(TONES).map(([tone, fx]) => ({
    tone,
    text: REPLIES[tone][mark(`${tone} ${c.talk.key}`) % REPLIES[tone].length],
    note: [
      fx.bond && `${RIVALS[s.foe.id].short} ${fx.bond > 0 ? '+' : ''}${fx.bond}`,
      fx.form && `Form +${fx.form}`,
      fx.trust && `Coach +${fx.trust}`,
    ]
      .filter(Boolean)
      .join(', '),
    said: c.talk.reply === tone,
  }));
}
export function answer(c, s, tone) {
  if (c.talk?.reply || !Object.hasOwn(TONES, tone) || !replies(c, s).length) return false;
  const fx = TONES[tone];
  c.talk.reply = tone;
  addBond(c, s.foe.id, fx.bond);
  c.form = core.clamp(c.form + fx.form);
  if (fx.trust) core.addTrust(c, fx.trust);
  return true;
}
export const bondOf = (c, id) => (id === 'nico' ? c.nico : (c.bond[id] ?? 0));
export function addBond(c, id, n) {
  if (id === 'nico') c.nico = core.clamp(c.nico + n, -100);
  else if (RIVALS[id]) c.bond[id] = core.clamp(bondOf(c, id) + n, -100);
}
export function tidyTalk(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.key !== 'string') return null;
  return {
    key: raw.key.slice(0, 60),
    text: typeof raw.text === 'string' ? raw.text.slice(0, 200) : '',
    reply: Object.hasOwn(TONES, raw.reply) ? raw.reply : null,
  };
}
