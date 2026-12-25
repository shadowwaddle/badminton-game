// Turns the scene into the final picture: mirror image for the floor, then the scene in full brightness range, a glow round real light sources,
// film-like tone mapping, and a sharpen so every pixel of the artwork stays crisp. Steps down by itself on a device that cannot keep up.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { FX } from './surface.js';

export const MIRRORED = 1; // layer of the things the floor reflects
const vert = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const pass = (uniforms, fragmentShader, toneMapped = false) =>
  new FullScreenQuad(
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: vert,
      fragmentShader: `varying vec2 vUv;\n${fragmentShader}`,
      depthTest: false,
      depthWrite: false,
      toneMapped,
    }),
  );
export class Picture {
  constructor(renderer, scene) {
    this.r = renderer;
    this.scene = scene;
    const store = this.storage(renderer),
      rt = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { ...store, depthBuffer: false, ...o });
    // The mirror keeps smaller copies of itself: those give rough floors a smooth blur.
    this.main = rt({ depthBuffer: true, samples: 4 });
    this.mirror = rt({ depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.near = [rt(), rt()];
    this.far = [rt(), rt()];
    FX.mirror.value = this.mirror.texture;
    this.eye = new THREE.PerspectiveCamera();
    this.eye.layers.set(MIRRORED);
    this.level = 3;
    this.every = 1; // draw the mirror every so many frames. In between, the last one is laid on the floor from where it was seen
    this.count = 0;
    this.size = new THREE.Vector2();
    this.bright = pass(
      { t: { value: null }, d: { value: new THREE.Vector2() } },
      'uniform sampler2D t; uniform vec2 d; void main() { vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec3 s = min(texture2D(t, vUv + d * vec2(i < 2 ? -1. : 1., i == 0 || i == 2 ? -1. : 1.)).rgb, vec3(12.)); float l = max(s.r, max(s.g, s.b)); c += s * smoothstep(1.15, 2.4, l); } gl_FragColor = vec4(c * .25, 1.); }',
    );
    this.blur = pass(
      { t: { value: null }, d: { value: new THREE.Vector2() } },
      'uniform sampler2D t; uniform vec2 d; void main() { vec3 c = texture2D(t, vUv).rgb * .227; c += (texture2D(t, vUv + d * 1.385).rgb + texture2D(t, vUv - d * 1.385).rgb) * .316; c += (texture2D(t, vUv + d * 3.231).rgb + texture2D(t, vUv - d * 3.231).rgb) * .0703; gl_FragColor = vec4(c, 1.); }',
    );
    this.blend = pass(
      { a: { value: this.near[0].texture }, b: { value: this.far[0].texture } },
      'uniform sampler2D a, b; void main() { gl_FragColor = vec4(texture2D(a, vUv).rgb * .2 + texture2D(b, vUv).rgb * .16, 1.); }',
    );
    this.finish = pass(
      { t: { value: null }, a: { value: this.near[1].texture }, d: { value: new THREE.Vector2() }, glow: { value: 1 } },
      `uniform sampler2D t, a; uniform vec2 d; uniform float glow;
      void main() { vec3 c = texture2D(t, vUv).rgb, n = texture2D(t, vUv + vec2(0., d.y)).rgb, s = texture2D(t, vUv - vec2(0., d.y)).rgb, e = texture2D(t, vUv + vec2(d.x, 0.)).rgb, w = texture2D(t, vUv - vec2(d.x, 0.)).rgb;
        vec3 lo = min(c, min(min(n, s), min(e, w))), hi = max(c, max(max(n, s), max(e, w))); c = clamp(c + (c - (n + s + e + w) * .25) * .55, lo * .9, hi * 1.08);
        if (glow > .5) c += texture2D(a, vUv).rgb;
        float l = dot(c, vec3(.2126, .7152, .0722)); c = max(mix(vec3(l), c, 1.1), 0.); c *= mix(.9, 1.06, smoothstep(.02, .5, l)); // a little deeper in the shadows, so nothing looks milky
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
      true,
    );
  }
  // Bright-light storage in half the memory where the device can draw to it, which is quicker; otherwise the next best.
  storage(r) {
    const packed = { type: THREE.UnsignedInt101111Type, format: THREE.RGBFormat },
      half = { type: THREE.HalfFloatType };
    const works = o => {
      const t = new THREE.WebGLRenderTarget(4, 4, { ...o, samples: 4 }),
        gl = r.getContext();
      r.setRenderTarget(t);
      const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      r.setRenderTarget(null);
      t.dispose();
      return ok;
    };
    if (r.extensions.has('EXT_color_buffer_float') && works(packed)) return packed;
    return (r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float')) &&
      works(half)
      ? half
      : { type: THREE.UnsignedByteType };
  }
  resize() {
    const { x, y } = this.r.getDrawingBufferSize(this.size),
      set = (t, k) => t.setSize(Math.max(2, (x / k) | 0), Math.max(2, (y / k) | 0));
    set(this.main, 1);
    set(this.mirror, 2);
    this.near.forEach(t => set(t, 4));
    this.far.forEach(t => set(t, 14));
  }
  run(quad, to, set) {
    const u = quad.material.uniforms;
    for (const k in set)
      if (u[k].value?.isVector2) u[k].value.copy(set[k]);
      else u[k].value = set[k];
    this.r.setRenderTarget(to);
    quad.render(this.r);
  }
  render(camera) {
    const { r, scene } = this,
      mirror = this.level >= 3,
      fresh = mirror && this.count++ % this.every === 0;
    FX.mirrorOn.value = 0;
    camera.updateMatrixWorld();
    r.shadowMap.autoUpdate = true;
    if (fresh) {
      // look at the hall from the same distance below the floor
      const e = this.eye,
        at = camera.getWorldDirection(new THREE.Vector3()).add(camera.position),
        up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
      e.position.copy(camera.position);
      e.position.y *= -1;
      at.y *= -1;
      up.y *= -1;
      e.up.copy(up);
      e.lookAt(at);
      e.projectionMatrix.copy(camera.projectionMatrix);
      e.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
      e.updateMatrixWorld();
      FX.mirrorAt.value
        .set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
        .multiply(e.projectionMatrix)
        .multiply(e.matrixWorldInverse);
      r.setRenderTarget(this.mirror);
      r.render(scene, e);
      r.shadowMap.autoUpdate = false;
    }
    FX.mirrorOn.value = mirror ? 1 : 0;
    r.setRenderTarget(this.main);
    r.render(scene, camera);
    this.stats = { ...r.info.render };
    const { x, y } = this.size,
      glow = this.level >= 2,
      D = (a, b) => new THREE.Vector2(a, b);
    if (glow) {
      const [n0, n1] = this.near,
        [f0, f1] = this.far;
      this.run(this.bright, n0, { t: this.main.texture, d: D(1 / x, 1 / y) });
      this.run(this.blur, n1, { t: n0.texture, d: D(1 / n0.width, 0) });
      this.run(this.blur, n0, { t: n1.texture, d: D(0, 1 / n0.height) });
      this.run(this.blur, f1, { t: n0.texture, d: D(1 / f0.width, 0) });
      this.run(this.blur, f0, { t: f1.texture, d: D(0, 1 / f0.height) });
      this.run(this.blend, n1, {});
    }
    this.run(this.finish, null, { t: this.main.texture, d: D(1 / x, 1 / y), glow: glow ? 1 : 0 });
  }
}
