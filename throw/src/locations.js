// The 26 locations: background scenery and how each of their 10 levels is laid out.
import * as THREE from 'three';
import { M, metal, wood, plastic, glass, box, cyl, sph, cone, tor, lathe, shape, plane, groundTex, cachedTex } from './lib.js';
import { makeBoard, makeThing, makePerson, makeDummy, makeObstacle, buildPerson, MODELS } from './targets.js';

const PI = Math.PI, H = PI / 2;
const R = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- scenery helpers ----------
function ground(s, kind, base, alt, size = 300, rep = 60) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), M(0xffffff, { extra: { map: groundTex(kind, base, alt, rep) }, r: 0.95 }));
  m.rotation.x = -H; m.receiveShadow = true; s.add(m); return m;
}
function tree(s, x, z, sc = 1, kind = 'round') {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(sc); s.add(g);
  cyl(g, wood(0x6b4a2e), 0.12, 0.18, 1.6, 0, 0.8, 0, 0, 0, 0, 7);
  if (kind === 'pine' || kind === 'snowpine') {
    const c = M(kind === 'snowpine' ? 0x2f5a44 : 0x2f6a3a, { r: 0.9, flat: true });
    for (let i = 0; i < 3; i++) cone(g, c, 1.3 - i * 0.3, 1.6, 0, 1.6 + i * 0.9, 0, 0, 0, 0, 8);
    if (kind === 'snowpine') for (let i = 0; i < 3; i++) cone(g, M(0xffffff, { r: 0.9, flat: true }), 0.7 - i * 0.18, 0.6, 0, 2.1 + i * 0.9, 0, 0, 0, 0, 8);
  } else if (kind === 'palm') {
    for (let i = 0; i < 6; i++) cyl(g, wood(0x8a6a3e), 0.14 - i * 0.012, 0.15 - i * 0.012, 1, Math.sin(i * 0.25) * 0.5, 0.5 + i * 0.95, 0, 0, 0, -0.1 - i * 0.03, 7);
    for (let i = 0; i < 7; i++) {
      const l = shape(g, M(0x3a9a3a, { ds: true, r: 0.8 }), [[0, 0], [1.2, 0.25], [2.2, -0.3], [1.1, -0.05]], 0.02, 1.6, 5.8, 0, -H, i * 0.9, 0);
      l.rotation.set(-0.4, i * 0.9, -0.3);
    }
  } else if (kind === 'cactus') {
    g.children[0].visible = false;
    const c = M(0x4a8a3a, { r: 0.8 });
    cyl(g, c, 0.22, 0.25, 2.6, 0, 1.3, 0, 0, 0, 0, 10); sph(g, c, 0.22, 0, 2.6, 0);
    cyl(g, c, 0.13, 0.13, 0.9, 0.45, 1.7, 0, 0, 0, 0, 8); cyl(g, c, 0.13, 0.13, 0.4, 0.28, 1.25, 0, 0, 0, H, 8); sph(g, c, 0.13, 0.45, 2.15, 0);
  } else if (kind === 'dead') {
    for (let i = 0; i < 4; i++) cyl(g, wood(0x3a2a22), 0.04, 0.07, 1.2, Math.cos(i * 1.6) * 0.4, 1.9, Math.sin(i * 1.6) * 0.4, Math.sin(i * 1.6) * 0.6, 0, -Math.cos(i * 1.6) * 0.6, 5);
  } else {
    const c = M([0x3f8f3a, 0x4c9a3c, 0x2f7a34][(x * 7 + z * 3 & 3) % 3], { r: 0.9, flat: true });
    sph(g, c, 1.1, 0, 2.3, 0, 1, 0.9, 1, 8); sph(g, c, 0.8, 0.6, 2.0, 0.3, 1, 1, 1, 7); sph(g, c, 0.8, -0.5, 2.6, -0.2, 1, 1, 1, 7);
  }
  return g;
}
function bush(s, x, z, sc = 1, col = 0x3f8a3a) { sph(s, M(col, { r: 0.9, flat: true }), 0.5 * sc, x, 0.3 * sc, z, 1.3, 0.8, 1, 7); }
function rock(s, x, z, sc = 1, col = 0x8a8a86) { const m = sph(s, M(col, { r: 0.95, flat: true }), 0.5 * sc, x, 0.15 * sc, z, 1.3, 0.7, 1, 5); m.rotation.y = x; return m; }
function mountains(s, col = 0x7d93a8, dist = 160, snow = true, n = 14) {
  for (let i = 0; i < n; i++) {
    const a = -PI * 0.95 + (i / (n - 1)) * PI * 0.9 - H * 0.1, h = R(25, 60), x = Math.cos(a - H) * dist, z = Math.sin(a - H) * dist;
    cone(s, M(col, { r: 1, flat: true }), R(30, 50), h, x, h / 2 - 2, z, 0, R(0, 3), 0, 6);
    if (snow) cone(s, M(0xffffff, { r: 1, flat: true }), 12, h * 0.25, x, h * 0.88 - 2, z, 0, 0, 0, 6);
  }
}
function hills(s, col, n = 10, dist = 90) {
  for (let i = 0; i < n; i++) { const x = R(-120, 120), z = -dist - R(0, 60); sph(s, M(col, { r: 1, flat: true }), R(15, 30), x, -5, z, 1.6, 0.6, 1, 8); }
}
function fence(s, x0, x1, z, h = 1, col = 0xf2efe6, picket = true) {
  const m = wood(col);
  box(s, m, x1 - x0, 0.08, 0.04, (x0 + x1) / 2, h * 0.75, z); box(s, m, x1 - x0, 0.08, 0.04, (x0 + x1) / 2, h * 0.3, z);
  for (let x = x0; x <= x1; x += picket ? 0.3 : 2) box(s, m, picket ? 0.1 : 0.12, h, 0.04, x, h / 2, z + 0.03);
}
function sideFences(s, d, h, col) { fence(s, -6, -6, 0, h, col); }
function building(s, x, z, w, h, d, col, win = 0xa8d0f0, roof = null) {
  box(s, M(col, { r: 0.85 }), w, h, d, x, h / 2, z);
  const wm = M(win, { r: 0.1, m: 0.3, e: win, ei: 0.08 });
  for (let y = 1.6; y < h - 0.6; y += 2.2) for (let i = -w / 2 + 1; i < w / 2 - 0.4; i += 1.6) box(s, wm, 0.8, 1.1, 0.06, x + i + 0.3, y, z + d / 2 + 0.01);
  if (roof) { const r = cone(s, M(roof, { r: 0.9, flat: true }), Math.max(w, d) * 0.75, 2.2, x, h + 1.1, z, 0, PI / 4, 0, 4); r.scale.set(w / Math.max(w, d) * 1.1, 1, d / Math.max(w, d) * 1.1); }
}
function room(s, w, h, len, wallCol, floorTex, ceilCol = 0x3a3634, backCol) {
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(w, len + 6), M(0xffffff, { extra: { map: floorTex }, r: 0.8 }));
  fl.rotation.x = -H; fl.position.z = -len / 2 + 3; fl.receiveShadow = true; s.add(fl);
  const wm = M(wallCol, { r: 0.9 });
  plane(s, wm, len + 6, h, -w / 2, h / 2, -len / 2 + 3, 0, H, 0).receiveShadow = true;
  plane(s, wm, len + 6, h, w / 2, h / 2, -len / 2 + 3, 0, -H, 0).receiveShadow = true;
  plane(s, M(backCol ?? wallCol, { r: 0.9 }), w, h, 0, h / 2, -len, 0, 0, 0).receiveShadow = true;
  plane(s, M(wallCol, { r: 0.9 }), w, h, 0, h / 2, 3, 0, PI, 0);
  plane(s, M(ceilCol, { r: 0.9 }), w, len + 6, 0, h, -len / 2 + 3, H, 0, 0);
}
function lamp(s, x, y, z, col = 0xfff0c8, intensity = 6, dist = 12) {
  const l = new THREE.PointLight(col, intensity, dist, 1.6); l.position.set(x, y, z); s.add(l);
  sph(s, M(col, { e: col, ei: 2 }), 0.07, x, y - 0.05, z); cone(s, M(0x2a2a2a, { r: 0.6, m: 0.5 }), 0.18, 0.14, x, y + 0.02, z, 0, 0, 0, 14);
  return l;
}
function bunting(s, x0, x1, y, z, sag = 0.5) {
  const cols = [0xe4473b, 0xf2b632, 0x3b7de4, 0x2fb36a, 0xffffff];
  const n = Math.max(4, Math.round((x1 - x0) / 0.5));
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), x = lerp(x0, x1, t), yy = y - Math.sin(t * PI) * sag;
    shape(s, M(cols[i % 5], { ds: true }), [[-0.15, 0], [0.15, 0], [0, -0.3]], 0.005, x, yy, z);
  }
  cyl(s, M(0x444444), 0.006, 0.006, x1 - x0, (x0 + x1) / 2, y - sag * 0.6, z, 0, 0, H, 3);
}
function stringLights(s, x0, x1, y, z, sag = 0.4) {
  const n = Math.max(5, Math.round((x1 - x0) / 0.8)), cols = [0xffe08a, 0xff8a6a, 0x8ae0ff, 0xa0ff8a];
  for (let i = 0; i < n; i++) { const t = i / (n - 1); sph(s, M(cols[i % 4], { e: cols[i % 4], ei: 2 }), 0.06, lerp(x0, x1, t), y - Math.sin(t * PI) * sag, z, 1, 1, 1, 6); }
}
function crate(s, x, z, sc = 0.6, y = 0) { box(s, wood(0xb08850), sc, sc, sc, x, y + sc / 2, z, 0, R(-0.3, 0.3), 0); }
function barrel(s, x, z, col = 0x8a5a2a) { cyl(s, wood(col), 0.32, 0.32, 0.9, x, 0.45, z, 0, 0, 0, 12); for (const y of [0.15, 0.75]) tor(s, metal(0x333333, 0.5), 0.325, 0.015, x, y, z, H, 0, 0); }
function hay(s, x, z, rot = 0) { box(s, M(0xe0c060, { r: 1 }), 1.1, 0.5, 0.6, x, 0.25, z, 0, rot, 0); }
function stall(s, x, z, w, col1, col2) {
  box(s, wood(0xf2efe6), w, 1.0, 0.6, x, 0.5, z);
  for (const sx of [-1, 1]) box(s, wood(0xf2efe6), 0.1, 2.6, 0.1, x + sx * (w / 2 - 0.05), 1.3, z);
  for (let i = 0; i < 8; i++) box(s, M(i % 2 ? col1 : col2, { r: 0.8 }), w / 8, 0.05, 1.2, x - w / 2 + w / 16 + i * w / 8, 2.6, z - 0.2, -0.25, 0, 0);
}
function crowdBack(s, n, z0, z1, x0 = -8, x1 = 8) {
  for (let i = 0; i < n; i++) { const p = buildPerson({ face: true }); p.position.set(R(x0, x1), 0, R(z0, z1)); p.scale.setScalar(R(0.9, 1.08)); p.userData.idle = R(0, 9); s.add(p); s.userData.crowd = (s.userData.crowd || []).concat(p); }
}
function torii(s, z, x = 0) {
  const r = M(0xc8322a, { r: 0.6 });
  for (const sx of [-1, 1]) cyl(s, r, 0.2, 0.22, 5, x + sx * 2.2, 2.5, z, 0, 0, 0, 10);
  box(s, M(0x222222), 6.4, 0.35, 0.5, x, 5.1, z); box(s, r, 5.4, 0.3, 0.4, x, 4.3, z);
}
function lantern(s, x, y, z, col = 0xff5a3a) { cyl(s, M(col, { e: col, ei: 0.9, r: 0.8 }), 0.18, 0.18, 0.4, x, y, z, 0, 0, 0, 10); cyl(s, M(0x222222), 0.12, 0.12, 0.05, x, y + 0.22, z); }
function snowman(s, x, z, sc = 1) { const m = M(0xffffff, { r: 0.9 }); sph(s, m, 0.4 * sc, x, 0.35 * sc, z); sph(s, m, 0.3 * sc, x, 0.9 * sc, z); sph(s, m, 0.2 * sc, x, 1.3 * sc, z); }
function grave(s, x, z) { const g = box(s, M(0x8a8a90, { r: 1 }), 0.5, 0.8, 0.15, x, 0.35, z, R(-0.15, 0.1), R(-0.2, 0.2), R(-0.1, 0.1)); sph(s, M(0x8a8a90, { r: 1 }), 0.25, x, 0.75, z, 1, 1, 0.3); return g; }
function tent(s, x, z, sc, c1, c2) {
  for (let i = 0; i < 12; i++) { const m = cone(s, M(i % 2 ? c1 : c2, { r: 0.8 }), 3 * sc, 3 * sc, x, 3.3 * sc, z, 0, (i / 12) * PI * 2, 0, 12); m.scale.set(1, 1, 1); }
  cyl(s, M(i2(c1)), 3 * sc, 3 * sc, 2 * sc, x, 1 * sc, z, 0, 0, 0, 24);
}
const i2 = c => c;
function post(s, x, z, h = 1.2, r = 0.07, col = 0x8a6a42) { return cyl(s, wood(col), r, r * 1.1, h, x, h / 2, z, 0, 0, 0, 8); }
function clouds(s, n = 8, y = 30) {
  for (let i = 0; i < n; i++) {
    const x = R(-120, 120), z = R(-200, -60), c = M(0xffffff, { r: 1, flat: true });
    for (let k = 0; k < 4; k++) sph(s, c, R(3, 6), x + k * 4 - 6, y + R(-1, 2), z, 1.4, 0.7, 1, 7).castShadow = false;
  }
}
function windowGlow(s, x, y, z, w, h, col = 0xffd890) { box(s, M(col, { e: col, ei: 1.2 }), w, h, 0.05, x, y, z); }

// ---------- targets helpers ----------
const spread = (n, w) => Array.from({ length: n }, (_, i) => n === 1 ? 0 : -w / 2 + (w * i) / (n - 1));
function on(t, x, y, z, s = 1) { t.holder.position.set(x, y, z); t.root.scale.setScalar(s); return t; }

// d: 0..1 difficulty inside the location. Each spec returns { targets:[], goal, throws, extra:{} }
// Motion: { type: slide|bob|swing|spin|popup|conveyor|sway, amp, speed }

export const LOCS = [
  {
    id: 'pub', name: 'The Dartboard', place: 'Pub wall', emoji: '🎯', dist: [2.4, 4.5], fov: 50,
    sky: [0x2a1c14, 0x2a1c14], light: 'indoor', ambient: 0.7,
    build(s, L) {
      room(s, 6, 3.2, L.dist + 0.2, 0x7a2e22, groundTex('planks', 0x6a4426, 0x4a2a16, 6), 0x2a1e18, 0x3a5a3a);
      for (let x = -3; x <= 3; x += 1.2) box(s, wood(0x4a2a16), 0.12, 0.12, L.dist + 6, x, 3.1, -L.dist / 2 + 3);
      const bar = new THREE.Group(); bar.position.set(-2.4, 0, -L.dist * 0.4); s.add(bar);
      box(bar, wood(0x5a3218), 0.8, 1.1, 3, 0, 0.55, 0); box(bar, wood(0x7a4a28), 1, 0.08, 3.1, 0, 1.12, 0);
      for (let i = 0; i < 5; i++) lathe(bar, glass([0x8a3a1a, 0x2a6a2a, 0xd0a030][i % 3], 0.8), [[0, 0], [0.04, 0], [0.04, 0.2], [0.015, 0.28], [0, 0.3]], -0.3 + (i % 2) * 0.2, 1.16, -1.2 + i * 0.5, 10);
      lamp(s, 0, 3.0, -L.dist + 1.2, 0xffd8a0, 8, 6); lamp(s, 0, 3.0, -0.5, 0xffd8a0, 4, 6);
      // chalk scoreboard + window
      box(s, M(0x1d2a22), 0.9, 0.6, 0.03, 1.6, 1.8, -L.dist + 0.02); box(s, wood(0x5a3218), 1, 0.7, 0.02, 1.6, 1.8, -L.dist + 0.01);
      windowGlow(s, -1.9, 1.9, -L.dist + 0.02, 0.9, 1.1, 0x9ad0ff);
      box(s, wood(0x3a2414), 6, 1, 0.05, 0, 0.5, -L.dist + 0.03);
      L.crowdBack && crowdBack(s, 0, 0, 0);
    },
    level(d) {
      const b = makeBoard('dart', 0.225); on(b, 0, 1.73, -this.distAt(d) + 0.02);
      if (d > 0.6) b.motion = { type: 'slide', amp: 0.25 * (d - 0.5), speed: 1 };
      return { targets: [b], goal: { type: 'score', n: Math.round(lerp(120, 220, d)) }, throws: 3 + (d > 0.5 ? 1 : 0), backdrop: b };
    },
  },
  {
    id: 'archery', name: 'Archery Target', place: 'Grassy archery range', emoji: '🏹', dist: [6, 20],
    sky: [0x4a90d8, 0xcfe8f5], sun: V(0.4, 0.7, -0.6),
    build(s, L) {
      ground(s, 'grass', 0x5aa83c, 0x2f7a24);
      for (let i = 0; i < 4; i++) box(s, M(0xf4f4f4), 0.08, 0.01, L.dist + 10, -4 + i * 2.7, 0.005, -L.dist / 2);
      for (let i = 0; i < 18; i++) tree(s, R(-30, 30), -L.dist - R(6, 30), R(0.9, 1.5));
      for (let i = 0; i < 10; i++) tree(s, (i % 2 ? 1 : -1) * R(9, 16), -R(0, L.dist + 5), R(0.9, 1.4));
      hills(s, 0x6aa84a); clouds(s);
      for (const x of [-4.5, 4.5]) { const b = makeBoard('archery', 0.6); b.holder.position.set(x, 1.2, -L.dist - 0.5); s.add(b.holder); }
      for (let x = -6; x <= 6; x += 3) box(s, wood(0xf2f2f2), 0.08, 0.6, 0.08, x, 0.3, -1);
    },
    level(d) {
      const b = makeBoard('archery', lerp(0.6, 0.45, d)); on(b, d > 0.7 ? R(-1.5, 1.5) : 0, 1.25, -this.distAt(d));
      if (d > 0.5) b.motion = { type: 'slide', amp: lerp(0.4, 1.5, d), speed: lerp(0.5, 1, d) };
      return { targets: [b], goal: { type: 'score', n: Math.round(lerp(100, 160, d)) }, throws: 3, wind: d > 0.75 ? 1 : 0 };
    },
  },
  {
    id: 'range', name: 'Paper Targets', place: 'Indoor shooting range', emoji: '📄', dist: [5, 14], fov: 46,
    sky: [0x1a1c20, 0x1a1c20], light: 'indoor', ambient: 0.8,
    build(s, L) {
      room(s, 7, 3.2, L.dist + 2, 0x5a6068, groundTex('tiles', 0x5a5a5c, 0x3a3a3c, 12), 0x2a2c30, 0x3a3e44);
      for (let x = -3; x <= 3; x += 1.75) { box(s, M(0x2a2c30), 0.08, 2.4, 1.2, x, 1.2, -0.2); }
      box(s, M(0x3a3c40), 7, 0.9, 0.4, 0, 0.45, -0.6); box(s, M(0x55585c), 7, 0.05, 0.5, 0, 0.92, -0.6);
      for (let z = -2; z > -L.dist - 2; z -= 4) { lamp(s, 0, 3.0, z, 0xe8f0ff, 5, 9); }
      for (let x = -2.6; x <= 2.6; x += 1.75) cyl(s, metal(0x777777), 0.01, 0.01, L.dist + 2, x, 3.1, -L.dist / 2, H, 0, 0, 4);
      for (let i = 0; i < 8; i++) box(s, M(0x2a2a2a, { r: 1 }), 0.9, 2.4, 0.1, -3 + i * 0.9, 1.2, -L.dist - 1.9, 0, 0, 0);
    },
    level(d) {
      const n = d > 0.45 ? 2 : 1, out = [];
      for (const x of spread(n, 2.6)) {
        const b = makeBoard('paper', lerp(0.38, 0.3, d)); on(b, x, 1.6, -this.distAt(d) + R(-0.5, 0.5) * (n - 1));
        b.motion = { type: 'sway', amp: lerp(0.05, 0.3, d), speed: R(0.8, 1.4) };
        out.push(b);
      }
      return { targets: out, goal: { type: 'score', n: Math.round(lerp(90, 150, d) * (n === 2 ? 1.3 : 1)) }, throws: 3 + n - 1 };
    },
  },
  {
    id: 'fair', name: 'Tin Can Alley', place: 'Fairground stall', emoji: '🥫', dist: [3.5, 9],
    sky: [0x241a4a, 0xe07a5a], sun: V(-0.6, 0.15, -0.8), sunCol: 0xffb070, light: 'dusk',
    build(s, L) {
      ground(s, 'dirt', 0x8a6a4a, 0x5a4a32);
      const z = -L.dist;
      stall(s, 0, z - 0.2, 3.4, 0xe4473b, 0xffffff);
      box(s, wood(0x2a3a7a), 3.4, 2.4, 0.1, 0, 1.4, z - 0.6);
      stringLights(s, -1.7, 1.7, 2.6, z + 0.12, 0.2);
      stall(s, -5, z - 1, 3, 0x3b7de4, 0xffffff); stall(s, 5, z - 1.5, 3, 0x2fb36a, 0xffd23b);
      for (const [x, sc] of [[-12, 1.2], [12, 1]]) tent(s, x, z - 8, sc, 0xe4473b, 0xffffff);
      // ferris wheel
      const fw = new THREE.Group(); fw.position.set(-10, 10, z - 30); s.add(fw); s.userData.spin = fw;
      tor(fw, M(0xffffff, { e: 0xffd0e0, ei: 0.4 }), 8, 0.15, 0, 0, 0, 0, 0, 0, PI * 2, 40);
      for (let i = 0; i < 12; i++) { box(fw, M(0xffffff), 0.12, 16, 0.12, 0, 0, 0, 0, 0, i * PI / 12); sph(fw, M([0xe4473b, 0x3b7de4, 0xf2b632][i % 3], { e: 0xffffaa, ei: 0.2 }), 0.6, Math.cos(i * PI / 6) * 8, Math.sin(i * PI / 6) * 8, 0); }
      for (const sx of [-1, 1]) cyl(s, M(0xdddddd), 0.2, 0.2, 14, -10 + sx * 3, 5, z - 30, 0, 0, sx * 0.22);
      crowdBack(s, 6, z - 4, z - 10, -9, 9);
    },
    level(d) {
      const rows = d < 0.3 ? 2 : d < 0.7 ? 3 : 4, out = [], z = -this.distAt(d), cols = [0xd8322a, 0x2a6ad8, 0x2fa84a, 0xf2b632];
      const shelf = makeObstacle(g => box(g, wood(0xc8a070), 1.4, 0.06, 0.4, 0, 0, 0), [{ type: 'box', c: V(0, 0, 0), h: V(0.7, 0.03, 0.2) }]);
      on(shelf, 0, 1.0, z); out.push(shelf);
      const grid = [];
      for (let r = 0; r < rows; r++) {
        const n = rows - r; grid.push([]);
        for (let i = 0; i < n; i++) {
          const c = makeThing('can', 'knock', { need: 1, fly: true, mat: 'metal' }, cols[(r + i) % 4]);
          on(c, (i - (n - 1) / 2) * 0.1, 1.03 + r * 0.132, z); out.push(c); grid[r].push(c);
        }
      }
      for (let r = 1; r < rows; r++) grid[r].forEach((c, i) => { c.restsOn = [grid[r - 1][i], grid[r - 1][i + 1]]; });
      if (d > 0.6) out.push(...crossingCrowd(z * 0.5, 2 + Math.round(d * 2)));
      return { targets: out, goal: { type: 'clear' }, throws: Math.ceil(rows * 0.9) + 2 };
    },
  },
  {
    id: 'garden', name: 'Bottles on a Fence', place: 'Back garden', emoji: '🍾', dist: [4, 11],
    sky: [0x5aa0e0, 0xd8ecf5], sun: V(-0.4, 0.8, -0.3),
    build(s, L) {
      ground(s, 'grass', 0x6ab04a, 0x3a8a2a);
      const z = -L.dist - 0.15;
      fence(s, -6, 6, z, 1.1, 0x9a7048, false);
      for (let x = -6; x <= 6; x += 0.25) box(s, wood(0x8a6038), 0.22, 1.6, 0.03, x, 0.8, z - 0.12);
      for (let i = 0; i < 6; i++) tree(s, R(-12, 12), z - R(4, 10), R(1, 1.4));
      building(s, -9, -L.dist / 2, 5, 5, 6, 0xe8d8c0, 0xa8d0f0, 0xa04a3a);
      building(s, 0, z - 16, 10, 6, 6, 0xd0b8a0, 0xa8d0f0, 0x7a3a2a);
      for (let i = 0; i < 6; i++) bush(s, R(-5, 5), z + 0.5, R(0.6, 1), 0x4a9a3a);
      // flower beds
      for (let i = 0; i < 26; i++) sph(s, M([0xff5a7a, 0xffd23b, 0xffffff, 0xb45aff][i % 4]), 0.06, R(-5.5, 5.5), 0.25, z + R(0.3, 1), 1, 1, 1, 6);
      clouds(s);
    },
    level(d) {
      const n = Math.round(lerp(3, 6, d)), z = -this.distAt(d), out = [];
      const cols = [0x2f8a4a, 0x8a4a1a, 0x3a6ad0, 0x2f8a4a];
      spread(n, Math.min(4.5, n * 0.65)).forEach((x, i) => { const b = makeThing('bottle', 'break', { mat: 'glass' }, cols[i % 4]); on(b, x + R(-0.08, 0.08), 1.16, z - 0.15, lerp(1.1, 0.85, d)); out.push(b); });
      if (d > 0.7) out.forEach((b, i) => { if (i % 2) b.motion = { type: 'popup', amp: 0.4, speed: 0.8 }; });
      return { targets: out, goal: { type: 'clear' }, throws: n + 2, wind: d > 0.5 ? 0.6 : 0 };
    },
  },
  {
    id: 'farm', name: 'Watermelon Smash', place: 'Farm', emoji: '🍉', dist: [5, 14],
    sky: [0x6ab0f0, 0xf0f0d0], sun: V(0.5, 0.6, -0.5),
    build(s, L) {
      ground(s, 'dirt', 0x9a7a4a, 0x6a5a2a);
      for (let r = 0; r < 14; r++) for (let i = 0; i < 30; i++) cone(s, M(0xe0c040, { r: 1 }), 0.12, 0.9, -40 + r * 6 + R(-0.2, 0.2), 0.45, -L.dist - 12 - i * 2.5, 0, 0, 0, 4);
      // barn
      const bz = -L.dist - 10;
      box(s, M(0xb8322a, { r: 0.9 }), 8, 5, 6, 12, 2.5, bz); cone(s, M(0x5a2a1a, { flat: true }), 6, 3, 12, 6.5, bz, 0, PI / 4, 0, 4).scale.set(1, 1, 0.8);
      box(s, wood(0xffffff), 2.4, 3, 0.1, 12, 1.5, bz + 3.02); box(s, M(0x6a1a12), 2, 2.6, 0.05, 12, 1.4, bz + 3.08);
      // silo
      cyl(s, metal(0xb0b8c0, 0.5), 2, 2, 10, 18, 5, bz - 3, 0, 0, 0, 20); sph(s, metal(0xb0b8c0, 0.5), 2, 18, 10, bz - 3);
      fence(s, -10, 10, -L.dist - 2, 1.1, 0xf2efe6);
      for (let i = 0; i < 5; i++) hay(s, R(-8, -3), -L.dist - R(-1, 3), R(0, 3));
      hills(s, 0x7ab04a); clouds(s);
      // windmill
      const wm = new THREE.Group(); wm.position.set(-14, 7, bz - 10); s.add(wm); s.userData.spin = wm;
      for (let i = 0; i < 4; i++) { const a = i * H, b = box(wm, wood(0xf2efe6), 0.6, 6, 0.08, Math.sin(a) * 3, Math.cos(a) * 3, 0.9); b.rotation.z = -a; }
      cyl(s, wood(0xd8d0c0), 1.2, 2, 9, -14, 2.5, bz - 11, 0, 0, 0, 8);
    },
    level(d) {
      const n = Math.round(lerp(2, 5, d)), z = -this.distAt(d), out = [];
      spread(n, Math.min(5, n * 1.1)).forEach((x, i) => {
        const p = makeObstacle(g => cyl(g, wood(0x8a6a42), 0.08, 0.09, 1, 0, 0.5, 0, 0, 0, 0, 8), [{ type: 'box', c: V(0, 0.5, 0), h: V(0.08, 0.5, 0.08), round: 'y' }]);
        const px = x, pz = z + (i % 2) * R(-1.5, 0) * d; on(p, px, 0, pz); out.push(p);
        const m = makeThing('melon', 'break', { mat: 'fruit', sliceBonus: true }); on(m, px, 1.0, pz, lerp(1, 0.75, d)); out.push(m);
      });
      return { targets: out, goal: { type: 'clear' }, throws: n + 2 };
    },
  },
  {
    id: 'lumber', name: 'Log Target', place: 'Lumberjack camp', emoji: '🪵', dist: [4, 12],
    sky: [0x7ab8e0, 0xe0eef0], sun: V(0.3, 0.7, -0.5),
    build(s, L) {
      ground(s, 'dirt', 0x7a6a42, 0x4a5a2a);
      for (let i = 0; i < 40; i++) tree(s, (i % 2 ? 1 : -1) * R(5, 30), -R(-2, L.dist + 30), R(1, 1.8), 'pine');
      for (let i = 0; i < 8; i++) cyl(s, wood(0x8a5a32), 0.3, 0.3, 4, -4 + R(-0.5, 0.5), 0.3 + (i % 3) * 0.55, -L.dist / 2 - 1 + (i / 3 | 0) * 0.6, 0, 0, H, 10);
      for (let i = 0; i < 4; i++) cyl(s, wood(0x9a6a3a), 0.35, 0.35, 0.6, R(3, 5), 0.3, -R(1, L.dist), 0, 0, 0, 12);
      // cabin
      const z = -L.dist - 6;
      for (let y = 0; y < 8; y++) cyl(s, wood(0x7a4a28), 0.2, 0.2, 6, 0, 0.2 + y * 0.38, z, 0, 0, H, 8);
      box(s, wood(0x6a4024), 6.4, 0.2, 4.5, 0, 3.5, z, 0.25, 0, 0); windowGlow(s, 1.5, 1.5, z + 0.25, 0.8, 0.7);
      box(s, wood(0x4a2a14), 1, 1.9, 0.1, -1.2, 0.95, z + 0.22);
      mountains(s, 0x6a8aa0);
      // campfire
      for (let i = 0; i < 6; i++) cyl(s, wood(0x5a3a1a), 0.05, 0.05, 0.6, -3 + Math.cos(i) * 0.2, 0.1, -3 + Math.sin(i) * 0.2, 0.3, i, H);
      cone(s, M(0xff8a2a, { e: 0xff6a1a, ei: 2 }), 0.25, 0.6, -3, 0.35, -3); lamp(s, -3, 0.8, -3, 0xff8a3a, 4, 6);
    },
    level(d) {
      const b = makeBoard('log', lerp(0.45, 0.32, d)); on(b, 0, 1.4, -this.distAt(d));
      const st = makeObstacle(g => { cyl(g, wood(0x6b4423), 0.12, 0.14, 1.4, 0, -0.7, 0.2, 0, 0, 0, 8); box(g, wood(0x6b4423), 0.6, 0.12, 0.12, 0, -1.35, 0.3); }, []);
      st.holder.position.copy(b.holder.position);
      if (d > 0.6) { b.motion = { type: 'slide', amp: lerp(0.3, 1.1, d), speed: 0.8 }; st.motion = b.motion; st.t = b.t; }
      return { targets: [b, st], goal: { type: 'score', n: Math.round(lerp(110, 170, d)) }, throws: 3 };
    },
  },
  {
    id: 'yard', name: 'Knock-Down Dummies', place: 'Training yard', emoji: '🥋', dist: [5, 14],
    sky: [0x8ab0d0, 0xe8e0d0], sun: V(-0.5, 0.55, -0.4),
    build(s, L) {
      ground(s, 'sand', 0xc8b088, 0x9a8a6a);
      const z = -L.dist - 4;
      for (let x = -12; x <= 12; x += 2) { box(s, M(0x9a8a7a, { r: 1 }), 2, 3.2, 0.6, x, 1.6, z, 0, 0, 0); box(s, M(0x8a7a6a, { r: 1 }), 0.6, 0.5, 0.7, x + 0.5, 3.4, z); }
      for (const x of [-7, 7]) { box(s, M(0x8a7a6a), 3, 6, 3, x, 3, z - 1); box(s, M(0x7a6a5a), 3.4, 0.5, 3.4, x, 6.2, z - 1); }
      for (let i = 0; i < 6; i++) { const f = new THREE.Group(); s.add(f); cyl(f, wood(0x5a3a1a), 0.04, 0.04, 3, -8 + i * 3.2, 1.5, z + 0.8); shape(f, M(i % 2 ? 0xc8322a : 0x2a4ac8, { ds: true }), [[0, 0], [0.8, -0.2], [0, -0.5]], 0.01, -8 + i * 3.2, 2.9, z + 0.8, 0, 0, 0); }
      for (let i = 0; i < 4; i++) barrel(s, R(-6, -4), -R(2, L.dist), 0x7a5030);
      for (let i = 0; i < 6; i++) { const d = makeDummy(i % 2 ? 'dummy' : 'flat'); d.holder.position.set(R(-9, 9), 0, z + 1.5); d.holder.rotation.y = R(-0.4, 0.4); s.add(d.holder); }
      mountains(s, 0x8a9aaa, 170, false);
    },
    level(d) {
      const n = Math.round(lerp(1, 4, d)), z = -this.distAt(d), out = [];
      spread(n, Math.min(5, n * 1.4)).forEach((x, i) => {
        const t = makeDummy(i % 2 ? 'dummy' : 'flat'); t.need = d > 0.5 ? 2 : 1; on(t, x, 0, z - (i % 2) * 2 * d, lerp(1, 0.8, d));
        if (d > 0.5 && i % 2 === 0) t.motion = { type: 'slide', amp: 0.8, speed: R(0.6, 1) };
        out.push(t);
      });
      return { targets: out, goal: { type: 'clear' }, throws: n + 2 };
    },
  },
  {
    id: 'carnival', name: 'Balloon Pop', place: 'Carnival', emoji: '🎈', dist: [5, 13],
    sky: [0x0e1030, 0x4a2a6a], sun: V(0.3, 0.5, -0.8), light: 'night', stars: true,
    build(s, L) {
      ground(s, 'dirt', 0x6a5a4a, 0x3a3a3a);
      const z = -L.dist - 1;
      box(s, wood(0x2a1a4a), 6, 3, 0.2, 0, 1.5, z);
      for (let i = 0; i < 40; i++) sph(s, M(0xffe08a, { e: 0xffe08a, ei: 2 }), 0.05, -3 + (i % 20) * 0.32, i < 20 ? 3 : 0.02, z + 0.12, 1, 1, 1, 6);
      stall(s, -5, z - 1, 3, 0xff4aa0, 0xffffff); stall(s, 5, z - 1, 3, 0x4ad0ff, 0xffffff);
      for (let x = -4; x <= 4; x += 4) stringLights(s, x - 2, x + 2, 4, -L.dist / 2, 0.3);
      lamp(s, 0, 3.5, z + 2, 0xffd0f0, 10, 10); lamp(s, -5, 3, z, 0xff80c0, 5, 8); lamp(s, 5, 3, z, 0x80d0ff, 5, 8);
      tent(s, -10, z - 8, 1.4, 0xff4aa0, 0xffffff); tent(s, 10, z - 9, 1.2, 0x4a6aff, 0xffe04a);
      // carousel
      const c = new THREE.Group(); c.position.set(0, 0, z - 14); s.add(c); s.userData.spinY = c;
      cyl(c, M(0xffe08a, { e: 0xffd080, ei: 0.3 }), 4, 4, 0.4, 0, 0.2, 0, 0, 0, 0, 24); cone(c, M(0xff4a6a), 4.5, 2, 0, 4.5, 0, 0, 0, 0, 16);
      for (let i = 0; i < 8; i++) { const a = i * PI / 4; cyl(c, metal(0xf0d080, 0.3), 0.04, 0.04, 3.4, Math.cos(a) * 3, 2, Math.sin(a) * 3); box(c, M([0xffffff, 0x8a5a3a][i % 2]), 0.3, 0.5, 0.9, Math.cos(a) * 3, 1.3, Math.sin(a) * 3, 0, -a, 0); }
      crowdBack(s, 8, z - 3, z - 10, -9, 9);
    },
    level(d) {
      const n = Math.round(lerp(4, 8, d)), z = -this.distAt(d), out = [];
      for (let i = 0; i < n; i++) {
        const b = makeThing('balloon', 'break', { mat: 'soft' }); on(b, -2.4 + (i % 6) * 0.95 + R(-0.15, 0.15), 1.4 + (i / 6 | 0) * 0.9 + R(-0.2, 0.2), z + 0.1, lerp(1, 0.75, d));
        b.motion = { type: 'bob', amp: lerp(0.05, 0.35, d), speed: R(0.8, 1.6) }; out.push(b);
      }
      if (d > 0.45) out.push(...crossingCrowd(z * 0.55, 2 + Math.round(d * 3)));
      return { targets: out, goal: { type: 'clear' }, throws: n + 2 };
    },
  },
  {
    id: 'gallery', name: 'Clay Ducks', place: 'Shooting gallery', emoji: '🦆', dist: [4, 10],
    sky: [0x1a0e0a, 0x1a0e0a], light: 'indoor', ambient: 0.5,
    build(s, L) {
      room(s, 7, 3.6, L.dist + 1.5, 0x8a2a2a, groundTex('planks', 0x6a3a1a, 0x3a1a0a, 8), 0x2a1410, 0x1a3a7a);
      const z = -L.dist - 1.4;
      for (let i = 0; i < 3; i++) box(s, M([0x3a8ad8, 0x2a6ab8, 0x1a4a98][i]), 7, 0.25, 0.15, 0, 0.6 + i * 0.25, z + 0.8, 0, 0, 0);
      for (let i = 0; i < 14; i++) sph(s, M(0x2a6ab8), 0.25, -3.5 + i * 0.55, 1.4, z + 0.85, 1, 0.6, 0.5, 8);
      for (let i = 0; i < 12; i++) sph(s, M(0xfff0b0, { e: 0xffd080, ei: 2 }), 0.06, -3.3 + i * 0.6, 3.3, z + 1.3, 1, 1, 1, 6);
      for (let i = 0; i < 8; i++) box(s, M(i % 2 ? 0xd8322a : 0xffffff), 7 / 8, 0.6, 0.05, -3.5 + 7 / 16 + i * 7 / 8, 3.3, z + 1.4);
      for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) shape(s, M(0xf2b632, { e: 0xf2b632, ei: 0.3 }), Array.from({ length: 10 }, (_, k) => { const a = k * PI / 5 - H, r = k % 2 ? 0.08 : 0.2; return [Math.cos(a) * r, Math.sin(a) * r]; }), 0.02, sx * 2.8, 2 + i * 0.4, z + 0.1);
      lamp(s, 0, 3.2, z + 2.5, 0xffe0b0, 12, 8); lamp(s, 0, 3.2, -1, 0xffe0b0, 3, 6);
      box(s, wood(0x5a3218), 7, 1, 0.5, 0, 0.5, -0.8); box(s, M(0xd8322a), 7, 0.08, 0.55, 0, 1.02, -0.8);
    },
    level(d) {
      const rows = d < 0.4 ? 1 : 2, n = Math.round(lerp(4, 7, d)), z = -this.distAt(d), out = [];
      for (let r = 0; r < rows; r++) for (let i = 0; i < Math.ceil(n / rows); i++) {
        const b = makeThing('duck', 'break', { mat: 'soft' }); on(b, -3 + i * (6 / Math.ceil(n / rows)), 1.1 + r * 0.6, z - 0.3 * r, lerp(1.2, 0.9, d));
        b.motion = { type: 'conveyor', amp: 3.4, speed: lerp(0.5, 1.4, d) * (r % 2 ? -1 : 1) };
        if (r % 2) b.root.rotation.y = PI; out.push(b);
      }
      return { targets: out, goal: { type: 'clear' }, throws: out.length + 3 };
    },
  },
  {
    id: 'halloween', name: 'Pumpkin Patch', place: 'Halloween patch', emoji: '🎃', dist: [5, 15],
    sky: [0x0a0a22, 0x3a1a3a], sun: V(-0.3, 0.4, -0.8), sunCol: 0xd0e0ff, light: 'night', stars: true,
    build(s, L) {
      ground(s, 'dirt', 0x3a3022, 0x1a1a10);
      sph(s, M(0xfff8e0, { e: 0xfff8e0, ei: 1.5 }), 8, -40, 50, -180);
      for (let i = 0; i < 12; i++) tree(s, R(-25, 25), -L.dist - R(3, 25), R(1.2, 2), 'dead');
      for (let i = 0; i < 10; i++) grave(s, R(-8, 8), -L.dist - R(1.5, 6));
      fence(s, -10, 10, -L.dist - 7, 1.2, 0x2a2a2a, false);
      for (let i = 0; i < 18; i++) { const g = new THREE.Group(); MODELS.pumpkin(g); g.position.set(R(-10, 10), 0, -R(1, L.dist + 6)); g.scale.setScalar(R(0.6, 1.4)); g.rotation.y = R(-1, 1) + PI; s.add(g); }
      // haunted house
      const z = -L.dist - 24;
      box(s, M(0x2a2232, { r: 1 }), 10, 8, 6, 0, 4, z); cone(s, M(0x1a1420, { flat: true }), 8, 5, 0, 10.5, z, 0, PI / 4, 0, 4);
      box(s, M(0x2a2232), 2.5, 13, 2.5, 4, 6.5, z + 1); cone(s, M(0x1a1420, { flat: true }), 2.2, 4, 4, 15, z + 1, 0, PI / 4, 0, 4);
      for (const [x, y] of [[-3, 2], [-1, 5], [2, 2], [4, 9], [-3, 5]]) windowGlow(s, x, y, z + 3.02, 0.9, 1.2, 0xffa040);
      lamp(s, 0, 4, -L.dist - 2, 0xff8a3a, 8, 12); lamp(s, 0, 4, -2, 0x8a7aff, 4, 10);
    },
    level(d) {
      const n = Math.round(lerp(3, 6, d)), z = -this.distAt(d), out = [];
      for (let i = 0; i < n; i++) {
        const onHay = i % 2 === 0;
        const x = -2.5 + (5 / Math.max(1, n - 1)) * i, zz = z - (i % 3) * 1.2 * d;
        if (onHay) { const h = makeObstacle(g => box(g, M(0xc8a040, { r: 1 }), 0.9, 0.5, 0.6, 0, 0.25, 0), [{ type: 'box', c: V(0, 0.25, 0), h: V(0.45, 0.25, 0.3) }], 'soft'); on(h, x, 0, zz); out.push(h); }
        const p = makeThing('pumpkin', 'break', { mat: 'fruit' }); on(p, x, onHay ? 0.5 : 0, zz, lerp(1.2, 0.8, d)); p.root.rotation.y = PI; out.push(p);
        if (d > 0.6 && i % 2) p.motion = { type: 'popup', amp: 0.6, speed: 0.7 };
      }
      return { targets: out, goal: { type: 'clear' }, throws: n + 2, fog: 0.6 };
    },
  },
  {
    id: 'beach', name: 'Coconut Shy', place: 'Beach', emoji: '🥥', dist: [5, 13],
    sky: [0x2a9ae8, 0xd8f4ff], sun: V(0.5, 0.5, -0.7),
    build(s, L) {
      ground(s, 'sand', 0xf0d8a0, 0xd8b878);
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), M(0x1a8ad0, { r: 0.15, m: 0.2 })); sea.rotation.x = -H; sea.position.set(0, 0.05, -L.dist - 108); s.add(sea);
      const foam = new THREE.Mesh(new THREE.PlaneGeometry(400, 1.2), M(0xffffff, { r: 0.6 })); foam.rotation.x = -H; foam.position.set(0, 0.06, -L.dist - 8); s.add(foam);
      for (let i = 0; i < 8; i++) tree(s, (i % 2 ? 1 : -1) * R(5, 14), -R(0, L.dist + 4), R(0.9, 1.3), 'palm');
      // beach hut, umbrellas
      box(s, wood(0x3ab0c8), 3, 2.5, 2.5, 8, 1.25, -L.dist + 1); cone(s, M(0xe0c070, { flat: true }), 2.6, 1.4, 8, 3.2, -L.dist + 1, 0, PI / 4, 0, 4);
      for (const [x, z, c] of [[-6, -3, 0xe4473b], [-4, -L.dist + 2, 0xf2b632], [5, -L.dist / 2, 0x3b7de4]]) { cyl(s, M(0xffffff), 0.03, 0.03, 2.4, x, 1.2, z); cone(s, M(c, { ds: true }), 1.3, 0.5, x, 2.4, z, 0, 0, 0, 10); }
      // shy stall
      const z = -L.dist - 0.6; box(s, wood(0xd8c098), 4, 0.1, 1, 0, 0.05, z); box(s, M(0xe4473b), 4, 2.4, 0.08, 0, 1.2, z - 0.5);
      for (let i = 0; i < 5; i++) box(s, M(i % 2 ? 0xffffff : 0xe4473b), 0.8, 0.3, 1.2, -1.6 + i * 0.8, 2.6, z, -0.2, 0, 0);
      for (const sx of [-2, 2]) box(s, wood(0xd8c098), 0.1, 2.7, 0.1, sx, 1.35, z + 0.5);
      // island
      sph(s, M(0x3a8a3a, { flat: true }), 14, 60, -6, -160, 1.5, 0.6, 1, 8); clouds(s, 6);
    },
    level(d) {
      const n = Math.round(lerp(3, 5, d)), z = -this.distAt(d), out = [];
      spread(n, Math.min(3.4, n * 0.8)).forEach((x, i) => {
        const cup = makeObstacle(g => { cyl(g, M(0xe4473b), 0.025, 0.025, 1.3, 0, 0.65, 0, 0, 0, 0, 6); lathe(g, M(0xf2efe6), [[0, 0], [0.04, 0], [0.09, 0.08], [0.085, 0.085], [0, 0.03]], 0, 1.3, 0, 12); }, [{ type: 'box', c: V(0, 0.65, 0), h: V(0.03, 0.65, 0.03), round: 'y' }]);
        on(cup, x, 0, z); out.push(cup);
        const c = makeThing('coconut', 'knock', { need: lerp(1.5, 4, d), fly: true, mat: 'wood' }); on(c, x, 1.36, z); out.push(c);
      });
      return { targets: out, goal: { type: 'clear' }, throws: n + 2, wind: d > 0.3 ? 0.8 : 0 };
    },
  },
  {
    id: 'party', name: 'Piñata', place: 'Party garden', emoji: '🪅', dist: [4, 11],
    sky: [0x5ab8f0, 0xffe8f0], sun: V(0.2, 0.7, -0.6),
    build(s, L) {
      ground(s, 'grass', 0x6ab84a, 0x3a9a2a);
      const z = -L.dist;
      tree(s, -2.2, z - 0.3, 1.6); box(s, wood(0x6b4a2e), 3.4, 0.14, 0.14, -0.6, 3.6, z - 0.3);
      for (const x of [-6, 6]) for (let i = 0; i < 3; i++) bunting(s, x - 3, x + 3, 3.2 - i * 0.2, z - 2 - i * 2, 0.4);
      bunting(s, -4, 4, 3.6, z - 1, 0.5);
      box(s, M(0xffffff), 2.4, 0.06, 1, 4, 0.8, z + 2); for (const [x, zz] of [[3, 1.6], [5, 1.6], [3, 2.4], [5, 2.4]]) box(s, M(0xffffff), 0.05, 0.8, 0.05, x, 0.4, z + zz);
      lathe(s, M(0xffb0d0), [[0, 0], [0.35, 0], [0.35, 0.3], [0, 0.3]], 4, 0.83, z + 2, 16); for (let i = 0; i < 5; i++) cyl(s, M(0xffffff, { e: 0xffd080, ei: 0.5 }), 0.01, 0.01, 0.1, 3.8 + i * 0.1, 1.18, z + 2);
      for (let i = 0; i < 10; i++) { const g = new THREE.Group(); MODELS.balloon(g); g.position.set(R(-6, 6), R(2.5, 3.5), z - R(1, 4)); s.add(g); }
      building(s, 0, z - 10, 12, 6, 6, 0xf0e0c8, 0xa8d0f0, 0x8a3a2a); fence(s, -12, 12, z - 5, 1.6, 0xf2efe6); clouds(s);
      crowdBack(s, 5, z - 2, z - 4, -6, 6);
    },
    level(d) {
      const z = -this.distAt(d), n = d > 0.6 ? 2 : 1, out = [];
      for (let i = 0; i < n; i++) {
        const p = makeThing('pinata', 'break', { mat: 'soft', hp: Math.round(lerp(2, 4, d)), pinata: true }); on(p, n === 1 ? 0 : (i ? 1.4 : -1.4), 2.4, z, 1);
        p.root.rotation.y = PI / 2 * (i ? -1 : 1);
        p.motion = { type: 'swing', amp: lerp(0.15, 0.45, d), speed: R(1, 1.5), rope: 1.2 }; out.push(p);
      }
      return { targets: out, goal: { type: 'clear' }, throws: out.reduce((a, p) => a + p.hp, 0) + 3 };
    },
  },
  {
    id: 'snow', name: 'Snowman Heads', place: 'Snowy village', emoji: '⛄', dist: [5, 14],
    sky: [0x9ab8d8, 0xe8f0f8], sun: V(-0.4, 0.4, -0.7), sunCol: 0xffe8d0,
    build(s, L) {
      ground(s, 'snow', 0xf4f8fc, 0xc8d8e8);
      for (let i = 0; i < 30; i++) tree(s, (i % 2 ? 1 : -1) * R(5, 30), -R(0, L.dist + 30), R(1, 1.8), 'snowpine');
      const z = -L.dist - 8;
      for (const [x, c] of [[-9, 0xb84a3a], [-2, 0x4a6ab8], [6, 0x5a8a4a], [12, 0xc8a060]]) {
        box(s, M(c, { r: 0.9 }), 4, 3, 4, x, 1.5, z - R(0, 4)); const r = cone(s, M(0xffffff, { flat: true }), 3.3, 2, x, 4, s.children.at(-1).position.z, 0, PI / 4, 0, 4); windowGlow(s, x - 0.8, 1.5, s.children.at(-2).position.z + 2.02, 0.7, 0.7);
      }
      for (let i = 0; i < 4; i++) snowman(s, R(-8, 8), -L.dist - R(2, 5), R(0.8, 1.2));
      mountains(s, 0xb8c8d8, 160, true); s.userData.snowfall = true;
      lamp(s, -3, 2.5, -L.dist - 2, 0xffd890, 3, 8);
    },
    level(d) {
      const n = Math.round(lerp(2, 4, d)), z = -this.distAt(d), out = [];
      spread(n, Math.min(5, n * 1.5)).forEach((x, i) => {
        const sc = lerp(1, 0.8, d), zz = z - (i % 2) * 1.5 * d;
        const body = makeObstacle(g => { const m = M(0xffffff, { r: 0.9 }); sph(g, m, 0.42, 0, 0.38, 0); sph(g, m, 0.32, 0, 0.98, 0); for (let k = 0; k < 3; k++) sph(g, M(0x222222), 0.03, 0, 0.9 + k * 0.12, 0.31); for (const s2 of [-1, 1]) cyl(g, wood(0x5a3a1a), 0.02, 0.02, 0.6, s2 * 0.45, 1.1, 0, 0, 0, s2 * 1, 5); }, [{ type: 'sphere', c: V(0, 0.38, 0), r: 0.42 }, { type: 'sphere', c: V(0, 0.98, 0), r: 0.32 }], 'soft');
        on(body, x, 0, zz, sc); out.push(body);
        const h = makeThing('snowhead', 'knock', { need: 1, fly: true, mat: 'soft' }); on(h, x, 1.26 * sc, zz, sc); out.push(h);
      });
      return { targets: out, goal: { type: 'clear' }, throws: n + 2, wind: d > 0.4 ? 0.8 : 0 };
    },
  },
  {
    id: 'circus', name: 'Spinning Plates', place: 'Circus ring', emoji: '🍽️', dist: [5, 12],
    sky: [0x1a0a1a, 0x2a0a2a], light: 'indoor', ambient: 0.45,
    build(s, L) {
      ground(s, 'sand', 0xc89a60, 0xa07a48, 120, 30);
      const z = -L.dist;
      tor(s, M(0xd8322a), 7, 0.3, 0, 0.3, z, H, 0, 0, PI * 2, 48);
      // tent walls
      for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; box(s, M(i % 2 ? 0xd8322a : 0xf4f0e8, { r: 0.9 }), 4.4, 14, 0.2, Math.cos(a) * 16, 7, z + Math.sin(a) * 16, 0, -a + H, 0); }
      cyl(s, metal(0xc0c0c0), 0.2, 0.2, 18, 7, 9, z - 6);
      for (let i = 0; i < 4; i++) { const sp = new THREE.SpotLight([0xffe0a0, 0xffa0c0, 0xa0d0ff, 0xffffff][i], 60, 30, 0.35, 0.5, 1.2); sp.position.set(Math.cos(i * 1.6) * 6, 12, z + Math.sin(i * 1.6) * 6); sp.target.position.set(0, 0, z); s.add(sp, sp.target); }
      crowdBack(s, 14, z - 8, z - 11, -10, 10);
      for (let i = 0; i < 3; i++) box(s, wood(0x5a3a2a), 22, 0.5, 1.2, 0, 0.25 + i * 0.6, z - 8.5 - i * 1.2);
      for (let i = 0; i < 6; i++) { const g = new THREE.Group(); MODELS.balloon(g); g.position.set(R(-6, 6), R(5, 9), z - R(2, 6)); s.add(g); }
    },
    level(d) {
      const n = Math.round(lerp(3, 6, d)), z = -this.distAt(d), out = [];
      spread(n, Math.min(5, n * 0.9)).forEach((x, i) => {
        const h = lerp(1.2, 1.9, (i % 3) / 2);
        const st = makeObstacle(g => cyl(g, metal(0xdddddd, 0.3), 0.012, 0.012, h, 0, h / 2, 0, 0, 0, 0, 6), []);
        on(st, x, 0, z); out.push(st);
        const p = makeThing('plate', 'break', { mat: 'glass' }); on(p, x, h, z, lerp(1.2, 0.9, d));
        p.motion = { type: 'wobble', amp: lerp(0.05, 0.25, d), speed: R(4, 7) }; out.push(p);
      });
      return { targets: out, goal: { type: 'clear' }, throws: n + 2 };
    },
  },
  {
    id: 'dojo', name: 'Spinning Log', place: 'Dojo', emoji: '🥢', dist: [3.5, 7], fov: 50,
    sky: [0x2a1a10, 0x2a1a10], light: 'indoor', ambient: 0.8,
    build(s, L) {
      room(s, 8, 4, L.dist + 1.5, 0xe8dcc0, groundTex('planks', 0xb88a50, 0x8a6a3a, 8), 0x5a3a20, 0xe8dcc0);
      const z = -L.dist - 1.45;
      for (let x = -4; x <= 4; x += 1) box(s, wood(0x4a2a14), 0.12, 4, 0.12, x, 2, z);
      for (let y = 0.8; y < 4; y += 1.1) box(s, wood(0x4a2a14), 8, 0.08, 0.1, 0, y, z);
      box(s, M(0xf4ecd8, { e: 0xfff0c0, ei: 0.15 }), 7.8, 3.8, 0.05, 0, 2, z - 0.05);
      for (const sx of [-1, 1]) { box(s, M(0xc8322a), 0.7, 2.2, 0.03, sx * 2.6, 2.2, z + 0.08); }
      for (let i = 0; i < 5; i++) box(s, M(0x9aa868, { r: 1 }), 1.6, 0.06, 0.9, -2 + (i % 3) * 2, 0.03, -1 - (i / 3 | 0) * 2 - L.dist * 0.2);
      for (const sx of [-1, 1]) lantern(s, sx * 3, 3, -L.dist / 2, 0xffd890), lamp(s, sx * 3, 2.6, -L.dist / 2, 0xffd0a0, 3, 6);
      lamp(s, 0, 3.4, z + 1.5, 0xfff0d0, 6, 6);
      box(s, wood(0x3a2414), 1.5, 0.8, 0.6, 3, 0.4, -L.dist + 0.5); cyl(s, M(0x3a8a3a, { flat: true }), 0.4, 0.2, 0.6, 3, 1.1, -L.dist + 0.5, 0, 0, 0, 6);
    },
    level(d) {
      const b = makeBoard('spinlog', 0.3); b.mat = 'wood'; b.kind = 'board'; b.spinlog = true; on(b, 0, 1.6, -this.distAt(d));
      b.motion = { type: 'spin', speed: lerp(1.2, 3.2, d) * (d > 0.5 ? -1 : 1), wobble: d > 0.6 };
      const n = Math.round(lerp(4, 8, d));
      const stand = makeObstacle(g => { box(g, wood(0x3a2414), 0.1, 1.5, 0.1, 0, -0.85, 0.4); box(g, wood(0x3a2414), 0.6, 0.1, 0.4, 0, -1.55, 0.4); }, []);
      stand.holder.position.copy(b.holder.position);
      // pre-stuck knives on later levels
      b.prestuck = Math.round(lerp(0, 3, d));
      return { targets: [b, stand], goal: { type: 'stick', n }, throws: n + 2 };
    },
  },
  {
    id: 'greenhouse', name: 'Glass Panes', place: 'Greenhouse', emoji: '🪟', dist: [5, 13],
    sky: [0xa8d8f0, 0xf0fff0], sun: V(0.3, 0.8, -0.3),
    build(s, L) {
      ground(s, 'tiles', 0x9a8a7a, 0x6a5a4a, 300, 80);
      const len = L.dist + 5, w = 8, h = 3.4;
      const gm = glass(0xd8f4ff, 0.18);
      for (const sx of [-1, 1]) { plane(s, gm, len, h, sx * w / 2, h / 2, -len / 2 + 2, 0, -sx * H, 0); for (let z = 2; z > -len + 2; z -= 1.5) box(s, wood(0xf2f2ea), 0.08, h, 0.08, sx * w / 2, h / 2, z); }
      for (const sx of [-1, 1]) {
        box(s, gm, w / 2 * 1.13, 0.02, len, sx * w / 4, h + 1.0, -len / 2 + 2, 0, 0, -sx * 0.5).castShadow = false;
        for (let z = 2; z > -len + 2; z -= 1.5) box(s, wood(0xf2f2ea), w / 2 * 1.13, 0.06, 0.06, sx * w / 4, h + 1.0, z, 0, 0, -sx * 0.5);
      }
      plane(s, gm, w, h, 0, h / 2, -len + 2);
      for (const sx of [-1, 1]) { box(s, wood(0x8a6a42), 1.2, 0.8, len - 2, sx * 3, 0.4, -len / 2 + 1); for (let i = 0; i < 14; i++) { const p = new THREE.Group(); p.position.set(sx * 3 + R(-0.4, 0.4), 0.8, R(-len + 3, 0)); s.add(p); cyl(p, M(0xb8582a), 0.12, 0.09, 0.22, 0, 0.11, 0); sph(p, M([0x3a9a3a, 0x2f8a4a, 0x5ab04a][i % 3], { flat: true }), R(0.15, 0.3), 0, 0.35, 0, 1, 1.3, 1, 6); if (i % 3 === 0) sph(p, M([0xff5a7a, 0xffd23b, 0xb45aff][i % 3]), 0.06, 0.05, 0.6, 0, 1, 1, 1, 6); } }
      hills(s, 0x6ab04a); clouds(s);
    },
    level(d) {
      const n = Math.round(lerp(2, 5, d)), z = -this.distAt(d), out = [];
      spread(n, Math.min(4, n * 1.0)).forEach((x, i) => {
        const p = makeThing('pane', 'break', { mat: 'glass' }); on(p, x, 0.6 + (i % 2) * 0.4 * d, z - (i % 2) * d * 1.5, lerp(0.8, 0.5, d));
        if (d > 0.5 && i % 2 === 0) p.motion = { type: 'slide', amp: 0.4, speed: 0.8 };
        const st = makeObstacle(g => { box(g, wood(0x6a4a2a), 0.06, 0.6 + (i % 2) * 0.4 * d, 0.06, 0, (0.6 + (i % 2) * 0.4 * d) / 2, 0); }, []);
        on(st, x, 0, z - (i % 2) * d * 1.5); out.push(p, st);
      });
      return { targets: out, goal: { type: 'clear' }, throws: n + 2 };
    },
  },
  {
    id: 'lake', name: 'Ice Blocks', place: 'Frozen lake', emoji: '🧊', dist: [6, 16],
    sky: [0x4a7ab8, 0xb8d0e8], sun: V(-0.3, 0.3, -0.8), sunCol: 0xffe8e0,
    build(s, L) {
      ground(s, 'snow', 0xf4f8fc, 0xd0dce8);
      const ice = new THREE.Mesh(new THREE.CircleGeometry(60, 40), M(0x5a8ab0, { r: 0.12, m: 0.3 })); ice.rotation.x = -H; ice.position.set(0, 0.02, -L.dist - 10); s.add(ice);
      for (let i = 0; i < 30; i++) box(s, M(0xffffff, { t: 0.5 }), R(1, 4), 0.01, 0.03, R(-15, 15), 0.03, -R(2, L.dist + 30), 0, R(0, 3), 0);
      for (let i = 0; i < 30; i++) tree(s, (i % 2 ? 1 : -1) * R(30, 55), -R(-10, L.dist + 50), R(1.4, 2.2), 'snowpine');
      mountains(s, 0x9ab0c8, 150);
      // ice fishing hut
      box(s, M(0xc8322a), 2, 2, 2, -6, 1, -L.dist - 4); cone(s, M(0xffffff, { flat: true }), 1.7, 1, -6, 2.5, -L.dist - 4, 0, PI / 4, 0, 4);
      for (let i = 0; i < 3; i++) snowman(s, R(5, 9), -L.dist - R(0, 8));
      s.userData.snowfall = true;
    },
    level(d) {
      const n = Math.round(lerp(3, 6, d)), z = -this.distAt(d), out = [];
      for (let i = 0; i < n; i++) {
        const stack = i % 3 === 2;
        const p = makeThing('ice', 'break', { mat: 'glass', hp: d > 0.5 ? 2 : 1 }); on(p, -2 + (4 / Math.max(1, n - 1)) * i, stack ? 0.42 : 0, z - (i % 2) * 2 * d, lerp(1, 0.75, d)); out.push(p);
        if (d > 0.7 && i % 2) p.motion = { type: 'slide', amp: 1, speed: 0.5 };
      }
      return { targets: out, goal: { type: 'clear' }, throws: out.reduce((a, p) => a + p.hp, 0) + 2, wind: d > 0.3 ? 1.2 : 0 };
    },
  },
  {
    id: 'medieval', name: 'Apple on a Head', place: 'Medieval village', emoji: '🍎', dist: [5, 13], people: true,
    sky: [0x7ab0e0, 0xf0e8d0], sun: V(0.4, 0.6, -0.5),
    build(s, L) {
      ground(s, 'dirt', 0x8a7a5a, 0x5a6a3a);
      const z = -L.dist - 5;
      for (const [x, zz] of [[-8, z], [8, z - 2], [-3, z - 8], [4, z - 9]]) { box(s, M(0xf0e8d8), 4, 3, 4, x, 1.5, zz); for (let k = -1; k <= 1; k++) box(s, wood(0x4a2a14), 0.15, 3, 0.05, x + k * 1.3, 1.5, zz + 2.01); cone(s, M(0x8a5a2a, { flat: true }), 3.3, 2.2, x, 4.1, zz, 0, PI / 4, 0, 4); }
      // castle
      const cz = -L.dist - 40;
      box(s, M(0x9a9a92, { r: 1 }), 30, 10, 4, 0, 5, cz);
      for (const x of [-15, -5, 5, 15]) { cyl(s, M(0x8a8a82, { r: 1 }), 3, 3, 16, x, 8, cz, 0, 0, 0, 12); cone(s, M(0x3a4a8a, { flat: true }), 3.5, 5, x, 18.5, cz, 0, 0, 0, 12); }
      for (let i = 0; i < 4; i++) shape(s, M([0xc8322a, 0x2a4ac8][i % 2], { ds: true }), [[0, 0], [1.4, -0.3], [0, -0.7]], 0.02, -15 + i * 10, 23, cz);
      for (let i = 0; i < 6; i++) tree(s, R(-20, 20), -L.dist - R(10, 25), R(1, 1.5));
      for (let i = 0; i < 4; i++) hay(s, R(-6, 6), -L.dist - R(2, 4)); barrel(s, -4, -L.dist + 1); barrel(s, -4.6, -L.dist + 1.6);
      crowdBack(s, 6, -L.dist - 2, -L.dist - 4, -7, 7);
      hills(s, 0x6aa84a); clouds(s);
    },
    level(d) {
      const n = d > 0.6 ? 2 : 1, z = -this.distAt(d), out = [];
      spread(n, 2.4).forEach((x) => {
        const p = makePerson({ hat: h => { } }); on(p, x, 0, z); out.push(p);
        const post = makeObstacle(g => { box(g, wood(0x6a4a2a), 0.3, 2.2, 0.15, 0, 1.1, -0.25); }, [{ type: 'box', c: V(0, 1.1, -0.25), h: V(0.15, 1.1, 0.08) }]); on(post, x, 0, z); out.push(post);
        const a = makeThing('apple', 'knock', { need: 0, fly: true, mat: 'fruit', breakAlso: true }); on(a, x, 0, z, lerp(1.3, 1, d)); a.root.position.y = 1.78; out.push(a);
        if (d > 0.4) { const m = { type: 'sway', amp: lerp(0.02, 0.06, d), speed: 1.2 }; p.motion = m; a.motion = { ...m }; a.t = p.t; }
      });
      return { targets: out, goal: { type: 'clear' }, throws: n + 2 };
    },
  },
  {
    id: 'wheel', name: "Knife-Thrower's Wheel", place: 'Circus big top', emoji: '🎡', dist: [4, 9], people: true,
    sky: [0x14081a, 0x14081a], light: 'indoor', ambient: 0.5,
    build(s, L) {
      ground(s, 'planks', 0x5a2a1a, 0x3a1a0a, 120, 30);
      const z = -L.dist - 2;
      for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; box(s, M(i % 2 ? 0x2a3ab8 : 0xf2d040, { r: 0.9 }), 3.2, 12, 0.2, Math.cos(a) * 12, 6, z + 4 + Math.sin(a) * 12, 0, -a + H, 0); }
      box(s, M(0x8a1a2a, { r: 0.9 }), 8, 5, 0.2, 0, 2.5, z - 0.5);
      for (const sx of [-1, 1]) { const c = box(s, M(0xb8203a, { r: 0.8 }), 1.4, 5.5, 0.2, sx * 4.4, 2.7, z - 0.3); }
      for (let i = 0; i < 18; i++) sph(s, M(0xffe08a, { e: 0xffe08a, ei: 2 }), 0.05, -4 + i * 0.47, 5.1, z - 0.35, 1, 1, 1, 6);
      const sp = new THREE.SpotLight(0xfff0d0, 80, 25, 0.3, 0.5, 1.2); sp.position.set(0, 9, z + 6); sp.target.position.set(0, 1.5, z + 1.5); s.add(sp, sp.target);
      lamp(s, 0, 4, -1, 0xffe0c0, 3, 8);
      crowdBack(s, 10, -1.5, -3, -7, -2.5); crowdBack(s, 10, -1.5, -3, 2.5, 7);
    },
    level(d) {
      const z = -this.distAt(d), out = [];
      const wheel = makeObstacle(g => {
        cyl(g, wood(0xf4f0e8), 1.3, 1.3, 0.1, 0, 0, -0.05, H, 0, 0, 40);
        for (let i = 0; i < 16; i++) { const a = i * PI / 8; const m = shape(g, M(i % 2 ? 0xd8322a : 0xf4f0e8, { r: 0.8 }), [[0, 0], [Math.cos(a) * 1.29, Math.sin(a) * 1.29], [Math.cos(a + PI / 8) * 1.29, Math.sin(a + PI / 8) * 1.29]], 0.01, 0, 0, 0.006); }
        tor(g, metal(0xd8b040, 0.3), 1.32, 0.04, 0, 0, 0, 0, 0, 0, PI * 2, 48);
      }, [{ type: 'box', c: V(0, 0, -0.04), h: V(1.3, 1.3, 0.055), round: 'z' }], 'wood');
      on(wheel, 0, 1.6, z); out.push(wheel);
      const spin = { type: 'spin', speed: lerp(0, 1.4, d) * (d > 0.6 ? 1.3 : 1) };
      if (d > 0.1) wheel.motion = spin;
      const person = makePerson({ shirt: 0xf2d040, legs: 0xd8322a, face: true });
      person.person.position.set(0, -0.92, 0.1); person.person.scale.setScalar(0.92); person.person.userData.strapped = true;
      wheel.root.add(person.holder); person.holder.position.set(0, 0, 0); person.parentTarget = wheel;
      out.push(person);
      const n = Math.round(lerp(4, 7, d));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * PI * 2 + 0.3, b = makeThing('balloon', 'break', { mat: 'soft' });
        b.root.scale.setScalar(lerp(1, 0.75, d)); b.holder.position.set(Math.cos(a) * 1.0, Math.sin(a) * 1.05 - 0.15, 0.2);
        b.root.children.at(-1).visible = false;
        wheel.root.add(b.holder); b.parentTarget = wheel; out.push(b);
      }
      return { targets: out, goal: { type: 'clear' }, throws: n + 3 };
    },
  },
  {
    id: 'rooftop', name: 'Water Bottle', place: 'Rooftop ledge', emoji: '💧', dist: [6, 18],
    sky: [0x2a3a7a, 0xf0a070], sun: V(0.6, 0.12, -0.8), sunCol: 0xffa060, light: 'dusk',
    build(s, L) {
      ground(s, 'tiles', 0x6a6a70, 0x4a4a50, 120, 40);
      const z = -L.dist;
      box(s, M(0x8a8a90, { r: 0.9 }), 14, 0.9, 0.5, 0, 0.45, z - 0.05);
      for (const [x, zz] of [[-5, -3], [4, -L.dist / 2]]) { box(s, metal(0x9aa0a8, 0.5), 1.5, 1.2, 1.5, x, 0.6, zz); cyl(s, metal(0x777777), 0.3, 0.3, 0.6, x, 1.5, zz); }
      cyl(s, wood(0x7a5a3a), 1.2, 1.2, 2, 6, 2.6, -L.dist + 2, 0, 0, 0, 14); cone(s, M(0x5a3a2a), 1.3, 0.8, 6, 4, -L.dist + 2, 0, 0, 0, 14);
      for (const x of [5.3, 6.7]) cyl(s, metal(0x444444), 0.06, 0.06, 1.6, x, 0.8, -L.dist + 2);
      // skyline far below
      for (let i = 0; i < 70; i++) {
        const x = R(-120, 120), zz = -L.dist - R(25, 140), h = R(8, 40), w = R(5, 12);
        box(s, M([0x2a3048, 0x3a3a5a, 0x4a4a6a, 0x343a50][i % 4], { r: 0.8 }), w, h, w, x, h / 2 - 30, zz);
        for (let k = 0; k < 6; k++) box(s, M(0xffd890, { e: 0xffd890, ei: 1 }), 0.8, 0.6, 0.05, x + R(-w / 2 + 0.5, w / 2 - 0.5), R(-28, h - 31), zz + w / 2 + 0.03);
      }
      box(s, M(0x2a2a3a), 400, 1, 400, 0, -30, -200);
      for (let i = 0; i < 4; i++) cyl(s, metal(0xb0b0b0), 0.02, 0.02, 3, -6 + i * 0.5, 1.5, -1, 0, 0, 0, 4);
    },
    level(d) {
      const n = Math.round(lerp(1, 4, d)), z = -this.distAt(d), out = [];
      spread(n, Math.min(5, n * 1.4)).forEach((x, i) => {
        const b = makeThing('waterbottle', 'knock', { need: 0, fly: true, mat: 'soft', breakAlso: true, splash: true }); on(b, x, 0.9, z, lerp(1.1, 0.8, d));
        if (d > 0.5 && i % 2) b.motion = { type: 'slide', amp: 0.7, speed: 0.6 };
        out.push(b);
      });
      return { targets: out, goal: { type: 'clear' }, throws: n + 2, wind: d > 0.2 ? lerp(0.6, 2, d) : 0 };
    },
  },
  {
    id: 'temple', name: 'Metal Gong', place: 'Temple courtyard', emoji: '🔔', dist: [6, 18],
    sky: [0xe07a5a, 0xffe0b0], sun: V(-0.4, 0.25, -0.8), sunCol: 0xffc080,
    build(s, L) {
      ground(s, 'tiles', 0xb8a888, 0x8a7a5a, 300, 60);
      const z = -L.dist;
      torii(s, -L.dist * 0.45); torii(s, z - 14);
      // pagoda
      for (let i = 0; i < 4; i++) { box(s, M(0x8a2a1a), 7 - i * 1.4, 2, 7 - i * 1.4, 0, 1 + i * 2.6, z - 24); const r = cone(s, M(0x2a2a2a, { flat: true }), (7 - i * 1.4) * 0.95, 1.2, 0, 2.5 + i * 2.6, z - 24, 0, PI / 4, 0, 4); }
      for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const zz = -2 - i * (L.dist / 4); box(s, M(0x9a9a92), 0.4, 0.8, 0.4, sx * 3.5, 0.4, zz); lantern(s, sx * 3.5, 1.05, zz, 0xffb060); }
      for (let i = 0; i < 8; i++) tree(s, (i % 2 ? 1 : -1) * R(6, 14), -R(0, L.dist + 10), R(1, 1.4));
      for (let i = 0; i < 14; i++) sph(s, M(0xffb8d0, { flat: true }), R(0.8, 1.4), (i % 2 ? 1 : -1) * R(6, 14), R(2.4, 3.2), -R(0, L.dist + 10), 1, 0.8, 1, 7);
      mountains(s, 0x8a7a9a, 170);
    },
    level(d) {
      const z = -this.distAt(d), out = [];
      const frame = makeObstacle(g => { for (const sx of [-1, 1]) cyl(g, wood(0x5a1a10), 0.06, 0.06, 2.6, sx * 0.85, -0.25, 0.05, 0, 0, 0, 8); box(g, wood(0x5a1a10), 2.0, 0.12, 0.12, 0, 1.05, 0.05); }, []);
      const g = makeBoard('gong', lerp(0.7, 0.5, d)); on(g, 0, 1.55, z); frame.holder.position.copy(g.holder.position); out.push(g, frame);
      g.motion = { type: 'swing', amp: 0, speed: 2, rope: 0.6 };
      if (d > 0.6) { frame.motion = { type: 'slide', amp: lerp(0.3, 1, d), speed: 0.6 }; g.motion.slideAmp = frame.motion.amp; g.motion.slideSpeed = 0.6; g.t = frame.t; }
      return { targets: out, goal: { type: 'score', n: Math.round(lerp(100, 170, d)) }, throws: 3, wind: d > 0.4 ? 0.7 : 0 };
    },
  },
  {
    id: 'desert', name: 'Steel Poppers', place: 'Desert range', emoji: '🌵', dist: [8, 22],
    sky: [0x4a9ae0, 0xf8e8c8], sun: V(0.3, 0.8, -0.4),
    build(s, L) {
      ground(s, 'sand', 0xe0b878, 0xc08a50);
      for (let i = 0; i < 20; i++) tree(s, (i % 2 ? 1 : -1) * R(5, 40), -R(0, L.dist + 40), R(0.8, 1.4), 'cactus');
      for (let i = 0; i < 16; i++) rock(s, R(-30, 30), -R(2, L.dist + 30), R(0.5, 2.5), 0xb07a4a);
      // mesas
      for (let i = 0; i < 7; i++) { const x = R(-140, 140), w = R(15, 40), h = R(15, 35); box(s, M(0xb8643a, { r: 1 }), w, h, w * 0.6, x, h / 2, -R(110, 170)); box(s, M(0xc87a4a, { r: 1 }), w * 1.05, 2, w * 0.65, x, h, s.children.at(-1).position.z); }
      for (let i = 0; i < 6; i++) { const b = new THREE.Group(); b.position.set(R(-5, 5), 0, -L.dist - 0.8 - R(0, 1)); s.add(b); for (let k = 0; k < 3; k++) box(b, M(0xc8b080, { r: 1 }), 0.8, 0.3, 0.4, 0, 0.15 + k * 0.3, 0); }
      box(s, M(0xc8a070, { r: 1 }), 30, 2.5, 3, 0, 1.25, -L.dist - 6);
      for (const x of [-9, -3.5, 3.5, 9]) box(s, wood(0x9a6a3a), 0.14, 1, 0.14, x, 0.5, -2);
    },
    level(d) {
      const n = Math.round(lerp(3, 6, d)), z = -this.distAt(d), out = [];
      spread(n, Math.min(6, n * 1.1)).forEach((x, i) => {
        const p = makeThing('popper', 'knock', { need: lerp(1, 3, d), topple: true, mat: 'metal' }); on(p, x, 0, z - (i % 2) * 2 * d, lerp(1.1, 0.75, d)); out.push(p);
      });
      return { targets: out, goal: { type: 'clear' }, throws: n + 2, wind: d > 0.3 ? lerp(0.6, 1.8, d) : 0 };
    },
  },
  {
    id: 'mountain', name: 'Bell on a Pole', place: 'Mountain top', emoji: '🔔', dist: [12, 32],
    sky: [0x2a6ad0, 0xd0e8ff], sun: V(-0.5, 0.5, -0.6),
    build(s, L) {
      ground(s, 'grass', 0x7a9a6a, 0x5a6a5a, 400, 80);
      for (let i = 0; i < 40; i++) rock(s, R(-40, 40), -R(0, L.dist + 30), R(0.5, 2.5), 0x8a8a8a);
      mountains(s, 0x6a7a90, 140, true, 18);
      for (let i = 0; i < 4; i++) { const g = new THREE.Group(); s.add(g); for (let k = 0; k < 10; k++) shape(g, M([0xe4473b, 0xf2b632, 0x3b7de4, 0x2fb36a, 0xffffff][k % 5], { ds: true }), [[0, 0], [0.3, 0], [0.3, -0.4], [0, -0.4]], 0.005, -6 + i * 4 + k * 0.4, 3 - Math.sin(k / 9 * PI) * 0.5, -L.dist - 3 - i); }
      clouds(s, 14, 8);
      for (let i = 0; i < 10; i++) { const c = M(0xffffff, { r: 1, t: 0.85 }); sph(s, c, R(6, 12), R(-80, 80), R(-12, -6), -R(60, 140), 2, 0.5, 1, 8); }
      // stone cairns
      for (let i = 0; i < 5; i++) { const x = R(-8, 8), z = -R(3, L.dist); for (let k = 0; k < 4; k++) sph(s, M(0x9a9a9a, { flat: true }), 0.3 - k * 0.06, x, 0.2 + k * 0.4 * 0.7, z, 1.3, 0.6, 1, 5); }
    },
    level(d) {
      const z = -this.distAt(d), n = d > 0.6 ? 2 : 1, out = [];
      spread(n, 6).forEach(x => {
        const pole = makeObstacle(g => { cyl(g, wood(0x6a4a2a), 0.08, 0.1, 4.5, 0, 2.25, 0, 0, 0, 0, 8); box(g, wood(0x6a4a2a), 0.8, 0.1, 0.1, 0.3, 4.4, 0); }, [{ type: 'box', c: V(0, 2.25, 0), h: V(0.09, 2.25, 0.09), round: 'y' }]);
        on(pole, x, 0, z); out.push(pole);
        const b = makeThing('bell', 'bell', { mat: 'metal', persist: true }); on(b, x + 0.6, 4.35, z, lerp(1.6, 1.1, d));
        b.motion = { type: 'swing', amp: d > 0.4 ? 0.2 : 0.04, speed: 1.3, rope: 0 }; out.push(b);
      });
      return { targets: out, goal: { type: 'clear' }, throws: n + 3, wind: d > 0.2 ? lerp(0.8, 2.4, d) : 0.3 };
    },
  },
  {
    id: 'west', name: 'Coin on a Post', place: 'Wild West town', emoji: '🪙', dist: [6, 18], people: true,
    sky: [0x5a9ad0, 0xf8d8a8], sun: V(0.6, 0.35, -0.6), sunCol: 0xffd090,
    build(s, L) {
      ground(s, 'sand', 0xc8a070, 0x9a7a4a);
      const z = -L.dist;
      const names = ['SALOON', 'BANK', 'SHERIFF', 'HOTEL', 'GENERAL'];
      for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) {
        const zz = -2 - i * 7, x = sx * 7, w = 6, h = R(4, 6.5), col = [0x9a6a3a, 0xb07a4a, 0x8a5a32, 0xc8945a][(i + (sx > 0)) % 4];
        box(s, wood(col), 4, h, w, x + sx * 1, h / 2, zz); box(s, wood(col), 0.2, h + 1, w, x - sx * 1.1, (h + 1) / 2, zz);
        box(s, wood(0x6a4024), 1.5, 0.1, w, x - sx * 1.9, 2.6, zz); for (const k of [-1, 1]) box(s, wood(0x6a4024), 0.1, 2.6, 0.1, x - sx * 2.6, 1.3, zz + k * 2.8);
        const sign = cachedTex('sign' + names[(i * 2 + (sx > 0)) % 5], 256, 64, (c, w2, h2) => { c.fillStyle = '#3a2414'; c.fillRect(0, 0, w2, h2); c.fillStyle = '#f2d8a0'; c.font = 'bold 40px serif'; c.textAlign = 'center'; c.fillText(names[(i * 2 + (sx > 0)) % 5], w2 / 2, 46); });
        plane(s, M(0xffffff, { extra: { map: sign } }), 3, 0.75, x - sx * 1.22, h - 0.2, zz, 0, -sx * H, 0);
      }
      // water tower + tumbleweed + mesas
      cyl(s, wood(0x8a5a32), 1.5, 1.5, 2.2, 3, 5.5, z - 12, 0, 0, 0, 14); for (const [a, b] of [[1.8, 1], [4.2, 1], [3, -0.2], [3, 2.2]]) box(s, wood(0x6a4024), 0.15, 4.4, 0.15, a, 2.2, z - 12 + b - 1);
      for (let i = 0; i < 4; i++) sph(s, M(0xa08050, { flat: true }), 0.35, R(-4, 4), 0.3, -R(2, L.dist), 1, 1, 1, 5);
      for (let i = 0; i < 6; i++) { const x = R(-140, 140), w = R(15, 40), h = R(15, 35); box(s, M(0xb8643a, { r: 1 }), w, h, w * 0.6, x, h / 2, -R(110, 170)); }
      box(s, wood(0x8a6a42), 6, 1, 0.2, 0, 0.5, z - 0.8);
    },
    level(d) {
      const n = d > 0.5 ? 2 : 1, z = -this.distAt(d), out = [];
      spread(n, 3).forEach(x => {
        const p = makeObstacle(g => cyl(g, wood(0x7a5a3a), 0.07, 0.08, 1.3, 0, 0.65, 0, 0, 0, 0, 8), [{ type: 'box', c: V(0, 0.65, 0), h: V(0.075, 0.65, 0.075), round: 'y' }]); on(p, x, 0, z); out.push(p);
        const c = makeThing('coin', 'knock', { need: 0, fly: true, mat: 'metal' }); on(c, x, 1.3, z, lerp(2.4, 1.4, d)); out.push(c);
        if (d > 0.7) c.motion = { type: 'spinY', speed: 3 };
      });
      if (d > 0.3) out.push(...crossingCrowd(z * 0.5, 2 + Math.round(d * 3), 'cowboy'));
      return { targets: out, goal: { type: 'clear' }, throws: n + 3, wind: d > 0.5 ? 1 : 0 };
    },
  },
  {
    id: 'arena', name: 'Giant Robot', place: 'Boss arena', emoji: '🤖', dist: [8, 16],
    sky: [0x0a0a1a, 0x3a1a2a], sun: V(0.2, 0.6, -0.7), light: 'night', stars: true,
    build(s, L) {
      ground(s, 'tiles', 0x3a3a44, 0x22222a, 300, 60);
      const z = -L.dist;
      tor(s, M(0xff3a3a, { e: 0xff2020, ei: 1.5 }), 9, 0.08, 0, 0.05, z, H, 0, 0, PI * 2, 64);
      for (let i = 0; i < 20; i++) { const a = PI + (i / 19) * PI; box(s, M(0x2a2a34, { r: 0.6, m: 0.4 }), 4, 6 + (i % 3), 2, Math.cos(a) * 22, 3, z + Math.sin(a) * 22 * 0.7 - 2, 0, -a + H, 0); }
      for (let i = 0; i < 6; i++) { const sp = new THREE.SpotLight([0xff4a4a, 0x4a8aff, 0xffffff][i % 3], 50, 40, 0.3, 0.6, 1.2); sp.position.set(-15 + i * 6, 14, z - 10); sp.target.position.set(0, 0, z); s.add(sp, sp.target); cyl(s, metal(0x555555), 0.3, 0.3, 14, -15 + i * 6, 7, z - 12, 0, 0, 0, 8); }
      crowdBack(s, 16, z - 10, z - 13, -14, 14);
      const fl = new THREE.SpotLight(0xfff0e0, 120, 40, 0.35, 0.5, 1.2); fl.position.set(3, 7, -2); fl.target.position.set(0, 2.5, z); s.add(fl, fl.target);
    },
    level(d, lvl) {
      const z = -this.distAt(d), out = [];
      const sc = lerp(1, 1.3, d);
      const body = makeObstacle(g => {
        const a = M(0x8a96a8, { m: 0.75, r: 0.35 }), b = M(0x3a3e48, { m: 0.6, r: 0.4 }), y = M(0xf2b632, { r: 0.5 });
        for (const sx of [-1, 1]) { box(g, b, 0.6, 1.6, 0.6, sx * 0.6, 0.8, 0); box(g, a, 0.8, 0.3, 1, sx * 0.6, 0.15, -0.1); }
        box(g, a, 2.2, 2, 1.2, 0, 2.6, 0); box(g, y, 2.24, 0.2, 1.24, 0, 2.0, 0); box(g, b, 1.6, 0.5, 0.9, 0, 1.6, 0);
        box(g, a, 1.1, 0.8, 0.9, 0, 4.0, 0); box(g, M(0x22e0ff, { e: 0x22e0ff, ei: 2 }), 0.8, 0.15, 0.05, 0, 4.05, -0.46);
        cyl(g, b, 0.03, 0.03, 0.8, 0.4, 4.7, 0, 0, 0, 0.2, 6); sph(g, M(0xff3a3a, { e: 0xff2020, ei: 2 }), 0.07, 0.48, 5.1, 0);
      }, [{ type: 'box', c: V(0, 2.6, 0), h: V(1.1, 1.0, 0.6) }, { type: 'box', c: V(0, 4, 0), h: V(0.55, 0.4, 0.45) }, { type: 'box', c: V(0, 0.9, 0), h: V(0.9, 0.9, 0.3) }], 'metal');
      on(body, 0, 0, z, sc); body.root.rotation.y = PI; body.robot = true; out.push(body);
      const arms = [];
      for (const sx of [-1, 1]) {
        const arm = makeObstacle(g => { const a = M(0x8a96a8, { m: 0.75, r: 0.35 }); sph(g, a, 0.35, 0, 0, 0); box(g, M(0x3a3e48, { m: 0.6 }), 0.4, 1.6, 0.4, 0, -0.9, 0); box(g, a, 0.6, 0.5, 0.6, 0, -1.8, 0); }, [{ type: 'box', c: V(0, -0.9, 0), h: V(0.25, 1.1, 0.25) }], 'metal');
        arm.holder.position.set(sx * 1.4, 3.3, 0); body.root.add(arm.holder); arm.parentTarget = body; arm.motion = { type: 'armswing', amp: 0.5, speed: 1.3, phase: sx }; out.push(arm); arms.push(arm);
      }
      const spots = [[0, 2.8, -0.62], [0, 4.0, -0.48], [-0.6, 1.2, -0.32], [0.6, 1.2, -0.32], [0, -1.8, -0.32]];
      const n = Math.round(lerp(2, 5, d));
      for (let i = 0; i < n; i++) {
        const w = makeThing('weak', 'break', { mat: 'metal', hp: d > 0.5 ? 2 : 1, weak: true });
        const [x, y, zz] = spots[i];
        if (i === 4) { w.holder.position.set(x, y, zz); arms[0].root.add(w.holder); w.parentTarget = arms[0]; }
        else { w.holder.position.set(x, y, zz); body.root.add(w.holder); w.parentTarget = body; }
        w.root.scale.setScalar(lerp(1.2, 0.85, d)); out.push(w);
      }
      body.motion = { type: 'slide', amp: lerp(0.5, 2.5, d), speed: lerp(0.4, 0.8, d) };
      return { targets: out, goal: { type: 'clear' }, throws: out.filter(t => t.goal).reduce((a, t) => a + t.hp, 0) + 3, boss: true };
    },
  },
];

// The proposed order: easy to hard.
const ORDER = ['pub', 'archery', 'range', 'fair', 'garden', 'farm', 'lumber', 'yard', 'carnival', 'gallery', 'halloween', 'beach', 'party', 'snow', 'circus', 'dojo', 'greenhouse', 'lake', 'medieval', 'wheel', 'rooftop', 'temple', 'desert', 'mountain', 'west', 'arena'];
LOCS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
LOCS.forEach((L, i) => {
  L.index = i;
  L.distAt = function (d) { return lerp(this.dist[0], this.dist[1], d); };
  L.starsToUnlock = i === 0 ? 0 : Math.round(i * 6.5);
});
export const LEVELS_PER_LOC = 10;

// People walking between you and the target.
function crossingCrowd(z, n, style) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const p = makePerson(style === 'cowboy' ? { shirt: [0x8a5a32, 0xc8a060, 0x5a3a2a][i % 3], hat: h => { cyl(h, M(0x5a3a1a), 0.26, 0.26, 0.02, 0, 0.12, 0, 0, 0, 0, 14); cyl(h, M(0x5a3a1a), 0.12, 0.14, 0.14, 0, 0.19, 0, 0, 0, 0, 12); } } : {});
    const dir = i % 2 ? 1 : -1, zz = z + (i % 3) * 0.8 - 0.8;
    p.holder.position.set(0, 0, zz);
    p.person.rotation.y = dir > 0 ? -H : H;
    p.motion = { type: 'walk', dir, speed: R(0.9, 1.5), range: 6, off: R(0, 12) };
    out.push(p);
  }
  return out;
}
