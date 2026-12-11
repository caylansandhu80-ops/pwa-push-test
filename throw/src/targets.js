// Destructible targets. Each builds its own model and colliders and decides what happens when
// something hits it: stick, bounce, knock a piece off, dent, swing, fall over, shatter...
import * as THREE from 'three';
import { ConvexGeometry } from 'three/examples/jsm/geometries/ConvexGeometry.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { M, metal, wood, box, cyl, sph, cone, tor, canvasTex, cachedTex, WIND } from './lib.js';
import { buildPerson } from './scenery.js';

const PI = Math.PI, H = PI / 2, TAU = PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const _v = V(), _v2 = V();
const pick = a => a[(Math.random() * a.length) | 0];

// ---------- base ----------
export class Target {
  constructor(game) { this.game = game; this.group = new THREE.Group(); this.colliders = []; this.broken = 0; this.total = 1; this.intro = 'pop'; }
  col(c) { c.target = this; this.colliders.push(c); return c; }
  hit(p, h, ctx) { const s = h.c.surface || 'wood'; if (ctx.it.kind === 'snow') return { action: 'splat' }; return Math.random() < stickChance(ctx.it, s, ctx.align) ? { action: 'stick', attach: h.c.obj } : { action: 'bounce' }; }
  update() { }
  done() { return false; }
  collapse() { }
}
// Static scenery that things can still stick into (backboards, stands, posts...).
export class Prop extends Target {
  constructor(game, obj, colliders) { super(game); this.group = obj; for (const c of colliders) this.col({ obj, ...c }); this.prop = true; }
}

// How likely an item is to stay stuck in a surface.
export function stickChance(it, surface, align = 1) {
  if (it.kind === 'snow') return 0;
  if (it.kind === 'suction') return { metal: 1, paint: 1, ice: 1, plank: 0.95, wood: 0.6, sisal: 0.2, straw: 0.05, sack: 0.1, flesh: 0 }[surface] ?? 0.5;
  if (surface === 'metal' || surface === 'paint' || surface === 'flesh' || surface === 'stone') return 0;
  const soft = surface === 'straw' || surface === 'sack' || surface === 'sisal';
  let c = it.stick;
  if (it.id === 'ruler') c = soft ? 0.45 : 0.12;
  else if (it.id === 'cd') c = soft ? 0.6 : 0.3;
  else if (surface === 'ice') c = it.kind === 'heavy' ? 0.55 : it.id === 'javelin' || it.id === 'pole' ? 0.45 : it.kind === 'blade' || it.kind === 'star' ? 0.2 : 0.05;
  else if (soft) c = Math.min(1, c + 0.08);
  if (it.flight === 'flip' && align < -0.25) c *= 0.35; // handle hit first
  return c;
}

// =====================================================================
// Round targets made of breakable pieces (dartboard, archery boss, log end)
// =====================================================================
const pieceGeos = new Map();
function sectorGeo(r0, r1, a0, a1, depth) {
  const key = [r0, r1, a0, a1, depth].map(v => v.toFixed(4)).join();
  if (pieceGeos.has(key)) return pieceGeos.get(key);
  const s = new THREE.Shape();
  if (r0 <= 0 && a1 - a0 >= TAU - 1e-6) s.absarc(0, 0, r1, 0, TAU, false);
  else {
    const seg = Math.max(2, Math.ceil((a1 - a0) / 0.07));
    if (r0 <= 0) s.moveTo(0, 0); else s.moveTo(Math.cos(a0) * r0, Math.sin(a0) * r0);
    for (let i = 0; i <= seg; i++) { const a = a0 + (a1 - a0) * i / seg; s.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); }
    if (r0 > 0) for (let i = seg; i >= 0; i--) { const a = a0 + (a1 - a0) * i / seg; s.lineTo(Math.cos(a) * r0, Math.sin(a) * r0); }
  }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 32 });
  g.translate(0, 0, -depth / 2); g.userData.cached = true;
  pieceGeos.set(key, g);
  return g;
}
function planar(tex, R) { tex.repeat.set(1 / (2 * R), 1 / (2 * R)); tex.offset.set(0.5, 0.5); tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping; return tex; }
function speckle(x, w, h, n, a, cols) { for (let i = 0; i < n; i++) { x.globalAlpha = rand(0.02, a); x.fillStyle = pick(cols); x.fillRect(Math.random() * w, Math.random() * h, rand(1, 3), rand(1, 4)); } x.globalAlpha = 1; }

// o: bands [[r0, r1, sectors, sideMat?]], depth, faceMat, sideMat, surface, hp, rot, score(r, a) -> {pts, txt, cls}
class DiscTarget extends Target {
  constructor(game, o) {
    super(game);
    this.o = o; this.pieces = []; this.R = o.bands[o.bands.length - 1][1];
    this.face = new THREE.Group(); this.group.add(this.face);
    const rot = o.rot || 0;
    o.bands.forEach(([r0, r1, n, sideMat], bi) => {
      for (let k = 0; k < n; k++) {
        const a0 = rot + k * TAU / n, a1 = rot + (k + 1) * TAU / n;
        const mesh = new THREE.Mesh(sectorGeo(r0, r1, a0, a1, o.depth), [o.faceMat, sideMat || o.sideMat]);
        mesh.castShadow = true; mesh.receiveShadow = true;
        this.face.add(mesh);
        this.pieces.push({ bi, k, r0, r1, a0, a1, n, mesh, hp: (o.hp || 10) * (o.hpBand?.[bi] ?? 1), alive: true });
      }
    });
    this.total = this.pieces.length;
    this.col({ type: 'box', round: 'z', c: V(), h: V(this.R, this.R, o.depth / 2), obj: this.face, surface: o.surface, test: l => !!this.pieceAt(l) });
  }
  pieceAt(l) {
    const r = Math.hypot(l.x, l.y); if (r > this.R) return null;
    let a = Math.atan2(l.y, l.x) - (this.o.rot || 0); a = ((a % TAU) + TAU) % TAU;
    for (const p of this.pieces) {
      if (r < p.r0 || r >= p.r1) continue;
      if (p.n === 1 || Math.floor(a / (TAU / p.n)) % p.n === p.k) return p.alive ? p : null;
    }
    return null;
  }
  neighbours(p) {
    return this.pieces.filter(q => q !== p && q.alive && ((q.bi === p.bi && (Math.abs(q.k - p.k) === 1 || Math.abs(q.k - p.k) === p.n - 1)) || (Math.abs(q.bi - p.bi) === 1 && overlap(q, p))));
  }
  hit(p, h, ctx) {
    const g = this.game, l = h.local, piece = this.pieceAt(l);
    if (!piece) return { action: 'pass' };
    const r = Math.hypot(l.x, l.y), a = Math.atan2(l.y, l.x);
    const sc = this.o.score ? this.o.score(r, a) : null;
    piece.hp -= ctx.dmg;
    if (ctx.it.kind === 'heavy' || ctx.pw > 9) for (const q of this.neighbours(piece)) q.hp -= ctx.dmg * 0.3;
    if (sc) g.score(sc.pts, h.point, sc.txt, sc.cls);
    const surf = this.o.surface;
    if (piece.hp <= 0) {
      this.breakPiece(piece, ctx);
      for (const q of this.pieces) if (q.alive && q.hp <= 0) this.breakPiece(q, ctx, 0.5);
      g.impact(surf, ctx, h, 'break');
      return { action: 'pass', slow: 0.45, quiet: true };
    }
    if (ctx.it.kind === 'snow') return { action: 'splat' };
    if (Math.random() < stickChance(ctx.it, surf, ctx.align)) return { action: 'stick', attach: piece.mesh };
    return { action: 'bounce', k: 0.25 };
  }
  breakPiece(piece, ctx, k = 1) {
    const g = this.game;
    piece.alive = false; this.broken++;
    const mid = (piece.a0 + piece.a1) / 2, rr = (piece.r0 + piece.r1) / 2;
    const out = V(Math.cos(mid), Math.sin(mid), 0).transformDirection(this.face.matrixWorld);
    const wp = piece.mesh.localToWorld(V(Math.cos(mid) * rr, Math.sin(mid) * rr, 0));
    const vel = ctx.dir.clone().multiplyScalar((0.8 + ctx.pw * 0.2) * k).addScaledVector(out, rand(0.6, 1.6) * (piece.r0 > 0 ? 1 : 0.3)).add(V(0, rand(0.4, 1.4), 0));
    g.fx.debris(piece.mesh, vel, V(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(rand(3, 9)), { bounce: 0.2, onLand: (s, pos) => g.land(this.o.surface, s, pos) });
    g.burst(this.o.surface, wp, ctx.dir, 1.4 * k);
    g.score(this.o.breakPts ?? 5, wp, this.o.breakTxt || 'SMASH!', 'great');
  }
  done() { return this.broken / this.total > (this.o.doneAt ?? 0.45); }
  collapse() { for (const p of this.pieces) if (p.alive) { p.alive = false; this.game.fx.debris(p.mesh, V(rand(-0.5, 0.5), rand(0, 1), rand(-0.3, 0.6)), V(rand(-3, 3), rand(-3, 3), rand(-3, 3)), { bounce: 0.15 }); } }
}
function overlap(q, p) {
  if (q.n === 1 || p.n === 1) return true;
  const n = x => ((x % TAU) + TAU) % TAU;
  let d = Math.abs(n((q.a0 + q.a1) / 2) - n((p.a0 + p.a1) / 2)); d = Math.min(d, TAU - d);
  return d < ((q.a1 - q.a0) + (p.a1 - p.a0)) / 2;
}

// ---------- dartboard ----------
export const DART_SEQ = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
const DS = 1.3 / 1000; // board scale: mm -> metres (a touch bigger than a real board)
function dartTex() {
  return cachedTex('dartboard', 1024, 1024, (x, w) => {
    const c = w / 2, s = c / 225; // px per mm
    const P = (r, deg) => [c + Math.cos(deg * PI / 180) * r * s, c - Math.sin(deg * PI / 180) * r * s];
    x.fillStyle = '#121212'; x.fillRect(0, 0, w, w);
    const wedge = (r0, r1, d0, d1, col) => {
      x.fillStyle = col; x.beginPath();
      x.arc(c, c, r1 * s, -d0 * PI / 180, -d1 * PI / 180, true); x.arc(c, c, r0 * s, -d1 * PI / 180, -d0 * PI / 180, false); x.closePath(); x.fill();
    };
    for (let i = 0; i < 20; i++) {
      const d0 = 90 - i * 18 - 9, d1 = d0 + 18, dark = i % 2 === 0;
      wedge(15.9, 170, d0, d1, dark ? '#1a1a1a' : '#efe0bc');
      wedge(99, 107, d0, d1, dark ? '#c8262a' : '#178a3c');
      wedge(162, 170, d0, d1, dark ? '#c8262a' : '#178a3c');
    }
    x.fillStyle = '#178a3c'; x.beginPath(); x.arc(c, c, 15.9 * s, 0, TAU); x.fill();
    x.fillStyle = '#c8262a'; x.beginPath(); x.arc(c, c, 6.35 * s, 0, TAU); x.fill();
    // sisal fibres
    speckle(x, w, w, 26000, 0.18, ['#000', '#fff', '#8a6a3a']);
    // wire spider
    x.strokeStyle = '#d8dde4'; x.lineWidth = 2.2;
    for (const r of [6.35, 15.9, 99, 107, 162, 170]) { x.beginPath(); x.arc(c, c, r * s, 0, TAU); x.stroke(); }
    for (let i = 0; i < 20; i++) { const d = 90 - i * 18 - 9; x.beginPath(); x.moveTo(...P(15.9, d)); x.lineTo(...P(170, d)); x.stroke(); }
    // numbers
    x.fillStyle = '#f4f4f4'; x.font = 'bold 54px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i < 20; i++) { const [px, py] = P(197, 90 - i * 18); x.save(); x.translate(px, py); x.rotate(i * 18 * PI / 180); x.fillText(DART_SEQ[i], 0, 0); x.restore(); }
    x.strokeStyle = '#d8dde4'; x.lineWidth = 3; x.beginPath(); x.arc(c, c, 182 * s, 0, TAU); x.stroke();
  });
}
export function makeDartboard(game) {
  const tex = planar(dartTex().clone(), 225 * DS); tex.needsUpdate = true;
  const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92 });
  const side = M(0x6a5236, { r: 1 });
  const ring = M(0x161616, { r: 0.9 });
  const mm = v => v * DS;
  const t = new DiscTarget(game, {
    depth: 0.045, faceMat: face, sideMat: side, surface: 'sisal', hp: 8, rot: PI / 20, doneAt: 0.4, breakPts: 0, breakTxt: 'CHUNK!',
    bands: [[0, mm(6.35), 1], [mm(6.35), mm(15.9), 4], [mm(15.9), mm(58), 20], [mm(58), mm(99), 20], [mm(99), mm(107), 20], [mm(107), mm(162), 20], [mm(162), mm(170), 20], [mm(170), mm(225), 20, ring]],
    score(r) {
      return null;
    },
  });
  t.o.score = (r, a) => {
    const m = r / DS;
    if (m < 6.35) return { pts: 50, txt: 'BULLSEYE!', cls: 'great' };
    if (m < 15.9) return { pts: 25, txt: 'BULL', cls: 'great' };
    if (m > 170) return { pts: 0, txt: 'Outside', cls: 'miss' };
    const deg = a * 180 / PI, i = ((Math.round((90 - deg) / 18) % 20) + 20) % 20, n = DART_SEQ[i];
    if (m > 99 && m < 107) return { pts: n * 3, txt: 'T' + n, cls: n * 3 >= 45 ? 'great' : '' };
    if (m > 162) return { pts: n * 2, txt: 'D' + n, cls: n * 2 >= 30 ? 'great' : '' };
    return { pts: n, txt: '' + n };
  };
  t.intro = 'pop';
  return t;
}

// ---------- archery boss ----------
function archeryTex() {
  return cachedTex('archery', 1024, 1024, (x, w) => {
    const c = w / 2, s = c / 0.66;
    // straw edge
    x.fillStyle = '#c9a857'; x.fillRect(0, 0, w, w);
    speckle(x, w, w, 9000, 0.35, ['#8a6a2a', '#f0d890', '#6a5020']);
    const cols = ['#f4f1e8', '#f4f1e8', '#1d1d1f', '#1d1d1f', '#2a8ad8', '#2a8ad8', '#e0302a', '#e0302a', '#ffd23a', '#ffd23a'];
    for (let i = 0; i < 10; i++) {
      const r = (0.61 - i * 0.061) * s;
      x.fillStyle = cols[i]; x.beginPath(); x.arc(c, c, r, 0, TAU); x.fill();
      x.strokeStyle = i === 2 || i === 3 ? '#ddd' : '#222'; x.lineWidth = 2; x.stroke();
    }
    x.strokeStyle = '#222'; x.lineWidth = 1.5; x.beginPath(); x.arc(c, c, 0.0305 * s, 0, TAU); x.stroke();
    x.beginPath(); x.moveTo(c - 8, c); x.lineTo(c + 8, c); x.moveTo(c, c - 8); x.lineTo(c, c + 8); x.stroke();
    // paper crinkle
    x.globalAlpha = 0.05; for (let i = 0; i < 40; i++) { x.strokeStyle = Math.random() < 0.5 ? '#000' : '#fff'; x.lineWidth = rand(1, 4); x.beginPath(); x.moveTo(rand(0, w), rand(0, w)); x.lineTo(rand(0, w), rand(0, w)); x.stroke(); } x.globalAlpha = 1;
  });
}
function strawTex() {
  return cachedTex('straw', 256, 256, (x, w) => {
    x.fillStyle = '#c8a24e'; x.fillRect(0, 0, w, w);
    for (let i = 0; i < 1400; i++) { x.strokeStyle = pick(['#f0d68a', '#9a7a30', '#e0c070', '#7a5a20']); x.globalAlpha = rand(0.3, 0.8); x.lineWidth = rand(0.6, 1.6); const px = rand(0, w), py = rand(0, w), a = rand(-0.4, 0.4); x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * rand(10, 40), py + Math.sin(a) * rand(10, 40)); x.stroke(); }
    x.globalAlpha = 1;
  }, [2, 2]);
}
export function makeArcheryBoss(game) {
  const tex = planar(archeryTex().clone(), 0.66); tex.needsUpdate = true;
  const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 });
  const side = new THREE.MeshStandardMaterial({ map: strawTex(), roughness: 1 });
  const t = new DiscTarget(game, {
    depth: 0.3, faceMat: face, sideMat: side, surface: 'straw', hp: 9, doneAt: 0.4, breakPts: 0, breakTxt: 'STRAW BURST!',
    bands: [[0, 0.061, 1], [0.061, 0.122, 6], [0.122, 0.244, 10], [0.244, 0.366, 12], [0.366, 0.488, 14], [0.488, 0.61, 16], [0.61, 0.66, 18]],
    score(r) {
      if (r < 0.0305) return { pts: 10, txt: 'X', cls: 'great' };
      if (r >= 0.61) return { pts: 0, txt: 'Straw', cls: 'miss' };
      const n = 10 - Math.floor(r / 0.061);
      return { pts: n, txt: n >= 9 ? 'GOLD' : '', cls: n >= 9 ? 'great' : '' };
    },
  });
  return t;
}

// ---------- log round ----------
function logTex() {
  return cachedTex('logend', 1024, 1024, (x, w) => {
    const c = w / 2, s = c / 0.45;
    let g = x.createRadialGradient(c, c, 0, c, c, c); g.addColorStop(0, '#c89a62'); g.addColorStop(0.7, '#d8b07a'); g.addColorStop(0.93, '#b8875a'); g.addColorStop(0.95, '#4a3020'); g.addColorStop(1, '#3a2418');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
    // growth rings
    for (let r = 6; r < 0.41 * s; r += rand(5, 11)) {
      x.strokeStyle = `rgba(110,70,35,${rand(0.15, 0.4)})`; x.lineWidth = rand(1, 2.5); x.beginPath();
      for (let a = 0; a <= TAU + 0.05; a += 0.05) { const rr = r * (1 + Math.sin(a * 3 + r * 0.05) * 0.015 + Math.sin(a * 7 + r) * 0.006); x.lineTo(c + Math.cos(a) * rr, c + Math.sin(a) * rr); }
      x.stroke();
    }
    // drying cracks
    x.strokeStyle = 'rgba(40,22,10,0.8)';
    for (let i = 0; i < 7; i++) { let a = rand(0, TAU), r = rand(0.05, 0.2) * s; x.lineWidth = rand(1.5, 3.5); x.beginPath(); x.moveTo(c + Math.cos(a) * r, c + Math.sin(a) * r); const l = r + rand(0.08, 0.2) * s; for (let k = 0; k < 6; k++) { a += rand(-0.05, 0.05); const rr = r + (l - r) * k / 5; x.lineTo(c + Math.cos(a) * rr, c + Math.sin(a) * rr); } x.stroke(); }
    // painted target, weathered
    x.globalAlpha = 0.85;
    x.fillStyle = '#d0302a'; x.beginPath(); x.arc(c, c, 0.09 * s, 0, TAU); x.fill();
    x.lineWidth = 0.022 * s; x.strokeStyle = '#2a5ab8'; x.beginPath(); x.arc(c, c, 0.2 * s, 0, TAU); x.stroke();
    x.strokeStyle = '#1a1a1a'; x.lineWidth = 0.016 * s; x.beginPath(); x.arc(c, c, 0.31 * s, 0, TAU); x.stroke();
    x.globalAlpha = 1;
    speckle(x, w, w, 12000, 0.2, ['#3a2010', '#f0d8b0', '#8a5a2a']);
  });
}
export function makeLog(game) {
  const tex = planar(logTex().clone(), 0.45); tex.needsUpdate = true;
  const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
  const inner = M(0xd8b07a, { r: 0.95 });
  const bark = new THREE.MeshStandardMaterial({ roughness: 1, map: cachedTex('bark', 256, 256, (x, w) => { x.fillStyle = '#4a3222'; x.fillRect(0, 0, w, w); for (let i = 0; i < 90; i++) { x.fillStyle = pick(['#2a1a10', '#5a4030', '#3a2618']); x.fillRect(rand(0, w), 0, rand(2, 8), w); } speckle(x, w, w, 3000, 0.4, ['#000', '#6a5040']); }, [6, 1]) });
  const t = new DiscTarget(game, {
    depth: 0.55, faceMat: face, sideMat: inner, surface: 'wood', hp: 17, doneAt: 0.42, breakPts: 0, breakTxt: 'CHOPPED!',
    bands: [[0, 0.09, 1], [0.09, 0.2, 6], [0.2, 0.31, 9], [0.31, 0.41, 12], [0.41, 0.45, 14, bark]],
    hpBand: [1, 1, 1, 1, 0.6],
    score(r) {
      if (r < 0.09) return { pts: 6, txt: 'BULLSEYE!', cls: 'great' };
      if (r < 0.2) return { pts: 4, txt: '' };
      if (r < 0.31) return { pts: 3, txt: '' };
      if (r < 0.41) return { pts: 2, txt: '' };
      return { pts: 1, txt: 'Bark' };
    },
  });
  return t;
}

// =====================================================================
// Training dummy on a spring: wobbles, limbs come off, sack bursts
// =====================================================================
function burlapTex(face) {
  return cachedTex('burlap' + (face ? 'f' : ''), 256, 256, (x, w) => {
    x.fillStyle = '#b8955a'; x.fillRect(0, 0, w, w);
    for (let i = 0; i < w; i += 4) { x.fillStyle = `rgba(80,55,25,${rand(0.15, 0.35)})`; x.fillRect(i, 0, 1.5, w); x.fillRect(0, i, w, 1.5); }
    speckle(x, w, w, 4000, 0.25, ['#5a4020', '#e8d0a0']);
    if (face) {
      x.strokeStyle = '#2a1a10'; x.lineWidth = 6; x.lineCap = 'round';
      for (const ex of [0.38, 0.62]) { x.beginPath(); x.moveTo(w * ex - 12, w * 0.42 - 12); x.lineTo(w * ex + 12, w * 0.42 + 12); x.moveTo(w * ex + 12, w * 0.42 - 12); x.lineTo(w * ex - 12, w * 0.42 + 12); x.stroke(); }
      x.lineWidth = 4; x.beginPath(); x.moveTo(w * 0.35, w * 0.66); x.lineTo(w * 0.65, w * 0.66); x.stroke();
      for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(w * (0.37 + i * 0.054), w * 0.62); x.lineTo(w * (0.37 + i * 0.054), w * 0.7); x.stroke(); }
    }
  });
}
export class Dummy extends Target {
  constructor(game, style = 0) {
    super(game);
    this.intro = 'rise';
    const g = this.group;
    const steel = metal(0x6a6e74, 0.45), sack = new THREE.MeshStandardMaterial({ map: burlapTex(false), roughness: 1 }), rope = M(0x8a6a3a, { r: 1 });
    // base and spring
    cyl(g, steel, 0.28, 0.32, 0.06, 0, 0.03, 0, 0, 0, 0, 20);
    const pts = []; for (let i = 0; i <= 120; i++) { const t = i / 120; pts.push(V(Math.cos(t * TAU * 6) * 0.09, 0.06 + t * 0.32, Math.sin(t * TAU * 6) * 0.09)); }
    this.spring = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.014, 6), steel); this.spring.castShadow = true; g.add(this.spring);
    this.pivot = new THREE.Group(); this.pivot.position.y = 0.38; g.add(this.pivot);
    const P = this.pivot;
    cyl(P, wood(0x7a5634), 0.045, 0.05, 1.5, 0, 0.75, 0, 0, 0, 0, 8);
    this.parts = {};
    const part = (name, y, hp) => { const o = new THREE.Group(); o.position.y = y; P.add(o); this.parts[name] = { o, hp, alive: true }; return o; };
    // torso
    const T = part('torso', 0.62, 26);
    const prof = []; for (let i = 0; i <= 10; i++) { const t = i / 10; prof.push(new THREE.Vector2(0.2 + Math.sin(t * PI) * 0.05 - (t > 0.9 ? (t - 0.9) * 1.2 : 0), -0.33 + t * 0.66)); }
    prof.unshift(new THREE.Vector2(0.001, -0.33)); prof.push(new THREE.Vector2(0.001, 0.33));
    const tm = new THREE.Mesh(new THREE.LatheGeometry(prof, 18), sack); tm.castShadow = true; tm.receiveShadow = true; T.add(tm);
    for (const y of [-0.28, 0.27]) tor(T, rope, 0.205, 0.014, 0, y, 0, H, 0, 0);
    // painted chest target
    const chest = new THREE.Mesh(new THREE.CircleGeometry(0.11, 24), new THREE.MeshStandardMaterial({ map: cachedTex('chest', 128, 128, (x, w) => { const c = w / 2; for (const [r, col] of [[1, '#c82a24'], [0.72, '#f0e6d0'], [0.45, '#c82a24'], [0.2, '#f0e6d0']]) { x.fillStyle = col; x.beginPath(); x.arc(c, c, r * c, 0, TAU); x.fill(); } speckle(x, w, w, 800, 0.3, ['#5a4020']); }), transparent: true, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 }));
    chest.position.set(0, 0.04, 0.247); T.add(chest);
    // arms: a cross-bar wrapped in sacking
    for (const s of [-1, 1]) {
      const A = part(s < 0 ? 'armL' : 'armR', 1.05, 9);
      cyl(A, wood(0x7a5634), 0.028, 0.028, 0.5, s * 0.22, 0, 0, 0, 0, H, 6);
      const w = cyl(A, sack, 0.065, 0.06, 0.34, s * 0.3, 0, 0, 0, 0, H, 10);
      tor(A, rope, 0.066, 0.01, s * 0.15, 0, 0, 0, H, 0); tor(A, rope, 0.062, 0.01, s * 0.45, 0, 0, 0, H, 0);
      this.parts[s < 0 ? 'armL' : 'armR'].s = s;
    }
    // head
    const Hd = part('head', 1.38, 14);
    const hm = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), new THREE.MeshStandardMaterial({ map: burlapTex(true), roughness: 1 }));
    hm.rotation.y = -H; hm.scale.set(1, 1.08, 1); hm.castShadow = true; Hd.add(hm);
    tor(Hd, rope, 0.07, 0.016, 0, -0.14, 0, H, 0, 0);
    for (let i = 0; i < 7; i++) cone(Hd, M(0xe0c060, { r: 1 }), 0.012, 0.1, rand(-0.04, 0.04), 0.17, rand(-0.04, 0.04), rand(-0.5, 0.5), 0, rand(-0.5, 0.5), 4);
    // colliders
    this.col({ type: 'box', round: 'y', c: V(), h: V(0.24, 0.33, 0.24), obj: T, surface: 'sack', part: 'torso' });
    this.col({ type: 'box', c: V(-0.29, 0, 0), h: V(0.2, 0.075, 0.075), obj: this.parts.armL.o, surface: 'sack', part: 'armL' });
    this.col({ type: 'box', c: V(0.29, 0, 0), h: V(0.2, 0.075, 0.075), obj: this.parts.armR.o, surface: 'sack', part: 'armR' });
    this.col({ type: 'sphere', c: V(), r: 0.16, obj: Hd, surface: 'sack', part: 'head' });
    this.col({ type: 'box', round: 'y', c: V(0, 0.15, 0), h: V(0.05, 0.16, 0.05), obj: P, surface: 'wood', part: 'post' });
    this.col({ type: 'box', round: 'y', c: V(0, 0.2, 0), h: V(0.1, 0.18, 0.1), obj: g, surface: 'metal', part: 'spring' });
    this.th = V(); this.om = V(); this.total = 4; this.gone = 0;
  }
  hit(p, h, ctx) {
    const g = this.game, part = h.c.part, pr = this.parts[part];
    // push the dummy over on its spring
    const r = _v.copy(h.point).sub(this.pivot.getWorldPosition(_v2));
    const J = ctx.dir.clone().multiplyScalar(0.25 + ctx.pw * 0.11);
    const tq = new THREE.Vector3().crossVectors(r, J);
    this.om.x += tq.x * 6; this.om.z += tq.z * 6; this.om.y += tq.y * 3;
    if (part === 'post' || part === 'spring') {
      if (part === 'spring') return { action: 'bounce', k: 0.3 };
      return super.hit(p, h, ctx);
    }
    pr.hp -= ctx.dmg;
    const lp = h.local;
    let pts = 0, txt = '';
    if (part === 'head') { pts = 30; txt = 'HEAD!'; }
    else if (part === 'torso') { const d = Math.hypot(lp.x, lp.y - 0.04); if (lp.z > 0 && d < 0.035) { pts = 40; txt = 'BULLSEYE!'; } else if (lp.z > 0 && d < 0.11) { pts = 25; txt = 'CHEST!'; } else pts = 15; }
    else { pts = 10; txt = 'ARM'; }
    g.score(pts, h.point, txt, pts >= 30 ? 'great' : '');
    if (pr.hp <= 0) {
      this.detach(part, ctx);
      return { action: 'pass', slow: 0.55, quiet: true };
    }
    if (ctx.it.kind === 'snow') return { action: 'splat' };
    return Math.random() < stickChance(ctx.it, 'sack', ctx.align) ? { action: 'stick', attach: pr.o } : { action: 'bounce', k: 0.2 };
  }
  detach(part, ctx) {
    const g = this.game, pr = this.parts[part];
    if (!pr.alive) return;
    pr.alive = false; this.gone++;
    const wp = pr.o.getWorldPosition(V());
    const v = ctx.dir.clone().multiplyScalar(1 + ctx.pw * 0.25).add(V(rand(-0.6, 0.6), rand(1.2, 2.5), 0));
    if (part === 'armL' || part === 'armR') v.x += pr.s * -2.2 * (this.group.scale.x || 1) * 0;
    const big = part === 'torso';
    g.burst('straw', wp, ctx.dir, big ? 3.5 : 1.4);
    g.snd('cloth', { pos: wp, vol: 0.9 }); g.snd(big ? 'softHeavy' : 'softLight', { pos: wp, vol: 1, rate: big ? 0.8 : 1 });
    if (big) {
      // sack bursts: everything else comes off with it
      g.score(40, wp, 'BURST!', 'great'); g.shake(0.35); g.hitstop(0.07); g.slowmo(0.4, 0.45);
      const tm = pr.o; g.fx.debris(tm, v.multiplyScalar(0.6), V(rand(-4, 4), rand(-4, 4), rand(-4, 4)), { bounce: 0.1, mu: 0.8, onLand: (s, pos) => g.land('sack', s, pos) });
      for (const k of ['head', 'armL', 'armR']) if (this.parts[k].alive) this.detach(k, { ...ctx, pw: ctx.pw * 0.6 });
    } else {
      g.score(part === 'head' ? 50 : 20, wp, part === 'head' ? 'HEAD OFF!' : 'ARM OFF!', 'great');
      if (part === 'head') { g.hitstop(0.06); g.shake(0.2); }
      g.fx.debris(pr.o, v, V(rand(-8, 8), rand(-8, 8), rand(-8, 8)), { bounce: 0.15, mu: 0.8, onLand: (s, pos) => g.land('sack', s, pos) });
    }
  }
  update(dt) {
    // rotational spring: the dummy rocks back and settles
    const K = 70, C = 3.2;
    this.om.x += (-K * this.th.x - C * this.om.x) * dt; this.om.z += (-K * this.th.z - C * this.om.z) * dt; this.om.y += (-30 * this.th.y - 2 * this.om.y) * dt;
    this.th.addScaledVector(this.om, dt);
    this.th.x = clamp(this.th.x, -0.75, 0.75); this.th.z = clamp(this.th.z, -0.75, 0.75); this.th.y = clamp(this.th.y, -0.6, 0.6);
    this.pivot.rotation.set(this.th.x, this.th.y, this.th.z);
    this.spring.rotation.set(this.th.x * 0.5, 0, this.th.z * 0.5);
    if (this.parts.head.alive) this.parts.head.o.rotation.set(-this.om.x * 0.02, 0, -this.om.z * 0.02);
  }
  done() { return !this.parts.torso.alive || this.gone >= 3; }
  collapse() { for (const k of ['head', 'armL', 'armR', 'torso']) if (this.parts[k].alive) { this.parts[k].alive = false; this.game.fx.debris(this.parts[k].o, V(rand(-0.5, 0.5), rand(0.5, 1.5), rand(-0.5, 0.5)), V(rand(-3, 3), rand(-3, 3), rand(-3, 3))); } }
}

// =====================================================================
// Ice blocks: crack, then shatter into real Voronoi shards that skate across the lake
// =====================================================================
let iceMat = null;
function getIceMat() {
  if (iceMat) return iceMat;
  const tex = canvasTex(256, 256, (x, w) => {
    x.fillStyle = '#e8f8ff'; x.fillRect(0, 0, w, w);
    for (let i = 0; i < 30; i++) { x.strokeStyle = `rgba(255,255,255,${rand(0.3, 0.8)})`; x.lineWidth = rand(0.5, 2); x.beginPath(); let px = rand(0, w), py = rand(0, w); x.moveTo(px, py); for (let k = 0; k < 5; k++) { px += rand(-30, 30); py += rand(-30, 30); x.lineTo(px, py); } x.stroke(); }
    for (let i = 0; i < 120; i++) { x.fillStyle = `rgba(255,255,255,${rand(0.3, 0.9)})`; x.beginPath(); x.arc(rand(0, w), rand(0, w), rand(0.5, 2.5), 0, TAU); x.fill(); }
    for (let i = 0; i < 6; i++) { const g = x.createRadialGradient(rand(0, w), rand(0, w), 0, rand(0, w), rand(0, w), 90); g.addColorStop(0, 'rgba(160,215,245,0.5)'); g.addColorStop(1, 'rgba(160,215,245,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }
  });
  iceMat = new THREE.MeshPhysicalMaterial({ color: 0x7cc8f0, map: tex, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.9, emissive: 0x0a3a5a, emissiveIntensity: 0.35, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.8, specularIntensity: 1, sheen: 0 });
  iceMat.userData.cached = true; tex.userData.cached = true;
  return iceMat;
}
// Split a box (half sizes hs) into convex Voronoi cells, crowded around the impact point.
export function voronoi(hs, impact, n) {
  const seeds = [];
  for (let i = 0; i < n; i++) {
    const near = i < n * 0.6;
    const s = near ? impact.clone().add(V(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiply(hs).multiplyScalar(0.55)) : V(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiply(hs);
    s.x = clamp(s.x, -hs.x * 0.95, hs.x * 0.95); s.y = clamp(s.y, -hs.y * 0.95, hs.y * 0.95); s.z = clamp(s.z, -hs.z * 0.95, hs.z * 0.95);
    seeds.push(s);
  }
  const cells = [];
  for (let i = 0; i < n; i++) {
    const planes = [[V(1, 0, 0), hs.x], [V(-1, 0, 0), hs.x], [V(0, 1, 0), hs.y], [V(0, -1, 0), hs.y], [V(0, 0, 1), hs.z], [V(0, 0, -1), hs.z]];
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      const nn = seeds[j].clone().sub(seeds[i]); const L = nn.length(); if (L < 1e-4) continue; nn.divideScalar(L);
      planes.push([nn, nn.dot(seeds[i].clone().add(seeds[j]).multiplyScalar(0.5))]);
    }
    const pts = [], m = new THREE.Matrix3(), P = planes.length;
    for (let a = 0; a < P; a++) for (let b = a + 1; b < P; b++) for (let c = b + 1; c < P; c++) {
      const A = planes[a][0], B = planes[b][0], C = planes[c][0];
      m.set(A.x, A.y, A.z, B.x, B.y, B.z, C.x, C.y, C.z);
      const det = m.determinant(); if (Math.abs(det) < 1e-8) continue;
      m.invert();
      const p = V(planes[a][1], planes[b][1], planes[c][1]).applyMatrix3(m);
      let ok = true;
      for (let k = 0; k < P && ok; k++) if (planes[k][0].dot(p) > planes[k][1] + 1e-5) ok = false;
      if (ok && !pts.some(q => q.distanceToSquared(p) < 1e-8)) pts.push(p);
    }
    if (pts.length < 4) continue;
    try {
      const geo = new ConvexGeometry(pts);
      const ctr = pts.reduce((s, p) => s.add(p), V()).divideScalar(pts.length);
      geo.translate(-ctr.x, -ctr.y, -ctr.z);
      cells.push({ geo, ctr });
    } catch (e) { }
  }
  return cells;
}
export class IceStack extends Target {
  constructor(game, layout) {
    super(game);
    this.intro = 'drop';
    this.blocks = [];
    for (const b of layout) {
      const [x, y, z, sx, sy, sz] = b;
      const mesh = new THREE.Mesh(new RoundedBoxGeometry(sx, sy, sz, 2, 0.025), getIceMat());
      mesh.position.set(x, y + sy / 2, z); mesh.rotation.y = rand(-0.06, 0.06); mesh.castShadow = true; mesh.receiveShadow = true;
      this.group.add(mesh);
      const blk = { mesh, hs: V(sx / 2, sy / 2, sz / 2), hp: 11 * (sx * sy * sz / 0.125) ** 0.33, alive: true, below: [], cracks: 0 };
      this.blocks.push(blk);
      this.col({ type: 'box', c: V(), h: blk.hs.clone(), obj: mesh, surface: 'ice', blk });
    }
    // which blocks rest on which
    for (const a of this.blocks) for (const b of this.blocks) {
      if (a === b) continue;
      const ab = a.mesh.position.y - a.hs.y, bt = b.mesh.position.y + b.hs.y;
      if (Math.abs(ab - bt) < 0.02 && Math.abs(a.mesh.position.x - b.mesh.position.x) < a.hs.x + b.hs.x - 0.02 && Math.abs(a.mesh.position.z - b.mesh.position.z) < a.hs.z + b.hs.z - 0.02) a.below.push(b);
    }
    this.total = this.blocks.length;
  }
  hit(p, h, ctx) {
    const g = this.game, blk = h.c.blk;
    if (!blk.alive) return { action: 'pass' };
    blk.hp -= ctx.dmg * (ctx.it.kind === 'snow' ? 0.4 : 1);
    if (blk.hp <= 0 || (ctx.it.kind === 'heavy' && ctx.pw > 10)) {
      this.shatter(blk, h.point, ctx.dir, ctx.pw);
      return { action: 'pass', slow: 0.55, quiet: true };
    }
    blk.cracks++;
    g.fx.decal(blk.mesh, h.point, h.normal, 'frost', 0.12 + ctx.pw * 0.012);
    g.score(5, h.point, 'Crack', '');
    if (ctx.it.kind === 'snow') return { action: 'splat' };
    return Math.random() < stickChance(ctx.it, 'ice', ctx.align) ? { action: 'stick', attach: blk.mesh } : { action: 'bounce', k: 0.3 };
  }
  shatter(blk, point, dir, pw, chain = 0) {
    const g = this.game;
    if (!blk.alive) return;
    blk.alive = false; this.broken++;
    const m = blk.mesh; m.updateMatrixWorld();
    const local = m.worldToLocal(point.clone());
    const cells = voronoi(blk.hs, local, Math.round(clamp(7 + pw * 0.7, 8, 15)));
    const wq = m.getWorldQuaternion(new THREE.Quaternion());
    for (const c of cells) {
      const s = new THREE.Mesh(c.geo, getIceMat()); s.castShadow = true;
      s.position.copy(m.localToWorld(c.ctr.clone())); s.quaternion.copy(wq);
      g.fx.scene.add(s); s.userData.ownGeo = true;
      const out = s.position.clone().sub(point); const d = out.length(); out.divideScalar(d || 1);
      const v = out.multiplyScalar((1.2 + pw * 0.28) / (0.6 + d * 2)).addScaledVector(dir, pw * 0.12).add(V(0, rand(0.5, 1.5), 0));
      g.fx.debris(s, v, V(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(rand(4, 12)), { bounce: 0.2, mu: 0.04, life: rand(7, 11), onLand: (sp, pos) => g.land('ice', sp * 0.7, pos) });
    }
    g.release(m);
    m.removeFromParent(); m.userData.dead = true;
    const wp = point.clone();
    g.fx.shards.emit(wp, dir.clone().negate().add(V(0, 0.6, 0)).normalize(), 30 + pw * 3, { colors: [0xe8f8ff, 0xffffff, 0xc8ecff], size: [0.008, 0.03], speed: [1.5, 5 + pw * 0.3], spread: 1, bounce: 0.25, fric: 0.95 });
    g.fx.puffs.emit(wp, 14, { color: [0xffffff, 0xe8f4ff], size: [0.15, 0.3], speed: [0.4, 1.8], life: [0.6, 1.3], alpha: 0.55, grow: 2 });
    g.snd('glassHeavy', { pos: wp, vol: 1 }); g.snd('crack', { pos: wp, vol: 0.8, rate: 0.9 }); g.snd('glassMed', { pos: wp, vol: 0.6, delay: 0.07 });
    g.score(chain ? 30 : 25, wp, chain ? 'CHAIN!' : 'SHATTERED!', 'great');
    g.shake(0.25 + pw * 0.015); g.hitstop(0.05); g.vibe([25, 20, 40]);
    if (this.blocks.every(b => !b.alive)) { g.slowmo(0.35, 0.6); g.score(50, wp.clone().add(V(0, 0.5, 0)), 'ALL CLEAR!', 'great'); }
    // anything resting on it falls, and smashes when it lands
    for (const b of this.blocks) if (b.alive && b.below.includes(blk)) this.fall(b);
  }
  fall(b) {
    if (!b.alive || b.falling) return;
    b.falling = true;
    const g = this.game;
    for (const o of this.blocks) if (o.alive && o.below.includes(b)) setTimeout(() => this.fall(o), 40);
    const m = b.mesh;
    const body = g.fx.debris(m, V(rand(-0.3, 0.3), 0, rand(-0.3, 0.3)), V(rand(-1.5, 1.5), 0, rand(-1.5, 1.5)), {
      bounce: 0.1, mu: 0.1, onLand: (s, pos) => {
        if (!b.alive) return;
        g.fx.removeBody(body);
        g.fx.scene.add(m); m.userData.dead = false;
        this.shatter(b, pos, V(0, -1, 0), 6 + s, 1);
      },
    });
    m.userData.dead = true;
  }
  done() { return this.blocks.every(b => !b.alive); }
  collapse() { for (const b of this.blocks) if (b.alive) this.shatter(b, b.mesh.getWorldPosition(V()), V(0, -1, 0), 4, 1); }
}

// =====================================================================
// Gong: swings on its chains, rings for seconds, dents, and eventually drops
// =====================================================================
function gongTex() {
  return cachedTex('gong', 512, 512, (x, w) => {
    const c = w / 2;
    let g = x.createRadialGradient(c, c, 0, c, c, c); g.addColorStop(0, '#b88a3a'); g.addColorStop(0.2, '#e0b860'); g.addColorStop(0.24, '#8a6a2a'); g.addColorStop(0.3, '#d8aa50'); g.addColorStop(0.85, '#c89848'); g.addColorStop(0.93, '#7a5a2a'); g.addColorStop(1, '#4a3a1a');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
    // hammer marks
    for (let i = 0; i < 900; i++) { const a = rand(0, TAU), r = rand(0.26, 0.9) * c; x.fillStyle = Math.random() < 0.5 ? 'rgba(255,230,160,0.18)' : 'rgba(80,50,10,0.16)'; x.beginPath(); x.ellipse(c + Math.cos(a) * r, c + Math.sin(a) * r, rand(4, 9), rand(3, 6), a, 0, TAU); x.fill(); }
    // turned rings
    for (let r = 0.3; r < 0.9; r += 0.012) { x.strokeStyle = `rgba(${Math.random() < 0.5 ? '255,220,150' : '90,60,20'},${rand(0.04, 0.12)})`; x.lineWidth = 1; x.beginPath(); x.arc(c, c, r * c, 0, TAU); x.stroke(); }
    // patina
    for (let i = 0; i < 18; i++) { const a = rand(0, TAU), r = rand(0.75, 0.97) * c, gg = x.createRadialGradient(c + Math.cos(a) * r, c + Math.sin(a) * r, 0, c + Math.cos(a) * r, c + Math.sin(a) * r, 40); gg.addColorStop(0, 'rgba(60,110,90,0.35)'); gg.addColorStop(1, 'rgba(60,110,90,0)'); x.fillStyle = gg; x.fillRect(0, 0, w, w); }
  });
}
export class Gong extends Target {
  constructor(game, R = 0.72, chainLen = 0.55) {
    super(game);
    this.intro = 'lower'; this.selfFx = true;
    this.R = R; this.L = chainLen + R;
    const piv = this.pivot = new THREE.Group(); this.group.add(piv);
    // the disc: lathe profile turned to face +Z
    const prof = [[0, 0.07], [0.06, 0.066], [0.12, 0.04], [0.15, 0.012], [0.2, 0.004], [0.45, 0], [0.66, -0.008], [0.71, -0.025], [0.73, -0.07], [0.715, -0.08], [0.69, -0.035], [0.45, -0.018], [0.2, -0.014], [0.15, -0.006], [0.12, 0.02], [0.06, 0.05], [0.001, 0.055]].map(([r, y]) => new THREE.Vector2(r * R / 0.73, y * R / 0.73));
    const geo = new THREE.LatheGeometry(prof, 72); geo.rotateX(H);
    const uv = geo.attributes.uv, pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / (2 * R) + 0.5, pos.getY(i) / (2 * R) + 0.5);
    geo.computeVertexNormals();
    this.geo = geo;
    const mat = new THREE.MeshStandardMaterial({ map: gongTex(), metalness: 0.92, roughness: 0.3, envMapIntensity: 1.3 });
    this.vib = { uAmp: { value: 0 }, uHit: { value: new THREE.Vector2() }, uT: { value: 0 } };
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, this.vib);
      sh.vertexShader = 'uniform float uAmp; uniform vec2 uHit; uniform float uT;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        float rr = length(position.xy);
        transformed.z += (sin(length(position.xy - uHit) * 26.0 - uT * 60.0) * 0.7 + sin(rr * 11.0 - uT * 31.0) * 0.3) * uAmp * smoothstep(${(R * 1.02).toFixed(3)}, 0.0, rr);`);
    };
    mat.customProgramCacheKey = () => 'gongvib';
    this.disc = new THREE.Mesh(geo, mat); this.disc.castShadow = true; this.disc.receiveShadow = true;
    this.disc.position.y = -this.L; piv.add(this.disc);
    // chains
    this.chains = [];
    const link = M(0x3a3a3e, { m: 0.85, r: 0.4 });
    for (const s of [-1, 1]) {
      const ch = new THREE.Group(); piv.add(ch); this.chains.push(ch);
      const top = V(s * R * 0.62, 0, 0), bot = V(s * R * 0.42, -this.L + R * 0.92, 0);
      const n = Math.round(top.distanceTo(bot) / 0.045);
      for (let i = 0; i < n; i++) {
        const p = top.clone().lerp(bot, (i + 0.5) / n);
        const l = tor(ch, link, 0.022, 0.005, p.x, p.y, p.z, 0, i % 2 ? H : 0, 0, TAU, 10);
        l.rotation.z = Math.atan2(bot.x - top.x, top.y - bot.y); l.rotation.y = i % 2 ? H : 0; l.scale.set(0.7, 1.15, 1);
      }
      tor(piv, M(0x2a2a2a, { m: 0.8, r: 0.4 }), 0.035, 0.008, bot.x, bot.y - 0.01, 0, 0, 0, 0, TAU, 12);
    }
    this.col({ type: 'box', round: 'z', c: V(), h: V(R, R, 0.06), obj: this.disc, surface: 'metal' });
    this.th = 0; this.om = 0; this.ty = 0; this.oy = 0; this.hp = 70; this.dents = 0; this.T = 0;
  }
  hit(p, h, ctx) {
    const g = this.game, it = ctx.it, l = h.local, r = Math.hypot(l.x, l.y);
    if (r > this.R * 1.01) return { action: 'pass' };
    const pw = ctx.pw, steel = it.mat === 'steel';
    // swing and twist
    this.om += -ctx.dir.z * pw * 0.09; this.oy += l.x * -ctx.dir.z * pw * 0.35;
    // ring
    const k = clamp(pw / 9, 0.15, 1.3);
    this.vib.uAmp.value = Math.min(0.03, this.vib.uAmp.value + 0.004 * k); this.vib.uHit.value.set(l.x, l.y);
    const wp = h.point;
    if (it.kind === 'snow') {
      g.snd('bell', { pos: wp, vol: 0.25, rate: 0.5, lowpass: 900 }); g.synth('gongHum', 0.95, 0.35);
    } else if (it.kind === 'suction') {
      g.snd('bell', { pos: wp, vol: 0.35, rate: 0.55 }); g.synth('thwop'); g.synth('gongHum', 1, 0.4);
    } else {
      const deep = it.kind === 'heavy' || it.wt >= 4;
      g.snd(deep ? 'bellLong' : 'bell', { pos: wp, vol: clamp(0.35 + k * 0.6, 0.3, 1.1), rate: rand(0.46, 0.54) * (r < 0.16 * this.R / 0.72 ? 0.92 : 1) });
      g.synth('gongHum', r < this.R * 0.25 ? 0.92 : 1.02, k);
      if (steel) g.snd(it.kind === 'blade' ? 'metalHeavy' : it.kind === 'heavy' ? 'metalHeavy' : 'metalLight', { pos: wp, vol: 0.5 + k * 0.3, rate: 1.05 });
      else g.snd('woodLight', { pos: wp, vol: 0.6, rate: 1.3 });
      if (steel) g.fx.sparks.emit(wp, h.normal, Math.round(8 + pw * 2.5), { speed: [3, 7 + pw * 0.5] });
      // real dents for heavy blows, scratches for blades
      if (deep && pw > 6) this.dent(l, 0.004 + pw * 0.0011, 0.06 + pw * 0.006);
      if (deep && pw > 6) g.fx.decal(this.disc, wp, h.normal, 'dent', 0.1 + pw * 0.008);
      else if (it.kind === 'blade' || it.kind === 'star') g.fx.decal(this.disc, wp, h.normal, 'scratch', 0.12);
    }
    g.shake(0.08 + k * 0.18); g.vibe(Math.round(20 + k * 50));
    const boss = r < this.R * 0.22;
    g.score(boss ? 30 : r < this.R * 0.6 ? 15 : 8, wp, boss ? 'BOSS!' : k > 0.9 ? 'GONG!' : '', boss || k > 0.9 ? 'great' : '');
    this.hp -= ctx.dmg * (it.kind === 'snow' ? 0.1 : 1);
    if (this.hp <= 0 && !this.fallen) { this.drop(ctx); return { action: 'bounce', k: 0.2 }; }
    if (it.kind === 'snow') return { action: 'splat' };
    if (it.kind === 'suction') return { action: 'stick', attach: this.disc };
    return { action: 'bounce', k: 0.22 };
  }
  dent(l, depth, rad) {
    const pos = this.geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const d = Math.hypot(pos.getX(i) - l.x, pos.getY(i) - l.y);
      if (d < rad) { const f = Math.cos(d / rad * H); pos.setZ(i, pos.getZ(i) - depth * f * f); }
    }
    pos.needsUpdate = true; this.geo.computeVertexNormals();
  }
  drop(ctx) {
    const g = this.game;
    this.fallen = true;
    g.score(100, this.disc.getWorldPosition(V()), 'CHAINS SNAPPED!', 'great');
    g.snd('metalHeavy', { vol: 1, rate: 1.2 }); g.slowmo(0.35, 0.8); g.hitstop(0.08); g.shake(0.4);
    for (const ch of this.chains) g.fx.debris(ch, V(rand(-1, 1), rand(0, 2), rand(-0.5, 0.5)), V(rand(-5, 5), rand(-5, 5), rand(-5, 5)), { bounce: 0.2, onLand: (s, pos) => s > 2 && g.snd('metalLight', { pos, vol: 0.4, rate: 1.4 }) });
    g.fx.debris(this.disc, ctx.dir.clone().multiplyScalar(0.6).add(V(0, 0.3, 0)), V(rand(-1, 1), rand(-0.5, 0.5), rand(-1, 1)), {
      bounce: 0.25, mu: 0.5, life: 14, onLand: (s, pos) => {
        const k = clamp(s / 5, 0.2, 1.2);
        g.snd('bellLong', { pos, vol: k, rate: 0.42 }); g.synth('gongHum', 0.85, k); g.snd('metalHeavy', { pos, vol: k * 0.8, rate: 0.8 });
        g.fx.puffs.emit(pos, 10, { color: [0xb8a890, 0xa89880], size: [0.3, 0.6], speed: [0.5, 1.6], life: [1, 2], alpha: 0.4 });
        if (s > 3) { g.shake(0.3 * k); g.vibe(60); }
      },
    });
  }
  update(dt) {
    this.T += dt; this.vib.uT.value = this.T; this.vib.uAmp.value *= Math.exp(-dt * 1.6);
    if (this.fallen) return;
    this.om += (-(9.8 / this.L) * Math.sin(this.th) - 0.22 * this.om) * dt; this.th += this.om * dt;
    this.oy += (-9 * this.ty - 0.9 * this.oy) * dt; this.ty += this.oy * dt;
    this.th += Math.sin(WIND.uTime.value * 0.7) * 0.0004;
    this.pivot.rotation.set(this.th, this.ty, 0);
  }
  done() { return this.fallen; }
}

// =====================================================================
// Steel popper: painted plate on a hinge. Falls when hit hard enough, then springs back up.
// =====================================================================
export class Popper extends Target {
  constructor(game, size = 1, color = 0xf2efe6) {
    super(game);
    this.selfFx = true;
    const s = size;
    const steel = metal(0x55585c, 0.5);
    // base plate, hinge and stop bar
    box(this.group, steel, 0.42 * s, 0.03, 0.34 * s, 0, 0.015, -0.05);
    cyl(this.group, steel, 0.025, 0.025, 0.26 * s, 0, 0.06, 0, 0, 0, H, 10);
    box(this.group, steel, 0.06, 0.1, 0.06, -0.11 * s, 0.06, -0.02); box(this.group, steel, 0.06, 0.1, 0.06, 0.11 * s, 0.06, -0.02);
    box(this.group, M(0x3a3a3a, { m: 0.6, r: 0.5 }), 0.3 * s, 0.08, 0.08, 0, 0.07, -0.18 * s);
    this.hinge = new THREE.Group(); this.hinge.position.y = 0.06; this.group.add(this.hinge);
    const sh = new THREE.Shape();
    const hr = 0.15 * s, top = 0.62 * s;
    sh.moveTo(-0.11 * s, 0); sh.lineTo(0.11 * s, 0); sh.lineTo(0.045 * s, top - hr * 0.8);
    sh.absarc(0, top, hr, -Math.acos(0.045 * s / hr), PI + Math.acos(0.045 * s / hr), false);
    sh.lineTo(-0.045 * s, top - hr * 0.8); sh.lineTo(-0.11 * s, 0);
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.014, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 1, curveSegments: 24 });
    geo.translate(0, 0, -0.007);
    this.plate = new THREE.Mesh(geo, [M(color, { r: 0.55, m: 0.2 }), M(0x7a7e84, { m: 0.85, r: 0.4 })]);
    this.plate.castShadow = true; this.plate.receiveShadow = true; this.hinge.add(this.plate);
    this.col({ type: 'box', round: 'z', c: V(0, top, 0), h: V(hr, hr, 0.012), obj: this.plate, surface: 'paint', head: true });
    this.col({ type: 'box', c: V(0, top * 0.42, 0), h: V(0.08 * s, top * 0.42, 0.012), obj: this.plate, surface: 'paint' });
    this.th = 0; this.om = 0; this.state = 'up'; this.t = 0; this.size = s; this.need = 2.2 + s * 1.2;
  }
  hit(p, h, ctx) {
    const g = this.game, it = ctx.it, wp = h.point, k = clamp(ctx.pw / 9, 0.2, 1.3);
    const steel = it.mat === 'steel';
    if (it.kind === 'snow') { g.synth('ping', 1.4 / this.size, 0.3); g.synth('snow', 1); }
    else {
      g.snd(it.kind === 'heavy' ? 'metalMed' : 'metalLight', { pos: wp, vol: 0.5 + k * 0.5, rate: rand(1.05, 1.25) / Math.sqrt(this.size) });
      g.synth('ping', 1.15 / this.size, 0.4 + k * 0.6);
      if (steel) g.fx.sparks.emit(wp, h.normal, Math.round(6 + ctx.pw * 2), { speed: [2.5, 7] });
      g.fx.decal(this.plate, wp, h.normal, 'paint', 0.03 + ctx.pw * 0.004);
    }
    const lever = h.c.head ? 1.2 : 0.75;
    if (this.state === 'up' && ctx.pw * lever >= this.need) {
      this.state = 'falling'; this.om = -(2.5 + ctx.pw * 0.5) * lever; this.t = 0;
      g.score(10 + Math.round(-this.group.position.z), wp, h.c.head ? 'DOWN! HEAD' : 'DOWN!', 'great');
    } else if (this.state === 'up') { this.om -= ctx.pw * 0.25 * lever; g.score(2, wp, 'Ping', ''); }
    g.vibe(15 + k * 25);
    if (it.kind === 'snow') return { action: 'splat' };
    if (it.kind === 'suction') return { action: 'stick', attach: this.plate };
    return { action: 'bounce', k: 0.28 };
  }
  update(dt) {
    const g = this.game;
    this.t += dt;
    if (this.state === 'up') { this.om += (-60 * this.th - 6 * this.om) * dt; this.th += this.om * dt; if (this.th > 0) { this.th = 0; this.om *= -0.3; } }
    else if (this.state === 'falling') {
      this.om -= 9 * Math.cos(this.th) * dt * 1.4; this.th += this.om * dt;
      if (this.th < -1.42) {
        this.th = -1.42;
        if (Math.abs(this.om) > 1.2) { const wp = this.plate.localToWorld(V(0, 0.6 * this.size, 0)); g.snd('metalMed', { pos: wp, vol: clamp(-this.om / 8, 0.2, 0.8), rate: 0.85 }); g.fx.puffs.emit(wp, 6, { color: [0xd8c090, 0xc8b080], size: [0.15, 0.3], speed: [0.3, 1], life: [0.8, 1.6], alpha: 0.4 }); }
        this.om *= -0.25; if (Math.abs(this.om) < 0.4) { this.state = 'down'; this.t = 0; this.om = 0; }
      }
    } else if (this.state === 'down') { if (this.t > 3.2 && !this.hold) { this.state = 'rising'; this.t = 0; } }
    else if (this.state === 'rising') {
      this.th = Math.min(0, this.th + dt * 3.5);
      if (this.th >= 0) { this.state = 'up'; this.om = 1.5; g.snd('metalLight', { pos: this.plate.getWorldPosition(V()), vol: 0.35, rate: 0.9 }); }
    }
    this.hinge.rotation.x = this.th;
  }
}

// =====================================================================
// Circus knife-throwing board with a (very brave) assistant strapped to it.
// Items stick in the wood; the closer to the assistant without touching, the more points.
// =====================================================================
function circusTex() {
  return cachedTex('circusboard', 512, 640, (x, w, h) => {
    let g = x.createRadialGradient(w / 2, h * 0.45, 20, w / 2, h / 2, h * 0.7); g.addColorStop(0, '#2a4ab8'); g.addColorStop(1, '#122266');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    // sunburst
    x.globalAlpha = 0.18; for (let i = 0; i < 24; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#ffd84a'; x.beginPath(); x.moveTo(w / 2, h * 0.45); const a0 = i / 24 * TAU, a1 = (i + 1) / 24 * TAU; x.lineTo(w / 2 + Math.cos(a0) * h, h * 0.45 + Math.sin(a0) * h); x.lineTo(w / 2 + Math.cos(a1) * h, h * 0.45 + Math.sin(a1) * h); x.fill(); } x.globalAlpha = 1;
    // stars
    const star = (cx, cy, r, col) => { x.fillStyle = col; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -H + i * PI / 5, rr = i % 2 ? r * 0.45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.fill(); };
    for (let i = 0; i < 26; i++) star(rand(20, w - 20), rand(20, h - 20), rand(6, 16), Math.random() < 0.5 ? '#ffd84a' : '#ffffff');
    // border
    x.lineWidth = 18; x.strokeStyle = '#d8262f'; x.strokeRect(9, 9, w - 18, h - 18);
    x.lineWidth = 4; x.setLineDash([16, 12]); x.strokeStyle = '#ffd84a'; x.strokeRect(26, 26, w - 52, h - 52); x.setLineDash([]);
    // wear
    speckle(x, w, h, 7000, 0.12, ['#000', '#fff', '#8a6a3a']);
  });
}
export class KnifeBoard extends Target {
  constructor(game) {
    super(game);
    this.intro = 'pop';
    const W = 1.9, Hh = 2.5, D = 0.08, cols = 8, rows = 7, y0 = 0.25;
    this.W = W; this.Hh = Hh; this.y0 = y0;
    const front = new THREE.MeshStandardMaterial({ map: circusTex(), roughness: 0.75 });
    const side = M(0xb8905a, { r: 0.9 }), back = M(0x7a5a3a, { r: 0.95 });
    this.pieces = [];
    const pwid = W / cols, ph = Hh / rows;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const geo = new THREE.BoxGeometry(pwid - 0.01, ph - 0.004, D);
      const cx = -W / 2 + pwid * (i + 0.5), cy = y0 + ph * (j + 0.5);
      const P = geo.attributes.position, U = geo.attributes.uv;
      for (let k = 0; k < P.count; k++) U.setXY(k, (P.getX(k) + cx + W / 2) / W, (P.getY(k) + cy - y0) / Hh);
      const m = new THREE.Mesh(geo, [side, side, side, side, front, back]); m.position.set(cx, cy, 0); m.castShadow = true; m.receiveShadow = true;
      this.group.add(m);
      const pc = { m, hp: 16, alive: true, i, j };
      this.pieces.push(pc);
      this.col({ type: 'box', c: V(), h: V(pwid / 2, ph / 2, D / 2), obj: m, surface: 'plank', piece: pc });
    }
    this.total = this.pieces.length;
    // frame and step
    const fr = wood(0x5a3a22);
    box(this.group, fr, 0.12, Hh + 0.6, 0.12, -W / 2 - 0.08, (Hh + 0.6) / 2, -0.1); box(this.group, fr, 0.12, Hh + 0.6, 0.12, W / 2 + 0.08, (Hh + 0.6) / 2, -0.1);
    box(this.group, fr, W + 0.3, 0.1, 0.3, 0, 0.05, 0.2); box(this.group, M(0xd8262f, { r: 0.6 }), 0.7, 0.2, 0.3, 0, 0.1, 0.2);
    // the assistant
    const person = this.person = buildPerson({ shirt: 0xd8262f, legs: 0x1d2a44, skin: 0xf2c9a5, hair: 0x2a1a10 });
    person.position.set(0, 0.2, 0.14); this.group.add(person);
    const u = person.userData;
    u.arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * 2.25; });
    u.legs.forEach((l, i) => { l.rotation.z = (i ? 1 : -1) * 0.16; });
    const strap = M(0x3a2414, { r: 0.6 });
    for (const a of u.arms) box(a, strap, 0.12, 0.04, 0.12, 0, -0.52, 0);
    for (const l of u.legs) box(l, strap, 0.14, 0.04, 0.14, 0, -0.66, 0);
    tor(u.body, strap, 0.25, 0.02, 0, 0.98, 0, H, 0, 0);
    // stars for when they are dizzy
    this.stars = new THREE.Group(); u.head.add(this.stars); this.stars.position.y = 0.22; this.stars.visible = false;
    for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.035, 0), M(0xffd84a, { e: 0xffb000, ei: 0.8 })); s.position.set(Math.cos(i * H) * 0.16, 0, Math.sin(i * H) * 0.16); this.stars.add(s); }
    this.col({ type: 'sphere', c: V(0, 0.02, 0), r: 0.15, obj: u.head, surface: 'flesh', person: 'head' });
    this.col({ type: 'box', c: V(0, 1.12, 0), h: V(0.25, 0.34, 0.16), obj: u.body, surface: 'flesh', person: 'body' });
    for (const a of u.arms) this.col({ type: 'box', c: V(0, -0.33, 0), h: V(0.065, 0.34, 0.065), obj: a, surface: 'flesh', person: 'arm' });
    for (const l of u.legs) this.col({ type: 'box', c: V(0, -0.4, 0), h: V(0.075, 0.42, 0.075), obj: l, surface: 'flesh', person: 'leg' });
    this.react = null; this.T = 0;
  }
  // distance from a world point to the assistant's body (rough capsules)
  nearness(wp) {
    const u = this.person.userData; this.person.updateMatrixWorld(true);
    const segs = [
      [u.head.localToWorld(V(0, 0.02, 0)), null, 0.14],
      [u.body.localToWorld(V(0, 0.85, 0)), u.body.localToWorld(V(0, 1.42, 0)), 0.2],
      ...u.arms.map(a => [a.localToWorld(V(0, 0, 0)), a.localToWorld(V(0, -0.62, 0)), 0.06]),
      ...u.legs.map(l => [l.localToWorld(V(0, 0, 0)), l.localToWorld(V(0, -0.8, 0)), 0.07]),
    ];
    let best = 9;
    for (const [a, b, r] of segs) {
      let d;
      if (!b) d = a.distanceTo(wp);
      else { const ab = _v.copy(b).sub(a), t = clamp(_v2.copy(wp).sub(a).dot(ab) / ab.lengthSq(), 0, 1); d = a.clone().addScaledVector(ab, t).distanceTo(wp); }
      best = Math.min(best, d - r);
    }
    return Math.max(0, best);
  }
  hit(p, h, ctx) {
    const g = this.game;
    if (h.c.person) {
      g.snd(ctx.it.kind === 'snow' ? 'softLight' : ctx.pw > 7 ? 'punch' : 'punchMed', { pos: h.point, vol: 0.9 });
      if (ctx.it.kind !== 'snow') g.snd('voice', { pos: h.point, vol: 0.9, delay: 0.1, var: 0.05 });
      g.say(pick(['OW!', 'OUCH!', 'HEY!!', 'OI!', 'YIKES!']), this.person.userData.head.getWorldPosition(V()).add(V(0, 0.45, 0)));
      g.score(-50, h.point, ctx.it.kind === 'snow' ? 'Brr! Not me!' : 'OUCH! Hit the board, not me!', 'bad');
      g.streakBreak();
      this.react = { t: 0, kind: ctx.pw > 6 ? 'dizzy' : 'hurt' };
      g.vibe([40, 30, 60]); g.shake(0.15);
      if (ctx.it.kind === 'snow') return { action: 'splat', noDecal: false };
      return { action: 'bounce', k: 0.15 };
    }
    const pc = h.c.piece;
    pc.hp -= ctx.dmg;
    if (pc.hp <= 0) {
      pc.alive = false; this.broken++;
      const v = ctx.dir.clone().multiplyScalar(0.8 + ctx.pw * 0.2).add(V(rand(-0.5, 0.5), rand(0.3, 1.2), 0));
      g.fx.debris(pc.m, v, V(rand(-6, 6), rand(-6, 6), rand(-6, 6)), { bounce: 0.25, onLand: (s, pos) => g.land('wood', s, pos) });
      g.impact('wood', ctx, h, 'break');
      g.score(5, h.point, 'CRACK!', '');
      for (const q of this.pieces) if (q.alive && q !== pc && Math.abs(q.i - pc.i) + Math.abs(q.j - pc.j) === 1) q.hp -= ctx.dmg * 0.25;
      return { action: 'pass', slow: 0.5, quiet: true };
    }
    if (ctx.it.kind === 'snow') { g.score(1, h.point, 'Splat', 'miss'); return { action: 'splat' }; }
    const sticks = Math.random() < stickChance(ctx.it, 'plank', ctx.align);
    if (sticks) {
      const d = this.nearness(h.point);
      const tiers = [[0.06, 100, 'CLOSE SHAVE!!', 'great'], [0.14, 60, 'SO CLOSE!', 'great'], [0.28, 30, 'Nice!', ''], [0.5, 15, '', ''], [9, 5, '', '']];
      const [, pts, txt, cls] = tiers.find(t => d < t[0]);
      g.score(pts, h.point, txt, cls);
      if (d < 0.14) { this.react = { t: 0, kind: 'flinch' }; g.synth('gasp', 1); if (d < 0.06) { g.synth('cheer', 1); g.say(pick(['PHEW!', 'TOO CLOSE!', 'EEK!']), this.person.userData.head.getWorldPosition(V()).add(V(0, 0.45, 0)), '#fff', '#2a8ad8'); } }
      return { action: 'stick', attach: pc.m };
    }
    g.score(0, h.point, 'Bounced', 'miss');
    return { action: 'bounce', k: 0.25 };
  }
  update(dt) {
    this.T += dt;
    const u = this.person.userData, r = this.react;
    // idle: breathing and nervous glances
    u.body.position.y = Math.sin(this.T * 2.2) * 0.006;
    u.head.rotation.y = Math.sin(this.T * 0.6) * 0.25 + Math.sin(this.T * 1.7) * 0.08;
    u.head.rotation.z = 0; u.mouth.scale.y = 1;
    this.stars.visible = false;
    if (!r) return;
    r.t += dt;
    if (r.kind === 'flinch') {
      u.head.rotation.y = Math.sin(r.t * 40) * 0.08 + 0.5; u.body.position.x = Math.sin(r.t * 50) * 0.01 * Math.max(0, 1 - r.t); u.mouth.scale.y = 3;
      if (r.t > 0.9) this.react = null;
    } else {
      const dizzy = r.kind === 'dizzy';
      u.head.rotation.z = Math.sin(r.t * (dizzy ? 4 : 25)) * (dizzy ? 0.3 : 0.15) * Math.max(0, 1 - r.t / (dizzy ? 3 : 1));
      u.mouth.scale.y = 4;
      if (dizzy && r.t < 2.6) { this.stars.visible = true; this.stars.rotation.y = r.t * 6; }
      if (r.t > (dizzy ? 3 : 1)) this.react = null;
    }
  }
  done() { return this.broken / this.total > 0.3; }
  collapse() {
    for (const p of this.pieces) if (p.alive) { p.alive = false; this.game.fx.debris(p.m, V(rand(-0.5, 0.5), rand(0, 1), rand(0, 0.8)), V(rand(-3, 3), rand(-3, 3), rand(-3, 3))); }
    this.game.fx.puffs.emit(this.person.getWorldPosition(V()).add(V(0, 1, 0)), 20, { color: [0xffffff, 0xe0e0e0], size: [0.3, 0.6], speed: [0.5, 2], life: [0.6, 1.2], alpha: 0.6 });
    this.person.removeFromParent();
  }
}
