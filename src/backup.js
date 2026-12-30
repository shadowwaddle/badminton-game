// A whole save as a code to copy, and back again. A code may come from anywhere, so nothing in it is trusted.
import { deflateSync, inflateSync } from 'three/examples/jsm/libs/fflate.module.js';
import { load, VERSION } from './save.js';
import { tidyLook } from './looks.js';
import * as career from './career/index.js';

const MARK = 'FEATHER1.',
  LONGEST = 90000; // the last week of a career is about 12,000 letters
// catches a letter lost or changed on the way
const sum = bytes => bytes.reduce((h, b) => Math.imul(h ^ b, 16777619) >>> 0, 2166136261);

export const worth = save => !!(save?.me || save?.story || save?.career || save?.past?.length);

// Your player, careers and settings. Not what belongs to this device: the picture quality and the editor.
export function makeCode({ version, settings, tutor, me, career, story, past }) {
  const body = deflateSync(
      new TextEncoder().encode(JSON.stringify({ version, settings, tutor, me, career, story, past })),
      {
        level: 9,
      },
    ),
    all = new Uint8Array(body.length + 4);
  all.set(body);
  new DataView(all.buffer).setUint32(body.length, sum(body));
  return `${MARK}${btoa(Array.from(all, b => String.fromCharCode(b)).join('')).replace(/=+$/, '')}.`;
}

// Text is shown on the career screens, so nothing that could be read as HTML gets in.
function clean(v) {
  if (typeof v === 'string') return v.replace(/[<>=`]/g, '');
  if (Array.isArray(v)) return v.map(clean);
  if (!v || typeof v !== 'object') return v;
  return Object.fromEntries(
    Object.entries(v)
      .filter(([k]) => k !== '__proto__')
      .map(([k, x]) => [clean(k), clean(x)]),
  );
}
const named = (v, from) => ({ ...v, name: String(from.name ?? 'You').slice(0, 12) }); // names are escaped where they are shown

// The career in a code: what could not be opened is refused here, and not in the middle of it.
function told({ w, i, easy, day, where, part, fixed }) {
  const whole = (n, from, to) => Number.isInteger(n) && n >= from && n <= to;
  if (w?.v !== 3 || !whole(w.ch, 0, 5) || !whole(w.week, 1, 6) || !whole(i, 0, 9)) throw Error('not a career');
  for (const k of ['stats', 'bond', 'clues', 'truth', 'fate', 'knack'])
    if (!w[k] || typeof w[k] !== 'object') throw Error(`no ${k}`);
  for (const k of ['list', 'record', 'moves']) if (!Array.isArray(w[k])) throw Error(`no ${k}`);
  if (day && !Array.isArray(day.done)) throw Error('no day');
  return {
    w,
    i,
    easy: !!easy,
    day,
    where: String(where).slice(0, 80),
    part: part ? String(part).slice(0, 60) : null,
    fixed,
  };
}

// {save} or {error}, in words for the player. The code may have other text around it, and line breaks in it.
export function readCode(text) {
  const all = String(text).replace(/[\s\u200b-\u200d\ufeff]/g, ''),
    at = all.indexOf(MARK);
  if (at < 0) return { error: `That is not a Feather code. It starts with ${MARK.slice(0, -1)}.` };
  const [, body, end] = /^([A-Za-z0-9+/]*)(\.?)/.exec(all.slice(at + MARK.length));
  if (!end) return { error: 'Part of the code is missing. Copy all of it, up to the dot at the end.' };
  const broken = { error: 'The code was changed on the way. Copy it again.' };
  if (body.length > LONGEST) return broken;
  let data;
  try {
    const bytes = Uint8Array.from(atob(body), c => c.charCodeAt(0)),
      packed = bytes.subarray(0, -4);
    if (new DataView(bytes.buffer).getUint32(packed.length) !== sum(packed)) return broken;
    data = JSON.parse(new TextDecoder().decode(inflateSync(packed)));
  } catch {
    return broken;
  }
  if (!(data?.version >= 2)) return broken;
  if (data.version > VERSION)
    return { error: 'This code is from a newer version. Close the game, open it again and retry.' };
  try {
    const save = load({ getItem: k => (k === 'feather-save' ? JSON.stringify(clean(data)) : null) }),
      out = {
        version: save.version,
        settings: save.settings,
        tutor: save.tutor ?? 'skipped',
        me: null,
        career: null,
        story: save.story ? told(save.story) : null,
        past: save.past,
      };
    if (save.me) out.me = { ...named(save.me, data.me), look: tidyLook(save.me.look) };
    if (save.career) {
      out.career = career.restore(named(save.career, data.career));
      career.current(structuredClone(out.career)); // throws if the career could not be opened
    }
    return worth(out) ? { save: out } : broken;
  } catch {
    return broken;
  }
}

// One line that tells two saves apart.
export function describe(save) {
  if (!worth(save)) return 'nothing yet';
  if (save.story)
    return `${save.me?.name || 'You'}, career at ${save.story.where}, ${save.story.w.record.length} matches`;
  const c = save.career;
  if (!c)
    return `${save.me?.name || 'You'}, ${save.past?.length ? `${save.past.length} past ${save.past.length > 1 ? 'careers' : 'career'}` : 'no career yet'}`;
  return `${c.name}, chapter ${c.ch}, age ${career.age(c)}, won ${c.won} of ${c.played}`;
}
