// How people are drawn: flat colour, one clean edge between light and shade, a bright line of light from behind, and ink where shapes meet.
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export async function load(url) {
  const [list, bin] = await Promise.all([
    fetch(`${url}.json`).then(r => r.json()),
    fetch(`${url}.bin`).then(r => r.arrayBuffer()),
  ]);
  for (const who of list)
    for (const p of who.parts) {
      const g = (p.geo = new THREE.BufferGeometry()),
        put = (name, at, k) => g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(bin, at, p.n * k), k)),
        slim = (name, at, Kind) => g.setAttribute(name, new THREE.BufferAttribute(new Kind(bin, at, p.n * 4), 4, true));
      put('position', p.v, 3);
      if (p.si) {
        g.setAttribute('si', new THREE.BufferAttribute(new Uint8Array(bin, p.si, p.n * 4), 4));
        g.setAttribute('sw', new THREE.BufferAttribute(new Uint8Array(bin, p.sw, p.n * 4), 4, true));
      }
      if (p.small) {
        slim('normal', p.nrm, Int8Array);
        slim('real', p.real, Int8Array);
        const c = new Uint16Array(bin, p.c, p.n * 4),
          out = new Float32Array(p.n * 3); // colours are kept as square roots, which is kinder to dark ones
        for (let i = 0; i < p.n; i++) for (let k = 0; k < 3; k++) out[i * 3 + k] = (c[i * 4 + k] / 65535) ** 2;
        g.setAttribute('tone', new THREE.BufferAttribute(out, 3));
      } else {
        put('normal', p.nrm, 3);
        put('real', p.real, 3);
        put('tone', p.c, 3);
      }
      put('uv', p.uv, 2);
      g.setIndex(new THREE.BufferAttribute(new Uint32Array(bin, p.f, p.k), 1));
    }
  return list;
}

export const LIGHT = {
  uSun: { value: V(-0.55, 0.62, 0.62).normalize() },
  uBack: { value: V(0.75, 0.35, -0.7).normalize() },
  uLit: { value: new THREE.Color(1, 0.97, 0.9) },
  uShade: { value: new THREE.Color(0.5, 0.52, 0.68) },
  uRim: { value: new THREE.Color(0.75, 0.9, 1) },
  uMap: { value: null },
  uAt: { value: new THREE.Matrix4() },
  uTexel: { value: 1 / 4096 },
  uLift: { value: 0.0035 }, // how far off its own surface a point asks for light: more for a coarse shadow
};
const NOISE = `float h3(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1)), f.x), f.y), f.z); }`;
const KIND = { skin: 0, eye: 1, ink: 2, cloth: 3, hair: 4, hard: 5 };
// Bodies that move: up to four bones share each point.
const BEND = `#ifdef MOVES
uniform mat4 uBones[32]; in vec4 si, sw;
mat4 bend() { return uBones[int(si.x)] * sw.x + uBones[int(si.y)] * sw.y + uBones[int(si.z)] * sw.z + uBones[int(si.w)] * sw.w; }
#else
mat4 bend() { return mat4(1.); }
#endif`;
// What throws a shadow, drawn from where the sun is.
export const shadowOf = bones =>
  new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    side: THREE.DoubleSide,
    colorWrite: false,
    uniforms: { uBones: { value: bones } },
    defines: { MOVES: 1 },
    vertexShader: `${BEND}
    void main() { gl_Position = projectionMatrix * viewMatrix * modelMatrix * bend() * vec4(position, 1.); }`,
    fragmentShader: `precision mediump float; out vec4 o; void main() { o = vec4(1.); }`,
  });
export function material(kind, id = Math.random(), bones = null) {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    side: THREE.DoubleSide,
    uniforms: { ...LIGHT, uId: { value: id }, ...(bones && { uBones: { value: bones } }) },
    defines: { KIND: KIND[kind], ...(bones && { MOVES: 1 }) },
    vertexShader: `in vec3 tone, real; out vec3 vC, vN, vR, vP, vW; out vec2 vU; flat out float vK;
    ${BEND}
    void main() { vC = tone; vU = uv; vK = uv.y; vP = position; mat4 m = modelMatrix * bend(); vR = normalize(mat3(m) * real); vN = normalize(mat3(m) * normal); vec4 w = m * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `precision highp float; in vec3 vC, vN, vR, vP, vW; in vec2 vU; flat in float vK; layout(location = 0) out vec4 col; layout(location = 1) out vec4 info;
    uniform vec3 uSun, uBack, uLit, uShade, uRim; uniform sampler2D uMap; uniform mat4 uAt; uniform float uTexel, uId, uLift;
    ${NOISE}
    float open_(vec3 n, vec3 dir) { // how much of the light gets here
      vec4 p = uAt * vec4(vW + n * uLift + dir * uLift, 1.); vec3 q = p.xyz / p.w * .5 + .5; float s = 0., f = clamp(dot(n, dir), .12, 1.), slant = .0006 + (uLift - .0035) * .1 * sqrt(1. - f * f) / f;
      for (int i = 0; i < 16; i++) { float a = float(i) * 2.4, r = sqrt(float(i) + .5) * .55; vec2 o = vec2(cos(a), sin(a)) * r * uTexel * 1.6; s += step(q.z - slant, texture(uMap, q.xy + o).r); }
      return s / 16.; }
    void main() {
      vec3 n = normalize(vN), eye = normalize(cameraPosition - vW), flat_ = normalize(cross(dFdx(vW), dFdy(vW)));
      if (dot(flat_, eye) < 0.) flat_ = -flat_;
      if (dot(n, eye) < 0. && KIND != 0) n = -n;
      vec3 c = vC; float id = uId, gloss = vU.x;
      #if KIND == 0 || KIND == 3
        if (vK > 1.5) { // a second colour with a sharp border: panels, stripes, socks
          float w = max(fwidth(vU.x), 1e-4), k = smoothstep(-w, w, vU.x); vec3 two = pow(vec3(mod(floor(vK / 65536.), 256.), mod(floor(vK / 256.), 256.), mod(vK, 256.)) / 255., vec3(2.2));
          if (vK > 16777215.) { k = smoothstep(-.012, .012, vU.x); c = mix(c, two, k * .82); gloss = k; } // lips: a softer border, no ink
          else { c = mix(c, two, k); id = fract(id + step(.5, k) * .31); gloss = 0.; } }
      #endif
      float nl = dot(n, uSun), soft = KIND == 0 ? .035 : KIND == 4 ? .05 : .03;
      float on = smoothstep(-soft, soft, nl - .04) * smoothstep(.35, .65, open_(n, uSun));
      vec3 shade = uShade;
      #if KIND == 1
        vec2 p = vU; float r = length(p); vec3 white = vec3(.86, .85, .83);
        float iris = smoothstep(.535, .515, r); vec3 i = mix(c * 1.5 + .03, c * .45, smoothstep(-.35, .45, p.y)); i = mix(i, c * .16, smoothstep(.41, .5, r)); i *= .82 + .3 * n3(vec3(normalize(p + 1e-4) * 9., 2.));
        i = mix(i, vec3(.012), smoothstep(.225, .2, r)); c = mix(white, i, iris);
        c *= mix(1., .5, smoothstep(.06, .34, p.y)); c = mix(c, vec3(1.), max(smoothstep(.105, .085, length(p - vec2(-.17, .17))), .5 * smoothstep(.06, .04, length(p - vec2(.2, -.2))))); on = mix(on, 1., .55);
      #endif
      #if KIND == 0
        shade = uShade * mix(vec3(1.), vec3(1.12, .92, .9), .8);
        c *= .97 + .06 * n3(vP * 60.);
        float band = smoothstep(.0, .5, on) * smoothstep(1., .5, on); // blood shows where light turns to shade
      #endif
      #if KIND == 3
        c *= .93 + .1 * n3(vP * vec3(26., 9., 26.)) + .05 * n3(vP * 240.);
      #endif
      #if KIND == 4
        float s = vU.x, along = vU.y;
        c *= .9 + .2 * n3(vec3(s * 5., along * 1.2, 3.));
      #endif
      vec3 o = c * mix(shade, uLit, on);
      #if KIND == 0
        o += c * vec3(.28, .03, .0) * band;
        o += gloss * on * .05 * smoothstep(.75, .95, dot(n, normalize(uSun + eye)));
      #endif
      #if KIND == 4
        float line = smoothstep(.055, .02, abs(fract(s * 3. + .15 * sin(along * 5. + s * 9.)) - .5)) * smoothstep(.0, .25, along) * smoothstep(1., .7, along) * step(.45, n3(vec3(floor(s * 3.) * 7., along * 1.7, 1.)));
        vec3 half_ = normalize(uSun + eye); float shine = smoothstep(.86, .9, dot(n, half_) + .05 * sin(s * 40.)) * on; o += (c * 1.5 + .035) * shine * .55; o = mix(o, o * 1.9 + .02, line * .55);
      #endif
      if (KIND == 2) o = c * mix(.7, 1., on);
      col = vec4(o, 1.); info = vec4(normalize(vR) * .5 + .5, id);
    }`,
  });
}

// ---- shadow, drawing, ink and paper
export class Easel {
  constructor(renderer, { shadow = 4096 } = {}) {
    this.r = renderer;
    this.sun = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 12);
    this.map = new THREE.WebGLRenderTarget(shadow, shadow, {
      depthTexture: new THREE.DepthTexture(shadow, shadow, THREE.FloatType),
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
    });
    LIGHT.uMap.value = this.map.depthTexture;
    LIGHT.uTexel.value = 1 / shadow;
    this.dark = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false });
    this.pic = new THREE.WebGLRenderTarget(4, 4, {
      count: 2,
      type: THREE.HalfFloatType,
      depthTexture: new THREE.DepthTexture(4, 4, THREE.FloatType),
    });
    this.u = {
      uPic: { value: this.pic.textures[0] }, uInfo: { value: this.pic.textures[1] }, uDepth: { value: this.pic.depthTexture }, uPx: { value: new THREE.Vector2() }, uNear: { value: 0.1 }, uFar: { value: 10 },
      uLine: { value: 1 }, uTop: { value: new THREE.Color(0x8fa9ad) }, uLow: { value: new THREE.Color(0x33464f) }, uAccent: { value: new THREE.Color(0xc65a3a) }, uSeed: { value: 0 }, uRim: LIGHT.uRim, uGlow: { value: new THREE.Vector3(0.8, 0.45, 0.0045) }, uSee: { value: new THREE.Vector2() }, uInv: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uFloor: { value: 0 }, uMap: LIGHT.uMap, uAt: LIGHT.uAt,
    }; // prettier-ignore
    this.end = new THREE.Scene();
    this.eye = new THREE.Camera();
    const q = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        depthTest: false,
        uniforms: this.u,
        vertexShader: 'varying vec2 uv_; void main() { uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }',
        fragmentShader: PAPER,
      }),
    );
    q.frustumCulled = false;
    this.end.add(q);
  }
  size(w, h) {
    this.pic.setSize(w, h);
    this.u.uPx.value.set(1 / w, 1 / h);
  }
  draw(scene, camera, centre, radius, to = null) {
    const { r, sun } = this;
    Object.assign(sun, { left: -radius, right: radius, top: radius, bottom: -radius });
    sun.position.copy(centre).addScaledVector(LIGHT.uSun.value, this.away ?? 5);
    sun.lookAt(centre);
    sun.updateProjectionMatrix();
    sun.updateMatrixWorld();
    LIGHT.uAt.value.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse);
    const bg = scene.background;
    scene.background = null;
    const bent = [];
    scene.traverse(m => m.userData.dark && bent.push(m));
    if (bent.length) for (const m of bent) [m.material, m.userData.lit] = [m.userData.dark, m.material];
    else scene.overrideMaterial = this.dark;
    r.setRenderTarget(this.map);
    r.clear();
    r.render(scene, sun);
    scene.overrideMaterial = null;
    for (const m of bent) m.material = m.userData.lit;
    r.setRenderTarget(this.pic);
    r.setClearColor(0, 0);
    r.clear();
    r.render(scene, camera);
    this.u.uNear.value = camera.near;
    this.u.uFar.value = camera.far;
    const f = 0.5 / Math.tan((camera.fov * Math.PI) / 360);
    this.u.uSee.value.set(f / camera.aspect, f);
    this.u.uInv.value.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
    this.u.uCam.value.setFromMatrixPosition(camera.matrixWorld);
    r.setRenderTarget(to);
    r.render(this.end, this.eye);
    scene.background = bg;
  }
}
const PAPER = `varying vec2 uv_; uniform sampler2D uPic, uInfo, uDepth; uniform vec2 uPx; uniform float uNear, uFar, uLine, uSeed; uniform vec3 uTop, uLow, uAccent, uRim, uGlow; uniform vec2 uSee; uniform mat4 uInv, uAt; uniform vec3 uCam; uniform float uFloor; uniform sampler2D uMap;
${NOISE}
float z(vec2 p) { float d = texture2D(uDepth, p).r * 2. - 1.; return 2. * uNear * uFar / (uFar + uNear - d * (uFar - uNear)); }
void main() {
  vec2 p = uv_, d = uPx * uLine; vec4 c = texture2D(uPic, p), i = texture2D(uInfo, p); float here = z(p), ink = 0.;
  // a line where the depth breaks, where one thing meets another, and in deep folds
  float br = 0., idd = 0., nn = 0.; vec3 n0 = i.xyz * 2. - 1.;
  for (int k = 0; k < 4; k++) { vec2 o = (k == 0 ? vec2(1, 0) : k == 1 ? vec2(0, 1) : k == 2 ? vec2(.7, .7) : vec2(.7, -.7)) * d; float a = z(p + o), b = z(p - o); vec4 ia = texture2D(uInfo, p + o), ib = texture2D(uInfo, p - o);
    br = max(br, (a + b - 2. * here) / here); idd = max(idd, max(abs(ia.a - ib.a) > .0005 ? 1. : 0., 0.)); nn = max(nn, 1. - dot(normalize(ia.xyz * 2. - 1. + 1e-4), normalize(ib.xyz * 2. - 1. + 1e-4))); }
  float body = step(.001, c.a), any = 0.; for (int k = 0; k < 4; k++) { vec2 o = (k == 0 ? vec2(1, 0) : k == 1 ? vec2(-1, 0) : k == 2 ? vec2(0, 1) : vec2(0, -1)) * d; any = max(any, texture2D(uPic, p + o).a); }
  // (things drawn without a facing, like the birdie, get no ink on them)
  ink = step(.02, dot(i.xyz, i.xyz)) * max(smoothstep(.004, .012, br), max(idd * .85, smoothstep(.3, .7, nn) * .8)) * body;
  // paper: a sky with broad brush marks
  vec2 q = p * vec2(1. , 1.) ; float w = n3(vec3(q.x * 3., q.y * 9., uSeed)) * .6 + n3(vec3(q.x * 9., q.y * 34., uSeed + 4.)) * .4;
  vec3 bg = mix(uLow, uTop, smoothstep(.0, 1., p.y + (w - .5) * .35)); bg = mix(bg, uAccent, smoothstep(.56, .74, n3(vec3(q.x * 2.2 + 3., q.y * 3.2, uSeed + 9.)) * .75 + w * .25) * .28);
  if (uFloor > 0.) { // the floor they stand on, with their shadows and one line of the court
    vec4 f = uInv * vec4(p * 2. - 1., 1., 1.); vec3 ray = normalize(f.xyz / f.w - uCam);
    float t = -uCam.y / ray.y; vec3 g = uCam + ray * t; float far = smoothstep(16., 5., t);
    if (ray.y < 0. && t > 0.) {
      bg = mix(bg, mix(uLow, uTop, .35 + w * .3) * vec3(1.02, 1., .96), far * .85 * uFloor);
      float ln = smoothstep(.024, .018, abs(g.z + .85)); bg = mix(bg, vec3(.8, .75, .64), ln * .75 * far);
      vec4 q4 = uAt * vec4(g + vec3(0., .004, 0.), 1.); vec3 s = q4.xyz * .5 + .5; float sh = 0.;
      if (all(greaterThan(s.xy, vec2(.002))) && all(lessThan(s.xy, vec2(.998)))) for (int k = 0; k < 16; k++) { float a = float(k) * 2.4, r = sqrt(float(k) + .5) * .00055; sh += step(texture2D(uMap, s.xy + vec2(cos(a), sin(a)) * r).r, s.z - .001); }
      bg *= mix(vec3(1.), vec3(.42, .42, .52), sh / 16. * far); }
  }
  float gap = max(any - body, 0.);
  // light from behind: a band of even width along the edges that face it
  float glow = 0.; for (int k = 1; k <= 5; k++) { vec2 o = normalize(uGlow.xy) * uGlow.z * float(k) * .2 * uSee / here; glow += (texture2D(uPic, p + o).a < .5 || z(p + o) - here > .09) ? .2 : 0.; }
  c.rgb += (c.rgb * 1.5 + .05) * uRim * smoothstep(.1, .5, glow) * body * .8;
  vec3 o = mix(bg, c.rgb, body); vec3 lineC = o * vec3(.2, .13, .13); o = mix(o, lineC, ink); if (gap > .5) o = mix(o, bg * vec3(.22, .2, .24), .85);
  o = o / (1. + max(o - .85, 0.) * .5); o = pow(clamp(o, 0., 1.), vec3(1. / 2.2));
  float l = dot(o, vec3(.3, .59, .11)); o = mix(vec3(l), o, .93); vec2 v = p - .5; o *= 1. - dot(v, v) * .32; o += (h3(vec3(gl_FragCoord.xy, 1.)) - .5) * .012;
  gl_FragColor = vec4(o, 1.); }`;
