// Slipstream — endless one-thumb driving game.
// Drag left/right to steer, flick up to speed up, flick down to slow down.
import * as THREE from 'three';
import { BOX, lam, basic, box, matCache, SHADOW_MAT, SHADOW_GEO, GHOST_MAT } from './gfx.js';
import { CARS, CLASSES, buildVehicle, disposeVehicle, carById, zeroToSixty, handlingScore, PAINTS, factoryPaint, swatchCss } from './cars.js';
import { ENVS, ENV_ORDER, createEnv } from './env.js';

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
{ // cars from the first version that no longer exist get refunded
  const old = { saloon: 400, muscle: 1000, sport: 2200, hyper: 4500 };
  S.owned = S.owned.filter((id) => { if (old[id] && !CARS.some((c) => c.id === id)) { S.coins += old[id]; return false; } return true; });
  if (!CARS.some((c) => c.id === S.car) || !S.owned.includes(S.car)) S.car = 'hatch';
  for (const k of Object.keys(S.paint)) if (typeof S.paint[k] !== 'number') delete S.paint[k];
  if (S.gfx !== 'low') S.gfx = 'high';
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const loadGhost = (env) => { try { return JSON.parse(localStorage.getItem('slipstream-ghost-' + env)); } catch (e) { return null; } };
const saveGhost = (env, g) => { try { localStorage.setItem('slipstream-ghost-' + env, JSON.stringify(g)); } catch (e) {} };

// ---------------------------------------------------------------- data
const TRAFFIC_CARS = ['family', 'family', 'citi', 'runner', 'wagon', 'bav', 'hatch', 'boxy', 'bubble', 'bug', 'volt', 'gti'];
const TRAFFIC_COLS = ['#c9ccd2', '#2b2f38', '#8a1f24', '#2a4f8a', '#e6e6e6', '#5a6470', '#335c3a', '#7a6a55', '#b8b0a0'];

// ---------------------------------------------------------------- renderer / scene
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
function applyQuality() { renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, S.gfx === 'high' ? 2 : 1.25)); renderer.shadowMap.enabled = S.gfx === 'high'; resize(); }
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(72, 1, 0.1, 460);
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);

const WHEEL = new THREE.CylinderGeometry(0.34, 0.34, 0.26, 14).rotateZ(Math.PI / 2);

// ---------------------------------------------------------------- vehicle models
function buildTraffic(type, dir) {
  let spec, paint;
  if (type === 'lorry') { spec = carById('t_lorry'); paint = { p: 'solid', c: [pick(['#e8e8e8', '#1f4fa8', '#b8261f', '#2c2f36', '#f2f2f2']), pick(['#f2f2f2', '#dcdcdc', '#3a4a5a', '#7a2020', '#2a5a3a'])] }; }
  else if (type === 'bus') { spec = carById('t_bus'); paint = { p: 'solid', c: [pick(['#c8202a', '#1e56b8', '#e9e9e9']), '#f2f2f2'] }; }
  else if (type === 'van') { spec = carById('whitevan'); paint = { p: 'solid', c: [pick(['#f2f2f2', '#e8e8e8', '#cfd6dd', '#20325a'])] }; }
  else if (type === 'taxi') { spec = carById('cabbie'); paint = { p: 'solid', c: ['#16181d'] }; }
  else { spec = carById(pick(TRAFFIC_CARS)); paint = { p: 'solid', c: [pick(TRAFFIC_COLS)] }; }
  const g = buildVehicle(spec, paint);
  if (dir < 0) g.rotation.y = Math.PI;
  return { mesh: g, len: spec.len, w: spec.w, type };
}

// ---------------------------------------------------------------- garage podium
const podium = new THREE.Group();
{
  const top = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.55, 0.26, 64), new THREE.MeshStandardMaterial({ color: '#2b2e36', metalness: 0.5, roughness: 0.35 }));
  top.position.y = 0.13; top.receiveShadow = true;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.035, 8, 96).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ff3b30' }));
  ring.position.y = 0.2;
  podium.add(top, ring); podium.visible = false; scene.add(podium);
}

// ---------------------------------------------------------------- environment
let env = null;
function loadEnv(id) {
  if (env) { env.dispose(); scene.remove(env.grp); }
  env = createEnv(id, renderer, scene, S.gfx);
  clearTraffic();
}
function scrollWorld(ds, dt) { env.update(ds, dt, camera, P.x); }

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

const carSpec = carById;
function paintOf(id) { const i = S.paint[id]; return typeof i === 'number' && PAINTS[i] ? PAINTS[i] : factoryPaint(carSpec(id)); }
function setPlayerCar(id, paint) {
  if (player) { scene.remove(player); disposeVehicle(player); }
  playerSpec = carSpec(id);
  player = buildVehicle(playerSpec, paint || paintOf(id), false, { livery: true });
  scene.add(player);
}

function startRun() {
  audioInit(); if (AC && AC.state === 'suspended') AC.resume();
  if (!env || env.id !== S.env) loadEnv(S.env); else clearTraffic();
  sizeGate();
  setPlayerCar(S.car);
  Object.assign(P, { x: env.E.lanes[0].x, vx: 0, tx: env.E.lanes[0].x, mph: Math.min(45, playerSpec.top * 0.8), target: Math.min(60, playerSpec.top), yaw: 0, roll: 0 });
  ensureTraffic();
  for (const t of traffic) if (Math.abs(t.x - P.x) < 2.5 && t.z > -90) { t.z = -rand(120, 300); }
  const g = loadGhost(S.env);
  run = {
    t: 0, dist: 0, coinsF: 0, coins: 0, near: 0, combo: 0, comboT: 0, topMph: 0,
    rec: { d: [], x: [] }, recT: 0,
    ghost: g, ghostMesh: null, ghostDone: false, beatGhost: false, best: S.best[S.env] || 0,
    crashT: 0, flip: null, fpsN: 0, fpsT: 0,
  };
  if (g && g.d && g.d.length > 3) {
    run.ghostMesh = buildVehicle(carSpec(g.car), null, true);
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
  podium.visible = false;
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
  const nt = clamp(P.target + d * SPEED_STEP, Math.min(40, playerSpec.top), playerSpec.top);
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
  if (run.t > 2 && run.t < 7) { run.fpsN++; run.fpsT += dt; }
  else if (run.fpsN && run.t >= 7) {
    const fps = run.fpsN / run.fpsT; run.fpsN = 0;
    if (fps < 40 && S.gfx === 'high' && !S.gfxAuto) { S.gfx = 'low'; S.gfxAuto = true; save(); applyQuality(); popup('Graphics set to Low for smoother play'); }
  }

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

  scrollWorld(ds, dt);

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
  for (let i = 0; i < 40; i++) emit(P.x, 0.8, -1, rand(-6, 6), rand(2, 8), rand(-8, 2), pick(['#ffb347', '#ff5a2a', '#ffffff', paintOf(S.car).c[0]]), rand(0.6, 1.3));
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
  scrollWorld(ds, dt);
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
  const big = Math.max(0, playerSpec.h - 1.4), long = Math.max(0, playerSpec.len - 4.6);
  const ty = (portrait ? 3.0 : 2.5) - sf * 0.5 + big * 1.1, tz = (portrait ? 8.4 : 7.2) + sf * 0.5 + (crashed ? 4 : 0) + big * 1.4 + long * 0.8;
  camera.position.x = lerp(camera.position.x, cx, Math.min(1, dt * 6));
  camera.position.y = lerp(camera.position.y, ty + (crashed ? 2 : 0), Math.min(1, dt * 3));
  camera.position.z = lerp(camera.position.z, tz, Math.min(1, dt * 3));
  camLook.set(P.x * 0.9, 0.4 + big * 0.6, -24);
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
  scrollWorld(ds, dt);
  updateParticles(dt, ds);
  updateSpeedLines(ds, 0, 0);
  podium.visible = state === 'garage';
  if (player) {
    const lift = state === 'garage' ? 0.26 : 0;
    player.position.set(0, lift, 0); player.rotation.set(0, state === 'garage' ? menuT * 0.4 : 0, 0);
    podium.rotation.y = player.rotation.y; podium.scale.setScalar(Math.max(1, playerSpec.len / 6.2));
  }
  if (state === 'garage') {
    camera.fov = camera.aspect < 1 ? 58 : 42; camera.updateProjectionMatrix();
    const r = 11 + Math.max(0, playerSpec.len - 4.6) * 1.1 + Math.max(0, playerSpec.h - 1.4) * 2;
    const lat = Math.min(r * 0.74, 6.5); // stay over the road, out of the trees
    camera.position.set(-lat, 2.6 + Math.max(0, playerSpec.h - 1.4), -Math.sqrt(r * r - lat * lat));
    camera.lookAt(0, -1.4, 0);
  } else {
    camera.fov = camera.aspect < 1 ? 70 : 55; camera.updateProjectionMatrix();
    const a = Math.PI - 0.55 + Math.sin(menuT * 0.3) * 0.25;
    const r = 11 + Math.max(0, playerSpec.len - 4.6) * 1.1 + Math.max(0, playerSpec.h - 1.4) * 2;
    const lat = clamp(Math.sin(a) * r, -6.5, 6.5);
    camera.position.set(lat, 2.2 + Math.max(0, playerSpec.h - 1.4), Math.cos(a) * Math.sqrt(r * r - lat * lat) / Math.abs(Math.cos(a)));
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
  $('bGfx').textContent = 'Graphics: ' + (S.gfx === 'high' ? 'High' : 'Low');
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
  const inClass = CARS.filter((x) => x.cls === c.cls);
  $('gName').textContent = c.name;
  $('gIdx').textContent = c.cls + '  ·  ' + (inClass.indexOf(c) + 1) + ' of ' + inClass.length + (owned ? '  ·  Owned' : '');
  $('gCoins').textContent = S.coins.toLocaleString();
  $('gClasses').innerHTML = CLASSES.map((k) => {
    const n = CARS.filter((x) => x.cls === k), got = n.filter((x) => S.owned.includes(x.id)).length;
    return '<button class="chip' + (k === c.cls ? ' on' : '') + '" data-c="' + k + '">' + k + ' <small>' + got + '/' + n.length + '</small></button>';
  }).join('');
  const on = $('gClasses').querySelector('.on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  const t60 = zeroToSixty(c), hs = handlingScore(c);
  const row = (label, frac, val) => '<div class="st"><span>' + label + '</span><i><b style="width:' + Math.round(clamp(frac, 0.04, 1) * 100) + '%"></b></i><em>' + val + '</em></div>';
  $('gStats').innerHTML =
    row('Top speed', (c.top - 40) / 221, c.top + ' mph') +
    row('0–60 mph', t60 === Infinity ? 0 : (16 - t60) / 14.7, t60 === Infinity ? 'never' : t60.toFixed(1) + ' s') +
    row('Handling', hs / 10, hs.toFixed(1) + ' / 10');
  const btn = $('gBuy');
  if (owned) { btn.textContent = S.car === c.id ? 'SELECTED' : 'SELECT'; btn.disabled = S.car === c.id; btn.className = 'btn'; }
  else if (S.coins >= c.price) { btn.textContent = 'BUY  ' + c.price.toLocaleString(); btn.disabled = false; btn.className = 'btn buy'; }
  else { btn.textContent = c.price.toLocaleString() + '  ·  need ' + (c.price - S.coins).toLocaleString() + ' more'; btn.disabled = true; btn.className = 'btn buy'; }
  $('gPaint').style.display = owned ? '' : 'none';
  const cur = typeof S.paint[c.id] === 'number' ? S.paint[c.id] : -1;
  $('gPaint').innerHTML = [-1, ...PAINTS.map((_, i) => i)].map((i) => '<button class="sw' + (i === cur ? ' on' : '') + '" data-i="' + i + '" style="background:' + swatchCss(i < 0 ? factoryPaint(c) : PAINTS[i]) + '" aria-label="' + (i < 0 ? 'Factory paint' : 'Livery ' + (i + 1)) + '">' + (i < 0 ? '<span>F</span>' : '') + '</button>').join('');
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
$('bGfx').onclick = () => { S.gfx = S.gfx === 'high' ? 'low' : 'high'; S.gfxAuto = true; save(); applyQuality(); loadEnv(S.env); renderMenu(); };
$('bSound').onclick = () => { S.sound = !S.sound; save(); renderMenu(); if (S.sound) audioInit(); };
$('gPrev').onclick = () => { garageIdx = (garageIdx + CARS.length - 1) % CARS.length; renderGarage(); };
$('gNext').onclick = () => { garageIdx = (garageIdx + 1) % CARS.length; renderGarage(); };
$('gBack').onclick = () => goMenu();
$('gClasses').onclick = (e) => { const b = e.target.closest('.chip'); if (!b) return; garageIdx = CARS.findIndex((x) => x.cls === b.dataset.c); renderGarage(); };
$('gBuy').onclick = () => {
  const c = CARS[garageIdx];
  if (!S.owned.includes(c.id)) { if (S.coins < c.price) return; S.coins -= c.price; S.owned.push(c.id); audioInit(); sfxTone(880, 0.2, 0.1); }
  S.car = c.id; save(); renderGarage();
};
$('gPaint').onclick = (e) => { const b = e.target.closest('.sw'); if (!b) return; const i = +b.dataset.i; if (i < 0) delete S.paint[CARS[garageIdx].id]; else S.paint[CARS[garageIdx].id] = i; save(); renderGarage(); };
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
  if (player && player.userData.flash.length === 2) { const on = Math.floor(now / 170) % 2 === 0; player.userData.flash[0].visible = on; player.userData.flash[1].visible = !on; }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

applyQuality();
loadEnv(envUnlocked(S.env) ? S.env : (S.env = 'forest'));
setPlayerCar(S.car);
renderMenu(); showScreen('menu');
requestAnimationFrame(frame);
$('loading').remove();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
window.__game = { get state() { return state; }, P, get run() { return run; }, S, startRun, renderer };
