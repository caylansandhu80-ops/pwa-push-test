// Shared 3D helpers: materials, primitive builders, canvas textures, sky, particles.
import * as THREE from 'three';

const mats = new Map();
// Shared clock for everything that sways in the wind.
export const WIND = { uTime: { value: 0 }, uStrength: { value: 1 } };
// Makes a material sway: the higher a vertex is above the ground, the more it moves.
export function windify(m, amp = 1) {
  m.onBeforeCompile = sh => {
    sh.uniforms.uTime = WIND.uTime; sh.uniforms.uStrength = WIND.uStrength;
    sh.vertexShader = 'uniform float uTime; uniform float uStrength;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      {
        #ifdef USE_INSTANCING
          vec4 wpw = modelMatrix * instanceMatrix * vec4(position, 1.0);
        #else
          vec4 wpw = modelMatrix * vec4(position, 1.0);
        #endif
        float ph = wpw.x * 0.31 + wpw.z * 0.23;
        float gust = 0.6 + 0.4 * sin(uTime * 0.35 + wpw.x * 0.05);
        float sw = (sin(uTime * 1.3 + ph) * 0.6 + sin(uTime * 2.9 + ph * 1.7) * 0.3 + sin(uTime * 6.1 + ph * 3.3) * 0.1) * gust;
        float hgt = max(0.0, wpw.y);
        transformed.x += sw * hgt * 0.012 * ${amp.toFixed(3)} * uStrength;
        transformed.z += cos(uTime * 1.1 + ph * 1.3) * hgt * 0.006 * ${amp.toFixed(3)} * uStrength;
      }`);
  };
  m.customProgramCacheKey = () => 'wind' + amp;
  return m;
}
// Standard material, cached by its settings.
export function M(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!mats.has(k)) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.7, metalness: o.m ?? 0, ...(o.extra || {}) });
    if (o.wind) windify(m, o.wind);
    if (o.e) { m.emissive = new THREE.Color(o.e); m.emissiveIntensity = o.ei ?? 1; }
    if (o.t != null) { m.transparent = true; m.opacity = o.t; m.depthWrite = o.t > 0.8; }
    if (o.ds) m.side = THREE.DoubleSide;
    if (o.flat) m.flatShading = true;
    m.userData.cached = true;
    mats.set(k, m);
  }
  return mats.get(k);
}
export const metal = (c = 0xc8ccd2, r = 0.3) => M(c, { m: 0.9, r });
export const wood = (c = 0x9a6a3c) => M(c, { r: 0.85 });
export const plastic = (c) => M(c, { r: 0.45 });
export const glass = (c = 0x9fd8c0, t = 0.55) => M(c, { r: 0.08, m: 0.1, t });

const geoCache = new Map();
function G(key, make) { if (!geoCache.has(key)) { const g = make(); g.userData.cached = true; geoCache.set(key, g); } return geoCache.get(key); }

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
  if (!texCache.has(key)) { const t = canvasTex(w, h, draw, repeat); t.userData.cached = true; texCache.set(key, t); }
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

