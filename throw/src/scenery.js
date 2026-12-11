// Scenery helpers shared by the maps: ground, trees, rocks, props, people, speech bubbles.
import * as THREE from 'three';
import { M, metal, wood, box, cyl, sph, cone, tor, lathe, shape, plane, groundTex, cachedTex } from './lib.js';

const PI = Math.PI, H = PI / 2;
export const R = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;

export function ground(s, kind, base, alt, size = 300, rep = 60) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), M(0xffffff, { extra: { map: groundTex(kind, base, alt, rep) }, r: 0.95 }));
  m.rotation.x = -H; m.receiveShadow = true; s.add(m); return m;
}
export function tree(s, x, z, sc = 1, kind = 'round') {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(sc); g.rotation.y = R(0, 6.28); s.add(g);
  const bark = wood(kind === 'blossom' ? 0x4a3028 : 0x6b4a2e);
  if (kind === 'pine' || kind === 'snowpine') {
    cyl(g, bark, 0.1, 0.16, 2.2, 0, 1.1, 0, 0, 0, 0, 7);
    const c = M(kind === 'snowpine' ? 0x2a5040 : 0x2a5a34, { r: 0.9, flat: true, wind: 1.6 });
    const sn = M(0xf4f8ff, { r: 0.9, flat: true, wind: 1.6 });
    for (let i = 0; i < 5; i++) {
      const r = 1.35 - i * 0.24, y = 1.3 + i * 0.75;
      const m = cone(g, c, r, 1.3, 0, y, 0, R(-0.05, 0.05), i * 0.7, R(-0.05, 0.05), 9);
      if (kind === 'snowpine') cone(g, sn, r * 0.75, 0.45, 0, y + 0.35, 0, 0, i * 0.7 + 0.3, 0, 9);
    }
  } else if (kind === 'palm') {
    for (let i = 0; i < 6; i++) cyl(g, wood(0x8a6a3e), 0.14 - i * 0.012, 0.15 - i * 0.012, 1, Math.sin(i * 0.25) * 0.5, 0.5 + i * 0.95, 0, 0, 0, -0.1 - i * 0.03, 7);
    for (let i = 0; i < 7; i++) {
      const l = shape(g, M(0x3a9a3a, { ds: true, r: 0.8, wind: 3 }), [[0, 0], [1.2, 0.25], [2.2, -0.3], [1.1, -0.05]], 0.02, 1.6, 5.8, 0, -H, i * 0.9, 0);
      l.rotation.set(-0.4, i * 0.9, -0.3);
    }
  } else if (kind === 'cactus') {
    const c = M(0x4a8a3a, { r: 0.8 });
    cyl(g, c, 0.22, 0.25, 2.6, 0, 1.3, 0, 0, 0, 0, 10); sph(g, c, 0.22, 0, 2.6, 0);
    cyl(g, c, 0.13, 0.13, 0.9, 0.45, 1.7, 0, 0, 0, 0, 8); cyl(g, c, 0.13, 0.13, 0.4, 0.28, 1.25, 0, 0, 0, H, 8); sph(g, c, 0.13, 0.45, 2.15, 0);
    cyl(g, c, 0.11, 0.11, 0.6, -0.4, 1.4, 0, 0, 0, 0, 8); cyl(g, c, 0.11, 0.11, 0.3, -0.25, 1.1, 0, 0, 0, H, 8); sph(g, c, 0.11, -0.4, 1.7, 0);
  } else if (kind === 'dead') {
    cyl(g, wood(0x3a2a22), 0.1, 0.16, 2, 0, 1, 0, 0, 0, 0, 7);
    for (let i = 0; i < 4; i++) cyl(g, wood(0x3a2a22), 0.04, 0.07, 1.2, Math.cos(i * 1.6) * 0.4, 1.9, Math.sin(i * 1.6) * 0.4, Math.sin(i * 1.6) * 0.6, 0, -Math.cos(i * 1.6) * 0.6, 5);
  } else {
    // broadleaf or blossom: a trunk that forks, topped with lumpy leaf clusters
    cyl(g, bark, 0.13, 0.2, 2, 0, 1, 0, 0, 0, 0, 8);
    cyl(g, bark, 0.06, 0.1, 1.2, 0.35, 2.2, 0, 0, 0, -0.5, 6); cyl(g, bark, 0.06, 0.1, 1.1, -0.3, 2.2, 0.1, 0.2, 0, 0.5, 6);
    const pal = kind === 'blossom' ? [0xffb8cc, 0xffa0bc, 0xffd0dc, 0xf890b0] : [0x3f8f3a, 0x4c9a3c, 0x2f7a34, 0x5aa040];
    const n = 9;
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.283 + R(-0.3, 0.3), rr = i === 0 ? 0 : R(0.5, 1.1), y = 2.6 + R(-0.3, 0.6) + (i === 0 ? 0.4 : 0);
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(R(0.55, 0.85), 1), M(pal[i % pal.length], { r: 0.9, flat: true, wind: 1.4 }));
      m.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr); m.scale.set(1, R(0.7, 0.9), 1); m.rotation.set(R(0, 3), R(0, 3), 0);
      m.castShadow = true; m.receiveShadow = true; g.add(m);
    }
  }
  return g;
}
export function bush(s, x, z, sc = 1, col = 0x3f8a3a) { sph(s, M(col, { r: 0.9, flat: true }), 0.5 * sc, x, 0.3 * sc, z, 1.3, 0.8, 1, 7); }
export function rock(s, x, z, sc = 1, col = 0x8a8a86) { const m = sph(s, M(col, { r: 0.95, flat: true }), 0.5 * sc, x, 0.15 * sc, z, 1.3, 0.7, 1, 5); m.rotation.y = x; return m; }
export function mountains(s, col = 0x7d93a8, dist = 160, snow = true, n = 14) {
  for (let i = 0; i < n; i++) {
    const a = -PI * 0.95 + (i / (n - 1)) * PI * 0.9 - H * 0.1, h = R(25, 60), x = Math.cos(a - H) * dist, z = Math.sin(a - H) * dist;
    cone(s, M(col, { r: 1, flat: true }), R(30, 50), h, x, h / 2 - 2, z, 0, R(0, 3), 0, 6);
    if (snow) cone(s, M(0xffffff, { r: 1, flat: true }), 12, h * 0.25, x, h * 0.88 - 2, z, 0, 0, 0, 6);
  }
}
export function hills(s, col, n = 10, dist = 90) {
  for (let i = 0; i < n; i++) { const x = R(-120, 120), z = -dist - R(0, 60); sph(s, M(col, { r: 1, flat: true }), R(15, 30), x, -5, z, 1.6, 0.6, 1, 8); }
}
export function fence(s, x0, x1, z, h = 1, col = 0xf2efe6, picket = true) {
  const m = wood(col);
  box(s, m, x1 - x0, 0.08, 0.04, (x0 + x1) / 2, h * 0.75, z); box(s, m, x1 - x0, 0.08, 0.04, (x0 + x1) / 2, h * 0.3, z);
  for (let x = x0; x <= x1; x += picket ? 0.3 : 2) box(s, m, picket ? 0.1 : 0.12, h, 0.04, x, h / 2, z + 0.03);
}
export function sideFences(s, d, h, col) { fence(s, -6, -6, 0, h, col); }
export function building(s, x, z, w, h, d, col, win = 0xa8d0f0, roof = null) {
  box(s, M(col, { r: 0.85 }), w, h, d, x, h / 2, z);
  const wm = M(win, { r: 0.1, m: 0.3, e: win, ei: 0.08 });
  for (let y = 1.6; y < h - 0.6; y += 2.2) for (let i = -w / 2 + 1; i < w / 2 - 0.4; i += 1.6) box(s, wm, 0.8, 1.1, 0.06, x + i + 0.3, y, z + d / 2 + 0.01);
  if (roof) { const r = cone(s, M(roof, { r: 0.9, flat: true }), Math.max(w, d) * 0.75, 2.2, x, h + 1.1, z, 0, PI / 4, 0, 4); r.scale.set(w / Math.max(w, d) * 1.1, 1, d / Math.max(w, d) * 1.1); }
}
export function room(s, w, h, len, wallCol, floorTex, ceilCol = 0x3a3634, backCol) {
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w, len + 6), M(0xffffff, { extra: { map: floorTex }, r: 0.8 }));
  fl.rotation.x = -H; fl.position.z = -len / 2 + 3; fl.receiveShadow = true; s.add(fl);
  const wm = M(wallCol, { r: 0.9 });
  plane(s, wm, len + 6, h, -w / 2, h / 2, -len / 2 + 3, 0, H, 0).receiveShadow = true;
  plane(s, wm, len + 6, h, w / 2, h / 2, -len / 2 + 3, 0, -H, 0).receiveShadow = true;
  plane(s, M(backCol ?? wallCol, { r: 0.9 }), w, h, 0, h / 2, -len, 0, 0, 0).receiveShadow = true;
  plane(s, M(wallCol, { r: 0.9 }), w, h, 0, h / 2, 3, 0, PI, 0);
  plane(s, M(ceilCol, { r: 0.9 }), w, len + 6, 0, h, -len / 2 + 3, H, 0, 0);
}
export function lamp(s, x, y, z, col = 0xfff0c8, intensity = 6, dist = 12) {
  const l = new THREE.PointLight(col, intensity, dist, 1.6); l.position.set(x, y, z); s.add(l);
  sph(s, M(col, { e: col, ei: 2 }), 0.07, x, y - 0.05, z); cone(s, M(0x2a2a2a, { r: 0.6, m: 0.5 }), 0.18, 0.14, x, y + 0.02, z, 0, 0, 0, 14);
  return l;
}
export function bunting(s, x0, x1, y, z, sag = 0.5) {
  const cols = [0xe4473b, 0xf2b632, 0x3b7de4, 0x2fb36a, 0xffffff];
  const n = Math.max(4, Math.round((x1 - x0) / 0.5));
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), x = lerp(x0, x1, t), yy = y - Math.sin(t * PI) * sag;
    shape(s, M(cols[i % 5], { ds: true }), [[-0.15, 0], [0.15, 0], [0, -0.3]], 0.005, x, yy, z);
  }
  cyl(s, M(0x444444), 0.006, 0.006, x1 - x0, (x0 + x1) / 2, y - sag * 0.6, z, 0, 0, H, 3);
}
export function stringLights(s, x0, x1, y, z, sag = 0.4) {
  const n = Math.max(5, Math.round((x1 - x0) / 0.8)), cols = [0xffe08a, 0xff8a6a, 0x8ae0ff, 0xa0ff8a];
  for (let i = 0; i < n; i++) { const t = i / (n - 1); sph(s, M(cols[i % 4], { e: cols[i % 4], ei: 2 }), 0.06, lerp(x0, x1, t), y - Math.sin(t * PI) * sag, z, 1, 1, 1, 6); }
}
export function crate(s, x, z, sc = 0.6, y = 0) { box(s, wood(0xb08850), sc, sc, sc, x, y + sc / 2, z, 0, R(-0.3, 0.3), 0); }
export function barrel(s, x, z, col = 0x8a5a2a) { cyl(s, wood(col), 0.32, 0.32, 0.9, x, 0.45, z, 0, 0, 0, 12); for (const y of [0.15, 0.75]) tor(s, metal(0x333333, 0.5), 0.325, 0.015, x, y, z, H, 0, 0); }
export function hay(s, x, z, rot = 0) { box(s, M(0xe0c060, { r: 1 }), 1.1, 0.5, 0.6, x, 0.25, z, 0, rot, 0); }
export function stall(s, x, z, w, col1, col2) {
  box(s, wood(0xf2efe6), w, 1.0, 0.6, x, 0.5, z);
  for (const sx of [-1, 1]) box(s, wood(0xf2efe6), 0.1, 2.6, 0.1, x + sx * (w / 2 - 0.05), 1.3, z);
  for (let i = 0; i < 8; i++) box(s, M(i % 2 ? col1 : col2, { r: 0.8 }), w / 8, 0.05, 1.2, x - w / 2 + w / 16 + i * w / 8, 2.6, z - 0.2, -0.25, 0, 0);
}
export function crowdBack(s, n, z0, z1, x0 = -8, x1 = 8) {
  for (let i = 0; i < n; i++) { const p = buildPerson({ face: true }); p.position.set(R(x0, x1), 0, R(z0, z1)); p.scale.setScalar(R(0.9, 1.08)); p.userData.idle = R(0, 9); s.add(p); s.userData.crowd = (s.userData.crowd || []).concat(p); }
}
export function torii(s, z, x = 0) {
  const r = M(0xc8322a, { r: 0.6 });
  for (const sx of [-1, 1]) cyl(s, r, 0.2, 0.22, 5, x + sx * 2.2, 2.5, z, 0, 0, 0, 10);
  box(s, M(0x222222), 6.4, 0.35, 0.5, x, 5.1, z); box(s, r, 5.4, 0.3, 0.4, x, 4.3, z);
}
export function lantern(s, x, y, z, col = 0xff5a3a) { cyl(s, M(col, { e: col, ei: 0.9, r: 0.8 }), 0.18, 0.18, 0.4, x, y, z, 0, 0, 0, 10); cyl(s, M(0x222222), 0.12, 0.12, 0.05, x, y + 0.22, z); }
export function snowman(s, x, z, sc = 1) { const m = M(0xffffff, { r: 0.9 }); sph(s, m, 0.4 * sc, x, 0.35 * sc, z); sph(s, m, 0.3 * sc, x, 0.9 * sc, z); sph(s, m, 0.2 * sc, x, 1.3 * sc, z); }
export function grave(s, x, z) { const g = box(s, M(0x8a8a90, { r: 1 }), 0.5, 0.8, 0.15, x, 0.35, z, R(-0.15, 0.1), R(-0.2, 0.2), R(-0.1, 0.1)); sph(s, M(0x8a8a90, { r: 1 }), 0.25, x, 0.75, z, 1, 1, 0.3); return g; }
export function tent(s, x, z, sc, c1, c2) {
  for (let i = 0; i < 12; i++) { const m = cone(s, M(i % 2 ? c1 : c2, { r: 0.8 }), 3 * sc, 3 * sc, x, 3.3 * sc, z, 0, (i / 12) * PI * 2, 0, 12); m.scale.set(1, 1, 1); }
  cyl(s, M(i2(c1)), 3 * sc, 3 * sc, 2 * sc, x, 1 * sc, z, 0, 0, 0, 24);
}
export const i2 = c => c;
export function post(s, x, z, h = 1.2, r = 0.07, col = 0x8a6a42) { return cyl(s, wood(col), r, r * 1.1, h, x, h / 2, z, 0, 0, 0, 8); }
export function clouds(s, n = 8, y = 30) {
  for (let i = 0; i < n; i++) {
    const x = R(-120, 120), z = R(-200, -60), c = M(0xffffff, { r: 1, flat: true });
    for (let k = 0; k < 4; k++) sph(s, c, R(3, 6), x + k * 4 - 6, y + R(-1, 2), z, 1.4, 0.7, 1, 7).castShadow = false;
  }
}
export function windowGlow(s, x, y, z, w, h, col = 0xffd890) { box(s, M(col, { e: col, ei: 1.2 }), w, h, 0.05, x, y, z); }

const SKIN = [0xf2c9a5, 0xd9a07a, 0xa8714a, 0x7a4a2c, 0xffdcbc];
const SHIRT = [0xe4473b, 0x3b7de4, 0x2fb36a, 0xf2b632, 0x8a4be0, 0xf0f0f0, 0x222831, 0xff7ab6, 0x29b6c8];
const HAIR = [0x2a1a10, 0x6a3a1a, 0xe0b050, 0x111111, 0xb04a20, 0x888888];
export function buildPerson(opts = {}) {
  const r = Math.random;
  const pick = a => a[(r() * a.length) | 0];
  const g = new THREE.Group();
  const body = new THREE.Group(); g.add(body);
  const skin = M(opts.skin ?? pick(SKIN)), shirt = M(opts.shirt ?? pick(SHIRT), { r: 0.8 }), legs = M(opts.legs ?? pick([0x2d3a5a, 0x3a3a3a, 0x5a4a3a, 0x1d2a44]), { r: 0.8 });
  const L = [], A = [];
  for (const s of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(s * 0.09, 0.82, 0); body.add(leg);
    cyl(leg, legs, 0.065, 0.055, 0.78, 0, -0.39, 0, 0, 0, 0, 10);
    box(leg, M(0x222222), 0.11, 0.07, 0.2, 0, -0.78, -0.03);
    L.push(leg);
    const arm = new THREE.Group(); arm.position.set(s * 0.24, 1.38, 0); body.add(arm);
    cyl(arm, shirt, 0.05, 0.045, 0.32, 0, -0.16, 0, 0, 0, 0, 8);
    cyl(arm, skin, 0.042, 0.038, 0.28, 0, -0.44, 0, 0, 0, 0, 8);
    sph(arm, skin, 0.05, 0, -0.6, 0);
    arm.rotation.z = s * 0.12; A.push(arm);
  }
  lathe(body, shirt, [[0, 0.78], [0.2, 0.8], [0.23, 1.05], [0.25, 1.3], [0.2, 1.42], [0.06, 1.46], [0, 1.46]], 0, 0, 0, 14);
  const head = new THREE.Group(); head.position.y = 1.62; body.add(head);
  cyl(head, skin, 0.05, 0.05, 0.12, 0, -0.1, 0, 0, 0, 0, 8);
  sph(head, skin, 0.13, 0, 0.02, 0, 0.95, 1.05, 1);
  const hair = M(opts.hair ?? pick(HAIR), { r: 0.9 });
  sph(head, hair, 0.135, 0, 0.06, 0.015, 1, 0.75, 1);
  for (const s of [-1, 1]) { sph(head, M(0xffffff), 0.026, s * 0.045, 0.03, -0.118); sph(head, M(0x111111), 0.013, s * 0.045, 0.03, -0.138); }
  const mouth = box(head, M(0x7a2a2a), 0.05, 0.012, 0.01, 0, -0.04, -0.125);
  if (opts.hat) opts.hat(head);
  if (opts.face !== false) g.rotation.y = PI; // face the player by default
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  g.userData = { body, head, legs: L, arms: A, mouth };
  return g;
}


// Speech bubble sprite ("OI!")
export function textSprite(text, color = '#fff', bg = '#e23b2f') {
  const tex = cachedTex('sp' + text + color + bg, 256, 128, (x, w, h) => {
    x.fillStyle = bg; x.beginPath(); x.roundRect(8, 8, w - 16, h - 36, 30); x.fill();
    x.beginPath(); x.moveTo(w / 2 - 14, h - 30); x.lineTo(w / 2, h - 4); x.lineTo(w / 2 + 14, h - 30); x.fill();
    x.fillStyle = color; x.font = 'bold 56px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(text, w / 2, (h - 28) / 2 + 6);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
  s.scale.set(0.8, 0.4, 1); s.renderOrder = 10;
  return s;
}
