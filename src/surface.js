// How surfaces catch the light: fine pixel grain, bumps, gloss, skin, reflections. Shared by the hall and the players.
import * as THREE from 'three';

export const FX = {
  time: { value: 0 },
  key: { value: new THREE.Vector3(0, 1, 0) },
  mirror: { value: null },
  mirrorAt: { value: new THREE.Matrix4() },
  mirrorOn: { value: 0 },
  sun: { value: 1 }, // sunlight through high windows
};
const NOISE = `
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return vnoise(p) * .5 + vnoise(p * 2.03 + 17.) * .3 + vnoise(p * 4.1 + 5.) * .2; }
float seen(vec2 q) { return 1. - smoothstep(.45, 1.6, max(fwidth(q.x), fwidth(q.y))); } // fades detail out before it is smaller than a pixel and starts to shimmer
`;
const world = q => {
  q.vertexShader = q.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vO;')
    .replace(
      '#include <project_vertex>',
      `#include <project_vertex>
  vO = position; vec4 wp = vec4(transformed, 1.);
  #ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
  #endif
  vW = (modelMatrix * wp).xyz;`,
    );
  q.fragmentShader = q.fragmentShader.replace(
    '#include <common>',
    `#include <common>\nvarying vec3 vW; varying vec3 vO;\n${NOISE}\n// extras`,
  );
};

// A height picture made from a painted one, so creases, seams, bricks and print stand up from the surface.
export function relief(tex, strength = 1.4) {
  const src = tex.image,
    w = src.width,
    h = src.height,
    c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d'),
    t = new THREE.CanvasTexture(c);
  t.wrapS = tex.wrapS;
  t.wrapT = tex.wrapT;
  t.magFilter = tex.magFilter;
  t.flipY = tex.flipY;
  t.anisotropy = 4;
  const lum = new Float32Array(w * h);
  t.userData.update = () => {
    const d = src.getContext('2d').getImageData(0, 0, w, h).data,
      o = g.createImageData(w, h);
    for (let i = 0; i < w * h; i++) lum[i] = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255;
    for (let y = 0, i = 0; y < h; y++)
      for (let x = 0; x < w; x++, i++) {
        const l = lum[x ? i - 1 : i + w - 1],
          r = lum[x < w - 1 ? i + 1 : i - w + 1],
          u = lum[y ? i - w : i],
          b = lum[y < h - 1 ? i + w : i],
          nx = Math.max(-0.8, Math.min(0.8, (l - r) * strength)),
          ny = Math.max(-0.8, Math.min(0.8, (b - u) * strength)),
          k = 1 / Math.hypot(nx, ny, 1),
          p = i * 4;
        o.data[p] = (nx * k * 0.5 + 0.5) * 255;
        o.data[p + 1] = (ny * k * 0.5 + 0.5) * 255;
        o.data[p + 2] = (k * 0.5 + 0.5) * 255;
        o.data[p + 3] = 255;
      }
    g.putImageData(o, 0, 0);
    t.needsUpdate = true;
  };
  t.userData.update();
  return t;
}

// Drawn, not lit: skin and hair take the hall's light in two flat steps with a clean edge between them, the face most of all.
const TOON =
  `float flat_ = kindOf.b * .82 + (kindOf.r - kindOf.b) * .5 + kindOf.g * .62 + (1. - kindOf.r - kindOf.g) * .42, lit = dot(outgoingLight, vec3(1.)) / max(dot(diffuseColor.rgb, vec3(1.)), .03);
      vec3 steps = mix(mix(vec3(.62, .42, .5), vec3(.5, .42, .6), kindOf.g), vec3(1.), smoothstep(.5, .62, lit)); outgoingLight = mix(outgoingLight, diffuseColor.rgb * steps * TOONLIGHT, flat_);`.replace(
    'TOONLIGHT',
    'mix(vec3(.86), vec3(.86, .735, .67), kindOf.r)',
  );

// Players' cloth, skin and hair. Rough or glossy pixel by pixel; skin lets red light bleed round its edges; a cool rim separates everyone from the hall.
export function cloth(map, { kind = 'cloth', bump = 1.4, mask = null, ...extra } = {}) {
  const body = kind === 'player'; // one sheet for the whole body: the mask says what is skin (red) and hair (green)
  const m = new THREE.MeshStandardMaterial({
    vertexColors: !map,
    map: map ?? null,
    roughness: { cloth: 0.95, skin: 0.62, hair: 0.72, hard: 0.42, player: 0.95 }[kind],
    metalness: 0,
    normalMap: map ? relief(map, bump) : null,
    envMapIntensity: 1,
    ...extra,
  });
  m.envMapIntensity = { cloth: 0.45, skin: 0.6, hair: 0.35, hard: 1, player: 0.5 }[kind];
  if (mask) m.userData.mask = mask;
  m.onBeforeCompile = q => {
    q.uniforms.uKey = FX.key;
    if (body) q.uniforms.uMask = { value: mask };
    world(q);
    if (body)
      // the soft edge of the hall's shadows is wider than a cheek: step further off the skin, or it draws stripes
      q.vertexShader = q.vertexShader.replace(
        '#include <shadowmap_vertex>',
        THREE.ShaderChunk.shadowmap_vertex.replace(/shadowNormalBias/g, 'shadowNormalBias * 4.'),
      );
    q.fragmentShader = q.fragmentShader
      .replace('// extras', `uniform vec3 uKey;${body ? ' uniform sampler2D uMask;' : ''}`)
      .replace(
        '#include <roughnessmap_fragment>',
        `float roughnessFactor = roughness;
      ${map ? `vec2 cell = floor(vMapUv * ${body ? 'vec2(1024.)' : kind === 'cloth' ? 'vec2(420., 300.)' : 'vec2(300., 420.)'}); float fine = seen(vMapUv * ${body ? '1024.' : '400.'});` : 'vec2 cell = floor((vO.xy + vO.zx * 1.7) * 420.); float fine = seen((vO.xy + vO.zx * 1.7) * 420.);'} float speckle = hash(cell) - .5; ${body ? 'vec3 kindOf = texture2D(uMask, vMapUv).rgb; roughnessFactor -= kindOf.r * .36 + kindOf.g * .3;' : ''} roughnessFactor = clamp(roughnessFactor + speckle * .26 * fine, .2, 1.); diffuseColor.rgb *= 1. + speckle * ${kind === 'cloth' ? '.11' : '.05'} * fine;`,
      )
      .replace(
        '#include <opaque_fragment>',
        `vec3 eye = normalize(vViewPosition); float facing = saturate(dot(normal, eye)), nl = dot(normal, uKey), edge = 1. - facing;
      ${
        kind === 'skin' || body
          ? `float isSkin = ${body ? 'kindOf.r' : '1.'}; float wrap = saturate((nl + .55) / 1.55) - saturate(nl); outgoingLight += diffuseColor.rgb * vec3(1., .3, .16) * wrap * .75 * isSkin; // light that went in elsewhere and came out red
      outgoingLight += diffuseColor.rgb * vec3(1., .22, .1) * pow(saturate(dot(-uKey, eye) * .6 + .4), 3.) * edge * .8 * isSkin;`
          : ''
      }
      ${body ? TOON : ''}
      float rim = .04 + .96 * pow(edge, 4.); outgoingLight += vec3(.75, .92, 1.) * rim * ${kind === 'hair' ? '.07' : '.13'} * smoothstep(-.7, .5, normal.y + nl * .3); outgoingLight *= 1. - .14 * smoothstep(.4, .8, edge) * (1. - rim);
      #include <opaque_fragment>`,
      );
  };
  m.customProgramCacheKey = () => `cloth-${kind}-${!!map}`;
  return m;
}

// Walls, seats, crowd: their light is already baked in; this adds bumps lit from above and fine grain.
export function detail(m, { grain = 0.1, size = 90, bump = 0, gloss = 0 } = {}) {
  const before = m.onBeforeCompile;
  m.onBeforeCompile = (q, r) => {
    before?.call(m, q, r);
    world(q);
    const tex = m.map;
    if (tex) q.uniforms.uTexel = { value: new THREE.Vector2(1 / tex.image.width, 1 / tex.image.height) };
    q.fragmentShader = q.fragmentShader.replace('// extras', 'uniform vec2 uTexel;').replace(
      '#include <opaque_fragment>',
      `vec3 face = normalize(cross(dFdx(vW), dFdy(vW))); vec2 flat_ = abs(face.x) > .6 ? vW.zy : abs(face.y) > .6 ? vW.xz : vW.xy;
      ${tex && bump ? `float here = dot(texture2D(map, vMapUv).rgb, vec3(.33)), above = dot(texture2D(map, vMapUv + vec2(0., uTexel.y * 1.5)).rgb, vec3(.33)), beside = dot(texture2D(map, vMapUv + vec2(uTexel.x * 1.5, 0.)).rgb, vec3(.33)); outgoingLight *= clamp(1. + ((here - above) * 1. + (here - beside) * .5) * ${bump.toFixed(1)}, .55, 1.6);` : ''}
      vec2 g1 = flat_ * ${size.toFixed(1)}, g2 = flat_ * ${(size * 0.27).toFixed(1)}; float dots = (hash(floor(g1)) - .5) * seen(g1) + (hash(floor(g2) + 9.) - .5) * .6 * seen(g2) + (fbm(flat_ * 1.3) - .5) * .7; outgoingLight *= 1. + dots * ${grain.toFixed(3)};
      ${gloss ? `vec3 ray = normalize(vW - cameraPosition); outgoingLight += vec3(.8, .95, 1.) * ${gloss.toFixed(3)} * pow(1. - abs(dot(ray, face)), 4.);` : ''}
      #include <opaque_fragment>`,
    );
  };
  const id = `detail-${grain}-${size}-${bump}-${gloss}-${!!m.map}-${before ? before.toString().length : 0}`;
  m.customProgramCacheKey = () => id;
  return m;
}

// Floors: boards or mat with a real bump to them, a mirror image of the players and lights that sharpens at a low angle, and rippling sun from the windows.
export function floorSurface(map, wood) {
  const m = new THREE.MeshBasicMaterial({ map });
  m.onBeforeCompile = q => {
    world(q);
    Object.assign(q.uniforms, { uTime: FX.time, uMirror: FX.mirror, uAt: FX.mirrorAt, uOn: FX.mirrorOn, uSun: FX.sun });
    q.fragmentShader = q.fragmentShader
      .replace(
        '// extras',
        `uniform float uTime, uOn, uSun; uniform sampler2D uMirror; uniform mat4 uAt;
      float height(vec2 p) { return ${wood ? 'vnoise(p * vec2(.9, .05)) * .6 + vnoise(p * vec2(.31, .013) + 40.) * .4' : 'vnoise(p * .5) * .55 + hash(floor(p)) * .45'}; }
      float caustic(vec2 uv, float t) { vec2 p = mod(uv * 6.2832, 6.2832) - 250., i = p; float c = 1.; for (int n = 0; n < 4; n++) { float k = t * (1. - 3.5 / float(n + 1)); i = p + vec2(cos(k - i.x) + sin(k + i.y), sin(k - i.y) + cos(k + i.x)); c += 1. / length(vec2(p.x / (sin(i.x + k) * 200.), p.y / (cos(i.y + k) * 200.))); } c = 1.17 - pow(c / 4., 1.4); return pow(abs(c), 8.); }`,
      )
      .replace(
        '#include <opaque_fragment>',
        `vec3 ray = normalize(vW - cameraPosition); vec2 p = floor(vW.xz * 230.), wide = floor(vW.xz * 62.); float fine = seen(vW.xz * 230.), mid = seen(vW.xz * 62.);
      float h = height(p), hx = height(p + vec2(1., 0.)) - h, hz = height(p + vec2(0., 1.)) - h, blotch = fbm(vW.xz * .8); vec2 tilt = vec2(hx, hz) * fine;
      outgoingLight *= 1. + (h - .5) * ${wood ? '.34' : '.3'} * fine + (hash(wide) - .5) * ${wood ? '.07' : '.09'} * mid + (blotch - .5) * .1 + (tilt.x * .5 - tilt.y) * ${wood ? '.22' : '.34'};
      float rough = ${wood ? '.3' : '.62'} + (h - .5) * .3 * fine + (blotch - .5) * .25, up = max(-ray.y, .001), fres = .04 + .96 * pow(1. - up, 5.);
      vec3 r = vec3(ray.x + tilt.x * .12, up, ray.z + tilt.y * .12); vec2 hit = vW.xz + r.xz * (10.6 / max(up, .02)); float a = abs(hit.x) - 5.1, b = abs(hit.x) - 14.9, lamps = (exp(-a * a * .5) + exp(-b * b * .5)) * smoothstep(-17., -11., hit.y);
      outgoingLight += vec3(.92, .98, 1.) * lamps * (1. - uOn) * (1. - rough) * ${wood ? '.13' : '.07'} * (.4 + pow(1. - up, 3.));
      if (uOn > .5) { vec4 c = uAt * vec4(vW, 1.); vec2 uv = c.xy / c.w + tilt * .012; float soft_ = 1.2 + rough * 3.4, step_ = rough * .012; vec3 s = min(textureLod(uMirror, uv, soft_).rgb, vec3(3.)) * .4 + min(textureLod(uMirror, uv + vec2(step_ * .5, step_), soft_).rgb, vec3(3.)) * .3 + min(textureLod(uMirror, uv - vec2(step_ * .5, step_), soft_).rgb, vec3(3.)) * .3; outgoingLight = mix(outgoingLight, s, clamp((fres * 1.1 + .045) * (1.25 - rough), 0., ${wood ? '.55' : '.32'})); }
      float pane = uSun * smoothstep(1.75, 1.55, abs(mod(vW.x + (vW.z + 14.) * .35 + 2.3, 4.6) - 2.3)) * smoothstep(-10., -9.6, vW.z) * smoothstep(-6.6, -7., vW.z) * smoothstep(4.1, 4.6, abs(vW.x));
      if (pane > .001) outgoingLight += vec3(1., .93, .78) * pane * (.05 + caustic(floor(vW.xz * 40.) / 40. * .55, uTime * .35) * .34);
      #include <opaque_fragment>`,
      );
  };
  m.customProgramCacheKey = () => `floor-${wood}`;
  return m;
}
