// Building blocks for the low-poly look. Colour lives in the vertices, so many shapes can share one mesh and one material.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const merge = parts => mergeGeometries(parts);
export function tint(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo,
    n = g.attributes.position.count,
    c = new THREE.Color(color),
    a = new Float32Array(n * 3);
  g.deleteAttribute('uv');
  for (let i = 0; i < n; i++) c.toArray(a, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
export const place = (g, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) => g.scale(sx, sy, sz).translate(x, y, z);
export const box = (w, h, d, color, x = 0, y = 0, z = 0) =>
  tint(new THREE.BoxGeometry(w, h, d), color).translate(x, y, z);
export const ball = (r, color, detail = 1) => tint(new THREE.IcosahedronGeometry(r, detail), color);
// A turned shape. rings: [radius, height, colour of the band that starts here], from the bottom up.
export function turned(rings, sides = 8) {
  const g = new THREE.LatheGeometry(
      rings.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-4), y)),
      sides,
    ).toNonIndexed(),
    n = g.attributes.position.count,
    a = new Float32Array(n * 3),
    c = new THREE.Color();
  g.deleteAttribute('uv');
  let col = rings[0][2];
  const cols = rings.map(k => (col = k[2] ?? col));
  for (let i = 0; i < n; i++) c.set(cols[Math.floor(i / 6) % (rings.length - 1)]).toArray(a, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
// Move the corners of a shape, for wedges and tapers.
export function carve(g, fn) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const v = fn(p.getX(i), p.getY(i), p.getZ(i));
    p.setXYZ(i, ...v);
  }
  g.computeVertexNormals();
  return g;
}
