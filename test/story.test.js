// Leaving the career in the middle: whoever comes back must be at the same line, and everything after it must go as it would have gone.
import test from 'node:test';
import assert from 'node:assert/strict';
import { use, begin, w } from '../src/story/kit.js';
import { fresh, night, weekend } from '../src/story/year.js';
import { CHAPTERS, jump } from '../src/story/chapters.js';
import { memory, Left, Changed } from '../src/story/today.js';

const copy = v => JSON.parse(JSON.stringify(v));
// a number from 0 to 1 that is always the same for the same place
const chance = (...at) => {
  let h = 2166136261;
  for (const n of at) h = Math.imul(h ^ n, 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822519);
  return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
};
const nothing = new Proxy(() => {}, {
  get: (_, k) => (k === 'then' ? undefined : k === Symbol.toPrimitive ? () => 0 : nothing),
  apply: () => undefined,
});

// A stage without a screen. Its answers hang only on how many there have been, so that a day can be played twice.
function theatre(seed) {
  const t = { seen: [], stop: Infinity, steps: 0, kept: null, fixed: {}, mid: 0 };
  const today = memory(day => (t.kept = copy(day)));
  const answers = () => t.kept?.done.length ?? 0,
    luck = (k = 0) => chance(seed, answers(), k);
  // the page is closed here
  const step = async what => {
    t.seen.push(what);
    if (++t.steps < t.stop) return;
    today.leave();
    await new Promise(() => {});
  };
  let clock = 0;
  const match = async (id, { target = 11, from = [0, 0], eye, stop, one }) => {
    const s = [...from];
    let stopped = false;
    while (Math.max(...s) < target && !stopped) {
      await step(`${id} ${s.join('-')}`);
      const mine = luck(s[0] * 40 + s[1]) < 0.5;
      s[mine ? 0 : 1]++;
      const over = Math.max(...s) >= target;
      eye?.([...s], mine, {
        phase: over ? 'over' : 'point',
        server: mine ? 0 : 1,
        players: [{ shown: 0 }, { level: {} }],
      });
      stopped = one || !!stop?.(s);
      if (over || stopped) {
        t.mid++;
        await step(`${id} over ${s.join('-')}`);
      }
    }
    return stopped ? { won: null, score: s, stopped, shown: 0 } : { won: s[0] > s[1], score: s, shown: 0 };
  };
  const real = {
    ...Object.fromEntries(
      'move hold offer racketIn shot ahead paintRules board clear look bw rule4 today open'
        .split(' ')
        .map(k => [k, () => {}]),
    ),
    today: () => (w.news = []),
    inCar: (_, x, m) => ({ x, ...m }),
    inBus: (x, m) => ({ x, ...m }),
    atTable: (x, m) => ({ x, ...m }),
    ui: nothing,
    sound: nothing,
    hall: nothing,
    sfx: nothing,
    easy: { on: false },
    say: (who, text) => step(`${who}: ${text}`),
    tell: text => step(text),
    paper: rows => step(JSON.stringify(rows)),
    shoes: () => step('shoes'),
    reel: () => step('reel'),
    day: async (_, name, text) => (await step(`${name}. ${text}`), (w.news = [])),
    card: async html => (await step(html), 0),
    ask: async options => {
      await step(JSON.stringify(options));
      return Math.floor(luck() * options.length);
    },
    rally: async () => luck() < 0.6,
    corners: async () => luck() < 0.6,
    lesson: async () => luck(),
    slow: async (_, { eye } = {}) => {
      const n = Math.floor(luck() * 40);
      for (let i = 1; i <= n; i++) eye?.(i);
      return n;
    },
    match,
    lena: o => match('lena', { ...o, target: o.to }),
    clock: {
      start: m => (clock = m * 60),
      skip: m => (clock -= m * 60),
      left: () => clock,
      stop: () => (clock = 0),
    },
    fixed: { get: k => t.fixed[k] ?? null, set: (k, r) => (t.fixed[k] = r) },
  };
  use(today.wrap(real));
  return { t, today };
}

// One day, broken off at these steps
async function day(go, morning, seed, breaks) {
  const { t, today } = theatre(seed);
  let kept = null;
  for (const stop of [...breaks, Infinity]) {
    begin(copy(morning));
    t.steps = 0;
    t.stop = stop;
    today.begin(kept && copy(kept));
    try {
      await go();
      today.finish();
      return { w: copy(w), seen: t.seen, kept: t.kept, mid: t.mid };
    } catch (e) {
      if (!(e instanceof Left)) throw e;
      kept = t.kept;
      t.seen.push('LEFT');
    }
  }
}

for (const [ch, how, n] of [
  [0, 'mid', 6],
  [1, 'mid', 3],
  [2, 'low', 2],
  [2, 'top', 2],
  [3, 'mid', 4],
  [4, 'low', 2],
  [4, 'top', 3],
  [5, 'low', 3],
  [5, 'mid', 3],
  [5, 'top', 3],
])
  test(`chapter ${ch}, ${how}: whoever leaves in the middle of a day comes back to the same place`, async () => {
    let left = 0,
      mid = 0;
    for (let seed = 1; seed <= n; seed++) {
      if (ch < 2) begin(Object.assign(fresh(seed * 7919), { ch }));
      else jump(ch, 1, how);
      w.seed = seed * 104729;
      if (ch === 3) w.fate.way = undefined;
      for (const wk of CHAPTERS[ch].weeks) {
        if (wk.skip?.()) {
          w.week++;
          continue;
        }
        for (const [j, [name, go]] of wk.days.entries()) {
          const morning = copy(w),
            at = seed * 1000 + w.week * 10 + j,
            whole = await day(go, morning, at, []),
            size = whole.seen.length,
            breaks = [0.3, 0.55, 0.8].map(k => 1 + Math.floor(chance(at, k * 100) * size * k)),
            pieces = await day(go, morning, at, breaks);
          left += pieces.seen.filter(l => l === 'LEFT').length;
          mid += whole.mid;
          assert.equal(
            JSON.stringify(pieces.w),
            JSON.stringify(whole.w),
            `week ${w.week}, ${name}, broken off at ${breaks}`,
          );
          // nothing is lost, and only the line where he left is shown again
          const again = [];
          pieces.seen.forEach((l, i) => {
            if (l === 'LEFT') return;
            // at a choice, or before a first point, the line before it is there again as well
            if (
              pieces.seen[i - 1] === 'LEFT' &&
              !/^\w+ over \d+-\d+$/.test(again.at(-1)) &&
              again.lastIndexOf(l) >= again.length - 2 &&
              again.includes(l)
            )
              again.length = again.lastIndexOf(l);
            again.push(l);
          });
          assert.deepEqual(again, whole.seen, `week ${w.week}, ${name}`);
          begin(whole.w);
          night(j < wk.days.length - 2);
        }
        if (wk !== CHAPTERS[ch].weeks.at(-1)) weekend();
      }
    }
    assert.ok(left > n, `${left} times left`);
  });

test('a story that has changed since says so, and the day can begin again', async () => {
  const { t, today } = theatre(1);
  begin(fresh(1));
  today.begin({ done: [['corners', true]], read: 0, part: null, clock: null });
  const kit = await import('../src/story/kit.js');
  await assert.rejects(() => kit.ask(['Yes', 'No']), Changed);
  today.begin();
  assert.equal(typeof (await kit.ask(['Yes', 'No'])), 'number');
  assert.equal(t.kept.done.length, 1);
});
