// Shared geometry and material helpers.
import * as THREE from 'three';

export const BOX = new THREE.BoxGeometry(1, 1, 1);
export const matCache = new Map();
export function lam(color, extra) {
  const k = color + (extra ? JSON.stringify(extra) : '');
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshLambertMaterial({ color, ...(extra || {}) }));
  return matCache.get(k);
}
export function basic(color) {
  const k = 'b' + color;
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshBasicMaterial({ color }));
  return matCache.get(k);
}
export function box(g, mat, sx, sy, sz, x, y, z) {
  const m = new THREE.Mesh(BOX, mat);
  m.scale.set(sx, sy, sz); m.position.set(x, y, z);
  g.add(m); return m;
}
export const SHADOW_MAT = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false });
export const SHADOW_GEO = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
export const GHOST_MAT = new THREE.MeshBasicMaterial({ color: 0x7fe9ff, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending });
