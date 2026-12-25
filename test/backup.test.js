import test from 'node:test';
import assert from 'node:assert/strict';
import { deflateSync } from 'three/examples/jsm/libs/fflate.module.js';
import { makeCode, readCode, describe, worth } from '../src/backup.js';
import { load, swap, before, blank, VERSION } from '../src/save.js';
import { PLAIN } from '../src/looks.js';
import * as career from '../src/career/index.js';
import { run, tossMatch } from '../tools/ladder.js';

const plain = x => JSON.parse(JSON.stringify(x)),
  disk = (data = {}, full = false) => ({
    data,
    getItem: k => data[k] ?? null,
    setItem(k, v) {
      if (full) throw new Error('full');
      data[k] = v;
    },
  }),
  played = seed => run(seed, { path: 'pro', play: (s, rng) => tossMatch(s, rng, 0.65) }).c,
  saved = (more = {}) => ({
    ...load(disk()),
    tutor: 'done',
    me: { name: 'Kai', look: { ...PLAIN }, play: 'allrounder' },
    ...more,
  });
// a code with a right checksum around anything at all
const forge = data => {
  const body = deflateSync(new TextEncoder().encode(JSON.stringify(data))),
    sum = body.reduce((h, b) => Math.imul(h ^ b, 16777619) >>> 0, 2166136261);
  return `FEATHER1.${Buffer.from([...body, sum >>> 24, (sum >>> 16) & 255, (sum >>> 8) & 255, sum & 255])
    .toString('base64')
    .replace(/=+$/, '')}.`;
};

test('a code brings back player, career and settings exactly, and stays short enough to send', () => {
  for (let seed = 1; seed <= 25; seed++) {
    const save = saved({ career: played(seed) });
    save.settings.musicVol = 0;
    const code = makeCode(save),
      { save: back, error } = readCode(code);
    assert.equal(error, undefined);
    assert.ok(code.length < 8000, `${code.length} letters`);
    assert.deepEqual(plain(back.career), plain(career.restore(plain(save.career))));
    assert.deepEqual([back.me, back.settings, back.tutor], [save.me, save.settings, 'done']);
  }
  assert.match(describe(saved({ career: played(1) })), /chapter \d, age \d+, won \d+ of \d+/);
});

test('a code survives what messages do to it, and says so when it did not', () => {
  const code = makeCode(saved({ career: career.newCareer({ name: 'Ada', seed: 4 }) }));
  const wrapped = `my code: \n${code.match(/.{1,40}/g).join('\n')}\n thanks!`;
  assert.equal(readCode(wrapped).save.career.name, 'Ada');
  assert.match(readCode(code.slice(0, -30)).error, /missing/);
  assert.match(readCode('hello').error, /not a Feather code/);
  assert.match(readCode('').error, /not a Feather code/);
  for (let i = 9; i < code.length - 1; i += 7) {
    const other = code[i] === 'A' ? 'B' : 'A';
    assert.ok(readCode(code.slice(0, i) + other + code.slice(i + 1)).error, `letter ${i}`);
    assert.ok(readCode(code.slice(0, i) + code.slice(i + 1)).error, `without letter ${i}`);
  }
});

test('nothing harmful or unusable gets in with a code', () => {
  const c = plain(career.newCareer({ name: 'Ada', seed: 4 }));
  c.feed[0].from = '"><img src=x onerror=alert(1)>';
  c.name = '<b>A name that is far too long</b>';
  const { save } = readCode(forge({ version: VERSION, settings: {}, me: null, career: c }));
  assert.ok(!/[<>=`]/.test(JSON.stringify({ ...save, career: { ...save.career, name: '' } })));
  assert.equal(save.career.name.length, 12);
  for (const bad of [
    null,
    [],
    'text',
    { version: VERSION },
    { version: VERSION, settings: {}, career: { v: 2, stats: {}, queue: [] } },
    { version: VERSION, settings: {}, career: 'yes' },
    { version: 1, career: {} },
  ])
    assert.ok(readCode(forge(bad)).error, JSON.stringify(bad));
  assert.match(readCode(forge({ version: VERSION + 1, me: {} })).error, /newer version/);
});

test('restoring keeps what belongs to the device, can be undone, and changes nothing when it fails', () => {
  const here = saved({ quality: 2, lab: { its: 'own' }, career: career.newCareer({ name: 'Here', seed: 1 }) }),
    { save: there } = readCode(makeCode(saved({ career: career.newCareer({ name: 'There', seed: 2 }) }))),
    store = disk();
  here.settings.picture = 'Saver';
  assert.equal(before(store), null);
  assert.ok(swap(store, here, there));
  const now = load(store);
  assert.deepEqual([now.career.name, now.quality, now.lab.its], ['There', 2, 'own']);
  assert.equal(now.settings.picture, 'Saver', 'how hard this device works is its own business');
  assert.equal(before(store).career.name, 'Here');
  assert.ok(swap(store, now, before(store)));
  assert.equal(load(store).career.name, 'Here');
  assert.equal(before(store).career.name, 'There');
  // a new phone has nothing to set aside
  const empty = disk();
  assert.ok(swap(empty, load(empty), there) && worth(load(empty)));
  assert.equal(before(empty), null);
  const full = disk({ 'feather-save': 'mine' }, true);
  assert.equal(swap(full, here, there), false);
  assert.equal(full.data['feather-save'], 'mine');
});

test('a reset starts from scratch, keeps sound and controls, and can be undone', () => {
  const here = saved({ quality: 1, career: career.newCareer({ name: 'Here', seed: 1 }) }),
    store = disk();
  here.settings.crowdVol = 1;
  here.backed = { at: 1, played: 0 };
  assert.ok(swap(store, here, blank(here)));
  const now = load(store);
  assert.deepEqual(
    [now.me, now.career, now.tutor, now.backed],
    [null, null, null, undefined],
    'the welcome shows again',
  );
  assert.deepEqual([now.settings.crowdVol, now.quality], [1, 1]);
  assert.ok(swap(store, now, before(store)));
  assert.equal(load(store).career.name, 'Here');
});
