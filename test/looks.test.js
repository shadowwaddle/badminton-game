// Every choice in the character maker has to give a whole, sensible head.
import test from 'node:test';
import assert from 'node:assert/strict';
import { PARTS, PLAIN, OUTFITS, dressed, tidyLook, randomLook } from '../src/looks.js';
import { buildHead } from '../src/head.js';
import { skirt, collar, wrists } from '../src/wear.js';
import { buildBody, buildOf, weave, hasSleeve } from '../src/body.js';
import { seeded } from '../tools/simulate.js';
import { EXTRAS, extraLook, RIVALS, COACHES, FOLK } from '../src/career/data/people.js';

const head = look => buildHead(dressed(tidyLook({ ...PLAIN, ...look })));
const mark = h => h.reduce((s, [p], i) => s + (i % 7) * p.x + p.y * 3 + p.z * 5, h.length).toFixed(3);

test('every hairstyle with every fringe makes a head of real points, inside its own part of the paint', () => {
  for (const hairStyle of Object.keys(PARTS.hairStyle.of))
    for (const fringe of Object.keys(PARTS.fringe.of))
      for (const headwear of ['none', 'tied']) {
        const h = head({ hairStyle, fringe, headwear, dyed: 'streak', woman: fringe.length % 2 === 1 });
        assert.ok(h.length > 5000 && h.length < 48000, `${hairStyle}: ${h.length} points`);
        for (const [p, n, u, v] of h)
          assert.ok(
            [p.x, p.y, p.z, n.x, n.y, n.z].every(Number.isFinite) &&
              u >= 0 &&
              u <= 128.01 &&
              v >= 0 &&
              v <= 128 &&
              p.y > 1.1 &&
              p.y < 2.3 &&
              Math.abs(p.x) < 0.45,
            `${hairStyle} with ${fringe}`,
          );
      }
});

test('no two hairstyles are the same, and a fringe changes the ones that have hair over the brow', () => {
  const styles = Object.keys(PARTS.hairStyle.of);
  assert.equal(new Set(styles.map(hairStyle => mark(head({ hairStyle })))).size, styles.length);
  const fringes = Object.keys(PARTS.fringe.of);
  assert.equal(new Set(fringes.map(fringe => mark(head({ hairStyle: 'short', fringe })))).size, fringes.length);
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

test('clothes with a shape of their own are whole, and a skirt always hangs below the waist and above the knee', () => {
  for (const top of Object.keys(PARTS.top.of))
    for (const bottom of Object.keys(PARTS.bottom.of))
      for (const wrist of Object.keys(PARTS.wrist.of)) {
        const k = dressed({ top, bottom, wrist });
        assert.equal(!!k.skirt, top === 'dress' || ['skirt', 'mini', 'tiered', 'layered'].includes(bottom));
        const parts = [collar(k), ...wrists(k).map(w => w[1]), ...(k.skirt ? [skirt(k)] : [])];
        for (const [p, n, u, v] of parts.flat())
          assert.ok([p.x, p.y, p.z, n.x, n.y, n.z, u, v].every(Number.isFinite), `${top} ${bottom} ${wrist}`);
        if (k.skirt) {
          const y = skirt(k).map(([p]) => p.y);
          assert.ok(Math.max(...y) < 1 && Math.min(...y) > 0.6 && Math.min(...y) < 0.78);
        }
      }
});

test('a woman saved before clothes could be chosen keeps her skirt, and anyone may wear anything', () => {
  assert.equal(tidyLook({ woman: true }).bottom, 'skirt');
  assert.equal(tidyLook({ woman: false }).bottom, 'shorts');
  assert.equal(tidyLook({ woman: true, bottom: 'pants' }).bottom, 'pants');
  assert.equal(tidyLook({ woman: false, bottom: 'skirt', headwear: 'bow' }).headwear, 'bow');
});

test('the body is whole in every build and in all clothes, inside the paint, and every point hangs on bones that add up', () => {
  for (const woman of [false, true])
    for (const build of Object.keys(PARTS.build.of))
      for (const top of Object.keys(PARTS.top.of))
        for (const [i, bottom] of Object.keys(PARTS.bottom.of).entries()) {
          const socks = Object.keys(PARTS.socks.of)[(i + top.length) % 6],
            wrist = Object.keys(PARTS.wrist.of)[(i + build.length) % 6],
            name = [woman, build, top, bottom, socks, wrist].join(' ');
          let points = 0,
            triangles = 0;
          for (const part of buildBody(dressed(tidyLook({ woman, build, top, bottom, socks, wrist }))))
            weave(
              part,
              (p, n, u, v, w) => {
                assert.ok([p.x, p.y, p.z, n.x, n.y, n.z].every(Number.isFinite), name);
                assert.ok(Math.abs(n.length() - 1) < 1e-6, `${name}: no light on it`);
                assert.ok(u >= 0 && u <= 128 && v >= 0 && v <= 128, `${name}: ${u} ${v}`);
                const all = Object.values(w);
                assert.ok(all.every(x => x > -1e-9) && Math.abs(all.reduce((a, b) => a + b) - 1) < 1e-6, name);
                return points++;
              },
              () => triangles++,
            );
          assert.ok(triangles < 3900, `${name}: ${triangles} triangles`);
        }
});

test('three builds that are plain to see, for men and women, and sleeves on the arm that was asked for', () => {
  for (const woman of [false, true]) {
    const [slim, athletic, strong] = ['slim', 'athletic', 'strong'].map(build => buildOf({ woman, build }));
    for (const part of ['shoulder', 'arm', 'leg', 'chest'])
      assert.ok(slim[part] < athletic[part] * 0.95 && athletic[part] < strong[part] * 0.95, part);
  }
  assert.ok(hasSleeve({ wrist: 'sleeve', hand: 'right' }, 'Right') && !hasSleeve({ wrist: 'sleeve' }, 'Left'));
  assert.ok(hasSleeve({ wrist: 'sleeve', hand: 'left' }, 'Left') && !hasSleeve({ wrist: 'one' }, 'Right'));
});
