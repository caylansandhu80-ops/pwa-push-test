// Throwdown: a one-thumb 3D throwing game. Free play on 8 maps with destructible targets.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ITEMS, ITEM, buildItem, maxSpeed } from './items.js';
import { MAPS } from './maps.js';
import { makeSky, WIND } from './lib.js';
import { FX, POINT_SCALE } from './fx.js';
import { textSprite } from './scenery.js';
import * as SND from './sound.js';

const $ = s => document.querySelector(s);
const PI = Math.PI, H = PI / 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 0.75;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// ---------- save ----------
const KEY = 'throwdown-save-v2';
let store = null;
try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); store = localStorage; } catch (e) { store = null; }
const fresh = () => ({ item: 'chefknife', map: 0, best: {}, hi: {}, dist: {}, settings: { sound: true, vibe: true, guide: true, quality: 'high' }, seenHint: false });
let data = (() => { try { const d = store && JSON.parse(store.getItem(KEY)); if (d) { const f = fresh(); return { ...f, ...d, settings: { ...f.settings, ...(d.settings || {}) } }; } } catch (e) { } return fresh(); })();
if (!ITEM[data.item]) data.item = 'chefknife';
const persist = () => { try { store && store.setItem(KEY, JSON.stringify(data)); } catch (e) { } };
SND.setSound(data.settings.sound);
const vibe = p => { if (data.settings.vibe && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { } };

// ---------- renderer ----------
const canvas = $('#c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const camera = new THREE.PerspectiveCamera(50, 1, 0.03, 900);
const pmrem = new THREE.PMREMGenerator(renderer);
const roomEnv = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
const envCache = new Map();

// ---------- state ----------
const G = {
  mode: 'menu', scene: null, fx: null, map: null, mapIndex: -1, info: null, targets: [], props: [], projs: [], stuck: [],
  time: 0, score: 0, streak: 0, held: null, heldTimer: 0, origin: V(), focus: V(), baseYaw: 0, playerZ: 0, distIdx: 1,
  stop: 0, slowT: 0, slowScale: 1, trauma: 0, camQ: new THREE.Quaternion(), camPos: V(), crowd: [], cheer: 0, sinking: [], throwId: 0, throws: new Map(), menuT: 0, cur: null,
};

function applyQuality() {
  const hi = data.settings.quality === 'high';
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, hi ? 2 : 1.25));
  renderer.shadowMap.enabled = hi; renderer.shadowMap.needsUpdate = true;
  resize();
}
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  if (G.info) fitCamera(); else camera.updateProjectionMatrix();
}
window.addEventListener('resize', () => resize());

// ---------- the API targets and maps use ----------
const game = {
  get fx() { return G.fx; }, get scene() { return G.scene; }, get crowd() { return G.crowd; },
  score(pts, at, txt, cls) {
    if (G.cur && pts > 0) G.cur.scored = true;
    G.score = Math.max(0, G.score + pts);
    if (pts || txt) popText(at, (pts > 0 ? '+' + pts : pts < 0 ? '' + pts : '') + (txt ? (pts ? '  ' : '') + txt : ''), cls);
    const el = $('#hscore'); el.textContent = G.score;
    if (pts > 0) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
    if (G.map && G.score > (data.hi[G.map.id] || 0)) data.hi[G.map.id] = G.score;
    if (cls === 'great') G.cheer = 1.4;
  },
  snd: (b, o) => SND.play(b, o), synth: (n, k, v) => SND.synth(n, k, v),
  shake(a) { G.trauma = Math.min(1, G.trauma + a); },
  hitstop(s) { G.stop = Math.max(G.stop, s); },
  slowmo(scale, dur) { G.slowScale = Math.min(G.slowScale, scale); G.slowT = Math.max(G.slowT, dur); },
  vibe, say: (...a) => say(...a), impact: (...a) => impact(...a), land: (...a) => land(...a), burst: (...a) => burst(...a), release: o => release(o), streakBreak: () => streakBreak(),
  alive: t => G.targets.includes(t),
};

// ---------- surfaces: particles, decals and sounds ----------
const WOODC = [0xd8b07a, 0xc89a62, 0xa87a4a, 0xe8c890, 0x8a6038];
const SURF = {
  wood: { chips: { colors: WOODC, shape: [0.16, 0.16, 1], size: [0.02, 0.055], spin: 25 }, puff: [0xc8a878, 0xb89868], decal: 'chip' },
  plank: { chips: { colors: [0xb8905a, 0x2a4ab8, 0xd8b07a, 0xffd84a, 0xe8c890], shape: [0.18, 0.18, 1], size: [0.02, 0.05], spin: 25 }, puff: [0xc8a878], decal: 'chip' },
  sisal: { chips: { colors: [0xd8c090, 0xb8a070, 0x1a1a1a, 0xc8262a, 0x178a3c], shape: [0.12, 0.12, 1], size: [0.01, 0.03] }, puff: [0xc8b890, 0xa89870], decal: 'hole' },
  straw: { chips: { colors: [0xf0d070, 0xd8b050, 0xc8a040, 0xfff0a0], shape: [0.06, 0.06, 1], size: [0.05, 0.1], flutter: 4, drag: 2.2, g: 0.6 }, puff: [0xd8c080, 0xc8b070], decal: 'straw' },
  sack: { chips: { colors: [0xf0d070, 0xd8b050, 0xb8955a, 0xfff0a0], shape: [0.06, 0.06, 1], size: [0.05, 0.1], flutter: 4, drag: 2.2, g: 0.6 }, puff: [0xc8a870, 0xd8c080], decal: 'straw' },
  ice: { shards: true, puff: [0xffffff, 0xe8f4ff], decal: 'frost' },
  metal: { sparks: true, decal: 'dent' },
  paint: { sparks: true, decal: 'paint' },
};
const itemSteel = it => it.mat === 'steel';
function impact(surface, ctx, h, outcome) {
  const it = ctx.it, k = clamp(ctx.pw / 9, 0.2, 1.3), vol = clamp(0.35 + k * 0.6, 0.3, 1.1), pos = h.point;
  const steel = itemSteel(it), heavy = it.kind === 'heavy' || it.wt >= 4;
  const P = (b, o = {}) => SND.play(b, { pos, ...o });
  if (it.kind === 'snow') { SND.synth('snow', k); P('softLight', { vol: 0.5, rate: 1.3 }); return; }
  if (it.kind === 'suction' && outcome === 'stick') { SND.synth('thwop'); P('softLight', { vol: 0.3, rate: 1.6 }); return; }
  switch (surface) {
    case 'wood': case 'plank':
      if (outcome === 'stick') {
        if (heavy && it.kind !== 'point') { P('chop', { vol }); P('woodHeavy', { vol: vol * 0.8, rate: 0.95 }); }
        else if (it.kind === 'point') P(it.wt >= 4 ? 'woodHeavy' : 'woodLight', { vol, rate: it.wt >= 4 ? 1.1 : 1.35 });
        else P('woodMed', { vol, rate: 1.12 });
      } else if (outcome === 'break') { P('woodHeavy', { vol: 1 }); P('plank', { vol: 0.8, delay: 0.03 }); if (heavy) P('chop', { vol: 0.7 }); }
      else { P(steel ? 'woodMed' : 'plank', { vol: vol * 0.8, rate: 1.2 }); if (steel) P('metalLight', { vol: 0.22, rate: 1.4 }); }
      break;
    case 'sisal':
      if (outcome === 'stick') { if (it.id === 'dart') { P('woodLight', { vol: 0.5, rate: 1.8 }); P('softLight', { vol: 0.45, rate: 1.5 }); } else { P('softHeavy', { vol, rate: 1.1 }); P('woodLight', { vol: 0.45, rate: 1.4 }); } }
      else if (outcome === 'break') { P('softHeavy', { vol: 1, rate: 0.9 }); P('cloth', { vol: 0.7 }); P('woodMed', { vol: 0.5, rate: 1.2 }); }
      else { P('softLight', { vol: 0.6, rate: 1.3 }); if (steel) P('metalLight', { vol: 0.35, rate: 1.7 }); }
      break;
    case 'straw': case 'sack':
      if (outcome === 'break') { P('softHeavy', { vol: 1, rate: 0.8 }); P('cloth', { vol: 0.8 }); }
      else { P(outcome === 'stick' || heavy ? 'softHeavy' : 'softLight', { vol, rate: 1.05 }); P('cloth', { vol: 0.45 }); if (heavy && surface === 'sack') P('punchMed', { vol: 0.35, rate: 0.8 }); }
      break;
    case 'ice':
      if (outcome === 'stick') { P('glassMed', { vol }); P('crack', { vol: 0.5, rate: 1.1 }); }
      else { P('glassLight', { vol, rate: steel ? 1.15 : 0.9 }); if (steel) P('metalLight', { vol: 0.25, rate: 1.5 }); if (heavy) P('crack', { vol: 0.5 }); }
      break;
    case 'metal': case 'paint':
      P(steel ? 'metalMed' : 'woodLight', { vol, rate: 1.2 });
      break;
    case 'stuck':
      if (steel) { P('swordMetal1', { vol: 0.7, rate: rand(1.1, 1.3) }); P('metalLight', { vol: 0.4, rate: 1.4 }); } else P('woodLight', { vol: 0.6, rate: 1.4 });
      break;
  }
  // particles and marks
  const S = SURF[surface];
  if (!S) return;
  const n = Math.round((outcome === 'break' ? 14 : 5) + ctx.pw * (heavy ? 1.8 : 1.1));
  const back = h.normal.clone().multiplyScalar(0.8).addScaledVector(ctx.dir, -0.3).normalize();
  if (S.chips) G.fx.chips.emit(pos, back, n, { ...S.chips, speed: [1.2, 3 + ctx.pw * 0.35], spread: 0.75 });
  if (S.shards) G.fx.shards.emit(pos, back, n, { colors: [0xe8f8ff, 0xffffff, 0xc8ecff], size: [0.006, 0.022], speed: [1.2, 4], bounce: 0.3, fric: 0.95 });
  if (S.puff) G.fx.puffs.emit(pos, 3 + Math.round(ctx.pw * 0.5), { color: S.puff, size: [0.06, 0.16], speed: [0.3, 1.2], dir: back, spread: 0.6, life: [0.5, 1.2], alpha: 0.45, grow: 2.2 });
  if (S.sparks && steel) G.fx.sparks.emit(pos, back, Math.round(6 + ctx.pw * 2));
  const obj = h.c && h.c.obj;
  if (obj && !obj.userData.dead && outcome !== 'break') {
    if (outcome === 'bounce' && S.decal) G.fx.decal(obj, pos, h.normal, S.decal, 0.03 + ctx.pw * 0.004);
    else if (outcome === 'stick' && (surface === 'wood' || surface === 'plank')) G.fx.decal(obj, pos, h.normal, 'chip', 0.03 + ctx.pw * 0.005);
  }
}
// a piece of something hitting the floor
function land(surface, speed, pos) {
  const vol = clamp(speed / 6, 0.08, 0.9);
  if (surface === 'ice') SND.play('glassLight', { pos, vol, rate: rand(1, 1.35) });
  else if (surface === 'wood' || surface === 'plank') SND.play(speed > 4 ? 'woodMed' : 'woodLight', { pos, vol, rate: rand(0.95, 1.2) });
  else if (surface === 'metal') SND.play('metalLight', { pos, vol, rate: 1.2 });
  else SND.play('softLight', { pos, vol, rate: rand(0.8, 1) });
  if (speed > 2.5) groundPuff(pos, 3);
}
// particles when something breaks apart
function burst(surface, pos, dir, k = 1) {
  const S = SURF[surface] || SURF.wood;
  const n = Math.round(14 * k);
  if (S.chips) G.fx.chips.emit(pos, V(0, 1, 0).addScaledVector(dir, 0.6).normalize(), n, { ...S.chips, speed: [1, 3.5], spread: 1, size: [S.chips.size[0] * 1.2, S.chips.size[1] * 1.4] });
  if (S.puff) G.fx.puffs.emit(pos, Math.round(8 * k), { color: S.puff, size: [0.12, 0.3], speed: [0.3, 1.5], life: [0.8, 1.6], alpha: 0.5, grow: 2.5 });
}
function groundPuff(pos, n) {
  const g = G.info.ground;
  const col = { grass: [0x8a7a50, 0x7a8a50], mud: [0x5a4a3a, 0x4a3a2a], dirt: [0xb89868, 0xa88858], sand: [0xe0c090, 0xd0b080], icefloor: [0xffffff, 0xe8f4ff], stone: [0xb8b0a0], floor: [0x8a7a6a], sawdust: [0xd8b880, 0xc8a870] }[g] || [0xb0a090];
  G.fx.puffs.emit(V(pos.x, G.info.floor + 0.04, pos.z), n, { color: col, size: [0.12, 0.28], speed: [0.3, 1.2], life: [0.7, 1.5], alpha: 0.4, grow: 2 });
}
function groundSound(it, speed, pos, stuck) {
  const g = G.info.ground, vol = clamp(speed / 14, 0.15, 0.8), steel = itemSteel(it);
  if (it.kind === 'snow') { SND.synth('snow', 0.8); return; }
  const P = (b, o) => SND.play(b, { pos, ...o });
  switch (g) {
    case 'grass': P(stuck ? 'softHeavy' : 'softLight', { vol: vol * 0.8, rate: stuck ? 1.2 : 0.75 }); if (steel && !stuck) P('metalLight', { vol: 0.12, rate: 1.5 }); break;
    case 'mud': P('softHeavy', { vol, rate: 0.7 }); P('cloth', { vol: vol * 0.5, rate: 0.7 }); break;
    case 'dirt': case 'sawdust': P('softLight', { vol, rate: 0.9 }); break;
    case 'sand': P('softLight', { vol, rate: 0.8 }); break;
    case 'icefloor': if (steel) { P('metalLight', { vol: vol * 0.7, rate: 1.25 }); P('glassLight', { vol: vol * 0.5, rate: 0.8 }); } else P('woodLight', { vol, rate: 1.3 }); break;
    case 'stone': if (steel) P(speed > 6 ? 'swordStone1' : 'metalLight', { vol, rate: 1.2 }); else P('woodLight', { vol, rate: 1.2 }); break;
    case 'floor': if (stuck) P('woodLight', { vol, rate: 1.4 }); else { P(steel ? 'metalLight' : 'plank', { vol: vol * 0.7, rate: 1.3 }); P('woodLight', { vol: vol * 0.6 }); } break;
  }
}
// items stuck in something that is being removed fall out
function release(obj) {
  for (const p of G.projs) if (p.state === 'stuck' && p.host === obj) dropOut(p, V(rand(-0.5, 0.5), rand(0, 1), rand(-0.5, 0.5)));
}
function dropOut(p, vel) {
  G.scene.attach(p.mesh); p.state = 'drop'; p.pos.copy(p.mesh.getWorldPosition(V())); p.vel.copy(vel);
  p.tumbleAxis.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize(); p.host = null; p.col = null;
}
function say(text, pos, color = '#fff', bg = '#e23b2f') {
  const sp = textSprite(text, color, bg); sp.position.copy(pos); G.scene.add(sp);
  G.sinking.push({ sprite: sp, t: 0 });
}

// ---------- map loading ----------
function disposeScene(s) {
  if (!s) return;
  s.traverse(o => {
    if (o.geometry && !o.geometry.userData.cached) o.geometry.dispose();
    const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    for (const m of ms) { if (m.userData.cached) continue; if (m.map && !m.map.userData.cached) m.map.dispose(); m.dispose(); }
  });
}
function loadMap(i) {
  SND.stopAmbient();
  if (G.held) { G.held.removeFromParent(); G.held = null; }
  disposeScene(G.scene);
  const map = MAPS[i];
  const s = new THREE.Scene();
  const fx = new FX(s, { quality: data.settings.quality });
  G.scene = s; G.fx = fx; G.map = map; G.mapIndex = i; G.crowd = []; G.targets = []; G.props = []; G.projs = []; G.stuck = []; G.sinking = []; G.throws.clear();
  WIND.uStrength.value = 1;
  const info = map.build(s, fx, game);
  G.info = info; fx.floor = info.floor ?? 0;
  renderer.toneMappingExposure = info.exposure ?? 1;
  if (info.env === 'room') { s.environment = roomEnv; s.environmentIntensity = 0.35; }
  else {
    if (!envCache.has(map.id)) { const es = new THREE.Scene(); es.add(makeSky(info.env.top, info.env.bot, info.env.sun, info.env.sunCol)); envCache.set(map.id, pmrem.fromScene(es, 0).texture); }
    s.environment = envCache.get(map.id); s.environmentIntensity = 0.8;
  }
  for (const p of info.props) addTarget(p, null);
  for (const slot of info.slots) spawnSlot(slot, false);
  s.add(camera);
  makeAimDots(s);
  setDistance(data.dist[map.id] ?? 1);
  SND.startAmbient(info.ambient || []);
  s.updateMatrixWorld(true);
}
function addTarget(t, slot) {
  if (!t.group.parent) G.scene.add(t.group);
  t.slot = slot;
  if (t.prop) G.props.push(t); else G.targets.push(t);
  return t;
}
function spawnSlot(slot, animate) {
  const t = slot.make();
  t.group.position.copy(slot.pos); if (slot.rot) t.group.rotation.y += slot.rot;
  addTarget(t, slot);
  t.base = slot.pos.clone();
  if (animate) { t.introT = 0; applyIntro(t, 0); }
  return t;
}
function applyIntro(t, dt) {
  const first = t.introT === 0;
  t.introT += dt;
  const k = t.introT, g = t.group, b = t.base;
  if (t.intro === 'rise') {
    const u = clamp(k / 0.9, 0, 1), e = 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2);
    g.position.y = b.y - 2.2 * (1 - e);
    if (first) { groundPuff(b, 10); SND.play('softHeavy', { pos: b, vol: 0.6, rate: 0.7 }); }
  } else if (t.intro === 'drop') {
    if (first) { t.vy = 0; g.position.y = b.y + 3; }
    t.vy -= 9.8 * dt; g.position.y = Math.max(b.y, g.position.y + t.vy * dt);
    if (g.position.y <= b.y && t.vy < -1) { SND.play('glassLight', { pos: b, vol: 0.6, rate: 0.8 }); SND.play('crack', { pos: b, vol: 0.3 }); groundPuff(b, 8); t.vy = -t.vy * 0.15; }
  } else if (t.intro === 'lower') {
    const u = clamp(k / 1.6, 0, 1); g.position.y = b.y + 2.8 * Math.pow(1 - u, 2);
    if (Math.floor(k * 8) !== Math.floor((k - dt) * 8) && u < 1) SND.play('metalLight', { vol: 0.15, rate: rand(1.4, 1.8) });
  } else {
    const u = clamp(k / 0.45, 0, 1), e = u === 1 ? 1 : 1 - Math.pow(2, -10 * u) * Math.cos(u * 10);
    g.scale.setScalar(Math.max(0.01, e));
    if (first) SND.play('woodLight', { vol: 0.4, rate: 0.8 });
  }
  if (t.introT > 1.8) { t.introT = null; g.position.y = b.y; g.scale.setScalar(1); }
}
function setDistance(idx) {
  const info = G.info;
  idx = clamp(idx, 0, info.dists.length - 1);
  G.distIdx = idx; data.dist[G.map.id] = idx; persist();
  G.playerZ = info.focus.z + info.dists[idx];
  $('#hdist').textContent = (Math.round(info.dists[idx] * 10) / 10) + 'm';
  fitCamera();
  SND.setListener(V(0, 1.6, G.playerZ));
}
function fitCamera() {
  const info = G.info; if (!info) return;
  const f = info.focus, dist = G.playerZ - f.z;
  const need = Math.max(info.halfW * 1.25 + 0.25, 0.3 + dist * 0.07);
  const halfH = Math.atan(need / dist);
  camera.fov = clamp(2 * Math.atan(Math.tan(halfH) / camera.aspect) * 180 / PI, 30, 72);
  G.camPos.set(0, 1.6, G.playerZ + 0.2);
  camera.position.copy(G.camPos);
  camera.lookAt(f.x * 0.5, lerp(1.6, f.y, 0.7) + (dist > 10 ? 0.25 : 0), f.z);
  camera.updateProjectionMatrix();
  G.camQ.copy(camera.quaternion);
  G.origin.set(0.14, 1.42, G.playerZ - 0.15);
  G.baseYaw = Math.atan2(f.x - G.origin.x, -(f.z - G.origin.z));
  G.focus.copy(f);
  POINT_SCALE.value = renderer.getDrawingBufferSize(new THREE.Vector2()).y / (2 * Math.tan(camera.fov * PI / 360));
}
function resetMap() {
  for (const p of G.projs) if (p.mesh.parent) p.mesh.removeFromParent();
  G.projs = []; G.stuck = []; G.throws.clear();
  for (const t of [...G.targets]) { t.collapse(); sinkTarget(t); }
  G.targets = [];
  for (const slot of G.info.slots) spawnSlot(slot, true);
  G.score = 0; G.streak = 0; updateHUD();
  newHeld();
}
function sinkTarget(t) {
  G.targets = G.targets.filter(x => x !== t);
  G.sinking.push({ group: t.group, t: 0 });
  for (const p of G.projs) if (p.state === 'stuck' && isInside(p.mesh, t.group)) p.state = 'gone';
}
function isInside(o, root) { for (let x = o; x; x = x.parent) if (x === root) return true; return false; }

// ---------- held item ----------
function newHeld() {
  if (G.held) { G.held.removeFromParent(); G.held = null; }
  if (G.mode !== 'play') return;
  const m = buildItem(data.item), it = ITEM[data.item];
  const sc = clamp(0.32 / m.userData.size, 0.35, 1.2);
  m.scale.setScalar(sc);
  camera.add(m);
  G.held = m; G.heldTimer = 0; m.userData.flight = it.flight;
  poseHeld(0, 0);
}
function poseHeld(p, ang) {
  const m = G.held; if (!m) return;
  const f = m.userData.flight, appear = clamp(G.heldTimer * 5, 0, 1);
  m.position.set(0.11 + ang * 0.04, -0.2 - (1 - appear) * 0.2 - p * 0.05, -0.42 - p * 0.02);
  if (f === 'flat') m.rotation.set(0.5 + p * 0.3, 0.3, 0.2);
  else if (f === 'tumble') m.rotation.set(G.time * 0.6, G.time * 0.8, 0);
  else m.rotation.set(0.25 + p * 0.9, -0.15 + ang * 0.3, -0.25);
}

// ---------- aiming ----------
const AIM = { active: false, x0: 0, y0: 0, p: 0, ang: 0 };
let aimDots = null;
function makeAimDots(s) {
  aimDots = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 }), 48);
  aimDots.frustumCulled = false; aimDots.count = 0; s.add(aimDots);
}
function aimParams() {
  const it = ITEM[data.item], vmax = maxSpeed(it), p = AIM.p;
  return { yaw: G.baseYaw + AIM.ang * 0.34, pitch: lerp(-0.03, 0.62, p * p) + 0.02, speed: vmax * (0.28 + 0.72 * p), it };
}
const gravOf = it => it.flight === 'flat' && it.wt <= 2 ? 0.8 : 1;
const launchDir = (yaw, pitch) => V(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
const _m4 = new THREE.Matrix4();
function updateAimDots() {
  if (!aimDots) return;
  if (!AIM.active || !data.settings.guide || AIM.p < 0.02) { aimDots.count = 0; return; }
  const a = aimParams(), it = a.it;
  const pos = G.origin.clone(), vel = launchDir(a.yaw, a.pitch).multiplyScalar(a.speed);
  const g = 9.8 * gravOf(it), dt = 1 / 240;
  const maxDist = (G.playerZ - G.focus.z) * 0.6, gap = Math.max(0.12, maxDist / 40);
  let n = 0, run = 0;
  for (let i = 0; i < 2000 && n < 48; i++) {
    vel.y -= g * dt; pos.addScaledVector(vel, dt); run += vel.length() * dt;
    if (pos.y < 0 || G.playerZ - pos.z > maxDist) break;
    if (run >= gap) { run = 0; const sc = 0.0042 * pos.distanceTo(camera.position) * (1 - 0.5 * n / 48); _m4.makeScale(sc, sc, sc).setPosition(pos); aimDots.setMatrixAt(n++, _m4); }
  }
  aimDots.count = n; aimDots.instanceMatrix.needsUpdate = true;
}
canvas.addEventListener('pointerdown', e => {
  SND.unlockAudio();
  if (G.mode !== 'play' || !G.held || G.heldTimer < 0.12) return;
  AIM.active = true; AIM.x0 = e.clientX; AIM.y0 = e.clientY; AIM.p = 0; AIM.ang = 0; AIM.id = e.pointerId;
  try { canvas.setPointerCapture(e.pointerId); } catch (er) { }
});
canvas.addEventListener('pointermove', e => {
  if (!AIM.active || e.pointerId !== AIM.id) return;
  const dx = e.clientX - AIM.x0, dy = e.clientY - AIM.y0;
  AIM.p = clamp(-dy / (window.innerHeight * 0.34), 0, 1);
  AIM.ang = clamp(Math.atan2(dx, Math.max(30, -dy)), -1, 1);
  updatePowerBar();
});
canvas.addEventListener('pointerup', e => {
  if (!AIM.active || e.pointerId !== AIM.id) return;
  AIM.active = false; updatePowerBar();
  if (AIM.p > 0.04) doThrow(); else if (aimDots) aimDots.count = 0;
});
canvas.addEventListener('pointercancel', () => { AIM.active = false; updatePowerBar(); });

// ---------- throwing ----------
function doThrow() {
  const a = aimParams(), it = a.it;
  const n = it.special === 'triple' ? 3 : 1;
  const jit = (10 - it.acc) * 0.0021;
  const id = ++G.throwId; G.throws.set(id, { left: n, scored: false });
  for (let k = 0; k < n; k++) {
    const yaw = a.yaw + (k - (n - 1) / 2) * 0.035 + gauss() * jit;
    const pitch = a.pitch + gauss() * jit * 0.8;
    const speed = a.speed * (1 + gauss() * (10 - it.acc) * 0.004);
    const mesh = buildItem(it.id); G.scene.add(mesh);
    const p = {
      it, mesh, pos: G.origin.clone().add(V((k - (n - 1) / 2) * 0.06, 0, 0)), vel: launchDir(yaw, pitch).multiplyScalar(speed), age: 0, state: 'fly', id,
      spin: (it.flight === 'flat' ? 14 : 5) + it.spin * (it.flight === 'flat' ? 2.4 : 1.25), ang: rand(0, 0.5), yaw, restT: 0, skip: new Set(),
      tumbleAxis: V(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize(), lastWhoosh: 0, scored: false,
    };
    mesh.position.copy(p.pos); orient(p, 0); G.projs.push(p);
  }
  SND.play('whoosh', { vol: 0.35 + AIM.p * 0.45, rate: (it.wt >= 4 ? 0.8 : 1.05) * (0.9 + AIM.p * 0.2) });
  SND.synth('whoosh', 0.4 + AIM.p * 0.6);
  vibe(10);
  if (G.held) { G.held.removeFromParent(); G.held = null; }
  G.heldTimer = -0.35;
  if (aimDots) aimDots.count = 0;
  if (!data.seenHint) { data.seenHint = true; persist(); $('#hint').classList.remove('show'); }
}
const _dir = V(), _up = V(0, 1, 0), _fwd = V(0, 0, -1), _qs = new THREE.Quaternion(), _ax = V(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
function orient(p, dt) {
  const f = p.it.flight, m = p.mesh;
  p.ang += p.spin * dt;
  if (f === 'point') { _dir.copy(p.vel).normalize(); m.quaternion.setFromUnitVectors(_fwd, _dir); }
  else if (f === 'flip') { _q.setFromEuler(_e.set(0, -p.yaw, 0)); _qs.setFromAxisAngle(_ax.set(1, 0, 0), -p.ang - 0.3); m.quaternion.copy(_q).multiply(_qs); }
  else if (f === 'flat') { _q.setFromEuler(_e.set(0.12, -p.yaw, 0.08)); _qs.setFromAxisAngle(_up, p.ang); m.quaternion.copy(_q).multiply(_qs); }
  else { _qs.setFromAxisAngle(p.tumbleAxis, p.spin * 0.6 * dt); m.quaternion.premultiply(_qs); }
}

// ---------- collision ----------
const _inv = new THREE.Matrix4(), _a = V(), _b = V(), _d = V(), _f = V(), _lo = V(), _hi = V(), _n = V();
function testCollider(c, p0, p1, r) {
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
  if (th === null) return null;
  const local = _a.clone().addScaledVector(_d, th);
  if (c.test && !c.test(local)) return null;
  return { t: th, c, local, normal: _n.clone().transformDirection(obj.matrixWorld), point: p0.clone().lerp(p1, th) };
}
function deadObj(o) { for (let x = o; x; x = x.parent) { if (x.userData.dead) return true; if (x === G.scene) return false; } return true; }
function collide(p0, p1, r, skip) {
  let best = null;
  const check = c => {
    if (skip.has(c) || deadObj(c.obj)) return;
    const h = testCollider(c, p0, p1, r);
    if (h && (!best || h.t < best.t)) best = h;
  };
  for (const t of G.targets) for (const c of t.colliders) check(c);
  for (const t of G.props) for (const c of t.colliders) check(c);
  for (const s of G.stuck) if (s.state === 'stuck' && s.col) check(s.col);
  return best;
}

// ---------- hits ----------
function hitPower(p) { const v = p.vel.length(), vm = maxSpeed(p.it); return p.it.pow * clamp(v / (vm * 0.7), 0.5, 1.25) + p.it.wt * 0.15; }
const DMG = { point: 0.45, blade: 0.9, heavy: 1.6, flat: 0.45, star: 0.7, snow: 0.25, suction: 0.15 };
function handleHit(p, h) {
  const it = p.it, pw = hitPower(p);
  const dir = p.vel.clone().normalize();
  const tip = V(0, 0, -1).applyQuaternion(p.mesh.quaternion);
  const ctx = { it, pw, dmg: pw * (DMG[it.kind] ?? 0.6) * (it.id === 'dart' ? 0.7 : 1), dir, speed: p.vel.length(), align: tip.dot(dir), p };
  if (h.c.stuckItem) {
    impact('stuck', ctx, h, 'bounce');
    const o = h.c.owner;
    if (itemSteel(it) && o && itemSteel(o.it)) G.fx.sparks.emit(h.point, h.normal, 14);
    if (o && pw > 6 && Math.random() < 0.4) { dropOut(o, dir.clone().multiplyScalar(1.5).add(V(0, 1, 0))); popText(h.point, 'KNOCKED OUT!', ''); }
    else popText(h.point, 'CLINK!', 'miss');
    bounce(p, h, 0.3); return;
  }
  const t = h.c.target; G.lastHit = h;
  const res = (t && t.hit(p, h, ctx)) || { action: 'bounce' };
  const surf = h.c.surface;
  const fxOK = !res.quiet && !(t && t.selfFx) && surf !== 'flesh';
  switch (res.action) {
    case 'stick': stick(p, h, res.attach || h.c.obj); if (fxOK) impact(surf, ctx, h, 'stick'); break;
    case 'pass': p.skip.add(h.c); p.vel.multiplyScalar(res.slow ?? 0.6); if (fxOK) impact(surf, ctx, h, 'bounce'); break;
    case 'splat': splat(p, h, ctx); break;
    default: bounce(p, h, res.k ?? 0.3); if (fxOK) impact(surf, ctx, h, 'bounce');
  }
  // feel: bigger hits stop time for a blink and shake the view
  const k = clamp(pw / 10, 0, 1.3);
  if (res.action === 'stick' && it.kind === 'heavy') { game.hitstop(0.045); game.shake(0.12 + k * 0.1); vibe(28); }
  else if (res.action === 'stick') { game.hitstop(0.02); vibe(14); game.shake(0.04 + k * 0.05); }
  else if (res.action === 'pass') { game.hitstop(0.06); game.shake(0.2 + k * 0.15); vibe([20, 15, 35]); }
}
function splat(p, h, ctx) {
  const pos = h.point;
  if (h.c && h.c.obj && h.c.obj !== G.scene && !h.c.obj.userData.dead) G.fx.decal(h.c.obj, pos, h.normal, 'snow', 0.12 + ctx.pw * 0.01);
  else if (h.ground) G.fx.decal(G.scene, pos, h.normal, 'snow', 0.2);
  G.fx.puffs.emit(pos, 16, { color: [0xffffff, 0xeef4ff], size: [0.08, 0.2], speed: [0.5, 2.2], dir: h.normal, spread: 0.9, life: [0.5, 1.2], alpha: 0.75, grow: 1.8, g: 0.1 });
  G.fx.chips.emit(pos, h.normal, 16, { colors: [0xffffff, 0xf0f6ff], size: [0.015, 0.04], speed: [1, 3.2], spread: 0.9, bounce: 0.1, fric: 0.4 });
  SND.synth('snow', clamp(ctx.pw / 6, 0.4, 1.2)); SND.play('softLight', { pos, vol: 0.55, rate: 1.35 });
  p.state = 'gone'; p.mesh.removeFromParent(); resolve(p);
}
function stick(p, h, host) {
  const m = p.mesh, it = p.it, tip = m.userData.tip;
  p.state = 'stuck';
  _dir.copy(p.vel).normalize();
  if (it.flight === 'flat') { _q.setFromEuler(_e.set(rand(-0.15, 0.15), -p.yaw, rand(-0.2, 0.2))); m.quaternion.copy(_q).multiply(_qs.setFromAxisAngle(_up, p.ang)); }
  else {
    if (it.flight === 'flip') _dir.add(V(rand(-0.25, 0.25), -rand(0.25, 0.5), 0)).normalize();
    m.quaternion.setFromUnitVectors(_fwd, _dir);
    m.quaternion.multiply(_qs.setFromAxisAngle(_fwd, rand(-0.4, 0.4) + (it.flight === 'flip' ? H : 0)));
  }
  const embed = it.kind === 'suction' ? 0.005 : Math.min(0.06, tip * (it.kind === 'point' ? 0.3 : 0.22));
  m.position.copy(h.point).addScaledVector(_dir, -(tip - embed));
  m.updateMatrixWorld();
  if (host) { host.attach(m); p.host = host; }
  // others can clink off it
  p.col = { type: 'sphere', c: V(0, 0, tip * 0.45), r: Math.max(0.025, it.r * 0.8), obj: m, stuckItem: true, owner: p };
  G.stuck.push(p);
  if (G.stuck.length > 30) { const o = G.stuck.shift(); if (o.state === 'stuck') dropOut(o, V(0, 0, 0.5)); }
  resolve(p);
}
function bounce(p, h, k = 0.3) {
  p.state = 'drop';
  if (h && h.normal) { const vn = p.vel.dot(h.normal); if (vn < 0) p.vel.addScaledVector(h.normal, -2 * vn); }
  p.vel.multiplyScalar(k); p.vel.x += rand(-0.5, 0.5); p.vel.y += rand(0, 0.8);
  if (h) p.pos.copy(h.point).addScaledVector(h.normal || _up, 0.03);
  p.tumbleAxis.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize();
  resolve(p);
}
// a throw is over once it sticks, bounces, splats or drops: keep the streak going or end it
function resolve(p) {
  if (p.resolved) return; p.resolved = true;
  const th = G.throws.get(p.id); if (!th) return;
  th.left--; if (p.scored) th.scored = true;
  if (th.left > 0) return;
  G.throws.delete(p.id);
  if (th.scored) {
    G.streak++;
    if (G.streak > (data.best[G.map.id] || 0)) data.best[G.map.id] = G.streak;
    if (G.streak % 5 === 0) { popText(G.focus.clone().add(V(0, 0.7, 0)), G.streak + ' IN A ROW!', 'big'); SND.synth('streak', 1 + Math.min(0.5, G.streak / 40)); vibe([15, 30, 15]); }
    persist();
  } else streakBreak();
  updateHUD();
}
function streakBreak() { if (G.streak >= 3) popText(G.focus.clone().add(V(0, 0.6, 0)), 'Streak over', 'miss'); G.streak = 0; updateHUD(); }

// ---------- projectile update ----------
const _prev = V();
function updateProj(p, dt) {
  if (p.state === 'stuck' || p.state === 'gone') return;
  p.age += dt;
  const it = p.it, floor = G.info.floor;
  if (p.state === 'rest') { p.restT += dt; return; }
  const sub = Math.max(1, Math.ceil(p.vel.length() * dt / 0.04)), h = dt / sub;
  for (let i = 0; i < sub; i++) {
    _prev.copy(p.pos);
    p.vel.y -= 9.8 * (p.state === 'fly' ? gravOf(it) : 1) * h;
    p.vel.multiplyScalar(1 - 0.03 * h);
    p.pos.addScaledVector(p.vel, h);
    if (p.state === 'fly') {
      G.cur = p; const hit = collide(_prev, p.pos, it.r, p.skip);
      if (hit) handleHit(p, hit);
      G.cur = null;
      if (p.state === 'stuck' || p.state === 'gone') return;
    }
    if (p.pos.y < floor + 0.02) groundHit(p);
    if (p.state === 'rest' || p.state === 'gone') break;
  }
  if (p.state === 'gone') return;
  if (p.state === 'fly' && (p.pos.z < G.focus.z - 30 || Math.abs(p.pos.x) > 30 || p.age > 6)) { p.state = 'gone'; p.mesh.removeFromParent(); resolve(p); return; }
  // heavy spinning blades whirr as they fly
  if (p.state === 'fly' && it.flight === 'flip' && it.wt >= 3 && p.ang - p.lastWhoosh > PI * 2) { p.lastWhoosh = p.ang; SND.play('whoosh', { pos: p.pos, vol: 0.18, rate: 0.75 }); }
  p.mesh.position.copy(p.pos);
  if (p.state === 'fly') orient(p, dt);
  else if (p.state === 'drop') { _qs.setFromAxisAngle(p.tumbleAxis, dt * Math.min(10, p.vel.length() * 3)); p.mesh.quaternion.premultiply(_qs); }
}
function groundHit(p) {
  const it = p.it, floor = G.info.floor, g = G.info.ground, sp = p.vel.length();
  if (p.state === 'fly') {
    if (it.kind === 'snow') { p.pos.y = floor + 0.005; G.cur = p; splat(p, { point: p.pos.clone(), normal: V(0, 1, 0), ground: true }, { pw: 4 }); G.cur = null; if (!p.scored) popText(p.pos, 'Miss', 'miss'); return; }
    const soft = ['grass', 'mud', 'dirt', 'sand', 'sawdust', 'floor'].includes(g);
    const pointy = it.kind === 'point' || it.kind === 'blade' || it.kind === 'heavy' || it.kind === 'star';
    if (!p.scored) popText(p.pos, 'Miss', 'miss');
    if (soft && pointy && sp > 6 && (g !== 'floor' || it.kind === 'point') && Math.random() < it.stick * 0.85) {
      p.pos.y = floor + 0.01; groundSound(it, sp, p.pos, true); groundPuff(p.pos, 4);
      stick(p, { point: p.pos.clone(), normal: V(0, 1, 0) }, null);
      return;
    }
    groundSound(it, sp, p.pos, false); groundPuff(p.pos, 3);
    resolve(p);
  } else if (Math.abs(p.vel.y) > 1.5) groundSound(it, Math.abs(p.vel.y) * 2, p.pos, false);
  p.pos.y = floor + 0.02;
  p.state = 'drop';
  const mu = G.info.mu;
  p.vel.y = Math.abs(p.vel.y) * (mu < 0.2 ? 0.15 : 0.25);
  p.vel.x *= 1 - mu * 0.6; p.vel.z *= 1 - mu * 0.6;
  if (p.vel.length() < 0.5) { p.state = 'rest'; p.vel.set(0, 0, 0); layFlat(p); }
}
function layFlat(p) {
  const m = p.mesh; _e.setFromQuaternion(m.quaternion, 'YXZ');
  if (p.it.flight !== 'tumble') m.rotation.set(0, _e.y, p.it.flight === 'flat' ? 0 : H * 0);
  m.position.y = G.info.floor + 0.015; p.pos.y = m.position.y;
  const resting = G.projs.filter(q => q.state === 'rest');
  if (resting.length > 20) { const o = resting[0]; o.state = 'gone'; G.sinking.push({ group: o.mesh, t: 0, fast: true }); }
}

// ---------- floating text ----------
const fxLayer = $('#fx'), pops = [];
function popText(world, text, cls) {
  if (!world) world = G.focus;
  const el = document.createElement('div'); el.className = 'pop ' + (cls || ''); el.textContent = text; fxLayer.appendChild(el);
  pops.push({ el, p: world.clone(), t: 0 });
  if (pops.length > 12) { const o = pops.shift(); o.el.remove(); }
}
const _pp = V();
function updatePops(dt) {
  for (let i = pops.length - 1; i >= 0; i--) {
    const o = pops[i]; o.t += dt;
    _pp.copy(o.p); _pp.y += o.t * 0.4; _pp.project(camera);
    const x = (_pp.x * 0.5 + 0.5) * window.innerWidth, y = (-_pp.y * 0.5 + 0.5) * window.innerHeight;
    o.el.style.transform = `translate(${x}px, ${y - o.t * 40}px) translate(-50%,-50%) scale(${Math.min(1, o.t * 6) * (1 + Math.max(0, 0.15 - o.t))})`;
    o.el.style.opacity = o.t > 1.1 ? Math.max(0, 1 - (o.t - 1.1) / 0.4) : 1;
    if (o.t > 1.5) { o.el.remove(); pops.splice(i, 1); }
  }
}
function clearPops() { pops.forEach(o => o.el.remove()); pops.length = 0; }

// ---------- main loop ----------
let last = performance.now(), fpsAcc = 0, fpsN = 0, fpsChecked = false;
function step(realDt) {
  // hit-stop freezes the world for a blink; slow motion eases back to normal
  let dt = realDt;
  if (G.stop > 0) { G.stop -= realDt; dt = 0; }
  else if (G.slowT > 0) { G.slowT -= realDt; const k = G.slowT > 0.25 ? G.slowScale : lerp(1, G.slowScale, G.slowT / 0.25); dt = realDt * k; if (G.slowT <= 0) G.slowScale = 1; }
  G.time += dt;
  WIND.uTime.value += dt;
  const info = G.info;
  info.update && info.update(dt, G.time);
  for (const t of G.targets) { if (t.introT != null) applyIntro(t, dt); t.update(dt, G.time); }
  G.scene.updateMatrixWorld();
  for (const p of G.projs) updateProj(p, dt);
  G.projs = G.projs.filter(p => p.state !== 'gone');
  G.stuck = G.stuck.filter(p => p.state === 'stuck');
  G.fx.update(dt, G.time);
  // replace wrecked targets
  for (const t of [...G.targets]) {
    if (!t.slot || !t.done()) continue;
    if (t.respawnAt == null) t.respawnAt = G.time + 1.8;
    else if (G.time > t.respawnAt) { t.collapse(); sinkTarget(t); spawnSlot(t.slot, true); }
  }
  for (let i = G.sinking.length - 1; i >= 0; i--) {
    const s = G.sinking[i]; s.t += realDt;
    if (s.sprite) { s.sprite.position.y += realDt * 0.3; s.sprite.material.opacity = Math.max(0, 1 - Math.max(0, s.t - 0.9) / 0.4); if (s.t > 1.3) { s.sprite.removeFromParent(); G.sinking.splice(i, 1); } continue; }
    if (s.fast) { s.group.scale.multiplyScalar(Math.max(0, 1 - realDt * 4)); if (s.t > 1) { s.group.removeFromParent(); G.sinking.splice(i, 1); } continue; }
    s.group.position.y -= realDt * (s.t > 0.4 ? 3 : 0.3);
    if (s.t > 1.2) { s.group.removeFromParent(); G.sinking.splice(i, 1); }
  }
  // crowd
  G.cheer = Math.max(0, G.cheer - dt);
  for (const p of G.crowd) {
    const ud = p.userData, c = G.cheer > 0;
    ud.body.position.y = c ? Math.abs(Math.sin(G.time * 10 + ud.idle)) * 0.1 : Math.sin(G.time * 2 + ud.idle) * 0.01;
    ud.arms.forEach((a, i) => { a.rotation.z = c ? (i ? -1 : 1) * -2.6 + Math.sin(G.time * 12 + ud.idle) * 0.3 : (i ? 1 : -1) * -0.12; });
  }
}
function frame(now) {
  requestAnimationFrame(frame);
  const realDt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!G.scene) return;
  step(realDt);
  if (G.mode === 'play') {
    if (G.heldTimer < 0) { G.heldTimer += realDt; if (G.heldTimer >= 0) newHeld(); }
    else if (G.held) { G.heldTimer += realDt; poseHeld(AIM.active ? AIM.p : 0, AIM.active ? AIM.ang : 0); }
    updateAimDots();
    // camera shake (trauma model) on top of the base view
    G.trauma = Math.max(0, G.trauma - realDt * 1.6);
    camera.quaternion.copy(G.camQ); camera.position.copy(G.camPos);
    if (G.trauma > 0) { const k = G.trauma * G.trauma * 0.035, t = now * 0.001; camera.rotateX(Math.sin(t * 47) * k); camera.rotateY(Math.sin(t * 39 + 1) * k); camera.rotateZ(Math.sin(t * 31 + 2) * k * 0.6); }
    if (!fpsChecked && G.time > 2) { fpsAcc += realDt; fpsN++; if (fpsAcc > 3) { fpsChecked = true; const fps = fpsN / fpsAcc; if (fps < 36 && data.settings.quality === 'high') { data.settings.quality = 'low'; persist(); applyQuality(); loadMap(G.mapIndex); newHeld(); } } }
  } else {
    G.menuT += realDt;
    const f = G.info.focus, a = Math.sin(G.menuT * 0.12) * 0.35, d = G.info.dists[1] + 1.2;
    camera.position.set(f.x + Math.sin(a) * d, 1.8, f.z + Math.cos(a) * d);
    camera.lookAt(f.x, f.y * 0.8 + 0.2, f.z); camera.fov = 52; camera.updateProjectionMatrix();
  }
  updatePops(realDt);
  renderer.render(G.scene, camera);
}

// ---------- thumbnails ----------
let thumbR = null, thumbS = null, thumbC = null;
const thumbs = new Map();
function thumb(id) {
  if (thumbs.has(id)) return thumbs.get(id);
  if (!thumbR) {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    thumbR = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true });
    thumbR.setSize(128, 128, false); thumbR.outputColorSpace = THREE.SRGBColorSpace; thumbR.toneMapping = THREE.ACESFilmicToneMapping;
    thumbS = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(thumbR); thumbS.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    const dl = new THREE.DirectionalLight(0xffffff, 2); dl.position.set(1, 2, 3); thumbS.add(dl, new THREE.AmbientLight(0xffffff, 0.4));
    thumbC = new THREE.PerspectiveCamera(30, 1, 0.01, 50);
  }
  const it = ITEM[id], m = buildItem(id);
  if (it.flight === 'flat') m.rotation.set(1.0, 0, 0.3);
  else if (it.flight === 'tumble') m.rotation.set(0.4, -0.8, 0);
  else { m.rotation.set(0, -H, 0); m.rotateOnWorldAxis(V(0, 0, 1), PI / 4); m.rotateOnWorldAxis(V(1, 0, 0), 0.35); }
  thumbS.add(m); m.updateMatrixWorld(true);
  const bs = new THREE.Box3().setFromObject(m).getBoundingSphere(new THREE.Sphere());
  thumbC.position.copy(bs.center).add(V(0, 0, bs.radius / Math.sin(15 * PI / 180) * 0.95)); thumbC.lookAt(bs.center);
  thumbR.render(thumbS, thumbC);
  const url = thumbR.domElement.toDataURL('image/png');
  thumbS.remove(m); thumbs.set(id, url);
  return url;
}

// ---------- UI ----------
const ui = $('#ui'), hud = $('#hud');
function screen(html, cls = '') { ui.innerHTML = `<div class="screen ${cls}">${html}</div>`; ui.classList.add('on'); }
function hideUI() { ui.innerHTML = ''; ui.classList.remove('on'); }
ui.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  SND.unlockAudio(); SND.synth('click');
  const [act, arg] = b.dataset.act.split(':');
  ACTIONS[act] && ACTIONS[act](arg);
});
const ACTIONS = {
  map: i => startMap(+i),
  settings: () => showSettings(),
  home: () => showHome(),
  toggle: k => { data.settings[k] = !data.settings[k]; if (k === 'sound') SND.setSound(data.settings.sound); persist(); showSettings(); },
  quality: () => { data.settings.quality = data.settings.quality === 'high' ? 'low' : 'high'; fpsChecked = true; persist(); applyQuality(); loadMap(G.mapIndex); showSettings(); },
  wipe: () => { if (confirm('Clear your best scores and streaks?')) { data.best = {}; data.hi = {}; persist(); showSettings(); } },
};
function showHome() {
  G.mode = 'menu'; hud.classList.remove('on'); clearPops();
  if (G.held) { G.held.removeFromParent(); G.held = null; }
  AIM.active = false; if (aimDots) aimDots.count = 0;
  const cards = MAPS.map((m, i) => {
    const b = data.best[m.id], hi = data.hi[m.id];
    return `<button class="map ${i === data.map ? 'last' : ''}" data-act="map:${i}" style="background:linear-gradient(150deg, ${m.card[0]}, ${m.card[1]})">
      <div class="em">${m.emoji}</div><div class="nm">${m.name}</div><div class="bl sys">${m.blurb}</div>${b || hi ? `<div class="bs">🔥 ${b || 0}  ·  ★ ${hi || 0}</div>` : ''}</button>`;
  }).join('');
  screen(`<div class="title"><span>THROW</span><span>DOWN</span></div><div class="sub">Pick a place to throw</div><div class="maps">${cards}</div>
    <div class="foot"><button class="mid" data-act="settings">⚙️ Settings</button></div>`, 'home');
}
function showSettings() {
  const s = data.settings, on = k => `<button class="${s[k] ? 'on' : ''}" data-act="toggle:${k}">${s[k] ? 'On' : 'Off'}</button>`;
  screen(`<div class="hdr"><button class="back" data-act="home">‹</button><h2>Settings</h2></div>
    <div class="set">🔊 Sound ${on('sound')}</div>
    <div class="set">📳 Vibration ${on('vibe')}</div>
    <div class="set">🎯 Aim guide ${on('guide')}</div>
    <div class="set">✨ Graphics <button data-act="quality">${s.quality === 'high' ? 'High' : 'Low'}</button></div>
    <div class="set">🗑️ Best scores <button class="danger" data-act="wipe">Clear</button></div>
    <div class="note sys">Sounds: Kenney (CC0) and Ninja Adventure (CC0). Low graphics means less grass and rain, and no shadows.</div>`, 'settings');
}
function startMap(i) {
  if (i !== G.mapIndex) loadMap(i);
  data.map = i; persist();
  hideUI(); clearPops();
  G.mode = 'play'; G.score = 0; G.streak = 0; G.trauma = 0;
  setDistance(data.dist[G.map.id] ?? 1);
  hud.classList.add('on');
  $('#hname').textContent = G.map.emoji + ' ' + G.map.name;
  buildBar(); updateHUD(); newHeld();
  if (!data.seenHint) $('#hint').classList.add('show');
}
function updateHUD() {
  $('#hscore').textContent = G.score;
  const s = $('#hstreak');
  if (G.streak >= 2) { s.textContent = `🔥 ${G.streak} in a row`; s.classList.add('on'); } else s.classList.remove('on');
}
function updatePowerBar() { $('#power').style.opacity = AIM.active ? 1 : 0; $('#powerfill').style.height = (AIM.p * 100) + '%'; }
function buildBar() {
  const bar = $('#bar');
  bar.innerHTML = ITEMS.map(it => `<button class="it ${it.id === data.item ? 'sel' : ''}" data-item="${it.id}"><img src="${thumb(it.id)}" alt="${it.name}"></button>`).join('');
  const sel = bar.querySelector('.sel'); if (sel) sel.scrollIntoView({ inline: 'center', block: 'nearest' });
}
let nameT = 0;
$('#bar').addEventListener('click', e => {
  const b = e.target.closest('[data-item]'); if (!b) return;
  SND.unlockAudio();
  if (data.item === b.dataset.item) return;
  data.item = b.dataset.item; persist();
  document.querySelectorAll('#bar .it').forEach(x => x.classList.toggle('sel', x === b));
  if (G.heldTimer >= 0) newHeld();
  SND.play(ITEM[data.item].mat === 'steel' ? 'draw' : 'cloth', { vol: 0.5 });
  const n = $('#iname'); n.textContent = ITEM[data.item].name; n.classList.add('on'); clearTimeout(nameT); nameT = setTimeout(() => n.classList.remove('on'), 1100);
});
$('#hback').addEventListener('click', () => { SND.synth('click'); showHome(); });
$('#hreset').addEventListener('click', () => { SND.synth('click'); resetMap(); });
$('#hdist').addEventListener('click', () => { SND.synth('click'); setDistance((G.distIdx + 1) % G.info.dists.length); });
document.addEventListener('visibilitychange', () => { if (document.hidden) SND.stopAmbient(); else if (G.info) SND.startAmbient(G.info.ambient || []); });

// ---------- boot ----------
applyQuality();
loadMap(clamp(data.map, 0, MAPS.length - 1));
showHome();
requestAnimationFrame(frame);
let ti = 0; (function warm() { for (let k = 0; k < 3 && ti < ITEMS.length; k++) thumb(ITEMS[ti++].id); if (ti < ITEMS.length) setTimeout(warm, 50); })();

// test hooks
window.__G = G; window.__data = () => data; window.__MAPS = MAPS;
window.__start = i => startMap(i);
window.__item = id => { data.item = id; newHeld(); };
window.__throw = (p, ang = 0) => { AIM.p = p; AIM.ang = ang; doThrow(); };
window.__step = (n = 1, dt = 1 / 60) => { for (let i = 0; i < n; i++) { step(dt); if (G.heldTimer < 0) { G.heldTimer += dt; if (G.heldTimer >= 0) newHeld(); } } };
window.__dist = i => setDistance(i);
