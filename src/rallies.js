// What clip mode remembers: the last rally worth showing, and the best one of the match. No drawing here, and nothing of the browser.
export const KEEP = 12; // seconds of play kept in memory
const LONGEST = 8.5, // a clip shows at most this much of a rally before it ends
  AFTER = 0.75, // and this much of what follows; an instant replay starts right after
  GOOD = 15;

// How good a rally is to watch: long ones, smashes that win, and above all your own.
export const worth = ({ shots, clean, why, winner }) =>
  shots + (clean ? 4 : 0) + (clean && /smash|kill/i.test(why) ? 8 : 0) + (winner === 0 ? 6 : 0);

export class Rallies {
  constructor() {
    this.reset();
  }
  reset() {
    this.events = [];
    this.last = this.best = this.ended = null;
  }
  // every event of the match on screen, with where the player it is about was standing
  note(e, game) {
    const p = game.players[e.player];
    this.events.push({ ...e, t: game.now, x: p?.x ?? 0 });
    while (this.events[0].t < game.now - KEEP) this.events.shift();
    if (e.type === 'point') this.ended = { ...e, t: game.now, score: [...game.score] };
    // the point that ends a game wipes the board at once, and says what it was
    if ((e.type === 'game' || e.type === 'match') && this.ended) this.ended.score = [...e.score];
  }
  // Called every frame. Hands over the rally a moment after it has ended, if it is worth a clip.
  ripe(game, frames, about) {
    const end = this.ended;
    if (!end || game.now < end.t + AFTER) return null;
    this.ended = null;
    const w = worth(end),
      hits = this.events.filter(e => e.type === 'hit' && e.t <= end.t),
      before = this.events.findLast(e => e.type === 'point' && e.t < end.t)?.t ?? -9,
      first = hits.find(e => e.t > before),
      final = hits.at(-1);
    if (w < GOOD || !final || final.t <= before) return null;
    const from = Math.max((first?.t ?? 0) - 0.4, end.t - LONGEST, before + 0.1),
      f = frames.filter(q => q.t >= from);
    if (f.length < 20) return null;
    this.last = { ...about(), frames: f, events: this.events.filter(e => e.t >= from), end, final, worth: w };
    if (!this.best || w >= this.best.worth) this.best = this.last;
    return this.last;
  }
}

// How time runs in the clip: as it was, slowly round the shot that decided it, a little slowly until the shuttle is down, and on. Speeds slide into each
// other. Gives the moment of the match for every frame of the clip.
export const FPS = 30;
export function timing({ frames, final, end }) {
  const stop = frames.at(-1).t,
    slow = [final.t - 0.26, final.t + 0.2],
    down = Math.min(end.t, final.t + 0.9),
    want = t => (t < slow[0] ? 1 : t < slow[1] ? 0.24 : t < down ? 0.6 : 1);
  const at = [];
  let t = frames[0].t,
    v = 1;
  while (t < stop && at.length < 20 * FPS) {
    at.push(t);
    v += (want(t + v * 0.05) - v) * 0.35;
    t += v / FPS;
  }
  return { at, slow };
}

// Halfway between two frames of the match: slow motion shows moments that were never drawn.
export function between(a, b, u) {
  if (typeof a === 'number') return typeof b === 'number' ? a + (b - a) * u : a;
  if (Array.isArray(a)) return a.map((x, i) => between(x, b[i], u));
  if (a?.isVector3) return b?.isVector3 ? a.clone().lerp(b, u) : a;
  if (a && b && Object.getPrototypeOf(a) === Object.prototype)
    return Object.fromEntries(Object.keys(a).map(k => [k, between(a[k], b[k], u)]));
  return a;
}
