// Draws the scene: first the floor's mirror image, if the floor has one, small and with a soft copy of it, then the scene itself straight onto the screen.
// There are no passes over the whole screen: tone and ink are worked out where things are drawn, which keeps phones and tablets quick and cool.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { FX, HALL, FLOORS } from './surface.js';

export const MIRRORED = 1; // layer of the things the floor reflects
const v = new THREE.Vector3();
export class Picture {
  constructor(renderer, scene) {
    this.r = renderer;
    this.scene = scene;
    this.store = this.storage(renderer);
    this.eye = new THREE.PerspectiveCamera();
    this.eye.layers.set(MIRRORED);
    this.floor = 'matt';
    this.room = null; // corners of the floor, to know how much of the picture it can fill
    this.count = 0;
    this.ink = 1.15; // half the width of a line on a picture 820 high
    this.size = new THREE.Vector2();
    this.stats = {};
    this.blur = new FullScreenQuad(
      new THREE.ShaderMaterial({
        uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } },
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
        // `at` leaves out the odd broken pixel at the edge of a shape: smeared out, it would be a patch of dots on the floor
        fragmentShader:
          'varying vec2 vUv; uniform sampler2D t; uniform vec2 d; vec3 at(vec2 p) { vec3 c = texture2D(t, p).rgb; return c.r < 30. && c.g < 30. && c.b < 30. ? c : vec3(0.); } void main() { vec3 c = at(vUv) * .227; c += (at(vUv + d * 1.385) + at(vUv - d * 1.385)) * .316; c += (at(vUv + d * 3.231) + at(vUv - d * 3.231)) * .0703; gl_FragColor = vec4(min(c, vec3(4.)), 1.); }',
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    // The same picture out of focus, back on the screen: a little darker towards the edges, and with no hard line left in it.
    this.print = new FullScreenQuad(
      new THREE.ShaderMaterial({
        uniforms: { t: { value: null }, dim: { value: 1 } },
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
        fragmentShader: `varying vec2 vUv; uniform sampler2D t; uniform float dim; void main() { vec2 p = vUv * 2. - 1.; vec3 c = texture2D(t, vUv).rgb * dim * (1. - .42 * smoothstep(.35, 1.5, length(p * vec2(1., .8))));
          gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .006, 1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
        depthTest: false,
        depthWrite: false,
      }),
    );
    this.near = null; // for a film scene: { has: which children of the scene are sharp, soft: how far out of focus the others are, 0 to 1, dim }
    this.surface('satin');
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
  // Which of the four floors. What the others need is given back.
  surface(floor) {
    if (floor === this.floor && (this.mirror || floor === 'matt')) return;
    this.floor = floor;
    for (const t of [this.mirror, ...(this.soft ?? [])]) (t?.depthTexture?.dispose(), t?.dispose());
    this.mirror = this.soft = null;
    if (floor === 'matt') return;
    const rt = o => new THREE.WebGLRenderTarget(4, 4, { ...this.store, depthBuffer: false, ...o });
    this.mirror = rt({
      depthBuffer: true,
      samples: floor === 'mirror' ? 4 : 0,
      ...(floor === 'glossy' && { depthTexture: new THREE.DepthTexture(4, 4) }),
    });
    this.soft = [rt(), rt()];
    HALL.uMirror.value = this.mirror.texture;
    HALL.uSoft.value = this.soft[0].texture;
    HALL.uDepth.value = this.mirror.depthTexture;
    this.count = 0;
    this.resize();
  }
  resize() {
    const { x, y } = this.r.getDrawingBufferSize(this.size),
      set = (t, k) => t.setSize(Math.max(2, Math.round(x * k)), Math.max(2, Math.round(y * k)));
    if (!this.mirror) return;
    const k = Math.min(FLOORS[this.floor].size, 1100 / y);
    set(this.mirror, k);
    this.soft.forEach(t => t.setSize(Math.round((x / y) * 150), 150)); // the same softness on every screen
    this.count = 0;
  }
  pen(high, camera) {
    HALL.uInk.value = Math.max(0.55, (this.ink * high) / 820);
    HALL.uTall.value.x = (2 * Math.tan((camera.fov * Math.PI) / 360)) / high;
  }
  // The highest the floor reaches in the picture, from 0 to 1.
  horizon(camera) {
    let top = 0;
    for (const x of [-1, 1])
      for (const z of [-1, 1]) {
        v.set(x * (this.room?.x ?? 18), 0, z < 0 ? (this.room?.back ?? -20) : (this.room?.front ?? 20));
        v.applyMatrix4(camera.matrixWorldInverse);
        if (v.z > -0.1) {
          // behind the camera: only the far edge counts, unless the camera is tilted sideways
          continue;
        }
        v.applyMatrix4(camera.projectionMatrix);
        top = Math.max(top, v.y * 0.5 + 0.5);
      }
    return top <= 0 ? 1 : Math.min(1, top + 0.02);
  }
  reflect(camera) {
    // look at the hall from the same distance below the floor
    const { r, scene, eye: e, mirror } = this,
      at = camera.getWorldDirection(new THREE.Vector3()).add(camera.position),
      up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    e.position.copy(camera.position);
    e.position.y *= -1;
    at.y *= -1;
    up.y *= -1;
    e.up.copy(up);
    e.lookAt(at);
    e.fov = camera.fov;
    e.projectionMatrix.copy(camera.projectionMatrix);
    e.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    e.updateMatrixWorld();
    HALL.uAt.value
      .set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
      .multiply(e.projectionMatrix)
      .multiply(e.matrixWorldInverse);
    HALL.uBack.value.multiplyMatrices(e.matrixWorld, e.projectionMatrixInverse);
    this.pen(mirror.height, camera);
    mirror.scissorTest = true;
    mirror.scissor.set(0, 0, mirror.width, Math.ceil(mirror.height * this.horizon(camera)));
    r.setRenderTarget(mirror);
    r.render(scene, e);
    this.stats.mirror = r.info.render.calls;
    const q = this.blur.material.uniforms,
      [a, b] = this.soft;
    for (const [from, to, x, y] of [
      [mirror, b, 1.4 / a.width, 0],
      [b, a, 0, 1.4 / a.height],
      ...(this.floor === 'satin'
        ? [
            [a, b, 2.2 / a.width, 0],
            [b, a, 0, 2.2 / a.height],
          ]
        : []),
    ]) {
      q.t.value = from.texture;
      q.d.value.set(x, y);
      r.setRenderTarget(to);
      this.blur.render(r);
    }
  }
  // The very first picture, behind the loading screen, has every effect in it. So its paint is ready, and the first smash of a match does not stutter.
  warm(camera) {
    this.warmed = true;
    const was = this.scene.children.filter(o => o.isMesh).map(o => [o, o.visible, o.count]);
    for (const [o, , n] of was) ((o.visible = true), o.isInstancedMesh && (o.count = Math.max(1, n)));
    this.r.render(this.scene, camera);
    for (const [o, seen, n] of was) ((o.visible = seen), o.isInstancedMesh && (o.count = n));
  }
  // Like a long lens: the hall is drawn small and soft, and the people sharp in front of it. That is less work than drawing it all sharp.
  lens(camera) {
    const { r, scene, near, size } = this,
      high = Math.min(size.y, Math.round(620 - 240 * near.soft)),
      wide = Math.round((high * size.x) / size.y);
    this.far ??= [true, false].map(
      depthBuffer => new THREE.WebGLRenderTarget(4, 4, { ...this.store, depthBuffer, samples: 0 }),
    );
    if (this.far[0].height !== high || this.far[0].width !== wide) this.far.forEach(t => t.setSize(wide, high));
    const all = scene.children.filter(o => o.visible && !o.isLight),
      show = front => all.forEach(o => (o.visible = near.has(o) === front)),
      q = this.blur.material.uniforms,
      [a, b] = this.far;
    // the people are not in this one, but their shadows are, from the picture before
    r.shadowMap.autoUpdate = false;
    show(false);
    this.pen(high, camera);
    r.setRenderTarget(a);
    r.render(scene, camera);
    for (const k of [1, 2.1, 3.4]) {
      const s = 0.35 + 1.05 * near.soft;
      for (const [from, to, x, y] of [
        [a, b, (k * s) / wide, 0],
        [b, a, 0, (k * s) / high],
      ]) {
        q.t.value = from.texture;
        q.d.value.set(x, y);
        r.setRenderTarget(to);
        this.blur.render(r);
      }
    }
    r.setRenderTarget(null);
    this.print.material.uniforms.t.value = a.texture;
    this.print.material.uniforms.dim.value = near.dim ?? 1;
    this.print.render(r);
    const { background } = scene;
    show(true);
    scene.background = null;
    r.autoClear = false;
    r.clearDepth();
    r.shadowMap.autoUpdate = true;
    this.pen(size.y || 820, camera);
    r.render(scene, camera);
    r.autoClear = true;
    scene.background = background;
    all.forEach(o => (o.visible = true));
  }
  render(camera) {
    if (!this.warmed) this.warm(camera);
    const { r, scene } = this;
    camera.updateMatrixWorld();
    if (FX.from) FX.key.value.copy(FX.from).transformDirection(camera.matrixWorldInverse);
    r.shadowMap.autoUpdate = true;
    if (this.mirror && this.count++ % FLOORS[this.floor].every === 0) {
      const shine = HALL.uShine.value.y;
      HALL.uShine.value.y = 0;
      HALL.uPass.value = 1;
      this.reflect(camera);
      HALL.uShine.value.y = shine;
      HALL.uPass.value = 0;
      r.shadowMap.autoUpdate = false;
    }
    if (this.near) return this.lens(camera);
    this.pen(this.size.y || 820, camera);
    r.setRenderTarget(null);
    r.render(scene, camera);
    Object.assign(this.stats, { calls: r.info.render.calls, triangles: r.info.render.triangles });
    this.stats.all = this.stats.calls + (this.mirror ? this.stats.mirror : 0);
  }
}
