// The 17 things you can throw: how they fly, what they do on impact, and their 3D models.
// Models point their tip along -Z. "flat" items lie in the XZ plane and spin around Y.
import * as THREE from 'three';
import { M, metal, wood, plastic, box, cyl, sph, cone, tor, lathe, shape } from './lib.js';

const PI = Math.PI, H = PI / 2;

// kind: point | blade | heavy | flat | star | snow | suction      flight: flip | point | flat | tumble
// mat: what the item itself is made of (changes the sound it makes)
// stats 1-10: pow, acc, spin, wt.  stick = chance to stick in wood.  r = hit radius (m).
const D = [
  ['pencil', 'Pencil', 'point', 'flip', 'wood', 2, 5, 6, 1, 0.75, 0.03],
  ['ruler', 'Ruler', 'flat', 'flat', 'wood', 3, 5, 8, 1, 0.15, 0.05],
  ['cd', 'CD', 'flat', 'flat', 'plastic', 3, 6, 9, 1, 0.35, 0.06],
  ['chisel', 'Chisel', 'blade', 'flip', 'steel', 4, 6, 6, 2, 0.85, 0.035],
  ['chefknife', "Chef's knife", 'blade', 'flip', 'steel', 5, 7, 7, 2, 0.9, 0.04],
  ['cleaver', 'Cleaver', 'heavy', 'flip', 'steel', 7, 6, 6, 4, 0.9, 0.055],
  ['dart', 'Dart', 'point', 'point', 'steel', 3, 10, 2, 1, 0.98, 0.03],
  ['snowball', 'Snowball', 'snow', 'tumble', 'snow', 4, 7, 3, 2, 0, 0.06],
  ['javelin', 'Javelin', 'point', 'point', 'steel', 8, 9, 1, 4, 0.96, 0.04],
  ['machete', 'Machete', 'blade', 'flip', 'steel', 7, 7, 7, 3, 0.9, 0.06],
  ['pole', 'Sharpened pole', 'point', 'point', 'wood', 8, 8, 1, 5, 0.95, 0.05],
  ['tknife', 'Throwing knife', 'blade', 'flip', 'steel', 6, 9, 8, 2, 0.97, 0.04],
  ['axe', 'Axe', 'heavy', 'flip', 'steel', 9, 8, 6, 5, 0.96, 0.07],
  ['kunai', 'Kunai', 'blade', 'flip', 'steel', 6, 10, 7, 1, 0.98, 0.035],
  ['shuriken', 'Shuriken', 'star', 'flat', 'steel', 5, 8, 10, 1, 0.95, 0.06, 'triple'],
  ['plunger', 'Plunger', 'suction', 'point', 'rubber', 4, 7, 2, 2, 1, 0.07],
  ['katana', 'Katana', 'blade', 'flip', 'steel', 9, 9, 8, 4, 0.96, 0.05],
];
export const ITEMS = D.map(([id, name, kind, flight, mat, pow, acc, spin, wt, stick, r, special]) =>
  ({ id, name, kind, flight, mat, pow, acc, spin, wt, stick, r, special: special || null }));
export const ITEM = Object.fromEntries(ITEMS.map(i => [i.id, i]));

// Launch speed (m/s) at full power.
export function maxSpeed(it) { return 21 + it.pow * 1.2 - Math.max(0, it.wt - 5) * 0.6; }

// ---------- models ----------
const steel = () => metal(0xd6dbe0, 0.22);
const dark = () => M(0x2a2a2e, { r: 0.6 });
function blade(g, len, w, x = 0, y = 0, z = 0, mat = steel(), thick = 0.004) {
  // knife blade in YZ plane (edge down), tip at -Z
  return shape(g, mat, [[0, 0], [len * 0.85, 0], [len, w * 0.15], [len * 0.15, w], [0, w]], thick, x, y, z, 0, H, 0);
}
function handle(g, mat, len, r, z) { return cyl(g, mat, r, r, len, 0, 0, z, H, 0, 0, 10); }

const B = {
  pencil(g) {
    cyl(g, M(0xf6c31b, { r: 0.5 }), 0.0075, 0.0075, 0.15, 0, 0, 0.01, H, 0, 0, 6);
    cone(g, M(0xe9c79a), 0.0075, 0.022, 0, 0, -0.076, -H, 0, 0, 6);
    cone(g, dark(), 0.0028, 0.008, 0, 0, -0.084, -H, 0, 0, 6);
    cyl(g, metal(0xbfc5c9), 0.008, 0.008, 0.014, 0, 0, 0.092, H, 0, 0, 10);
    cyl(g, M(0xf08aa0), 0.0075, 0.0075, 0.014, 0, 0, 0.105, H, 0, 0, 10);
  },
  ruler(g) {
    box(g, M(0xf3e2a8, { r: 0.4 }), 0.035, 0.003, 0.3, 0, 0, 0);
    for (let i = 0; i < 15; i++) box(g, dark(), 0.012 + (i % 5 === 0 ? 0.01 : 0), 0.0035, 0.0015, -0.012, 0, -0.14 + i * 0.02);
  },
  cd(g) {
    const m = M(0xe8ecf4, { m: 1, r: 0.08, e: 0x40206a, ei: 0.2 });
    lathe(g, m, [[0.0075, -0.0007], [0.06, -0.0007], [0.06, 0.0007], [0.0075, 0.0007], [0.0075, -0.0007]], 0, 0, 0, 40);
    cyl(g, M(0xdedede, { t: 0.6 }), 0.018, 0.018, 0.0016, 0, 0, 0, 0, 0, 0, 24);
  },
  chisel(g) {
    box(g, steel(), 0.02, 0.005, 0.1, 0, 0, -0.04);
    shape(g, steel(), [[0, 0], [0.02, 0], [0.02, 0.005]], 0.02, 0, 0.0, -0.09, 0, H, 0);
    cyl(g, wood(0xb8803e), 0.013, 0.016, 0.1, 0, 0, 0.06, H, 0, 0, 10);
    cyl(g, metal(0xc69a3a), 0.014, 0.014, 0.01, 0, 0, 0.012, H, 0, 0, 10);
  },
  chefknife(g) {
    blade(g, 0.18, 0.04, 0, -0.022, 0.0);
    box(g, M(0x1d1d1f, { r: 0.4 }), 0.014, 0.024, 0.11, 0, -0.008, 0.055);
    for (const z of [0.03, 0.06, 0.09]) cyl(g, steel(), 0.003, 0.003, 0.016, 0, -0.008, z, 0, 0, H, 6);
  },
  cleaver(g) {
    box(g, steel(), 0.004, 0.08, 0.15, 0, -0.03, -0.06);
    cyl(g, M(0x111111), 0.008, 0.008, 0.005, 0, 0.0, -0.11, 0, 0, H, 10);
    box(g, wood(0x5a3a22), 0.015, 0.025, 0.11, 0, 0, 0.07);
  },
  dart(g) {
    cone(g, steel(), 0.002, 0.04, 0, 0, -0.07, -H, 0, 0, 6);
    cyl(g, metal(0x9aa0a8, 0.2), 0.0055, 0.004, 0.05, 0, 0, -0.03, H, 0, 0, 10);
    cyl(g, plastic(0x222222), 0.002, 0.002, 0.04, 0, 0, 0.012, H, 0, 0, 6);
    for (let i = 0; i < 4; i++) shape(g, M(0xd42a2a, { ds: true }), [[0, 0], [0.018, 0.012], [0.018, 0.04], [0, 0.03]], 0.001, 0, 0, 0.065, -H, 0, i * H).rotation.set(-H, 0, i * H);
  },
  javelin(g) {
    cyl(g, metal(0xd8dde2, 0.3), 0.009, 0.007, 1.5, 0, 0, 0.05, H, 0, 0, 8);
    cone(g, steel(), 0.009, 0.16, 0, 0, -0.78, -H, 0, 0, 8);
    cyl(g, M(0x1d1d1d, { r: 0.9 }), 0.0115, 0.0115, 0.16, 0, 0, -0.1, H, 0, 0, 8);
  },
  machete(g) {
    shape(g, steel(), [[0, 0], [0.38, 0.0], [0.45, 0.03], [0.42, 0.06], [0, 0.045]], 0.004, 0, -0.03, 0.05, 0, H, 0);
    box(g, M(0x222222, { r: 0.6 }), 0.016, 0.03, 0.13, 0, -0.01, 0.12);
  },
  pole(g) {
    cyl(g, wood(0x9b7148), 0.02, 0.022, 1.6, 0, 0, 0.1, H, 0, 0, 8);
    cone(g, wood(0xd8b48a), 0.02, 0.2, 0, 0, -0.8, -H, 0, 0, 8);
    for (const z of [0.3, 0.5]) cyl(g, M(0x6b4a2a), 0.023, 0.023, 0.04, 0, 0, z, H, 0, 0, 8);
  },
  tknife(g) {
    blade(g, 0.16, 0.026, 0, -0.012, -0.03);
    box(g, M(0x111111, { r: 0.5 }), 0.008, 0.02, 0.09, 0, -0.002, 0.08);
    cyl(g, steel(), 0.008, 0.008, 0.01, 0, -0.002, 0.13, 0, 0, H, 12);
  },
  axe(g) {
    cyl(g, wood(0x6b4426), 0.014, 0.016, 0.42, 0, 0, 0.08, H, 0, 0, 10);
    shape(g, metal(0x9aa2aa, 0.25), [[0, 0], [0.06, -0.04], [0.13, -0.07], [0.13, 0.07], [0.06, 0.04], [0, 0.025]], 0.012, 0, -0.04, -0.12, H, -H, 0);
    box(g, M(0x222222), 0.03, 0.06, 0.05, 0, 0.0, -0.12);
  },
  kunai(g) {
    shape(g, M(0x3b3f45, { m: 0.8, r: 0.3 }), [[0, -0.022], [0.1, 0], [0, 0.022], [-0.01, 0]], 0.005, 0, 0, -0.06, 0, H, 0);
    cyl(g, M(0x7a2222, { r: 0.9 }), 0.007, 0.007, 0.08, 0, 0, 0.0, H, 0, 0, 8);
    tor(g, M(0x3b3f45, { m: 0.8, r: 0.3 }), 0.014, 0.004, 0, 0, 0.055, 0, H, 0);
  },
  shuriken(g) {
    const pts = []; for (let i = 0; i < 8; i++) { const a = i * PI / 4, r = i % 2 ? 0.02 : 0.07; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    shape(g, M(0x34383e, { m: 0.85, r: 0.25 }), pts, 0.004, 0, 0, 0, H, 0, 0);
    cyl(g, M(0x111111), 0.008, 0.008, 0.006, 0, 0, 0, 0, 0, 0, 12);
  },
  plunger(g) {
    lathe(g, M(0xb5161a, { r: 0.4 }), [[0.0, 0.0], [0.03, 0.005], [0.06, 0.03], [0.065, 0.06], [0.06, 0.062], [0.012, 0.01], [0, 0.01]], 0, 0, -0.17, 20).rotation.x = H;
    cyl(g, wood(0xb98a5a), 0.012, 0.012, 0.38, 0, 0, 0.05, H, 0, 0, 10);
  },
  katana(g) {
    shape(g, metal(0xe8edf2, 0.12), [[0, 0], [0.68, 0.03], [0.72, 0.022], [0.68, 0.0], [0, -0.028]], 0.004, 0, 0, -0.18, 0, H, 0);
    cyl(g, metal(0xc49a3a, 0.3), 0.035, 0.035, 0.008, 0, 0, 0.17, H, 0, 0, 16);
    cyl(g, M(0x15151a, { r: 0.8 }), 0.014, 0.014, 0.26, 0, 0, 0.31, H, 0, 0, 8);
    for (let i = 0; i < 6; i++) box(g, M(0xc8c8d8), 0.03, 0.03, 0.006, 0, 0, 0.2 + i * 0.04, 0, 0, PI / 4);
  },
  snowball(g) {
    const geo = new THREE.IcosahedronGeometry(0.042, 2);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = 1 + (Math.sin(p.getX(i) * 140) * Math.cos(p.getY(i) * 170) * Math.sin(p.getZ(i) * 120)) * 0.12; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, M(0xf4f8ff, { r: 0.95, flat: true })); m.castShadow = true; g.add(m);
    for (let i = 0; i < 5; i++) sph(g, M(0xffffff, { r: 1 }), 0.012, Math.cos(i * 1.3) * 0.036, Math.sin(i * 2.1) * 0.03, Math.sin(i * 1.3) * 0.03, 1, 1, 1, 6);
  },
};

const SCALE = 1.6; // models are shown a little larger than life so you can see them fly
export function buildItem(id) {
  const g = new THREE.Group();
  const inner = new THREE.Group();
  B[id](inner);
  inner.scale.setScalar(SCALE);
  g.add(inner);
  const box3 = new THREE.Box3().setFromObject(g);
  g.userData.tip = -box3.min.z; // distance from centre to tip along -Z
  g.userData.size = box3.getSize(new THREE.Vector3()).length();
  return g;
}
