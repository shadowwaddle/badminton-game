// Draws on a canvas and makes a texture of it: for the kit of the retro people.
import * as THREE from 'three';
export function paint(w, h, draw, { repeat = true, soft = false, hd = 1 } = {}) {
  // hd: how many real pixels to each unit of the drawing
  const c = document.createElement('canvas');
  c.width = w * hd;
  c.height = h * hd;
  const g = c.getContext('2d');
  g.scale(hd, hd);
  g.wide = w;
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  if (!soft) t.magFilter = THREE.NearestFilter;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
