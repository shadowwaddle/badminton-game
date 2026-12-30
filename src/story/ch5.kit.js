// What the four weeks of the tour share: who is still there, and how to put people into a place so that they look at each other.
import { w, say, tell, open, two, sfx } from './kit.js';
import { PLACES, CAM } from './places.names.js';
import { can } from './year.js';
export const f = () => w.fate;
export const peace = () => f().ten === 'now' || !!f().door; // Nico is a brother, or he has at least asked and been answered
export const brother = () => f().ten === 'now';
export const friend = () => f().jo !== 'off'; // Jo: 'now', 'same', 'back'
export const home = () => f().mum === 'inside';
export const rin = () => f().tight === 'stayed';
export const plays = () => f().knee === 'spoke'; // Priya still has a knee
export const gone = () => (w.seasons ?? 0) >= 2; // Coach: too many seasons have passed
export const BOTH = CAM.car.both,
  KITCHEN = CAM.home.wide;
// The one weapon that he still does not have. Somebody beats him with it in week one, and somebody shows him in week two.
// In that corridor, when Nico asked "What?": did he say the word, or did he say nothing at all? (chapter 4)
export const mute = () => w.silent4 === 'late';
export const lack = () => ['load', 'rush', 'spin', 'hold'].find(m => !can(m)) ?? null;
// put('street', { coat: ['me', 'hold', 'nico'], nico: ['door', 'cross', 'coat'] }, { rain: true }, cam): a spot by name, or [x, z]. They turn to whom they look at.
const flat = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
export const put = (place, who, more = {}, cam = CAM[place]?.wide ?? 'sen') => {
  const spots = PLACES[place]?.spots ?? {},
    at = {};
  for (const [id, [s, pose, , own]] of Object.entries(who))
    at[id] = { ...(typeof s === 'string' ? spots[s] : { x: s[0], z: s[1], turn: 0 }), do: pose, ...own };
  for (const [id, [, , look]] of Object.entries(who)) {
    const a = at[id],
      t = typeof look === 'string' ? at[look] : look && { x: look[0], z: look[2] };
    if (!t) continue;
    a.look = look;
    if (a.sit) continue;
    const to = Math.atan2(t.x - a.x, t.z - a.z),
      off = flat(to, 0);
    a.turn = to - Math.sign(off) * Math.min(Math.abs(off), 0.45); // a little open towards us
  }
  return open(place, at, more, cam);
};
// The big halls: dark, with one lit court.
export const WORLD = (crowd = 0.6) => ({ crowd, kind: 'world', bare: true, night: true });
export const NATION = (crowd = 0.6) => ({ crowd, kind: 'national', bare: true });
export const across = (id, me, them, more = WORLD(), cam) => two(id, { do: me }, { do: them, racket: true }, more, cam);
// After the last point: the two of you at the net, the score, and what they say.
export async function result(id, r, won, lost, more = WORLD(), grim = false) {
  sfx.crowd(r.won ? 'won' : 'lost', 0.8, r.won);
  await two(id, { do: r.won ? 'worn' : 'tired' }, { do: r.won ? 'tired' : 'worn', racket: true, grim }, more);
  await tell(`${r.score[0]}-${r.score[1]}.`);
  const t = r.won ? won : lost;
  if (t) await say(id, t, id);
}
// Things that are told once between the points: [[when(a, b, won), words], ...]
export const moments = list => {
  const left = [...list.filter(Boolean)];
  return ([a, b], won) => {
    const i = left.findIndex(([when]) => when(a, b, won));
    return i < 0 ? null : left.splice(i, 1)[0][1];
  };
};
export const top = n => (a, b) => Math.max(a, b) === n;
export const mineAt = n => (a, b, won) => won && a === n;
export const theirsAt = n => (a, b, won) => !won && b === n;
export const Cap = s => s.replace(/^./, c => c.toUpperCase());
// Who would come if you asked, by now. Coach is not on it: that is another question.
export const coming = () =>
  [
    'dad',
    home() && 'mum',
    friend() && 'jo',
    rin() && 'rin',
    (f().free === 'home' || w.truth['5priya'] === 'now') && 'priya',
    f().free === 'home' && 'femi',
    f().free === 'rally' && 'bea',
  ].filter(Boolean);
export { clasp } from './ch4.kit.js';
