// Visual effects: sparks, splinters and chips, soft puffs, decals, falling debris with simple
// rigid-body physics, plus the living world (grass, rain, snow, petals, dust, fire, birds, flags...).
import * as THREE from 'three';
import { WIND, canvasTex, cachedTex, M } from './lib.js';

const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[(Math.random() * a.length) | 0];
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _q = new THREE.Quaternion(), _m = new THREE.Matrix4(), _s = new THREE.Vector3(), _c = new THREE.Color();
const Z = new THREE.Vector3(0, 0, 1), UP = new THREE.Vector3(0, 1, 0);

// Random unit vector within a cone around dir (spread 0..1, 1 = hemisphere).
export function coneDir(dir, spread, out = new THREE.Vector3()) {
  for (let i = 0; i < 8; i++) {
    out.set(rand(-1, 1), rand(-1, 1), rand(-1, 1));
    if (out.lengthSq() <= 1 && out.lengthSq() > 0.01) break;
  }
  out.normalize().multiplyScalar(spread).add(dir).normalize();
  return out;
}

// ---------- hot sparks (additive, stretched along their motion) ----------
class Sparks {
  constructor(scene, max = 260) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, max);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.setColorAt(0, _c.set(0));
    this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
    scene.add(this.mesh);
    this.p = []; this.max = max;
  }
  emit(pos, dir, n, o = {}) {
    const col = new THREE.Color(o.color ?? 0xffc060);
    for (let i = 0; i < n; i++) {
      if (this.p.length >= this.max) this.p.shift();
      const v = coneDir(dir, o.spread ?? 0.9).multiplyScalar(rand(o.speed?.[0] ?? 3, o.speed?.[1] ?? 9));
      this.p.push({ pos: pos.clone(), vel: v, t: 0, life: rand(0.2, 0.55) * (o.life ?? 1), col, w: o.width ?? 0.012, g: o.g ?? 1 });
    }
  }
  update(dt, floor) {
    const P = this.p; let n = 0;
    for (let i = P.length - 1; i >= 0; i--) { if ((P[i].t += dt) > P[i].life) P.splice(i, 1); }
    for (const s of P) {
      s.vel.y -= 9.8 * s.g * dt; s.vel.multiplyScalar(1 - 1.2 * dt); s.pos.addScaledVector(s.vel, dt);
      if (s.pos.y < floor && s.vel.y < 0) { s.pos.y = floor; s.vel.y *= -0.35; s.vel.x *= 0.6; s.vel.z *= 0.6; }
      const sp = s.vel.length(), k = s.t / s.life;
      _q.setFromUnitVectors(Z, _v.copy(s.vel).divideScalar(sp || 1));
      _s.set(s.w, s.w, Math.max(s.w, sp * 0.022));
      _m.compose(s.pos, _q, _s); this.mesh.setMatrixAt(n, _m);
      _c.copy(s.col).multiplyScalar(1.6 * (1 - k) * (1 - k) + 0.05); this.mesh.setColorAt(n, _c); n++;
    }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}

// ---------- solid little pieces: splinters, chips, straw, ice, snow lumps ----------
class Chips {
  constructor(scene, max = 600, mat = {}) {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: mat.r ?? 0.8, metalness: mat.m ?? 0, transparent: !!mat.t, opacity: mat.t ?? 1, envMapIntensity: mat.env ?? 1 });
    this.mesh = new THREE.InstancedMesh(mat.geo || new THREE.BoxGeometry(1, 1, 1), m, max);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.setColorAt(0, _c.set(0));
    this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.castShadow = !!mat.shadow;
    scene.add(this.mesh);
    this.p = []; this.max = max;
  }
  // o: colors[], size:[min,max], shape:[sx,sy,sz] multipliers, speed:[a,b], spread, life, bounce, fric
  emit(pos, dir, n, o = {}) {
    const cols = o.colors || [0xb08050];
    for (let i = 0; i < n; i++) {
      if (this.p.length >= this.max) this.p.shift();
      const sz = rand(o.size?.[0] ?? 0.01, o.size?.[1] ?? 0.03), sh = o.shape || [1, 1, 1];
      const v = coneDir(dir, o.spread ?? 0.8).multiplyScalar(rand(o.speed?.[0] ?? 1.5, o.speed?.[1] ?? 5));
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rand(0, 6), rand(0, 6), rand(0, 6)));
      const p = o.jitter ? pos.clone().add(new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(o.jitter)) : pos.clone();
      this.p.push({
        pos: p, vel: v, q, w: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(o.spin ?? 18),
        scale: new THREE.Vector3(sz * sh[0] * rand(0.7, 1.3), sz * sh[1] * rand(0.7, 1.3), sz * sh[2] * rand(0.7, 1.3)),
        col: new THREE.Color(pick(cols)).multiplyScalar(rand(0.8, 1.15)), t: 0, life: rand(3, 6) * (o.life ?? 1),
        bounce: o.bounce ?? 0.3, fric: o.fric ?? 0.5, drag: o.drag ?? 0.4, g: o.g ?? 1, rest: false, flutter: o.flutter || 0, ph: rand(0, 6),
      });
    }
  }
  update(dt, floor, T) {
    const P = this.p; let n = 0;
    for (let i = P.length - 1; i >= 0; i--) if ((P[i].t += dt) > P[i].life) P.splice(i, 1);
    for (const c of P) {
      if (!c.rest) {
        c.vel.y -= 9.8 * c.g * dt; c.vel.multiplyScalar(1 - c.drag * dt);
        if (c.flutter) { c.vel.x += Math.sin(T * 7 + c.ph) * c.flutter * dt; c.vel.z += Math.cos(T * 5 + c.ph) * c.flutter * dt; }
        c.pos.addScaledVector(c.vel, dt);
        _q.setFromAxisAngle(_v.copy(c.w).normalize(), c.w.length() * dt); c.q.premultiply(_q);
        const fy = floor + c.scale.y * 0.5;
        if (c.pos.y < fy) {
          c.pos.y = fy;
          if (c.vel.y < -0.6) { c.vel.y *= -c.bounce; c.vel.x *= c.fric; c.vel.z *= c.fric; c.w.multiplyScalar(0.5); }
          else { c.rest = true; c.vel.set(0, 0, 0); _v.set(0, 1, 0).applyQuaternion(c.q); c.q.setFromEuler(new THREE.Euler(0, rand(0, 6), 0)); }
        }
      }
      const k = c.t > c.life - 0.6 ? (c.life - c.t) / 0.6 : 1;
      _m.compose(c.pos, c.q, _s.copy(c.scale).multiplyScalar(k)); this.mesh.setMatrixAt(n, _m);
      this.mesh.setColorAt(n, c.col); n++;
    }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}

// ---------- soft round particles (dust, smoke, snow powder, mist, embers) ----------
const softVS = `uniform float uScale; attribute float size; attribute float alpha; attribute vec3 pcol; varying float vA; varying vec3 vC;
  void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = size * uScale / max(0.05, -mv.z); vA = alpha; vC = pcol; }`;
const softFS = `varying float vA; varying vec3 vC; uniform float uHard;
  void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard; float a = mix(pow(1.0 - r, 1.6), 1.0 - smoothstep(0.7, 1.0, r), uHard);
  gl_FragColor = vec4(vC, a * vA);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`;
export const POINT_SCALE = { value: 500 };
export function softMaterial(additive = false, hard = 0) {
  return new THREE.ShaderMaterial({
    uniforms: { uScale: POINT_SCALE, uHard: { value: hard } }, vertexShader: softVS, fragmentShader: softFS,
    transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
  });
}
class Puffs {
  constructor(scene, max = 700, additive = false) {
    this.max = max;
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3); this.size = new Float32Array(max); this.alpha = new Float32Array(max);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('pcol', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    this.points = new THREE.Points(g, softMaterial(additive)); this.points.frustumCulled = false; this.points.renderOrder = 4;
    scene.add(this.points); this.p = [];
  }
  // o: color(s), size:[a,b], grow, speed:[a,b], spread, dir, rise (negative gravity), drag, life:[a,b], alpha
  emit(pos, n, o = {}) {
    const cols = Array.isArray(o.color) ? o.color : [o.color ?? 0xd8c8a8];
    const dir = o.dir || UP;
    for (let i = 0; i < n; i++) {
      if (this.p.length >= this.max) this.p.shift();
      const p = o.jitter ? pos.clone().add(new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(o.jitter)) : pos.clone();
      this.p.push({
        pos: p, vel: coneDir(dir, o.spread ?? 1, new THREE.Vector3()).multiplyScalar(rand(o.speed?.[0] ?? 0.2, o.speed?.[1] ?? 1.2)),
        col: new THREE.Color(pick(cols)), s0: rand(o.size?.[0] ?? 0.08, o.size?.[1] ?? 0.2), grow: o.grow ?? 1.5, t: 0,
        life: rand(o.life?.[0] ?? 0.6, o.life?.[1] ?? 1.4), a: o.alpha ?? 0.6, rise: o.rise ?? 0, drag: o.drag ?? 2.5, g: o.g ?? 0,
      });
    }
  }
  update(dt, floor) {
    const P = this.p;
    for (let i = P.length - 1; i >= 0; i--) if ((P[i].t += dt) > P[i].life) P.splice(i, 1);
    let n = 0;
    for (const p of P) {
      p.vel.multiplyScalar(Math.max(0, 1 - p.drag * dt)); p.vel.y += (p.rise - 9.8 * p.g) * dt;
      p.pos.addScaledVector(p.vel, dt); if (p.pos.y < floor) { p.pos.y = floor; p.vel.y = Math.abs(p.vel.y) * 0.2; }
      const k = p.t / p.life;
      this.pos[n * 3] = p.pos.x; this.pos[n * 3 + 1] = p.pos.y; this.pos[n * 3 + 2] = p.pos.z;
      this.col[n * 3] = p.col.r; this.col[n * 3 + 1] = p.col.g; this.col[n * 3 + 2] = p.col.b;
      this.size[n] = p.s0 * (1 + p.grow * k); this.alpha[n] = p.a * Math.min(1, k * 8) * (1 - k) * (1 - k * 0.5); n++;
    }
    const g = this.points.geometry; g.setDrawRange(0, n);
    for (const a of ['position', 'pcol', 'size', 'alpha']) g.attributes[a].needsUpdate = true;
  }
}

// ---------- decals ----------
const DECALS = {
  hole: (x, w) => { const c = w / 2; let g = x.createRadialGradient(c, c, 0, c, c, c); g.addColorStop(0, 'rgba(10,6,2,1)'); g.addColorStop(0.25, 'rgba(25,15,8,0.95)'); g.addColorStop(0.55, 'rgba(40,25,12,0.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); x.strokeStyle = 'rgba(20,12,4,0.6)'; x.lineWidth = 2; for (let i = 0; i < 9; i++) { const a = Math.random() * 6.3, r = c * rand(0.35, 0.8); x.beginPath(); x.moveTo(c, c); x.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r); x.stroke(); } },
  chip: (x, w) => { const c = w / 2; x.fillStyle = 'rgba(236,206,150,0.95)'; x.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, r = c * (i % 2 ? rand(0.3, 0.5) : rand(0.6, 0.95)); x.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r * 0.6); } x.fill(); x.fillStyle = 'rgba(90,55,25,0.8)'; x.beginPath(); x.ellipse(c, c, c * 0.22, c * 0.08, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(150,110,60,0.6)'; x.lineWidth = 1.5; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(c - c * 0.6, c + rand(-c * 0.3, c * 0.3)); x.lineTo(c + c * 0.6, c + rand(-c * 0.3, c * 0.3)); x.stroke(); } },
  dent: (x, w) => { const c = w / 2; let g = x.createRadialGradient(c * 0.9, c * 0.9, 0, c, c, c); g.addColorStop(0, 'rgba(20,12,4,0.85)'); g.addColorStop(0.45, 'rgba(60,40,15,0.5)'); g.addColorStop(0.62, 'rgba(255,230,170,0.75)'); g.addColorStop(0.75, 'rgba(255,220,150,0.2)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); },
  scratch: (x, w) => { x.strokeStyle = 'rgba(255,240,200,0.9)'; x.lineCap = 'round'; for (let i = 0; i < 3; i++) { x.lineWidth = rand(1, 3); x.beginPath(); const y = w / 2 + rand(-8, 8); x.moveTo(w * 0.1, y); x.quadraticCurveTo(w / 2, y + rand(-10, 10), w * 0.9, y + rand(-6, 6)); x.stroke(); } },
  paint: (x, w) => { const c = w / 2; x.fillStyle = 'rgba(150,155,160,1)'; x.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, r = c * rand(0.35, 0.95); x.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r); } x.fill(); let g = x.createRadialGradient(c, c, 0, c, c, c * 0.4); g.addColorStop(0, 'rgba(230,235,240,1)'); g.addColorStop(1, 'rgba(150,155,160,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); },
  snow: (x, w) => { const c = w / 2; x.fillStyle = 'rgba(250,252,255,0.97)'; x.beginPath(); x.arc(c, c, c * 0.42, 0, 7); x.fill(); for (let i = 0; i < 22; i++) { const a = rand(0, 6.3), r = c * rand(0.4, 0.95), s = rand(2, c * 0.16); x.globalAlpha = rand(0.6, 1); x.beginPath(); x.arc(c + Math.cos(a) * r, c + Math.sin(a) * r, s, 0, 7); x.fill(); } x.globalAlpha = 1; },
  frost: (x, w) => { const c = w / 2; x.strokeStyle = 'rgba(255,255,255,0.85)'; x.lineWidth = 1.6; for (let i = 0; i < 9; i++) { let px = c, py = c, a = rand(0, 6.3); x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 4; k++) { a += rand(-0.6, 0.6); const l = rand(6, c * 0.32); px += Math.cos(a) * l; py += Math.sin(a) * l; x.lineTo(px, py); } x.stroke(); } let g = x.createRadialGradient(c, c, 0, c, c, c * 0.3); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); },
  straw: (x, w) => { const c = w / 2; let g = x.createRadialGradient(c, c, 0, c, c, c); g.addColorStop(0, 'rgba(60,40,10,0.9)'); g.addColorStop(0.3, 'rgba(120,90,30,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); x.strokeStyle = 'rgba(240,210,120,0.9)'; x.lineWidth = 1.5; for (let i = 0; i < 12; i++) { const a = rand(0, 6.3), r0 = c * rand(0.1, 0.3), r1 = c * rand(0.5, 0.95); x.beginPath(); x.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0); x.lineTo(c + Math.cos(a + rand(-0.3, 0.3)) * r1, c + Math.sin(a + rand(-0.3, 0.3)) * r1); x.stroke(); } },
};
const decalMats = new Map();
function decalMat(kind) {
  const key = kind + ((Math.random() * 3) | 0);
  if (!decalMats.has(key)) {
    const tex = canvasTex(128, 128, (x, w) => DECALS[kind](x, w));
    const dm = new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, roughness: kind === 'dent' || kind === 'paint' || kind === 'scratch' ? 0.35 : 0.9, metalness: kind === 'paint' ? 0.7 : 0 });
    dm.userData.cached = true; tex.userData.cached = true; decalMats.set(key, dm);
  }
  return decalMats.get(key);
}
const decalGeo = new THREE.PlaneGeometry(1, 1); decalGeo.userData.cached = true;

// ---------- the hub ----------
export class FX {
  constructor(scene, o = {}) {
    this.scene = scene; this.floor = o.floor ?? 0; this.mu = o.mu ?? 0.5; this.quality = o.quality || 'high';
    this.sparks = new Sparks(scene);
    this.chips = new Chips(scene, 700);
    this.shards = new Chips(scene, 260, { r: 0.05, m: 0.1, t: 0.85, env: 1.6 });
    this.puffs = new Puffs(scene, 800);
    this.glow = new Puffs(scene, 300, true);
    this.bodies = []; this.decals = []; this.updaters = []; this.T = 0;
  }
  add(fn) { this.updaters.push(fn); return fn; }
  decal(parent, wp, wn, kind, size = 0.08) {
    const m = new THREE.Mesh(decalGeo, decalMat(kind));
    m.position.copy(wp).addScaledVector(wn, 0.002);
    m.quaternion.setFromUnitVectors(Z, wn); m.rotateZ(rand(0, 6.28));
    m.scale.setScalar(size * rand(0.85, 1.2)); m.receiveShadow = true;
    this.scene.add(m); parent.attach(m);
    this.decals.push(m);
    if (this.decals.length > 90) this.decals.shift().removeFromParent();
    return m;
  }
  // Turn an object into a falling rigid body. o: bounce, mu, life, onLand(speed, pos), sink
  debris(obj, vel, ang, o = {}) {
    obj.userData.dead = true;
    this.scene.attach(obj);
    const box = new THREE.Box3();
    // bounding box in the object's own space
    const inv = new THREE.Matrix4().copy(obj.matrixWorld).invert();
    obj.traverse(ch => {
      if (!ch.isMesh || !ch.geometry || ch.userData.noBounds) return;
      if (!ch.geometry.boundingBox) ch.geometry.computeBoundingBox();
      const b = ch.geometry.boundingBox.clone().applyMatrix4(_m.multiplyMatrices(inv, ch.matrixWorld));
      box.union(b);
    });
    if (box.isEmpty()) box.set(new THREE.Vector3(-0.05, -0.05, -0.05), new THREE.Vector3(0.05, 0.05, 0.05));
    const corners = [];
    for (let i = 0; i < 8; i++) corners.push(new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z));
    const com = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
    const b = {
      obj, vel: vel.clone(), ang: ang.clone(), corners, com, invI: 18 / Math.max(1e-4, sz.lengthSq() * obj.scale.x * obj.scale.x),
      e: o.bounce ?? 0.25, mu: o.mu ?? this.mu, life: o.life ?? rand(9, 14), t: 0, sleep: 0, asleep: false, onLand: o.onLand, lastLand: 0, sink: 0,
    };
    this.bodies.push(b);
    if (this.bodies.length > 120) this.removeBody(this.bodies[0]);
    return b;
  }
  removeBody(b) { const i = this.bodies.indexOf(b); if (i >= 0) this.bodies.splice(i, 1); b.obj.removeFromParent(); }
  stepBody(b, dt) {
    const o = b.obj;
    if (!b.asleep) {
      b.vel.y -= 9.8 * dt;
      // rotate about the centre of mass, not the object's origin
      const wc = _v.copy(b.com).applyMatrix4(o.matrixWorld);
      const angL = b.ang.length();
      if (angL > 1e-5) {
        _q.setFromAxisAngle(_v2.copy(b.ang).divideScalar(angL), angL * dt);
        const off = o.position.clone().sub(wc).applyQuaternion(_q);
        o.quaternion.premultiply(_q); o.position.copy(wc).add(off);
      }
      o.position.addScaledVector(b.vel, dt);
      o.updateMatrixWorld();
      // deepest corner below the floor
      let low = null, lowY = this.floor;
      for (const c of b.corners) { _v2.copy(c).applyMatrix4(o.matrixWorld); if (_v2.y < lowY) { lowY = _v2.y; low = (low || new THREE.Vector3()).copy(_v2); } }
      if (low) {
        o.position.y += this.floor - lowY;
        const comW = _v.copy(b.com).applyMatrix4(o.matrixWorld);
        const r = low.clone().sub(comW);
        const vc = b.vel.clone().add(new THREE.Vector3().crossVectors(b.ang, r));
        if (vc.y < 0) {
          const rn = new THREE.Vector3().crossVectors(r, UP);
          const denom = 1 + b.invI * rn.lengthSq();
          const e = -vc.y > 1 ? b.e : 0;
          const j = -(1 + e) * vc.y / denom;
          if (-vc.y > 1.2 && b.onLand && b.t - b.lastLand > 0.12) { b.lastLand = b.t; b.onLand(-vc.y, low.clone()); }
          b.vel.y += j; b.ang.addScaledVector(rn, b.invI * j);
          // friction
          const vt = new THREE.Vector3(vc.x, 0, vc.z), vtl = vt.length();
          if (vtl > 1e-4) {
            const tdir = vt.divideScalar(vtl);
            const rt = new THREE.Vector3().crossVectors(r, tdir);
            const jt = Math.min(vtl / (1 + b.invI * rt.lengthSq()), b.mu * j);
            b.vel.addScaledVector(tdir, -jt); b.ang.addScaledVector(rt, -b.invI * jt);
          }
        }
        b.ang.multiplyScalar(Math.max(0, 1 - 1.5 * dt)); b.vel.x *= Math.max(0, 1 - 0.3 * dt); b.vel.z *= Math.max(0, 1 - 0.3 * dt);
        if (b.vel.lengthSq() < 0.01 && b.ang.lengthSq() < 0.04) { if ((b.sleep += dt) > 0.4) b.asleep = true; } else b.sleep = 0;
      } else b.ang.multiplyScalar(Math.max(0, 1 - 0.1 * dt));
    }
  }
  update(dt, T) {
    this.T = T;
    const f = this.floor;
    this.sparks.update(dt, f); this.chips.update(dt, f, T); this.shards.update(dt, f, T); this.puffs.update(dt, f); this.glow.update(dt, f);
    const sub = 3, h = dt / sub;
    for (let i = this.bodies.length - 1; i >= 0; i--) {
      const b = this.bodies[i]; b.t += dt;
      for (let k = 0; k < sub; k++) this.stepBody(b, h);
      if (b.t > b.life) { b.obj.position.y -= dt * 0.25; b.sink += dt * 0.25; b.asleep = true; b.obj.updateMatrixWorld(); if (b.sink > 0.6) this.removeBody(b); }
    }
    for (const u of this.updaters) u(dt, T);
  }
}

// =====================================================================
// The living world
// =====================================================================

// ---------- grass: thousands of blades that bend in travelling gusts ----------
function bladeGeo(curve = 0.25) {
  // two-sided tapered blade, local height 0..1
  const segs = 4, pos = [], col = [], nor = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, w = 0.5 * (1 - t) ** 0.9 * (i === segs ? 0 : 1), z = curve * t * t;
    pos.push(-w, t, z, w, t, z);
    const c = 0.35 + 0.65 * t; col.push(c, c, c, c, c, c);
    nor.push(0, 0.9, 0.45, 0, 0.9, 0.45);
  }
  for (let i = 0; i < segs; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}
const grassChunk = `
  {
    vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
    float hsh = fract(sin(dot(ip.xz, vec2(12.9898, 78.233))) * 43758.5453);
    float h = position.y;
    float wave = sin(uTime * 1.7 - dot(ip.xz, vec2(0.45, 0.16)) + hsh * 0.8);
    float gust = 0.5 + 0.5 * sin(uTime * 0.37 - ip.x * 0.07 - ip.z * 0.05);
    float bend = (0.25 + 0.75 * gust) * (0.55 + 0.45 * wave) + 0.22 * sin(uTime * (2.6 + hsh * 2.2) + hsh * 40.0);
    vec3 off = vec3(1.0, 0.0, 0.35) * bend * h * h * uBend * uStrength;
    off.y = -0.35 * length(off) * h;
    transformed += inverse(mat3(instanceMatrix)) * off;
  }`;
export function swayMaterial(o = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: o.r ?? 0.85, color: o.color ?? 0xffffff, side: o.side ?? THREE.FrontSide });
  m.onBeforeCompile = sh => {
    sh.uniforms.uTime = WIND.uTime; sh.uniforms.uStrength = WIND.uStrength; sh.uniforms.uBend = { value: o.bend ?? 0.28 };
    sh.vertexShader = 'uniform float uTime; uniform float uStrength; uniform float uBend;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>' + grassChunk);
  };
  m.customProgramCacheKey = () => 'grass' + (o.bend ?? 0.28);
  return m;
}
// o: area [x0,x1,z0,z1], count, h:[min,max], colors [dark..light], skip(x,z), clump, width, bend
export function grass(fx, o) {
  const q = fx.quality === 'high' ? 1 : 0.4;
  const n = Math.round(o.count * q), geo = bladeGeo(o.curve ?? 0.25);
  const mesh = new THREE.InstancedMesh(geo, swayMaterial({ bend: o.bend }), n);
  const [x0, x1, z0, z1] = o.area, cols = o.colors || [0x5a9a3a, 0x7ab44a, 0x9ac85a, 0x6a8a3a];
  let i = 0, guard = 0;
  const d = new THREE.Object3D();
  while (i < n && guard++ < n * 6) {
    const cx = rand(x0, x1), cz = o.dense ? z0 + (z1 - z0) * Math.pow(Math.random(), o.dense) : rand(z0, z1);
    const k = 1 + ((Math.random() * (o.clump ?? 10)) | 0);
    for (let j = 0; j < k && i < n; j++) {
      const x = cx + rand(-0.25, 0.25), z = cz + rand(-0.25, 0.25);
      if (o.skip && o.skip(x, z)) continue;
      const hh = rand(o.h?.[0] ?? 0.2, o.h?.[1] ?? 0.5);
      d.position.set(x, o.y ?? 0, z); d.rotation.set(rand(-0.15, 0.15), rand(0, 6.28), rand(-0.15, 0.15));
      d.scale.set((o.width ?? 0.035) * rand(0.7, 1.3), hh, hh);
      d.updateMatrix(); mesh.setMatrixAt(i, d.matrix);
      mesh.setColorAt(i, _c.set(pick(cols)).multiplyScalar(rand(0.85, 1.15))); i++;
    }
  }
  mesh.count = i; mesh.receiveShadow = true; mesh.castShadow = false;
  fx.scene.add(mesh);
  return mesh;
}
// Flowers: a stem plus a little head, swaying with the grass around them.
export function flowers(fx, o) {
  const q = fx.quality === 'high' ? 1 : 0.5;
  const stem = bladeGeo(0.1);
  const out = [];
  for (const col of o.colors || [0xffffff, 0xffd84a, 0xd84ad8]) {
    const head = new THREE.IcosahedronGeometry(1, 0); head.scale(0.12, 0.06, 0.12); head.translate(0, 1, 0.1);
    const hc = new Float32Array(head.attributes.position.count * 3).fill(1); head.setAttribute('color', new THREE.BufferAttribute(hc, 3));
    const hn = head.attributes.normal; for (let i = 0; i < hn.count; i++) hn.setXYZ(i, hn.getX(i) * 0.4, 0.9, hn.getZ(i) * 0.4);
    const s2 = stem.clone(); const sc = s2.attributes.color; for (let i = 0; i < sc.count; i++) sc.setXYZ(i, 0.25, 0.45, 0.15);
    const sp = s2.attributes.position; for (let i = 0; i < sp.count; i++) sp.setX(i, sp.getX(i) * 0.4);
    const g = mergeGeos([s2, head]);
    const n = Math.round((o.count || 200) * q);
    const mesh = new THREE.InstancedMesh(g, swayMaterial({ bend: o.bend ?? 0.22 }), n);
    const d = new THREE.Object3D(); const [x0, x1, z0, z1] = o.area; let i = 0;
    while (i < n) {
      const x = rand(x0, x1), z = rand(z0, z1);
      if (o.skip && o.skip(x, z)) continue;
      const hh = rand(o.h?.[0] ?? 0.25, o.h?.[1] ?? 0.5);
      d.position.set(x, 0, z); d.rotation.set(0, rand(0, 6.28), 0); d.scale.set(0.05, hh, hh); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix);
      mesh.setColorAt(i, _c.set(col)); i++;
    }
    mesh.receiveShadow = true; fx.scene.add(mesh); out.push(mesh);
  }
  return out;
}
function mergeGeos(list) {
  const pos = [], col = [], nor = [], idx = []; let off = 0;
  for (const g of list) {
    const gi = g;
    const p = gi.attributes.position, c = gi.attributes.color, nn = gi.attributes.normal;
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); col.push(c.getX(i), c.getY(i), c.getZ(i)); nor.push(nn.getX(i), nn.getY(i), nn.getZ(i)); }
    if (gi.index) for (let i = 0; i < gi.index.count; i++) idx.push(gi.index.getX(i) + off); else for (let i = 0; i < p.count; i++) idx.push(i + off);
    off += p.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  return g;
}

// ---------- rain: falling streaks plus ripple rings where they land ----------
export function rain(fx, o) {
  const q = fx.quality === 'high' ? 1 : 0.45;
  const n = Math.round((o.count || 1400) * q);
  const [x0, x1, z0, z1] = o.area, top = o.top ?? 10;
  const pos = new Float32Array(n * 6), drops = [];
  for (let i = 0; i < n; i++) drops.push({ x: rand(x0, x1), y: rand(0, top), z: rand(z0, z1), s: rand(8, 11) });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  const lines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: o.color ?? 0xa8b8cc, transparent: true, opacity: o.opacity ?? 0.42, depthWrite: false }));
  lines.frustumCulled = false; fx.scene.add(lines);
  // ripples
  const RN = 160, ring = new THREE.RingGeometry(0.8, 1, 20); ring.rotateX(-Math.PI / 2);
  const rings = new THREE.InstancedMesh(ring, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), RN);
  rings.setColorAt(0, _c.set(0)); rings.count = 0; rings.frustumCulled = false; fx.scene.add(rings);
  const rp = []; const floorAt = o.floorAt || (() => fx.floor);
  const wind = o.wind ?? 0.8, len = 0.38;
  fx.add((dt, T) => {
    const w = wind * (0.7 + 0.3 * Math.sin(T * 0.3)) * WIND.uStrength.value;
    for (let i = 0; i < n; i++) {
      const d = drops[i]; d.y -= d.s * dt; d.x += w * dt;
      const fl = floorAt(d.x, d.z);
      if (d.y < fl) {
        if (fl >= -0.5 && Math.random() < (o.ripples ?? 0.5) && rp.length < RN && Math.abs(d.x) < (o.rippleX ?? 9) && d.z > (o.rippleZ ?? -30)) rp.push({ x: d.x, y: fl + 0.01, z: d.z, t: 0, l: rand(0.3, 0.5), s: rand(0.06, 0.14) });
        d.y = top + rand(0, 2); d.x = rand(x0, x1); d.z = rand(z0, z1);
      }
      const k = i * 6; pos[k] = d.x; pos[k + 1] = d.y; pos[k + 2] = d.z; pos[k + 3] = d.x - w * len / d.s; pos[k + 4] = d.y + len; pos[k + 5] = d.z;
    }
    g.attributes.position.needsUpdate = true;
    let m = 0;
    for (let i = rp.length - 1; i >= 0; i--) { if ((rp[i].t += dt) > rp[i].l) rp.splice(i, 1); }
    for (const r of rp) {
      const k = r.t / r.l, s = r.s * (0.2 + k);
      _m.compose(_v.set(r.x, r.y, r.z), _q.identity(), _s.set(s, 1, s)); rings.setMatrixAt(m, _m);
      rings.setColorAt(m, _c.setScalar(0.35 * (1 - k))); m++;
    }
    rings.count = m; rings.instanceMatrix.needsUpdate = true; if (rings.instanceColor) rings.instanceColor.needsUpdate = true;
  });
  return lines;
}

// ---------- drifting point fields: snow, dust motes, embers, fireflies ----------
export function pointField(fx, o) {
  const q = fx.quality === 'high' ? 1 : 0.5;
  const n = Math.round(o.count * q);
  const [x0, x1, y0, y1, z0, z1] = o.box;
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n), alpha = new Float32Array(n);
  const P = [];
  const cols = o.colors || [0xffffff];
  for (let i = 0; i < n; i++) {
    P.push({ x: rand(x0, x1), y: rand(y0, y1), z: rand(z0, z1), ph: rand(0, 100), sp: rand(0.7, 1.3), a: rand(0.5, 1) });
    _c.set(pick(cols)); col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b;
    size[i] = rand(o.size[0], o.size[1]);
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('pcol', new THREE.BufferAttribute(col, 3)); g.setAttribute('size', new THREE.BufferAttribute(size, 1));
  g.setAttribute('alpha', new THREE.BufferAttribute(alpha, 1).setUsage(THREE.DynamicDrawUsage));
  const pts = new THREE.Points(g, softMaterial(!!o.additive, o.hard ?? 0.6)); pts.frustumCulled = false; fx.scene.add(pts);
  fx.add((dt, T) => {
    for (let i = 0; i < n; i++) {
      const p = P[i];
      o.step(p, dt, T);
      if (p.y < y0) { p.y = y1; p.x = rand(x0, x1); p.z = rand(z0, z1); }
      if (p.y > y1) { p.y = y0; p.x = rand(x0, x1); p.z = rand(z0, z1); }
      if (p.x < x0) p.x += x1 - x0; if (p.x > x1) p.x -= x1 - x0;
      pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
      alpha[i] = (o.alpha ?? 0.9) * p.a * (o.twinkle ? 0.5 + 0.5 * Math.sin(T * o.twinkle * p.sp + p.ph) : 1);
    }
    g.attributes.position.needsUpdate = true; g.attributes.alpha.needsUpdate = true;
  });
  return pts;
}
export function snowfall(fx, box, count = 1600, gust = 1) {
  return pointField(fx, {
    box, count, size: [0.025, 0.07], colors: [0xffffff, 0xeef4ff], alpha: 0.95, hard: 0.5,
    step(p, dt, T) {
      const w = (1.2 + Math.sin(T * 0.25) * 0.8 + Math.max(0, Math.sin(T * 0.11 + 1)) * 2.5 * gust) * WIND.uStrength.value;
      p.y -= (0.55 + 0.35 * p.sp) * dt;
      p.x += (w * p.sp + Math.sin(T * 1.3 * p.sp + p.ph) * 0.4) * dt;
      p.z += Math.cos(T * 0.9 * p.sp + p.ph) * 0.3 * dt;
    },
  });
}
export function motes(fx, box, count = 260, col = 0xffe0a8) {
  return pointField(fx, {
    box, count, size: [0.008, 0.02], colors: [col], alpha: 0.55, twinkle: 1.3, additive: true, hard: 0.2,
    step(p, dt, T) { p.x += Math.sin(T * 0.21 * p.sp + p.ph) * 0.04 * dt; p.y += Math.sin(T * 0.17 * p.sp + p.ph * 2) * 0.03 * dt - 0.005 * dt; p.z += Math.cos(T * 0.19 * p.sp + p.ph) * 0.04 * dt; },
  });
}

// ---------- petals that flutter down from blossom trees ----------
export function petals(fx, o) {
  const q = fx.quality === 'high' ? 1 : 0.5;
  const n = Math.round((o.count || 220) * q);
  const shp = new THREE.Shape(); shp.moveTo(0, -0.5); shp.quadraticCurveTo(0.55, -0.1, 0.25, 0.5); shp.lineTo(0, 0.38); shp.lineTo(-0.25, 0.5); shp.quadraticCurveTo(-0.55, -0.1, 0, -0.5);
  const geo = new THREE.ShapeGeometry(shp, 3);
  const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, roughness: 0.7 }), n);
  mesh.setColorAt(0, _c.set(0)); mesh.frustumCulled = false; fx.scene.add(mesh);
  const cols = o.colors || [0xffc8d8, 0xffb0c8, 0xfff0f4, 0xff9ab8];
  const [x0, x1, y0, y1, z0, z1] = o.box;
  const P = [];
  const spawn = (p, any) => { const src = o.sources && Math.random() < 0.7 ? pick(o.sources) : null; p.x = src ? src.x + rand(-2, 2) : rand(x0, x1); p.z = src ? src.z + rand(-2, 2) : rand(z0, z1); p.y = any ? rand(0, y1) : (src ? src.y + rand(-0.5, 0.8) : rand(y0, y1)); p.t = 0; p.rest = 0; p.vy = rand(0.35, 0.6); };
  for (let i = 0; i < n; i++) { const p = { ph: rand(0, 100), sp: rand(0.7, 1.4), ax: new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize(), ang: rand(0, 6), s: rand(0.022, 0.035) }; spawn(p, true); P.push(p); mesh.setColorAt(i, _c.set(pick(cols))); }
  fx.add((dt, T) => {
    const w = (0.6 + 0.6 * Math.sin(T * 0.3)) * WIND.uStrength.value;
    for (let i = 0; i < n; i++) {
      const p = P[i];
      if (p.y > 0.01) {
        p.y -= p.vy * dt * (0.7 + 0.5 * Math.sin(T * 3 * p.sp + p.ph));
        p.x += (w + Math.sin(T * 1.7 * p.sp + p.ph) * 0.7) * dt; p.z += Math.cos(T * 1.3 * p.sp + p.ph) * 0.4 * dt;
        p.ang += dt * 5 * p.sp;
      } else { p.y = 0.005; if ((p.rest += dt) > 6) spawn(p); }
      const k = p.rest > 5 ? 1 - (p.rest - 5) : 1;
      _q.setFromAxisAngle(p.ax, p.ang);
      if (p.y <= 0.01) _q.setFromEuler(new THREE.Euler(-Math.PI / 2, 0, p.ph));
      _m.compose(_v.set(p.x, p.y, p.z), _q, _s.setScalar(p.s * k)); mesh.setMatrixAt(i, _m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });
  return mesh;
}

// ---------- falling leaves ----------
export function leaves(fx, o) { return petals(fx, { ...o, colors: o.colors || [0x8aa83a, 0xc8a03a, 0x6a8a2a, 0xd8842a] }); }

// ---------- campfire: flames, light, embers and smoke ----------
const flameFS = `uniform float uTime; uniform float uSeed; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
  void main(){
    vec2 uv = vUv; float t = uTime * 2.2 + uSeed;
    float nn = n(vec2(uv.x * 4.0, uv.y * 3.0 - t * 1.6)) * 0.6 + n(vec2(uv.x * 9.0, uv.y * 7.0 - t * 2.7)) * 0.4;
    float w = 1.0 - abs(uv.x - 0.5) * 2.0;
    float shape = w * (1.15 - uv.y) - uv.y * 0.35 + nn * 0.55 - 0.45;
    float a = smoothstep(0.0, 0.25, shape);
    vec3 c = mix(vec3(1.0, 0.25, 0.02), vec3(1.0, 0.85, 0.4), smoothstep(0.1, 0.6, shape));
    gl_FragColor = vec4(c * 2.2 * a, a);
  }`;
export function campfire(fx, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); fx.scene.add(g);
  const logM = M(0x5a3a22, { r: 0.95 }), charM = M(0x1a1410, { r: 1, e: 0x701800, ei: 0.6 });
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.7, 7), i % 2 ? logM : charM); m.position.set(0, 0.18, 0); m.rotation.set(0, i * 1.26, 1.05); m.translateY(-0.1); m.castShadow = true; g.add(m); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.1, 0), M(0x6a6660, { r: 1, flat: true })); r.position.set(Math.cos(a) * 0.45, 0.05, Math.sin(a) * 0.45); r.scale.set(1.2, 0.7, 1); r.rotation.y = a; r.castShadow = true; g.add(r); }
  const mats = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.ShaderMaterial({ uniforms: { uTime: WIND.uTime, uSeed: { value: i * 7.3 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: flameFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.85), m); p.position.y = 0.48; p.rotation.y = i * Math.PI / 4; g.add(p); mats.push(p);
  }
  const light = new THREE.PointLight(0xff8a3a, 6, 9, 1.6); light.position.set(0, 0.7, 0); g.add(light);
  let ember = 0, smoke = 0;
  const wp = new THREE.Vector3(x, 0.5 * s, z);
  fx.add((dt, T) => {
    light.intensity = 5 + Math.sin(T * 13) * 0.8 + Math.sin(T * 27.3) * 0.6 + Math.sin(T * 5.1) * 0.9;
    for (const p of mats) p.scale.y = 0.9 + 0.12 * Math.sin(T * 9 + p.rotation.y * 3);
    if ((ember += dt) > 0.07) { ember = 0; fx.glow.emit(wp, 1, { color: [0xff8a2a, 0xffb84a, 0xff5a1a], size: [0.02, 0.035], grow: -0.6, speed: [0.3, 1.0], spread: 0.5, rise: 1.6, drag: 0.6, life: [1, 2.2], alpha: 1, jitter: 0.12 * s }); }
    if ((smoke += dt) > 0.12) { smoke = 0; fx.puffs.emit(_v.set(x, 0.95 * s, z), 1, { color: [0x5a5550, 0x6a6560, 0x48443f], size: [0.25, 0.4], grow: 3.5, speed: [0.2, 0.4], spread: 0.3, rise: 0.4, drag: 0.4, life: [3, 4.5], alpha: 0.32 }); }
  });
  return g;
}

// ---------- birds circling in the sky ----------
export function birds(fx, o) {
  const n = o.count || 6, list = [];
  const bodyM = M(o.color ?? 0x2a2a30, { r: 0.8, ds: true });
  for (let i = 0; i < n; i++) {
    const b = new THREE.Group();
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.5, 5), bodyM); body.rotation.x = -Math.PI / 2; b.add(body);
    const wings = [];
    for (const s of [-1, 1]) {
      const w = new THREE.Group(); b.add(w);
      const shp = new THREE.Shape([new THREE.Vector2(0, 0.1), new THREE.Vector2(0.55, 0.0), new THREE.Vector2(0.75, -0.12), new THREE.Vector2(0, -0.15)]);
      const m = new THREE.Mesh(new THREE.ShapeGeometry(shp), bodyM); m.rotation.x = -Math.PI / 2; m.scale.x = s; w.add(m); wings.push(w);
    }
    b.scale.setScalar(o.scale ?? 1);
    fx.scene.add(b);
    list.push({ b, wings, ph: rand(0, 6.28), r: rand(o.radius * 0.7, o.radius * 1.2), h: o.y + rand(-2, 2), sp: rand(0.12, 0.2) * (Math.random() < 0.5 ? 1 : -1), flap: rand(0, 6) });
  }
  fx.add((dt, T) => {
    for (const d of list) {
      d.ph += d.sp * dt;
      const x = o.x + Math.cos(d.ph) * d.r, z = o.z + Math.sin(d.ph) * d.r * 0.6, y = d.h + Math.sin(T * 0.4 + d.flap) * 1.2;
      d.b.position.set(x, y, z);
      d.b.rotation.set(0, -d.ph - (d.sp > 0 ? 0 : Math.PI), d.sp > 0 ? 0.25 : -0.25);
      const flapping = o.glide ? Math.sin(T * 0.5 + d.flap) > 0.3 : Math.sin(T * 0.7 + d.flap) > -0.4;
      const a = flapping ? Math.sin(T * 9 + d.flap) * 0.6 : 0.08;
      d.wings[0].rotation.z = a; d.wings[1].rotation.z = -a;
    }
  });
  return list;
}

// ---------- butterflies ----------
export function butterflies(fx, o) {
  const list = [];
  const [x0, x1, z0, z1] = o.area;
  for (let i = 0; i < (o.count || 6); i++) {
    const b = new THREE.Group(); const col = pick(o.colors || [0xffffff, 0xffb02a, 0x6ab0ff, 0xffe04a]);
    const wm = M(col, { ds: true, r: 0.6 }); const wings = [];
    for (const s of [-1, 1]) {
      const w = new THREE.Group(); b.add(w);
      const m = new THREE.Mesh(new THREE.CircleGeometry(0.035, 8), wm); m.position.x = s * 0.035; m.scale.set(1, 1.3, 1); m.rotation.x = -Math.PI / 2; w.add(m);
      const m2 = new THREE.Mesh(new THREE.CircleGeometry(0.025, 8), wm); m2.position.set(s * 0.028, 0, 0.035); m2.rotation.x = -Math.PI / 2; w.add(m2);
      wings.push(w);
    }
    fx.scene.add(b);
    list.push({ b, wings, p: new THREE.Vector3(rand(x0, x1), rand(0.3, 1.2), rand(z0, z1)), goal: new THREE.Vector3(), t: 0, ph: rand(0, 9) });
  }
  fx.add((dt, T) => {
    for (const d of list) {
      if ((d.t -= dt) < 0) { d.t = rand(1.5, 4); d.goal.set(rand(x0, x1), rand(0.25, 1.4), rand(z0, z1)); }
      _v.copy(d.goal).sub(d.p); const L = _v.length();
      if (L > 0.05) d.p.addScaledVector(_v.divideScalar(L), Math.min(L, 0.9 * dt));
      d.p.y += Math.sin(T * 6 + d.ph) * 0.4 * dt;
      d.b.position.copy(d.p); d.b.rotation.y = Math.atan2(_v.x, _v.z) + Math.PI;
      const a = Math.sin(T * 22 + d.ph) * 1.1; d.wings[0].rotation.z = a; d.wings[1].rotation.z = -a;
    }
  });
}

// ---------- flags that ripple in the wind ----------
export function flag(fx, parent, x, y, z, w, h, tex, ry = 0) {
  const geo = new THREE.PlaneGeometry(w, h, 18, 6); geo.translate(w / 2, 0, 0);
  const m = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.85 });
  m.onBeforeCompile = sh => {
    sh.uniforms.uTime = WIND.uTime; sh.uniforms.uStrength = WIND.uStrength; sh.uniforms.uW = { value: w };
    sh.vertexShader = 'uniform float uTime; uniform float uStrength; uniform float uW;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float k = position.x / uW;
      float s = 0.7 + 0.3 * uStrength;
      transformed.z += (sin(position.x * 5.0 - uTime * 7.0 * s) * 0.08 + sin(position.x * 9.0 - uTime * 11.0 + position.y * 3.0) * 0.03) * k * uW;
      transformed.y -= k * k * 0.06 * uW * (1.2 - s);
    `).replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      objectNormal = normalize(objectNormal + vec3(-cos(position.x * 5.0 - uTime * 7.0) * 0.4 * position.x / uW, 0.0, 0.0));`);
  };
  m.customProgramCacheKey = () => 'flag';
  const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); mesh.rotation.y = ry; mesh.castShadow = true;
  parent.add(mesh); return mesh;
}

// ---------- tumbleweeds rolling through ----------
export function tumbleweeds(fx, o) {
  const list = [];
  for (let i = 0; i < (o.count || 2); i++) {
    const g = new THREE.Group(); const m = new THREE.LineBasicMaterial({ color: 0x8a6a3a });
    const ico = new THREE.IcosahedronGeometry(0.35, 1);
    const lines = new THREE.LineSegments(new THREE.WireframeGeometry(ico), m); g.add(lines);
    const l2 = lines.clone(); l2.rotation.set(0.6, 0.3, 0.9); l2.scale.setScalar(0.85); g.add(l2);
    const l3 = lines.clone(); l3.rotation.set(1.3, 0.8, 0.2); l3.scale.setScalar(0.7); g.add(l3);
    fx.scene.add(g);
    list.push({ g, x: 0, z: 0, vx: 0, y: 0, vy: 0, wait: rand(1, 10) + i * 6, s: rand(0.7, 1.2) });
  }
  fx.add((dt, T) => {
    for (const d of list) {
      if (d.wait > 0) { d.wait -= dt; d.g.visible = false; if (d.wait <= 0) { d.x = o.x0; d.z = rand(o.z0, o.z1); d.vx = rand(2.5, 4.5); d.y = 0.4; d.vy = 0; d.g.visible = true; d.g.scale.setScalar(d.s); } continue; }
      d.vy -= 9.8 * dt; d.y += d.vy * dt; d.x += d.vx * dt * WIND.uStrength.value;
      if (d.y < 0.33 * d.s) { d.y = 0.33 * d.s; d.vy = rand(1, 3.2); fx.puffs.emit(_v.set(d.x, 0.05, d.z), 2, { color: 0xd8b888, size: [0.2, 0.35], speed: [0.2, 0.6], life: [0.8, 1.4], alpha: 0.35 }); }
      d.g.position.set(d.x, d.y, d.z); d.g.rotation.z -= d.vx * dt / (0.35 * d.s); d.g.rotation.x += dt * 0.5;
      if (d.x > o.x1) d.wait = rand(4, 12);
    }
  });
}

// ---------- slow drifting clouds ----------
export function driftClouds(fx, n = 8, y = 30, col = 0xffffff, op = 1) {
  const list = [];
  const c = M(col, { r: 1, flat: true, t: op < 1 ? op : undefined });
  for (let i = 0; i < n; i++) {
    const g = new THREE.Group(); g.position.set(rand(-140, 140), y + rand(-4, 6), rand(-220, -70));
    for (let k = 0; k < 5; k++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(rand(3, 6.5), 1), c); s.position.set(k * 3.6 - 7 + rand(-1, 1), rand(-1, 2), rand(-2, 2)); s.scale.set(1.4, 0.65, 1); g.add(s); }
    fx.scene.add(g); list.push({ g, sp: rand(0.6, 1.4) });
  }
  fx.add(dt => { for (const d of list) { d.g.position.x += d.sp * dt * WIND.uStrength.value; if (d.g.position.x > 160) d.g.position.x = -160; } });
  return list;
}

// ---------- things hanging from a point that swing (lanterns, lights) ----------
export function swinger(fx, obj, amp = 0.08, speed = 1.6) {
  const ph = rand(0, 6);
  fx.add((dt, T) => { const s = WIND.uStrength.value; obj.rotation.z = (Math.sin(T * speed + ph) * amp + Math.sin(T * speed * 2.3 + ph) * amp * 0.3) * s; obj.rotation.x = Math.cos(T * speed * 0.8 + ph) * amp * 0.5 * s; });
}

// Soft light shaft (spotlight or window beam) for dusty rooms.
export function lightShaft(parent, x, y, z, r0, r1, len, col = 0xfff0c0, op = 0.12, rx = 0, rz = 0) {
  const geo = new THREE.CylinderGeometry(r0, r1, len, 24, 1, true); geo.translate(0, -len / 2, 0);
  const m = new THREE.ShaderMaterial({
    uniforms: { c: { value: new THREE.Color(col) }, op: { value: op } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = -position.y; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: `uniform vec3 c; uniform float op; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(abs(dot(vN, vV)), 1.5); float a = op * f * exp(-vY * ${(1.6 / len).toFixed(3)}); gl_FragColor = vec4(c * a, a);
      #include <colorspace_fragment>
    }`,
  });
  const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); mesh.rotation.set(rx, 0, rz); mesh.renderOrder = 6;
  parent.add(mesh); return mesh;
}

// Rain running down a window pane.
export function rainyGlass(w, h) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: WIND.uTime, uTint: { value: new THREE.Color(0x1a2a44) } }, transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform float uTime; uniform vec3 uTint; varying vec2 vUv;
      float h1(float n){ return fract(sin(n) * 43758.5453); }
      void main(){
        vec2 uv = vUv * vec2(${(w * 6).toFixed(1)}, ${(h * 3).toFixed(1)});
        float col = floor(uv.x); float r = h1(col * 13.7);
        float t = uTime * (0.08 + r * 0.12) + r * 10.0;
        float y = fract(uv.y * 0.35 + t);
        float x = fract(uv.x) - 0.5 + sin(uv.y * 3.0 + r * 6.0) * 0.08;
        float drop = smoothstep(0.12, 0.0, length(vec2(x * 1.6, (y - 0.9) * 3.0)));
        float trail = smoothstep(0.04, 0.0, abs(x)) * smoothstep(0.9, 0.2, y) * step(y, 0.9) * 0.35;
        vec2 g = fract(vUv * vec2(${(w * 30).toFixed(1)}, ${(h * 30).toFixed(1)})) - 0.5; vec2 gi = floor(vUv * vec2(${(w * 30).toFixed(1)}, ${(h * 30).toFixed(1)}));
        float dots = smoothstep(0.2, 0.05, length(g + (vec2(h1(gi.x*7.0+gi.y), h1(gi.y*3.0+gi.x)) - 0.5) * 0.5)) * step(0.6, h1(gi.x * 1.3 + gi.y * 7.1));
        float a = clamp(drop + trail + dots * 0.5, 0.0, 1.0);
        gl_FragColor = vec4(mix(uTint, vec3(0.75, 0.82, 0.95), a), 0.35 + a * 0.5);
        #include <colorspace_fragment>
      }`,
  });
}
