// Every choice in the character maker has to give a whole, sensible person: for women and men, in the files that the game downloads and in what is drawn on them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { PARTS, PLAIN, RACKETS, OUTFITS, dressed, tidyLook, randomLook } from '../src/looks.js';
import { unpack } from '../src/people/file.js';
import { list, shapeOf, faceOf } from '../src/people/figure.js';
import { paintSkin, hasSleeve } from '../src/people/paint.js';
import { ALL } from '../src/people/bones.js';
import { racketShape } from '../src/people/gear.js';
import { seeded } from '../tools/simulate.js';
import { EXTRAS, extraLook, RIVALS, COACHES, FOLK } from '../src/career/data/people.js';

// A canvas that writes down what is drawn on it.
let drawn = [];
const pen = () =>
  new Proxy(
    { canvas: {} },
    {
      get: (o, k) =>
        k in o
          ? o[k]
          : (...a) => {
              drawn.push([k, ...a.filter(x => typeof x !== 'object')]);
              return k === 'measureText'
                ? { width: 10 }
                : /^create/.test(String(k))
                  ? { addColorStop() {} }
                  : undefined;
            },
      set: (o, k, v) => (drawn.push([k, typeof v === 'object' ? '' : v]), (o[k] = v), true),
    },
  );
globalThis.document = { createElement: () => ({ getContext: pen }) };

const DIR = new URL('../public/people/', import.meta.url),
  files = new Map(),
  file = name => {
    if (!files.has(name)) {
      const b = readFileSync(new URL(`${name}.bin`, DIR));
      files.set(name, unpack(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)));
    }
    return files.get(name);
  };
const SEXES = [false, true],
  keys = part => Object.keys(PARTS[part].of),
  look = l => dressed(tidyLook({ ...PLAIN, ...l }));
function made(l, { without = () => false, ...more } = {}) {
  const k = look(l),
    want = list(k),
    got = want.files.map(f => ({ ...f, file: without(f.name) ? null : file(f.name) })),
    plain = got.some(f => !f.file) ? file(`body-wear-${k.woman ? 'f' : 'm'}`) : null;
  return { k, want, ...shapeOf(k, want, { body: file(want.body), got, plain }, more) };
}
function whole(g, name) {
  const { position: p, normal: n, uv, skinIndex: si, skinWeight: sw } = g.attributes,
    f = g.index.array;
  const all = f.length / 3 + racketShape(dressed(PLAIN)).f.length / 3;
  assert.ok(all <= 30000, `${name}: ${all} triangles with the racket`);
  for (const i of f) if (i >= p.count) assert.fail(`${name}: a corner that does not exist`);
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.array[i * 3], p.array[i * 3 + 1], p.array[i * 3 + 2]];
    if (!(Math.abs(x) < 0.75 && y > -0.05 && y < 2.15 && Math.abs(z) < 0.6)) assert.fail(`${name}: ${x} ${y} ${z}`);
    if (!Number.isFinite(uv.array[i * 2] + uv.array[i * 2 + 1])) assert.fail(`${name}: paint`);
    let all = 0;
    for (let c = 0; c < 4; c++) {
      all += sw.array[i * 4 + c];
      if (sw.array[i * 4 + c] && si.array[i * 4 + c] >= ALL.length) assert.fail(`${name}: a bone that does not exist`);
    }
    if (Math.abs(all - 255) > 4) assert.fail(`${name}: the bones of a point add up to ${all}`);
    if (!(n.array[i * 3] || n.array[i * 3 + 1] || n.array[i * 3 + 2])) assert.fail(`${name}: no light on it`);
  }
}
// a number that is different for different shapes
const print = g => {
  const p = g.attributes.position.array;
  let s = 0;
  for (let i = 0; i < p.length; i++) s += p[i] * ((i % 11) + 1);
  return `${p.length} ${g.index.count} ${s.toFixed(4)}`;
};

test('every hairstyle with every fringe makes a whole head of hair, for women and men, also under a headband', () => {
  for (const hairStyle of keys('hairStyle'))
    for (const fringe of keys('fringe'))
      for (const headwear of ['none', 'tied']) {
        const woman = (fringe.length + headwear.length) % 2 === 1;
        whole(made({ hairStyle, fringe, headwear, dyed: 'streak', woman }).geometry, `${hairStyle} with ${fringe}`);
      }
});

test('no two hairstyles are the same, and a fringe changes the ones that have hair over the brow', () => {
  for (const woman of SEXES) {
    const styles = keys('hairStyle'),
      fringes = keys('fringe');
    assert.equal(new Set(styles.map(hairStyle => print(made({ woman, hairStyle }).geometry))).size, styles.length);
    assert.equal(
      new Set(fringes.map(fringe => print(made({ woman, hairStyle: 'short', fringe }).geometry))).size,
      fringes.length,
    );
  }
});

test('every face that can be chosen is there for women and men, and no choice looks like another', () => {
  // told apart by the shape of the head, or by what is drawn on it
  for (const woman of SEXES) {
    const body = file(`body-${woman ? 'f' : 'm'}`);
    for (const part of [
      'jaw',
      'gaze',
      'brows',
      'nose',
      'mouth',
      'beard',
      'mark',
      'eyewear',
      'ears',
      'socks',
      'build',
    ]) {
      const seen = new Map();
      for (const id of keys(part)) {
        const { k, geometry } = made({ woman, [part]: id });
        whole(geometry, `${part} ${id}`);
        for (const [name] of faceOf(k, 'neutral'))
          assert.ok(body.arrays[`s.${name}`] ?? body.arrays[`d.${name}`], `${name} is not in the body's file`);
        drawn = [];
        paintSkin(k, body.draw, body.at.chin - body.at.eye[1]);
        for (const call of drawn)
          for (const x of call) assert.ok(typeof x !== 'number' || Number.isFinite(x), `${part} ${id}: ${call}`);
        const mark = print(geometry) + JSON.stringify(drawn);
        assert.ok(!seen.has(mark), `${part}: ${id} looks like ${seen.get(mark)}`);
        seen.set(mark, id);
      }
    }
  }
});

test('every mood changes the face, and a head for close views is whole too', () => {
  for (const woman of SEXES) {
    const calm = print(made({ woman }).geometry);
    for (const mood of ['happy', 'angry', 'sad', 'surprised'])
      assert.notEqual(print(made({ woman }, { mood }).geometry), calm, mood);
    const g = made({ woman }, { fine: true }).geometry;
    assert.ok(g.index.count / 3 < 45000 && Array.from(g.attributes.position.array).every(Number.isFinite));
  }
});

test('everyone in the career has a look of their own, made only of choices a player has too', () => {
  const people = [...Object.values(RIVALS), ...Object.values(COACHES), ...Object.values(FOLK)].map(p => [
    p.name,
    p.look,
  ]);
  EXTRAS.forEach((e, i) => people.push([e[0], extraLook(i)]));
  const seen = new Map();
  for (const [name, look] of people) {
    const tidy = tidyLook(look);
    for (const k of Object.keys(PARTS)) assert.equal(tidy[k], look[k], `${name}: ${k}`);
    for (const k of ['skin', 'hair', 'eyes', 'shirt', 'dye']) assert.equal(tidy[k], look[k], `${name}: ${k}`);
    const id = [look.hairStyle, look.fringe, look.hair, look.gaze, look.skin].join();
    assert.ok(!seen.has(id), `${name} looks like ${seen.get(id)}`);
    seen.set(id, name);
  }
});

test('a look saved before some choices existed is still dressed whole', () => {
  const l = dressed({ hairStyle: 'mohawk', shirt: PLAIN.shirt });
  for (const k of Object.keys(PLAIN)) assert.ok(l[k] !== undefined, k);
  assert.equal(l.number, String(PLAIN.number));
  assert.equal(l.hairStyle, 'mohawk');
});

test('every ready-made outfit is made only of real choices, and no two are alike', () => {
  const seen = new Set();
  for (const [name, { wear }] of Object.entries(OUTFITS)) {
    const l = tidyLook({ ...PLAIN, ...wear });
    for (const k of Object.keys(wear)) assert.equal(l[k], wear[k], `${name}: ${k}`);
    seen.add(JSON.stringify(wear));
  }
  assert.equal(seen.size, Object.keys(OUTFITS).length);
  const rng = seeded(3);
  for (let i = 0; i < 60; i++) {
    const l = randomLook(rng);
    assert.ok(
      Object.values(OUTFITS).some(o => ['top', 'bottom', 'shirt', 'shorts', 'shoe'].every(k => o.wear[k] === l[k])),
      'strangers wear clothes that match',
    );
  }
});

test('the whole person is there in every build and in all clothes, and every point hangs on bones that add up', () => {
  for (const woman of SEXES)
    for (const build of keys('build'))
      for (const top of keys('top'))
        for (const [i, bottom] of keys('bottom').entries()) {
          const socks = keys('socks')[(i + top.length) % keys('socks').length],
            wrist = keys('wrist')[(i + build.length) % keys('wrist').length],
            hand = i % 2 ? 'left' : 'right';
          whole(
            made({ woman, build, top, bottom, socks, wrist, hand }).geometry,
            [woman, build, top, bottom, socks, wrist].join(' '),
          );
        }
});

test('even in the richest clothes with all that can be added, a player with a racket stays below 30,000 triangles', () => {
  const extras = { headwear: 'flower', fringe: 'choppy', wrist: 'both', ears: 'drops', eyewear: 'glasses' };
  for (const woman of SEXES)
    for (const top of keys('top'))
      for (const bottom of keys('bottom'))
        for (const hairStyle of ['wavy', 'wolf', 'curly', 'messy', 'braids'])
          whole(made({ ...extras, woman, top, bottom, hairStyle }).geometry, [woman, top, bottom, hairStyle].join(' '));
});

test('everything that can be worn has its file, for women and men', () => {
  for (const woman of SEXES)
    for (const part of ['top', 'bottom', 'headwear', 'hairStyle', 'fringe'])
      for (const id of keys(part))
        for (const hairStyle of ['short', 'afro', 'ponytail'])
          for (const f of list(look({ woman, hairStyle, [part]: id })).files) {
            assert.ok(existsSync(new URL(`${f.name}.bin`, DIR)), f.name);
            for (const c of file(f.name).colours ?? []) assert.ok(Number.isFinite(f.colours[c]), `${f.name}: ${c}`);
          }
});

test('a skirt always hangs below the waist and above the knee, with something under it', () => {
  for (const woman of SEXES)
    for (const bottom of ['skirt', 'mini', 'tiered', 'layered']) {
      const { arrays, colours } = file(`bottom-${bottom}-${woman ? 'f' : 'm'}`),
        y = c => Array.from(arrays.k, (k, i) => (colours[k] === c ? arrays.p[i * 3 + 1] * 1e-4 : NaN)).filter(v => v);
      const skirt = y('skirt'),
        knee = file(`body-${woman ? 'f' : 'm'}`).joints.LeftLeg[1];
      assert.ok(Math.max(...skirt) < 1.1 && Math.min(...skirt) > knee, `${bottom}: ${Math.min(...skirt)}`);
      assert.ok(y('under').length + y('leggings').length > 100, `${bottom}: nothing under it`);
    }
});

test('nobody is ever undressed or without hair: when a file is missing, a plain thing takes its place', () => {
  for (const woman of SEXES)
    for (const kind of [/^top/, /^bottom/, /shoes/, /^hair/, /./]) {
      const { geometry } = made({ woman }, { without: name => kind.test(name) }),
        bare = shapeOf(look({ woman }), list(look({ woman })), { body: file(`body-${woman ? 'f' : 'm'}`), got: [] });
      whole(geometry, String(kind));
      assert.ok(geometry.index.count > bare.geometry.index.count + 300, String(kind));
    }
});

test('a woman saved before clothes could be chosen keeps her skirt, and anyone may wear anything', () => {
  assert.equal(tidyLook({ woman: true }).bottom, 'skirt');
  assert.equal(tidyLook({ woman: false }).bottom, 'shorts');
  assert.equal(tidyLook({ woman: true, bottom: 'pants' }).bottom, 'pants');
  assert.equal(tidyLook({ woman: false, bottom: 'skirt', headwear: 'bow' }).headwear, 'bow');
});

test('three builds that are plain to see, for men and women, and sleeves on the arm that was asked for', () => {
  for (const woman of SEXES) {
    const { arrays, groups } = file(`body-${woman ? 'f' : 'm'}`),
      // how wide a part is on average, from the middle of its points
      wide = (build, part) => {
        const d = arrays[`d.${build}`],
          [from, n] = groups[part],
          left = [...new Set(arrays.f.subarray(from, from + n))].filter(i => arrays.p[i * 3] > 0),
          at = (i, c) => arrays.p[i * 3 + c] + (d ? d[i * 3 + c] : 0),
          mid = [0, 2].map(c => left.reduce((s, i) => s + at(i, c), 0) / left.length);
        return left.reduce((s, i) => s + Math.hypot(at(i, 0) - mid[0], at(i, 2) - mid[1]), 0) / left.length;
      };
    for (const part of ['upperarms', 'thighs', 'shins'])
      assert.ok(
        wide('slim', part) < wide('', part) * 0.98 && wide('', part) < wide('strong', part) * 0.98,
        `${part}: ${['slim', '', 'strong'].map(b => wide(b, part))}`,
      );
  }
  assert.ok(hasSleeve({ wrist: 'sleeve', hand: 'right' }, 'Right') && !hasSleeve({ wrist: 'sleeve' }, 'Left'));
  assert.ok(hasSleeve({ wrist: 'sleeve', hand: 'left' }, 'Left') && !hasSleeve({ wrist: 'one' }, 'Right'));
});

test('people are quick to download', () => {
  const size = name => statSync(new URL(name, DIR)).size,
    all = readdirSync(DIR).filter(f => f.endsWith('.bin'));
  assert.ok(all.reduce((s, f) => s + size(f), 0) < 6e6);
  const biggest = start => Math.max(...all.filter(f => f.startsWith(start)).map(size));
  assert.ok(biggest('body-') + biggest('top-') + biggest('bottom-') + biggest('worn-shoes') + biggest('hair-') < 1.2e6);
});

test('the racket is whole', () => {
  const all = [PLAIN, ...Object.values(RACKETS).map(r => ({ ...PLAIN, ...r.wear }))];
  for (const part of ['racketHead', 'racketStyle', 'racketFinish', 'racketMetal', 'racketWrap'])
    for (const v of Object.keys(PARTS[part].of)) all.push({ ...PLAIN, [part]: v });
  for (const l of all) {
    const s = racketShape(dressed(tidyLook(l)));
    assert.ok(s.f.length > 300 && s.f.every(i => i * 3 < s.p.length));
    assert.ok([...s.p, ...s.n, ...s.tone].every(Number.isFinite));
    // whatever it looks like, it is as long and as wide as every other one
    const y = s.p.filter((_, i) => i % 3 === 1),
      x = s.p.filter((_, i) => i % 3 === 0);
    assert.ok(Math.abs(Math.max(...y) - 0.683) < 0.004 && Math.abs(Math.max(...x) - 0.1058) < 0.004);
  }
});

test('a ready-made racket can be worn as it is', () => {
  for (const [id, { wear }] of Object.entries(RACKETS)) {
    const l = tidyLook({ ...PLAIN, ...wear });
    for (const k of Object.keys(wear)) assert.equal(l[k], wear[k], `${id}: ${k}`);
  }
});
