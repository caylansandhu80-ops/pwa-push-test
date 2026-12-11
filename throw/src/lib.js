// Shared 3D helpers: materials, primitive builders, canvas textures, sky, particles.
import * as THREE from 'three';

const mats = new Map();
// Standard material, cached by its settings.
export function M(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!mats.has(k)) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.7, metalness: o.m ?? 0, ...(o.extra || {}) });
    if (o.e) { m.emissive = new THREE.Color(o.e); m.emissiveIntensity = o.ei ?? 1; }
    if (o.t != null) { m.transparent = true; m.opacity = o.t; m.depthWrite = o.t > 0.8; }
    if (o.ds) m.side = THREE.DoubleSide;
    if (o.flat) m.flatShading = true;
    mats.set(k, m);
  }
  return mats.get(k);
}
export const metal = (c = 0xc8ccd2, r = 0.3) => M(c, { m: 0.9, r });
export const wood = (c = 0x9a6a3c) => M(c, { r: 0.85 });
export const plastic = (c) => M(c, { r: 0.45 });
export const glass = (c = 0x9fd8c0, t = 0.55) => M(c, { r: 0.08, m: 0.1, t });

const geoCache = new Map();
function G(key, make) { if (!geoCache.has(key)) geoCache.set(key, make()); return geoCache.get(key); }

// Primitive mesh builders. All add to group g and return the mesh.
function put(g, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true;
  g.add(m); return m;
}
export function box(g, mat, sx, sy, sz, x, y, z, rx, ry, rz) {
  const m = put(g, G('box', () => new THREE.BoxGeometry(1, 1, 1)), mat, x, y, z, rx, ry, rz);
  m.scale.set(sx, sy, sz); return m;
}
export function cyl(g, mat, rt, rb, h, x, y, z, rx, ry, rz, seg = 16) {
  return put(g, G(`c${rt},${rb},${h},${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg)), mat, x, y, z, rx, ry, rz);
}
export function sph(g, mat, r, x, y, z, sx = 1, sy = 1, sz = 1, seg = 16) {
  const m = put(g, G(`s${r},${seg}`, () => new THREE.SphereGeometry(r, seg, Math.max(6, seg * 0.75 | 0))), mat, x, y, z);
  m.scale.set(sx, sy, sz); return m;
}
export function cone(g, mat, r, h, x, y, z, rx, ry, rz, seg = 12) {
  return put(g, G(`k${r},${h},${seg}`, () => new THREE.ConeGeometry(r, h, seg)), mat, x, y, z, rx, ry, rz);
}
export function tor(g, mat, r, t, x, y, z, rx, ry, rz, arc = Math.PI * 2, seg = 24) {
  return put(g, G(`t${r},${t},${arc},${seg}`, () => new THREE.TorusGeometry(r, t, 8, seg, arc)), mat, x, y, z, rx, ry, rz);
}
export function lathe(g, mat, pts, x, y, z, seg = 20) {
  const key = 'l' + pts.join(',') + seg;
  return put(g, G(key, () => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg)), mat, x, y, z);
}
// Flat extruded shape from 2D points (in XY), thickness along Z.
export function shape(g, mat, pts, depth, x, y, z, rx, ry, rz, bevel = 0) {
  const key = 'x' + pts.join(',') + depth + bevel;
  const geo = G(key, () => {
    const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
    const e = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 6 });
    e.translate(0, 0, -depth / 2); return e;
  });
  return put(g, geo, mat, x, y, z, rx, ry, rz);
}
export function plane(g, mat, w, h, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = put(g, G(`p${w},${h}`, () => new THREE.PlaneGeometry(w, h)), mat, x, y, z, rx, ry, rz);
  m.castShadow = false; return m;
}

// ---------- canvas textures ----------
export function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}
const texCache = new Map();
export function cachedTex(key, w, h, draw, repeat) {
  if (!texCache.has(key)) texCache.set(key, canvasTex(w, h, draw, repeat));
  return texCache.get(key);
}
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
// Noisy ground texture in a base colour.
export function groundTex(kind, base, alt, rep = 20) {
  return cachedTex('g' + kind + base + alt + rep, 256, 256, (x, w, h) => {
    const r = rnd(kind.length * 99 + base);
    x.fillStyle = '#' + base.toString(16).padStart(6, '0'); x.fillRect(0, 0, w, h);
    const a = '#' + alt.toString(16).padStart(6, '0');
    if (kind === 'planks' || kind === 'floor') {
      for (let i = 0; i < 8; i++) {
        x.fillStyle = i % 2 ? a : 'rgba(0,0,0,0.05)'; x.globalAlpha = 0.35; x.fillRect(0, i * 32, w, 32);
        x.globalAlpha = 0.5; x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(0, i * 32, w, 2);
        x.fillRect((r() * w) | 0, i * 32, 2, 32);
      }
      x.globalAlpha = 0.12;
      for (let i = 0; i < 300; i++) { x.fillStyle = r() > 0.5 ? '#000' : '#fff'; x.fillRect(r() * w, r() * h, 18 * r(), 1); }
    } else if (kind === 'tiles') {
      x.strokeStyle = a; x.lineWidth = 3;
      for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); }
      x.globalAlpha = 0.08; for (let i = 0; i < 600; i++) { x.fillStyle = r() > 0.5 ? '#000' : '#fff'; x.fillRect(r() * w, r() * h, 2, 2); }
    } else if (kind === 'bricks') {
      for (let row = 0; row < 8; row++) for (let col = -1; col < 5; col++) {
        const off = row % 2 ? 32 : 0;
        x.fillStyle = a; x.globalAlpha = 0.25 + r() * 0.35;
        x.fillRect(col * 64 + off + 2, row * 32 + 2, 60, 28);
      }
      x.globalAlpha = 1;
    } else {
      // speckled natural ground
      for (let i = 0; i < 2600; i++) {
        x.globalAlpha = 0.08 + r() * 0.25;
        x.fillStyle = r() > 0.5 ? a : (r() > 0.5 ? 'rgba(0,0,0,1)' : 'rgba(255,255,255,1)');
        const s = kind === 'grass' ? 1 + r() * 2 : 1 + r() * 3;
        if (kind === 'grass') x.fillRect(r() * w, r() * h, 1.2, s * 3); else x.fillRect(r() * w, r() * h, s, s);
      }
      for (let i = 0; i < 14; i++) {
        x.globalAlpha = 0.06; x.fillStyle = a;
        x.beginPath(); x.arc(r() * w, r() * h, 20 + r() * 40, 0, 7); x.fill();
      }
    }
    x.globalAlpha = 1;
  }, [rep, rep]);
}

// ---------- sky dome ----------
export function makeSky(top, bottom, sunDir, sunCol = 0xfff2c8, stars = false) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: new THREE.Color(top) }, bot: { value: new THREE.Color(bottom) },
      sun: { value: sunDir.clone().normalize() }, sunCol: { value: new THREE.Color(sunCol) },
      stars: { value: stars ? 1 : 0 },
    },
    vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position.z = gl_Position.w; }`,
    fragmentShader: `uniform vec3 top; uniform vec3 bot; uniform vec3 sun; uniform vec3 sunCol; uniform float stars; varying vec3 vP;
      float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164)))*43758.5453); }
      void main(){
        float y = max(vP.y, -0.1);
        vec3 c = mix(bot, top, pow(clamp(y*1.3+0.05,0.0,1.0), 0.75));
        float d = max(dot(vP, sun), 0.0);
        c += sunCol * (pow(d, 600.0)*2.5 + pow(d, 12.0)*0.25);
        if (stars > 0.5) { vec3 q = floor(vP*220.0); float s = step(0.996, h(q)); c += vec3(s)*smoothstep(0.05,0.4,y); }
        gl_FragColor = vec4(c,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), mat);
  m.frustumCulled = false; m.renderOrder = -10;
  return m;
}

// ---------- particles (shards, splashes, confetti) ----------
export class Particles {
  constructor(scene, n = 400) {
    const geo = new THREE.TetrahedronGeometry(1);
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.5, flatShading: true }), n);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.n = n; this.p = []; this.i = 0;
    for (let k = 0; k < n; k++) { this.p.push({ life: 0, pos: new THREE.Vector3(), v: new THREE.Vector3(), s: 0, r: new THREE.Euler(), rv: 0 }); this.mesh.setColorAt(k, new THREE.Color(1, 1, 1)); }
    this.dummy = new THREE.Object3D(); this.col = new THREE.Color();
    scene.add(this.mesh); this.hide();
  }
  hide() { this.dummy.scale.setScalar(0); this.dummy.updateMatrix(); for (let k = 0; k < this.n; k++) this.mesh.setMatrixAt(k, this.dummy.matrix); this.mesh.instanceMatrix.needsUpdate = true; }
  burst(pos, color, count = 16, speed = 3, size = 0.04, up = 2, gravity = 1) {
    const cols = Array.isArray(color) ? color : [color];
    for (let k = 0; k < count; k++) {
      const p = this.p[this.i]; const idx = this.i; this.i = (this.i + 1) % this.n;
      p.life = 1.2 + Math.random() * 0.8; p.max = p.life; p.g = gravity;
      p.pos.copy(pos);
      p.v.set((Math.random() - 0.5) * 2, Math.random() * 0.8 + 0.1, (Math.random() - 0.5) * 2).normalize().multiplyScalar(speed * (0.4 + Math.random() * 0.8));
      p.v.y += up;
      p.s = size * (0.5 + Math.random());
      p.r.set(Math.random() * 6, Math.random() * 6, 0); p.rv = (Math.random() - 0.5) * 20;
      this.mesh.setColorAt(idx, this.col.set(cols[k % cols.length]));
    }
    this.mesh.instanceColor.needsUpdate = true;
  }
  update(dt) {
    const d = this.dummy;
    for (let k = 0; k < this.n; k++) {
      const p = this.p[k];
      if (p.life <= 0) continue;
      p.life -= dt;
      p.v.y -= 9.8 * p.g * dt;
      p.v.multiplyScalar(1 - dt * 0.6);
      p.pos.addScaledVector(p.v, dt);
      if (p.pos.y < 0.01) { p.pos.y = 0.01; p.v.y *= -0.3; p.v.x *= 0.6; p.v.z *= 0.6; }
      p.r.x += p.rv * dt; p.r.y += p.rv * dt * 0.7;
      d.position.copy(p.pos); d.rotation.copy(p.r);
      d.scale.setScalar(p.life <= 0 ? 0 : p.s * Math.min(1, p.life / 0.4));
      d.updateMatrix(); this.mesh.setMatrixAt(k, d.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

export function disposeTree(o) {
  o.traverse(c => {
    if (c.geometry && !c.geometry.__shared && c.geometry.__own) c.geometry.dispose();
  });
}
