// Opponents who talk, answers that count a little, and scenes that do not wear out.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as career from '../src/career/index.js';
import { RIVAL_TALK, STRANGER_TALK, REPLIES, LAST_WORDS, HEIGHT_TALK, HEIGHT_TIPS } from '../src/career/data/talk.js';
import { run, tossMatch } from '../tools/ladder.js';

const { editor, talk, stake } = career,
  meet = (place, week) => {
    const c = career.newCareer({ seed: 3 });
    editor.goTo(c, place, week);
    editor.toMatch(c);
    return c;
  };

test('every rival has something for every moment, short enough for a phone, and nothing is said twice in the data', () => {
  const all = [];
  for (const id of Object.keys(career.RIVALS))
    for (const k of ['huge', 'ahead', 'behind', 'level', 'won', 'lost']) {
      assert.ok(RIVAL_TALK[id][k].length >= 2, `${id} ${k}`);
      all.push(...RIVAL_TALK[id][k]);
    }
  for (const x of Object.values(HEIGHT_TALK)) all.push(...x.up, ...x.down);
  for (const list of [STRANGER_TALK, REPLIES, LAST_WORDS, HEIGHT_TIPS]) all.push(...Object.values(list).flat());
  assert.equal(new Set(all).size, all.length);
  for (const l of all) assert.ok(l.length <= 95 && !/[<>{}]/.test(l), l);
});

test('a line stays the same while the page is up, and is not heard again soon', () => {
  const c = meet('1', 4),
    s = career.matchSetup(c),
    line = talk.before(c, s);
  assert.ok(line);
  for (let i = 0; i < 5; i++) assert.equal(talk.before(c, career.matchSetup(c)), line);
  const said = [];
  const r = run(6, {
    play(setup, rng) {
      return tossMatch(setup, rng, 0.6);
    },
  });
  for (const m of r.matches) if (m.said) said.push(m.said);
  assert.ok(said.length > 12);
  said.forEach((l, i) => assert.ok(!said.slice(Math.max(0, i - 4), i).includes(l), l));
});

test('what is said never changes what happens', () => {
  const a = meet('2', 5),
    b = meet('2', 5);
  talk.before(a, career.matchSetup(a));
  assert.equal(a.seed, b.seed);
  assert.deepEqual(career.matchSetup(a).options, career.matchSetup(b).options);
});

test('a rival can be answered once, for a small effect, and the career remembers', () => {
  const c = meet('1', 4),
    s = career.matchSetup(c);
  talk.before(c, s);
  assert.equal(talk.replies(c, s).length, 3);
  const { nico, form } = c;
  assert.equal(talk.answer(c, s, 'constructor'), false);
  assert.ok(talk.answer(c, s, 'fire'));
  assert.deepEqual([c.nico, c.form], [nico - 4, form + 2]);
  const back = career.restore(JSON.parse(JSON.stringify(c)));
  assert.equal(talk.answer(back, career.matchSetup(back), 'fire'), false, 'not again after loading');
  const plain = meet('1', 0);
  talk.before(plain, career.matchSetup(plain));
  assert.equal(talk.replies(plain, career.matchSetup(plain)).length, 0, 'not in an ordinary match');
});

test('how the others feel about you changes how they talk', () => {
  const c = meet('4', 3); // Priya
  assert.equal(career.matchSetup(c).foe.id, 'priya');
  const lines = career.RIVALS.priya.lines;
  talk.addBond(c, 'priya', 20);
  assert.ok(lines.warm.includes(career.banter(c, 'priya')));
  talk.addBond(c, 'priya', -40);
  assert.ok(lines.cold.includes(career.banter(c, 'priya')));
});

test('the walk to the court is for matches that matter, and not two weeks running for the big ones', () => {
  const ordinary = meet('1', 0);
  assert.equal(stake.walkFor(ordinary, career.matchSetup(ordinary)), null);
  const c = meet('1', 4);
  assert.deepEqual(stake.walkFor(c, career.matchSetup(c)), { full: false, n: 0 });
  assert.equal(stake.walkFor(c, career.matchSetup(c)), null, 'once');
  editor.toFinal(c);
  assert.deepEqual(stake.walkFor(c, career.matchSetup(c)), { full: true, n: 1 });
  editor.toDecider(c);
  assert.equal(stake.walkFor(c, career.matchSetup(c)), null, 'not when it is picked up again');
});
