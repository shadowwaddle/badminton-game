// What a match is worth, what comes of it, a best of three that can be stopped and carried on, and the three difficulties.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as career from '../src/career/index.js';
import { LEVELS } from '../src/ai.js';
import { STATS } from '../src/stats.js';
import { run, tossMatch } from '../tools/ladder.js';

const { editor, stake } = career,
  plain = x => JSON.parse(JSON.stringify(x)),
  at = (place, week) => {
    const c = career.newCareer({ seed: 7 });
    editor.goTo(c, place, week);
    editor.toMatch(c);
    return c;
  };

test('most matches are ordinary, a few are big, and only finals, duels and must-wins are huge', () => {
  const n = [0, 0, 0];
  for (let seed = 1; seed <= 40; seed++) {
    const r = run(seed, { play: (s, rng) => tossMatch(s, rng, 0.55) });
    for (const m of r.matches) {
      n[m.level]++;
      if (m.round === 'Final') assert.equal(m.level, 2);
    }
  }
  const all = n[0] + n[1] + n[2];
  assert.ok(n[0] / all > 0.4, `ordinary ${n[0]} of ${all}`);
  assert.ok(n[2] / all > 0.06 && n[2] / all < 0.25, `huge ${n[2]} of ${all}`);
});

test('importance: tryouts are ordinary, a semi-final is big, a final is huge and best of three', () => {
  const c = at('1', 0);
  assert.equal(career.fixture(c).level, 0);
  assert.equal(career.fixture(at('1', 4)).level, 1, 'Nico is never just anybody');
  const cup = at('2', 5),
    seen = [];
  while (career.current(cup).t === 'match') {
    const f = career.fixture(cup);
    seen.push([f.round, f.level, f.win]);
    editor.settle(cup, true);
    career.advance(cup);
  }
  assert.deepEqual(seen, [
    ['Quarter-final', 0, 1],
    ['Semi-final', 1, 1],
    ['Final', 2, 2],
  ]);
});

test('a rival who is level with you after three meetings gets one duel a season', () => {
  const c = at('1', 4);
  c.h2h.nico = { w: 2, l: 1, last: { won: true, score: [7, 5], where: 'here' } };
  const f = career.fixture(c);
  assert.deepEqual([f.level, f.win, f.duel], [2, 2, true]);
  editor.settle(c, true);
  assert.equal(stake.duel(c, 'nico'), false, 'not twice');
});

test('the last chance below the line is a must-win', () => {
  const c = at('1', 9);
  c.table.find(r => r.id === 'you').pts = 0;
  for (const r of c.table) if (r.id !== 'you') r.pts = 500;
  assert.ok(stake.mustWin(c));
  const f = career.matchSetup(c);
  assert.deepEqual([f.level, f.win], [2, 1], 'huge, and still one game');
  assert.match(f.stakes.lose, /season starts again/);
  c.again = 2;
  assert.equal(stake.mustWin(c), false, 'the wildcard is coming');
});

test('what is said before a match is what happens after it', () => {
  for (const won of [true, false])
    for (let seed = 1; seed <= 15; seed++) {
      const c = at(['1', '2', '3pro', '4', '5'][seed % 5], 3 + (seed % 4));
      if (seed % 2) editor.toFinal(c);
      if (career.current(c).t !== 'match') continue;
      const s = career.matchSetup(c),
        place = career.rankOf(c),
        promised = stake.placeWith(c, stake.winPoints(c, s.spec)),
        pts = c.table[0].pts,
        { form } = c;
      const tally = career.newTally(); // no coach's goal
      tally.tidy = 99;
      const d = career.finishMatch(c, s, { won, score: won ? [11, 3] : [3, 11], tally });
      assert.equal(career.rankOf(c), won ? promised : place);
      assert.equal(c.table[0].pts - pts, won ? stake.winPoints(c, s.spec) : 0);
      assert.ok(won ? c.form >= Math.min(100, form + 9) : c.form === Math.max(0, form + stake.IMPACT[s.level].form[1]));
      assert.ok(d.moved.length && (d.next === null || /table|ranking/.test(d.next)));
    }
});

test('a huge loss hurts, and the way back is short', () => {
  const c = at('2', 3);
  c.rep = 30;
  career.gear.sign(c, 'northline');
  editor.toFinal(c);
  const { coins } = c;
  editor.settle(c, false);
  assert.ok(c.deals.quiet && c.sore);
  assert.equal(career.gear.allowance(c), 0);
  assert.ok(c.coins >= coins, 'nothing you have is taken away');
  career.advance(c);
  while (career.current(c).t !== 'plan') {
    if (career.current(c).t === 'event') career.decide(c, career.current(c).id, 0);
    career.advance(c);
  }
  assert.equal(career.gear.allowance(c), 7, 'they are back after a week');
  editor.toMatch(c);
  const d = (editor.settle(c, true), career.current(c).data);
  assert.ok(d.notes.some(n => /Back on your feet/.test(n)));
  assert.equal(c.sore, null);
});

test('losing everything does not break anybody: form, trust and coins stay inside their limits', () => {
  const c = career.newCareer({ seed: 3 });
  for (let n = 0; n < 300 && career.current(c).t !== 'ending'; n++) {
    if (career.current(c).t === 'match') editor.settle(c, false);
    else if (career.current(c).t === 'crossroads') career.takePath(c, 'pro');
    else if (career.current(c).t === 'trait') career.takeTrait(c, career.offered(c, 2)[0]);
    else if (!editor.toMatch(c)) editor.skipWeek(c);
    assert.ok(c.form >= 0 && c.coins >= 0 && Object.values(c.trust).every(t => t >= 0));
  }
  assert.equal(career.current(c).t, 'ending');
});

test('a best of three can be stopped between games, and a lost game stays lost', () => {
  let c = at('2', 5);
  assert.ok(editor.toFinal(c));
  career.startMatch(c);
  career.finishGame(c, [7, 11], { ...career.newTally(), net: 2 });
  for (let i = 0; i < 4; i++) c = career.restore(plain(c)); // closed and opened again, as often as you like
  assert.equal(career.startsUsed(c), 0, 'stopping between games costs nothing');
  assert.ok(career.between(c));
  const s = career.matchSetup(c);
  assert.deepEqual(s.games, [[7, 11]]);
  assert.equal(career.progress(c).tally.net, 2);
  assert.equal(career.walkover(c, s), false);
  // leaving in the middle of the second: once
  career.startMatch(c);
  c = career.restore(plain(c));
  assert.equal(career.startsUsed(c), 1);
  assert.equal(career.walkover(c, s), false);
  career.startMatch(c);
  // the one that was forgiven is remembered in the third game too
  career.finishGame(c, [11, 4], career.newTally());
  assert.equal(career.startsUsed(c), 1);
  career.startMatch(c);
  c = career.restore(plain(c));
  assert.equal(career.walkover(c, career.matchSetup(c)), true);
  assert.deepEqual(career.current(c).data.score, [1, 2]);
  assert.equal(career.progress(c).games.length, 0);
});

test('the coach offers three small, even trades for the next game only', () => {
  const c = at('2', 5);
  assert.equal(career.setTactic(c, 'attack'), false, 'only between games');
  editor.toDecider(c);
  const before = career.effective(c).stats;
  for (const id of Object.keys(career.TACTICS)) {
    const v = Object.values(career.TACTICS[id].stats);
    assert.ok(v.reduce((a, b) => a + b, 0) <= 0.21 && Math.max(...v) <= 0.4, id);
    assert.ok(career.setTactic(c, id));
    const now = career.effective(c);
    for (const [k, d] of Object.entries(career.TACTICS[id].stats))
      assert.ok(Math.abs(now.stats[k] - Math.max(1, before[k] + d)) < 1e-9, `${id} ${k}`);
    assert.ok(now.why.some(w => w.startsWith(career.TACTICS[id].label)));
  }
  for (const style of Object.keys(career.STYLES))
    for (const behind of [true, false]) assert.equal(new Set(career.tacticsFor(style, behind)).size, 3);
  career.startMatch(c);
  career.finishGame(c, [11, 9], career.newTally());
  assert.equal(career.progress(c).tactic, null);
});

test('medium is what the career always was, and hard is County or better from the first match', () => {
  const foe = (diff, place, week = 1) => {
    const c = at(place, week);
    editor.set(c, 'diff', diff);
    return career.matchSetup(c).foe;
  };
  // the first opponent of all, as it was before there was a choice
  const c = career.newCareer({ seed: 1 }),
    first = career.opponent(c, 'nico');
  assert.deepEqual(first.level, { ...career.mindAt(career.skillNow(c), career.STYLES.allrounder), wits: 0 });
  const nico = career.powerNow(c) + career.RIVALS.nico.edge;
  assert.ok(
    Math.abs(first.stats.speed - (nico + Math.max(-0.35, (career.average(c.stats) - career.powerNow(c)) * 0.35))) <
      1e-9,
  );
  for (const { id: place } of editor.PLACES) {
    const [e, m, h] = ['easy', 'medium', 'hard'].map(d => foe(d, place, 3));
    assert.deepEqual(h.stats, m.stats, 'no stronger, only better');
    assert.ok(e.level.react > m.level.react && m.level.react > h.level.react, place);
    assert.ok(h.level.react <= LEVELS.County.react + 0.001, place);
    assert.ok(h.level.timing <= LEVELS.County.timing && h.level.timing >= LEVELS.Elite.timing);
    for (const k of Object.keys(STATS)) assert.ok(e.stats[k] <= m.stats[k]);
  }
});

test('the difficulty can change before a season and not in the middle of one', () => {
  const c = career.newCareer({ seed: 2, diff: 'hard' });
  assert.equal(career.diffId(c), 'hard');
  assert.ok(career.setDiff(c, 'easy'));
  assert.equal(career.setDiff(c, 'constructor'), false);
  career.advance(c);
  career.current(c);
  assert.equal(career.setDiff(c, 'hard'), false);
  const r = run(4, { diff: 'hard', play: (s, rng) => tossMatch(s, rng, 0.9) });
  assert.equal(career.legacy(r.c).diff, 'Played on Hard');
  r.c.record[0].diff = 'easy';
  assert.match(career.legacy(r.c).diff, /1 on Easy, \d+ on Hard/);
});

test('an old save is on medium, and nonsense in the new fields is thrown out', () => {
  const old = plain(at('2', 5));
  for (const k of ['diff', 'bond', 'told', 'sore', 'walks', 'duel']) delete old[k];
  old.started = { key: 'x', n: 1 };
  const c = career.restore(old);
  assert.equal(c.diff, 'medium');
  assert.deepEqual([c.started.n, c.started.games, c.bond, c.told], [1, [], {}, []]);
  const bad = career.restore({
    ...plain(at('2', 5)),
    diff: '__proto__',
    bond: { priya: 1e9, mallory: 5, ines: 'x' },
    told: [1, 'a', {}],
    sore: { a: 1 },
    walks: { n: -4, key: 7 },
    started: {
      key: 'k',
      n: 99,
      games: [
        [1, 'x'],
        [11, 3],
        [11, 4],
        [5, 11],
      ],
      tactic: 'toString',
      tally: { net: 1e9 },
    },
  });
  assert.equal(bad.diff, 'medium');
  assert.deepEqual([bad.bond, bad.told, bad.sore, bad.walks], [{ priya: 100 }, ['a'], null, { n: 0, key: null }]);
  assert.deepEqual([bad.started.n, bad.started.games, bad.started.tactic, bad.started.tally.net], [2, [], null, 999]);
  assert.equal(career.restore({ ...plain(at('1', 1)), started: 'x' }).started, null);
});

test('the editor reaches a final and a deciding game from anywhere', () => {
  for (const { id } of editor.PLACES) {
    const c = at(id, 1);
    assert.ok(editor.toDecider(c), id);
    assert.deepEqual(career.gamesWon(career.matchSetup(c).games), [1, 1]);
    assert.ok(editor.settle(c, false));
    assert.deepEqual(career.current(c).data.score, [1, 2]);
  }
});
