// Throwdown: a one-thumb 3D throwing game.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ITEMS, ITEM, TIERS, buildItem, maxSpeed } from './items.js';
import { LOCS, LEVELS_PER_LOC } from './locations.js';
import { scoreBoard, textSprite } from './targets.js';
import { makeSky, Particles, M } from './lib.js';
import { sfx, unlockAudio, setSound } from './audio.js';
import * as SAVE from './save.js';

const $ = s => document.querySelector(s);
const PI = Math.PI, H = PI / 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 0.75;
const V = () => new THREE.Vector3();

let data = SAVE.load();
setSound(data.settings.sound);
const persist = () => SAVE.save(data);
const vibe = ms => { if (data.settings.vibe && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) { } };

// ---------- renderer ----------
const canvas = $('#c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const camera = new THREE.PerspectiveCamera(60, 1, 0.03, 900);
const pmrem = new THREE.PMREMGenerator(renderer);
const roomEnv = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
const envCache = new Map();

function applyQuality() {
  const hi = data.settings.quality === 'high';
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, hi ? 2 : 1.25));
  renderer.shadowMap.enabled = hi;
  resize();
}
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

// ---------- game state ----------
const G = {
  mode: 'menu', scene: null, targets: [], projs: [], L: null, lvl: 0, d: 0, spec: null,
  throwsLeft: 0, throwsUsed: 0, score: 0, stuck: 0, wind: 0, ended: false, time: 0,
  focus: V(), origin: V(), baseYaw: 0, held: null, heldTimer: 0, coinsPenalty: 0, bonusCoins: 0, endTimer: -1,
  particles: null, sun: null, snow: null, crowd: [], cheer: 0, shake: 0, hard: false, menuSpin: 0,
};
const HARD = new Set(['pub', 'range', 'gallery', 'dojo', 'wheel', 'greenhouse', 'rooftop', 'temple', 'arena', 'lake']);

function starsOf(locId) { return data.stars[locId] || (data.stars[locId] = Array(LEVELS_PER_LOC).fill(0)); }
function totalStars() { return LOCS.reduce((a, L) => a + starsOf(L.id).reduce((x, y) => x + y, 0), 0); }
function locUnlocked(L) { return totalStars() >= L.starsToUnlock; }

// ---------- scene building ----------
function buildScene(L, d) {
  const s = new THREE.Scene();
  const dist = L.distAt(d);
  const sky = L.sky, sunDir = (L.sun || new THREE.Vector3(0.3, 0.7, 0.5)).clone().normalize();
  const indoor = L.light === 'indoor';
  if (!indoor) s.add(makeSky(sky[0], sky[1], sunDir, L.sunCol || 0xfff2c8, !!L.stars));
  else s.background = new THREE.Color(sky[0]);
  s.fog = new THREE.Fog(sky[1], indoor ? 30 : 40 + dist * 2, indoor ? 80 : 260);
  // lights
  let hemi, dir;
  if (L.light === 'night') { hemi = new THREE.HemisphereLight(0x7a8ad0, 0x2a2a3a, 1.4); dir = new THREE.DirectionalLight(0xa8b8ff, 1.2); }
  else if (L.light === 'dusk') { hemi = new THREE.HemisphereLight(0xffd8b8, 0x5a4a4a, 1.3); dir = new THREE.DirectionalLight(L.sunCol || 0xffb070, 2.2); }
  else if (indoor) { hemi = new THREE.HemisphereLight(0xfff0e0, 0x4a3a2a, (L.ambient || 0.7) * 1.4); dir = new THREE.DirectionalLight(0xfff0d8, 1.1); }
  else { hemi = new THREE.HemisphereLight(sky[0], 0x6a5a40, 1.0); dir = new THREE.DirectionalLight(L.sunCol || 0xfff2d8, 2.6); }
  s.add(hemi);
  const sp = indoor ? new THREE.Vector3(1.5, 6, 2) : sunDir.clone().multiplyScalar(40);
  if (sp.y < 4) sp.y = 4;
  dir.position.set(sp.x, sp.y, sp.z - dist / 2); dir.target.position.set(0, 0, -dist / 2);
  dir.castShadow = true;
  const ext = Math.max(7, dist * 0.75);
  Object.assign(dir.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: 0.5, far: 150 });
  dir.shadow.mapSize.set(2048, 2048); dir.shadow.bias = -0.0004; dir.shadow.normalBias = 0.02;
  s.add(dir, dir.target);
  // environment reflections
  if (indoor) s.environment = roomEnv;
  else {
    if (!envCache.has(L.id)) { const es = new THREE.Scene(); es.add(makeSky(sky[0], sky[1], sunDir, L.sunCol || 0xfff2c8)); envCache.set(L.id, pmrem.fromScene(es, 0).texture); }
    s.environment = envCache.get(L.id);
    s.environmentIntensity = L.light === 'night' ? 0.4 : 0.8;
  }
  L.build(s, { dist });
  s.traverse(o => { if (o.isMesh && !o.material.transparent) { o.receiveShadow = true; } });
  return s;
}

function addSnow(s, dist) {
  const n = 900, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { p[i * 3] = rand(-12, 12); p[i * 3 + 1] = rand(0, 12); p[i * 3 + 2] = rand(-dist - 10, 2); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.06, transparent: true, opacity: 0.85, depthWrite: false }));
  s.add(pts); return pts;
}

// ---------- level ----------
function startLevel(locIndex, lvl) {
  const L = LOCS[locIndex];
  const d = lvl / (LEVELS_PER_LOC - 1);
  hideUI(); clearPops(); AIM.active = false;
  G.L = L; G.lvl = lvl; G.d = d;
  G.scene = buildScene(L, d);
  const s = G.scene;
  const spec = L.level(d, lvl);
  G.spec = spec;
  G.targets = spec.targets;
  for (const t of G.targets) {
    if (!t.parentTarget) s.add(t.holder);
    t.base.copy(t.holder.position);
    const m = t.motion;
    if (m && m.type === 'swing' && m.rope) {
      t.holder.position.y += m.rope; t.base.y += m.rope; t.root.position.y -= m.rope;
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, m.rope, 4), M(0xd8c8a0));
      rope.position.y = -m.rope / 2; t.holder.add(rope);
    }
  }
  G.projs = []; G.score = 0; G.stuck = 0; G.throwsUsed = 0; G.coinsPenalty = 0; G.bonusCoins = 0;
  G.throwsLeft = spec.throws; G.ended = false; G.endTimer = -1; G.time = 0; G.cheer = 0;
  G.goal = spec.goal;
  G.needed = spec.goal.type === 'clear' ? G.targets.filter(t => t.goal).reduce((a, t) => a + t.hp, 0) : spec.goal.type === 'stick' ? spec.goal.n : 0;
  G.wind = spec.wind ? spec.wind * (Math.random() < 0.5 ? -1 : 1) * rand(0.8, 1.2) : 0;
  G.hard = HARD.has(L.id);
  G.crowd = s.userData.crowd || [];
  G.particles = new Particles(s, 500);
  G.snow = s.userData.snowfall ? addSnow(s, L.distAt(d)) : null;
  if (spec.fog) { s.fog.near = 6; s.fog.far = 40 + L.distAt(d) * 2; }
  s.updateMatrixWorld(true);
  // camera aims at the middle of what matters
  const pts = G.targets.filter(t => t.goal || t.kind === 'board').map(t => t.colliders[0].obj.localToWorld(t.colliders[0].c.clone()));
  G.focus.set(0, 0, 0); pts.forEach(p => G.focus.add(p)); G.focus.divideScalar(Math.max(1, pts.length));
  const dist = -G.focus.z;
  // zoom so every target (and how far it moves) fits across the screen
  const lookX = G.focus.x * 0.5;
  let need = 0.35 + dist * 0.1;
  for (const t of G.targets) {
    if (!(t.goal || t.kind === 'board')) continue;
    const c = t.colliders[0], wp = c.obj.localToWorld(c.c.clone()), sc = c.obj.matrixWorld.getMaxScaleOnAxis();
    const r = (c.r || Math.max(c.h.x, c.h.y)) * sc;
    const amp = t.motion && (t.motion.type === 'slide' || t.motion.type === 'conveyor') ? t.motion.amp : 0;
    need = Math.max(need, Math.abs(wp.x - lookX) + r + amp + 0.2);
  }
  const halfH = Math.atan(need / dist);
  camera.fov = clamp(2 * Math.atan(Math.tan(halfH) / camera.aspect) * 180 / PI, 38, 68);
  camera.position.set(0, 1.6, 0.2);
  camera.lookAt(G.focus.x * 0.5, lerp(1.6, G.focus.y, 0.75) + (dist > 12 ? 0.3 : 0), G.focus.z);
  camera.updateProjectionMatrix();
  G.camQ = camera.quaternion.clone();
  s.add(camera);
  G.origin.set(0.14, 1.42, -0.15);
  G.baseYaw = Math.atan2(G.focus.x - G.origin.x, -(G.focus.z - G.origin.z));
  // pre-stuck knives on the dojo log
  for (const t of G.targets) if (t.prestuck) for (let i = 0; i < t.prestuck; i++) {
    const a = (i / t.prestuck) * PI * 2 + 0.4, r = 0.18;
    const m = buildItem('kunai');
    const lp = new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0.02);
    m.position.copy(lp).add(new THREE.Vector3(0, 0, m.userData.tip * 0.7));
    t.root.add(m); t.stuck.push(m);
    t.addCollider({ type: 'sphere', c: m.position.clone().add(new THREE.Vector3(0, 0, m.userData.tip * 0.6)), r: 0.05, stuckItem: true, obj: t.root });
  }
  makeAimDots(s);
  newHeld();
  G.mode = 'play';
  showHUD();
  updateHUD();
  if (!data.seenHint) $('#hint').classList.add('show');
}

function newHeld() {
  if (G.held) { G.held.removeFromParent(); G.held = null; }
  if (G.throwsLeft <= 0) return;
  const m = buildItem(data.equipped);
  const it = ITEM[data.equipped];
  const sc = clamp(0.32 / m.userData.size, 0.35, 1.2);
  m.scale.setScalar(sc);
  m.userData.baseScale = sc;
  camera.add(m);
  G.held = m; G.heldTimer = 0;
  m.userData.flight = it.flight;
  poseHeld(0, 0);
}
function poseHeld(p, ang) {
  const m = G.held; if (!m) return;
  const f = m.userData.flight;
  const appear = clamp(G.heldTimer * 5, 0, 1);
  m.position.set(0.11 + ang * 0.04, -0.2 - (1 - appear) * 0.2 - p * 0.05, -0.42 - p * 0.02);
  if (f === 'flat') m.rotation.set(0.5 + p * 0.3, 0.3, 0.2);
  else if (f === 'tumble') m.rotation.set(G.time * 0.6, G.time * 0.8, 0);
  else m.rotation.set(0.25 + p * 0.9, -0.15 + ang * 0.3, -0.25);
}

// ---------- aiming ----------
const AIM = { active: false, x0: 0, y0: 0, x: 0, y: 0, p: 0, ang: 0, t0: 0 };
let aimDots = null;
function makeAimDots(s) {
  aimDots = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthTest: true }), 48);
  aimDots.frustumCulled = false; aimDots.count = 0; s.add(aimDots);
}
function aimParams() {
  const it = ITEM[data.equipped];
  const vmax = maxSpeed(it);
  const p = AIM.p;
  return { yaw: G.baseYaw + AIM.ang * 0.34, pitch: lerp(-0.03, 0.62, p * p) + 0.02, speed: vmax * (0.28 + 0.72 * p), it };
}
function gravOf(it) { return it.flight === 'glide' ? 0.28 : it.id === 'frisbee' ? 0.6 : it.flight === 'flat' && it.wt <= 2 ? 0.8 : 1; }
function windOf(it) { return (it.flight === 'glide' ? 3 : it.flight === 'flat' ? 1.4 : 1) / (0.6 + it.wt * 0.25); }
function launchDir(yaw, pitch) { return new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)); }
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
function updateAimDots() {
  if (!aimDots) return;
  if (!AIM.active || !data.settings.guide || AIM.p < 0.02) { aimDots.count = 0; return; }
  const a = aimParams(), it = a.it;
  const pos = G.origin.clone(), vel = launchDir(a.yaw, a.pitch).multiplyScalar(a.speed);
  const g = 9.8 * gravOf(it), dt = 1 / 240;
  const frac = lerp(1, 0.4, G.d) * (G.L.index > 14 ? 0.75 : 1);
  const maxDist = -G.focus.z * frac;
  const gap = Math.max(0.2, maxDist / 46);
  let n = 0, run = 0;
  for (let i = 0; i < 2000 && n < 48; i++) {
    vel.y -= g * dt; pos.addScaledVector(vel, dt); run += vel.length() * dt;
    if (pos.y < 0 || -pos.z > maxDist) break;
    if (run >= gap) {
      run = 0;
      const sc = 0.0045 * pos.distanceTo(camera.position) * (1 - 0.5 * n / 48);
      _m4.makeScale(sc, sc, sc).setPosition(pos); aimDots.setMatrixAt(n++, _m4);
    }
  }
  aimDots.count = n; aimDots.instanceMatrix.needsUpdate = true;
}

canvas.addEventListener('pointerdown', e => {
  unlockAudio();
  if (G.mode !== 'play' || G.ended || !G.held || G.heldTimer < 0.15) return;
  AIM.active = true; AIM.x0 = AIM.x = e.clientX; AIM.y0 = AIM.y = e.clientY; AIM.p = 0; AIM.ang = 0; AIM.t0 = performance.now(); AIM.id = e.pointerId;
  try { canvas.setPointerCapture(e.pointerId); } catch (er) { }
});
canvas.addEventListener('pointermove', e => {
  if (!AIM.active || e.pointerId !== AIM.id) return;
  AIM.x = e.clientX; AIM.y = e.clientY;
  const dx = AIM.x - AIM.x0, dy = AIM.y - AIM.y0;
  AIM.p = clamp(-dy / (window.innerHeight * 0.34), 0, 1);
  AIM.ang = clamp(Math.atan2(dx, Math.max(30, -dy)), -1, 1);
  updatePowerBar();
});
const endAim = e => {
  if (!AIM.active || e.pointerId !== AIM.id) return;
  AIM.active = false; updatePowerBar();
  if (AIM.p > 0.04) doThrow(); else if (aimDots) aimDots.count = 0;
};
canvas.addEventListener('pointerup', endAim);
canvas.addEventListener('pointercancel', e => { AIM.active = false; updatePowerBar(); });

// ---------- throwing ----------
function doThrow() {
  const a = aimParams(), it = a.it;
  const n = it.special === 'triple' ? 3 : it.special === 'double' ? 2 : 1;
  const jit = (10 - it.acc) * 0.0021;
  for (let k = 0; k < n; k++) {
    const yaw = a.yaw + (k - (n - 1) / 2) * 0.03 + gauss() * jit;
    const pitch = a.pitch + gauss() * jit * 0.8;
    const speed = a.speed * (1 + gauss() * (10 - it.acc) * 0.004);
    const mesh = buildItem(it.id);
    G.scene.add(mesh);
    const dir = launchDir(yaw, pitch);
    const p = {
      it, mesh, pos: G.origin.clone().add(new THREE.Vector3((k - (n - 1) / 2) * 0.06, 0, 0)), vel: dir.multiplyScalar(speed), age: 0, state: 'fly',
      spin: (it.flight === 'flat' ? 14 : 5) + it.spin * (it.flight === 'flat' ? 2.4 : 1.25), ang: rand(0, 0.5), yaw, scored: false, returning: false, outT: (-G.focus.z) / (speed * 0.9) + 0.25,
      tumbleAxis: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize(), restT: 0, hitAny: false, n,
    };
    p.mesh.position.copy(p.pos);
    orient(p, 0);
    G.projs.push(p);
  }
  G.throwsLeft--; G.throwsUsed++;
  sfx('whoosh', 0.5 + AIM.p * 0.6); vibe(12);
  if (G.held) { G.held.removeFromParent(); G.held = null; }
  G.heldTimer = -0.45;
  if (aimDots) aimDots.count = 0;
  if (!data.seenHint) { data.seenHint = true; persist(); $('#hint').classList.remove('show'); }
  updateHUD();
}

const _dir = V(), _up = new THREE.Vector3(0, 1, 0), _fwd = new THREE.Vector3(0, 0, -1), _qs = new THREE.Quaternion(), _ax = V();
function orient(p, dt) {
  const f = p.it.flight, m = p.mesh;
  p.ang += p.spin * dt;
  if (f === 'point' || f === 'glide') {
    _dir.copy(p.vel).normalize(); m.quaternion.setFromUnitVectors(_fwd, _dir);
  } else if (f === 'flip') {
    _q.setFromEuler(_e.set(0, -p.yaw, 0)); _qs.setFromAxisAngle(_ax.set(1, 0, 0), -p.ang - 0.3);
    m.quaternion.copy(_q).multiply(_qs);
  } else if (f === 'flat') {
    _q.setFromEuler(_e.set(0.12, -p.yaw, p.returning ? -0.25 : 0.08)); _qs.setFromAxisAngle(_up, p.ang);
    m.quaternion.copy(_q).multiply(_qs);
  } else {
    _qs.setFromAxisAngle(p.tumbleAxis, p.spin * 0.6 * dt); m.quaternion.premultiply(_qs);
  }
}

// ---------- collision ----------
const _inv = new THREE.Matrix4(), _a = V(), _b = V(), _d = V(), _f = V(), _lo = V(), _hi = V(), _n = V();
function collide(p0, p1, r, skip) {
  let best = null;
  for (const t of G.targets) {
    if (t.removed || (t.done && !t.persist) || t.ghost) continue;
    if (skip && skip.has(t)) continue;
    for (const c of t.colliders) {
      const obj = c.obj;
      _inv.copy(obj.matrixWorld).invert();
      _a.copy(p0).applyMatrix4(_inv); _b.copy(p1).applyMatrix4(_inv);
      const lr = r / obj.matrixWorld.getMaxScaleOnAxis();
      _d.subVectors(_b, _a);
      let th = null;
      if (c.type === 'sphere') {
        const R = c.r + lr; _f.subVectors(_a, c.c);
        const A = _d.dot(_d), B = 2 * _f.dot(_d), C = _f.dot(_f) - R * R;
        if (C < 0) { th = 0; _n.copy(_d).normalize().negate(); }
        else { const disc = B * B - 4 * A * C; if (disc >= 0 && A > 1e-12) { const tt = (-B - Math.sqrt(disc)) / (2 * A); if (tt >= 0 && tt <= 1) { th = tt; _n.copy(_a).addScaledVector(_d, tt).sub(c.c).normalize(); } } }
      } else {
        _lo.copy(c.c).sub(c.h).subScalar(lr); _hi.copy(c.c).add(c.h).addScalar(lr);
        let tmin = 0, tmax = 1, axis = -1, sgn = 0, ok = true;
        for (let i = 0; i < 3 && ok; i++) {
          const a = _a.getComponent(i), dd = _d.getComponent(i), lo = _lo.getComponent(i), hi = _hi.getComponent(i);
          if (Math.abs(dd) < 1e-12) { if (a < lo || a > hi) ok = false; continue; }
          let t1 = (lo - a) / dd, t2 = (hi - a) / dd, s = -1;
          if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; s = 1; }
          if (t1 > tmin) { tmin = t1; axis = i; sgn = s; }
          if (t2 < tmax) tmax = t2;
          if (tmin > tmax) ok = false;
        }
        if (ok) {
          const q = _f.copy(_a).addScaledVector(_d, tmin);
          if (c.round === 'z' && Math.hypot(q.x - c.c.x, q.y - c.c.y) > c.h.x + lr) ok = false;
          if (c.round === 'y' && Math.hypot(q.x - c.c.x, q.z - c.c.z) > c.h.x + lr) ok = false;
          if (ok) { th = tmin; if (axis < 0) _n.copy(_d).normalize().negate(); else { _n.set(0, 0, 0); _n.setComponent(axis, sgn); } }
        }
      }
      if (th !== null && (!best || th < best.t)) {
        const local = _a.clone().addScaledVector(_d, th);
        best = { t: th, target: t, c, local, normal: _n.clone().transformDirection(obj.matrixWorld), point: p0.clone().lerp(p1, th) };
      }
    }
  }
  return best;
}

// ---------- hits ----------
function hitPower(p) { const v = p.vel.length(), vm = maxSpeed(p.it); return p.it.pow * clamp(v / (vm * 0.7), 0.5, 1.25) + p.it.wt * 0.15; }
function sharp(it) { return it.behave === 'stick' || it.behave === 'slice' || (it.behave === 'return' && it.id === 'chakram'); }
function rollStick(it, surface) {
  if (it.special === 'suction') return true;
  if (!sharp(it) || it.stick <= 0) return false;
  if (surface === 'metal' || surface === 'glass' || surface === 'person') return false;
  return Math.random() < it.stick;
}

function handleHit(p, h) {
  const t = h.target, it = p.it, pw = hitPower(p);
  p.hitAny = true;
  if (h.c.stuckItem) { // hit an item already in the log
    sfx('clang'); popText(h.point, 'CLANG!', 'bad'); vibe(40); bounce(p, h); return;
  }
  switch (t.kind) {
    case 'board': {
      const sc = scoreBoard(t, h.local);
      const metalB = t.mat === 'metal';
      const stuck = !metalB && rollStick(it, t.mat);
      let pts = sc.pts, txt = sc.txt || '';
      if (t.spinlog) {
        if (stuck) { G.stuck++; pts = 25; txt = 'STUCK!'; sfx('thunk'); stick(p, h); addStuckCollider(t, p); }
        else { pts = 0; txt = 'Bounced!'; sfx('clang'); bounce(p, h); }
      } else if (metalB) {
        sfx('gong'); vibe(50);
        if (t.motion) t.motion.amp = Math.min(0.5, (t.motion.amp || 0) + 0.12 + pw * 0.02);
        bounce(p, h, 0.2); G.shake = 0.25;
      } else if (stuck) { pts = Math.round(pts * 1.5); txt += (txt ? ' ' : '') + 'STUCK ×1.5'; sfx('thunk'); stick(p, h); }
      else if (it.behave === 'knock' || it.behave === 'return') { sfx('thud'); bounce(p, h); }
      else { pts = Math.round(pts * 0.5); txt = 'Bounced ½'; sfx('thud'); bounce(p, h); }
      if (!p.scored && pts > 0) { p.scored = true; addScore(pts, h.point, txt); if (pts >= 60) cheer(); }
      vibe(25);
      break;
    }
    case 'break': {
      t.hp--;
      if (t.hp > 0) {
        if (t.pinata) { sfx('thud'); G.particles.burst(h.point, t.cols, 10, 2, 0.04); if (t.motion) t.motion.amp = Math.min(0.9, t.motion.amp + 0.25); popText(h.point, 'Again!', ''); }
        else { sfx(t.mat === 'metal' ? 'clang' : t.mat === 'glass' ? 'clang' : 'thud'); popText(h.point, 'Crack!', ''); flash(t); }
        addScore(20, null); vibe(25); bounce(p, h); break;
      }
      breakTarget(t, h.point, p);
      if (it.behave === 'slice' || (it.behave === 'return' && it.id === 'chakram')) p.vel.multiplyScalar(0.92);
      else if (it.behave === 'knock') p.vel.multiplyScalar(0.6);
      else p.vel.multiplyScalar(0.55);
      p.skip = p.skip || new Set(); p.skip.add(t);
      break;
    }
    case 'knock': {
      if (pw < t.need) {
        sfx(t.mat === 'metal' ? 'clang' : 'thud'); popText(h.point, 'Too light! Try something heavier', 'bad');
        wobble(t); bounce(p, h); break;
      }
      if (t.breakAlso && sharp(it)) { breakTarget(t, h.point, p); p.vel.multiplyScalar(0.6); p.skip = p.skip || new Set(); p.skip.add(t); break; }
      knock(t, p, h);
      if (t.stickable && rollStick(it, 'wood')) { sfx('thunk'); stick(p, h); }
      else if (it.behave === 'knock' || it.behave === 'slice') { p.vel.multiplyScalar(0.5); p.skip = p.skip || new Set(); p.skip.add(t); }
      else bounce(p, h);
      break;
    }
    case 'bell': {
      sfx('bell'); vibe(40);
      if (t.motion) t.motion.amp = Math.min(0.8, t.motion.amp + 0.4);
      if (!t.done) { t.done = true; addScore(100, h.point, 'DING!'); cheer(); }
      bounce(p, h, 0.2);
      break;
    }
    case 'person': {
      personHit(t, pw);
      bounce(p, h, 0.25);
      break;
    }
    default: { // obstacle
      const m = t.mat;
      if (rollStick(it, m) && m !== 'metal') { sfx('thunk'); stick(p, h); }
      else { sfx(m === 'metal' ? 'clang' : 'thud'); bounce(p, h); }
      if (t.robot || (t.parentTarget && t.parentTarget.robot)) popText(h.point, 'Hit the red spots!', 'bad');
    }
  }
  if (it.special === 'squeak') sfx('squeak');
  if (p.returning === false && it.behave === 'return' && p.state === 'fly') p.returning = true;
}

function addScore(pts, at, txt) {
  G.score += pts;
  if (at) popText(at, (pts > 0 ? '+' : '') + pts + (txt ? '  ' + txt : ''), pts >= 60 ? 'great' : pts < 0 ? 'bad' : '');
  updateHUD();
}
function cheer() { G.cheer = 1.2; if (G.crowd.length) sfx('cheer'); }
function flash(t) { t.flashT = 0.2; }
function wobble(t) { t.wob = 0.5; }

function breakTarget(t, at, p) {
  t.done = true; t.removed = true;
  const c = t.colliders[0], wp = c.obj.localToWorld(c.c.clone());
  const sz = t.root.scale.x;
  const fx = { glass: ['smash', 34, 0.035, 3.2], fruit: ['splat', 30, 0.05, 3], soft: ['pop', 18, 0.04, 2.5], metal: ['clang', 24, 0.05, 3.5] }[t.mat] || ['pop', 18, 0.04, 2.5];
  if (t.model === 'balloon') fx[0] = 'pop';
  if (t.model === 'waterbottle' || t.splash) fx[0] = 'splat';
  if (t.pinata) { fx[0] = 'pop'; fx[1] = 80; }
  sfx(fx[0]); vibe(30);
  G.particles.burst(wp, t.cols, fx[1], fx[3], fx[2] * sz);
  if (t.model === 'melon' || t.model === 'pumpkin' || t.model === 'apple') G.particles.burst(wp, t.cols.slice(0, 2), 10, 2, 0.09 * sz, 1.5);
  if (t.weak) { G.particles.burst(wp, [0xffd02a, 0xff6a1a, 0xffffff], 40, 5, 0.05); sfx('smash'); G.shake = 0.4; }
  t.holder.removeFromParent();
  const pts = t.pinata ? 100 : 50;
  addScore(pts, wp, t.pinata ? 'PIÑATA!' : t.weak ? 'CRITICAL!' : t.model === 'balloon' ? 'POP!' : 'SMASH!');
  if (t.pinata) { G.bonusCoins += 20; popText(wp.clone().add(new THREE.Vector3(0, 0.4, 0)), '+20 coins', 'gold'); sfx('coin'); }
  cheer();
}

function knock(t, p, h) {
  t.done = true; t.motion = null;
  const pw = hitPower(p);
  addScore(50, h.point, t.model === 'can' ? 'KNOCKED!' : t.model === 'coin' ? 'BULLSEYE COIN!' : t.model === 'apple' ? 'APPLE SHOT!' : 'DOWN!');
  sfx(t.mat === 'metal' ? 'clang' : 'thud'); vibe(30); cheer();
  // move the holder into world space so it can fly freely
  const wp = new THREE.Vector3(), wq = new THREE.Quaternion();
  t.holder.getWorldPosition(wp); t.holder.getWorldQuaternion(wq);
  if (t.holder.parent !== G.scene) { G.scene.attach(t.holder); }
  if (t.topple) t.anim = { type: 'topple', a: 0, sp: 6 + pw * 0.5 };
  else {
    const dir = p.vel.clone().normalize();
    t.anim = { type: 'fly', v: dir.multiplyScalar(1.5 + pw * 0.55).add(new THREE.Vector3(rand(-0.6, 0.6), 1.6 + Math.random(), 0)), w: new THREE.Vector3(rand(-9, 9), rand(-9, 9), rand(-9, 9)) };
  }
  // anything resting on it falls too
  for (const o of G.targets) if (o.restsOn && o.restsOn.includes(t) && !o.done) setTimeout(() => { if (!o.done) { o.done = true; o.anim = { type: 'fly', v: new THREE.Vector3(rand(-0.8, 0.8), rand(0.3, 1.2), rand(-1.5, -0.3)), w: new THREE.Vector3(rand(-6, 6), rand(-6, 6), rand(-6, 6)) }; addScore(50, o.holder.getWorldPosition(new THREE.Vector3()), 'COMBO!'); propagate(o); } }, 90);
}
function propagate(t) { for (const o of G.targets) if (o.restsOn && o.restsOn.includes(t) && !o.done) setTimeout(() => { if (!o.done) { o.done = true; o.anim = { type: 'fly', v: new THREE.Vector3(rand(-0.8, 0.8), rand(0.3, 1), rand(-1.5, -0.3)), w: new THREE.Vector3(rand(-6, 6), rand(-6, 6), rand(-6, 6)) }; addScore(50, null); propagate(o); } }, 90); }

function personHit(t, pw) {
  const pos = t.colliders[1].obj.localToWorld(t.colliders[1].c.clone());
  sfx('bonk'); setTimeout(() => sfx('oi'), 120); vibe([40, 30, 60]);
  const lines = ['OI!', 'OUCH!', 'HEY!', 'WATCH IT!', 'OW!'];
  const sp = textSprite(lines[(Math.random() * lines.length) | 0]);
  sp.position.copy(pos).add(new THREE.Vector3(0, 0.55, 0)); G.scene.add(sp);
  setTimeout(() => sp.removeFromParent(), 1300);
  t.react = { t: 0, kind: pw > 6 && !t.person.userData.strapped ? 'fall' : 'hop' };
  const pen = G.goal.type === 'score' ? 50 : 30;
  G.score = Math.max(0, G.score - (G.goal.type === 'score' ? pen : 0));
  G.coinsPenalty += 10;
  popText(pos, G.goal.type === 'score' ? `-${pen} points  -10 coins` : '-10 coins  Don\'t hit people!', 'bad');
  updateHUD();
}

function stick(p, h) {
  const m = p.mesh, it = p.it, tip = m.userData.tip;
  p.state = 'stuck';
  _dir.copy(p.vel).normalize();
  if (it.flight === 'flat') {
    _q.setFromEuler(_e.set(rand(-0.15, 0.15), -p.yaw, rand(-0.2, 0.2))); m.quaternion.copy(_q).multiply(_qs.setFromAxisAngle(_up, p.ang));
  } else {
    if (h.target) _dir.add(new THREE.Vector3(rand(-0.3, 0.3), -rand(0.3, 0.55), 0)).normalize(); // handle sticks out at an angle
    m.quaternion.setFromUnitVectors(_fwd, _dir);
    m.quaternion.multiply(_qs.setFromAxisAngle(_fwd, rand(-0.4, 0.4) + (it.flight === 'flip' ? H : 0)));
  }
  const embed = Math.min(0.05, tip * 0.25);
  m.position.copy(h.point).addScaledVector(_dir, -(tip - embed));
  const target = h.target;
  if (target) { (target.root).attach(m); target.stuck.push(m); }
  vibe(20);
}
function addStuckCollider(t, p) {
  const m = p.mesh; // collider around the handle, in the log's space
  const lp = m.position.clone();
  t.addCollider({ type: 'sphere', c: lp, r: 0.045, stuckItem: true, obj: t.root });
}
function bounce(p, h, k = 0.3) {
  p.state = 'drop';
  if (h && h.normal) { const vn = p.vel.dot(h.normal); if (vn < 0) p.vel.addScaledVector(h.normal, -2 * vn); }
  p.vel.multiplyScalar(k); p.vel.x += rand(-0.5, 0.5); p.vel.y += rand(0, 0.8);
  if (h) p.pos.copy(h.point).addScaledVector(h.normal || _up, 0.03);
  p.tumbleAxis.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize();
  p.flightWas = p.it.flight;
}

// ---------- projectile update ----------
const _prev = V(), _home = V();
function updateProj(p, dt) {
  if (p.state === 'stuck' || p.state === 'gone') return;
  p.age += dt;
  const it = p.it;
  if (p.state === 'rest') { p.restT += dt; return; }
  const sub = Math.max(1, Math.ceil(p.vel.length() * dt / 0.04));
  const h = dt / sub;
  for (let i = 0; i < sub; i++) {
    _prev.copy(p.pos);
    if (p.state === 'fly' && it.behave === 'return' && (p.returning || p.age > p.outT)) {
      p.returning = true;
      _home.set(0.3, 1.3, 0.3).sub(p.pos);
      const dist = _home.length();
      const sp = Math.max(10, p.vel.length());
      _home.normalize().multiplyScalar(sp);
      p.vel.lerp(_home, clamp(h * 3.5, 0, 1));
      if (dist < 1.2) { catchReturn(p); return; }
    } else {
      p.vel.y -= 9.8 * (p.state === 'fly' ? gravOf(it) : 1) * h;
      if (p.state === 'fly') p.vel.x += G.wind * windOf(it) * h;
      p.vel.multiplyScalar(1 - 0.03 * h);
    }
    p.pos.addScaledVector(p.vel, h);
    if (p.state === 'fly') {
      const hit = collide(_prev, p.pos, it.r, p.skip);
      if (hit) { handleHit(p, hit); if (p.state === 'stuck') return; }
    }
    if (p.pos.y < 0.02) { // ground
      if (p.state === 'fly' && !G.hard && sharp(it) && (it.flight === 'point' || it.flight === 'flip') && p.vel.length() > 6 && Math.random() < it.stick) {
        p.pos.y = 0.02; sfx('thunk'); stick(p, { point: p.pos.clone(), target: null }); return;
      }
      if (p.state === 'fly' && !p.hitAny) { popText(p.pos, 'Miss', 'miss'); }
      p.pos.y = 0.02;
      if (p.state === 'fly') sfx('thud');
      p.state = 'drop';
      p.vel.y = Math.abs(p.vel.y) * 0.25; p.vel.x *= 0.5; p.vel.z *= 0.5;
      if (p.vel.length() < 0.8) { p.state = 'rest'; p.vel.set(0, 0, 0); layFlat(p); }
    }
  }
  if (p.state === 'fly' && (p.pos.z < G.focus.z - 25 || Math.abs(p.pos.x) > 30 || p.age > 6)) { p.state = 'gone'; p.mesh.removeFromParent(); if (!p.hitAny) popText(G.focus, 'Miss', 'miss'); }
  p.mesh.position.copy(p.pos);
  if (p.state === 'fly') orient(p, dt);
  else if (p.state === 'drop') { _qs.setFromAxisAngle(p.tumbleAxis, dt * 8); p.mesh.quaternion.premultiply(_qs); }
}
function layFlat(p) {
  const m = p.mesh;
  _e.setFromQuaternion(m.quaternion, 'YXZ');
  if (p.it.flight === 'flat') m.rotation.set(0, _e.y, 0);
  else if (p.it.flight !== 'tumble') m.rotation.set(0, _e.y, H * (Math.random() < 0.5 ? 1 : -1) * 0 );
}
function catchReturn(p) {
  p.state = 'gone'; p.mesh.removeFromParent();
  if (!p.scoredAnything && !p.hitAny && G.throwsLeft >= 0) {
    G.throwsLeft++; G.throwsUsed--; popText(G.origin.clone().add(new THREE.Vector3(0, 0.4, -1)), 'Caught! Free throw', 'gold'); sfx('coin');
    if (!G.held && G.heldTimer > 0) newHeld();
    updateHUD();
  } else sfx('tick');
}

// ---------- target animation ----------
function updateTargets(dt) {
  const T = G.time;
  for (const t of G.targets) {
    if (t.removed) continue;
    const m = t.motion, h = t.holder;
    if (m && !t.anim && !(t.react && m.type === 'walk')) {
      const ph = t.t;
      switch (m.type) {
        case 'slide': h.position.x = t.base.x + Math.sin(T * m.speed + ph) * m.amp; break;
        case 'bob': h.position.y = t.base.y + Math.sin(T * m.speed + ph) * m.amp; break;
        case 'sway': h.rotation.z = Math.sin(T * m.speed + ph) * m.amp; break;
        case 'swing': h.rotation.x = Math.sin(T * m.speed * 2 + ph) * m.amp; h.rotation.z = Math.sin(T * m.speed * 1.3 + ph) * m.amp * 0.4; if (m.baseAmp === undefined) m.baseAmp = m.amp; m.amp = m.baseAmp + (m.amp - m.baseAmp) * Math.pow(0.55, dt); if (m.slideAmp) h.position.x = t.base.x + Math.sin(T * m.slideSpeed + ph) * m.slideAmp; break;
        case 'spin': h.rotation.z += dt * m.speed * (m.wobble ? 0.6 + 0.6 * Math.abs(Math.sin(T * 0.7)) : 1); break;
        case 'spinY': t.root.rotation.y += dt * m.speed; break;
        case 'popup': { const s = Math.sin(T * m.speed * 2 + ph); h.position.y = t.base.y - m.amp * clamp((s + 0.2) * 1.6, 0, 1); break; }
        case 'conveyor': { const w = m.amp * 2; let x = t.base.x + T * m.speed; x = ((x + m.amp) % w + w) % w - m.amp; h.position.x = x; break; }
        case 'wobble': t.root.rotation.x = Math.sin(T * m.speed + ph) * m.amp; t.root.rotation.z = Math.cos(T * m.speed + ph) * m.amp; t.root.rotation.y += dt * 8; break;
        case 'armswing': h.rotation.x = Math.sin(T * m.speed + m.phase * 1.5) * m.amp; break;
        case 'walk': {
          const w = m.range * 2; let x = m.off + T * m.speed * m.dir; x = ((x + m.range) % w + w) % w - m.range;
          h.position.x = x; walkAnim(t.person, T * m.speed * 6 + m.off);
          break;
        }
      }
    }
    if (t.anim) {
      const a = t.anim;
      if (a.type === 'fly') {
        a.v.y -= 9.8 * dt; h.position.addScaledVector(a.v, dt);
        h.rotation.x += a.w.x * dt; h.rotation.y += a.w.y * dt; h.rotation.z += a.w.z * dt;
        if (h.position.y < 0.02 && a.v.y < 0) { h.position.y = 0.02; a.v.y *= -0.3; a.v.x *= 0.5; a.v.z *= 0.5; a.w.multiplyScalar(0.5); if (Math.abs(a.v.y) < 0.4) t.anim = { type: 'rest' }; }
      } else if (a.type === 'topple') {
        a.a = Math.min(H * 0.97, a.a + dt * a.sp); a.sp += dt * 12; h.rotation.x = -a.a;
        if (a.a >= H * 0.97) { t.anim = { type: 'rest' }; sfx('thud'); G.particles.burst(h.position, [0xb0a080, 0x8a7a5a], 8, 1.5, 0.04, 0.5); }
      }
    }
    if (t.wob > 0) { t.wob -= dt; t.root.rotation.z = Math.sin(t.wob * 40) * t.wob * 0.15; }
    if (t.react) personReact(t, dt);
  }
  // background bits
  const u = G.scene.userData;
  if (u.spin) u.spin.rotation.z += dt * 0.15;
  if (u.spinY) u.spinY.rotation.y += dt * 0.4;
  G.cheer = Math.max(0, G.cheer - dt);
  for (const p of G.crowd) {
    const ud = p.userData, c = G.cheer > 0;
    ud.body.position.y = c ? Math.abs(Math.sin(T * 10 + ud.idle)) * 0.12 : Math.sin(T * 2 + ud.idle) * 0.01;
    ud.arms.forEach((a, i) => { a.rotation.z = c ? (i ? -1 : 1) * -2.6 + Math.sin(T * 12 + ud.idle) * 0.3 : (i ? 1 : -1) * -0.12; });
  }
  if (G.snow) {
    const pa = G.snow.geometry.attributes.position, arr = pa.array;
    for (let i = 0; i < arr.length; i += 3) { arr[i + 1] -= dt * 0.9; arr[i] += Math.sin(T + i) * dt * 0.2 + G.wind * dt * 0.3; if (arr[i + 1] < 0) arr[i + 1] = 12; }
    pa.needsUpdate = true;
  }
}
function walkAnim(person, ph) {
  const u = person.userData;
  u.legs[0].rotation.x = Math.sin(ph) * 0.5; u.legs[1].rotation.x = -Math.sin(ph) * 0.5;
  u.arms[0].rotation.x = -Math.sin(ph) * 0.4; u.arms[1].rotation.x = Math.sin(ph) * 0.4;
  u.body.position.y = Math.abs(Math.cos(ph)) * 0.04;
}
function personReact(t, dt) {
  const r = t.react, u = t.person.userData; r.t += dt;
  const strapped = u.strapped;
  if (r.kind === 'fall') {
    const k = r.t < 0.35 ? r.t / 0.35 : r.t < 1.6 ? 1 : Math.max(0, 1 - (r.t - 1.6) / 0.6);
    u.body.rotation.x = -k * 1.35; u.body.position.y = k * 0.1;
  } else {
    u.body.position.y = strapped ? 0 : Math.abs(Math.sin(r.t * 11)) * 0.18 * Math.max(0, 1 - r.t / 1.3);
    u.head.rotation.z = Math.sin(r.t * 25) * 0.2 * Math.max(0, 1 - r.t);
  }
  u.arms.forEach((a, i) => { a.rotation.z = (i ? -1 : 1) * -(r.t < 1.4 ? 2.4 + Math.sin(r.t * 20) * 0.3 : 0.12); });
  u.mouth.scale.y = r.t < 1.2 ? 4 : 1;
  if (r.t > 2.3) { t.react = null; u.body.rotation.x = 0; u.body.position.y = 0; u.mouth.scale.y = 1; u.arms.forEach((a, i) => a.rotation.z = (i ? 1 : -1) * -0.12); }
}

// ---------- level flow ----------
function goalMet() {
  if (G.goal.type === 'clear') return G.targets.every(t => !t.goal || t.done);
  if (G.goal.type === 'stick') return G.stuck >= G.goal.n;
  return false;
}
function allSettled() { return G.projs.every(p => p.state !== 'fly' || p.age > 5); }
function checkEnd(dt) {
  if (G.ended) return;
  if (G.endTimer >= 0) { G.endTimer -= dt; if (G.endTimer < 0) finishLevel(); return; }
  if (goalMet()) { G.endTimer = 1.3; return; }
  if (G.throwsLeft <= 0 && allSettled()) G.endTimer = 1.0;
}
function computeStars() {
  const g = G.goal;
  if (g.type === 'score') { const s = G.score; return s >= g.n * 1.7 ? 3 : s >= g.n * 1.3 ? 2 : s >= g.n ? 1 : 0; }
  if (!goalMet()) return 0;
  const extra = G.throwsUsed - G.needed;
  return extra <= 0 ? 3 : extra <= 1 ? 2 : 1;
}
function finishLevel() {
  G.ended = true;
  const stars = computeStars();
  const arr = starsOf(G.L.id), prev = arr[G.lvl];
  const base = 15 + G.L.index * 6 + G.lvl * 2;
  let coins = 0;
  if (stars > 0) {
    coins = prev === 0 ? Math.round(base * (1 + stars * 0.5)) : Math.round(base * 0.35 * (1 + stars * 0.5));
    if (stars > prev && prev > 0) coins += Math.round(base * (stars - prev) * 0.5);
  } else coins = Math.round(base * 0.1);
  coins += G.bonusCoins;
  if (ITEM[data.equipped].special === 'gold') coins *= 2;
  coins = Math.max(0, coins - G.coinsPenalty);
  if (stars > prev) arr[G.lvl] = stars;
  data.coins += coins;
  const key = G.L.id + G.lvl; if (G.goal.type === 'score') data.best[key] = Math.max(data.best[key] || 0, G.score);
  persist();
  showResult(stars, coins, prev);
}

// ---------- floating text ----------
const fxLayer = $('#fx'), pops = [];
function popText(world, text, cls) {
  const el = document.createElement('div'); el.className = 'pop ' + (cls || ''); el.textContent = text; fxLayer.appendChild(el);
  pops.push({ el, p: world.clone(), t: 0 });
}
const _pp = V();
function updatePops(dt) {
  for (let i = pops.length - 1; i >= 0; i--) {
    const o = pops[i]; o.t += dt;
    _pp.copy(o.p); _pp.y += o.t * 0.5; _pp.project(camera);
    const x = (_pp.x * 0.5 + 0.5) * window.innerWidth, y = (-_pp.y * 0.5 + 0.5) * window.innerHeight;
    o.el.style.transform = `translate(${x}px, ${y - o.t * 40}px) translate(-50%,-50%) scale(${Math.min(1, o.t * 6) * (1 + Math.max(0, 0.15 - o.t))})`;
    o.el.style.opacity = o.t > 1.2 ? Math.max(0, 1 - (o.t - 1.2) / 0.4) : 1;
    if (o.t > 1.6) { o.el.remove(); pops.splice(i, 1); }
  }
}
function clearPops() { pops.forEach(o => o.el.remove()); pops.length = 0; }

// ---------- main loop ----------
let last = performance.now(), fpsAcc = 0, fpsN = 0, fpsChecked = false;
function frame(now) {
  requestAnimationFrame(frame);
  let dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (G.mode === 'paused') dt = 0;
  G.time += dt;
  if (!G.scene) return;
  if (G.mode === 'play') {
    updateTargets(dt);
    G.scene.updateMatrixWorld();
    for (const p of G.projs) updateProj(p, dt);
    G.particles.update(dt);
    if (G.heldTimer < 0) { G.heldTimer += dt; if (G.heldTimer >= 0 && !G.ended) newHeld(); }
    else if (G.held) { G.heldTimer += dt; poseHeld(AIM.active ? AIM.p : 0, AIM.active ? AIM.ang : 0); }
    updateAimDots();
    checkEnd(dt);
    // camera shake
    if (G.shake > 0) { G.shake -= dt; const k = G.shake * 0.02; camera.quaternion.copy(G.camQ); camera.rotateX(rand(-k, k)); camera.rotateY(rand(-k, k)); }
    else if (G.camQ) camera.quaternion.copy(G.camQ);
    // quality auto-drop
    if (!fpsChecked && G.time > 1) { fpsAcc += dt; fpsN++; if (fpsAcc > 3) { fpsChecked = true; const fps = fpsN / fpsAcc; if (fps < 40 && data.settings.quality === 'high') { data.settings.quality = 'low'; persist(); applyQuality(); } } }
  } else if (G.mode === 'menu') {
    updateTargets(dt); G.scene.updateMatrixWorld();
    G.menuSpin += dt;
    const ang = Math.sin(G.menuSpin * 0.15) * 0.25;
    camera.position.set(Math.sin(ang) * 3, 1.8, 1 + Math.cos(ang) * 0.5);
    camera.lookAt(G.focus.x, lerp(1.6, G.focus.y, 0.5), G.focus.z);
    if (G.held) { G.held.rotation.set(0.3, G.menuSpin * 0.9, 0.2); }
  } else if (G.mode === 'result') {
    updateTargets(dt); G.scene.updateMatrixWorld();
    for (const p of G.projs) updateProj(p, dt);
    G.particles.update(dt);
  }
  updatePops(dt);
  renderer.render(G.scene, camera);
}

// ---------- thumbnails ----------
let thumbR = null, thumbS = null, thumbC = null;
const thumbs = new Map();
function thumb(id) {
  if (thumbs.has(id)) return thumbs.get(id);
  if (!thumbR) {
    const c = document.createElement('canvas'); c.width = c.height = 192;
    thumbR = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true });
    thumbR.setSize(192, 192, false); thumbR.outputColorSpace = THREE.SRGBColorSpace; thumbR.toneMapping = THREE.ACESFilmicToneMapping;
    thumbS = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(thumbR); thumbS.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    const dl = new THREE.DirectionalLight(0xffffff, 2); dl.position.set(1, 2, 3); thumbS.add(dl, new THREE.AmbientLight(0xffffff, 0.4));
    thumbC = new THREE.PerspectiveCamera(30, 1, 0.01, 50);
  }
  const it = ITEM[id];
  const m = buildItem(id);
  if (it.flight === 'flat') m.rotation.set(1.0, 0, 0.3);
  else if (it.flight === 'tumble') m.rotation.set(0.4, -0.8, 0);
  else { m.rotation.set(0, -H, 0); m.rotateOnWorldAxis(new THREE.Vector3(0, 0, 1), PI / 4); m.rotateOnWorldAxis(new THREE.Vector3(1, 0, 0), 0.35); }
  thumbS.add(m); m.updateMatrixWorld(true);
  const bs = new THREE.Box3().setFromObject(m).getBoundingSphere(new THREE.Sphere());
  thumbC.position.copy(bs.center).add(new THREE.Vector3(0, 0, bs.radius / Math.sin(15 * PI / 180) * 0.95));
  thumbC.lookAt(bs.center);
  thumbR.render(thumbS, thumbC);
  const url = thumbR.domElement.toDataURL('image/png');
  thumbS.remove(m);
  thumbs.set(id, url);
  return url;
}

// ---------- UI ----------
const ui = $('#ui');
const fmt = n => n.toLocaleString('en-GB');
function screen(html, cls = '') { ui.innerHTML = `<div class="screen ${cls}">${html}</div>`; ui.classList.add('on'); }
function hideUI() { ui.innerHTML = ''; ui.classList.remove('on'); }
function coinBar() { return `<div class="topbar"><div class="pill">⭐ ${totalStars()}</div><div class="pill gold">🪙 ${fmt(data.coins)}</div></div>`; }
function btn(e) { const b = e.target.closest('[data-act]'); return b; }
ui.addEventListener('click', e => {
  const b = btn(e); if (!b) return;
  unlockAudio(); sfx('click');
  const a = b.dataset.act, v = b.dataset.v;
  ACTIONS[a] && ACTIONS[a](v, b);
});
const ACTIONS = {
  play: () => showMap(),
  home: () => showHome(),
  locker: () => showLocker(),
  settings: () => showSettings(),
  loc: v => { const L = LOCS[+v]; if (!locUnlocked(L)) { sfx('lose'); return; } showLevels(+v); },
  level: v => { const [li, lv] = v.split(',').map(Number); startLevel(li, lv); },
  pause: () => { if (G.mode !== 'play') return; G.mode = 'paused'; showPause(); },
  resume: () => { hideUI(); G.mode = 'play'; showHUD(); },
  retry: () => { hideUI(); clearPops(); startLevel(G.L.index, G.lvl); },
  next: () => { hideUI(); clearPops(); const li = G.L.index, nl = G.lvl + 1; if (nl < LEVELS_PER_LOC) startLevel(li, nl); else showMap(); },
  levels: () => { clearPops(); showLevels(G.L.index); },
  tier: v => { lockerTier = +v; showLocker(); },
  pick: v => { lockerSel = v; showLocker(); },
  buy: v => {
    const it = ITEM[v];
    if (data.owned.includes(v)) { data.equipped = v; persist(); sfx('coin'); showLocker(); return; }
    if (data.coins < it.price) { sfx('lose'); return; }
    data.coins -= it.price; data.owned.push(v); data.equipped = v; persist(); sfx('buy'); showLocker();
  },
  toggle: v => { data.settings[v] = !data.settings[v]; if (v === 'sound') setSound(data.settings.sound); persist(); showSettings(); },
  quality: () => { data.settings.quality = data.settings.quality === 'high' ? 'low' : 'high'; persist(); applyQuality(); showSettings(); },
  reset: (v, b) => { if (b.dataset.sure) { data = SAVE.reset(); setSound(true); showHome(); } else { b.dataset.sure = 1; b.textContent = 'Tap again to wipe everything'; } },
  quickpick: () => showQuickPick(),
  equipq: v => { data.equipped = v; persist(); hideUI(); G.mode = 'play'; newHeld(); showHUD(); updateHUD(); },
  cheat: () => { },
};

function menuScene(locIndex = 0) {
  const L = LOCS[locIndex];
  G.L = L; G.d = 0.3; G.lvl = 0;
  G.scene = buildScene(L, 0.3);
  const spec = L.level(0.3, 0); G.targets = spec.targets; G.goal = spec.goal;
  for (const t of G.targets) { if (!t.parentTarget) G.scene.add(t.holder); t.base.copy(t.holder.position); t.ghost = true; }
  G.scene.updateMatrixWorld(true);
  const pts = G.targets.filter(t => t.goal || t.kind === 'board').map(t => t.colliders[0].obj.localToWorld(t.colliders[0].c.clone()));
  G.focus.set(0, 1.5, -5); if (pts.length) { G.focus.set(0, 0, 0); pts.forEach(p => G.focus.add(p)); G.focus.divideScalar(pts.length); }
  G.crowd = G.scene.userData.crowd || []; G.projs = []; G.particles = new Particles(G.scene, 50); G.snow = null; G.camQ = null;
  camera.fov = 55; camera.updateProjectionMatrix();
  G.scene.add(camera);
  if (G.held) G.held.removeFromParent();
  const m = buildItem(data.equipped); const sc = 0.5 / m.userData.size; m.scale.setScalar(sc);
  m.position.set(0, 0.02, -1.2); camera.add(m); G.held = m;
  G.mode = 'menu';
}

function showHome() {
  hideHUD(); clearPops();
  const lastLoc = LOCS.reduce((a, L) => locUnlocked(L) ? L.index : a, 0);
  menuScene(lastLoc);
  screen(`${coinBar()}
    <div class="title"><span>THROW</span><span>DOWN</span></div>
    <div class="sub">Holding: <b>${ITEM[data.equipped].name}</b></div>
    <div class="spacer"></div>
    <button class="big" data-act="play">PLAY</button>
    <div class="row"><button class="mid" data-act="locker">🗡️ Locker</button><button class="mid" data-act="settings">⚙️ Settings</button></div>
    <div class="foot">${ITEMS.filter(i => data.owned.includes(i.id)).length} / ${ITEMS.length} items · ${LOCS.filter(locUnlocked).length} / ${LOCS.length} places</div>`, 'home');
}

function showMap() {
  hideHUD();
  if (G.mode !== 'menu') menuScene(0);
  const ts = totalStars();
  const cards = LOCS.map((L, i) => {
    const st = starsOf(L.id).reduce((a, b) => a + b, 0), open = locUnlocked(L);
    return `<div class="card ${open ? '' : 'locked'}" data-act="loc" data-v="${i}">
      <div class="emoji">${open ? L.emoji : '🔒'}</div>
      <div class="info"><div class="name">${i + 1}. ${L.name}</div><div class="place">${L.place}${L.people ? ' · 🙋 avoid people' : ''}</div></div>
      <div class="st">${open ? `⭐ ${st}/30` : `⭐ ${L.starsToUnlock}`}</div></div>`;
  }).join('');
  screen(`<div class="hdr"><button class="back" data-act="home">‹</button><h2>Choose a place</h2><div class="pill">⭐ ${ts}</div></div><div class="list">${cards}</div>`, 'map');
}

function showLevels(li) {
  const L = LOCS[li], arr = starsOf(L.id);
  hideHUD();
  if (G.mode !== 'menu' || G.L !== L) menuScene(li);
  const btns = arr.map((s, i) => {
    const open = i === 0 || arr[i - 1] > 0;
    return `<button class="lv ${open ? '' : 'locked'}" ${open ? `data-act="level" data-v="${li},${i}"` : ''}><b>${open ? i + 1 : '🔒'}</b><span>${'★'.repeat(s)}${'☆'.repeat(3 - s)}</span></button>`;
  }).join('');
  screen(`<div class="hdr"><button class="back" data-act="play">‹</button><h2>${L.emoji} ${L.name}</h2><div></div></div>
    <div class="place-big">${L.place}</div>
    <div class="grid">${btns}</div>
    <div class="tipbox">${levelTip(L)}</div>`, 'levels');
}
function levelTip(L) {
  const tips = {
    pub: 'Hit the bullseye for 100. Items that stick score ×1.5.', archery: 'Longer throws. Watch for the wind later on.', range: 'Headshots and the X ring score big.',
    fair: 'Knock every can off the shelf. Hit the bottom row for combos.', garden: 'Smash every bottle.', farm: 'Smash the melons. Blades slice straight through.',
    lumber: 'Axes and knives stick in wood for ×1.5.', yard: 'Knock the dummies down. Later ones need more power.', carnival: 'Pop the balloons. Don\'t hit the visitors!',
    gallery: 'Ducks move along the conveyor. Lead your throw.', halloween: 'Smash the pumpkins before they hide.', beach: 'Coconuts are heavy. You need a strong item.',
    party: 'The piñata takes a few hits and drops bonus coins.', snow: 'Knock the snowmen\'s heads off.', circus: 'Smash the spinning plates.',
    dojo: 'Stick items in the spinning log. Don\'t hit the ones already in it!', greenhouse: 'Shatter the glass panes.', lake: 'Thick ice can take two hits.',
    medieval: 'Hit the apple, NOT the person.', wheel: 'Pop the balloons around the assistant. Careful!', rooftop: 'Small bottle, strong wind.',
    temple: 'Ring the gong. The middle scores most.', desert: 'Steel plates need a strong hit to fall.', mountain: 'A long throw to ring the bell. Mind the wind.',
    west: 'The coin is tiny. Watch out for cowboys walking past.', arena: 'Smash the glowing red weak spots on the robot.',
  };
  return '💡 ' + (tips[L.id] || '');
}

let lockerTier = null, lockerSel = null;
function statBar(label, v) { return `<div class="stat"><span>${label}</span><div class="bar"><i style="width:${v * 10}%"></i></div></div>`; }
function behaveLabel(it) {
  return { stick: '🎯 Sticks', knock: '💥 Knocks', slice: '🌀 Slices', return: '🔁 Returns' }[it.behave] + (it.special === 'triple' ? ' · ×3 throw' : it.special === 'double' ? ' · ×2 throw' : it.special === 'gold' ? ' · ×2 coins' : '');
}
function showLocker() {
  hideHUD();
  if (G.mode !== 'menu') menuScene(0);
  if (!lockerSel) lockerSel = data.equipped;
  const sel = ITEM[lockerSel];
  lockerTier = lockerTier ?? sel.tier;
  const owned = data.owned.includes(sel.id), eq = data.equipped === sel.id;
  const tabs = TIERS.map((t, i) => `<button class="tab ${i === lockerTier ? 'on' : ''}" data-act="tier" data-v="${i}">${i + 1}. ${t}</button>`).join('');
  const items = ITEMS.filter(i => i.tier === lockerTier).map(i => {
    const o = data.owned.includes(i.id), e = data.equipped === i.id;
    return `<div class="item ${i.id === sel.id ? 'sel' : ''} ${o ? 'owned' : data.coins >= i.price ? 'afford' : 'dear'}" data-act="pick" data-v="${i.id}">
      <img src="${thumb(i.id)}" alt=""><div class="iname">${i.name}</div><div class="iprice">${e ? '✓ Equipped' : o ? 'Owned' : '🪙 ' + fmt(i.price)}</div></div>`;
  }).join('');
  const action = eq ? `<button class="buy dis">Equipped</button>` : owned ? `<button class="buy" data-act="buy" data-v="${sel.id}">Equip</button>`
    : `<button class="buy ${data.coins >= sel.price ? '' : 'dis'}" data-act="buy" data-v="${sel.id}">Buy 🪙 ${fmt(sel.price)}</button>`;
  screen(`<div class="hdr"><button class="back" data-act="home">‹</button><h2>Locker</h2><div class="pill gold">🪙 ${fmt(data.coins)}</div></div>
    <div class="detail"><img src="${thumb(sel.id)}" alt=""><div class="dinfo"><div class="dname">${sel.name}</div><div class="badge">${behaveLabel(sel)}</div><div class="desc">${sel.desc}</div>
      ${statBar('Power', sel.pow)}${statBar('Accuracy', sel.acc)}${statBar('Spin', sel.spin)}${statBar('Weight', sel.wt)}
      ${sel.behave === 'stick' || sel.behave === 'slice' ? `<div class="grip">Grip: ${sel.stick >= 0.95 ? 'Perfect' : sel.stick >= 0.85 ? 'Great' : sel.stick >= 0.7 ? 'Good' : sel.stick > 0.3 ? 'Poor' : 'Bad'}</div>` : ''}
      ${action}</div></div>
    <div class="tabs">${tabs}</div><div class="items">${items}</div>`, 'locker');
  const tabEl = ui.querySelector('.tab.on'); if (tabEl) tabEl.scrollIntoView({ inline: 'center', block: 'nearest' });
}

function showSettings() {
  hideHUD();
  const s = data.settings, onoff = v => v ? 'On' : 'Off';
  screen(`<div class="hdr"><button class="back" data-act="home">‹</button><h2>Settings</h2><div></div></div>
    <div class="set"><span>Sound</span><button data-act="toggle" data-v="sound">${onoff(s.sound)}</button></div>
    <div class="set"><span>Vibration</span><button data-act="toggle" data-v="vibe">${onoff(s.vibe)}</button></div>
    <div class="set"><span>Aim guide</span><button data-act="toggle" data-v="guide">${onoff(s.guide)}</button></div>
    <div class="set"><span>Graphics</span><button data-act="quality">${s.quality === 'high' ? 'High' : 'Low (faster)'}</button></div>
    <div class="spacer"></div>
    <div class="set"><span>Reset progress</span><button class="danger" data-act="reset">Reset</button></div>
    <div class="foot">How to play: put your thumb down, drag UP and let go. Drag further for more power. Drag left or right to aim.</div>`, 'settings');
}

function showPause() {
  hideHUD();
  screen(`<div class="panel"><h2>Paused</h2>
    <button class="mid" data-act="resume">Resume</button><button class="mid" data-act="retry">Restart</button><button class="mid" data-act="levels">Levels</button></div>`, 'pause');
}
function showQuickPick() {
  if (G.mode !== 'play' || G.throwsUsed > 0) return;
  G.mode = 'paused'; hideHUD();
  const items = ITEMS.filter(i => data.owned.includes(i.id)).map(i => `<div class="item ${i.id === data.equipped ? 'sel' : ''} owned" data-act="equipq" data-v="${i.id}"><img src="${thumb(i.id)}" alt=""><div class="iname">${i.name}</div><div class="iprice">${behaveLabel(i).split(' · ')[0]}</div></div>`).join('');
  screen(`<div class="panel wide"><h2>Pick your item</h2><div class="items">${items}</div><button class="mid" data-act="resume">Cancel</button></div>`, 'pause');
}

function showResult(stars, coins, prev) {
  G.mode = 'result'; hideHUD();
  const win = stars > 0;
  const g = G.goal;
  const line = g.type === 'score' ? `Score ${G.score} / ${g.n}` : g.type === 'stick' ? `Stuck ${G.stuck} / ${g.n}` : win ? `Used ${G.throwsUsed} throw${G.throwsUsed === 1 ? '' : 's'}` : 'Targets left standing';
  const nextOpen = win && G.lvl + 1 < LEVELS_PER_LOC;
  screen(`<div class="panel result ${win ? 'win' : 'lose'}"><h2>${win ? (stars === 3 ? 'PERFECT!' : 'LEVEL COMPLETE') : 'OUT OF THROWS'}</h2>
    <div class="stars">${[0, 1, 2].map(i => `<span class="s ${i < stars ? 'on' : ''}" style="animation-delay:${0.25 + i * 0.3}s">★</span>`).join('')}</div>
    <div class="rline">${line}</div>
    ${G.coinsPenalty ? `<div class="rline bad">-${G.coinsPenalty} coins for hitting people</div>` : ''}
    <div class="coins">+🪙 ${fmt(coins)}</div>
    ${win && !nextOpen ? '<div class="rline">Place finished! 🎉</div>' : ''}
    <div class="row">${nextOpen ? '<button class="mid go" data-act="next">Next ›</button>' : ''}<button class="mid" data-act="retry">Retry</button></div>
    <button class="mid ghost" data-act="levels">Levels</button></div>`, 'pause');
  if (win) { sfx('win'); for (let i = 0; i < stars; i++) setTimeout(() => sfx('star', i), 300 + i * 300); setTimeout(() => sfx('coin'), 1200); }
  else sfx('lose');
}

// ---------- HUD ----------
const hud = $('#hud');
function showHUD() { hud.classList.add('on'); }
function hideHUD() { hud.classList.remove('on'); $('#hint').classList.remove('show'); }
function updateHUD() {
  if (!G.L) return;
  const g = G.goal;
  $('#hlevel').textContent = `${G.L.name} · ${G.lvl + 1}`;
  let goalTxt = '', prog = 0;
  if (g.type === 'score') { goalTxt = `Score ${G.score} / ${g.n}`; prog = G.score / (g.n * 1.7); }
  else if (g.type === 'stick') { goalTxt = `Stick ${G.stuck} / ${g.n}`; prog = G.stuck / g.n; }
  else { const tot = G.targets.filter(t => t.goal).length, done = G.targets.filter(t => t.goal && t.done).length; goalTxt = `${G.L.id === 'wheel' || G.L.id === 'carnival' ? 'Pop' : 'Hit'} ${done} / ${tot}`; prog = done / Math.max(1, tot); }
  $('#hgoal').textContent = goalTxt;
  $('#hprog').style.width = clamp(prog * 100, 0, 100) + '%';
  if (g.type === 'score') { $('#hmarks').innerHTML = [1, 1.3, 1.7].map(k => `<i style="left:${(k / 1.7) * 100}%"></i>`).join(''); } else $('#hmarks').innerHTML = '';
  const tl = Math.max(0, G.throwsLeft);
  $('#hthrows').innerHTML = `<img src="${thumb(data.equipped)}" alt=""> ×${tl}`;
  const w = G.wind;
  $('#hwind').style.display = Math.abs(w) > 0.05 ? 'flex' : 'none';
  $('#hwind').innerHTML = `<span style="transform:scaleX(${w < 0 ? -1 : 1})">➜</span> Wind ${Math.abs(w).toFixed(1)}`;
  $('#hitem').style.display = G.throwsUsed === 0 && data.owned.length > 1 ? 'block' : 'none';
}
function updatePowerBar() {
  const pb = $('#power');
  pb.style.opacity = AIM.active ? 1 : 0;
  $('#powerfill').style.height = (AIM.p * 100) + '%';
}
$('#hpause').addEventListener('click', () => { sfx('click'); ACTIONS.pause(); });
$('#hitem').addEventListener('click', () => { sfx('click'); ACTIONS.quickpick(); });

// ---------- start ----------
applyQuality();
document.fonts && document.fonts.ready.then(() => { });
showHome();
requestAnimationFrame(frame);
// warm up thumbnails a few at a time
let ti = 0; (function warm() { for (let k = 0; k < 3 && ti < ITEMS.length; k++) thumb(ITEMS[ti++].id); if (ti < ITEMS.length) setTimeout(warm, 60); })();
document.addEventListener('visibilitychange', () => { if (document.hidden && G.mode === 'play') ACTIONS.pause(); });
// debug hooks for automated testing
window.__G = G; window.__start = startLevel; window.__data = () => data; window.__LOCS = LOCS;
window.__throw = (p, ang) => { if (!G.held) { G.heldTimer = 0; newHeld(); } AIM.p = p; AIM.ang = ang || 0; doThrow(); };
window.__give = (c) => { data.coins += c; data.owned = ITEMS.map(i => i.id); persist(); };
window.__step = (n, dt = 1 / 60) => { for (let i = 0; i < n; i++) { G.time += dt; updateTargets(dt); G.scene.updateMatrixWorld(); for (const p of G.projs) updateProj(p, dt); } };
