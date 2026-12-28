// One brushstroke behind the birdie: thin for a gentle shot, broad and coral for a smash. It dries from the tail and is gone.
// It follows from the time in the rally alone, so it can be stopped, replayed or shown at any moment.
import * as THREE from 'three';

const N = 64;
export class Stroke {
  constructor(U) {
    const g = (this.geo = new THREE.BufferGeometry()),
      idx = [];
    this.data = { position: new Float32Array(N * 6), uv: new Float32Array(N * 4), age: new Float32Array(N * 2) };
    for (const [k, n] of [
      ['position', 3],
      ['uv', 2],
      ['age', 1],
    ])
      g.setAttribute(k, new THREE.BufferAttribute(this.data[k], n).setUsage(THREE.DynamicDrawUsage));
    for (let i = 1; i < N; i++) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2);
    g.setIndex(idx);
    this.hot = { value: 0 };
    this.mesh = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: { uLine: U.uLine, uCoral: U.uCoral, uHot: this.hot },
        vertexShader:
          'in float age; out vec2 vU; out float vA; void main() { vU = uv; vA = age; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
        fragmentShader: `precision highp float; in vec2 vU; in float vA; layout(location = 0) out vec4 col; layout(location = 1) out vec4 info; uniform vec3 uLine, uCoral; uniform float uHot;
        float h2(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + 1.), f.x), f.y); }
        void main() { // the hairs of the brush run along the stroke
          float hair = n2(vec2(vU.y * 7. + 3., vU.x * .5)) * .55 + n2(vec2(vU.y * 19., vU.x * 1.1 + 5.)) * .45, dry = mix(-.1, 1.05, vA);
          float a = smoothstep(1., .82, abs(vU.y) + (hair - .5) * .45) * smoothstep(dry - .12, dry + .1, hair) * (1. - vA * vA) * mix(.55, .92, uHot);
          if (a < .004) discard; col = vec4(mix(uLine, mix(uCoral * 1.25, uLine, smoothstep(.62, .8, hair)), uHot), a); info = vec4(0.); }`,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(1);
    this.mesh.renderOrder = 7;
  }
  update(rally, t, camera) {
    let last = null;
    for (const h of rally.hits) if (h.t <= t) last = h;
    const hot = last?.does === 'smash' ? 1 : 0,
      life = hot ? 0.5 : 0.3;
    this.mesh.visible = !!last && t < rally.end + life;
    if (!this.mesh.visible) return;
    this.hot.value = hot;
    const { position, uv, age } = this.data,
      from = Math.max(last.t, t - life),
      to = Math.min(t, rally.end),
      a = new THREE.Vector3(),
      b = new THREE.Vector3(),
      side = new THREE.Vector3();
    let run = 0;
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1),
        at = from + (to - from) * u,
        p = rally.birdie(at);
      b.set(p.x, p.y, p.z);
      if (i) run += b.distanceTo(a);
      side.set(p.vx, p.vy, p.vz).cross(a.copy(b).sub(camera.position)).normalize();
      const wide = (hot ? 0.085 : 0.026) * Math.min(1, (1 - u) * 4 + 0.2) * Math.min(1, u * 5 + 0.08);
      for (const s of [0, 1]) {
        const k = i * 2 + s,
          w = s ? wide : -wide;
        position.set([b.x + side.x * w, b.y + side.y * w, b.z + side.z * w], k * 3);
        uv.set([run, s * 2 - 1], k * 2);
        age[k] = Math.min(1, (t - at) / life);
      }
      a.copy(b);
    }
    for (const k of ['position', 'uv', 'age']) this.geo.attributes[k].needsUpdate = true;
  }
}
