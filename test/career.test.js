import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as career from '../src/career/index.js';
import { STATS, STANDARD, evenStats, abilities } from '../src/stats.js';
import { load, write, VERSION } from '../src/save.js';
import { colourOf, HAIRS, CLOTH, PARTS, PALETTES, randomLook, tidyLook } from '../src/looks.js';
import { RACKETS, SPONSORS, ASKS } from '../src/career/data/gear.js';
import { seeded } from '../tools/simulate.js';
import { playMatch, run, tossMatch } from '../tools/ladder.js';

const EFFECTS = 'e f c r g k fam fr tr n xp flag coach mood'.split(' ');

test('a new player is under standard in everything, and names, kits and looks are checked', () => {
  const c = career.newCareer({
    name: '  Sam  ',
    look: { woman: true, jaw: 'long', hair: 'javascript:', number: 400 },
    seed: 1,
  });
  assert.deepEqual(
    [c.name, c.ch, c.look.woman, c.look.jaw, c.look.number],
    ['Sam', 1, true, 'long', 8],
    'what is allowed is kept, the rest is replaced',
  );
  assert.ok(HAIRS.includes(c.look.hair));
  for (const k of Object.keys(STATS)) assert.ok(c.stats[k] >= 2 && c.stats[k] <= 3 && c.stats[k] < STANDARD, k);
  assert.equal(career.current(c).t, 'title');
});

test('any mixture of parts is a whole look, and is not changed by saving it', () => {
  const rng = seeded(5);
  for (let i = 0; i < 200; i++) {
    const l = randomLook(rng);
    for (const k of [...Object.keys(PARTS), ...Object.keys(PALETTES)]) assert.ok(colourOf(l, k) !== undefined, k);
    assert.deepEqual(tidyLook(JSON.parse(JSON.stringify(l))), l);
  }
  for (const bad of [null, 5, 'x', [], { jaw: 'constructor', skin: '1', number: 'x' }])
    assert.deepEqual(tidyLook(bad), tidyLook({}));
});

test('a low stat is weaker, never slower to answer the controls', () => {
  // nothing in here is a delay: paces, sizes and costs only
  assert.deepEqual(
    Object.keys(abilities(evenStats(1))).sort(),
    'air airSting airTouch arm breath depth ease guard guile hops leap legs linger lob loose power reachy retreat settle span speed spring spurt start steep sting swing tire turn'.split(
      ' ',
    ),
  );
});

test('there are plenty of decisions, and every choice is well formed', () => {
  assert.ok(career.EVENTS.length >= 35);
  assert.equal(new Set(career.EVENTS.map(e => e.id)).size, career.EVENTS.length);
  const c = career.newCareer({ seed: 1 });
  for (const e of career.EVENTS) {
    assert.ok(career.speaker(c, e.who).look, `${e.id}: who is ${e.who}`);
    assert.ok(e.choices.length >= 2 && e.choices.length <= 3, e.id);
    assert.ok(
      e.choices.some(([, , fx]) => !(fx.c < 0)),
      `${e.id} can leave someone with no coins stuck`,
    );
    for (const [label, outcome, fx] of e.choices) {
      assert.ok(label && outcome && fx, e.id);
      for (const k of Object.keys(fx)) assert.ok(EFFECTS.includes(k), `${e.id}: ${k}`);
      for (const s of Object.keys(fx.xp ?? {})) assert.ok(s in STATS, `${e.id}: ${s}`);
      if (fx.coach) assert.ok(career.COACHES[fx.coach], e.id);
    }
  }
});

test('every flag that is set is read, and every flag that is read can be set', () => {
  const set = new Set(),
    read = new Set(career.LEGACY.map(([f]) => f));
  for (const e of career.EVENTS) {
    for (const [, , fx] of e.choices) for (const f of [fx.flag ?? []].flat()) set.add(f);
    for (const f of [e.need?.flag, e.need?.not]) if (f) read.add(f);
  }
  for (const k of Object.values(career.COACHES)) if (k.need.flag) read.add(k.need.flag);
  for (const x of Object.values(RACKETS)) if (x.flag) read.add(x.flag);
  for (const f of set) assert.ok(read.has(f), `${f} is set and never used`);
  for (const ch of career.CHAPTERS)
    for (const w of ch.weeks) for (const f of [w.play?.flagOnWin, w.play?.flagOnSemi]) if (f) set.add(f);
  const logic = readFileSync(new URL('../src/career/match.js', import.meta.url), 'utf8');
  for (const [, f] of logic.matchAll(/flags\.(\w+) = true/g)) set.add(f);
  for (const f of read) assert.ok(set.has(f) || f.startsWith('path_'), `${f} is read and never set`);
});

test('whole careers: every story, branch and ending can happen, and every one of them finishes', () => {
  const seen = new Set(),
    endings = new Set(),
    paths = new Set();
  for (let seed = 1; seed <= 500; seed++) {
    const p = [0.15, 0.45, 0.65, 0.9, 1][seed % 5];
    const r = run(seed, {
      path: ['college', 'academy', 'pro'][seed % 3],
      height: ['short', 'medium', 'tall', 'compact'][seed % 4],
      play: (s, rng) => tossMatch(s, rng, p),
    });
    assert.ok(r.ending, `seed ${seed} never ended`);
    endings.add(r.ending);
    paths.add(r.c.path);
    Object.keys(r.c.seen).forEach(id => seen.add(id));
    if (p === 1) assert.ok(r.c.flags.gold, 'winning everything ends in gold');
  }
  assert.deepEqual(
    career.EVENTS.filter(e => !seen.has(e.id)).map(e => e.id),
    [],
  );
  assert.deepEqual([...paths].sort(), ['academy', 'college', 'pro']);
  assert.deepEqual(
    Object.keys(career.ENDINGS).filter(e => !endings.has(e)),
    [],
  );
});

test('a career is between 30 and 60 matches', () => {
  for (let seed = 1; seed <= 12; seed++) {
    const r = run(seed, { play: (s, rng) => tossMatch(s, rng, 0.62) });
    assert.ok(r.played >= 30 && r.played <= 60, `${r.played} matches`);
  }
});

test('brackets of 8 and 16 always end with one champion, won or lost', () => {
  for (const size of [8, 16])
    for (let seed = 1; seed <= 30; seed++) {
      const c = career.newCareer({ seed }),
        cup = career.makeCup(c, { size, seeds: ['nico', 'priya', 'tomas'], name: 'Test' });
      assert.equal(cup.rounds[0].length, size / 2);
      assert.equal(new Set(cup.rounds[0].flatMap(m => [m.a, m.b])).size, size, 'nobody is drawn twice');
      const lose = seed % 4;
      for (let round = 0; !cup.champion && !cup.out; round++) {
        const won = round !== lose;
        career.playRound(c, cup, { won, score: won ? [11, 5] : [5, 11] });
      }
      career.finishCup(c, cup);
      assert.equal(cup.rounds.at(-1).length, 1);
      assert.equal(cup.champion, cup.rounds.at(-1)[0].winner);
      assert.equal(cup.champion === 'you', lose >= Math.log2(size));
    }
});

test('the week has two slots, energy and coins matter, and training adds up to points', () => {
  const c = career.newCareer({ seed: 3 });
  c.queue = [];
  career.current(c);
  c.coins = 0;
  assert.equal(career.act(c, 'lesson', { stat: 'speed' }), null);
  assert.equal(career.act(c, 'train', { stat: 'nonsense' }), null);
  assert.ok(career.act(c, 'train', { stat: 'footwork' }));
  assert.ok(c.xp.footwork > 0 && c.energy < 80);
  assert.ok(career.act(c, 'rest'));
  assert.equal(career.act(c, 'rest'), null, 'the week is full');
  const played = career.newCareer({ seed: 3 }),
    skipped = career.newCareer({ seed: 3 });
  for (const x of [played, skipped]) {
    x.queue = [];
    career.current(x);
  }
  career.act(played, 'train', { stat: 'speed', drill: 0.6 });
  career.act(skipped, 'train', { stat: 'speed' });
  assert.ok(played.xp.speed > skipped.xp.speed && skipped.xp.speed > 0);
  c.coins = 1000;
  const cost = career.price(c, 'speed');
  assert.ok(career.buy(c, 'speed'));
  assert.equal(c.coins, 1000 - cost);
});

test('form, fatigue and scouting shift a match a little', () => {
  const c = career.newCareer({ seed: 1 });
  Object.assign(c, { form: 100, energy: 100 });
  const fresh = career.effective(c).stats;
  Object.assign(c, { form: 0, energy: 0, injured: 1 });
  const worn = career.effective(c).stats;
  for (const k of Object.keys(STATS)) assert.ok(fresh[k] >= worn[k] && fresh[k] - c.stats[k] <= 1, k);
  assert.ok(career.effective(c, true).stats.timing > worn.timing);
});

test("the coach's goal is counted from the match", () => {
  const t = career.newTally(),
    game = { players: [{ perfect: 0.05 }] };
  for (const e of [
    { type: 'hit', player: 0, err: 0.01, held: 0, name: 'Net kill', pt: { z: 1 } },
    { type: 'point', winner: 0, clean: true, shots: 12 },
    { type: 'hit', player: 0, err: 0.2, held: 0, name: 'Jump smash', pt: { z: 5 } },
    { type: 'point', winner: 0, clean: true, shots: 3 },
    { type: 'hit', player: 0, err: 0.2, held: 0, name: 'Clear', pt: { z: 5 } },
    { type: 'point', winner: 1, clean: false, shots: 3 },
  ])
    career.tally(t, e, game);
  assert.deepEqual([t.net, t.smash, t.clean, t.long, t.perfect, t.run, t.tidy], [1, 1, 2, 1, 1, 2, 1]);
});

const disk = () => {
  const data = {};
  return { getItem: k => data[k] ?? null, setItem: (k, v) => (data[k] = v) };
};
test('a career comes back from the save as it went in, part way through anything', () => {
  for (const stop of ['event', 'plan', 'match', 'result']) {
    const c = career.newCareer({ name: 'Ada', look: { shirt: CLOTH[8] }, seed: 9 });
    for (let i = 0; i < 60 && career.current(c).t !== stop; i++) {
      const item = career.current(c);
      if (item.t === 'event') career.decide(c, item.id, 0);
      if (item.t === 'match') career.finishMatch(c, career.matchSetup(c), tossMatch(career.matchSetup(c), seeded(1)));
      else career.advance(c);
    }
    const store = disk(),
      save = load(store);
    save.career = c;
    write(store, save);
    const back = career.restore(load(store).career);
    assert.deepEqual(back, JSON.parse(JSON.stringify(c)), stop);
    // and the same things happen next
    career.advance(c);
    career.advance(back);
    assert.deepEqual(JSON.parse(JSON.stringify(back)), JSON.parse(JSON.stringify(c)), stop);
  }
  assert.equal(career.restore(null), null);
  assert.equal(career.restore({ junk: 1 }), null);
});

test('a choice cannot be taken twice by reloading', () => {
  const c = career.newCareer({ seed: 2 });
  career.advance(c);
  const item = career.current(c);
  assert.equal(item.t, 'event');
  assert.ok(career.decide(c, item.id, 0));
  assert.equal(career.decide(c, item.id, 1), null);
});

test('an old save lands in the chapter at its level, with name, kit, stats and coins', () => {
  const stats = { speed: 7, footwork: 6, jump: 5, smash: 7, control: 6, timing: 5, stamina: 6 };
  const want = [
    [1, 'title'],
    [2, 'title'],
    [2, 'crossroads'],
    [4, 'title'],
    [5, 'title'],
  ];
  want.forEach(([ch, screen], stage) => {
    const store = disk();
    store.setItem(
      'feather-save',
      JSON.stringify({ version: 1, settings: {}, career: { name: 'Old', kit: 'gold', stats, coins: 300, stage } }),
    );
    const save = load(store),
      c = career.restore(save.career);
    assert.equal(save.version, VERSION);
    assert.deepEqual([c.name, c.look.shirt, c.stats, c.coins, c.ch], ['Old', CLOTH[4], stats, 330, ch]);
    // it picks the traits it has earned first
    const earned = [0, 1, 2, 2, 3][stage];
    for (let n = 0; n < earned; n++) assert.ok(career.takeTrait(c, career.offered(c)[0]), `${n + 1} of ${earned}`);
    assert.equal(career.current(c).t, screen);
    if (screen === 'crossroads') assert.ok(career.takePath(c, 'pro'));
  });
  const none = disk();
  none.setItem('feather-save', JSON.stringify({ version: 1, settings: {}, career: null }));
  assert.equal(load(none).career, null);
});

test('a career match is played by the game, and the same seed plays it the same way', () => {
  const c = career.newCareer({ seed: 5 });
  while (career.current(c).t !== 'match') {
    const item = career.current(c);
    if (item.t === 'event') career.decide(c, item.id, 0);
    career.advance(c);
  }
  const setup = career.matchSetup(c),
    a = playMatch(setup, seeded(3));
  assert.deepEqual(a, playMatch(setup, seeded(3)));
  assert.equal(c.played, 0, 'nothing is recorded until the match is finished');
  const data = career.finishMatch(c, setup, a);
  assert.equal(c.played, 1);
  assert.ok(data.total > 0 && career.current(c).t === 'result');
});

test('every drill feeds its shuttles, gives nothing for standing still, and ends', () => {
  for (const kind of Object.keys(career.DRILLS)) {
    const d = new career.Drill(kind, evenStats(3), { rng: seeded(5) });
    let over = false;
    for (let i = 0; i < 120 * 60 && !over; i++) {
      d.game.step(1 / 120);
      for (const e of d.game.events.splice(0)) d.event(e);
      over = d.tick();
    }
    assert.ok(over, `${kind} takes under a minute`);
    assert.deepEqual([d.fed, d.score], [career.DRILLS[kind].feeds, 0], kind);
  }
});
