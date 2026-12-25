// Career mode: the ladder, the rivals, the money and what gets saved. No graphics and no page, so it can be tested and simulated.
import { LEVELS } from './ai.js';
import { Game } from './game.js';
import { STATS } from './stats.js';

export const START = { speed: 3, footwork: 3, jump: 2, smash: 2, control: 2, timing: 3, stamina: 3 };
// PRICES[n - 1] takes a stat from n to n + 1
export const PRICES = [20, 28, 36, 48, 62, 78, 98, 125, 160];
export const KITS = {
  blue: { label: 'Blue', shirt: 0x35609c, dark: 0x1c3560, shorts: 0xf1e7d2 },
  green: { label: 'Green', shirt: 0x2f7d5c, dark: 0x17452f, shorts: 0xf1e7d2 },
  gold: { label: 'Gold', shirt: 0xd99a2b, dark: 0x7a5210, shorts: 0x2a2f49 },
  violet: { label: 'Violet', shirt: 0x6d4fa8, dark: 0x3a2763, shorts: 0xf1e7d2 },
  black: { label: 'Black', shirt: 0x2b2e38, dark: 0x101218, shorts: 0x23252e },
  white: { label: 'White', shirt: 0xe9e6dc, dark: 0x8b93a8, shorts: 0x2a2f49 },
};

// A style is a few stats up and others down, and a different head: how often they attack, how well they choose.
export const STYLES = {
  allrounder: { label: 'All-rounder', note: 'No favourite, no weakness.', stats: {}, mind: {} },
  smasher: {
    label: 'Smasher',
    note: 'Hits down at everything. Tires, and sprays.',
    stats: { smash: 1, jump: 2, control: -2, stamina: -1, footwork: -1 },
    mind: { attack: 0.25, smart: -0.05 },
  },
  wall: {
    label: 'Wall',
    note: 'Gets everything back and waits for your mistake.',
    stats: { stamina: 1, footwork: 1, control: 1, smash: -2, jump: -2 },
    mind: { attack: -0.25, react: -0.02 },
  },
  trickster: {
    label: 'Trickster',
    note: 'Precise, holds the shot and sends you the wrong way.',
    stats: { control: 2, timing: 1, speed: -1, smash: -1, stamina: -1 },
    mind: { smart: 0.25, attack: -0.05 },
  },
  runner: {
    label: 'Runner',
    note: 'Very quick to everything, light on power.',
    stats: { speed: 1, footwork: 2, smash: -2, control: -1 },
    mind: { speed: 0.1, attack: -0.1 },
  },
};

// power: a rival's average stat. skill: how well they play, 0 Beginner, 1 Club, 2 County.
// Each rival: [name, style, how much stronger than the stage (negative: weaker), woman]
export const STAGES = [
  {
    name: 'School hall',
    target: 7,
    power: 2.9,
    skill: 0.75,
    win: 45,
    lose: 16,
    venue: { mat: 0xffd9a8, floor: 0xd8b48c, crowd: 0.18 },
    rivals: [
      ['Milo Baptiste', 'allrounder', -0.5],
      ['Priya Nair', 'runner', -0.2, true],
      ['Tom Ashby', 'smasher', 0],
      ['June Okafor', 'wall', 0, true],
      ['Captain Rosa Lindqvist', 'trickster', 0.3, true],
    ],
  },
  {
    name: 'Club',
    target: 11,
    power: 4.0,
    skill: 0.95,
    win: 60,
    lose: 21,
    venue: { mat: 0xffffff, floor: 0xffffff, crowd: 0.4 },
    rivals: [
      ['Declan Moss', 'smasher', -0.3],
      ['Hana Sato', 'wall', -0.5, true],
      ['Femi Adeyemi', 'runner', -0.4],
      ['Greta Holm', 'trickster', 0, true],
      ['Victor Salgado', 'allrounder', 0.1],
    ],
  },
  {
    name: 'County',
    target: 11,
    power: 5.2,
    skill: 1.1,
    win: 75,
    lose: 27,
    venue: { mat: 0xa8d0ff, floor: 0xb4c8f0, crowd: 0.65 },
    rivals: [
      ['Aoife Brennan', 'runner', -0.2, true],
      ['Sanjay Rao', 'trickster', -0.2],
      ['Lukas Weber', 'wall', 0],
      ['Carmen Ortiz', 'smasher', 0, true],
      ['Owen Price', 'allrounder', 0.1],
    ],
  },
  {
    name: 'National',
    target: 11,
    power: 6.0,
    skill: 1.2,
    win: 95,
    lose: 34,
    venue: { mat: 0xffa9a0, floor: 0xd0a8b0, crowd: 0.85 },
    rivals: [
      ['Mei Lin Zhou', 'trickster', -0.2, true],
      ['Arjun Mehta', 'smasher', -0.2],
      ['Nils Eriksen', 'runner', 0],
      ['Zofia Kowalska', 'wall', 0, true],
      ['Daniel Kwon', 'allrounder', 0.1],
    ],
  },
  {
    name: 'World tour',
    target: 11,
    power: 6.55,
    skill: 1.2,
    win: 120,
    lose: 42,
    venue: { mat: 0x9a9cff, floor: 0x7078a8, crowd: 1 },
    rivals: [
      ['Rizal Hartono', 'runner', -0.2],
      ['Ingrid Dahl', 'smasher', -0.2, true],
      ['Kenji Mori', 'trickster', 0],
      ['Anika Sorensen', 'wall', 0, true],
      ['Lin Wei', 'allrounder', 0.1],
    ],
  },
];
const RIVAL_KITS = [
  { shirt: 0xc24a44, dark: 0x7a2024, shorts: 0x2a2f49 },
  { shirt: 0x8a3f7d, dark: 0x4d1f46, shorts: 0x23252e },
  { shirt: 0xd8702e, dark: 0x7d3a10, shorts: 0x2a2f49 },
  { shirt: 0x1f8a8a, dark: 0x0e4a4c, shorts: 0x14283a },
  { shirt: 0x2b2e38, dark: 0x101218, shorts: 0xc24a44 },
];

const ORDER = ['Beginner', 'Club', 'County', 'Elite'];
function mindAt(skill, style) {
  const i = Math.min(ORDER.length - 2, Math.floor(skill)),
    u = skill - i,
    a = LEVELS[ORDER[i]],
    b = LEVELS[ORDER[i + 1]];
  const out = {};
  for (const k of Object.keys(a)) out[k] = a[k] + (b[k] - a[k]) * u + (style.mind[k] ?? 0);
  out.smart = Math.max(0, Math.min(1, out.smart));
  out.attack = Math.max(0.05, Math.min(1, out.attack));
  return out;
}

export function rivalAt(stage, match) {
  const s = STAGES[stage],
    [name, id, edge, woman = false] = s.rivals[match],
    style = STYLES[id];
  const stats = Object.fromEntries(
    Object.keys(STATS).map(k => [k, Math.max(1, Math.min(10, Math.round(s.power + edge + (style.stats[k] ?? 0))))]),
  );
  return {
    name,
    style: id,
    stats,
    level: mindAt(s.skill, style),
    look: { ...RIVAL_KITS[match], woman },
    final: match === s.rivals.length - 1,
  };
}

export const average = stats => Object.keys(STATS).reduce((sum, k) => sum + stats[k], 0) / Object.keys(STATS).length;
export const newCareer = ({ name = 'You', kit = 'blue' } = {}) => ({
  name: name.trim().slice(0, 12) || 'You',
  kit: KITS[kit] ? kit : 'blue',
  stats: { ...START },
  coins: 0,
  stage: 0,
  match: 0,
  champion: false,
  played: 0,
  won: 0,
});
export const nextRival = c => rivalAt(c.stage, c.match);

export const price = n => (n >= 10 ? null : PRICES[n - 1]);
export function buy(c, stat) {
  const cost = stat in STATS ? price(c.stats[stat]) : null;
  if (cost === null || c.coins < cost) return false;
  c.coins -= cost;
  c.stats[stat]++;
  return true;
}

// What to build the Game with. The player is player 0.
export function matchSetup(c) {
  const rival = nextRival(c);
  return {
    rival,
    options: {
      level: rival.level,
      levels: [undefined, rival.level],
      stats: [{ ...c.stats }, rival.stats],
      target: STAGES[c.stage].target,
      win: 1,
      names: [c.name, rival.name],
    },
  };
}

// Counts what earns a bonus, from the events of a match.
export const newTally = () => ({ long: 0, perfect: 0 });
export function tally(t, e, game) {
  if (e.type === 'point' && e.shots >= LONG) t.long++;
  else if (e.type === 'hit' && e.player === 0 && !e.held && Math.abs(e.err) <= game.players[0].perfect) t.perfect++;
}

export const LONG = 10;
export function rewards(c, { won, long = 0, perfect = 0 }) {
  const s = STAGES[c.stage],
    rival = nextRival(c);
  const lines = [{ label: won ? 'Match won' : 'Played the match', coins: won ? s.win : s.lose }];
  const rallies = Math.min(5, long) * 3,
    clean = Math.min(12, Math.floor(perfect / 2));
  if (rallies) lines.push({ label: `Long rallies (${long})`, coins: rallies });
  if (clean) lines.push({ label: `Perfect hits (${perfect})`, coins: clean });
  const gap = average(rival.stats) - average(c.stats);
  if (won && gap >= 0.5) lines.push({ label: 'Beat a stronger player', coins: Math.min(32, Math.round(gap * 8)) });
  if (won && rival.final && !c.champion) lines.push({ label: `${s.name} title`, coins: s.win });
  return lines;
}

// Pays for a finished match and moves up the ladder. A match that was quit never gets here.
export function finishMatch(c, result) {
  const lines = rewards(c, result),
    total = lines.reduce((sum, l) => sum + l.coins, 0),
    final = nextRival(c).final;
  c.coins += total;
  c.played++;
  let stageUp = false,
    champion = false;
  if (result.won) {
    c.won++;
    if (!final) c.match++;
    else if (c.stage < STAGES.length - 1) {
      c.stage++;
      c.match = 0;
      stageUp = true;
    } else champion = c.champion = true; // the last final can be played again
  }
  return { lines, total, stageUp, champion };
}

// A career read back from the save, or null if there is none worth keeping.
export function restore(data) {
  if (!data || typeof data !== 'object' || !data.stats) return null;
  const c = { ...newCareer(data), ...data };
  c.name = String(c.name).slice(0, 12);
  if (!KITS[c.kit]) c.kit = 'blue';
  c.stats = Object.fromEntries(
    Object.keys(STATS).map(k => [k, Math.max(1, Math.min(10, Math.round(+data.stats[k] || START[k])))]),
  );
  c.stage = Math.max(0, Math.min(STAGES.length - 1, c.stage | 0));
  c.match = Math.max(0, Math.min(STAGES[c.stage].rivals.length - 1, c.match | 0));
  c.coins = Math.max(0, c.coins | 0);
  return c;
}

// Smash targets: a feeder lifts, you smash into the ringed part of the court. The feeder never plays anything back.
export const DRILL = { feeds: 8, radius: 1, on: 3, near: 1 };
export class SmashDrill {
  constructor(c, rng = Math.random) {
    this.rng = rng;
    this.fed = 0;
    this.hits = 0;
    this.coins = 0;
    this.done = false;
    this.note = '';
    const feeder = { ...LEVELS.Club, react: 1e9 }; // never gets round to answering
    this.game = new Game({
      level: feeder,
      levels: [undefined, feeder],
      cpu: [false, true],
      stats: [{ ...c.stats }],
      names: [c.name, 'Feeder'],
      target: 99,
      rng,
    });
    this.feed();
  }
  feed() {
    const g = this.game;
    g.score = [0, 0];
    g.server = 1;
    g.newRally();
    g.players[0].stamina = 1;
    this.fed++;
    this.note = '';
    this.wait = null;
    const lane = Math.floor(this.rng() * 3) - 1;
    this.target = { x: lane * 1.7, z: -4.2 };
    g.phase = 'rally';
    g.launch(
      g.players[1],
      { x: 0, y: 1, z: -2.6 },
      { x: (this.rng() * 2 - 1) * 0.9, z: 4 + this.rng() * 0.8 },
      { kind: 'loft', elev: 1.05 },
      1,
      'Lift',
      0.3,
      0,
    );
    this.smashed = false;
  }
  // Give it every event of this.game.
  event(e) {
    if (e.type === 'hit' && e.player === 0) this.smashed = /mash/i.test(e.name);
    if (e.type !== 'point' || this.done) return;
    let got = 0;
    if (e.winner === 0 && this.smashed) {
      const off = Math.hypot(e.spot.x - this.target.x, e.spot.z - this.target.z);
      got = off <= DRILL.radius ? DRILL.on : DRILL.near;
      if (got === DRILL.on) this.hits++;
      this.note = got === DRILL.on ? 'On target' : 'In, but wide of the ring';
    } else this.note = e.winner === 0 ? 'Only a smash counts' : 'No good';
    this.coins += got;
    this.wait = this.game.now + 1.4;
  }
  // Call after stepping the game. True once, when the last feed is over.
  tick() {
    // (if the point phase has already moved on to a serve, feed now, before anyone can serve)
    if (this.done || this.wait === null || (this.game.now < this.wait && this.game.phase !== 'serve')) return false;
    if (this.fed < DRILL.feeds) {
      this.feed();
      return false;
    }
    return (this.done = true);
  }
}
