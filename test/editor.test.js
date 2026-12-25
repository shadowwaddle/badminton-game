import test from 'node:test';
import assert from 'node:assert/strict';
import * as career from '../src/career/index.js';
import { STATS } from '../src/stats.js';

const { editor } = career;
const snap = c => [c.stats, ...Object.keys(editor.METERS).map(k => c[k])];

test('the editor reaches every week of every chapter, and you arrive as you were', () => {
  const c = career.newCareer({ seed: 4 });
  editor.setAll(c, 7);
  editor.set(c, 'coins', 500);
  editor.set(c, 'grades', 20);
  for (const p of [...editor.PLACES, ...[...editor.PLACES].reverse()]) {
    const weeks = career.chapterFor(p.ch, p.path ?? 'academy').weeks;
    weeks.forEach((w, i) => {
      const before = JSON.stringify(snap(c));
      editor.goTo(c, p.id, i);
      assert.equal(JSON.stringify(snap(c)), before, `${p.id} week ${i}`);
      assert.equal(editor.placeOf(c), p.id);
      if (i) assert.equal(c.week, i);
      assert.ok(career.restore(JSON.parse(JSON.stringify(c))));
      if (!w.play) return;
      assert.ok(editor.toMatch(c));
      assert.equal(c.week, i, `${p.id} week ${i}: the match is this week's`);
      const s = career.matchSetup(c);
      assert.ok(s.foe.name && s.options.stats[0]);
    });
  }
});

test('a career can be won or lost from end to end with the shortcuts alone', () => {
  for (const won of [true, false]) {
    const c = career.newCareer({ seed: 9 });
    let n = 0;
    for (; career.current(c).t !== 'ending' && n < 400; n++) {
      if (career.current(c).t === 'crossroads') career.takePath(c, 'pro');
      else if (career.current(c).t === 'trait') career.takeTrait(c, career.offered(c)[0]);
      else if (career.current(c).t === 'match') assert.ok(editor.settle(c, won));
      else if (!editor.toMatch(c)) editor.skipWeek(c);
    }
    assert.equal(career.current(c).t, 'ending', `${n} steps`);
    assert.equal(c.won, won ? c.played : 0);
    assert.equal(c.record.length, won ? 5 : 12, 'a loser plays every season there is');
    assert.equal(career.legacy(c).id === 'gold', won);
  }
});

test('the usual level rises from chapter to chapter', () => {
  const n = ['1', '2', '3pro', '4', '5'].map(editor.usual);
  assert.deepEqual(
    n,
    [...n].sort((a, b) => a - b),
  );
  assert.ok(n[4] > n[0]);
});

test('values stay inside their limits, and every ending can be opened', () => {
  const c = career.newCareer({ seed: 2 });
  editor.set(c, 'speed', 99);
  editor.set(c, 'smash', -4);
  editor.set(c, 'energy', 'x');
  editor.set(c, 'coach', 'nobody');
  assert.deepEqual([c.stats.speed, c.stats.smash, c.energy, c.coach], [10, 1, 0, 'ruth']);
  assert.ok(Object.keys(STATS).every(k => c.stats[k] >= 1));
  for (const id of Object.keys(career.ENDINGS)) {
    editor.goToEnding(c, id);
    assert.equal(career.legacy(c).id, id);
  }
  editor.goToCrossroads(c);
  assert.equal(career.current(c).t, 'crossroads');
});
