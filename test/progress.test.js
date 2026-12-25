// Nobody gets strong fast. Players who try every trick go through whole careers, and must come out close to an honest one.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as career from '../src/career/index.js';
import { STATS } from '../src/stats.js';
import { SPONSORS, RACKETS, SHOES, ASKS } from '../src/career/data/gear.js';
import { seeded } from '../tools/simulate.js';

const { gear } = career,
  KEYS = Object.keys(STATS),
  weakest = (c, list = KEYS) => [...list].sort((a, b) => c.stats[a] + c.xp[a] - c.stats[b] - c.xp[b])[0],
  go = (c, id, opt) => career.available(c).some(a => a.id === id && !a.why) && career.act(c, id, opt) !== null;
// how each of them spends one slot of the week
const TRICKS = {
  honest(c) {
    if (c.energy < 45 && go(c, 'rest')) return true;
    if (career.chapter(c).school && c.grades < 55 && go(c, 'study')) return true;
    return go(c, 'train', { stat: weakest(c), drill: 0.4 }) || go(c, 'rest');
  },
  perfectDrills: c =>
    (c.energy < 30 && go(c, 'rest')) || go(c, 'train', { stat: weakest(c), drill: 1 }) || go(c, 'rest'),
  oneStat: c =>
    (c.energy < 30 && go(c, 'rest')) ||
    go(c, 'lesson', { stat: 'smash' }) ||
    go(c, 'train', { stat: 'smash', drill: 1 }) ||
    go(c, 'rest'),
  richLessons: c =>
    (c.energy < 30 && go(c, 'rest')) || go(c, 'lesson', { stat: weakest(c) }) || go(c, 'work') || go(c, 'rest'),
};
// gives points up all the time to train the bars again
TRICKS.shuffler = c => {
  if (!career.room(c)) career.drop(c, KEYS.toSorted((a, b) => c.stats[b] - c.stats[a])[0]);
  return TRICKS.perfectDrills(c);
};
// money first: the gym as soon as it can be had, and the physio for good
TRICKS.gymRat = c => {
  career.extras.buildGym(c);
  career.extras.hirePhysio(c, true);
  return TRICKS.perfectDrills(c);
};
function live(trick, wins, seed) {
  const rng = seeded(seed * 31),
    c = career.newCareer({ seed }),
    ends = [];
  for (let n = 0; n < 2500; n++) {
    const item = career.current(c);
    if (item.t === 'ending') return { c, ends };
    if (item.t === 'event') {
      // always the answer that trains or pays the most
      const worth = career.EVENT[item.id].choices.map(([, , fx], i) =>
        career.canChoose(c, career.EVENT[item.id], i)
          ? Object.values(fx.xp ?? {}).reduce((a, b) => a + b, 0) * 60 + (fx.c ?? 0)
          : -1e9,
      );
      career.decide(c, item.id, worth.indexOf(Math.max(...worth)));
    } else if (item.t === 'plan') {
      while (c.used < career.SLOTS && TRICKS[trick](c));
      for (const o of gear.offers(c)) gear.sign(c, o.id);
      while (career.buy(c, weakest(c)));
    } else if (item.t === 'match') {
      const setup = career.matchSetup(c),
        won = rng() < wins,
        best = { ...career.newTally(), long: 9, perfect: 40, net: 6, smash: 6, clean: 9, run: 6 };
      career.finishMatch(c, setup, { won, score: won ? [setup.target, 5] : [5, setup.target], tally: best });
      continue;
    } else if (item.t === 'trait') {
      assert.ok(career.takeTrait(c, career.offered(c, item.few ? 2 : 3)[0]));
      continue;
    } else if (item.t === 'recap')
      ends.push({
        sum: career.spent(c),
        ch: c.ch,
        again: c.again,
        mine: career.average(c.stats),
        top: Math.max(...KEYS.map(k => c.stats[k])),
        foes: career.powerNow(c),
        next: c.record.at(-1).next,
      });
    else if (item.t === 'crossroads') {
      career.takePath(c, career.pathBlock(c, 'academy') ? 'pro' : 'academy');
      continue;
    }
    career.advance(c);
  }
  assert.fail(`${trick}: the career never ends`);
}

test('no way of spending the weeks runs away from the opponents, or falls hopelessly behind', () => {
  for (const trick of Object.keys(TRICKS)) {
    const at = {};
    for (let seed = 1; seed <= 12; seed++) for (const e of live(trick, 0.95, seed).ends) (at[e.ch] ??= []).push(e);
    let last = 0;
    for (const [ch, list] of Object.entries(at)) {
      const mean = k => list.reduce((a, e) => a + e[k], 0) / list.length,
        ahead = mean('mine') - mean('foes');
      assert.ok(ahead < 0.7, `${trick}, chapter ${ch}: ${ahead.toFixed(2)} ahead`);
      if (trick === 'honest') assert.ok(ahead > -0.4, `honest, chapter ${ch}: ${ahead.toFixed(2)}`);
      assert.ok(mean('mine') > last + 0.2, `${trick}: nothing learned in chapter ${ch}`);
      last = mean('mine');
      for (const e of list) {
        assert.ok(e.top <= career.chapterFor(e.ch, 'pro').limit, `${trick}: past the limit`);
        assert.ok(e.sum <= career.chapterFor(e.ch, 'pro').budget, `${trick}: past the budget`);
      }
    }
  }
});

test('playing a drill never gives less than skipping it', () => {
  const gain = drill => {
    const c = career.newCareer({ seed: 3 });
    career.editor.toMatch(c);
    Object.assign(c, { used: 0, did: [], energy: 80 });
    career.act(c, 'train', { stat: 'speed', drill });
    return c.stats.speed + c.xp.speed;
  };
  let last = gain(null);
  for (const score of [0, 0.05, 0.3, 0.6, 1]) {
    assert.ok(gain(score) >= last, `a score of ${score}`);
    last = gain(score);
  }
  assert.ok(gain(1) > gain(null));
});

test('kits and paint are only for show', () => {
  const { extras } = career,
    c = career.newCareer({ seed: 4 });
  Object.assign(c, { ch: 5, path: 'pro', coins: 1e5 });
  const before = JSON.stringify([career.effective(c), career.weekly(c), career.pace(c, 'smash')]),
    plain = JSON.stringify(career.playerLook(c));
  for (const kind of ['kit', 'paint'])
    for (const x of extras.shop(c, kind)) {
      assert.ok(!('stats' in x), x.name);
      const { coins } = c;
      assert.ok(extras.wear(c, kind, x.id));
      assert.equal(c.coins, coins - x.price);
      assert.equal(JSON.stringify([career.effective(c), career.weekly(c), career.pace(c, 'smash')]), before, x.name);
      assert.notEqual(JSON.stringify(career.playerLook(c)), plain, x.name);
      extras.wear(c, kind, x.id);
      extras.wear(c, kind, x.id);
      assert.equal(c.coins, coins - x.price, 'paid for once');
      extras.wear(c, kind, x.id);
    }
  assert.equal(JSON.stringify(career.playerLook(c)), plain, 'and off again');
});

test('the gym and the physio help a little, and never past the season limit', () => {
  const { extras } = career,
    c = career.newCareer({ seed: 4 });
  assert.equal(extras.buildGym(Object.assign(c, { coins: 1e5 })), false, 'not at school');
  assert.equal(extras.hirePhysio(c, true), false);
  Object.assign(c, { ch: 5, path: 'pro' });
  while (extras.buildGym(c));
  assert.ok(extras.gymBoost(c) <= 1.1);
  for (const k of KEYS) c.stats[k] = career.limit(c);
  assert.equal(career.pace(c, 'smash'), 0);
  Object.assign(c, { coins: 30, strain: 40 });
  assert.ok(extras.hirePhysio(c, true));
  assert.equal(c.coins, 6, 'the first week is paid in advance');
  assert.equal(extras.physioWeek(c), 'left');
  assert.equal(c.strain, 40);
  const saved = career.restore(
    JSON.parse(JSON.stringify({ ...c, extras: { own: ['gold', 'cheat'], kit: 'candy', gym: 99 } })),
  );
  assert.deepEqual(saved.extras, { own: ['gold'], kit: null, paint: null, gym: 3, physio: false });
});

test('somebody who wins a lot still has something to save for on the world tour', () => {
  const { extras } = career,
    left = [];
  for (let seed = 1; seed <= 12; seed++) {
    const { c } = live('gymRat', 0.95, seed);
    left.push(c.coins);
    const rest = ['kit', 'paint'].flatMap(k => extras.shop(c, k)).reduce((n, x) => n + x.price, 0);
    assert.ok(c.coins < rest * 0.8, `${c.coins} coins against ${rest} still in the shop`);
  }
  const { c } = live('honest', 0.95, 1);
  assert.ok(c.coins > 950, 'the dearest kit can be had by saving for it');
});

test('winning moves you on, losing means another season, and nobody is stuck for ever', () => {
  const strong = [],
    weak = [];
  for (let seed = 1; seed <= 12; seed++) {
    strong.push(...live('honest', 0.8, seed).ends);
    weak.push(...live('honest', 0.15, seed).ends);
  }
  const rate = (list, next) => list.filter(e => e.next === next).length / list.length;
  assert.ok(rate(strong, 'again') < 0.12, `strong players repeat ${rate(strong, 'again')}`);
  assert.ok(rate(weak, 'again') > 0.4, `weak players repeat ${rate(weak, 'again')}`);
  for (const e of weak) assert.ok(e.again <= (career.chapterFor(e.ch, 'pro').need?.most ?? 0));
});

test('practice counts for more behind your level and for less ahead of it', () => {
  const at = n => {
    const c = career.newCareer({ seed: 3 });
    career.advance(c);
    for (const k of KEYS) c.stats[k] = n;
    return career.pace(c, 'smash');
  };
  assert.ok(at(2) > 1.8 * at(3.5) && at(3.5) > 0, `${at(2)} and ${at(3.5)}`);
  const c = career.newCareer({ seed: 3 });
  career.advance(c);
  c.stats.smash = career.limit(c);
  assert.equal(career.pace(c, 'smash'), 0);
  assert.equal(career.train(c, 'smash', 50), 0);
  c.coins = 1e6;
  assert.equal(career.buy(c, 'smash'), false);
  let n = 0;
  while (career.buy(c, weakest(c))) n++;
  assert.equal(n, career.CAMPS, 'money buys two points a season, however much there is');
});

test('the points of a chapter are never enough for everything, and moving one is not free', () => {
  for (const ch of career.CHAPTERS) assert.ok(ch.budget < ch.limit * 7 * 0.92, `chapter ${ch.n}`);
  const c = career.newCareer({ seed: 3 });
  career.advance(c);
  assert.equal(career.drop(c, 'speed'), false, 'only when they are all spent');
  for (let i = 0; i < 400; i++) career.train(c, KEYS[i % 7], 1);
  assert.equal(career.spent(c), career.budget(c));
  c.coins = 1e6;
  for (const k of KEYS) {
    assert.equal(career.train(c, k, 9), 0);
    assert.equal(career.buy(c, k), false);
  }
  const was = c.stats.speed;
  assert.ok(career.drop(c, 'speed'));
  assert.deepEqual([c.stats.speed, c.xp.speed, career.room(c), c.coins], [was - 1, 0, 1, 1e6]);
  assert.equal(career.drop(c, 'jump'), false, 'one at a time');
  let sessions = 0;
  while (career.room(c) && sessions < 20) (career.train(c, 'jump', career.TRAIN), sessions++);
  assert.ok(sessions >= 2, `${sessions} sessions`);
});

test('leaving a match is no way out of losing it, and a match cannot be skipped', () => {
  const c = career.newCareer({ seed: 5 });
  career.editor.toMatch(c);
  career.advance(c);
  assert.equal(career.current(c).t, 'match');
  career.startMatch(c);
  assert.equal(career.walkover(c, career.matchSetup(c)), false, 'once is forgiven');
  career.startMatch(c);
  const saved = career.restore(JSON.parse(JSON.stringify(c)));
  assert.equal(career.startsUsed(saved), 2, 'closing the page does not wipe it');
  assert.equal(career.walkover(saved, career.matchSetup(saved)), true);
  assert.deepEqual([saved.played, saved.won, career.current(saved).t], [1, 0, 'result']);
  assert.equal(career.startsUsed(saved), 0);
});

test('sponsors: one of each kind, a season long, paid only for what they asked', () => {
  const c = career.newCareer({ seed: 8 });
  career.editor.toMatch(c);
  assert.ok(
    gear.offers(c).every(o => o.why),
    'nobody has heard of you yet',
  );
  c.rep = 20;
  assert.ok(gear.sign(c, 'corner') && gear.sign(c, 'bakery'));
  assert.equal(gear.sign(c, 'corner'), false);
  assert.equal(gear.offers(c).length, 0);
  assert.equal(gear.inHand(c), 'trainer', 'you play with their racket');
  assert.equal(gear.take(c, 'racket', 'loaner'), false, 'and with no other');
  assert.equal(career.playerLook(c).logo, SPONSORS.bakery.logo);
  assert.equal(gear.allowance(c), SPONSORS.corner.weekly + SPONSORS.bakery.weekly);
  gear.count(c, 'wins', 4);
  const { coins, rep } = c,
    out = gear.settleDeals(c);
  assert.deepEqual(
    out.map(d => d.met),
    [true, false],
  );
  assert.equal(c.coins, coins + SPONSORS.corner.bonus);
  assert.equal(c.rep, rep);
  assert.ok(gear.owned(c, 'trainer'), 'the racket is yours to keep');
  c.ch = 2;
  assert.ok(!gear.offers(c).some(o => o.id === 'bakery'), 'let down, they do not call the next season');
});

test('gear is made of small trade-offs, and every brand has its rackets and its request', () => {
  for (const x of [...Object.values(RACKETS), ...Object.values(SHOES)]) {
    const v = Object.values(x.stats);
    assert.ok(v.reduce((a, b) => a + b, 0) <= 0.95 && Math.max(0, ...v) <= 0.9, x.name);
    for (const k of Object.keys(x.stats)) assert.ok(k in STATS, x.name);
  }
  for (const s of Object.values(SPONSORS)) {
    assert.ok(ASKS[s.ask[0]], s.name);
    for (const ch of s.ch) if (s.kind === 'racket') assert.ok(RACKETS[s.gives[ch]], `${s.name}, chapter ${ch}`);
  }
});
