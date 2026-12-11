// Slipstream — endless one-thumb driving game.
// Drag left/right to steer, flick up to speed up, flick down to slow down.
import * as THREE from 'three';

// ---------------------------------------------------------------- utils
const $ = (id) => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const pick = (a) => a[(Math.random() * a.length) | 0];
const MPH = 0.44704;
const WORLD_SCALE = 1.5; // the game's mph covers more ground than real mph: makes speed feel fast
const SPEED_STEP = 20;

// ---------------------------------------------------------------- save
const KEY = 'slipstream-save-v1';
const S = (() => {
  const d = { coins: 0, owned: ['hatch'], car: 'hatch', paint: {}, best: {}, total: 0, sound: true, env: 'forest', seenHint: false };
  try { return Object.assign(d, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return d; }
})();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const loadGhost = (env) => { try { return JSON.parse(localStorage.getItem('slipstream-ghost-' + env)); } catch (e) { return null; } };
const saveGhost = (env, g) => { try { localStorage.setItem('slipstream-ghost-' + env, JSON.stringify(g)); } catch (e) {} };

// ---------------------------------------------------------------- data
const CARS = [
  { id: 'hatch', name: 'Pocket Hatch', price: 0, top: 110, accel: 13, steer: 1.0, grip: 1.0, len: 3.9, w: 1.78, h: 1.42, style: 'hatch', col: '#3a7bff' },
  { id: 'saloon', name: 'Cruiser GT', price: 400, top: 125, accel: 16, steer: 1.05, grip: 1.05, len: 4.6, w: 1.85, h: 1.36, style: 'saloon', col: '#e9e9ee' },
  { id: 'muscle', name: 'Thunder V8', price: 1000, top: 145, accel: 21, steer: 0.85, grip: 0.75, len: 4.8, w: 1.95, h: 1.3, style: 'muscle', col: '#ff7a1a' },
  { id: 'sport', name: 'Apex S', price: 2200, top: 165, accel: 24, steer: 1.25, grip: 1.2, len: 4.4, w: 1.9, h: 1.16, style: 'sport', col: '#ffd21a' },
  { id: 'hyper', name: 'Phantom X', price: 4500, top: 195, accel: 30, steer: 1.4, grip: 1.35, len: 4.6, w: 2.0, h: 1.1, style: 'hyper', col: '#18f59c' },
];
const PAINTS = ['#3a7bff', '#e9e9ee', '#16181d', '#e8233a', '#ff7a1a', '#ffd21a', '#18f59c', '#9b4dff', '#ff5fc8', '#21d4ff'];
const STYLE = {
  hatch: { body: 0.5, cabW: 0.86, cabL: 0.52, cabZ: 0.14 },
  saloon: { body: 0.48, cabW: 0.84, cabL: 0.42, cabZ: 0.03 },
  muscle: { body: 0.54, cabW: 0.8, cabL: 0.34, cabZ: 0.12, scoop: true, stripe: true },
  sport: { body: 0.52, cabW: 0.76, cabL: 0.34, cabZ: 0.08, wing: 0.32 },
  hyper: { body: 0.46, cabW: 0.68, cabL: 0.34, cabZ: -0.02, wing: 0.42, scoop: true },
};
const TRAFFIC_COLS = ['#c9ccd2', '#2b2f38', '#8a1f24', '#2a4f8a', '#e6e6e6', '#5a6470', '#335c3a', '#7a6a55', '#b8b0a0'];

// Locations. Lanes: x position, direction (1 = same way as you, -1 = oncoming), speed range in mph.
const ENVS = {
  forest: {
    name: 'Forest Road', unlock: 0, roadW: 8, tile: 16, bounds: 3.9,
    lanes: [{ x: -1.95, dir: 1, spd: [36, 50] }, { x: 1.95, dir: -1, spd: [40, 58] }],
    traffic: 7, types: [['car', 8], ['van', 2]],
    sky: '#9fcff2', fog: '#b9d6cb', fogNear: 30, fogFar: 300, ground: '#3d7a34', groundAlt: '#356c2d',
    hemi: ['#e6f4ff', '#3d5a2c', 2.2], sun: 2.0,
  },
  motorway: {
    name: 'Motorway', unlock: 3000, roadW: 15.2, tile: 18, bounds: 6.6,
    lanes: [{ x: -3.6, dir: 1, spd: [48, 56], heavy: true }, { x: 0, dir: 1, spd: [58, 68] }, { x: 3.6, dir: 1, spd: [68, 78] }],
    traffic: 12, types: [['car', 7], ['van', 2], ['lorry', 2]],
    sky: '#86c0f2', fog: '#c6d9ea', fogNear: 40, fogFar: 380, ground: '#5f8c46', groundAlt: '#557f3e',
    hemi: ['#ffffff', '#5a6b4a', 2.3], sun: 2.2,
  },
  city: {
    name: 'Night City', unlock: 8000, roadW: 15.2, tile: 14, bounds: 6.6,
    lanes: [{ x: -3.6, dir: 1, spd: [24, 34], heavy: true }, { x: 0, dir: 1, spd: [28, 38] }, { x: 3.6, dir: 1, spd: [32, 42] }],
    traffic: 14, types: [['car', 6], ['taxi', 2], ['bus', 2]],
    sky: '#0a0f24', fog: '#121935', fogNear: 25, fogFar: 300, ground: '#26272d', groundAlt: '#2c2d33',
    hemi: ['#6c7bd6', '#1a1420', 1.3], sun: 0.35,
  },
};
const ENV_ORDER = ['forest', 'motorway', 'city'];

// ---------------------------------------------------------------- renderer / scene
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(72, 1, 0.1, 460);
const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 2);
const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(-30, 60, 20);
scene.add(hemi, sun);
const MAX_ANISO = renderer.capabilities.getMaxAnisotropy();

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

// shared geometry / materials
const BOX = new THREE.BoxGeometry(1, 1, 1);
const WHEEL = new THREE.CylinderGeometry(0.34, 0.34, 0.26, 14).rotateZ(Math.PI / 2);
const matCache = new Map();
function lam(color, extra) {
  const k = color + (extra ? JSON.stringify(extra) : '');
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshLambertMaterial({ color, ...(extra || {}) }));
  return matCache.get(k);
}
const basic = (color) => {
  const k = 'b' + color;
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshBasicMaterial({ color }));
  return matCache.get(k);
};
function box(g, mat, sx, sy, sz, x, y, z) {
  const m = new THREE.Mesh(BOX, mat);
  m.scale.set(sx, sy, sz); m.position.set(x, y, z);
  g.add(m); return m;
}
const SHADOW_MAT = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false });
const SHADOW_GEO = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
const GHOST_MAT = new THREE.MeshBasicMaterial({ color: 0x7fe9ff, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending });

// ---------------------------------------------------------------- vehicle models
function buildCar(spec, color, ghost = false) {
  const g = new THREE.Group();
  const st = STYLE[spec.style];
  const body = ghost ? GHOST_MAT : lam(color);
  const glass = ghost ? GHOST_MAT : lam('#141c26');
  const dark = ghost ? GHOST_MAT : lam('#15161a');
  const L = spec.len, Wd = spec.w, Hh = spec.h, y0 = 0.3;
  const bodyH = Hh * st.body, cabH = Hh - bodyH - 0.3 + 0.3 * 0.4;
  box(g, body, Wd, bodyH, L, 0, y0 + bodyH / 2, 0);
  box(g, glass, Wd * st.cabW, cabH, L * st.cabL, 0, y0 + bodyH + cabH / 2, L * st.cabZ);
  box(g, body, Wd * st.cabW * 0.96, 0.07, L * st.cabL * 0.8, 0, y0 + bodyH + cabH, L * st.cabZ);
  if (st.scoop) box(g, dark, Wd * 0.34, 0.1, L * 0.18, 0, y0 + bodyH + 0.04, -L * 0.22);
  if (st.stripe && !ghost) {
    box(g, lam('#111'), 0.22, 0.02, L * 1.001, -0.2, y0 + bodyH + 0.005, 0);
    box(g, lam('#111'), 0.22, 0.02, L * 1.001, 0.2, y0 + bodyH + 0.005, 0);
  }
  if (st.wing) {
    box(g, dark, Wd * 0.96, 0.06, 0.36, 0, y0 + bodyH + st.wing, L * 0.45);
    box(g, dark, 0.07, st.wing, 0.2, Wd * 0.33, y0 + bodyH + st.wing / 2, L * 0.45);
    box(g, dark, 0.07, st.wing, 0.2, -Wd * 0.33, y0 + bodyH + st.wing / 2, L * 0.45);
  }
  const wx = Wd / 2 - 0.1;
  for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const w = new THREE.Mesh(WHEEL, ghost ? GHOST_MAT : lam('#0d0d0f'));
    w.position.set(sx * wx, 0.34, sz * L * 0.32); g.add(w);
  }
  const tail = ghost ? GHOST_MAT : basic('#ff2a2a');
  const head = ghost ? GHOST_MAT : basic('#fff7d6');
  box(g, tail, Wd * 0.26, 0.12, 0.05, Wd * 0.33, y0 + bodyH * 0.72, L / 2 + 0.01);
  box(g, tail, Wd * 0.26, 0.12, 0.05, -Wd * 0.33, y0 + bodyH * 0.72, L / 2 + 0.01);
  box(g, head, Wd * 0.24, 0.12, 0.05, Wd * 0.33, y0 + bodyH * 0.7, -L / 2 - 0.01);
  box(g, head, Wd * 0.24, 0.12, 0.05, -Wd * 0.33, y0 + bodyH * 0.7, -L / 2 - 0.01);
  if (!ghost) {
    const sh = new THREE.Mesh(SHADOW_GEO, SHADOW_MAT);
    sh.scale.set(Wd * 1.15, 1, L * 1.08); sh.position.y = 0.02; g.add(sh);
  }
  g.userData = { len: L, w: Wd };
  return g;
}

function buildTraffic(type, dir) {
  let g, len, w;
  if (type === 'car' || type === 'taxi') {
    const spec = { len: rand(4.0, 4.7), w: 1.8, h: 1.45, style: pick(['hatch', 'saloon', 'saloon']) };
    g = buildCar(spec, type === 'taxi' ? '#ffc21a' : pick(TRAFFIC_COLS));
    if (type === 'taxi') box(g, basic('#fff3a0'), 0.6, 0.18, 0.3, 0, spec.h + 0.12, 0);
    len = spec.len; w = spec.w;
  } else {
    g = new THREE.Group();
    if (type === 'van') {
      len = 5.3; w = 2.0;
      const c = pick(['#eeeeee', '#e8e8e8', '#cfd6dd', '#20325a']);
      box(g, lam(c), w, 2.0, len * 0.78, 0, 1.35, len * 0.11);
      box(g, lam(c), w, 1.2, len * 0.22, 0, 0.95, -len * 0.39);
      box(g, lam('#141c26'), w * 0.9, 0.6, 0.05, 0, 1.75, -len * 0.39 + len * 0.11 - 0.02);
    } else if (type === 'lorry') {
      len = 14; w = 2.5;
      box(g, lam(pick(['#d8d8d8', '#1f4fa8', '#b8261f', '#e8e8e8'])), w, 2.6, 2.3, 0, 1.7, -len / 2 + 1.15);
      box(g, lam('#141c26'), w * 0.9, 0.8, 0.05, 0, 2.3, -len / 2 - 0.01);
      box(g, lam(pick(['#f2f2f2', '#dcdcdc', '#3a4a5a', '#7a2020'])), w, 3.3, len - 2.7, 0, 2.15, 1.3);
    } else { // bus
      len = 11.5; w = 2.55;
      const c = pick(['#c8202a', '#1e56b8', '#e9e9e9']);
      box(g, lam(c), w, 3.0, len, 0, 1.85, 0);
      box(g, basic('#ffe9a8'), w * 1.01, 0.75, len * 0.92, 0, 2.3, 0);
    }
    const wheelMat = lam('#0d0d0f');
    for (const sz of [-0.38, 0.38]) for (const sx of [1, -1]) {
      const wh = new THREE.Mesh(WHEEL, wheelMat); wh.scale.set(1, 1.3, 1.3);
      wh.position.set(sx * (w / 2 - 0.12), 0.44, sz * len); g.add(wh);
    }
    box(g, basic('#ff2a2a'), 0.3, 0.15, 0.05, w * 0.38, 0.75, len / 2 + 0.01);
    box(g, basic('#ff2a2a'), 0.3, 0.15, 0.05, -w * 0.38, 0.75, len / 2 + 0.01);
    box(g, basic('#fff7d6'), 0.3, 0.15, 0.05, w * 0.38, 0.75, -len / 2 - 0.01);
    box(g, basic('#fff7d6'), 0.3, 0.15, 0.05, -w * 0.38, 0.75, -len / 2 - 0.01);
    const sh = new THREE.Mesh(SHADOW_GEO, SHADOW_MAT);
    sh.scale.set(w * 1.1, 1, len * 1.04); sh.position.y = 0.02; g.add(sh);
  }
  if (dir < 0) g.rotation.y = Math.PI;
  return { mesh: g, len, w, type };
}

// ---------------------------------------------------------------- textures
function canvasTex(w, h, draw, repeatX = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = repeatX ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = MAX_ANISO;
  return t;
}
function noise(ctx, w, h, n, cols, size = 2) {
  for (let i = 0; i < n; i++) { ctx.fillStyle = pick(cols); ctx.fillRect(Math.random() * w, Math.random() * h, size, size); }
}
function roadTexture(id, E) {
  return canvasTex(256, 512, (ctx, w, h) => {
    ctx.fillStyle = id === 'city' ? '#2e3036' : '#3b3d42'; ctx.fillRect(0, 0, w, h);
    noise(ctx, w, h, 5000, ['#45474d', '#33353a', '#4c4e55', '#2b2d31']);
    const X = (m) => ((m + E.roadW / 2) / E.roadW) * w;
    const line = (m, col, width, dash) => {
      ctx.fillStyle = col; const lw = (width / E.roadW) * w;
      if (!dash) ctx.fillRect(X(m) - lw / 2, 0, lw, h);
      else ctx.fillRect(X(m) - lw / 2, 0, lw, h * dash);
    };
    if (id === 'forest') {
      line(-3.75, '#f2f2f2', 0.14); line(3.75, '#f2f2f2', 0.14); line(0, '#f2f2f2', 0.14, 0.45);
    } else if (id === 'motorway') {
      line(-5.5, '#f2f2f2', 0.2); line(5.5, '#ffd23a', 0.16); line(-1.8, '#f2f2f2', 0.15, 0.3); line(1.8, '#f2f2f2', 0.15, 0.3);
      ctx.fillStyle = '#e04040'; ctx.fillRect(X(-5.45), h * 0.05, 3, 4); // cat's eyes
    } else {
      line(-5.5, '#d8d8d8', 0.15); line(5.5, '#d8d8d8', 0.15); line(-1.8, '#e8e8e8', 0.14, 0.35); line(1.8, '#e8e8e8', 0.14, 0.35);
    }
  }, false);
}
function groundTexture(E) {
  return canvasTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = E.ground; ctx.fillRect(0, 0, w, h);
    noise(ctx, w, h, 900, [E.groundAlt, E.ground, shade(E.ground, 12), shade(E.ground, -12)], 3);
  });
}
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = clamp((n >> 16) + amt, 0, 255), g = clamp(((n >> 8) & 255) + amt, 0, 255), b = clamp((n & 255) + amt, 0, 255);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}
function windowTexture(floors) {
  return canvasTex(64, 16 * floors, (ctx, w, h) => {
    ctx.fillStyle = '#111219'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < floors; y++) for (let x = 0; x < 4; x++) {
      const lit = Math.random() < 0.45;
      ctx.fillStyle = lit ? pick(['#ffd98a', '#fff1c4', '#9fd0ff', '#ffc070']) : '#1c1e28';
      ctx.fillRect(x * 16 + 3, y * 16 + 4, 10, 8);
    }
  });
}

// ---------------------------------------------------------------- scenery strips (instanced, recycled)
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
class Strip {
  constructor(grp, parts, count, spacing, place, offset = 0) {
    this.L = count * spacing; this.place = place;
    this.meshes = parts.map(([geo, mat]) => {
      const m = new THREE.InstancedMesh(geo, mat, count);
      m.frustumCulled = false; grp.add(m); return m;
    });
    this.items = [];
    for (let i = 0; i < count; i++) { const it = { z: 20 - offset - i * spacing, i }; this.reset(it); this.items.push(it); }
    this.write();
  }
  reset(it) {
    it.x = 0; it.y = 0; it.ry = 0; it.sx = 1; it.sy = 1; it.sz = 1; it.col = null;
    this.place(it);
    if (it.col) for (const m of this.meshes.slice(0, 1)) { m.setColorAt(it.i, _c.set(it.col)); if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  }
  update(ds) {
    for (const it of this.items) { it.z += ds; if (it.z > 25) { it.z -= this.L; this.reset(it); } }
    this.write();
  }
  write() {
    for (const it of this.items) {
      _p.set(it.x, it.y, it.z); _q.setFromEuler(_e.set(0, it.ry, 0)); _s.set(it.sx, it.sy, it.sz);
      _m.compose(_p, _q, _s);
      for (const m of this.meshes) m.setMatrixAt(it.i, _m);
    }
    for (const m of this.meshes) m.instanceMatrix.needsUpdate = true;
  }
}
const side = () => (Math.random() < 0.5 ? -1 : 1);

function buildScenery(id, E, grp) {
  const strips = [];
  const half = E.roadW / 2;
  if (id === 'forest') {
    const cone = new THREE.ConeGeometry(1.6, 6, 7).translate(0, 4.6, 0);
    const cone2 = new THREE.ConeGeometry(1.2, 4, 7).translate(0, 7.2, 0);
    const trunk = new THREE.CylinderGeometry(0.22, 0.3, 2, 6).translate(0, 1, 0);
    const pine = [[cone, lam('#ffffff')], [cone2, lam('#2f6b33')], [trunk, lam('#5a3d26')]];
    const greens = ['#24572a', '#2d6631', '#1f4d25', '#356f36', '#2a5e2c'];
    // near trees: right next to the road — the main speed cue
    strips.push(new Strip(grp, pine, 100, 4.2, (it) => { it.x = side() * (half + rand(2.2, 11)); const s = rand(0.8, 1.5); it.sx = it.sz = s; it.sy = s * rand(0.9, 1.25); it.ry = rand(0, 6); it.col = pick(greens); }));
    strips.push(new Strip(grp, pine, 70, 6, (it) => { it.x = side() * (half + rand(12, 45)); const s = rand(1, 2); it.sx = it.sz = s; it.sy = s; it.col = pick(greens); }, 2));
    // reflector posts both sides
    const post = new THREE.BoxGeometry(0.14, 1.0, 0.14).translate(0, 0.5, 0);
    const refl = new THREE.BoxGeometry(0.16, 0.14, 0.16).translate(0, 0.85, 0);
    strips.push(new Strip(grp, [[post, lam('#f4f4f4')], [refl, basic('#ff3a2a')]], 36, 12, (it) => { it.x = -half - 0.7; }));
    strips.push(new Strip(grp, [[post, lam('#f4f4f4')], [refl, basic('#ffffff')]], 36, 12, (it) => { it.x = half + 0.7; }, 6));
    const rock = new THREE.DodecahedronGeometry(1, 0).translate(0, 0.3, 0);
    strips.push(new Strip(grp, [[rock, lam('#7d7f78')]], 14, 30, (it) => { it.x = side() * (half + rand(1.8, 6)); const s = rand(0.4, 1.1); it.sx = s; it.sy = s * 0.7; it.sz = s; it.ry = rand(0, 6); }));
  } else if (id === 'motorway') {
    // central reservation barrier (static rail + scrolling posts)
    const rail = new THREE.Mesh(BOX, lam('#b9bec4'));
    rail.scale.set(0.12, 0.35, 460); rail.position.set(half - 0.6 + 0.1, 0.7, -210); grp.add(rail);
    const rail2 = rail.clone(); rail2.position.x = -half - 1.6; grp.add(rail2);
    const reserve = new THREE.Mesh(BOX, lam('#4e7a3a')); reserve.scale.set(3, 0.05, 460); reserve.position.set(half + 1.2, 0.0, -210); grp.add(reserve);
    const post = new THREE.BoxGeometry(0.12, 0.75, 0.12).translate(0, 0.37, 0);
    strips.push(new Strip(grp, [[post, lam('#8a9096')]], 110, 4, (it) => { it.x = half - 0.5; }));
    strips.push(new Strip(grp, [[post, lam('#8a9096')]], 110, 4, (it) => { it.x = -half - 1.6; }, 2));
    // lampposts over the road
    const pole = new THREE.CylinderGeometry(0.12, 0.16, 10, 6).translate(0, 5, 0);
    const arm = new THREE.BoxGeometry(3.2, 0.14, 0.14).translate(-1.6, 9.9, 0);
    const lamp = new THREE.BoxGeometry(0.9, 0.18, 0.4).translate(-3.1, 9.8, 0);
    strips.push(new Strip(grp, [[pole, lam('#9aa0a6')], [arm, lam('#9aa0a6')], [lamp, basic('#fff6d8')]], 13, 34, (it) => { it.x = half + 0.9; }));
    // fence + trees on the verge
    const fpost = new THREE.BoxGeometry(0.15, 1.3, 0.15).translate(0, 0.65, 0);
    strips.push(new Strip(grp, [[fpost, lam('#6b5a44')]], 90, 5, (it) => { it.x = -half - 7; }));
    const blob = new THREE.IcosahedronGeometry(2.2, 0).translate(0, 3.2, 0);
    const trunk = new THREE.CylinderGeometry(0.25, 0.3, 2.2, 6).translate(0, 1.1, 0);
    strips.push(new Strip(grp, [[blob, lam('#ffffff')], [trunk, lam('#5a3d26')]], 45, 10, (it) => { it.x = Math.random() < 0.7 ? -(half + rand(9, 40)) : half + rand(6, 40); const s = rand(0.8, 1.8); it.sx = it.sy = it.sz = s; it.ry = rand(0, 6); it.col = pick(['#3f7a34', '#4a8a3c', '#376b2e', '#5a8f3e']); }));
    // overpass bridge
    const deck = new THREE.BoxGeometry(46, 1.4, 9).translate(0, 7.2, 0);
    const lip = new THREE.BoxGeometry(46, 0.9, 0.4).translate(0, 8.3, -4.4);
    const pier = new THREE.BoxGeometry(1.4, 6.6, 6).translate(0, 3.3, 0);
    strips.push(new Strip(grp, [[deck, lam('#a7a49c')], [lip, lam('#8d8a83')]], 1, 560, (it) => { it.x = 0; }, 250));
    strips.push(new Strip(grp, [[pier, lam('#9c998f')]], 1, 560, (it) => { it.x = -half - 3.2; }, 250));
    strips.push(new Strip(grp, [[pier, lam('#9c998f')]], 1, 560, (it) => { it.x = half + 2.6; }, 250));
    // sign gantry
    const gp = new THREE.BoxGeometry(0.35, 8, 0.35).translate(0, 4, 0);
    const gbeam = new THREE.BoxGeometry(E.roadW + 5, 0.5, 0.5).translate(-0.6, 7.6, 0);
    const sign = new THREE.BoxGeometry(5.5, 2.4, 0.15).translate(-3.6, 6.3, 0.1);
    const sign2 = new THREE.BoxGeometry(5.5, 2.4, 0.15).translate(2.5, 6.3, 0.1);
    strips.push(new Strip(grp, [[gp, lam('#9aa0a6')]], 1, 430, (it) => { it.x = -half - 2; }, 120));
    strips.push(new Strip(grp, [[gp, lam('#9aa0a6')]], 1, 430, (it) => { it.x = half + 1.6; }, 120));
    strips.push(new Strip(grp, [[gbeam, lam('#9aa0a6')], [sign, lam('#1b4fb5', { emissive: '#0a2050' })], [sign2, lam('#1b4fb5', { emissive: '#0a2050' })]], 1, 430, (it) => { it.x = 0; }, 120));
  } else {
    // pavements
    for (const sx of [-1, 1]) {
      const pav = new THREE.Mesh(BOX, lam('#4a4b52')); pav.scale.set(4, 0.25, 460); pav.position.set(sx * (half + 2), 0.12, -210); grp.add(pav);
      const kerb = new THREE.Mesh(BOX, lam('#8a8c92')); kerb.scale.set(0.25, 0.27, 460); kerb.position.set(sx * (half + 0.1), 0.13, -210); grp.add(kerb);
    }
    // buildings, 3 height classes per side
    const heights = [16, 30, 52];
    for (const sx of [-1, 1]) heights.forEach((hgt, k) => {
      const floors = Math.round(hgt / 3.2);
      const tex = windowTexture(floors);
      const geo = new THREE.BoxGeometry(1, hgt, 1).translate(0, hgt / 2, 0);
      const mat = new THREE.MeshLambertMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.9 });
      const cap = new THREE.BoxGeometry(1.02, 0.8, 1.02).translate(0, hgt + 0.4, 0);
      strips.push(new Strip(grp, [[geo, mat], [cap, lam('#22232b')]], 12, 39, (it) => {
        const bw = rand(10, 15);
        it.sx = bw; it.sz = rand(10, 12.5); it.sy = rand(0.85, 1.15);
        it.x = sx * (half + 4.2 + bw / 2 + rand(0, 3));
      }, k * 13 + (sx > 0 ? 6 : 0)));
    });
    // street lights
    const pole = new THREE.CylinderGeometry(0.1, 0.13, 7, 6).translate(0, 3.5, 0);
    const head = new THREE.BoxGeometry(1.0, 0.2, 0.4).translate(-0.6, 7, 0);
    const glow = new THREE.PlaneGeometry(4.5, 4.5).rotateX(-Math.PI / 2).translate(-0.6, 0.04, 0);
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xffb860, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending });
    strips.push(new Strip(grp, [[pole, lam('#55575e')], [head, basic('#ffe2a8')], [glow, glowMat]], 16, 26, (it) => { it.x = half + 0.8; it.ry = 0; }));
    strips.push(new Strip(grp, [[pole, lam('#55575e')], [head, basic('#ffe2a8')], [glow, glowMat]], 16, 26, (it) => { it.x = -half - 0.8; it.ry = Math.PI; }, 13));
    // bollards
    const boll = new THREE.CylinderGeometry(0.1, 0.1, 0.9, 6).translate(0, 0.45, 0);
    strips.push(new Strip(grp, [[boll, lam('#c9a227', { emissive: '#3a2d00' })]], 60, 7, (it) => { it.x = side() * (half + 0.6); }));
  }
  return strips;
}

// ---------------------------------------------------------------- environment
let env = null; // { id, E, grp, strips, roadTex, groundTex }
function loadEnv(id) {
  if (env) {
    scene.remove(env.grp);
    const shared = new Set([BOX, WHEEL, SHADOW_GEO]), cached = new Set(matCache.values());
    env.grp.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
      if (o.geometry && !shared.has(o.geometry)) o.geometry.dispose();
      const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of mats) { if (m.map) m.map.dispose(); if (!cached.has(m)) m.dispose(); }
    });
  }
  const E = ENVS[id];
  const grp = new THREE.Group(); scene.add(grp);
  scene.background = new THREE.Color(E.sky);
  scene.fog = new THREE.Fog(E.fog, E.fogNear, E.fogFar);
  hemi.color.set(E.hemi[0]); hemi.groundColor.set(E.hemi[1]); hemi.intensity = E.hemi[2];
  sun.intensity = E.sun;
  const LEN = 460;
  const roadTex = roadTexture(id, E); roadTex.repeat.set(1, LEN / E.tile);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(E.roadW, LEN).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: roadTex }));
  road.position.set(0, 0.01, -LEN / 2 + 20); grp.add(road);
  const groundTex = groundTexture(E); groundTex.repeat.set(70, LEN / 8);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(560, LEN).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: groundTex }));
  ground.position.set(0, -0.01, -LEN / 2 + 20); grp.add(ground);
  if (id === 'motorway') { // hard shoulder strip already part of road; add a far horizon hill line
    const hill = new THREE.Mesh(new THREE.BoxGeometry(900, 30, 10), lam('#7fa89a')); hill.position.set(0, -6, -440); grp.add(hill);
  }
  if (id === 'city') { // skyline silhouette
    for (let i = 0; i < 26; i++) {
      const h = rand(30, 110), m = new THREE.Mesh(BOX, lam('#161b33')); m.scale.set(rand(14, 30), h, 10);
      m.position.set(rand(-220, 220), h / 2, -430); grp.add(m);
    }
  }
  const strips = buildScenery(id, E, grp);
  env = { id, E, grp, strips, roadTex, groundTex, LEN };
  clearTraffic();
}

function scrollWorld(ds) {
  env.roadTex.offset.y += ds / env.E.tile;
  env.groundTex.offset.y += ds / 8;
  for (const s of env.strips) s.update(ds);
}

// ---------------------------------------------------------------- traffic
let traffic = [];
function clearTraffic() { for (const t of traffic) scene.remove(t.mesh); traffic = []; }
function weighted(list) { let tot = 0; for (const [, w] of list) tot += w; let r = Math.random() * tot; for (const [v, w] of list) { if ((r -= w) <= 0) return v; } return list[0][0]; }
function spawnTraffic(t, initial) {
  const E = env.E;
  for (let tries = 0; tries < 12; tries++) {
    const li = (Math.random() * E.lanes.length) | 0, lane = E.lanes[li];
    const z = initial ? -rand(70, 420) : -rand(320, 430);
    if (traffic.some((o) => o !== t && o.li === li && Math.abs(o.z - z) < 28)) continue;
    let type = weighted(E.types);
    if ((type === 'lorry' || type === 'bus') && !lane.heavy && Math.random() < 0.7) type = 'car';
    if (t.mesh) scene.remove(t.mesh);
    Object.assign(t, buildTraffic(type, lane.dir));
    t.li = li; t.dir = lane.dir; t.x = lane.x; t.tx = lane.x; t.z = z; t.passed = false;
    t.base = rand(lane.spd[0], lane.spd[1]) * MPH * WORLD_SCALE; t.speed = t.base;
    t.mesh.position.set(t.x, 0, t.z); scene.add(t.mesh);
    t.changeT = rand(3, 9);
    return true;
  }
  t.z = 999; return false;
}
function ensureTraffic() {
  while (traffic.length < env.E.traffic) { const t = {}; traffic.push(t); spawnTraffic(t, true); }
}

// ---------------------------------------------------------------- speed lines
const SL_N = 80;
const slPos = new Float32Array(SL_N * 6);
const slData = [];
const slGeo = new THREE.BufferGeometry(); slGeo.setAttribute('position', new THREE.BufferAttribute(slPos, 3));
const slMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
const speedLines = new THREE.LineSegments(slGeo, slMat); speedLines.frustumCulled = false; scene.add(speedLines);
function placeLine(d, z) { const a = rand(0, Math.PI * 2), r = rand(3.5, 11); d.x = Math.cos(a) * r; d.y = 2.2 + Math.sin(a) * r * 0.55; if (d.y < 0.3) d.y = rand(0.3, 1); d.z = z; }
for (let i = 0; i < SL_N; i++) { const d = {}; placeLine(d, rand(-140, 8)); slData.push(d); }
function updateSpeedLines(ds, sf, cx) {
  slMat.opacity = clamp((sf - 0.35) * 1.3, 0, 0.55);
  const len = 2 + sf * 14;
  for (let i = 0; i < SL_N; i++) {
    const d = slData[i]; d.z += ds * 1.5;
    if (d.z > 8) placeLine(d, d.z - 150);
    const o = i * 6;
    slPos[o] = d.x + cx; slPos[o + 1] = d.y; slPos[o + 2] = d.z;
    slPos[o + 3] = d.x + cx; slPos[o + 4] = d.y; slPos[o + 5] = d.z - len;
  }
  slGeo.attributes.position.needsUpdate = true;
}

// ---------------------------------------------------------------- particles (sparks / debris / smoke)
const PN = 140;
const pPos = new Float32Array(PN * 3), pCol = new Float32Array(PN * 3);
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
const pMat = new THREE.PointsMaterial({ size: 0.16, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
const points = new THREE.Points(pGeo, pMat); points.frustumCulled = false; scene.add(points);
const parts = []; for (let i = 0; i < PN; i++) parts.push({ life: 0 });
let pIdx = 0;
function emit(x, y, z, vx, vy, vz, col, life) {
  const p = parts[pIdx]; pIdx = (pIdx + 1) % PN;
  Object.assign(p, { x, y, z, vx, vy, vz, life, max: life }); _c.set(col); p.r = _c.r; p.g = _c.g; p.b = _c.b;
}
function updateParticles(dt, ds) {
  for (let i = 0; i < PN; i++) {
    const p = parts[i];
    if (p.life > 0) {
      p.life -= dt; p.vy -= 12 * dt; p.x += p.vx * dt; p.y = Math.max(0.05, p.y + p.vy * dt); p.z += p.vz * dt + ds;
      const k = Math.max(0, p.life / p.max);
      pPos[i * 3] = p.x; pPos[i * 3 + 1] = p.y; pPos[i * 3 + 2] = p.z;
      pCol[i * 3] = p.r * k; pCol[i * 3 + 1] = p.g * k; pCol[i * 3 + 2] = p.b * k;
    } else { pPos[i * 3 + 1] = -100; }
  }
  pGeo.attributes.position.needsUpdate = true; pGeo.attributes.color.needsUpdate = true;
}

// ---------------------------------------------------------------- best-distance gate + ghost
const gate = new THREE.Group();
{
  const gm = new THREE.MeshBasicMaterial({ color: 0x7fe9ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  const pillar = new THREE.Mesh(BOX, gm); pillar.scale.set(0.3, 6, 0.3);
  const p1 = pillar.clone(), p2 = pillar.clone();
  const beam = new THREE.Mesh(BOX, gm); beam.scale.set(1, 0.5, 0.3); beam.position.y = 6;
  const line = new THREE.Mesh(BOX, gm); line.scale.set(1, 0.05, 0.6); line.position.y = 0.03;
  gate.add(p1, p2, beam, line);
  gate.userData = { p1, p2, beam, line };
  gate.visible = false; scene.add(gate);
}
function sizeGate() {
  const w = env.E.roadW; const { p1, p2, beam, line } = gate.userData;
  p1.position.set(-w / 2, 3, 0); p2.position.set(w / 2, 3, 0); beam.scale.x = w + 0.3; line.scale.x = w;
}

// ---------------------------------------------------------------- audio
let AC = null, eng = null, windNode = null;
function audioInit() {
  if (AC || !S.sound) return;
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    const master = AC.createGain(); master.gain.value = 0.9; master.connect(AC.destination);
    const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    const eg = AC.createGain(); eg.gain.value = 0;
    const o1 = AC.createOscillator(); o1.type = 'sawtooth';
    const o2 = AC.createOscillator(); o2.type = 'square';
    const o2g = AC.createGain(); o2g.gain.value = 0.35;
    o1.connect(lp); o2.connect(o2g); o2g.connect(lp); lp.connect(eg); eg.connect(master);
    o1.start(); o2.start();
    eng = { o1, o2, lp, eg };
    const buf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = AC.createBufferSource(); src.buffer = buf; src.loop = true;
    const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = 0.6;
    const wg = AC.createGain(); wg.gain.value = 0;
    src.connect(bp); bp.connect(wg); wg.connect(master); src.start();
    windNode = { wg, bp, buf, master };
  } catch (e) { AC = null; }
}
function audioUpdate(mph, active) {
  if (!AC) return;
  const t = AC.currentTime;
  const gear = Math.min(6, Math.floor(mph / 28));
  const rpm = (mph - gear * 28) / 28;
  const f = 55 + gear * 9 + rpm * 85;
  eng.o1.frequency.setTargetAtTime(f, t, 0.05);
  eng.o2.frequency.setTargetAtTime(f * 0.5, t, 0.05);
  eng.lp.frequency.setTargetAtTime(500 + rpm * 900 + gear * 120, t, 0.05);
  eng.eg.gain.setTargetAtTime(active && S.sound ? 0.06 : 0, t, 0.1);
  windNode.wg.gain.setTargetAtTime(active && S.sound ? Math.pow(mph / 180, 2) * 0.35 : 0, t, 0.15);
  windNode.bp.frequency.setTargetAtTime(400 + mph * 6, t, 0.2);
}
function sfxNoise(dur, f0, f1, vol, type = 'bandpass') {
  if (!AC || !S.sound) return;
  const t = AC.currentTime;
  const src = AC.createBufferSource(); src.buffer = windNode.buf;
  const f = AC.createBiquadFilter(); f.type = type; f.Q.value = 1.2;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = AC.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f); f.connect(g); g.connect(windNode.master); src.start(t, Math.random()); src.stop(t + dur + 0.05);
}
function sfxTone(freq, dur, vol = 0.1, type = 'triangle', slide = 0) {
  if (!AC || !S.sound) return;
  const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq + slide, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(windNode.master); o.start(t); o.stop(t + dur + 0.05);
}
const buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

// ---------------------------------------------------------------- game state
let state = 'menu'; // menu | garage | play | crash | over | paused
let player = null, playerSpec = null;
const P = { x: 0, vx: 0, tx: 0, mph: 0, target: 60, yaw: 0, roll: 0 };
let run = null;
let garageIdx = 0;
let camShake = 0, fovNow = 72;
const camLook = new THREE.Vector3();

function carSpec(id) { return CARS.find((c) => c.id === id) || CARS[0]; }
function paintOf(id) { return S.paint[id] || carSpec(id).col; }
function setPlayerCar(id, paint) {
  if (player) scene.remove(player);
  playerSpec = carSpec(id);
  player = buildCar(playerSpec, paint || paintOf(id));
  scene.add(player);
}

function startRun() {
  audioInit(); if (AC && AC.state === 'suspended') AC.resume();
  if (!env || env.id !== S.env) loadEnv(S.env); else clearTraffic();
  sizeGate();
  setPlayerCar(S.car);
  Object.assign(P, { x: env.E.lanes[0].x, vx: 0, tx: env.E.lanes[0].x, mph: 45, target: 60, yaw: 0, roll: 0 });
  ensureTraffic();
  for (const t of traffic) if (Math.abs(t.x - P.x) < 2.5 && t.z > -90) { t.z = -rand(120, 300); }
  const g = loadGhost(S.env);
  run = {
    t: 0, dist: 0, coinsF: 0, coins: 0, near: 0, combo: 0, comboT: 0, topMph: 0,
    rec: { d: [], x: [] }, recT: 0,
    ghost: g, ghostMesh: null, ghostDone: false, beatGhost: false, best: S.best[S.env] || 0,
    crashT: 0, flip: null,
  };
  if (g && g.d && g.d.length > 3) {
    run.ghostMesh = buildCar(carSpec(g.car), '#ffffff', true);
    scene.add(run.ghostMesh);
  }
  state = 'play';
  showScreen(null);
  $('hud').classList.add('on');
  updateHud(true);
  const hint = $('hint');
  hint.classList.add('on');
  clearTimeout(hint._t); hint._t = setTimeout(() => hint.classList.remove('on'), S.seenHint ? 2500 : 6000);
  S.seenHint = true; save();
}

function endRunCleanup() {
  if (run && run.ghostMesh) scene.remove(run.ghostMesh);
  gate.visible = false;
}

// ---------------------------------------------------------------- input
const touch = { id: null, sx: 0, sy: 0, st: 0, baseTx: 0 };
canvas.addEventListener('pointerdown', (e) => {
  if (state !== 'play') return;
  touch.id = e.pointerId; touch.sx = e.clientX; touch.sy = e.clientY; touch.st = performance.now(); touch.baseTx = P.tx;
  try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
});
canvas.addEventListener('pointermove', (e) => {
  if (state !== 'play' || e.pointerId !== touch.id) return;
  const sens = (env.E.bounds * 2 * 1.15) / Math.min(window.innerWidth, 520);
  P.tx = clamp(touch.baseTx + (e.clientX - touch.sx) * sens, -env.E.bounds + playerSpec.w / 2, env.E.bounds - playerSpec.w / 2);
});
function endTouch(e) {
  if (e.pointerId !== touch.id) return;
  touch.id = null;
  if (state !== 'play') return;
  const dt = performance.now() - touch.st, dx = e.clientX - touch.sx, dy = e.clientY - touch.sy;
  if (dt < 380 && Math.abs(dy) > 45 && Math.abs(dy) > Math.abs(dx) * 1.6) {
    P.tx = touch.baseTx; // a flick isn't a steer
    if (dy < 0) changeSpeed(1); else changeSpeed(-1);
  }
}
canvas.addEventListener('pointerup', endTouch);
canvas.addEventListener('pointercancel', endTouch);
window.addEventListener('keydown', (e) => {
  if (state !== 'play') return;
  const b = env.E.bounds - playerSpec.w / 2;
  if (e.key === 'ArrowLeft') P.tx = clamp(P.tx - 1.8, -b, b);
  if (e.key === 'ArrowRight') P.tx = clamp(P.tx + 1.8, -b, b);
  if (e.key === 'ArrowUp') changeSpeed(1);
  if (e.key === 'ArrowDown') changeSpeed(-1);
});
function changeSpeed(d) {
  const nt = clamp(P.target + d * SPEED_STEP, 40, playerSpec.top);
  if (nt === P.target) { flashTarget(d > 0 ? 'MAX' : 'MIN'); return; }
  P.target = nt;
  flashTarget((d > 0 ? '▲ ' : '▼ ') + P.target);
  sfxTone(d > 0 ? 520 : 300, 0.12, 0.06, 'triangle', d > 0 ? 200 : -100);
  buzz(8);
}

// ---------------------------------------------------------------- update
function updatePlay(dt) {
  const E = env.E, spec = playerSpec;
  // speed
  const accel = P.mph < P.target ? spec.accel * (1 - (P.mph / (spec.top + 20)) * 0.5) : -spec.accel * 2.2;
  P.mph = P.mph < P.target ? Math.min(P.target, P.mph + accel * dt) : Math.max(P.target, P.mph + accel * dt);
  const v = P.mph * MPH * WORLD_SCALE, ds = v * dt;
  run.dist += ds; run.t += dt; run.topMph = Math.max(run.topMph, P.mph);

  // steering: spring towards finger target, car-specific grip
  const K = 34 * spec.steer, D = 2 * Math.sqrt(K) * (0.55 + 0.4 * spec.grip);
  const ax = (P.tx - P.x) * K - P.vx * D;
  P.vx = clamp(P.vx + ax * dt, -15 * spec.steer, 15 * spec.steer);
  P.x += P.vx * dt;
  const b = E.bounds - spec.w / 2;
  if (P.x < -b || P.x > b) {
    const s = Math.sign(P.x); P.x = s * b; P.vx = 0; if (Math.sign(P.tx) === s && Math.abs(P.tx) > b) P.tx = s * b;
    P.mph = Math.max(30, P.mph - 18 * dt);
    if (Math.random() < 0.8) emit(P.x + s * spec.w / 2, 0.4, 1, -s * rand(1, 4), rand(1, 4), rand(2, 8), '#ffb347', 0.4);
    camShake = Math.max(camShake, 0.08);
  }
  P.yaw = lerp(P.yaw, -Math.atan2(P.vx, Math.max(v, 8)) * 1.6, Math.min(1, dt * 12));
  P.roll = lerp(P.roll, clamp(-ax * 0.0035 / (0.6 + 0.4 * spec.grip), -0.08, 0.08), Math.min(1, dt * 8));
  player.position.set(P.x, 0, 0);
  player.rotation.set(0, P.yaw, P.roll);

  scrollWorld(ds);

  // traffic
  for (const t of traffic) {
    // keep distance from the vehicle in front in the same lane
    let spd = t.base;
    for (const o of traffic) if (o !== t && o.li === t.li && o.dir === t.dir) {
      const ahead = t.dir > 0 ? t.z - o.z : o.z - t.z; // positive if o is ahead of t
      if (ahead > 0 && ahead < (t.len + o.len) / 2 + 9) spd = Math.min(spd, o.speed * 0.98);
    }
    t.speed = lerp(t.speed, spd, Math.min(1, dt * 3));
    // occasional lane change (only far ahead, so it's fair)
    t.changeT -= dt;
    if (t.changeT < 0) {
      t.changeT = rand(4, 10);
      if (t.z < -70 && t.type !== 'bus' && Math.random() < 0.45) {
        const opts = E.lanes.map((l, i) => i).filter((i) => i !== t.li && E.lanes[i].dir === t.dir && Math.abs(i - t.li) === 1);
        const ni = opts.length ? pick(opts) : -1;
        if (ni >= 0 && !traffic.some((o) => o !== t && o.li === ni && Math.abs(o.z - t.z) < 22)) { t.li = ni; t.tx = E.lanes[ni].x; }
      }
    }
    t.x = lerp(t.x, t.tx, Math.min(1, dt * 1.1));
    const rel = t.dir > 0 ? v - t.speed : v + t.speed;
    const prevZ = t.z; t.z += rel * dt;
    t.mesh.position.set(t.x, 0, t.z);
    t.mesh.rotation.y = (t.dir < 0 ? Math.PI : 0) - (t.tx - t.x) * 0.05 * t.dir;

    // collision
    const dx = Math.abs(t.x - P.x), dz = Math.abs(t.z);
    if (dx < (t.w + spec.w) / 2 * 0.88 && dz < (t.len + spec.len) / 2 * 0.9) { crash(t, rel); return; }
    // near miss: we just passed it
    if (!t.passed && prevZ < 0 && t.z >= 0) {
      t.passed = true;
      const gap = dx - (t.w + spec.w) / 2;
      if (gap < 1.1 && P.mph > 45) nearMiss(t, gap);
    }
    if (t.z > 40 || t.z < -480) spawnTraffic(t, false);
  }

  // coins: by distance, double over 100 mph
  run.coinsF += (ds / 100) * (P.mph >= 100 ? 2 : 1);
  if (run.coinsF >= 1) { const n = Math.floor(run.coinsF); run.coinsF -= n; run.coins += n; }
  if (run.comboT > 0) { run.comboT -= dt; if (run.comboT <= 0) run.combo = 0; }

  // ghost recording (10 samples / s)
  run.recT += dt;
  while (run.recT >= 0.1) { run.recT -= 0.1; run.rec.d.push(Math.round(run.dist * 10) / 10); run.rec.x.push(Math.round(P.x * 100) / 100); }

  updateGhost();
  updateCamera(dt, P.mph);
  updateSpeedLines(ds, speedFrac(P.mph), P.x);
  updateParticles(dt, ds);
  audioUpdate(P.mph, true);
  updateHud();
}

function ghostAt(time) {
  const g = run.ghost; const f = time / 0.1; const i = Math.floor(f);
  if (i >= g.d.length - 1) return { d: g.d[g.d.length - 1], x: g.x[g.x.length - 1], done: true };
  const k = f - i;
  return { d: lerp(g.d[i], g.d[i + 1], k), x: lerp(g.x[i], g.x[i + 1], k), dx: (g.x[i + 1] - g.x[i]) * 10, done: false };
}
function updateGhost() {
  // best-distance gate
  if (run.best > 0) {
    const gz = -(run.best - run.dist);
    gate.visible = gz > -420 && gz < 30; gate.position.z = gz;
    if (!run.beatGhost && run.dist > run.best) {
      run.beatGhost = true; popup('NEW BEST!', 'best'); sfxTone(660, 0.18, 0.1); setTimeout(() => sfxTone(990, 0.25, 0.1), 140); buzz([20, 40, 20]);
    }
  }
  if (!run.ghostMesh) return;
  const g = ghostAt(run.t);
  const z = -(g.d - run.dist);
  if (g.done && !run.ghostDone) {
    run.ghostDone = true;
    if (z > -300 && z < 30) { for (let i = 0; i < 30; i++) emit(g.x, 0.8, z, rand(-6, 6), rand(2, 9), rand(-6, 6), '#7fe9ff', 0.9); }
    run.ghostMesh.visible = false;
  }
  if (!run.ghostDone) {
    run.ghostMesh.visible = z > -420 && z < 25;
    run.ghostMesh.position.set(g.x, 0, z);
    run.ghostMesh.rotation.y = -Math.atan2(g.dx || 0, 30) * 1.4;
  }
}

function nearMiss(t, gap) {
  run.near++; run.combo = Math.min(run.combo + 1, 9); run.comboT = 3;
  const coins = 3 * run.combo; run.coins += coins;
  popup((gap < 0.45 ? 'INCHES! ' : 'NEAR MISS ') + '+' + coins + (run.combo > 1 ? '  x' + run.combo : ''), 'near');
  sfxNoise(0.35, 2500, 500, 0.35);
  camShake = Math.max(camShake, 0.18);
  buzz(12);
}

function crash(t, rel) {
  state = 'crash';
  run.crashT = 0;
  run.flip = { vy: 5 + Math.min(8, rel * 0.08), spin: rand(-6, 6), rollv: rand(4, 9) * (Math.random() < 0.5 ? -1 : 1), y: 0, vx: (P.x - t.x) * 3 };
  camShake = 0.9;
  for (let i = 0; i < 40; i++) emit(P.x, 0.8, -1, rand(-6, 6), rand(2, 8), rand(-8, 2), pick(['#ffb347', '#ff5a2a', '#ffffff', paintOf(S.car)]), rand(0.6, 1.3));
  sfxNoise(0.9, 1800, 120, 0.9, 'lowpass');
  sfxTone(90, 0.5, 0.25, 'sawtooth', -50);
  buzz([60, 40, 90]);
  $('hint').classList.remove('on');
}

function updateCrash(dt) {
  run.crashT += dt;
  const f = run.flip;
  P.mph = Math.max(0, P.mph - 120 * dt);
  const v = P.mph * MPH * WORLD_SCALE, ds = v * dt * 0.4;
  scrollWorld(ds);
  for (const t of traffic) { const rel = t.dir > 0 ? v * 0.4 - t.speed * 0.3 : v * 0.4 + t.speed * 0.3; t.z += rel * dt; t.mesh.position.z = t.z; }
  f.vy -= 22 * dt; f.y = Math.max(0, f.y + f.vy * dt); if (f.y === 0 && f.vy < 0) { f.vy *= -0.3; f.spin *= 0.6; f.rollv *= 0.5; }
  P.x += f.vx * dt; f.vx *= 0.97;
  player.position.set(P.x, f.y, player.position.z + ds * 0.2);
  player.rotation.y += f.spin * dt; player.rotation.z += f.rollv * dt;
  if (run.crashT < 0.6) emit(P.x, f.y + 0.6, player.position.z, rand(-2, 2), rand(1, 3), rand(-2, 2), '#666', 0.8);
  updateCamera(dt, P.mph, true);
  updateSpeedLines(ds, 0, P.x);
  updateParticles(dt, ds);
  audioUpdate(P.mph * 0.3, run.crashT < 0.4);
  if (run.crashT > 1.7) gameOver();
}

function speedFrac(mph) { return clamp((mph - 35) / 130, 0, 1); }

function updateCamera(dt, mph, crashed = false) {
  const sf = speedFrac(mph);
  const portrait = camera.aspect < 1;
  const baseFov = portrait ? 74 : 58;
  const fovT = baseFov + sf * (portrait ? 30 : 24);
  fovNow = lerp(fovNow, fovT, Math.min(1, dt * 3));
  camera.fov = fovNow; camera.updateProjectionMatrix();
  const cx = P.x * 0.82;
  const ty = (portrait ? 3.0 : 2.5) - sf * 0.5, tz = (portrait ? 8.4 : 7.2) + sf * 0.5 + (crashed ? 4 : 0);
  camera.position.x = lerp(camera.position.x, cx, Math.min(1, dt * 6));
  camera.position.y = lerp(camera.position.y, ty + (crashed ? 2 : 0), Math.min(1, dt * 3));
  camera.position.z = lerp(camera.position.z, tz, Math.min(1, dt * 3));
  camLook.set(P.x * 0.9, 0.4, -24);
  camera.lookAt(camLook);
  // shake: constant rumble at high speed + hits
  const rumble = Math.max(0, mph - 70) / 130 * 0.05;
  camShake = Math.max(0, camShake - dt * 1.6);
  const amp = rumble + camShake * 0.5;
  camera.position.x += (Math.random() - 0.5) * amp; camera.position.y += (Math.random() - 0.5) * amp;
  camera.rotation.z += (P.roll || 0) * 0.35 + (Math.random() - 0.5) * camShake * 0.04;
  $('vignette').style.opacity = (sf * 0.9).toFixed(2);
}

// menu / garage background drive
let menuT = 0;
function updateMenu(dt) {
  menuT += dt;
  const mph = state === 'garage' ? 0 : 38;
  const ds = mph * MPH * WORLD_SCALE * dt;
  scrollWorld(ds);
  updateParticles(dt, ds);
  updateSpeedLines(ds, 0, 0);
  if (player) { player.position.set(0, 0, 0); player.rotation.set(0, state === 'garage' ? menuT * 0.4 : 0, 0); }
  if (state === 'garage') {
    camera.fov = camera.aspect < 1 ? 58 : 42; camera.updateProjectionMatrix();
    camera.position.set(Math.sin(-2.3) * 11, 2.6, Math.cos(-2.3) * 11);
    camera.lookAt(0, -1.4, 0);
  } else {
    camera.fov = camera.aspect < 1 ? 70 : 55; camera.updateProjectionMatrix();
    const a = Math.PI - 0.55 + Math.sin(menuT * 0.3) * 0.25;
    camera.position.set(Math.sin(a) * 11, 2.2, Math.cos(a) * 11);
    camera.lookAt(0, -1.7, 0);
  }
  audioUpdate(0, false);
  $('vignette').style.opacity = 0;
}

// ---------------------------------------------------------------- HUD / screens
const hud = { dist: $('hDist'), gap: $('hGap'), coins: $('hCoins'), mph: $('hMph'), target: $('hTarget'), bar: $('hBar') };
let lastHud = {};
function updateHud(force) {
  const d = Math.floor(run.dist);
  if (force || lastHud.d !== d) { hud.dist.textContent = d.toLocaleString() + ' m'; lastHud.d = d; }
  if (force || lastHud.c !== run.coins) { hud.coins.textContent = run.coins; lastHud.c = run.coins; }
  const m = Math.round(P.mph);
  if (force || lastHud.m !== m) { hud.mph.textContent = m; lastHud.m = m; hud.bar.style.width = clamp(P.mph / playerSpec.top * 100, 0, 100) + '%'; }
  if (force || lastHud.t !== P.target) { hud.target.textContent = 'cruise ' + P.target; lastHud.t = P.target; }
  // ghost gap
  let txt = '', cls = '';
  if (run.ghostMesh) {
    if (run.ghostDone) { txt = 'Ghost crashed at ' + Math.round(run.ghost.d[run.ghost.d.length - 1]).toLocaleString() + ' m'; cls = 'ahead'; }
    else { const g = ghostAt(run.t); const gap = Math.round(run.dist - g.d); txt = gap >= 0 ? 'Ghost  +' + gap + ' m ahead' : 'Ghost  ' + (-gap) + ' m behind'; cls = gap >= 0 ? 'ahead' : 'behind'; }
  } else if (run.best) txt = 'Best ' + Math.round(run.best).toLocaleString() + ' m';
  if (force || lastHud.g !== txt) { hud.gap.textContent = txt; hud.gap.className = 'gap ' + cls; lastHud.g = txt; }
}
function popup(text, cls) {
  const el = document.createElement('div'); el.className = 'pop ' + (cls || ''); el.textContent = text;
  $('pops').appendChild(el); setTimeout(() => el.remove(), 1300);
}
let targetT = null;
function flashTarget(txt) {
  const el = $('tflash'); el.textContent = txt; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
}

function showScreen(id) {
  for (const s of document.querySelectorAll('.screen')) s.classList.toggle('on', s.id === id);
  $('hud').classList.toggle('on', id === null && (state === 'play' || state === 'crash'));
}

function totalKm() { return (S.total / 1000).toFixed(1); }
function envUnlocked(id) { return S.total >= ENVS[id].unlock; }
function renderMenu() {
  $('mCoins').textContent = S.coins.toLocaleString();
  const id = S.env, E = ENVS[id], un = envUnlocked(id);
  $('envName').textContent = E.name;
  $('envBest').textContent = un ? (S.best[id] ? 'Best ' + Math.round(S.best[id]).toLocaleString() + ' m' : 'No runs yet') : 'Locked';
  $('envLock').textContent = un ? '' : 'Drive ' + (E.unlock / 1000) + ' km in total to unlock  (' + totalKm() + ' / ' + (E.unlock / 1000) + ')';
  $('envDots').innerHTML = ENV_ORDER.map((e) => '<i class="' + (e === id ? 'on' : '') + '"></i>').join('');
  $('bPlay').disabled = !un;
  $('bPlay').textContent = un ? 'DRIVE' : 'LOCKED';
  $('bSound').textContent = S.sound ? 'Sound on' : 'Sound off';
  $('mCar').textContent = carSpec(S.car).name;
}
function cycleEnv(d) {
  const i = ENV_ORDER.indexOf(S.env);
  S.env = ENV_ORDER[(i + d + ENV_ORDER.length) % ENV_ORDER.length]; save();
  loadEnv(S.env); renderMenu();
}
function goMenu() {
  endRunCleanup();
  state = 'menu';
  if (!env || env.id !== S.env) loadEnv(S.env); else clearTraffic();
  setPlayerCar(S.car);
  showScreen('menu'); renderMenu();
}

function renderGarage() {
  const c = CARS[garageIdx], owned = S.owned.includes(c.id);
  setPlayerCar(c.id, paintOf(c.id));
  $('gName').textContent = c.name;
  $('gCoins').textContent = S.coins.toLocaleString();
  const stat = (v, max) => '<b style="width:' + Math.round(clamp(v / max, 0.05, 1) * 100) + '%"></b>';
  $('gStats').innerHTML =
    '<div class="st"><span>Top speed</span><i>' + stat(c.top - 60, 140) + '</i><em>' + c.top + ' mph</em></div>' +
    '<div class="st"><span>Acceleration</span><i>' + stat(c.accel, 30) + '</i><em></em></div>' +
    '<div class="st"><span>Handling</span><i>' + stat(c.steer * c.grip, 1.9) + '</i><em></em></div>';
  const btn = $('gBuy');
  if (owned) { btn.textContent = S.car === c.id ? 'SELECTED' : 'SELECT'; btn.disabled = S.car === c.id; btn.className = 'btn'; }
  else { btn.textContent = 'BUY  ' + c.price.toLocaleString(); btn.disabled = S.coins < c.price; btn.className = 'btn buy'; }
  $('gPaint').style.display = owned ? '' : 'none';
  $('gPaint').innerHTML = PAINTS.map((p) => '<button class="sw' + (paintOf(c.id) === p ? ' on' : '') + '" data-p="' + p + '" style="background:' + p + '" aria-label="Paint"></button>').join('');
  $('gIdx').textContent = (garageIdx + 1) + ' / ' + CARS.length;
}

function gameOver() {
  state = 'over';
  const id = S.env, dist = Math.round(run.dist);
  const prevTotal = S.total;
  S.total += dist;
  S.coins += run.coins;
  const isBest = dist > (S.best[id] || 0);
  if (isBest) { S.best[id] = dist; saveGhost(id, { car: S.car, d: run.rec.d, x: run.rec.x }); }
  save();
  $('oDist').textContent = dist.toLocaleString() + ' m';
  $('oBest').textContent = isBest ? 'NEW BEST!' : 'Best ' + (S.best[id] || 0).toLocaleString() + ' m';
  $('oBest').className = isBest ? 'best new' : 'best';
  $('oCoins').textContent = '+' + run.coins;
  $('oNear').textContent = run.near;
  $('oTop').textContent = Math.round(run.topMph) + ' mph';
  let ghostTxt = '';
  if (run.ghost && run.ghost.d) ghostTxt = isBest ? 'You beat your ghost!' : 'Your ghost got ' + Math.round(run.ghost.d[run.ghost.d.length - 1] - dist).toLocaleString() + ' m further';
  else ghostTxt = 'This run is now your ghost. Race it next time!';
  $('oGhost').textContent = ghostTxt;
  const unlocked = ENV_ORDER.filter((e) => ENVS[e].unlock > prevTotal && ENVS[e].unlock <= S.total).map((e) => ENVS[e].name);
  $('oUnlock').textContent = unlocked.length ? unlocked.join(', ') + ' unlocked!' : '';
  showScreen('over');
}

// buttons
$('bPlay').onclick = () => { if (envUnlocked(S.env)) startRun(); };
$('bPrev').onclick = () => cycleEnv(-1);
$('bNext').onclick = () => cycleEnv(1);
$('bGarage').onclick = () => { state = 'garage'; garageIdx = Math.max(0, CARS.findIndex((c) => c.id === S.car)); clearTraffic(); showScreen('garage'); renderGarage(); };
$('bSound').onclick = () => { S.sound = !S.sound; save(); renderMenu(); if (S.sound) audioInit(); };
$('gPrev').onclick = () => { garageIdx = (garageIdx + CARS.length - 1) % CARS.length; renderGarage(); };
$('gNext').onclick = () => { garageIdx = (garageIdx + 1) % CARS.length; renderGarage(); };
$('gBack').onclick = () => goMenu();
$('gBuy').onclick = () => {
  const c = CARS[garageIdx];
  if (!S.owned.includes(c.id)) { if (S.coins < c.price) return; S.coins -= c.price; S.owned.push(c.id); audioInit(); sfxTone(880, 0.2, 0.1); }
  S.car = c.id; save(); renderGarage();
};
$('gPaint').onclick = (e) => { const p = e.target.dataset && e.target.dataset.p; if (!p) return; S.paint[CARS[garageIdx].id] = p; save(); renderGarage(); };
$('oRetry').onclick = () => { endRunCleanup(); startRun(); };
$('oMenu').onclick = () => goMenu();
$('bPause').onclick = () => pause();
$('pResume').onclick = () => { state = 'play'; showScreen(null); };
$('pQuit').onclick = () => { goMenu(); };
function pause() { if (state !== 'play') return; state = 'paused'; showScreen('paused'); audioUpdate(0, false); }
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

// ---------------------------------------------------------------- loop
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (state === 'play') updatePlay(dt);
  else if (state === 'crash') updateCrash(dt);
  else if (state === 'menu' || state === 'garage') updateMenu(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

resize();
loadEnv(envUnlocked(S.env) ? S.env : (S.env = 'forest'));
setPlayerCar(S.car);
renderMenu(); showScreen('menu');
requestAnimationFrame(frame);
$('loading').remove();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
window.__game = { get state() { return state; }, P, get run() { return run; }, S, startRun };
