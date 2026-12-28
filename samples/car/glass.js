// Rain on glass, and the last pass that makes a film of it: glow, soft edges, colour and grain.
import * as THREE from 'three';

const HASH = `
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec4 h4(vec2 p) { return vec4(h1(p), h1(p + 17.3), h1(p + 41.7), h1(p + 73.1)); }`;

// The wipers: both lie towards the passenger and swing up together. Angles, seconds for a swing there and back, seconds from one swing to the next.
export const WIPE = { low: 3.02, high: 1.2, swing: 1.25, every: 2.9, long: 0.6, at: [0.5, -0.12] };
export const wiperAt = t => {
  const s = Math.min(1, (t % WIPE.every) / WIPE.swing);
  return WIPE.low + (WIPE.high - WIPE.low) * (0.5 - 0.5 * Math.cos(s * Math.PI * 2));
};
export const PANE = { uScene: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 } };
export function pane({ wipe = false, fog = 0.4, half = [1, 1] } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { ...PANE, uFog: { value: fog }, uHalf: { value: new THREE.Vector2(...half) } },
    vertexShader:
      'varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `
varying vec2 p; uniform sampler2D uScene; uniform vec2 uRes, uHalf; uniform float uTime, uFog;
${HASH}
const float T = ${WIPE.every.toFixed(3)}, S = ${WIPE.swing.toFixed(3)};
// seconds since a wiper went over this point
float since(vec2 c) {
  vec2 d = p - c; float r = length(d), a = atan(d.y, d.x), k = (a - ${WIPE.low.toFixed(3)}) / (${(WIPE.high - WIPE.low).toFixed(3)});
  if (r < .07 || r > ${WIPE.long.toFixed(3)} || k < 0. || k > 1.) return 99.;
  float up = S / 6.28318 * acos(1. - 2. * k), down = S - up, t = mod(uTime, T);
  return t > down ? t - down : t > up ? t - up : t + T - down;
}
// one size of standing drops: xy how the surface leans, z how much of a drop there is
vec3 beads(float size, float age, float seed) {
  vec2 q = p / size, id = floor(q); vec4 r = h4(id + seed);
  float life = 5. + r.w * 9., turn = floor(uTime / life + r.x * 7.); r = h4(id + seed + turn * 3.7);
  vec2 d = fract(q) - .5 - (r.xy - .5) * .5; float rad = .1 + .27 * r.z * r.z; d /= rad * vec2(1., 1.12 + r.x * .2);
  float here = step(.35, r.w) * smoothstep(0., .25, age - r.y * ${(WIPE.every * 1.15).toFixed(2)}) * smoothstep(0., .04, fract(uTime / life + r.x * 7.));
  return vec3(d, smoothstep(1., .82, length(d)) * here);
}
// drops that run down, and the track they leave
vec3 run(float wide, float age, float seed) {
  float col = floor(p.x / wide); vec4 r = h4(vec2(col, seed)); float v = .05 + .1 * r.x, tall = .3 + .3 * r.y,
    y = p.y + uTime * v + sin(uTime * (1. + r.z) + r.w * 6.) * .02 + r.z, x = (fract(p.x / wide) - .5) * wide - (r.w - .5) * wide * .5 - sin(p.y * 38. + r.x * 9.) * .0022,
    f = fract(y / tall) * tall; vec2 d = vec2(x, f - .02) / vec2(.0062, .0088); float k = smoothstep(1., .8, length(d));
  float bead = smoothstep(.0022, .0014, abs(x)) * step(.03, f) * step(.45, h1(vec2(floor(p.y * 190.), col))) * smoothstep(tall, .03, f);
  return (k > bead ? vec3(d, k) : vec3(x / .0022, 0., bead * .8)) * vec3(1., 1., smoothstep(.0, .5, age - .2));
}
void main() {
  float age = 99.;
  ${wipe ? `age = min(${WIPE.at.map(x => `since(vec2(${x.toFixed(3)}, -uHalf.y - .02))`).join(', ')});` : ''}
  vec3 a = beads(.026, age, 3.), b = beads(.0125, age, 9.), c = run(.05, age, 5.), d = run(.083, age, 21.), n = a;
  if (b.z > n.z) n = b; if (c.z > n.z) n = c; if (d.z > n.z) n = d;
  vec2 uv = gl_FragCoord.xy / uRes, e = abs(p) / uHalf;
  float mist = uFog * smoothstep(.45, 1.05, max(e.x, e.y)) * smoothstep(0., 2., age) ;
  vec3 soft = textureLod(uScene, uv, 4.).rgb * .85 + vec3(.012, .016, .03), through = textureLod(uScene, clamp(uv - n.xy * vec2(.05, .09), .002, .998), 1.).rgb;
  float rim = dot(n.xy, n.xy); through = through * (1.25 - rim * .75) + soft * .3 + vec3(.5, .6, .8) * smoothstep(.35, .0, length(n.xy - vec2(-.35, .45))) * .16;
  gl_FragColor = vec4(mix(soft, through, n.z), max(n.z, mist));
}`,
  });
}

// Everything between the drawing and the screen.
export class Film {
  constructor(renderer) {
    this.renderer = renderer;
    const rt = samples =>
      new THREE.WebGLRenderTarget(4, 4, {
        type: THREE.HalfFloatType,
        generateMipmaps: true,
        minFilter: THREE.LinearMipmapLinearFilter,
        samples,
      });
    this.a = rt(0);
    this.b = rt(4);
    PANE.uScene.value = this.a.texture;
    this.u = {
      uPic: { value: this.b.texture },
      uTime: PANE.uTime,
      uBlack: { value: 1 },
      uFocus: { value: new THREE.Vector3(0.5, 0.5, 0.6) },
      uAspect: { value: 1 },
    };
    this.quad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        depthTest: false,
        uniforms: this.u,
        vertexShader: 'varying vec2 uv_; void main() { uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }',
        fragmentShader: `
varying vec2 uv_; uniform sampler2D uPic; uniform float uTime, uBlack, uAspect; uniform vec3 uFocus;
${HASH}
vec3 around(vec2 uv, float lod, float r) { vec3 s = vec3(0.); for (int i = 0; i < 8; i++) { float a = float(i) * .7854 + .3; s += textureLod(uPic, uv + vec2(cos(a) / uAspect, sin(a)) * r, lod).rgb; } return s / 8.; }
void main() {
  vec2 uv = uv_, d = (uv - uFocus.xy) * vec2(uAspect, 1.); float out_ = smoothstep(uFocus.z, uFocus.z * 2.1, length(d));
  vec3 c = textureLod(uPic, uv, 0.).rgb;
  if (out_ > .01) c = mix(c, around(uv, 1.6, .007 * out_), min(1., out_ * 1.6));
  vec3 g = vec3(0.); // what is bright runs over its edges
  for (int i = 3; i < 7; i++) { float l = float(i); vec3 s = around(uv, l, exp2(l) * .8 / float(textureSize(uPic, 0).y)); g += s * s / (s + .45) * (.2 + .05 * l); }
  c += g * .55;
  c *= 1.12; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); // film
  c = pow(clamp(c, 0., 1.), vec3(1. / 2.2));
  float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.1) + mix(vec3(-.006, .002, .022), vec3(.018, .004, -.018), smoothstep(.1, .7, l));
  vec2 v = uv - .5; c *= 1. - dot(v, v) * .85;
  c += (h1(gl_FragCoord.xy + fract(uTime) * 311.) - .5) * .035;
  gl_FragColor = vec4(c * (1. - uBlack), 1.);
}`,
      }),
    );
    this.quad.frustumCulled = false;
    this.end = new THREE.Scene();
    this.end.add(this.quad);
    this.eye = new THREE.Camera();
  }
  resize(w, h) {
    this.b.setSize(w, h);
    this.a.setSize(w >> 1, h >> 1);
    PANE.uRes.value.set(w, h);
    this.u.uAspect.value = w / h;
  }
  // panes: the glass, left out of the first drawing because it looks through it
  draw(scene, camera, panes) {
    const r = this.renderer;
    panes.visible = false;
    r.setRenderTarget(this.a);
    r.render(scene, camera);
    panes.visible = true;
    r.setRenderTarget(this.b);
    r.render(scene, camera);
    r.setRenderTarget(null);
    r.render(this.end, this.eye);
  }
}
