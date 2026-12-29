// How surfaces catch the light. The hall is painted by a handful of small shaders: flat colour, one step between light and shade, thin ink where a face ends.
// They all read the same few values in HALL, so the whole place goes from daylight to a dark hall round a lit court by moving one number.
import * as THREE from 'three';

export const FX = {
  time: { value: 0 },
  key: { value: new THREE.Vector3(0, 1, 0) }, // where the light comes from, as the camera sees it
};
const C = h => new THREE.Color(h),
  u = value => ({ value });
export const SUN = new THREE.Vector3(-0.6, 0.86, 0.34).normalize(); // where the light comes from
export const HALL = {
  uKey: u(C(0xffffff)), // light under the lamps
  uFar: u(C(0xffffff)), // light everywhere else
  uPane: u(C(0xffffff)),
  uLamp: u(C(0xffffff)),
  uWild: u(0), // 0 calm, 1 the height of a match
  uSun: u(SUN),
  uTime: FX.time,
  uInk: u(1.2), // half the width of a line, in pixels
  uPass: u(0), // 1 while the floor's mirror image is drawn
  uTall: u(new THREE.Vector2(0.001, 0)), // the size of a pixel one metre away
  uReach: u(new THREE.Vector2(2.6, 5.8)), // the court: how far out the lamps shine with full strength
  // the floor's mirror image: the picture, a soft copy of it, how far off things are in it, and from where it was seen
  uMirror: u(null),
  uSoft: u(null),
  uDepth: u(null),
  uAt: u(new THREE.Matrix4()),
  uBack: u(new THREE.Matrix4()),
  uPool: u(new THREE.Vector4(0, 0, 1, 0)), // when most lamps are off: where the light still falls (x, z), how far it reaches, and how dark it is around it
  uDrama: u(0), // 1 in a film scene: deeper shade on people, and a strong line of light behind them
  uEdge: u(C(0x9ecce6)), // the colour of that line
  uShine: u(new THREE.Vector4(0, 0, 0, 0)), // how much of it is seen from above, how much at a low angle, how sharp it is, and how quickly it fades with height
};

// The last step for everything on screen, in place of film-like tone mapping: colours stay as they were mixed, and only what is very bright gives way.
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(
  'vec3 CustomToneMapping( vec3 color ) { return color; }',
  `vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; color = color / ( 1. + max( color - .8, 0. ) * .5 );
	return clamp( mix( vec3( dot( color, vec3( .2126, .7152, .0722 ) ) ), color, .97 ), 0., 1. ); }`,
);

const NOISE = `float h2(vec2 p) { p = fract(p * vec2(.1031, .11369)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x * 7.); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + 1.), f.x), f.y); }`;
// How much is left of the light where only some lamps are on. A court is longer than it is wide, and so is the pool.
export const POOL = `uniform vec4 uPool; float pool(vec2 w) { vec2 d = (w - uPool.xy) * vec2(1.3, 1.); return mix(1., smoothstep(uPool.z, uPool.z * .55, length(d)), uPool.w); } float burns(vec2 w) { return step(.5, pool(uPool.xy + (w - uPool.xy) * 1.5)); }`; // burns: whether a lamp up there is on
// How much of the lamps' light a place gets: all of it on the court, less and less towards the walls and the roof.
const LAMPS = `${POOL} vec3 lamps(vec3 w) { vec2 a = max(abs(w.xz) - uReach, 0.); return mix(uFar, uKey, smoothstep(4.6, .1, length(a * vec2(1., .8))) * smoothstep(5.8, 2., w.y)) * pool(w.xz) * mix(1., smoothstep(7., 1.5, w.y), uPool.w * .8); }`;
const INK = 'vec3(.2, .15, .17)'; // what a colour is multiplied by where a line runs over it
const END = `#include <tonemapping_fragment>
  #include <colorspace_fragment>`;

// What a face is made of. The number travels with its colour.
export const KIND = {
  plain: 0,
  timber: 1,
  block: 2,
  brick: 3,
  panel: 4,
  drape: 5,
  sheet: 6,
  pane: 7,
  lamp: 8,
  plank: 9,
};
// Everything that is built: walls, roof, steps, chairs, posts. One material for all of it, so it can be one shape.
// face: across, up, width and height in metres. Ink is drawn along the edges of every face; things without a face (turned ones) get it where they curve away.
export function solidPaint() {
  return new THREE.ShaderMaterial({
    uniforms: HALL,
    vertexShader: `attribute vec4 tint, face; varying vec3 vW, vN; varying vec2 vP; flat varying vec2 vSize; flat varying vec3 vC; flat varying float vK;
    void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normal; vP = face.xy; vSize = face.zw; vC = pow(tint.rgb, vec3(2.2)); vK = floor(tint.a * 255. + .5); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec3 vW, vN; varying vec2 vP; flat varying vec2 vSize; flat varying vec3 vC; flat varying float vK;
    uniform vec3 uKey, uFar, uPane, uLamp, uSun; uniform vec2 uReach; uniform float uWild, uInk, uPass;
    #include <common>
    ${NOISE}
    ${LAMPS}
    float seam(float x, float every, float wide, float f) { float k = abs(fract(x / every + .5) - .5) * every; return smoothstep(wide + f, wide, k) * smoothstep(every * .5, every * .1, f); }
    void main() {
      vec3 c = vC, n = normalize(vN), eye = cameraPosition - vW; vec2 p = vP, f = max(fwidth(p), 1e-5); float ink = 0., far = length(eye);
      if (vK > 7.5 && vK < 8.5) c *= uLamp * mix(1.25, .42, uPass) * (.05 + .95 * burns(vW.xz)); // it shines by itself
      else if (vK > 6.5 && vK < 7.5) { // frosted glass in a metal frame: it lets light in and nothing can be seen through it
        vec2 g = p / vSize * vec2(4., 2.), w = fwidth(g), d = abs(fract(g) - .5); float bar = max(smoothstep(.465 - w.x, .465 + w.x * .4, d.x), smoothstep(.44 - w.y, .44 + w.y * .4, d.y));
        c = mix(uPane * (.93 + .1 * n2(p * vec2(3.3, 2.3))), vC * uFar * .5, bar); }
      else {
        if (vK > .5 && vK < 1.5) { // timber boards, where balls and shoulders hit
          float b = floor(p.x / .6); c *= (.9 + .15 * h2(vec2(b, floor(vW.y / 1.2)))) * (.95 + .09 * n2(vec2(p.x * 9. + b * 3., vW.y * 1.1))); c *= 1. - .42 * max(seam(p.x, .6, .005, f.x), seam(vW.y, 1.2, .005, f.y)); }
        else if (vK > 1.5 && vK < 2.5) { float row = floor(vW.y / .3), off = mod(row, 2.) * .3; c *= .97 + .055 * h2(vec2(floor((p.x + off) / .6), row)); c *= 1. - .14 * max(seam(p.x + off, .6, .007, f.x), seam(vW.y, .3, .007, f.y)); }
        else if (vK > 2.5 && vK < 3.5) { float row = floor(vW.y / .15), off = mod(row, 2.) * .2; c *= .9 + .17 * h2(vec2(floor((p.x + off) / .4), row)); c = mix(c, c * 1.22 + .02, .5 * max(seam(p.x + off, .4, .006, f.x), seam(vW.y, .15, .006, f.y))); }
        else if (vK > 3.5 && vK < 4.5) { c *= .98 + .04 * h2(floor(vec2(p.x, vW.y) / vec2(1.5, 1.25))); c *= 1. - .3 * max(seam(p.x, 1.5, .008, f.x), seam(vW.y, 1.25, .008, f.y)); }
        else if (vK > 4.5 && vK < 5.5) { float s = sin(p.x * 5.2 + sin(p.x * 1.7) * 1.3); c *= .82 + .3 * smoothstep(-.5, .5, s) * smoothstep(1.6, .3, f.x * 5.2); }
        else if (vK > 5.5 && vK < 6.5) c *= 1. - .16 * smoothstep(.3, .0, abs(fract(p.x / .36) - .5)) * smoothstep(.3, .08, f.x);
        else if (vK > 8.5) c *= .93 + .11 * n2(vec2(p.x * 1.4, p.y * 16.));
        c *= .8 + .28 * smoothstep(-.2, .5, dot(n, uSun)); vec3 l = lamps(vW); c *= l * mix(1.12, 1., uWild); c *= .86 + .14 * smoothstep(0., .9, vW.y);
      }
      float wide = uInk * clamp(10. / far, .5, 1.3);
      if (vSize.x > 0.) { vec2 d = min(p, vSize - p) / f; ink = smoothstep(wide + .6, wide - .4, min(d.x, d.y)) * smoothstep(1.5, 7., min(vSize.x / f.x, vSize.y / f.y)); }
      else ink = smoothstep(.36, .2, abs(dot(n, eye / far))) * smoothstep(16., 8., far);
      c = mix(c, c * ${INK}, ink * .92 * smoothstep(60., 26., far));
      if (uPass > .5) { float up = smoothstep(4.6, 7.4, vW.y) * step(1.2, abs(vK - 7.5)); c = mix(c, uFar * vec3(.2, .27, .29), .82 * up); } // the roof is only a tone in the floor, but for windows and lamps
      if (uPass > .5 && abs(vW.z) < .04 && abs(vW.x) < 3.2) c *= .2; // tape and posts: never as bright in the floor as a line
      gl_FragColor = vec4(c, 1.);
      ${END}
    }`,
  });
}

// Boards, banners and signs: a drawn picture, lit like the wall it hangs on or with some light of its own.
export function signPaint(map) {
  return new THREE.ShaderMaterial({
    uniforms: { ...HALL, map: u(map) },
    vertexShader: `attribute float own; varying vec3 vW; varying vec2 vUv; varying float vOwn;
    void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vUv = uv; vOwn = own; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec3 vW; varying vec2 vUv; varying float vOwn; uniform sampler2D map; uniform vec3 uKey, uFar; uniform vec2 uReach; uniform float uWild;
    ${LAMPS}
    void main() { vec3 c = texture2D(map, vUv).rgb * max(lamps(vW) * mix(1.08, 1., uWild), vec3(vOwn));
      gl_FragColor = vec4(c, 1.);
      ${END}
    }`,
  });
}

// The net: cords when it is near, an even veil when it is far, so it never flickers.
export function netPaint() {
  return new THREE.ShaderMaterial({
    uniforms: HALL,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader:
      'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 vUv; void main() { vec2 g = vUv / .042, f = fwidth(g), d = abs(fract(g) - .5); float fine = max(f.x, f.y), m = max(smoothstep(.43 - f.x, .43 + f.x * .5, d.x), smoothstep(.43 - f.y, .43 + f.y * .5, d.y));
      gl_FragColor = vec4(vec3(.012, .03, .04), mix(m * .7, .2, smoothstep(.2, .75, fine)));
      ${END}
    }`,
  });
}

// Light you can see: a soft glow round each lamp and a faint fall of it towards the court. Costs a few see-through shapes and no extra pass.
export function glowPaint() {
  return new THREE.ShaderMaterial({
    uniforms: HALL,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `${POOL} attribute vec3 at; varying vec2 vUv; varying float vBeam, vOn; void main() { vUv = uv; vBeam = at.y < -90. ? 1. : 0.; vOn = burns(vBeam > .5 ? position.xz : at.xz);
      vec4 c = vBeam > .5 ? modelViewMatrix * vec4(position, 1.) : modelViewMatrix * vec4(at, 1.) + vec4(position.xy, .3, 0.); gl_Position = projectionMatrix * c; }`,
    fragmentShader: `varying vec2 vUv; varying float vBeam, vOn; uniform vec3 uLamp; uniform vec4 uPool; uniform float uWild; void main() { float r = length(vUv * 2. - 1.), a = pow(max(0., 1. - r), 2.4) * mix(.16, .42, uWild);
      if (vBeam > .5) { float s = smoothstep(0., .5, vUv.x) * smoothstep(1., .5, vUv.x); a = s * vUv.y * vUv.y * mix(.006, .05, uWild) * (1. + uPool.w); }
      gl_FragColor = vec4(uLamp * a * vOn, 1.);
      #include <colorspace_fragment>
    }`,
  });
}

// People watching: a few hundred of them in one shape. ink: the same again a little larger and dark, which draws the line round each.
export function crowdPaint(ink, more) {
  return new THREE.ShaderMaterial({
    uniforms: { ...HALL, ...more },
    side: ink ? THREE.BackSide : THREE.FrontSide,
    defines: ink ? { LINE: 1 } : {},
    vertexShader: `attribute vec3 up, stand; attribute float part; attribute vec4 seat, wear; attribute float pose; uniform float uTime, uJoy, uInk; uniform vec2 uTall; uniform vec3 uSun, uKey, uFar; uniform vec2 uReach; uniform float uWild;
    varying vec3 vC, vL, vHair; varying vec4 vHead; varying float vToon;
    ${LAMPS}
    void main() { float k = wear.a * 255., h = fract(k * .61803), ph = k * 1.7 + seat.x * 3.7;
      float raise = smoothstep(h * .8, h * .8 + .25, uJoy) * (1. - pose) * (.8 + .2 * sin(uTime * 11. + ph));
      vec3 p = mix(mix(position, up, raise), stand, pose), n = normal; p *= .94 + .12 * h; p.xz *= .95 + .16 * fract(h * 7.3);
      p.y += max(0., sin(uTime * 9. + ph)) * .13 * uJoy; p.x += (sin(uTime * .8 + ph * 2.) * .02 + uJoy * .02 * sin(uTime * 6. + ph)) * p.y; p.z += sin(uTime * .6 + ph) * .014 * p.y;
      float s = sin(seat.w), c = cos(seat.w); mat3 turn = mat3(c, 0., -s, 0., 1., 0., s, 0., c); vec3 w = turn * p + seat.xyz, N = turn * n;
      float a = fract(h * 13.7), b = fract(h * 29.3); vec3 skin = mix(vec3(.17, .075, .045), vec3(.8, .5, .35), a), hair = b < .72 ? mix(vec3(.02, .017, .025), vec3(.13, .06, .03), b) : b < .9 ? vec3(.42, .22, .08) : vec3(.5, .48, .46);
      vec3 shirt = pow(wear.rgb, vec3(2.2)), legs = mix(vec3(.025, .04, .07), vec3(.12, .13, .14), fract(h * 5.1));
      vC = part < .5 ? shirt : part < 1.5 ? legs : skin; vHair = hair; vHead = vec4(normal, part > 2.5 ? 1. : 0.); vHead.w *= 1. + fract(h * 17.) ; vL = lamps(w) * mix(1., .9, uWild); vToon = dot(N, uSun);
      vec4 v = viewMatrix * vec4(w, 1.);
      #ifdef LINE
        v.xyz += normalize(mat3(viewMatrix) * N) * min(-v.z * uInk * 1.5 * uTall.x, .03);
      #endif
      gl_Position = projectionMatrix * v; }`,
    fragmentShader: `varying vec3 vC, vL, vHair; varying vec4 vHead; varying float vToon;
    void main() { vec3 c = vC;
      if (vHead.w > .5) { vec3 h = normalize(vHead.xyz); float line = .3 - (1. - smoothstep(-.35, .3, h.z)) * mix(.9, 1.5, step(1.5, vHead.w)); c = mix(c, vHair, step(line, h.y)); } // hair comes down at the back and sides
      c *= .74 + .3 * step(.12, vToon);
      #ifdef LINE
        c *= ${INK} * .8;
      #endif
      gl_FragColor = vec4(c * vL, 1.);
      ${END}
    }`,
  });
}

// The floor: boards, the mat with its lines, the courts next door, the players' shadows, sun from the windows, and the mirror image, all in one.
export function floorPaint(more) {
  return new THREE.ShaderMaterial({
    lights: true,
    uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), ...HALL, ...more },
    vertexShader: `#include <common>
    #include <shadowmap_pars_vertex>
    varying vec3 vW; void main() { vec4 worldPosition = modelMatrix * vec4(position, 1.); vec3 transformedNormal = normalize(normalMatrix * normal); vW = worldPosition.xyz; gl_Position = projectionMatrix * viewMatrix * worldPosition;
      #include <shadowmap_vertex>
    }`,
    fragmentShader: `#include <common>
    #include <bsdfs>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    #include <shadowmask_pars_fragment>
    varying vec3 vW; uniform vec3 uKey, uFar, uShade, uBoards, uIn, uOut, uNext, uGym, uInkOn; uniform vec2 uReach, uRoom; uniform vec4 uShine, uWindow; uniform float uWild, uInk, uWood, uHasNext, uHasGym; uniform sampler2D uMirror, uSoft, uDepth, uWords; uniform mat4 uAt, uBack;
    ${NOISE}
    ${LAMPS}
    float seam(float x, float every, float wide, float f) { float k = abs(fract(x / every + .5) - .5) * every; return smoothstep(wide + f, wide, k) * smoothstep(every * .5, every * .1, f); }
    vec3 boards(vec3 c, vec2 q, vec2 e, float wide) { float s = floor(q.x / wide), t = q.y / 1.9 + h2(vec2(s, 2.)) * 3.; c *= (.9 + .16 * h2(vec2(s, floor(t)))) * (.96 + .07 * n2(vec2(q.x * 22., q.y * 1.1))); return c * (1. - .24 * max(seam(q.x, wide, .002, e.x), .7 * seam(t, 1., .002, e.y / 1.9))); }
    // Sun through the high windows on the left, lying where it really would: the pane it came through is looked up for every point.
    float sunny(vec2 w) { float k = (uWindow.x + w.x) / .62, y = k * uWindow.w, z = (w.y + k * .16) / 3.5 + .5, soft = .05 + .006 * k; return smoothstep(uWindow.y - soft, uWindow.y + soft, y) * smoothstep(uWindow.z + soft, uWindow.z - soft, y) * smoothstep(1.32 + soft, 1.32 - soft, abs(fract(z) - .5) * 3.5); }
    void main() {
      vec2 q = vW.xz, dx = dFdx(q), dy = dFdy(q), e = max(abs(dx) + abs(dy), 1e-4); float far = max(e.x, e.y), aside = step(6.1, abs(q.x)) * uHasNext, l = 0., mat = 0.; vec3 L = lamps(vW), c;
      vec2 at = vec2(mix(q.x, abs(q.x) - 10.2, aside), q.y), p = abs(at), half_ = mix(vec2(4., 8.), vec2(3.9, 7.7), aside);
      if (p.x < half_.x && p.y < half_.y) {
        mat = 1.; bool in_ = p.x < 3.05 && p.y < 6.7; c = mix(in_ ? uIn : uOut, uNext, aside);
        if (uWood > .5) c = in_ ? boards(c, q, e, .09) : boards(uBoards, q, e, .09); else c *= .95 + .09 * n2(q * 2.3);
        #define LINE(d) smoothstep(.0225 + far * .6, .0225 - far * .25, abs(d))
        float inX = step(p.x, 3.05), inZ = step(p.y, 6.7);
        l = max(max(LINE(p.x - 3.03), LINE(p.x - 2.57)) * inZ, max(max(LINE(p.y - 6.68), LINE(p.y - 5.92)), LINE(p.y - 2.)) * inX); l = max(l, LINE(at.x) * step(1.98, p.y) * inZ);
        if (p.y > 6.95 && p.y < 7.75 && aside < .5) { float t = q.y > 0. ? q.y - 6.95 : q.y + 7.75, w = textureGrad(uWords, vec2(q.x / 7. + .5, 1. - t / .8), vec2(dx.x / 7., dx.y / .8), vec2(dy.x / 7., dy.y / .8)).r; c = mix(c, uInkOn, w * .62); }
      } else {
        c = boards(uBoards, q, e, .12);
        if (uHasGym > .5) { vec2 g = abs(q - vec2(0., .4)); float d = min(abs(max(g.x - 7.4, g.y - 12.2)), abs(length(vec2(q.x, g.y - 10.6)) - 6.75)); d = min(d, min(abs(length(q - vec2(0., .4)) - 1.8), max(abs(max(g.x - 2.45, 6.4 - g.y)), g.y - 12.2))); c = mix(c, uGym, .8 * smoothstep(.028 + far * .6, .028 - far * .2, d)); }
      }
      if (uWood < .5) { vec2 d = p - half_; float edge = max(d.x, d.y); if (aside > .5 || abs(q.x) < 6.1 || uHasNext < .5) c = mix(c, c * ${INK}, .85 * smoothstep(far * uInk * 1.3, 0., abs(edge)) * smoothstep(.12, .02, far)); }
      c *= mix(1.06 - .08 * smoothstep(2., 9., length(q)), 1., uWild);
      vec2 wall = uRoom - abs(q); c *= 1. - .3 * exp(-min(wall.x, wall.y) * 2.2);
      c = mix(c, ${'vec3(.95, .93, .86)'}, l * mix(.94, .5, aside));
      float open = 1.; if (abs(q.x) < 8.5 && abs(q.y) < 11.) open = getShadowMask();
      c *= mix(uShade * mix(.95, .8, uWild), vec3(1.), open);
      if (uWindow.x > 0.) L *= 1. + vec3(.95, .68, .36) * sunny(q) * open * (1. - uPool.w) * (1. - .5 * l) * (1. - uWild) * (1. - uWild);
      c *= L;
      if (uShine.y > 0.) {
        vec3 ray = normalize(cameraPosition - vW); float low = pow(1. - ray.y, 3.), k = mix(uShine.x, uShine.y, low); vec4 m = uAt * vec4(vW, 1.); vec2 uv = m.xy / m.w; vec3 s = texture2D(uSoft, uv).rgb;
        if (uShine.z > 0.) { // near the floor the image is clear; what is high up in it melts away
          float h = 0.;
          if (uShine.w > 0.) { float z = texture2D(uDepth, uv).r; vec4 b = uBack * vec4(vec3(uv, z) * 2. - 1., 1.); h = max(b.y / b.w, 0.); }
          vec3 near = texture2D(uMirror, uv).rgb; if (near.r < 30. && near.g < 30. && near.b < 30.) s = mix(s, near, uShine.z * exp(-h * uShine.w)); k *= mix(1., .62 + .38 * exp(-h * .45), step(.01, uShine.w)); }
        k *= 1. - .45 * l; k *= mix(.86, 1., mat); c = mix(c, s, k);
      }
      gl_FragColor = vec4(c, 1.);
      ${END}
    }`,
  });
}

// ---- what flies about
// The hairs of the brush run along the stroke, and it dries from the tail.
export function brushPaint() {
  return new THREE.ShaderMaterial({
    uniforms: { uTint: u(C(0xffffff)), uDry: u(C(0xffffff)), uAlpha: u(1) },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader:
      'attribute float age; varying vec2 vUv; varying float vA; void main() { vUv = uv; vA = age; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 vUv; varying float vA; uniform vec3 uTint, uDry; uniform float uAlpha;
    ${NOISE}
    void main() { float hair = n2(vec2(vUv.y * 7. + 3., vUv.x * .5)) * .55 + n2(vec2(vUv.y * 19. + 40., vUv.x * 1.1 + 5.)) * .45, dry = mix(-.1, 1.05, vA);
      float a = smoothstep(1., .8, abs(vUv.y) + (hair - .5) * .45) * smoothstep(dry - .12, dry + .1, hair) * (1. - vA * vA) * uAlpha;
      gl_FragColor = vec4(mix(uTint, uDry, smoothstep(.62, .8, hair)), a);
      ${END}
    }`,
  });
}
// Chalk dust: a flat round with a clean edge, always facing the camera.
export function puffPaint() {
  return new THREE.ShaderMaterial({
    uniforms: { uKey: HALL.uKey },
    transparent: true,
    depthWrite: false,
    vertexShader:
      'varying vec2 vUv; void main() { vUv = uv * 2. - 1.; vec4 c = modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.); c.xy += position.xy * instanceMatrix[0][0]; gl_Position = projectionMatrix * c; }',
    fragmentShader: `varying vec2 vUv; uniform vec3 uKey; void main() { float r = length(vUv), f = fwidth(r); gl_FragColor = vec4(vec3(.86, .87, .82) * uKey, .3 * smoothstep(1., 1. - f * 2., r) * (.75 + .25 * step(r, .62)));
      ${END}
    }`,
  });
}

// On the floor, or in the air: a ring drawn with one turn of a dry brush.
const RING = `float ring(vec2 p, float in_) { float r = length(p), f = fwidth(r), a = atan(p.y, p.x), hair = n2(vec2(r * 26., 3.)) * .6 + n2(vec2(r * 34., a * 1.6 + 9.)) * .4, body = .5 + .5 * sin(a + 1.2), w = mix(.55, 1., body) * (1. - in_);
  return smoothstep(1. - w - f, 1. - w + f, r) * smoothstep(1. + f, 1. - f, r + .02) * smoothstep(.2, .5, hair + body * .35); }`;
// Marks on the floor. info: how strong, and which one: 0 a ring, 1 the streak of a slide, 2 where a smash came down.
export function markPaint() {
  return new THREE.ShaderMaterial({
    uniforms: { uKey: HALL.uKey },
    transparent: true,
    depthWrite: false,
    vertexShader:
      'attribute vec2 info; varying vec2 vUv, vI; void main() { vUv = uv * 2. - 1.; vI = info; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 vUv, vI; uniform vec3 uKey;
    ${NOISE}
    ${RING}
    void main() { vec2 p = vUv; float a;
      if (vI.y < .5) a = ring(p, .74);
      else if (vI.y > 1.5) { float r = length(p), t = atan(p.y, p.x) * 1.2732, arm = abs(fract(t) - .5) * 2., long_ = .55 + .45 * h2(vec2(floor(t), 4.)), f = fwidth(p.x) + fwidth(p.y); a = max(smoothstep(.24 + f, .24 - f, r), smoothstep(.0, .12, .55 * (1. - r / long_) - arm * .62) * smoothstep(.3, .36, r)); }
      else { float x = abs(abs(p.x) - .45), hair = n2(vec2(p.x * 34., p.y * 2.)) ; a = smoothstep(.24, .17, x + (hair - .5) * .12) * smoothstep(.25, .6, hair + .75 - abs(p.y) * .8) * smoothstep(1., .55, abs(p.y)) * 1.2; }
      gl_FragColor = vec4(vec3(.95, .93, .86) * uKey, min(1., a) * vI.x);
      ${END}
    }`,
  });
}
// The moment the strings meet the shuttle: quick strokes outwards, the middle left open.
export function flashPaint() {
  return new THREE.ShaderMaterial({
    uniforms: { a: u(1) },
    transparent: true,
    depthWrite: false,
    vertexShader:
      'varying vec2 vUv; void main() { vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 vUv; uniform float a;
    ${NOISE}
    void main() { float r = length(vUv), t = atan(vUv.y, vUv.x) * 1.4324 + .3, k = floor(t), long_ = .62 + .38 * h2(vec2(k, 7.)), arm = abs(fract(t) - .5) * r, f = fwidth(r);
      float s = smoothstep(f, -f, arm - .085 * smoothstep(long_, .3, r)) * smoothstep(.24, .3, r);
      gl_FragColor = vec4(1., .96, .87, s * a);
      ${END}
    }`,
  });
}
export function ringPaint() {
  return new THREE.ShaderMaterial({
    uniforms: { a: u(1) },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader:
      'varying vec2 vUv; void main() { vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 vUv; uniform float a;
    ${NOISE}
    ${RING}
    void main() { gl_FragColor = vec4(1., .93, .8, ring(vUv, .84) * a);
      ${END}
    }`,
  });
}
// An after-image: slanting lines that get thinner until they are gone.
export function hatchPaint(colour) {
  return new THREE.ShaderMaterial({
    uniforms: { c: u(C(colour)), a: u(0), uTall: HALL.uTall },
    vertexShader:
      'void main() { gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform vec3 c; uniform float a; uniform vec2 uTall; void main() { float k = fract((gl_FragCoord.x + gl_FragCoord.y) * uTall.x * 125.); if (abs(k - .5) > .3 * a) discard; gl_FragColor = vec4(c, 1.);
      ${END}
    }`,
  });
}

// The four floors. shine: how much of the hall is seen in it from above and at a low angle, how clear the image is, and how quickly it melts away with height.
// size: the mirror image, as a share of the picture. every: drawn once in so many frames; in between, the last one is laid on the floor from where it was seen.
export const FLOORS = {
  matt: { shine: [0, 0, 0, 0] },
  satin: { shine: [0.05, 0.2, 0, 0], size: 0.25, every: 2 },
  glossy: { shine: [0.08, 0.31, 0.45, 1], size: 0.5, every: 1 },
  mirror: { shine: [0.1, 0.34, 0.22, 0], size: 0.75, every: 1 },
};
