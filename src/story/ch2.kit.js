// Small helpers for chapter two: where people look, what is said during a match, and the piece of the old final that is played once.
import { w, tell, open, move, lena, sound, rest, ui } from './kit.js';
import { NUM, word, knows, clue, like, saw, play } from './year.js';
import { remark, closer } from './growth.js';
export { listAt } from './ladder.js';

export const BOTH = [60, 1.4, 1.72, 60, 1.13, 0, 36],
  BACK = [60, 1.35, 1.2, 60, 1.15, -0.8, 34],
  KITCHEN = [159.95, 1.42, 2.55, 160.35, 1.17, -0.5, 42],
  WIDE = [0.2, 1.5, -4.6, 0.6, 1.15, -11, 46];
export const WALL = [0.3, 2.1, -8.4, 0.35, 2.35, -12.4, 34],
  DOOR = [1, 1.68, -7.7, -5.4, 1.35, -12.2, 36];
export const DATE = 'the ninth of March';
export const Cap = s => s.replace(/^./, c => c.toUpperCase());
const nil = n => (n ? word(n) : 'nil');
export const spoken = s => Cap(`${nil(s[0])}-${nil(s[1])}`); // the score, as it is said out loud
export const score = r => `${r.score[0]}-${r.score[1]}`;
export const F = () => w.fate;
// three years ago, the sheet without Priya's name on it: did you tell her at once?
export const sheetNow = () => w.truth.sheet === 'now';

// ---- people turn to whom they look at, a little open to the camera
let now = {};
const angle = (a, o) => Math.atan2(o.x - a.x, o.z - a.z) * 0.88;
const at = look => (typeof look === 'string' ? now[look] : look && { x: look[0], z: look[2] });
export function scene(where, who, more = {}, cam, camMore) {
  now = who;
  for (const a of Object.values(who)) {
    const o = !a.sit && at(a.look),
      turn = o ? angle(a, o) : 0;
    if (
      !a.sit &&
      (a.turn === undefined || (o && Math.abs(Math.atan2(Math.sin(turn - a.turn), Math.cos(turn - a.turn))) > 1.2))
    )
      a.turn = turn;
  }
  return open(where, who, more, cam, camMore);
}
// somebody turns to somebody else, or does something else, or both
export function to(id, look, more = {}) {
  const a = now[id];
  if (!a) return;
  const next = { ...(look && { look }), ...more };
  if (look && !a.sit && more.turn === undefined) next.turn = angle({ ...a, ...more }, at(look));
  Object.assign(a, next);
  move(id, next);
}
// two people in the hall, or in any hall
export const pair = (id, me = {}, them = {}, more = { night: true }, cam, camMore) =>
  scene(
    'hall',
    {
      sen: { x: -0.75, z: -9.6, do: 'hold', racket: true, look: id, ...me },
      [id]: { x: 0.75, z: -9.5, do: 'idle', look: 'sen', ...them },
    },
    more,
    cam ?? ['sen', id],
    camMore,
  );

// ---- what is told between the points. Each line comes once, when somebody has that many points: { 6: words, 11: ['luca', words], 14: (a, b, won, game) => words }
export function beats(map, first) {
  const left = Object.keys(map)
    .map(Number)
    .sort((a, b) => a - b);
  return (s, won, game) => {
    const own = first?.(s, won, game);
    if (own) return own;
    if (!left.length || Math.max(...s) < left[0]) return null;
    const v = map[left.shift()];
    return typeof v === 'function' ? v(s[0], s[1], won, game) : v;
  };
}
// somebody plays worse from here on, or better, and does not say so
export const shake = (game, k) => {
  const l = game?.players?.[1]?.level;
  if (l?.react) ((l.react *= 1 + 0.3 * k), (l.timing *= 1 + 0.35 * k));
};
// A game on the open court, with a word before it and a word after it.
export async function eleven(id, { set = {}, more = { night: true } }) {
  const r = await play(id, 'open', { target: 11, lamp: more.night ? { r: 13 } : null, ...set });
  await pair(id, { do: r.won ? 'hold' : 'worn' }, { do: r.won ? 'worn' : 'hold', racket: true }, more);
  await tell(`${score(r)}.`, ['sen', id]);
  await closer(id, ['sen', id]);
  return r;
}
export { remark, closer, NUM, word, like, saw };

// ---- the ninth of March, twenty-eight years ago. Three all in the last game. It is played once, whoever it is that shows it to you.
export async function threeAll(how) {
  if (knows('proof')) return false;
  await ui.curtain(true);
  ui.hush();
  const r = await lena({
    from: [3, 3],
    to: 6,
    said: { theirs: ['She is laughing.', 'Again? AGAIN?'], mine: ['Come on, then.', 'Lena. Behind you.'] },
    eye: (() => {
      let laughed = false;
      return ([a, b], won) =>
        won && !laughed
          ? ((laughed = true), 'She laughs. In the middle of a national final, out loud, with her mouth open.')
          : a >= 5 && won
            ? 'She is not running. She is already there.'
            : null;
    })(),
  });
  clue('proof', how);
  return r;
}
// the same silence everywhere: the words go, and something is heard
export const hush = async (ms = 1500) => (ui.hush(), await rest(ms));
export const ring = async (how, k = 1) => (sound[how]?.(k), await rest(700));
// A new shot is noticed on court, the first time that it wins something. words: { hold: ..., dive: ... }
export function notices(words, first) {
  const left = { ...words };
  return (s, won, game) => {
    const own = first?.(s, won, game);
    if (own) return own;
    const p = game?.players?.[0],
      l = game?.last;
    if (!won || !l || l.player !== 0) return null;
    const what = l.held > 0 ? 'hold' : p?.diving || p?.lungeUntil > game.now ? 'dive' : null;
    if (!what || !left[what]) return null;
    const v = left[what];
    delete left[what];
    return v;
  };
}
