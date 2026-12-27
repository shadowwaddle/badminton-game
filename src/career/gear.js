// What you play with and who pays for it. No graphics.
import { chapterFor } from './data/chapters.js';
import { RACKETS, SHOES, SPONSORS, ASKS } from './data/gear.js';

const SHELF = { racket: RACKETS, shoes: SHOES };
export const newBag = () => ({ racket: 'loaner', shoes: 'old', own: ['loaner', 'old'] });
export const item = (kind, id) => SHELF[kind][id];
const lent = c => c.deals.racket && SPONSORS[c.deals.racket.id].gives[c.ch]; // the sponsor's own racket
export const inHand = c => lent(c) ?? c.bag.racket;
export const owned = (c, id) => c.bag.own.includes(id) || lent(c) === id;

// What is on the shelf now: what you have, and what the shop will sell somebody at your level.
export function shelf(c, kind) {
  return Object.entries(SHELF[kind])
    .filter(([id, x]) => owned(c, id) || (x.flag ? c.flags[x.flag] : x.ch <= c.ch))
    .map(([id, x]) => {
      const have = owned(c, id) || !!x.flag;
      let why = null;
      if (kind === 'racket' && c.deals.racket) why = lent(c) === id ? 'In use' : 'Under contract';
      else if (c.bag[kind] === id) why = 'In use';
      else if (!have && c.coins < x.price) why = `${x.price}c`;
      return { id, ...x, have, why, using: kind === 'racket' ? inHand(c) === id : c.bag.shoes === id };
    });
}
export function take(c, kind, id) {
  const x = SHELF[kind] && shelf(c, kind).find(s => s.id === id);
  if (!x || x.why) return false;
  if (!x.have) c.coins -= x.price;
  if (!c.bag.own.includes(id)) c.bag.own.push(id);
  c.bag[kind] = id;
  return true;
}
export const extras = c => {
  const out = {};
  for (const x of [RACKETS[inHand(c)], SHOES[c.bag.shoes]])
    for (const [k, v] of Object.entries(x.stats)) out[k] = (out[k] ?? 0) + v;
  return out;
};

// ---- sponsors: one for the racket, one for the shirt, each for a season

export const newDeals = () => ({ racket: null, shirt: null, sour: {}, quiet: false });
export function offers(c) {
  return Object.entries(SPONSORS)
    .filter(([id, s]) => s.ch.includes(c.ch) && !c.deals[s.kind] && c.deals.sour[id] !== c.ch)
    .map(([id, s]) => ({
      id,
      ...s,
      task: ASKS[s.ask[0]](s.ask[1]),
      why: c.rep < s.rep ? `Needs reputation ${s.rep}` : c.week > lastWeek(c) ? 'Too late this season' : null,
    }));
}
// nobody signs a player for the end of a season, when the work is done
const lastWeek = c => Math.floor(chapterFor(c.ch, c.path).weeks.length * 0.45);
export function sign(c, id) {
  const o = offers(c).find(x => x.id === id);
  if (!o || o.why) return false;
  c.deals[o.kind] = { id, done: 0 };
  return true;
}
export const deals = c =>
  ['racket', 'shirt']
    .map(kind => c.deals[kind])
    .filter(Boolean)
    .map(d => {
      const s = SPONSORS[d.id];
      return { ...s, id: d.id, done: d.done, of: s.ask[1], task: ASKS[s.ask[0]](s.ask[1]), met: d.done >= s.ask[1] };
    });
// after a huge match lost they pay nothing for a week
export const allowance = c => (c.deals.quiet ? 0 : 1) * deals(c).reduce((n, d) => n + d.weekly, 0);
// something they asked for happened
export function count(c, what, n = 1) {
  for (const kind of ['racket', 'shirt']) {
    const d = c.deals[kind];
    if (d && SPONSORS[d.id].ask[0] === what) d.done += n;
  }
}
// The season is over: they pay, or they do not call again next season.
export function settleDeals(c) {
  const out = deals(c).map(d => ({ name: d.name, met: d.met, coins: d.met ? d.bonus : 0 }));
  for (const d of deals(c)) {
    if (d.met) c.coins += d.bonus;
    c.rep = Math.max(0, Math.min(100, c.rep + (d.met ? 4 : -4)));
    if (d.kind === 'racket' && d.met && !c.bag.own.includes(d.gives[c.ch])) c.bag.own.push(d.gives[c.ch]); // yours to keep
    if (!d.met) c.deals.sour[d.id] = c.again ? c.ch : Math.min(5, c.ch + 1);
  }
  c.deals.racket = c.deals.shirt = null;
  return out;
}
