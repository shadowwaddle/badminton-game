// How people are drawn: flat colour, one clean edge between light and shade, the shade a little cooler, a thin line of light from behind, and ink round
// everything. All of a person is one mesh: `tone` holds each point's colour and, as its fourth number, what it is made of (KIND).
// The light, its colour and its shadows are the ones of the scene.
import * as THREE from 'three';
import { HALL, POOL } from '../surface.js';

// The last ones are for rackets: how the paint is finished, and what is wound round the handle.
export const KIND = { skin: 0, eye: 1, ink: 2, cloth: 3, hair: 4, hard: 5, print: 6, matte: 7, lacquer: 8, steel: 9, pearl: 10, wood: 11, cord: 12, tape: 13 }; // prettier-ignore
const VERTEX = `attribute vec4 tone; varying vec3 vViewPosition, vC, vP; varying vec2 vU, vAt; varying float vK;
#include <common>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
  vC = tone.rgb; vK = tone.a * 255.; vU = uv; vP = position;
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <normal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vAt = (modelMatrix * vec4(transformed, 1.)).xz;
  #include <project_vertex>
  vViewPosition = -mvPosition.xyz;
  if (vK < 2.5) { vec4 deep = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - (vK > 1.5 ? .003 : .0045), 1.); gl_Position.z = deep.z / deep.w * gl_Position.w; } // cloth lies on skin, never in it
  #include <worldpos_vertex>
  #ifdef USE_SHADOWMAP
  worldPosition.xyz += inverseTransformDirection(transformedNormal, viewMatrix) * (vK > 2.5 ? .014 : .007); // cloth lies in thin layers that must not darken each other
  #endif
  #include <shadowmap_vertex>
  #include <fog_vertex>
}`;
// three's own loop over all lights, but the shadow is kept apart: its edge is made clean first
const LIGHTS = THREE.ShaderChunk.lights_fragment_begin.replaceAll('directLight.color *= (', 'open_ *= (');
const FRAGMENT = `${POOL} varying vec3 vC, vP; varying vec2 vU, vAt; varying float vK; uniform sampler2D uPaint, uPrint; uniform float uSide, uChin, uLid, uGaze; uniform vec3 uSkin, uEdge; uniform float uDrama;
#include <common>
#include <bsdfs>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
varying vec3 vViewPosition;
#include <shadowmap_pars_fragment>
float hash(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1)), f.x), f.y), f.z); }
vec3 linear_(vec3 c) { return pow(c, vec3(2.2)); }
float open_ = 1., mask_ = 0.; vec3 key = vec3(0.), full = vec3(0.), way = vec3(0.), half_ = vec3(0.); float soft = .03, rim_ = .08;
struct Drawn { float none; };
void drawn(const in IncidentLight l, const in vec3 p, const in vec3 n, const in vec3 eye, const in vec3 c, const in Drawn m, inout ReflectedLight r) {
  float nl = dot(n, l.direction), on = smoothstep(-soft, soft, nl - rim_) * mix(smoothstep(.3, .7, open_), 1., mask_), much = dot(l.color, vec3(.33));
  key += l.color * on; full += l.color; way += l.direction * much; open_ = 1.;
}
#define RE_Direct drawn
void main() {
  int kind = int(vK + .5);
  vec3 normal = normalize(vNormal), eye = normalize(vViewPosition), c = linear_(vC), flat_ = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
  if (dot(flat_, eye) * -1. > 0.) flat_ = -flat_;
  if (dot(normal, eye) < -.25 && kind != 0) normal = -normal;
  if (kind == 3 || kind == 6) rim_ = .13; // cloth nearly along the light is in shade, as its shadow would only flicker there
  if (kind < 3) mask_ = smoothstep(.03, .065, vP.z) * smoothstep(uChin - .004, uChin + .012, vP.y); // nothing throws a shadow on a drawn face
  if (kind == 0) { vec4 q = texture2D(uPaint, vU); if (q.a > .003) c = mix(c, linear_(q.rgb / q.a), q.a); soft = .035; }
  else if (kind == 6) { vec4 q = texture2D(uPrint, vU); if (q.a > .003) c = mix(c, linear_(q.rgb / q.a), q.a); }
  else if (kind == 4) soft = .05;
  if (kind == 3 || kind == 6) { c = mix(vec3(dot(c, vec3(.25, .65, .1))), c, .76) * vec3(.9, .9, .93); c *= .9 + .2 * noise(vP * vec3(26., 9., 26.)); } // painted cloth, not plastic
  if (kind == 0) c *= .965 + .07 * noise(vP * vec3(60., 45., 60.));
  if (kind == 4) { // big shapes, with a few thin lines that follow each lock
    c = mix(vec3(dot(c, vec3(.3, .6, .1))), c, .8);
    if (vU.y > 0.) { float x = vU.x + .035 * sin(vU.y * 7. + vP.y * 22.), w = max(fwidth(vU.x) * .75, .012), l = 0.;
      for (int i = 0; i < 2; i++) l = max(l, smoothstep(w * 1.6, w * .5, abs(x - .33 - .34 * float(i))) * smoothstep(.04, .2, vU.y) * smoothstep(.96 - .16 * float(i), .7 - .16 * float(i), vU.y));
      c = mix(c, c * 1.9 + .035, l * .55); c *= mix(.45, 1., smoothstep(0., .07, min(vU.x, 1. - vU.x))); } }
  bool flesh = kind == 0;
  if (kind == 1) { // an eye: the iris drawn round the middle, darker under the lid, two sparks
    vec2 p = vU * 2. - 1.; float shut = mix(.62, -.5, uLid), lid = p.y; p.x -= uGaze; float r = length(p), w = fwidth(r) + .012; vec3 white = vec3(.9, .9, .9), i = mix(c * 1.35 + .05, c * .75, smoothstep(-.3, .3, p.y));
    i = mix(i, c * .12, smoothstep(.47 - w, .5, r)); i = mix(i, vec3(.012), smoothstep(.17 + w, .17 - w, r));
    c = mix(white, i, smoothstep(.55 + w, .55 - w, r)); c *= mix(1., .72, smoothstep(.16, .3, p.y));
    c = mix(c, vec3(1.), smoothstep(.095 + w, .095 - w, length(p - vec2(-.18 * uSide, .1))));
    if (uLid > .01) { c = mix(c, vec3(.03, .015, .02), smoothstep(shut - .16, shut - .12, lid)); float over = smoothstep(shut - .01, shut + .03, lid); c = mix(c, linear_(uSkin) * .9, over); if (over > .5) { flesh = true; mask_ = 1.; } } // a lid is skin, also in the shade
  }
  if (kind == 11) c *= .8 + .4 * noise(vP * vec3(420., 26., 420.)); // the grain runs along it
  if (kind == 12) { // flat cord crossed over the handle, as on a sword: what lies under it shows in small diamonds
    float turn = atan(vP.x, vP.z) * .6366, up = vP.y * 46., w = fwidth(vP.y) * 46. + .03; vec2 d = abs(fract(vec2(up + turn, up - turn)) - .5);
    float gap = smoothstep(.27 + w, .27 - w, max(d.x, d.y)), edge = smoothstep(.36 + w, .3, max(d.x, d.y));
    vec3 under = dot(c, vec3(.3, .6, .1)) > .3 ? c * .16 : vec3(.62, .56, .45); under *= .84 + .32 * noise(vP * 900.);
    c = mix(c * (1. - .4 * edge), under, gap); }
  if (kind == 13) { float a = fract(vP.y * 45. + atan(vP.x, vP.z) * .15915); c *= mix(.55, 1., smoothstep(0., .1 + fwidth(vP.y) * 45., min(a, 1. - a) * 2.)); } // tape, wound upwards
  Drawn material; ReflectedLight reflectedLight;
  ${LIGHTS}
  vec3 sky = getAmbientLightIrradiance(ambientLightColor);
  #if NUM_HEMI_LIGHTS > 0
    for (int i = 0; i < NUM_HEMI_LIGHTS; i++) sky += getHemisphereLightIrradiance(hemisphereLights[i], normal);
  #endif
  float there = pool(vAt); key *= there; full *= max(there, .02); sky *= mix(.12, 1., there); // away from the lamp only an edge is left of them
  vec3 lit = (full * .92 + sky) * RECIPROCAL_PI, cool = flesh ? vec3(.66, .55, .62) : vec3(.4, .44, .58);
  if (flesh) cool = mix(cool, vec3(.8, .7, .74), mask_); if (kind == 0) cool *= mix(1., .7, smoothstep(.12, .5, -inverseTransformDirection(normal, viewMatrix).y)); // deeper under the chin, which is what draws the jaw
  cool *= mix(1., flesh ? .68 : .6, uDrama);
  float on = dot(key, vec3(1.)) / max(dot(full, vec3(1.)), 1e-4); if (kind == 1 && !flesh) on = 1.; if (kind == 2) on = mix(on, 1., .4);
  vec3 shade = mix(lit * cool, sky * RECIPROCAL_PI, .35 - .1 * uDrama), o = c * mix(shade, lit, on), sun = normalize(way + vec3(0., .001, 0.));
  if (kind == 0) o += c * lit * vec3(.2, .02, 0.) * smoothstep(0., .5, on) * smoothstep(1., .5, on); // blood shows where light turns to shade
  if (kind == 4) { // one soft line of shine across the hair
    vec3 up = normalize(sun + eye * 1.2); float s = dot(normal, up) + .035 * sin(vP.x * 260. + vP.z * 190.) + .05 * noise(vP * vec3(120., 14., 120.)); o += (c * .7 + .01) * lit * smoothstep(.93, .955, s) * smoothstep(1.03, .985, s) * mix(.1, .6, on);
    o *= .92 + .16 * noise(vP * vec3(150., 18., 150.)); }
  if (kind == 5) o += (c + .06) * lit * .5 * smoothstep(.93, .95, dot(normal, normalize(sun + eye))) * on;
  if (kind > 6 && kind < 12) { // how the racket shines
    vec3 back = inverseTransformDirection(reflect(-eye, normal), viewMatrix); float ndh = dot(normal, normalize(sun + eye)), turned = 1. - max(dot(normal, eye), 0.);
    if (kind == 7 || kind == 11) o += (c * .5 + .02) * lit * smoothstep(.78, .98, ndh) * mix(.2, .5, on);
    else if (kind == 8) o += lit * ((c * .3 + .85) * smoothstep(.945, .965, ndh) * mix(.35, 1., on) + (c * .7 + .16) * smoothstep(.22, .34, back.y) * smoothstep(.78, .64, back.y) + (c * .4 + .16) * turned * turned);
    else if (kind == 9) { float sky_ = smoothstep(-.12, .1, back.y) * mix(1., .62, smoothstep(.45, .6, back.y)) + smoothstep(.82, .9, back.y) * .5; o = c * lit * mix(.22, 1.3, sky_) * mix(.7, 1., on) + lit * smoothstep(.95, .97, ndh) * .7 * on; }
    else { vec3 hue = .5 + .5 * cos(6.2832 * (turned * .9 + back.y * .3 + vec3(0., .33, .67))); o = mix(o, o * (.55 + hue), .6) + lit * (hue * .1 + .3 * smoothstep(.94, .97, ndh)); }
  }
  if (kind != 1 && kind != 2) { // light from behind: a thin line along the edges that face it
    float edge = 1. - max(dot(normal, eye), 0.); vec3 behind = normalize(vec3(-sign(sun.x + .001) * .8, .45, -.4));
    o += (c * 1.2 + .03) * lit * mix(vec3(.62, .8, .9) * .55, uEdge * 1.5, uDrama) * smoothstep(.74 - .1 * uDrama, .79 - .09 * uDrama, edge) * smoothstep(.25, .45, dot(normal, behind)); }
  gl_FragColor = vec4(o, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;
let none;
const nothing = () =>
  (none ??= Object.assign(new THREE.DataTexture(new Uint8Array(4), 1, 1), {
    needsUpdate: true,
    userData: { shared: true },
  }));
// paint: what is drawn on the skin; print: on the shirt. Both as canvas textures, see sheet().
export function drawn({ paint = null, print = null, side = 1, chin = 1.5, skin = 0xe8c0a0 } = {}) {
  const m = new THREE.ShaderMaterial({
    name: 'person',
    lights: true,
    fog: true,
    side: THREE.DoubleSide,
    shadowSide: THREE.BackSide,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.lights, THREE.UniformsLib.fog]),
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
  });
  Object.assign(m.uniforms, {
    uPaint: { value: paint ?? nothing() },
    uPrint: { value: print ?? nothing() },
    uSide: { value: side },
    uChin: { value: chin },
    uPool: HALL.uPool,
    uDrama: HALL.uDrama,
    uEdge: HALL.uEdge,
    uLid: { value: 0 }, // 1: the eyes are shut
    uGaze: { value: 0 }, // the eyes to one side
    uSkin: { value: new THREE.Color().setHex(skin, THREE.LinearSRGBColorSpace) },
  });
  return m;
}
// A canvas as the drawing wants it: colours as they are, already multiplied by how much they cover, so that edges stay clean.
export function sheet(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  Object.assign(t, { colorSpace: THREE.NoColorSpace, premultiplyAlpha: true, flipY: false, anisotropy: 4 });
  return t;
}

// Ink round the whole figure: the same body a little fatter, seen from the inside, in a deep tone of what it goes round. About one line on screen, near or far.
export const OUTLINE = new THREE.ShaderMaterial({
  name: 'ink',
  side: THREE.BackSide,
  fog: true,
  uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uWide: { value: 0.004 } }]),
  vertexShader: `attribute vec4 tone; uniform float uWide; varying vec3 vC;
#include <common>
#include <fog_pars_vertex>
#include <skinning_pars_vertex>
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  float kind = tone.a * 255.; vC = pow(tone.rgb, vec3(2.2)) * vec3(.16, .11, .13) + vec3(.004, .003, .006);
  vec4 at = modelViewMatrix * vec4(transformed, 1.);
  transformed += normalize(objectNormal) * clamp(-at.z * uWide / projectionMatrix[1][1], .0004, .0105);
  #include <project_vertex>
  vec4 deep = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - (kind < .5 ? .032 : .004), 1.); gl_Position.z = deep.z / deep.w * gl_Position.w; // only round things, never through them
  if (kind > .5 && kind < 2.5) gl_Position = vec4(2., 2., 2., 1.); // eyes and lashes are ink already
  #include <fog_vertex>
}`,
  fragmentShader: `varying vec3 vC;
#include <common>
#include <fog_pars_fragment>
void main() { gl_FragColor = vec4(vC, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,
});
OUTLINE.userData.shared = true;
