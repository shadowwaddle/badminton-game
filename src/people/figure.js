// Puts a person together: the body, the face they chose, everything they wear, as one mesh on the bones. assemble(k) fetches what is missing and gives
// a promise; when everything is there already it answers at once, so nothing ever flickers.
import * as THREE from 'three';
import { part } from './file.js';
import { wardrobe } from './wardrobe.js';
import { B, hang } from './bones.js';
import { KIND, sheet } from './draw.js';
import { onHead } from './gear.js';
import { paintSkin, SOCK, hasSleeve } from './paint.js';

const have = new Map(); // files that have arrived
async function get(name) {
  if (!have.has(name)) have.set(name, await part(name));
  return have.get(name);
}
const sexOf = k => (k.woman ? 'f' : 'm');
// What this look is made of. Clothes are worked out once the body is known to be there.
export function list(k) {
  const { files, hides } = wardrobe(k);
  return { files, hides, body: `body-${sexOf(k)}` };
}
// If something cannot be fetched, a plain thing of the same kind is worn instead: nobody is ever undressed or without hair.
const kindOf = f => (f.kind === 'hair' ? 'hair' : /^top/.test(f.name) ? 'top' : /^bottom/.test(f.name) ? 'bottom' : /shoes/.test(f.name) ? 'shoes' : null), // prettier-ignore
  lacks = got => ['top', 'bottom', 'shoes', 'hair'].filter(t => !got.some(f => f.file && kindOf(f) === t));
async function fetched(k, want) {
  const body = await get(want.body),
    got = await Promise.all(want.files.map(async f => ({ ...f, file: await get(f.name).catch(() => null) })));
  return { body, got, plain: lacks(got).length ? await get(`body-wear-${sexOf(k)}`) : null };
}
export function assemble(k, more = {}) {
  const want = list(k),
    got = want.files.map(f => ({ ...f, file: have.get(f.name) }));
  if (have.has(want.body) && got.every(f => f.file) && !lacks(got).length)
    return figure(k, want, { body: have.get(want.body), got }, more);
  return fetched(k, want).then(files => figure(k, want, files, more));
}
// Fetches everything a look needs.
export const ready = k => fetched(k, list(k)).then(() => {});

const rgb = n => [(n >> 16) & 255, (n >> 8) & 255, n & 255],
  C = { x: 0, y: 0, z: 0 };
function normalsOf(p, f) {
  const n = new Float32Array(p.length);
  for (let i = 0; i < f.length; i += 3) {
    const a = f[i] * 3,
      b = f[i + 1] * 3,
      c = f[i + 2] * 3,
      ux = p[b] - p[a],
      uy = p[b + 1] - p[a + 1],
      uz = p[b + 2] - p[a + 2],
      vx = p[c] - p[a],
      vy = p[c + 1] - p[a + 1],
      vz = p[c + 2] - p[a + 2];
    C.x = uy * vz - uz * vy;
    C.y = uz * vx - ux * vz;
    C.z = ux * vy - uy * vx;
    for (const q of [a, b, c]) {
      n[q] += C.x;
      n[q + 1] += C.y;
      n[q + 2] += C.z;
    }
  }
  for (let i = 0; i < n.length; i += 3) {
    const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1;
    n[i] /= l;
    n[i + 1] /= l;
    n[i + 2] /= l;
  }
  return n;
}
// The points of a file with these offsets added, and the light on them turned along.
function shaped(file, names) {
  const { p, n, f } = file.arrays,
    was = Float32Array.from(p, x => x * 1e-4),
    now = was.slice(),
    light = Float32Array.from(n, x => x / 127);
  let moved = false;
  for (const [name, much = 1] of names) {
    const d = file.arrays[`d.${name}`],
      s = file.arrays[`s.${name}`],
      at = file.arrays[`i.${name}`];
    if (d) for (let i = 0; i < d.length; i++) now[i] += d[i] * 1e-4 * much;
    if (s)
      for (let j = 0; j < at.length; j++) for (let c = 0; c < 3; c++) now[at[j] * 3 + c] += s[j * 3 + c] * 1e-4 * much;
    moved ||= !!(d || s);
  }
  if (moved) {
    const a = (file.light ??= normalsOf(was, f)),
      b = normalsOf(now, f);
    for (let i = 0; i < light.length; i++) light[i] += b[i] - a[i];
  }
  return { p: now, n: light };
}

// Which points of the body have this piece of cloth lying over them on all sides. Their skin is left out, so it can never show through. Kept with the file.
const NEAR = 0.045;
function under(body, file) {
  if (file.over) return file.over;
  const { p, n } = body.arrays,
    q = file.arrays.p,
    boxes = new Map(),
    box = (x, y, z) => Math.floor(x / NEAR + 64) + 128 * (Math.floor(y / NEAR + 64) + 128 * Math.floor(z / NEAR + 64)),
    out = (file.over = new Uint8Array(p.length / 3));
  for (let i = 0; i < q.length; i += 3) {
    const b = box(q[i] * 1e-4, q[i + 1] * 1e-4, q[i + 2] * 1e-4);
    if (!boxes.has(b)) boxes.set(b, []);
    boxes.get(b).push(q[i] * 1e-4, q[i + 1] * 1e-4, q[i + 2] * 1e-4);
  }
  for (let i = 0; i < out.length; i++) {
    const [x, y, z] = [p[i * 3] * 1e-4, p[i * 3 + 1] * 1e-4, p[i * 3 + 2] * 1e-4],
      [a, b, c] = [n[i * 3] / 127, n[i * 3 + 1] / 127, n[i * 3 + 2] / 127],
      l = Math.hypot(b, a) || 1, // two directions along the skin
      [ux, uy] = [-b / l, a / l],
      [vx, vy, vz] = [-c * uy, c * ux, a * uy - b * ux],
      round = [];
    for (let e = -1; e < 2; e++)
      for (let f = -1; f < 2; f++)
        for (let g = -1; g < 2; g++) {
          const list = boxes.get(box(x + e * NEAR, y + f * NEAR, z + g * NEAR)) ?? [];
          for (let j = 0; j < list.length; j += 3) {
            const [dx, dy, dz] = [list[j] - x, list[j + 1] - y, list[j + 2] - z],
              off = dx * a + dy * b + dz * c,
              s = dx * ux + dy * uy,
              t = dx * vx + dy * vy + dz * vz;
            if (off > -0.015 && off < 0.035 && s * s + t * t < NEAR * NEAR) round.push(Math.atan2(t, s));
          }
        }
    if (round.length < 4) continue;
    round.sort((a, b) => a - b);
    let gap = round[0] + 2 * Math.PI - round.at(-1);
    for (let j = 1; j < round.length; j++) gap = Math.max(gap, round[j] - round[j - 1]);
    out[i] = +(gap < 2.2);
  }
  // arms and legs reach a little further into their sleeves, as one can look in there
  const f = body.arrays.f;
  for (let r = 0; r < 2; r++) {
    const was = out.slice();
    for (const g of ['upperarms', 'elbows', 'forearms', 'thighs', 'knees', 'shins']) {
      const [a, c] = body.groups[g];
      for (let i = a; i < a + c; i += 3)
        if (!(was[f[i]] && was[f[i + 1]] && was[f[i + 2]])) out[f[i]] = out[f[i + 1]] = out[f[i + 2]] = 0;
    }
  }
  return out;
}
// Evens out the light on some of the points, so that cloth has a few large planes instead of many small dents.
function calm(n, f, on, rounds = 8) {
  const m = n.length / 3,
    some = Uint8Array.from({ length: m }, (_, i) => +on(i)),
    s = new Float32Array(n.length);
  for (let r = 0; r < rounds; r++) {
    s.fill(0);
    for (let i = 0; i < f.length; i += 3)
      for (let j = 0; j < 3; j++) {
        const a = f[i + j] * 3,
          b = f[i + ((j + 1) % 3)] * 3;
        for (let c = 0; c < 3; c++) ((s[a + c] += n[b + c]), (s[b + c] += n[a + c]));
      }
    for (let i = 0; i < m; i++) {
      if (!some[i]) continue;
      const a = i * 3,
        l = Math.hypot(s[a], s[a + 1], s[a + 2]) || 1;
      for (let c = 0; c < 3; c++) n[a + c] = n[a + c] * 0.4 + (s[a + c] / l) * 0.6;
    }
  }
}
// Four triangles for each one, for a face seen from close by: points between two others lie on the round of the surface, and the light on them is evened out.
function finer(p, n, u, tone, si, sw, f, keep) {
  const g = normalsOf(p, f),
    of = new Map(),
    P = [...p],
    N = [...n],
    U = [...u],
    T = [...tone],
    I = [...si],
    W = [...sw],
    times = new Map();
  const key = (a, b) => (a < b ? a * 65536 + b : b * 65536 + a);
  for (let i = 0; i < f.length; i++) {
    const k = key(f[i], f[i % 3 === 2 ? i - 2 : i + 1]);
    times.set(k, (times.get(k) ?? 0) + 1);
  }
  const mid = (a, b) => {
    const k = key(a, b);
    if (of.has(k)) return of.get(k);
    if (times.get(k) < 2) return -1; // the edge to the neck stays as it is, or there would be gaps
    const d = [0, 1, 2].map(c => p[b * 3 + c] - p[a * 3 + c]),
      dot = v => d[0] * g[v * 3] + d[1] * g[v * 3 + 1] + d[2] * g[v * 3 + 2],
      wa = dot(a) / 8,
      wb = -dot(b) / 8,
      at = P.length / 3;
    for (let c = 0; c < 3; c++) {
      P.push((p[a * 3 + c] + p[b * 3 + c]) / 2 - wa * g[a * 3 + c] - wb * g[b * 3 + c]);
      N.push((n[a * 3 + c] + n[b * 3 + c]) / 2);
    }
    for (let c = 0; c < 2; c++) U.push((u[a * 2 + c] + u[b * 2 + c]) / 2);
    for (let c = 0; c < 4; c++) T.push(tone[a * 4 + c]);
    const w = new Map();
    for (const v of [a, b])
      for (let c = 0; c < 4; c++) w.set(si[v * 4 + c], (w.get(si[v * 4 + c]) ?? 0) + sw[v * 4 + c] / 2);
    const top = [...w].sort((x, y) => y[1] - x[1]).slice(0, 4),
      all = top.reduce((s, x) => s + x[1], 0) || 1;
    for (let c = 0; c < 4; c++) (I.push(top[c]?.[0] ?? 0), W.push(Math.round(((top[c]?.[1] ?? 0) / all) * 255)));
    of.set(k, at);
    return at;
  };
  const out = [];
  for (let i = 0; i < f.length; i += 3) {
    const [a, b, c] = [f[i], f[i + 1], f[i + 2]],
      [x, y, z] = [mid(a, b), mid(b, c), mid(c, a)];
    if (x >= 0 && y >= 0 && z >= 0) out.push(a, x, z, x, b, y, z, y, c, x, y, z);
    else {
      // round the outline once and cut it into a fan from a new point, or from a corner if there is none
      const ring = [a, x, b, y, c, z].filter(v => v >= 0),
        from = Math.max(
          0,
          ring.findIndex(v => v * 3 >= p.length),
        );
      for (let r = 1; r < ring.length - 1; r++)
        out.push(ring[from], ring[(from + r) % ring.length], ring[(from + r + 1) % ring.length]);
    }
  }
  for (let r = 0; r < 3; r++) {
    const s = new Float32Array(N.length),
      m = new Uint16Array(N.length / 3);
    for (let i = 0; i < out.length; i++) {
      const a = out[i],
        b = out[i % 3 === 2 ? i - 2 : i + 1];
      for (let c = 0; c < 3; c++) s[a * 3 + c] += N[b * 3 + c];
      m[a]++;
    }
    for (let i = 0; i < m.length; i++)
      if (m[i] && !keep.has(i))
        for (let c = 0; c < 3; c++) N[i * 3 + c] = N[i * 3 + c] * 0.4 + (s[i * 3 + c] / m[i]) * 0.6;
  }
  return [Float32Array.from(P), Float32Array.from(N), Float32Array.from(U), Uint8Array.from(T), Uint8Array.from(I), Uint8Array.from(W), Uint32Array.from(out)]; // prettier-ignore
}

// What is worn at the wrists, as groups of the body's file.
function wrists(k) {
  const [with_, free] = k.hand === 'left' ? ['L', 'R'] : ['R', 'L'];
  return { one: [`cuff${with_}`], both: ['cuffL', 'cuffR'], bangles: [`bangle${free}`] }[k.wrist] ?? [];
}

// Shapes of the face that go with each choice and mood: [name, how much].
const MOUTH = {
  soft: 'soft',
  bow: 'bow',
  smile: 'smile',
  smirk: 'half',
  cheeky: 'half',
  grin: 'grin',
  snarl: 'smile',
  laugh: 'grin',
  cat: 'smile',
  pout: 'pout',
  full: 'full',
};
export function faceOf(k, mood) {
  const out = [];
  if (k.jaw) out.push([`jaw.${k.jaw}`]);
  if (k.nose && k.nose !== 'straight') out.push([`nose.${k.nose}`]);
  if (k.gaze) out.push([`gaze.${k.gaze}`, mood === 'surprised' ? 0.4 : 1]);
  if (k.mark === 'lines') out.push(['mark.lines']);
  if (k.air && k.air !== 'none' && mood === 'neutral') out.push([`air.${k.air}`]);
  if (MOUTH[k.mouth]) out.push([`mouth.${MOUTH[k.mouth]}`, mood === 'sad' || mood === 'angry' ? 0.3 : 1]);
  if (mood !== 'neutral') out.push([`mood.${mood}`]);
  return out;
}

// The shape alone: want from list(), the files that came, and which plain ones stand in for the rest.
export function shapeOf(k, want, { body, got, plain }, { mood = 'neutral', fine = false, empty = false } = {}) {
  const J = body.joints,
    P = [],
    N = [],
    U = [],
    T = [],
    SI = [],
    SW = [],
    F = [];
  let count = 0;
  const add = (p, n, u, tone, si, sw, f) => {
    P.push(p);
    N.push(n);
    U.push(u);
    T.push(tone);
    SI.push(si);
    SW.push(sw);
    F.push(count ? f.map(x => x + count) : f);
    count += p.length / 3;
  };
  // ---- the body
  {
    const A = body.arrays,
      hand = k.hand === 'left' ? 'L' : 'R',
      { p, n } = shaped(body, [[k.build], ...faceOf(k, mood), ...(empty ? [] : [[`fist.${hand}`]])]),
      m = p.length / 3,
      u = new Float32Array(m * 2),
      tone = new Uint8Array(m * 4),
      skin = [...rgb(k.skin), KIND.skin],
      hung = hang(body, J),
      kinds = new Uint8Array(m),
      G = body.groups;
    const LINE = 9, // a stroke along a muscle: ink too, but only a darker skin
      line = [...rgb(k.skin).map((c, i) => c * [0.42, 0.33, 0.33][i]), KIND.ink];
    for (const [name, kind] of [['lash', KIND.ink], ['eyes', KIND.eye], ['lines', LINE]]) for (let i = 0; i < G[name][1]; i++) kinds[A.f[G[name][0] + i]] = kind; // prettier-ignore
    const wrist = {};
    for (const g of wrists(k)) for (let i = 0; i < G[g][1]; i++) wrist[A.f[G[g][0] + i]] = g[0] === 'c' ? [...rgb(k.cuff), KIND.cloth] : [226, 176, 74, KIND.hard]; // prettier-ignore
    const looks = k.gaze === 'sly' ? 0.075 : 0;
    for (let i = 0; i < m; i++) {
      u[i * 2] = A.u[i * 2] / 8191 - (kinds[i] === KIND.eye ? looks : 0);
      u[i * 2 + 1] = A.u[i * 2 + 1] / 8191;
      tone.set(
        kinds[i] === KIND.eye
          ? [...rgb(k.eyes), KIND.eye]
          : kinds[i] === KIND.ink
            ? [24, 15, 14, KIND.ink]
            : kinds[i] === LINE
              ? line
              : (wrist[i] ?? skin),
        i * 4,
      );
    }
    // socks and sleeves stand off the skin a little
    const sock = SOCK[k.socks] ?? SOCK.crew,
      sleeves = ['Left', 'Right'].map(s => hasSleeve(k, s));
    for (let i = 0; i < m; i++) {
      if (kinds[i] || wrist[i]) continue;
      const x = u[i * 2],
        y = u[i * 2 + 1],
        out =
          y > 0.76 && y < 0.83
            ? Math.min(1, Math.max(0, (x - sock) / 0.012)) * 0.0022
            : y > 0.83 && sleeves[y > 0.91 ? 1 : 0]
              ? Math.min(1, Math.max(0, (x - 0.29) / 0.02)) * 0.0014
              : 0;
      if (out) for (let c = 0; c < 3; c++) p[i * 3 + c] += n[i * 3 + c] * out;
    }
    const hide = new Set([...want.hides, ...got.flatMap(g => g.file?.hides ?? [])]);
    for (const { file } of got) {
      const { sleeve, leg } = file?.covers ?? {}; // along the arm: 1 the elbow, 2 the wrist; metres above the floor
      if (sleeve) hide.add('shoulders');
      if (sleeve > 1.4) hide.add('elbows');
      if (leg < 0.36) hide.add('knees');
    }
    for (const g of ['cuffL', 'cuffR', 'bangleL', 'bangleR']) if (!wrists(k).includes(g)) hide.add(g);
    const over = got.filter(g => g.file && g.kind === 'cloth').map(g => under(body, g.file)),
      covered = i => over.some(o => o[i]),
      some = is => {
        const out = [];
        for (const [g, [a, c]] of Object.entries(G)) {
          if (hide.has(g) || !is(g)) continue;
          const always = /^(face|hands|eyes|lash|cuff|bangle)/.test(g);
          for (let i = a; i < a + c; i += 3) if (always || !(covered(A.f[i]) && covered(A.f[i + 1]) && covered(A.f[i + 2]))) out.push(A.f[i], A.f[i + 1], A.f[i + 2]); // prettier-ignore
        }
        return Uint32Array.from(out);
      };
    if (fine) {
      const near = g => ['face', 'scalp'].includes(g),
        rest = some(g => !near(g));
      add(...finer(p, n, u, tone, hung.si, hung.sw, some(near), new Set(rest)));
      add(p, n, u, tone, hung.si, hung.sw, rest);
    } else
      add(
        p,
        n,
        u,
        tone,
        hung.si,
        hung.sw,
        some(() => true),
      );
  }
  // ---- clothes and hair
  let print = null;
  if (plain) got = [...got, { name: 'plain', file: plain, kind: 'cloth', only: lacks(got), colours: { top: k.shirt, bottom: k.shorts, shoes: k.shoe, hair: k.hair } }]; // prettier-ignore
  for (const { name, file, kind, colours, print: canvas, add: extra = [], only } of got) {
    if (!file) continue;
    const A = file.arrays,
      { p, n } = shaped(file, [
        [k.build],
        ...extra.map(x => [x]),
        ...faceOf(k, 'neutral').map(([a, b]) => [a.replace('.', '-'), b]),
      ]),
      m = p.length / 3,
      u = new Float32Array(m * 2),
      tone = new Uint8Array(m * 4),
      printed = canvas && A.u && (!print || print === canvas),
      hung = hang(file, J),
      names = file.colours ?? Object.keys(colours),
      tones = names.map(c => [
        ...rgb(colours[c] ?? Object.values(colours)[0] ?? 0xffffff),
        kind === 'cloth' && printed
          ? KIND.print
          : (KIND[/^(sole|gum|button|zip|gold|buckle|glass)/.test(c) ? 'hard' : c === 'hair' ? 'hair' : kind] ??
            KIND.cloth),
      ]);
    if (printed) print = canvas;
    if (/^top/.test(name)) calm(n, A.f, i => names[A.k?.[i] ?? 0] === 'shirt' || names[A.k?.[i] ?? 0] === 'sleeve');
    for (let i = 0; i < m; i++) {
      if (A.u) {
        u[i * 2] = A.u[i * 2] / 8191;
        u[i * 2 + 1] = kind === 'hair' ? A.u[i * 2 + 1] / 8191 : 1 - A.u[i * 2 + 1] / 8191; // hair counts from the root
      }
      tone.set(tones[A.k ? A.k[i] : 0], i * 4);
    }
    const f = only ? Uint32Array.from(only.flatMap(g => Array.from(A.f.subarray(file.groups[g][0], file.groups[g][0] + file.groups[g][1])))) : A.f; // prettier-ignore
    add(p, n, u, tone, hung.si, hung.sw, f);
  }
  // ---- glasses and earrings
  const s = onHead(k, body.at),
    m = s.p.length / 3;
  if (m) {
    const si = new Uint8Array(m * 4),
      sw = new Uint8Array(m * 4);
    for (let i = 0; i < m; i++) {
      si[i * 4] = B.Head;
      sw[i * 4] = 255;
    }
    add(Float32Array.from(s.p), Float32Array.from(s.n), new Float32Array(m * 2), Uint8Array.from(s.tone), si, sw, Uint32Array.from(s.f)); // prettier-ignore
  }
  return { geometry: geometryOf(count, P, N, U, T, SI, SW, F), print };
}
function figure(k, want, files, more) {
  const { geometry, print } = shapeOf(k, want, files, more),
    { draw, at } = files.body;
  return {
    geometry,
    paint: sheet(paintSkin(k, draw, at.chin - at.eye[1], { mood: more.mood })),
    print: print && sheet(print),
    body: files.body,
  };
}

function geometryOf(count, P, N, U, T, SI, SW, F) {
  const g = new THREE.BufferGeometry(),
    all = (list, Kind, size, f) => {
      const out = new Kind(count * size);
      let at = 0;
      for (const a of list) {
        if (f) for (let i = 0; i < a.length; i++) out[at + i] = f(a[i]);
        else out.set(a, at);
        at += a.length;
      }
      return out;
    },
    put = (name, a, size, norm = false) => g.setAttribute(name, new THREE.BufferAttribute(a, size, norm));
  put('position', all(P, Float32Array, 3), 3);
  // lengths of the normals do not matter
  put(
    'normal',
    all(N, Int16Array, 3, x => Math.max(-1, Math.min(1, x)) * 32767),
    3,
    true,
  );
  put('uv', all(U, Float32Array, 2), 2);
  put('tone', all(T, Uint8Array, 4), 4, true);
  put('skinIndex', all(SI, Uint8Array, 4), 4);
  put('skinWeight', all(SW, Uint8Array, 4), 4, true);
  const n = F.reduce((s, f) => s + f.length, 0),
    index = count > 65535 ? new Uint32Array(n) : new Uint16Array(n);
  let at = 0;
  for (const f of F) {
    index.set(f, at);
    at += f.length;
  }
  g.setIndex(new THREE.BufferAttribute(index, 1));
  return g;
}
// The same for a shape without bones.
export function solid(s) {
  const g = new THREE.BufferGeometry(),
    n = s.p.length / 3;
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(s.p), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(s.n), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  g.setAttribute('tone', new THREE.BufferAttribute(Uint8Array.from(s.tone), 4, true));
  g.setIndex(s.f);
  return g;
}
