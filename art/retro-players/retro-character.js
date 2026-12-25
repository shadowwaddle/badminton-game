// Retro look for the player models only. The rest of the scene renders as normal.
// Needs three.js r150 or newer.
//
//   import { applyRetroLook } from './retro-character.js';
//   const gltf = await new GLTFLoader().loadAsync('player-blue.glb');
//   applyRetroLook(gltf.scene);
//   scene.add(gltf.scene);

import * as THREE from 'three';

const DEFAULTS = {
  wobble: 240,    // Rows in the vertex snapping grid. Lower wobbles more, 0 turns it off.
  colorSteps: 31, // Shades per color channel. 31 matches 15-bit color, 0 turns it off.
  dither: 1,      // Strength of the dither pattern, from 0 to 1.
  pixelSize: 2,   // Size of one dither dot, in screen pixels.
  castShadow: true,
  receiveShadow: true,
};

const DITHER = /* glsl */ `
float retroBayer(vec2 p) {
  vec2 a = mod(floor(p), 2.0);
  vec2 b = mod(floor(p * 0.5), 2.0);
  float fine = mod(2.0 * a.x + 3.0 * a.y, 4.0);
  float coarse = mod(2.0 * b.x + 3.0 * b.y, 4.0);
  return (4.0 * fine + coarse + 0.5) / 16.0 - 0.5;
}`;

export function applyRetroLook(root, options = {}) {
  const o = { ...DEFAULTS, ...options };
  const uniforms = {
    retroWobble: { value: o.wobble },
    retroSteps: { value: o.colorSteps },
    retroDither: { value: o.dither },
    retroPixel: { value: o.pixelSize },
  };
  const converted = new Map();

  const convert = (source) => {
    if (converted.has(source)) return converted.get(source);
    const map = source.map;
    if (map) {
      map.magFilter = THREE.NearestFilter;
      map.minFilter = THREE.NearestFilter;
      map.generateMipmaps = false;
      map.needsUpdate = true;
    }
    const material = new THREE.MeshLambertMaterial({ name: source.name, map, alphaTest: 0.5 });
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = 'uniform float retroWobble;\n' + shader.vertexShader.replace(
        '#include <project_vertex>',
        `#include <project_vertex>
        if (retroWobble > 0.0 && gl_Position.w > 0.0) {
          float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
          vec2 grid = vec2(retroWobble * aspect, retroWobble) * 0.5;
          gl_Position.xy = floor(gl_Position.xy / gl_Position.w * grid + 0.5) / grid * gl_Position.w;
        }`,
      );
      shader.fragmentShader =
        'uniform float retroSteps;\nuniform float retroDither;\nuniform float retroPixel;\n' +
        DITHER + '\n' +
        shader.fragmentShader.replace(
          '#include <dithering_fragment>',
          `#include <dithering_fragment>
          if (retroSteps > 0.0) {
            float d = retroBayer(gl_FragCoord.xy / retroPixel) * retroDither;
            gl_FragColor.rgb = clamp(floor(gl_FragColor.rgb * retroSteps + 0.5 + d) / retroSteps, 0.0, 1.0);
          }`,
        );
    };
    material.customProgramCacheKey = () => 'retro-character';
    converted.set(source, material);
    return material;
  };

  root.traverse((node) => {
    if (!node.isMesh) return;
    node.material = Array.isArray(node.material) ? node.material.map(convert) : convert(node.material);
    node.castShadow = o.castShadow;
    node.receiveShadow = o.receiveShadow;
    node.frustumCulled = false; // Poses can move the body outside its rest-pose bounds.
  });

  return uniforms; // Change a value live, for example uniforms.retroWobble.value = 160.
}
