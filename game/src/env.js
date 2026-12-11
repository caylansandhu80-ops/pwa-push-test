// Locations: sky, lighting, road, terrain and scrolling scenery.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { buildVehicle, carById } from './cars.js';

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[(Math.random() * a.length) | 0];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const side = () => (Math.random() < 0.5 ? -1 : 1);
export const LEN = 470;

// Lanes: x position, direction (1 = your way, -1 = oncoming), speed range in mph.
export const ENVS = {
  forest: {
    name: 'Pine Valley', unlock: 0, roadW: 8, verge: 2.2, tile: 20, bounds: 3.9,
    lanes: [{ x: -1.95, dir: 1, spd: [36, 50] }, { x: 1.95, dir: -1, spd: [40, 58] }],
    traffic: 7, types: [['car', 8], ['van', 2]],
    sky: { top: '#3f8fe0', hor: '#cfe6f2', bot: '#8fb0a0' }, fog: [60, 330], sun: { dir: [-0.45, 0.55, -0.7], col: '#fff1d6', int: 3.0 },
    hemi: ['#d8ecff', '#4a5a34', 1.1], ground: ['#4a8a3a', '#3f7a32', '#57983f'], mountains: '#7f9fb0', snow: true,
  },
  motorway: {
    name: 'Motorway', unlock: 3000, roadW: 15.2, verge: 1.2, tile: 24, bounds: 6.6,
    lanes: [{ x: -3.6, dir: 1, spd: [48, 56], heavy: true }, { x: 0, dir: 1, spd: [58, 68] }, { x: 3.6, dir: 1, spd: [68, 78] }],
    traffic: 12, types: [['car', 7], ['van', 2], ['lorry', 2]],
    sky: { top: '#2f7fd8', hor: '#d6e6ef', bot: '#9fb59a' }, fog: [80, 400], sun: { dir: [0.5, 0.42, -0.75], col: '#ffe2b8', int: 3.0 },
    hemi: ['#e0f0ff', '#5a6b42', 1.1], ground: ['#6a9a48', '#5d8a40', '#78a852'], mountains: '#93a9b0',
  },
  city: {
    name: 'Night City', unlock: 8000, roadW: 19, verge: 0, tile: 16, bounds: 6.4,
    lanes: [{ x: -3.6, dir: 1, spd: [24, 34], heavy: true }, { x: 0, dir: 1, spd: [28, 38] }, { x: 3.6, dir: 1, spd: [32, 42] }],
    traffic: 13, types: [['car', 6], ['taxi', 2], ['bus', 2]],
    sky: { top: '#03050f', hor: '#26224a', bot: '#120f20' }, fog: [30, 300], sun: { dir: [-0.3, 0.6, -0.75], col: '#9fb4ff', int: 0.45 },
    hemi: ['#5a6cc8', '#2a1a20', 0.55], ground: ['#2a2b31', '#26272c', '#303138'], night: true,
  },
};
export const ENV_ORDER = ['forest', 'motorway', 'city'];

// ------------------------------------------------------------------ helpers
const matCache = new Map();
function lam(color, o = {}) { const k = 'l' + color + JSON.stringify(o); if (!matCache.has(k)) matCache.set(k, new THREE.MeshLambertMaterial({ color, ...o })); return matCache.get(k); }
function std(color, o = {}) { const k = 's' + color + JSON.stringify(o); if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color, ...o })); return matCache.get(k); }
const flat = (color) => lam(color, { flatShading: true });
function canvasTex(w, h, draw, wrapX = true, rep = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = wrapX ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.wrapT = rep ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.anisotropy = 8;
  return t;
}
function speckle(ctx, w, h, n, cols, s0 = 1, s1 = 3, alpha = 1) {
  ctx.globalAlpha = alpha;
  for (let i = 0; i < n; i++) { ctx.fillStyle = pick(cols); const s = rand(s0, s1); ctx.fillRect(Math.random() * w, Math.random() * h, s, s); }
  ctx.globalAlpha = 1;
}
function merge(list) { return mergeGeometries(list.map((g) => (g.index ? g.toNonIndexed() : g)), false); }
const T = (g, x, y, z) => g.translate(x, y, z);

// ------------------------------------------------------------------ scrolling scenery
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
class Strip { // instanced objects that loop past the camera
  constructor(grp, parts, count, spacing, place, offset = 0) {
    this.L = count * spacing; this.place = place;
    this.meshes = parts.map(([geo, mat, fl = {}]) => {
      const m = new THREE.InstancedMesh(geo, mat, count);
      m.frustumCulled = false; m.castShadow = !!fl.shadow; m.receiveShadow = !!fl.receive; m.userData.tint = !!fl.tint;
      grp.add(m); return m;
    });
    this.items = [];
    for (let i = 0; i < count; i++) { const it = { z: 20 - offset - i * spacing, i }; this.reset(it); this.items.push(it); }
    this.write();
  }
  reset(it) {
    it.x = 0; it.y = 0; it.ry = 0; it.sx = 1; it.sy = 1; it.sz = 1; it.col = null; it.hide = false;
    this.place(it);
    if (it.col) for (const m of this.meshes) if (m.userData.tint) { m.setColorAt(it.i, _c.set(it.col)); m.instanceColor.needsUpdate = true; }
  }
  update(ds) { for (const it of this.items) { it.z += ds; if (it.z > 30) { it.z -= this.L; this.reset(it); } } this.write(); }
  write() {
    for (const it of this.items) {
      _p.set(it.x, it.y, it.z); _q.setFromEuler(_e.set(0, it.ry, 0));
      if (it.hide) _s.set(0, 0, 0); else _s.set(it.sx, it.sy, it.sz);
      _m.compose(_p, _q, _s);
      for (const m of this.meshes) m.setMatrixAt(it.i, _m);
    }
    for (const m of this.meshes) m.instanceMatrix.needsUpdate = true;
  }
}
class ObjStrip { // whole groups (bridges, gantries, parked cars...) that loop past
  constructor(grp, count, spacing, make, place, offset = 0) {
    this.L = count * spacing; this.place = place; this.objs = [];
    for (let i = 0; i < count; i++) { const o = make(i); o.position.z = 20 - offset - i * spacing; place(o, true); grp.add(o); this.objs.push(o); }
  }
  update(ds) { for (const o of this.objs) { o.position.z += ds; if (o.position.z > 40) { o.position.z -= this.L; this.place(o, false); } } }
}

// ------------------------------------------------------------------ sky
function skyMaterial(E) {
  const s = E.sky;
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: new THREE.Color(s.top) }, hor: { value: new THREE.Color(s.hor) }, bot: { value: new THREE.Color(s.bot) },
      sunDir: { value: new THREE.Vector3(...E.sun.dir).normalize() }, sunCol: { value: new THREE.Color(E.sun.col) }, night: { value: E.night ? 1 : 0 },
    },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * p; }',
    fragmentShader: `uniform vec3 top, hor, bot, sunCol, sunDir; uniform float night; varying vec3 vDir;
      void main(){ vec3 d = normalize(vDir); float h = d.y;
        vec3 col = h > 0. ? mix(hor, top, pow(clamp(h,0.,1.), 0.55)) : mix(hor, bot, pow(clamp(-h,0.,1.), 0.35));
        float s = max(dot(d, sunDir), 0.);
        if (night > .5) {
          col += sunCol * (smoothstep(.9994,.9997,s) * 1.4 + pow(s, 60.) * .25);
          vec3 p = floor(d * 380.); float r = fract(sin(dot(p, vec3(12.9898,78.233,45.164))) * 43758.5453);
          if (r > .9965 && h > .04) col += vec3(.85,.9,1.) * (r - .9965) * 220. * smoothstep(.04,.2,h);
        } else { col += sunCol * (pow(s, 900.) * 4. + pow(s, 14.) * .35 + pow(s, 3.) * .08); }
        gl_FragColor = vec4(col, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}
function cloudGeo() {
  const parts = [];
  const n = 4 + ((Math.random() * 4) | 0);
  for (let i = 0; i < n; i++) {
    const r = rand(6, 13);
    parts.push(T(new THREE.IcosahedronGeometry(r, 1).scale(1, 0.6, 1), (i - n / 2) * rand(7, 10), rand(-1, 3), rand(-5, 5)));
  }
  return merge(parts);
}
function mountains(E) {
  // a ring of low-poly peaks on the horizon, coloured into the haze
  const pos = [], col = [];
  const base = new THREE.Color(E.mountains), hazeC = new THREE.Color(E.sky.hor), snowC = new THREE.Color('#f4f8ff');
  const pts = [];
  for (let i = 0; i <= 90; i++) {
    const a = -Math.PI * 0.9 + (i / 90) * Math.PI * 1.8;
    pts.push({ x: Math.sin(a) * 420, z: -Math.cos(a) * 420, h: rand(35, 110) * (0.6 + 0.4 * Math.abs(Math.cos(a * 3))) });
  }
  const push = (p, c) => { pos.push(...p); col.push(c.r, c.g, c.b); };
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, mh = Math.max(a.h, b.h) * rand(1.0, 1.3);
    const c1 = base.clone().lerp(hazeC, rand(0.15, 0.4)), c2 = base.clone().lerp(hazeC, 0.55);
    const peakC = E.snow && mh > 95 ? snowC.clone().lerp(hazeC, 0.25) : c1.clone().multiplyScalar(1.08);
    push([a.x, -8, a.z], c2); push([b.x, -8, b.z], c2); push([mx, mh, mz], peakC);
    push([a.x, -8, a.z], c2); push([mx, mh, mz], peakC); push([a.x, a.h, a.z], c1);
    push([mx, mh, mz], peakC); push([b.x, -8, b.z], c2); push([b.x, b.h, b.z], c1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }));
}

// ------------------------------------------------------------------ textures
function roadTexture(id, E) {
  const RW = E.roadW + E.verge * 2;
  return canvasTex(512, 1024, (ctx, w, h) => {
    const X = (m) => ((m + RW / 2) / RW) * w;
    const asphalt = id === 'city' ? '#2b2c31' : '#3a3c41';
    ctx.fillStyle = asphalt; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 26000, ['#46484e', '#32343a', '#4e5057', '#2a2b30', '#55575e'], 1, 2.5);
    // patches and repairs
    for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(0,0,0,0.07)'; ctx.fillRect(X(rand(-E.roadW / 2, E.roadW / 2 - 2)), rand(0, h), rand(30, 90), rand(60, 200)); }
    // tyre wear lines in each lane
    for (const l of E.lanes) for (const o of [-0.8, 0.8]) { const g = ctx.createLinearGradient(X(l.x + o - 0.4), 0, X(l.x + o + 0.4), 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, 'rgba(0,0,0,0.14)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(X(l.x + o - 0.4), 0, X(l.x + o + 0.4) - X(l.x + o - 0.4), h); }
    // cracks
    ctx.strokeStyle = 'rgba(20,20,24,0.55)'; ctx.lineWidth = 1;
    for (let i = 0; i < 14; i++) { let x = X(rand(-E.roadW / 2, E.roadW / 2)), y = rand(0, h); ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 6; k++) { x += rand(-10, 10); y += rand(4, 20); ctx.lineTo(x, y); } ctx.stroke(); }
    // verges
    if (E.verge > 0) for (const s of [-1, 1]) {
      const x0 = s < 0 ? 0 : X(E.roadW / 2), x1 = s < 0 ? X(-E.roadW / 2) : w;
      ctx.fillStyle = id === 'forest' ? '#6d6a5c' : '#5f7a44'; ctx.fillRect(x0, 0, x1 - x0, h);
      speckle(ctx, x1 - x0, h, 4000, id === 'forest' ? ['#7d7a6a', '#5c594c', '#8a8676', '#4f7a3a'] : ['#6e8f4c', '#55733a', '#7a9a55'], 1, 3);
      ctx.save(); ctx.translate(x0, 0); speckle(ctx, x1 - x0, h, 0, ['#000']); ctx.restore();
      const g = ctx.createLinearGradient(s < 0 ? x1 - 14 : x0, 0, s < 0 ? x1 : x0 + 14, 0);
      g.addColorStop(s < 0 ? 0 : 1, 'rgba(0,0,0,0)'); g.addColorStop(s < 0 ? 1 : 0, 'rgba(0,0,0,0.35)');
      ctx.fillStyle = g; ctx.fillRect(s < 0 ? x1 - 14 : x0, 0, 14, h);
    }
    const line = (m, col, width, dash, dashLen = 0.5, off = 0) => {
      ctx.fillStyle = col; const lw = Math.max(2, (width / RW) * w);
      if (!dash) ctx.fillRect(X(m) - lw / 2, 0, lw, h);
      else for (let y = off * h; y < h; y += h / dash) ctx.fillRect(X(m) - lw / 2, y, lw, (h / dash) * dashLen);
      ctx.globalAlpha = 0.25; speckle(ctx, 0, 0, 0, ['#000']); ctx.globalAlpha = 1;
    };
    const paint = 'rgba(240,240,236,0.92)';
    if (id === 'forest') {
      line(-E.roadW / 2 + 0.25, paint, 0.15); line(E.roadW / 2 - 0.25, paint, 0.15); line(0, paint, 0.13, 2, 0.55);
    } else if (id === 'motorway') {
      line(-5.5, paint, 0.22); line(5.5, 'rgba(255,205,50,0.95)', 0.16); line(-1.8, paint, 0.15, 2, 0.35); line(1.8, paint, 0.15, 2, 0.35);
      ctx.fillStyle = '#ff4030'; for (let y = 0; y < h; y += h / 4) { ctx.fillRect(X(-5.5) + 4, y, 4, 6); ctx.fillStyle = '#fff'; ctx.fillRect(X(-1.8) - 2, y + h / 8, 4, 6); ctx.fillRect(X(1.8) - 2, y + h / 8, 4, 6); ctx.fillStyle = '#ff4030'; }
    } else {
      line(-5.4, paint, 0.14); line(5.4, paint, 0.14); line(-1.8, paint, 0.13, 2, 0.4); line(1.8, paint, 0.13, 2, 0.4);
      // parking bays
      for (const s of [-1, 1]) for (let y = 0; y < h; y += h / 3) { ctx.fillStyle = paint; ctx.fillRect(X(s * 6.6) - (s < 0 ? 0 : 0), y, X(s * 8.9) - X(s * 6.6), 3); }
      // wet sheen streaks
      ctx.globalAlpha = 0.06; for (let i = 0; i < 40; i++) { ctx.fillStyle = pick(['#ffb860', '#9fc4ff', '#ffffff']); ctx.fillRect(rand(0, w), rand(0, h), rand(2, 6), rand(40, 160)); } ctx.globalAlpha = 1;
    }
  }, false);
}
function groundTexture(E) {
  return canvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = E.ground[0]; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { ctx.fillStyle = pick(E.ground); ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.ellipse(rand(0, w), rand(0, h), rand(10, 40), rand(6, 20), rand(0, 3), 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;
    speckle(ctx, w, h, 5000, [...E.ground, E.night ? '#3a3b42' : '#88a860'], 1, 3);
  });
}
function facadeTexture(floors, cols, palette) {
  return canvasTex(128, 32 * floors, (ctx, w, h) => {
    const wall = pick(palette);
    ctx.fillStyle = wall; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 600, ['rgba(255,255,255,0.04)', 'rgba(0,0,0,0.08)'], 1, 3);
    const cw = w / cols;
    for (let y = 0; y < floors; y++) {
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, y * 32 + 30, w, 2);
      for (let x = 0; x < cols; x++) {
        const lit = Math.random() < 0.42;
        const c = lit ? pick(['#ffd88a', '#fff0c4', '#ffe7a8', '#bfe0ff', '#ffc27a']) : pick(['#151826', '#1a1e2e', '#101320']);
        ctx.fillStyle = '#0a0b10'; ctx.fillRect(x * cw + 4, y * 32 + 6, cw - 8, 20);
        ctx.fillStyle = c; ctx.fillRect(x * cw + 5, y * 32 + 7, cw - 10, 18);
        if (lit && Math.random() < 0.5) { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x * cw + 5, y * 32 + 7, (cw - 10) * rand(0.2, 0.6), 18); }
        ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(x * cw + cw / 2 - 0.5, y * 32 + 7, 1, 18);
      }
    }
  });
}
function signTexture(text, bg, fg, w = 256, h = 64, glow = false) {
  return canvasTex(w, h, (ctx) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    if (!glow) { ctx.strokeStyle = fg; ctx.lineWidth = 4; ctx.strokeRect(6, 6, w - 12, h - 12); }
    ctx.fillStyle = fg; ctx.font = `700 ${Math.round(h * 0.5)}px "Chakra Petch", Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (glow) { ctx.shadowColor = fg; ctx.shadowBlur = 14; }
    ctx.fillText(text, w / 2, h / 2 + 2);
  }, false, false);
}
function sidewalkTexture() {
  return canvasTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#4a4b52'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 1800, ['#55565e', '#3f4047', '#5c5d65'], 1, 2);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    for (let i = 0; i <= 4; i++) { ctx.fillRect(i * 32, 0, 2, h); ctx.fillRect(0, i * 32, w, 2); }
  });
}

// ------------------------------------------------------------------ shared scenery geometry
function pineGeo() {
  return merge([
    T(new THREE.ConeGeometry(2.1, 3.4, 7), 0, 3.4, 0), T(new THREE.ConeGeometry(1.7, 3.0, 7).rotateY(0.4), 0, 5.0, 0),
    T(new THREE.ConeGeometry(1.2, 2.6, 7).rotateY(0.8), 0, 6.6, 0), T(new THREE.ConeGeometry(0.6, 1.6, 6), 0, 7.9, 0),
  ]);
}
const trunkGeo = () => T(new THREE.CylinderGeometry(0.2, 0.32, 2.2, 6), 0, 1.1, 0);
function leafyGeo() {
  return merge([
    T(new THREE.IcosahedronGeometry(1.9, 0), 0, 4.2, 0), T(new THREE.IcosahedronGeometry(1.4, 0).rotateY(1), 1.2, 3.7, 0.5),
    T(new THREE.IcosahedronGeometry(1.5, 0).rotateY(2), -1.0, 3.9, -0.6), T(new THREE.IcosahedronGeometry(1.2, 0), 0.2, 5.3, 0.2),
  ]);
}
const bushGeo = () => merge([T(new THREE.IcosahedronGeometry(0.9, 0).scale(1.2, 0.8, 1.2), 0, 0.5, 0), T(new THREE.IcosahedronGeometry(0.7, 0), 0.7, 0.45, 0.3)]);
const tuftGeo = () => merge([0, 1, 2, 3].map((i) => T(new THREE.ConeGeometry(0.07, 0.55, 3).rotateZ((i - 1.5) * 0.25).rotateY(i * 1.6), Math.cos(i * 1.6) * 0.12, 0.27, Math.sin(i * 1.6) * 0.12)));
function armco(len) {
  const sh = new THREE.Shape();
  sh.moveTo(0, 0); sh.lineTo(0.05, 0.06); sh.lineTo(0.0, 0.16); sh.lineTo(0.05, 0.26); sh.lineTo(0, 0.32); sh.lineTo(-0.03, 0.32); sh.lineTo(-0.03, 0);
  return new THREE.ExtrudeGeometry(sh, { depth: len, bevelEnabled: false }).translate(0, 0, -len);
}

// ------------------------------------------------------------------ build a location
export function createEnv(id, renderer, scene, quality) {
  const E = ENVS[id];
  const grp = new THREE.Group();
  const strips = [], objStrips = [], tickers = [], parked = [];
  const high = quality === 'high';
  const half = E.roadW / 2;
  const RW = E.roadW + E.verge * 2;

  // sky, fog, environment light
  const skyMat = skyMaterial(E);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(440, 32, 16), skyMat); sky.renderOrder = -2; grp.add(sky);
  scene.fog = new THREE.Fog(E.sky.hor, E.fog[0], E.fog[1]);
  scene.background = new THREE.Color(E.sky.hor);
  const pm = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), skyMat));
  if (E.night) for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(rand(0.4, 1), 8, 6), new THREE.MeshBasicMaterial({ color: pick(['#ffb860', '#ffd890', '#ff6ad0', '#6ad0ff']) })); b.position.set(rand(-8, 8), rand(-1, 3), rand(-8, 8)); envScene.add(b); }
  const envMap = pm.fromScene(envScene, 0.02).texture; pm.dispose();
  scene.environment = envMap;

  const hemi = new THREE.HemisphereLight(E.hemi[0], E.hemi[1], E.hemi[2]);
  const sun = new THREE.DirectionalLight(E.sun.col, E.sun.int);
  const sd = new THREE.Vector3(...E.sun.dir).normalize();
  sun.userData.dir = sd;
  if (high && !E.night) {
    sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    const c = sun.shadow.camera; c.left = -22; c.right = 22; c.top = 30; c.bottom = -30; c.near = 1; c.far = 160;
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03;
  }
  grp.add(hemi, sun, sun.target);

  // horizon
  if (!E.night) {
    const mtn = mountains(E); mtn.renderOrder = -1; grp.add(mtn);
    const clouds = [];
    const cm = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#c8d8e8', emissiveIntensity: 0.55, flatShading: true, fog: false });
    for (let i = 0; i < 12; i++) { const c = new THREE.Mesh(cloudGeo(), cm); c.position.set(rand(-250, 250), rand(85, 130), rand(-370, -120)); c.scale.setScalar(rand(0.8, 1.6)); grp.add(c); clouds.push(c); }
    tickers.push((ds) => { for (const c of clouds) { c.position.z += ds * 0.04; if (c.position.z > -60) c.position.z -= 380; } });
  } else {
    // skyline silhouettes with lit windows
    const tex = facadeTexture(30, 8, ['#0c0f1c']);
    for (let i = 0; i < 40; i++) {
      const h = rand(40, 140), w = rand(18, 40);
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 12), new THREE.MeshBasicMaterial({ map: tex, color: '#8a8fb8', fog: false }));
      m.position.set(rand(-220, 220), h / 2 - 2, -rand(370, 400)); grp.add(m);
    }
  }

  // road + ground
  const roadTex = roadTexture(id, E); roadTex.repeat.set(1, LEN / E.tile);
  const roadMat = E.night ? new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.42, metalness: 0.15, envMapIntensity: 1.4 }) : new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.92, metalness: 0 });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(RW, LEN).rotateX(-Math.PI / 2), roadMat);
  road.position.set(0, 0.01, -LEN / 2 + 25); road.receiveShadow = true; grp.add(road);
  const groundTex = groundTexture(E); groundTex.repeat.set(60, LEN / 10);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(700, LEN).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: groundTex }));
  ground.position.set(0, -0.02, -LEN / 2 + 25); ground.receiveShadow = true; grp.add(ground);
  const scrollTex = [[roadTex, E.tile], [groundTex, 10]];

  const greens = ['#2c6a30', '#357a36', '#24592a', '#3f8a3a', '#2f7034', '#4a8f3c'];
  const S = (parts, count, spacing, place, offset) => strips.push(new Strip(grp, parts, count, spacing, place, offset));

  if (id === 'forest') {
    const pine = pineGeo(), trunk = trunkGeo(), leafy = leafyGeo();
    const treeMat = flat('#ffffff'), trunkMat = flat('#5b3f28');
    S([[pine, treeMat, { tint: true, shadow: high }], [trunk, trunkMat]], 110, 3.8, (it) => { it.x = side() * (half + E.verge + rand(1.5, 10)); const s = rand(0.75, 1.45); it.sx = it.sz = s; it.sy = s * rand(0.9, 1.3); it.ry = rand(0, 6); it.col = pick(greens); });
    S([[pine, treeMat, { tint: true }], [trunk, trunkMat]], high ? 90 : 50, 5, (it) => { it.x = side() * (half + rand(13, 60)); const s = rand(1.0, 2.1); it.sx = it.sz = s; it.sy = s * rand(0.9, 1.2); it.col = pick(greens); }, 2);
    S([[leafy, treeMat, { tint: true, shadow: high }], [trunk, trunkMat]], 24, 18, (it) => { it.x = side() * (half + E.verge + rand(4, 20)); const s = rand(0.9, 1.4); it.sx = it.sy = it.sz = s; it.ry = rand(0, 6); it.col = pick(['#5a9a3a', '#6aa840', '#4a8a34', '#8aa83a']); }, 7);
    S([[bushGeo(), flat('#ffffff'), { tint: true }]], 60, 7.5, (it) => { it.x = side() * (half + E.verge + rand(0.3, 6)); const s = rand(0.6, 1.3); it.sx = it.sy = it.sz = s; it.ry = rand(0, 6); it.col = pick(['#3f7a34', '#4a8a3c', '#356b2e']); });
    S([[new THREE.DodecahedronGeometry(1, 0).translate(0, 0.3, 0), flat('#8a8b84'), { tint: true }]], 18, 25, (it) => { it.x = side() * (half + E.verge + rand(0.5, 9)); const s = rand(0.4, 1.4); it.sx = s * rand(1, 1.6); it.sy = s * 0.7; it.sz = s; it.ry = rand(0, 6); it.col = pick(['#8a8b84', '#7a7b75', '#9a9890']); });
    if (high) S([[tuftGeo(), flat('#ffffff'), { tint: true }]], 240, 1.9, (it) => { it.x = side() * (half + rand(0.2, E.verge + 5)); const s = rand(0.7, 1.5); it.sx = it.sy = it.sz = s; it.ry = rand(0, 6); it.col = pick(['#5a9a3a', '#6aa840', '#4a7a2e', '#8aa84a']); });
    // armco barriers + posts
    const rail = std('#b8bec6', { metalness: 0.75, roughness: 0.35 });
    for (const sx of [-1, 1]) { const a = new THREE.Mesh(armco(LEN), rail); a.position.set(sx * (half + E.verge - 0.3), 0.42, 25); a.rotation.y = sx > 0 ? Math.PI : 0; if (sx > 0) a.position.z = -LEN + 25; grp.add(a); }
    const post = new RoundedBoxGeometry(0.12, 0.8, 0.14, 1, 0.02).translate(0, 0.4, 0);
    S([[post, std('#8a9097', { metalness: 0.6, roughness: 0.5 })]], 118, 4, (it) => { it.x = (it.i % 2 ? 1 : -1) * (half + E.verge - 0.22); });
    // chevron warning signs
    const chev = signTexture('›››', '#16181d', '#ffd21a', 256, 96);
    const chevGeo = new THREE.BoxGeometry(1.8, 0.65, 0.06).translate(0, 1.6, 0);
    S([[chevGeo, new THREE.MeshLambertMaterial({ map: chev })], [T(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6), 0, 0.8, 0), std('#9aa0a6', { metalness: 0.6 })]], 2, 260, (it) => { it.x = it.i ? half + E.verge + 0.5 : -(half + E.verge + 0.5); it.ry = it.i ? Math.PI * 0.95 : 0.05; }, 90);
    // rolling hills
    S([[new THREE.IcosahedronGeometry(1, 1).translate(0, -0.25, 0), flat('#ffffff'), { tint: true }]], 12, 42, (it) => { it.x = side() * rand(75, 160); it.sx = rand(40, 70); it.sy = rand(14, 32); it.sz = rand(35, 60); it.ry = rand(0, 6); it.col = pick(['#3f7a34', '#356b2e', '#467f38']); });
  } else if (id === 'motorway') {
    const rail = std('#bcc2ca', { metalness: 0.75, roughness: 0.35 });
    // central reservation (right) and verge barrier (left)
    const res = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, LEN), lam('#5c8a44')); res.position.set(half + 1.3, 0.03, -LEN / 2 + 25); grp.add(res);
    for (const [x, r] of [[half + 0.35, Math.PI], [half + 2.3, 0], [-half - E.verge + 0.15, 0]]) { const a = new THREE.Mesh(armco(LEN), rail); a.position.set(x, 0.42, 25); a.rotation.y = r; if (r) a.position.z = -LEN + 25; grp.add(a); }
    const post = new RoundedBoxGeometry(0.12, 0.8, 0.14, 1, 0.02).translate(0, 0.4, 0);
    const postMat = std('#8a9097', { metalness: 0.6, roughness: 0.5 });
    S([[post, postMat]], 118, 4, (it) => { it.x = half + 0.55; });
    S([[post, postMat]], 118, 4, (it) => { it.x = -half - E.verge + 0.35; }, 2);
    // lighting columns with double arms
    const pole = T(new THREE.CylinderGeometry(0.1, 0.16, 11, 8), 0, 5.5, 0);
    const arms = merge([T(new THREE.BoxGeometry(3.6, 0.12, 0.12), -1.8, 10.9, 0), T(new THREE.BoxGeometry(3.6, 0.12, 0.12), 1.8, 10.9, 0)]);
    const heads = merge([T(new RoundedBoxGeometry(1.0, 0.18, 0.42, 1, 0.06), -3.4, 10.8, 0), T(new RoundedBoxGeometry(1.0, 0.18, 0.42, 1, 0.06), 3.4, 10.8, 0)]);
    S([[pole, std('#a4aab0', { metalness: 0.5, roughness: 0.4 }), { shadow: high }], [arms, std('#a4aab0', { metalness: 0.5 })], [heads, std('#e8e8e0', { emissive: '#fff0c0', emissiveIntensity: 0.25 })]], 14, 34, (it) => { it.x = half + 1.3; });
    // verge: fence, hedges, trees, embankment
    S([[T(new THREE.BoxGeometry(0.14, 1.3, 0.14), 0, 0.65, 0), flat('#6b5a44')]], 95, 5, (it) => { it.x = -half - E.verge - 6; });
    S([[new RoundedBoxGeometry(1, 1, 1, 1, 0.3).translate(0, 0.5, 0), flat('#ffffff'), { tint: true }]], 30, 16, (it) => { it.x = -(half + rand(16, 22)); it.sx = rand(2, 3); it.sy = rand(1.6, 2.6); it.sz = rand(10, 15); it.col = pick(['#3f7a34', '#4a8a3c', '#376b2e']); });
    const leafy = leafyGeo(), trunk = trunkGeo();
    S([[leafy, flat('#ffffff'), { tint: true, shadow: high }], [trunk, flat('#5b3f28')]], 50, 9, (it) => { it.x = Math.random() < 0.65 ? -(half + rand(10, 55)) : half + rand(8, 50); const s = rand(0.9, 1.8); it.sx = it.sy = it.sz = s; it.ry = rand(0, 6); it.col = pick(['#4a8a3a', '#5a9a3e', '#3f7a34', '#6aa040']); });
    S([[bushGeo(), flat('#ffffff'), { tint: true }]], 40, 11, (it) => { it.x = side() * (half + E.verge + rand(1, 6)); const s = rand(0.7, 1.4); it.sx = it.sy = it.sz = s; it.col = pick(['#3f7a34', '#4a8a3c']); });
    if (high) S([[tuftGeo(), flat('#ffffff'), { tint: true }]], 200, 2.3, (it) => { it.x = side() * (half + rand(0.2, 5)); const s = rand(0.7, 1.4); it.sx = it.sy = it.sz = s; it.ry = rand(0, 6); it.col = pick(['#6a9a48', '#7aaa52', '#5a8a3e']); });
    S([[new THREE.IcosahedronGeometry(1, 1).translate(0, -0.3, 0), flat('#ffffff'), { tint: true }]], 12, 42, (it) => { it.x = side() * rand(70, 150); it.sx = rand(40, 75); it.sy = rand(10, 26); it.sz = rand(40, 70); it.ry = rand(0, 6); it.col = pick(['#5d8a40', '#6a9a48', '#557f3e']); });
    // overpass bridge
    const bridgeMat = std('#a9a59c', { roughness: 0.85 }), darkConc = std('#8d8a82', { roughness: 0.9 });
    objStrips.push(new ObjStrip(grp, 1, 580, () => {
      const g = new THREE.Group();
      const deck = new THREE.Mesh(new THREE.BoxGeometry(60, 1.4, 10), bridgeMat); deck.position.y = 7.4; deck.castShadow = high; g.add(deck);
      for (const z of [-4.8, 4.8]) { const p = new THREE.Mesh(new THREE.BoxGeometry(60, 1.0, 0.35), darkConc); p.position.set(0, 8.6, z); g.add(p); for (let x = -28; x <= 28; x += 2) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.8, 0.12), std('#5a6068', { metalness: 0.6 })); b.position.set(x, 9.5, z); g.add(b); } const r = new THREE.Mesh(new THREE.BoxGeometry(60, 0.1, 0.15), std('#5a6068', { metalness: 0.6 })); r.position.set(0, 9.9, z); g.add(r); }
      for (const x of [-half - E.verge - 2.6, half + 1.3]) { const pier = new THREE.Mesh(new RoundedBoxGeometry(1.6, 6.7, 7.5, 2, 0.3), darkConc); pier.position.set(x, 3.35, 0); pier.castShadow = high; g.add(pier); }
      const shade = new THREE.Mesh(new THREE.PlaneGeometry(RW, 9).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false })); shade.position.y = 0.03; g.add(shade);
      return g;
    }, () => {}, 300));
    // sign gantry
    const signs = [['SERVICES  2 mi', '#1d5fd0'], ['NORTH  ↑', '#1d5fd0'], ['JUNCTION 9  ↗', '#1d5fd0']];
    const signMats = signs.map(([t, bg]) => new THREE.MeshLambertMaterial({ map: signTexture(t, bg, '#ffffff', 512, 160), emissive: '#202838', emissiveIntensity: 0.4 }));
    objStrips.push(new ObjStrip(grp, 1, 440, () => {
      const g = new THREE.Group(), steel = std('#9aa0a6', { metalness: 0.7, roughness: 0.4 });
      for (const x of [-half - E.verge - 1.0, half + 1.3]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.4, 8.4, 0.4), steel); p.position.set(x, 4.2, 0); p.castShadow = high; g.add(p); }
      const beam = new THREE.Mesh(new THREE.BoxGeometry(RW + 4, 0.6, 0.6), steel); beam.position.set(-0.3, 8.0, 0); g.add(beam);
      [-3.6, 0, 3.6].forEach((x, i) => { const s = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.4, 0.12), signMats[i]); s.position.set(x, 7.0, 0.35); g.add(s); });
      return g;
    }, () => {}, 130));
    // wind turbines on the hills
    const white = lam('#f2f4f6');
    objStrips.push(new ObjStrip(grp, 5, 120, () => {
      const g = new THREE.Group();
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.4, 60, 10), white); tower.position.y = 30; g.add(tower);
      const nac = new THREE.Mesh(new RoundedBoxGeometry(2.4, 2.2, 5, 2, 0.6), white); nac.position.set(0, 60, 0.5); g.add(nac);
      const hub = new THREE.Group(); hub.position.set(0, 60, -2.2); g.add(hub);
      for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.4, 26, 0.3).translate(0, 13, 0), white); b.rotation.z = (i / 3) * Math.PI * 2; hub.add(b); }
      g.userData.hub = hub; g.userData.spd = rand(0.6, 1.0);
      return g;
    }, (o) => { o.position.x = -rand(140, 240); o.rotation.y = rand(-0.4, 0.4); }));
    const turbines = objStrips[objStrips.length - 1].objs;
    tickers.push((ds, dt) => { for (const t of turbines) t.userData.hub.rotation.z += dt * t.userData.spd; });
  } else {
    // ---------------- night city
    const swTex = sidewalkTexture(); swTex.repeat.set(1.2, LEN / 4); scrollTex.push([swTex, 4]);
    const swMat = new THREE.MeshStandardMaterial({ map: swTex, roughness: 0.7 });
    const BF = half + 4.2; // building fronts
    for (const sx of [-1, 1]) {
      const sw = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.2, LEN), swMat); sw.position.set(sx * (half + 2.1), 0.1, -LEN / 2 + 25); grp.add(sw);
      const kerb = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, LEN), std('#8a8c92', { roughness: 0.8 })); kerb.position.set(sx * (half + 0.05), 0.11, -LEN / 2 + 25); grp.add(kerb);
    }
    // buildings: 3 height classes per side, flush fronts
    const palettes = [['#2a2d3a', '#33303a', '#262a36'], ['#3a3330', '#30353f', '#2e2a2a'], ['#22262f', '#2b2f3b', '#1f222b']];
    const heights = [18, 34, 58];
    for (const sx of [-1, 1]) heights.forEach((hgt, k) => {
      const floors = Math.round(hgt / 3.4) - 1;
      const tex = facadeTexture(floors, 5, palettes[k]);
      const body = new THREE.BoxGeometry(1, hgt - 4, 1).translate(0, (hgt - 4) / 2 + 4, 0);
      const bodyMat = new THREE.MeshLambertMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.85 });
      const base = new THREE.BoxGeometry(1.0, 4, 1).translate(0, 2, 0);
      const ledge = new THREE.BoxGeometry(1.04, 0.5, 1.04).translate(0, 4.1, 0);
      const parapet = new THREE.BoxGeometry(1.04, 0.9, 1.04).translate(0, hgt + 0.4, 0);
      const ac = merge([T(new THREE.BoxGeometry(0.18, 0.12, 0.2), 0.2, hgt + 1.0, 0.1), T(new THREE.BoxGeometry(0.12, 0.1, 0.12), -0.22, hgt + 0.95, -0.2)]);
      S([[body, bodyMat], [base, lam('#1b1d24')], [ledge, lam('#3a3d47')], [parapet, lam('#1e2029')], [ac, lam('#5a5d66')]], 12, 39, (it) => {
        it.sx = rand(10, 13); it.sz = rand(11, 15); it.sy = rand(0.85, 1.15); // depth, height, width along the road
        it.x = sx * (BF + it.sx / 2);
      }, k * 13 + (sx > 0 ? 6 : 0));
    });
    // shopfronts with glowing windows and signs
    const shopTex = canvasTex(256, 64, (ctx, w, h) => {
      ctx.fillStyle = '#0d0e14'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) { const g = ctx.createLinearGradient(0, 8, 0, h); g.addColorStop(0, pick(['#ffe2a8', '#ffd0f0', '#c8f0ff', '#fff4d8'])); g.addColorStop(1, '#6a5030'); ctx.fillStyle = g; ctx.fillRect(i * 64 + 4, 10, 56, h - 14); }
    });
    for (const sx of [-1, 1]) S([[new THREE.BoxGeometry(0.1, 2.6, 1).translate(0, 1.6, 0), new THREE.MeshBasicMaterial({ map: shopTex, color: '#b8b0a0' })]], 34, 13.5, (it) => { it.x = sx * (BF - 0.06); it.sz = rand(8, 11); it.hide = Math.random() < 0.15; }, sx > 0 ? 6 : 0);
    const names = [['PIZZA', '#ff4a3a'], ['CAFE', '#ffd36a'], ['24/7', '#3affb0'], ['SUSHI', '#ff6ad0'], ['HOTEL', '#6ad0ff'], ['ARCADE', '#c06aff'], ['BAR', '#ff8a3a'], ['NOODLES', '#ffe24a']];
    names.forEach(([n, c], i) => {
      const mat = new THREE.MeshBasicMaterial({ map: signTexture(n, '#0a0a12', c, 256, 64, true) });
      const sx = i % 2 ? 1 : -1;
      S([[new THREE.BoxGeometry(0.12, 0.9, 3.6).translate(0, 3.6, 0), mat]], 2, 230, (it) => { it.x = sx * (BF - 0.1); }, i * 29);
      // vertical neon blade signs
      S([[new THREE.BoxGeometry(1.4, 5, 0.18).translate(0, 9, 0), new THREE.MeshBasicMaterial({ map: signTexture(n, '#0a0a12', c, 256, 64, true) })]], 1, 470, (it) => { it.x = sx * (BF - 0.75); }, i * 57 + 20);
    });
    // street lights with light pools
    const pole = T(new THREE.CylinderGeometry(0.09, 0.13, 8, 8), 0, 4, 0);
    const arm = T(new THREE.BoxGeometry(2.4, 0.1, 0.1), -1.2, 7.9, 0);
    const head = T(new RoundedBoxGeometry(1.0, 0.18, 0.4, 1, 0.06), -2.2, 7.8, 0);
    const pool = T(new THREE.CircleGeometry(4.2, 20).rotateX(-Math.PI / 2), -2.2, 0.04, 0);
    const poolMat = new THREE.MeshBasicMaterial({ color: '#ffb060', transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending });
    for (const sx of [-1, 1]) S([[pole, std('#4a4c54', { metalness: 0.6, roughness: 0.4 })], [arm, std('#4a4c54', { metalness: 0.6 })], [head, new THREE.MeshBasicMaterial({ color: '#ffe0a8' })], [pool, poolMat]], 16, 28, (it) => { it.x = sx * (half + 0.9); it.ry = sx > 0 ? 0 : Math.PI; }, sx > 0 ? 0 : 14);
    // street trees in planters
    const leafy = leafyGeo(), trunk = trunkGeo();
    for (const sx of [-1, 1]) S([[leafy, flat('#ffffff'), { tint: true }], [trunk, flat('#3a2a1e')], [T(new THREE.BoxGeometry(1.4, 0.45, 1.4), 0, 0.3, 0), lam('#5a5c64')]], 14, 32, (it) => { it.x = sx * (half + 2.6); const s = rand(0.6, 0.8); it.sx = it.sz = s; it.sy = s; it.col = pick(['#2a4a2a', '#30552e', '#264226']); }, sx > 0 ? 9 : 24);
    // crossings with traffic lights
    objStrips.push(new ObjStrip(grp, 2, 235, () => {
      const g = new THREE.Group(), white = new THREE.MeshBasicMaterial({ color: '#d8d8d4' });
      for (let x = -5.0; x <= 5.0; x += 1.2) { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 4).rotateX(-Math.PI / 2), white); s.position.set(x, 0.025, 0); g.add(s); }
      const stop = new THREE.Mesh(new THREE.PlaneGeometry(10.8, 0.35).rotateX(-Math.PI / 2), white); stop.position.set(0, 0.025, 3.2); g.add(stop);
      const steel = std('#2c2e34', { metalness: 0.6, roughness: 0.4 });
      for (const sx of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 6.5, 8), steel); p.position.set(sx * (half + 0.7), 3.25, -2.6); g.add(p);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.14, 0.14), steel); arm.position.set(sx * (half + 0.7 - 2.25), 6.3, -2.6); g.add(arm);
        const box = new THREE.Mesh(new RoundedBoxGeometry(0.45, 1.3, 0.4, 2, 0.08), std('#16171c')); box.position.set(sx * (half - 2.6), 5.6, -2.6); g.add(box);
        const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.14, 12), new THREE.MeshBasicMaterial({ color: '#30ff90' })); lamp.position.set(sx * (half - 2.6), 5.2, -2.39); lamp.rotation.y = Math.PI; g.add(lamp);
        for (const yy of [5.6, 6.0]) { const off = new THREE.Mesh(new THREE.CircleGeometry(0.14, 12), new THREE.MeshBasicMaterial({ color: '#2a1a1a' })); off.position.set(sx * (half - 2.6), yy, -2.39); off.rotation.y = Math.PI; g.add(off); }
      }
      return g;
    }, () => {}, 60));
    // parked cars along both kerbs
    const parkedSpecs = ['family', 'citi', 'runner', 'wagon', 'bav', 'hatch', 'cabbie', 'whitevan', 'bug', 'volt'];
    const pcols = ['#c9ccd2', '#2b2f38', '#8a1f24', '#2a4f8a', '#e6e6e6', '#5a6470', '#335c3a', '#b8b0a0', '#16181d'];
    for (const sx of [-1, 1]) parked.push(new ObjStrip(grp, high ? 11 : 7, high ? 42 : 66, () => {
      const g = new THREE.Group(); g.userData.slot = true; return g;
    }, (o) => {
      o.clear();
      if (Math.random() < 0.25) return;
      const spec = carById(pick(parkedSpecs));
      const car = buildVehicle(spec, { p: 'solid', c: [pick(pcols)] });
      car.traverse((m) => { m.castShadow = false; }); o.add(car); o.position.x = sx * 7.9; o.rotation.y = 0;
    }, sx > 0 ? 13 : 0));
    objStrips.push(...parked);
  }

  if (!E.night && !high) for (const s of strips) for (const m of s.meshes) m.castShadow = false;

  const env = {
    id, E, grp, sun, sky,
    update(ds, dt, cam, focusX) {
      for (const [t, tile] of scrollTex) t.offset.y += ds / tile;
      for (const s of strips) s.update(ds);
      for (const s of objStrips) s.update(ds);
      for (const f of tickers) f(ds, dt);
      sky.position.copy(cam.position);
      sun.position.set(focusX + sd.x * 80, sd.y * 80, -18 + sd.z * 80);
      sun.target.position.set(focusX, 0, -18);
    },
    dispose() {
      scene.environment = null; envMap.dispose();
      for (const p of parked) for (const o of p.objs) o.clear(); // shared car models: don't dispose
      grp.traverse((o) => {
        if (o.isInstancedMesh) o.dispose();
        if (o.geometry) o.geometry.dispose();
        const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
        for (const m of ms) { if (m.map) m.map.dispose(); if (m.emissiveMap && m.emissiveMap !== m.map) m.emissiveMap.dispose(); }
      });
    },
  };
  scene.add(grp);
  return env;
}
