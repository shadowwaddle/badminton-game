// The hall: an ordinary sports hall in a town. Block walls with timber panels, high windows, banners, a scoreboard, a steel roof with lamps.
// Its paint never changes. What changes is the light: even daylight while the rally is calm, and lamps over a dark hall when it is not.
import * as THREE from 'three';

const C = h => new THREE.Color(h);
const PAINT = {
  wall: 0xb9c7c6,
  wallLow: 0x7f9ca1,
  wood: 0xb99a74,
  floor: 0xb39670,
  mat: 0x2b6a72,
  line: 0xf6efdf,
  deep: 0x23475a,
  teal: 0x4e8690,
  sand: 0xd9c4a0,
  coral: 0xd9694c,
  steel: 0x6d7f86,
  roof: 0xc9cfcb,
};
// key: under the lamps. far: everywhere else. pane: what the windows let in.
export const MOOD = {
  calm: { key: 0xfffaf0, far: 0xdfe8ea, pane: 0xfdf6e6, lamp: 0xfffdf6, lit: 0xfff6e6, shade: 0x8a99b4, rim: 0xffeed6 },
  wild: { key: 0xffeed4, far: 0x1d2b4b, pane: 0x33466f, lamp: 0xfff2d8, lit: 0xffe6c8, shade: 0x4c5c88, rim: 0xffb48a },
}; // prettier-ignore

const NOISE = `float h2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + 1.), f.x), f.y); }`;
const [WALL, FLOOR, PLAIN, NET, PEOPLE, PICTURE, PANE, GLOW] = [1, 2, 3, 4, 5, 6, 7, 8];
const ROW = 3.5; // from one roof beam to the next

// Every surface is painted by one shader.
function paint(what, U, more = {}) {
  const thin = what === NET || what === GLOW;
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    side: THREE.DoubleSide,
    uniforms: { ...U, uId: { value: Math.random() }, uPlain: { value: C(more.plain ?? 0xffffff) }, uGrain: { value: more.wood ? 1 : 0 }, uClear: { value: more.clear ? 1 : 0 }, uPic: { value: more.pic ?? null } },
    defines: { WHAT: what },
    transparent: thin,
    depthWrite: !thin,
    vertexShader: `out vec3 vW, vN, vO; out vec2 vU; flat out float vS;
    ${what === PEOPLE ? 'in vec4 seat; uniform float uTime, uWild;' : ''}
    void main() { vec3 p = position; vO = position; vU = uv; vS = 0.;
      ${what === PEOPLE ? 'float k = seat.w * 6.283; p.y += .012 * sin(uTime * 1.3 + k); p.z += uWild * .05 * p.y * sin(uTime * 1.1 + k); p.x += .02 * sin(uTime * .9 + k * 2.); p += seat.xyz; vS = seat.w;' : ''}
      vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
      ${what === GLOW ? 'vec4 c = viewMatrix * modelMatrix * vec4(0., 0., 0., 1.); gl_Position = projectionMatrix * (c + vec4(position.xy, 0., 0.));' : 'gl_Position = projectionMatrix * viewMatrix * w;'} }`,
    fragmentShader: `precision highp float; in vec3 vW, vN, vO; in vec2 vU; flat in float vS; layout(location = 0) out vec4 col; layout(location = 1) out vec4 info;
    uniform float uWild, uId, uTexel, uGrain, uClear; uniform vec3 uWall, uWallLow, uWood, uFloor, uMat, uLine, uDeep, uTeal, uSand, uCoral, uKey, uFar, uPane, uLamp, uShade, uSun, uPlain; uniform sampler2D uMap, uPic; uniform mat4 uAt;
    ${NOISE}
    float open_(vec3 at) { vec4 p = uAt * vec4(at, 1.); vec3 q = p.xyz * .5 + .5; if (any(lessThan(q.xy, vec2(.002))) || any(greaterThan(q.xy, vec2(.998)))) return 1.; float s = 0.;
      for (int i = 0; i < 12; i++) { float a = float(i) * 2.4, r = sqrt(float(i) + .5) * 1.1; s += step(q.z - .0009, texture(uMap, q.xy + vec2(cos(a), sin(a)) * r * uTexel).r); } return s / 12.; }
    float grain(vec2 p) { return n2(p * vec2(.7, 5.)) * .6 + n2(p * vec2(2.1, 17.)) * .4; }
    // How much of the lamps' light a place gets: all of it on the court, less and less towards the walls and the roof.
    vec3 light(vec3 w) { float d = length(vec2(max(abs(w.x) - 2.6, 0.), max(abs(w.z) - 5.8, 0.) * .8)); return mix(uFar, uKey, smoothstep(4.4, .1, d) * smoothstep(5.6, 2., w.y)); }
    // Sun through the high windows on the left, lying where it really would: the pane it came through is looked up for every point.
    float sunny(vec3 w) { vec3 d = vec3(-.62, .5, .16); float k = (-9.6 - w.x) / d.x; vec3 q = w + d * k; float z = q.z / 3.5 + .5, soft = .05 + .008 * k; float in_ = smoothstep(4.95 - soft, 4.95 + soft, q.y) * smoothstep(6.25 + soft, 6.25 - soft, q.y);
      vec2 g = vec2(abs(fract(z) - .5) * 3.5, 0.); return in_ * smoothstep(1.35 + soft, 1.35 - soft, g.x) * step(abs(q.z), 14.) * (1. - uWild) * (1. - uWild); }
    float seam(float x, float every, float wide) { float k = abs(fract(x / every + .5) - .5) * every, f = fwidth(x); return smoothstep(wide + f, wide, k) * smoothstep(every * .5, every * .12, f); }
    void main() {
      vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; vec3 c = uPlain, L = light(vW); float id = uId, a = 1.;
      #if WHAT == ${WALL}
        float x = vU.x, y = vU.y;
        if (y < 2.4) { // timber boards at the bottom, where balls and shoulders hit
          float board = floor(x / .6); c = uWood * (.88 + .16 * h2(vec2(board, floor(y / 1.2)))) * (.93 + .12 * grain(vec2(y * 1.6 + board * 3., x * 1.5)));
          c *= 1. - .45 * max(seam(x, .6, .006), seam(y, 1.2, .006)); if (y < .14) c = uDeep * .8;
        } else { // painted blocks above, with a darker band half way
          float row = floor(y / .3), off = mod(row, 2.) * .3; c = y < 4.1 ? uWallLow : uWall; c *= .97 + .05 * h2(vec2(floor((x + off) / .6), row)) ;
          c *= 1. - .13 * max(seam(x + off, .6, .008), seam(y, .3, .008)); c = mix(c, uCoral, step(abs(y - 4.1), .045)); id += y < 4.1 ? .07 : .19; }
        c *= .9 + .1 * smoothstep(.0, 1.1, y);
      #endif
      #if WHAT == ${FLOOR}
        vec2 q = vW.xz, e = fwidth(q); float far = max(e.x, e.y); bool in_ = abs(q.x) < 4.1 && abs(q.y) < 7.75;
        if (in_) c = uMat * (.96 + .07 * n2(q * 3.) );
        else { float strip = floor(q.x / .12); c = uFloor * (.9 + .16 * h2(vec2(strip, floor(q.y / 1.8 + h2(vec2(strip, 2.)))))) * (.95 + .08 * grain(vec2(q.y, q.x * 4.))); c *= 1. - .2 * seam(q.x, .12, .003); }
        c *= mix(1.08 - .1 * smoothstep(2., 9., length(q)), 1., uWild);
        #define LINE(d) smoothstep(.02 + far * .7, .02 - far * .2, abs(d))
        vec2 p = abs(q); float l = 0., inX = step(p.x, 3.07), inZ = step(p.y, 6.72);
        l = max(l, LINE(p.x - 3.05) * inZ); l = max(l, LINE(p.x - 2.59) * inZ); l = max(l, LINE(p.y - 6.7) * inX); l = max(l, LINE(p.y - 5.94) * inX); l = max(l, LINE(p.y - 1.98) * inX); l = max(l, LINE(q.x) * step(1.98, p.y) * inZ);
        c = mix(c, uLine, l * .92);
        c *= mix(vec3(1.), uShade * mix(.95, .8, uWild), 1. - open_(vW + vec3(0., .012, 0.)));
        L *= 1. + vec3(1.05, .74, .4) * sunny(vW) * open_(vW + vec3(0., .012, 0.)) * (1. - .5 * l);
        id += in_ ? 0. : .13; n = vec3(0., 1., 0.);
      #endif
      #if WHAT == ${PLAIN}
        c *= .8 + .28 * smoothstep(-.2, .5, dot(n, uSun)); if (uGrain > .5) c *= .9 + .16 * grain(vec2(vW.z + vW.x, vW.y * 2.));
      #endif
      #if WHAT == ${NET}
        vec2 g = vU / .038, f = fwidth(g); vec2 d = abs(fract(g) - .5) ; float fine = max(f.x, f.y), m = max(smoothstep(.4 - f.x, .44, d.x), smoothstep(.4 - f.y, .44, d.y));
        a = mix(m * .62, .2, smoothstep(.25, .8, fine)); c = uDeep * .45;
      #endif
      #if WHAT == ${PEOPLE}
        vec3 pal[6] = vec3[6](uTeal, uDeep, uSand * .8, uCoral * .75, uWallLow * .9, vec3(.09, .1, .13)); c = pal[int(vS * 5.99)] * .85;
        if (vU.y > .5) { // heads: skin of every shade, and hair that comes down at the back and sides
          float s = fract(vS * 7.3); vec2 to = abs(vW.z) < 8.5 ? vec2(-sign(vW.x), 0.) : vec2(0., 1.); float front = dot(vO.xz, to), rim = .86 + .55 * front - .06 * fract(vS * 31.);
          c = mix(vec3(.2, .085, .05), vec3(.72, .44, .3), s); if (vO.y > rim) c = mix(vec3(.02, .018, .03), vec3(.2, .1, .05), fract(vS * 17.) * fract(vS * 5.)); }
        c *= .8 + .25 * step(.1, dot(n, uSun)); L *= mix(.92, .8, uWild);
      #endif
      #if WHAT == ${PICTURE}
        vec4 t = texture(uPic, vU); c = pow(t.rgb, vec3(2.2)); if (uGrain > .5) c *= .9 + .12 * sin(vU.x * 15. + 1.2 * sin(vU.y * 3.)); // cloth hangs in soft folds
        if (uClear > .5) L = max(L, vec3(.9)); // a board with its own light
      #endif
      #if WHAT == ${PANE}
        // frosted panes in a metal frame: they let light in and nothing can be seen through them
        vec2 g = vU * vec2(4., 2.), w = fwidth(g), d = abs(fract(g) - .5); float bar = max(smoothstep(.47 - w.x, .47, d.x), smoothstep(.44 - w.y, .44, d.y)); c = uPane * (.93 + .1 * n2(vU * vec2(9., 3.))); L = mix(vec3(1.), vec3(1.), 0.); c = mix(c, uDeep * .55 * uFar, bar);
      #endif
      #if WHAT == ${GLOW}
        float r = length(vU * 2. - 1.); c = uLamp; a = pow(max(0., 1. - r), 2.6) * mix(.3, .6, uWild); L = vec3(1.);
      #endif
      if (uClear > .5 && WHAT == ${PLAIN}) { L = max(L, vec3(.92)); }
      c *= L * mix(1.16, 1., uWild); col = vec4(c, a); info = ${thin ? 'vec4(0.)' : `uClear > .5 ? vec4(0., 0., 0., fract(id)) : vec4(n * .5 + .5, fract(id))`};
    }`,
  }); // prettier-ignore
}

function drawing(w, h, how) {
  const c = document.createElement('canvas');
  Object.assign(c, { width: w, height: h });
  how(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
}
const css = k => `#${PAINT[k].toString(16).padStart(6, '0')}`;
// A shuttlecock in a few strokes, for the banners.
function shuttle(g, x, y, s) {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.lineWidth = 7;
  g.lineJoin = 'round';
  g.beginPath();
  (g.moveTo(-14, 34), g.lineTo(-44, -46), g.lineTo(44, -46), g.lineTo(14, 34));
  (g.moveTo(-5, 34), g.lineTo(-15, -46), g.moveTo(5, 34), g.lineTo(15, -46), g.moveTo(-29, -8), g.lineTo(29, -8));
  g.stroke();
  g.beginPath();
  g.arc(0, 38, 16, 0, Math.PI);
  g.fill();
  g.restore();
}
const banner = (back, front, plain) =>
  drawing(256, 640, (g, w, h) => {
    g.fillStyle = css(back);
    g.fillRect(0, 0, w, h);
    g.fillStyle = g.strokeStyle = css(front);
    (g.fillRect(0, h - 96, w, 14), g.fillRect(0, h - 68, w, 34));
    if (!plain) shuttle(g, w / 2, h * 0.36, 1.7);
    else for (let i = 0; i < 3; i++) g.fillRect(40, 130 + i * 90, w - 80, 34);
  });

export function hall(LIGHT) {
  const g = new THREE.Group(),
    keys = { key: 'uKey', far: 'uFar', pane: 'uPane', lamp: 'uLamp' },
    U = { uTime: { value: 0 }, uWild: { value: 0 }, uShade: LIGHT.uShade, uSun: LIGHT.uSun, uMap: LIGHT.uMap, uAt: LIGHT.uAt, uTexel: LIGHT.uTexel }; // prettier-ignore
  for (const k in PAINT) U[`u${k[0].toUpperCase()}${k.slice(1)}`] = { value: C(PAINT[k]) };
  for (const k in keys) U[keys[k]] = { value: C(MOOD.calm[k]) };
  const add = (geo, m, layer = 1) => {
    const o = new THREE.Mesh(geo, m);
    o.layers.set(layer);
    o.frustumCulled = false;
    g.add(o);
    return o;
  };
  const box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  const W = 9.6,
    L = 14,
    EAVE = 7,
    RIDGE = 9;
  // ---- walls: four of them, square corners. Their pictures are measured in metres.
  const wall = paint(WALL, U);
  for (const [long, turn, x, z] of [
    [2 * W, 0, 0, -L],
    [2 * W, Math.PI, 0, L],
    [2 * L, Math.PI / 2, -W, 0],
    [2 * L, -Math.PI / 2, W, 0],
  ]) {
    const high = turn % Math.PI ? EAVE : RIDGE,
      p = new THREE.PlaneGeometry(long, high),
      u = p.attributes.uv;
    for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * long, u.getY(i) * high);
    add(
      p
        .translate(0, high / 2, 0)
        .rotateY(turn)
        .translate(x, 0, z),
      wall,
    );
  }
  add(new THREE.PlaneGeometry(2 * W, 2 * L).rotateX(-Math.PI / 2), paint(FLOOR, U));
  // windows high up along both sides, one between each pair of beams
  const pane = paint(PANE, U),
    steel = paint(PLAIN, U, { plain: PAINT.steel }),
    dark = paint(PLAIN, U, { plain: PAINT.deep });
  for (const s of [1, -1])
    for (let k = 0; k < 8; k++) {
      const z = (k - 3.5) * ROW;
      add(new THREE.PlaneGeometry(2.7, 1.3).rotateY((-s * Math.PI) / 2).translate(s * (W - 0.05), 5.6, z), pane);
      add(box(0.12, 0.1, 2.9, s * (W - 0.06), 4.9, z), dark);
    }
  // ---- roof: metal sheets on steel beams
  const sheet = paint(PLAIN, U, { plain: PAINT.roof }),
    slope = Math.hypot(W, RIDGE - EAVE),
    lean = Math.atan2(RIDGE - EAVE, W);
  for (const s of [1, -1]) {
    add(new THREE.PlaneGeometry(slope, 2 * L).rotateX(Math.PI / 2).rotateZ(-s * lean).translate((s * W) / 2, (EAVE + RIDGE) / 2, 0), sheet); // prettier-ignore
    for (let i = 1; i < 6; i++)
      add(box(0.07, 0.12, 2 * L, (s * W * i) / 6, RIDGE - ((RIDGE - EAVE) * i) / 6 - 0.08, 0), steel);
  }
  const bar = (a, b, r) => {
    const d = b.clone().sub(a);
    return new THREE.CylinderGeometry(r, r, d.length(), 6).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); // prettier-ignore
  };
  for (let k = 0; k <= 8; k++) {
    const z = (k - 4) * ROW * 0.995,
      at = (x, top) => new THREE.Vector3(x, top ? RIDGE - 0.2 - (Math.abs(x) / W) * (RIDGE - EAVE) : EAVE - 0.05, z),
      parts = [bar(at(-W), at(W), 0.06), bar(at(-W, 1), at(0, 1), 0.06), bar(at(0, 1), at(W, 1), 0.06)];
    for (let i = -4; i < 4; i++) {
      const x = (i * W) / 4,
        next = ((i + 1) * W) / 4;
      if (i > -4) parts.push(bar(at(x), at(x, 1), 0.035));
      parts.push(i < 0 ? bar(at(x), at(next, 1), 0.03) : bar(at(x, 1), at(next), 0.03));
    }
    add(merge(parts), steel);
    for (const s of [1, -1]) add(box(0.26, EAVE, 0.22, s * (W - 0.13), EAVE / 2, z), steel);
  }
  // lamps: long ones in two rows beside the court, so that nobody looks up into them
  const lamp = paint(PLAIN, U, { plain: 0xfffdf4, clear: 1 }),
    glow = paint(GLOW, U);
  for (const s of [1, -1])
    for (let k = 0; k < 5; k++) {
      const z = (k - 2) * ROW + 0.01,
        x = s * 3.9;
      add(box(0.46, 0.1, 1.9, x, EAVE - 0.42, z), dark);
      add(box(0.38, 0.03, 1.8, x, EAVE - 0.49, z), lamp);
      add(new THREE.PlaneGeometry(3.4, 2.2), glow).position.set(x, EAVE - 0.5, z);
      g.children.at(-1).renderOrder = 4;
      for (const e of [-0.7, 0.7]) add(box(0.015, 0.4, 0.015, x, EAVE - 0.2, z + e), dark);
    }
  // ---- what hangs on the walls
  const cloth = [banner('deep', 'sand'), banner('coral', 'line', true), banner('teal', 'line')].map(pic =>
    paint(PICTURE, U, { pic, wood: 1 }),
  );
  [3.5, 5.3, 7.1].forEach((x, i) => {
    add(new THREE.PlaneGeometry(1.25, 3.0).translate(x, 4.75, -L + 0.12), cloth[i]);
    add(box(1.4, 0.06, 0.06, x, 6.27, -L + 0.12), steel);
  });
  for (const s of [1, -1])
    for (let k = 0; k < 6; k++) add(new THREE.PlaneGeometry(0.8, 1.5).rotateY((-s * Math.PI) / 2).translate(s * (W - 0.29), 3.45, (k - 2.5) * ROW * 1.0 + ROW / 2), cloth[(k + (s > 0 ? 1 : 0)) % 3]); // prettier-ignore
  // the scoreboard
  const board = drawing(768, 384, () => {});
  const score = (a, b) => {
    const c = board.image,
      q = c.getContext('2d');
    q.fillStyle = '#10222c';
    q.fillRect(0, 0, c.width, c.height);
    q.textAlign = 'center';
    q.fillStyle = '#f6efdf';
    q.font = '600 60px system-ui, sans-serif';
    q.fillText('YOU', 200, 86);
    q.fillText('NICO', 568, 86);
    q.fillStyle = '#ff9a72';
    q.font = '700 220px ui-monospace, Menlo, monospace';
    q.fillText(a, 200, 308);
    q.fillText(b, 568, 308);
    (q.fillRect(372, 190, 24, 24), q.fillRect(372, 256, 24, 24));
    board.needsUpdate = true;
  };
  score(9, 9);
  add(box(3.7, 1.95, 0.16, -5.2, 5.05, -L + 0.1), dark);
  add(new THREE.PlaneGeometry(3.5, 1.75).translate(-5.2, 5.05, -L + 0.2), paint(PICTURE, U, { pic: board, clear: 1 }));
  // doors with a sign over them, on both sides of the back stand
  for (const s of [1, -1]) {
    add(box(1.9, 2.2, 0.08, s * 7.4, 1.1, -L + 0.04), paint(PLAIN, U, { plain: PAINT.teal }));
    add(box(0.02, 2.2, 0.1, s * 7.4, 1.1, -L + 0.06), dark);
    for (const e of [-0.18, 0.18]) add(box(0.05, 0.4, 0.06, s * 7.4 + e, 1.1, -L + 0.12), steel);
    add(box(0.62, 0.24, 0.08, s * 7.4, 2.62, -L + 0.06), paint(PLAIN, U, { plain: 0x3f9a78, clear: 1 }));
  }
  // ---- net, posts and the umpire's chair
  const post = paint(PLAIN, U, { plain: 0xf0ece0 });
  for (const s of [1, -1])
    add(new THREE.CylinderGeometry(0.02, 0.026, 1.55, 10).translate(s * 3.07, 0.775, 0), post, 0);
  const sag = x => 1.524 + 0.026 * (x / 3.05) ** 2,
    tape = new THREE.PlaneGeometry(6.1, 0.075, 40, 1),
    mesh = new THREE.PlaneGeometry(6.1, 0.72, 40, 1);
  for (const [geo, y] of [
    [tape, -0.0375],
    [mesh, -0.42],
  ]) {
    const p = geo.attributes.position,
      u = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const v = p.getY(i);
      u.setXY(i, p.getX(i), v);
      p.setY(i, sag(p.getX(i)) + y + v);
    }
  }
  add(tape, paint(PLAIN, U, { plain: 0xffffff })).renderOrder = 1;
  add(mesh, paint(NET, U)).renderOrder = 5;
  const chair = [box(0.5, 0.05, 0.5, -4.55, 1.35, 0), box(0.05, 0.6, 0.5, -4.8, 1.65, 0)];
  for (const x of [-4.32, -4.78]) for (const z of [-0.23, 0.23]) chair.push(box(0.045, 1.35, 0.045, x, 0.675, z));
  for (const y of [0.35, 0.7, 1.05]) chair.push(box(0.03, 0.03, 0.46, -4.32, y, 0));
  add(merge(chair), dark, 0);
  // ---- people watching, three rows on each long side and behind Nico
  const body = new THREE.CapsuleGeometry(0.2, 0.34, 4, 10).scale(1.08, 1, 0.75).translate(0, 0.3, 0),
    head = new THREE.SphereGeometry(0.125, 12, 9).scale(0.92, 1.1, 1).translate(0, 0.83, 0);
  body.attributes.uv.array.fill(0);
  head.attributes.uv.array.fill(1);
  const one = merge([body, head]),
    many = new THREE.InstancedBufferGeometry(),
    seats = [-4.6, 1.33, 0, 0.93];
  for (const k in one.attributes) many.setAttribute(k, one.attributes[k]);
  many.setIndex(one.index);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stand = paint(PLAIN, U, { plain: 0xc7aa82, wood: 1 }),
    front = paint(PLAIN, U, { plain: PAINT.wallLow });
  for (let r = 0; r < 3; r++) {
    const h = 0.34 * (r + 1);
    for (const s of [1, -1]) {
      const x = s * (6.3 + r * 0.72);
      add(box(0.72, h - 0.06, 15, x, (h - 0.06) / 2, 0), front);
      add(box(0.74, 0.06, 15.04, x, h - 0.03, 0), stand);
      for (let z = -7.1; z < 7.2; z += 0.62) if (rnd() > 0.22) seats.push(x, h - 0.05, z + rnd() * 0.16, rnd());
    }
    const z = -9.8 - r * 0.72;
    add(box(9, h - 0.06, 0.72, 0, (h - 0.06) / 2, z), front);
    add(box(9.04, 0.06, 0.74, 0, h - 0.03, z), stand);
    for (let x = -4.1; x < 4.2; x += 0.62) if (rnd() > 0.2) seats.push(x + rnd() * 0.16, h - 0.05, z, rnd());
  }
  many.setAttribute('seat', new THREE.InstancedBufferAttribute(new Float32Array(seats), 4));
  add(many, paint(PEOPLE, U));

  const from = {},
    to = {};
  for (const k in MOOD.calm) ((from[k] = C(MOOD.calm[k])), (to[k] = C(MOOD.wild[k])));
  const mood = (wild, time) => {
    U.uTime.value = time;
    U.uWild.value = wild;
    for (const k in keys) U[keys[k]].value.lerpColors(from[k], to[k], wild);
    LIGHT.uLit.value.lerpColors(from.lit, to.lit, wild);
    LIGHT.uShade.value.lerpColors(from.shade, to.shade, wild);
    LIGHT.uRim.value.lerpColors(from.rim, to.rim, wild);
  };
  mood(0, 0);
  // the birdie: cork and feathers, pale and a little larger than life so it is never lost
  const bird = new THREE.Group(),
    pale = paint(PLAIN, U, { plain: 0xfffdf6, clear: 1 }),
    cork = paint(PLAIN, U, { plain: 0xe0654a, clear: 1 });
  bird.add(
    new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.019, 0.09, 14, 1, true).translate(0, 0.055, 0), pale),
    new THREE.Mesh(new THREE.SphereGeometry(0.0195, 12, 9), cork),
  );
  // drawn after every brushstroke: nothing may ever cover it but a person
  for (const m of bird.children) ((m.material.transparent = true), (m.renderOrder = 9));
  g.add(bird);
  return { group: g, U, mood, bird, score };
}

function merge(list) {
  const out = new THREE.BufferGeometry(),
    at = { position: [], normal: [], uv: [] },
    idx = [];
  let n = 0;
  for (const g of list) {
    for (const k in at) at[k].push(...g.attributes[k].array);
    idx.push(...[...g.index.array].map(i => i + n));
    n += g.attributes.position.count;
  }
  for (const k in at) out.setAttribute(k, new THREE.Float32BufferAttribute(at[k], k === 'uv' ? 2 : 3));
  out.setIndex(idx);
  return out;
}
