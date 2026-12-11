// 3D car models: lofted bodies (shaped like real cars), detailed parts, wheels and liveries.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GHOST_MAT, SHADOW_MAT, SHADOW_GEO } from './gfx.js';

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

// ------------------------------------------------------------------ paint & liveries
// Each livery: p = pattern, c = colours. Shown as swatches in the garage.
export const PAINTS = [
  { p: 'solid', c: ['#2f6bff'] }, { p: 'solid', c: ['#f2f2f2'] }, { p: 'solid', c: ['#16181d'] }, { p: 'solid', c: ['#d91c2e'] },
  { p: 'solid', c: ['#ff7a1a'] }, { p: 'solid', c: ['#ffd21a'] }, { p: 'solid', c: ['#18e08c'] }, { p: 'solid', c: ['#8a3dff'] },
  { p: 'solid', c: ['#ff5fc8'] }, { p: 'solid', c: ['#7d8590'] },
  { p: 'racing', c: ['#1f45b8', '#f2f2f2'] }, { p: 'racing', c: ['#16181d', '#e8233a'] }, { p: 'racing', c: ['#ffd21a', '#16181d'] },
  { p: 'side', c: ['#f2f2f2', '#e8233a', '#1f45b8'] }, { p: 'twotone', c: ['#f2f2f2', '#16181d', '#e8233a'] },
  { p: 'rally', c: ['#f2f2f2', '#e8233a', '#1f45b8'] }, { p: 'rally', c: ['#ffd21a', '#16181d', '#2a8bff'] },
  { p: 'tricolor', c: ['#1b1c21', '#2a8bff', '#e8233a', '#6c4fd8'] }, { p: 'number', c: ['#e8233a', '#2a2c33', '#f2f2f2'] },
  { p: 'sky', c: ['#8ec9ea', '#ff7a1a', '#16181d'] }, { p: 'checker', c: ['#f2f2f2', '#16181d', '#e8233a'] },
  { p: 'neon', c: ['#16181d', '#18f59c', '#ff2fa0'] }, { p: 'flame', c: ['#16181d', '#ff7a1a', '#ffd21a'] },
  { p: 'camo', c: ['#5b6b3a', '#3a4426', '#8f8a5a'] },
];
export function factoryPaint(spec) {
  return spec.ex.stripes ? { p: 'racing', c: [spec.col, spec.ex.stripes] } : { p: 'solid', c: [spec.col] };
}
export function swatchCss(paint) {
  const c = paint.c;
  if (paint.p === 'solid') return c[0];
  if (c.length === 2) return `linear-gradient(135deg,${c[0]} 0 45%,${c[1]} 45% 70%,${c[0]} 70%)`;
  return `linear-gradient(135deg,${c[0]} 0 40%,${c[1]} 40% 62%,${c[2]} 62%)`;
}
const hash = (s) => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };

function drawLivery(spec, paint, R) {
  const CW = 512, CH = 256;
  const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH;
  const x = cv.getContext('2d');
  const c = paint.c, c1 = c[0], c2 = c[1] || c1, c3 = c[2] || c2;
  const U = (u) => u * CW, V = (v) => (1 - v) * CH;
  const band = (v0, v1, col, u0 = 0.02, u1 = 0.98) => { x.fillStyle = col; x.fillRect(U(u0), V(Math.max(v0, v1)), U(u1) - U(u0), Math.abs(V(v0) - V(v1))); };
  const both = (v0, v1, col, u0, u1) => { band(v0, v1, col, u0, u1); band(1 - v1, 1 - v0, col, u0, u1); };
  const num = String((hash(spec.id) % 89) + 10);
  const roundel = (u, v, flip, bg, fg) => {
    x.save(); x.translate(U(u), V(v)); if (flip) x.rotate(Math.PI);
    const r = CH * 0.07;
    x.fillStyle = bg; x.beginPath(); x.ellipse(0, 0, r * 1.25, r, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = fg; x.font = `700 ${Math.round(r * 1.3)}px "Chakra Petch", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(num, 0, r * 0.08); x.restore();
  };
  const numbers = (bg, fg) => { roundel(0.5, R.sideMid, false, bg, fg); roundel(0.5, 1 - R.sideMid, true, bg, fg); };
  x.fillStyle = c1; x.fillRect(0, 0, CW, CH);
  switch (paint.p) {
    case 'racing':
      band(0.5 + 0.012, 0.5 + 0.045, c2); band(0.5 - 0.045, 0.5 - 0.012, c2); break;
    case 'sky':
      band(0.5 - 0.06, 0.5 + 0.06, c2); band(0.5 + 0.06, 0.5 + 0.068, c3); band(0.5 - 0.068, 0.5 - 0.06, c3);
      both(R.sideMid - 0.03, R.sideMid + 0.03, c2, 0.15, 0.9); numbers('#f2f2f2', c3); break;
    case 'side':
      both(R.sideMid + 0.0, R.sideMid + 0.03, c2); both(R.sideMid - 0.022, R.sideMid - 0.008, c3); break;
    case 'twotone':
      both(0, R.sideMid, c2); both(R.sideMid, R.sideMid + 0.012, c3); break;
    case 'rally':
      for (const flip of [false, true]) {
        const f = (v) => (flip ? 1 - v : v);
        x.fillStyle = c2; x.beginPath();
        x.moveTo(U(0.18), V(f(R.sideLo))); x.lineTo(U(0.42), V(f(R.sideHi))); x.lineTo(U(0.55), V(f(R.sideHi))); x.lineTo(U(0.31), V(f(R.sideLo))); x.fill();
        x.fillStyle = c3; x.beginPath();
        x.moveTo(U(0.33), V(f(R.sideLo))); x.lineTo(U(0.57), V(f(R.sideHi))); x.lineTo(U(0.63), V(f(R.sideHi))); x.lineTo(U(0.39), V(f(R.sideLo))); x.fill();
      }
      band(0.5 - 0.05, 0.5 + 0.05, c2, 0.0, 0.3); numbers('#f2f2f2', '#16181d'); break;
    case 'tricolor': {
      const cols = [c2, c[3] || c3, c3];
      cols.forEach((col, i) => band(0.5 - 0.045 + i * 0.03, 0.5 - 0.02 + i * 0.03, col));
      cols.forEach((col, i) => both(R.sideLo + 0.02 + i * 0.022, R.sideLo + 0.036 + i * 0.022, col, 0.1, 0.95));
      break;
    }
    case 'number':
      band(R.topLo - 0.04, R.topHi + 0.04, c2, 0, 0.3);
      both(R.sideHi - 0.02, R.sideHi + 0.01, c2, 0.0, 0.98); numbers(c3, '#16181d'); break;
    case 'checker': {
      const n = 10, cw = (R.topHi - R.topLo) / n;
      x.fillStyle = c2;
      for (let i = 0; i < n; i++) for (let j = 0; j < 30; j++) if ((i + j) % 2) x.fillRect(U(0.35 + j * 0.01), V(R.topLo + (i + 1) * cw), U(0.01), Math.abs(V(0) - V(cw)));
      both(R.sideMid - 0.015, R.sideMid + 0.015, c3); break;
    }
    case 'neon':
      both(R.sideMid - 0.008, R.sideMid + 0.008, c2); both(R.sideHi - 0.006, R.sideHi + 0.006, c3);
      band(0.5 - 0.006, 0.5 + 0.006, c2); numbers(c2, '#16181d'); break;
    case 'flame': {
      const rnd = mulberry(hash(spec.id));
      for (const [col, len] of [[c2, 0.42], [c3, 0.3]]) {
        x.fillStyle = col; x.beginPath(); x.moveTo(U(0), V(0));
        for (let v = 0; v <= 1.0001; v += 0.04) x.lineTo(U(len * (0.55 + 0.45 * rnd()) * (0.6 + 0.4 * Math.sin(v * Math.PI))), V(v));
        x.lineTo(U(0), V(1)); x.fill();
      }
      break;
    }
    case 'camo': {
      const rnd = mulberry(hash(spec.id));
      for (let i = 0; i < 90; i++) { x.fillStyle = rnd() < 0.5 ? c2 : c3; x.beginPath(); x.ellipse(rnd() * CW, rnd() * CH, 10 + rnd() * 26, 6 + rnd() * 14, rnd() * 3, 0, Math.PI * 2); x.fill(); }
      break;
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
function mulberry(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// ------------------------------------------------------------------ materials
const mats = new Map();
function std(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color, ...o }));
  return mats.get(k);
}
const PAINT_OPTS = { metalness: 0.35, roughness: 0.32 };
// ------------------------------------------------------------------ body shapes
const TPL = {
  hatch: { belt: 0.52, nose: 0.7, tail: 0.93, cab: [0.3, 0.45, 0.88, 0.97], cabW: 0.9, tumble: 0.8, ovF: 0.17, ovR: 0.14, fT: 0.86, rT: 0.94, flare: 0 },
  beetle: { belt: 0.45, nose: 0.55, tail: 0.6, cab: [0.28, 0.4, 0.58, 0.84], cabW: 0.84, tumble: 0.7, ovF: 0.18, ovR: 0.2, fT: 0.68, rT: 0.74, flare: 0.04, round: true },
  saloon: { belt: 0.5, nose: 0.72, tail: 0.9, cab: [0.3, 0.45, 0.7, 0.83], cabW: 0.88, tumble: 0.78, ovF: 0.19, ovR: 0.21, fT: 0.88, rT: 0.92, flare: 0 },
  estate: { belt: 0.5, nose: 0.72, tail: 0.94, cab: [0.28, 0.42, 0.95, 0.985], cabW: 0.9, tumble: 0.82, ovF: 0.18, ovR: 0.18, fT: 0.88, rT: 0.95, flare: 0 },
  coupe: { belt: 0.48, nose: 0.6, tail: 0.88, cab: [0.34, 0.5, 0.68, 0.87], cabW: 0.84, tumble: 0.74, ovF: 0.18, ovR: 0.2, fT: 0.84, rT: 0.9, flare: 0.04 },
  nine: { belt: 0.46, nose: 0.42, tail: 0.62, cab: [0.32, 0.47, 0.6, 0.95], cabW: 0.8, tumble: 0.72, ovF: 0.17, ovR: 0.2, fT: 0.74, rT: 0.82, flare: 0.06, round: true },
  wedge: { belt: 0.52, nose: 0.25, tail: 0.92, cab: [0.27, 0.46, 0.6, 0.84], cabW: 0.74, tumble: 0.68, ovF: 0.2, ovR: 0.18, fT: 0.82, rT: 0.94, flare: 0.07, bar: true },
  muscle: { belt: 0.56, nose: 0.85, tail: 0.88, cab: [0.4, 0.53, 0.7, 0.85], cabW: 0.82, tumble: 0.78, ovF: 0.17, ovR: 0.2, fT: 0.95, rT: 0.96, flare: 0.04 },
  roadster: { belt: 0.6, nose: 0.58, tail: 0.88, cab: [0.4, 0.47, 0.47, 0.47], cabW: 0.86, tumble: 0.8, ovF: 0.17, ovR: 0.18, fT: 0.8, rT: 0.9, flare: 0.03, open: true },
  cab: { belt: 0.45, nose: 0.78, tail: 0.9, cab: [0.3, 0.4, 0.86, 0.94], cabW: 0.92, tumble: 0.84, ovF: 0.17, ovR: 0.17, fT: 0.84, rT: 0.92, flare: 0, round: true },
  van: { belt: 0.45, nose: 0.72, tail: 1, cab: [0.09, 0.22, 0.995, 1], cabW: 1, tumble: 0.93, ovF: 0.14, ovR: 0.16, fT: 0.9, rT: 0.98, flare: 0, panel: true },
  pickup: { belt: 0.55, nose: 0.85, tail: 0.9, cab: [0.3, 0.38, 0.56, 0.6], cabW: 0.92, tumble: 0.86, ovF: 0.17, ovR: 0.18, fT: 0.92, rT: 0.98, flare: 0.02, bed: true },
  limo: { belt: 0.5, nose: 0.72, tail: 0.9, cab: [0.22, 0.3, 0.84, 0.9], cabW: 0.88, tumble: 0.8, ovF: 0.12, ovR: 0.13, fT: 0.88, rT: 0.92, flare: 0 },
};
// body cross-section, left half from bottom to top centre (x as share of half width, y as share of height)
const SECTION = [[-0.86, 0], [-0.97, 0.1], [-1, 0.3], [-1, 0.6], [-0.97, 0.8], [-0.9, 0.93], [-0.72, 0.99], [-0.38, 1.02], [0, 1.03]];
const SECTION_FULL = [...SECTION, ...SECTION.slice(0, -1).reverse().map(([x, y]) => [-x, y])];

function piecewise(pts, t) {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [t0, y0] = pts[i - 1], [t1, y1] = pts[i]; return t1 === t0 ? y1 : lerp(y0, y1, (t - t0) / (t1 - t0)); }
  return pts[pts.length - 1][1];
}
function smoothArr(a, passes) {
  for (let p = 0; p < passes; p++) { const b = a.slice(); for (let i = 1; i < a.length - 1; i++) b[i] = (a[i - 1] + a[i] * 2 + a[i + 1]) / 4; a = b; }
  return a;
}
const sampleArr = (arr, t) => { const f = clamp(t, 0, 1) * (arr.length - 1), i = Math.min(arr.length - 2, Math.floor(f)); return lerp(arr[i], arr[i + 1], f - i); };

// rings: array of [ [x,y]... ] per station; zs: z per station; us: u per station
function loft(rings, zs, us, vMap = (v) => v, caps = true) {
  const n = rings[0].length, m = rings.length;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i < m; i++) {
    const r = rings[i]; let len = 0; const acc = [0];
    for (let j = 1; j < n; j++) { len += Math.hypot(r[j][0] - r[j - 1][0], r[j][1] - r[j - 1][1]); acc.push(len); }
    for (let j = 0; j < n; j++) { pos.push(r[j][0], r[j][1], zs[i]); uv.push(us[i], vMap(len ? acc[j] / len : j / (n - 1))); }
  }
  for (let i = 0; i < m - 1; i++) for (let j = 0; j < n - 1; j++) {
    const a = i * n + j, b = a + n, c = a + 1, d = b + 1;
    idx.push(a, b, c, c, b, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const out = [g.toNonIndexed()];
  if (caps) for (const [i, dir] of [[0, -1], [m - 1, 1]]) {
    const pts = rings[i].map(([x, y]) => new THREE.Vector2(x, y));
    const tris = THREE.ShapeUtils.triangulateShape(pts, []);
    const cp = [], cu = [], cn = [];
    for (const t of tris) {
      let [a, b, c] = t;
      const cr = (pts[b].x - pts[a].x) * (pts[c].y - pts[a].y) - (pts[b].y - pts[a].y) * (pts[c].x - pts[a].x);
      if ((cr > 0) !== (dir > 0)) [b, c] = [c, b];
      for (const k of [a, b, c]) { cp.push(pts[k].x, pts[k].y, zs[i]); cu.push(us[i], vMap(0.4)); cn.push(0, 0, dir); }
    }
    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.Float32BufferAttribute(cp, 3));
    cg.setAttribute('normal', new THREE.Float32BufferAttribute(cn, 3));
    cg.setAttribute('uv', new THREE.Float32BufferAttribute(cu, 2));
    out.push(cg);
  }
  return out;
}

// ------------------------------------------------------------------ part helpers
const boxCache = new Map();
function rbox(w, h, d, r = 0.03) {
  // small parts are plain boxes; only bigger, visible parts get rounded edges (keeps triangle count low)
  if (Math.min(w, h, d) < 0.09 || r < 0.02) return new THREE.BoxGeometry(w, h, d);
  return new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
}
const _o = new THREE.Object3D();
function place(geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  _o.position.set(x, y, z); _o.rotation.set(rx, ry, rz); _o.scale.set(1, 1, 1); _o.updateMatrix();
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  g.applyMatrix4(_o.matrix); return g;
}
class Parts {
  constructor() { this.by = new Map(); }
  add(key, geo, x, y, z, rx, ry, rz) {
    if (!this.by.has(key)) this.by.set(key, []);
    this.by.get(key).push(place(geo, x, y, z, rx, ry, rz)); return this;
  }
  raw(key, geo) { if (!this.by.has(key)) this.by.set(key, []); this.by.get(key).push(geo.index ? geo.toNonIndexed() : geo); }
  box(key, w, h, d, x, y, z, r = 0.025, rx = 0, ry = 0, rz = 0) { return this.add(key, rbox(w, h, d, r), x, y, z, rx, ry, rz); }
  cyl(key, r1, r2, h, seg, x, y, z, rx = 0, ry = 0, rz = 0) { return this.add(key, new THREE.CylinderGeometry(r1, r2, h, seg), x, y, z, rx, ry, rz); }
}
function tireGeo(r, w) {
  const ri = r * 0.6, e = Math.min(0.06, w * 0.25);
  const pts = [[ri, -w / 2], [r - e, -w / 2], [r - e * 0.3, -w / 2 + e * 0.3], [r, -w / 2 + e], [r, w / 2 - e], [r - e * 0.3, w / 2 - e * 0.3], [r - e, w / 2], [ri, w / 2]].map(([a, b]) => new THREE.Vector2(a, b));
  return new THREE.LatheGeometry(pts, 14).rotateZ(Math.PI / 2);
}
// a wheel with its rim facing outwards (out = -1 left, +1 right)
function addWheel(P, r, w, x, y, z, out, spokes = 5, caliper = true) {
  P.add('tire', tireGeo(r, w), x, y, z);
  const face = x + out * (w / 2 - 0.02);
  P.cyl('dark', r * 0.6, r * 0.6, w * 0.9, 10, x, y, z, 0, 0, Math.PI / 2);
  P.cyl('rim', r * 0.62, r * 0.62, 0.03, 14, face, y, z, 0, 0, Math.PI / 2);
  P.cyl('dark', r * 0.5, r * 0.5, 0.035, 10, face + out * 0.005, y, z, 0, 0, Math.PI / 2);
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    P.box('rim', 0.03, r * 0.5, r * 0.1, face + out * 0.012, y + Math.cos(a) * r * 0.27, z + Math.sin(a) * r * 0.27, 0.01, a, 0, 0);
  }
  P.cyl('chrome', r * 0.12, r * 0.12, 0.05, 10, face + out * 0.02, y, z, 0, 0, Math.PI / 2);
  if (caliper) P.box('caliper', 0.06, r * 0.32, r * 0.22, face - out * 0.04, y + r * 0.3, z - r * 0.18, 0.02);
}
function headLights(P, T, hw0, yt0, yb0, zf) {
  const h = yt0 - yb0;
  if (T.bar) {
    for (const s of [-1, 1]) P.box('head', hw0 * 0.5, 0.06, 0.16, s * hw0 * 0.6, yt0 - 0.02, zf + 0.12, 0.02, 0.1, s * 0.22, 0);
  } else if (T.round) {
    for (const s of [-1, 1]) { P.cyl('head', 0.1, 0.1, 0.06, 14, s * hw0 * 0.62, yt0 - Math.max(0.1, h * 0.25), zf - 0.01, Math.PI / 2); P.cyl('chrome', 0.115, 0.115, 0.04, 14, s * hw0 * 0.62, yt0 - Math.max(0.1, h * 0.25), zf + 0.005, Math.PI / 2); }
  } else {
    for (const s of [-1, 1]) {
      P.box('head', hw0 * 0.48, Math.min(0.13, h * 0.3), 0.08, s * hw0 * 0.56, yt0 - Math.min(0.1, h * 0.25), zf + 0.01, 0.025);
      P.box('amber', 0.08, 0.05, 0.06, s * hw0 * 0.9, yt0 - Math.min(0.1, h * 0.25), zf + 0.03, 0.015);
    }
  }
}
function tailLights(P, T, hw1, yt1, yb1, zr) {
  const h = yt1 - yb1, y = yt1 - Math.min(0.11, h * 0.25);
  if (T.bar) {
    P.box('tail', hw1 * 1.75, 0.06, 0.06, 0, y + 0.02, zr - 0.01, 0.02);
    for (const s of [-1, 1]) P.box('tail', hw1 * 0.36, 0.1, 0.07, s * hw1 * 0.72, y, zr - 0.005, 0.03);
  } else if (T.round) {
    for (const s of [-1, 1]) P.cyl('tail', 0.08, 0.08, 0.05, 12, s * hw1 * 0.65, y, zr + 0.005, Math.PI / 2);
  } else {
    for (const s of [-1, 1]) P.box('tail', hw1 * 0.5, Math.min(0.13, h * 0.3), 0.08, s * hw1 * 0.6, y, zr - 0.01, 0.03);
  }
}

// ------------------------------------------------------------------ generic car (lofted)
function genericCar(s) {
  const T = { ...TPL[s.tpl], ...(s.ex.shape || {}) };
  const L = s.len, W = s.w, H = s.h, big = !!s.ex.big;
  const wr = big ? 0.95 : H > 2 ? 0.42 : clamp(0.3 + (W - 1.6) * 0.12, 0.3, 0.37);
  const tw = big ? 0.7 : clamp(0.22 + (W - 1.6) * 0.2, 0.22, 0.32);
  const gc = big ? 1.4 : wr * 0.6;
  const belt = gc + (H - gc) * T.belt, noseY = gc + (belt - gc) * T.nose, tailY = gc + (belt - gc) * T.tail;
  const zF = -L / 2 + L * T.ovF, zR = L / 2 - L * T.ovR, archR = wr + 0.07;
  const [ws, rf, rr, rb] = T.cab;
  const N = 56;
  const ts = Array.from({ length: N }, (_, i) => i / (N - 1));
  const zAt = (t) => -L / 2 + t * L;
  // top line (hood, deck) and plan-view half width
  const topPts = [[0, noseY], [0.03, noseY + (belt - noseY) * 0.12], [ws * 0.55, lerp(noseY, belt, 0.7)], [ws, belt], [Math.max(ws, rb), belt], [lerp(rb, 1, 0.55), lerp(belt, tailY, 0.55)], [1, tailY]];
  const bump = (z) => Math.max(Math.exp(-(((z - zF) / (archR * 1.1)) ** 2)), Math.exp(-(((z - zR) / (archR * 1.1)) ** 2)));
  let yt = smoothArr(ts.map((t) => piecewise(topPts, t) + T.flare * 0.9 * bump(zAt(t)) * (T.bar ? 1.4 : 1)), 3);
  if (T.round) yt = smoothArr(yt, 4);
  const hwArr = ts.map((t) => {
    let h = W / 2;
    if (t < 0.14) h *= lerp(T.fT, 1, smooth(t / 0.14)); else if (t > 0.88) h *= lerp(1, T.rT, smooth((t - 0.88) / 0.12));
    return h * (1 - T.flare * 0.6) + (W / 2) * T.flare * 0.6 * bump(zAt(t)) + (W / 2) * T.flare * 0.15;
  });
  const yb = ts.map((t, i) => {
    const z = zAt(t);
    let y = gc + (t < 0.05 ? (0.05 - t) * 1.6 : 0) + (t > 0.96 ? (t - 0.96) * 1.6 : 0);
    for (const za of [zF, zR]) { const dz = z - za; if (Math.abs(dz) < archR) y = Math.max(y, wr + Math.sqrt(archR * archR - dz * dz) * 0.92); }
    return Math.min(y, yt[i] - 0.1);
  });
  const rings = ts.map((t, i) => SECTION_FULL.map(([fx, fy]) => [fx * hwArr[i], yb[i] + fy * (yt[i] - yb[i])]));
  // livery v-regions measured on the middle section
  const mid = rings[Math.floor(N / 2)]; let tot = 0; const acc = [0];
  for (let j = 1; j < mid.length; j++) { tot += Math.hypot(mid[j][0] - mid[j - 1][0], mid[j][1] - mid[j - 1][1]); acc.push(tot); }
  const vv = acc.map((a) => a / tot);
  const R = { sideLo: vv[1], sideMid: (vv[2] + vv[3]) / 2, sideHi: vv[4], topLo: vv[6], topHi: vv[10] };
  const P = new Parts();
  for (const g of loft(rings, ts.map(zAt), ts)) P.raw('body', g);
  P.box('dark', W * 0.8, 0.06, L * 0.86, 0, gc + 0.04, 0, 0.02); // underfloor

  const ytA = (t) => sampleArr(yt, t), hwA = (t) => sampleArr(hwArr, t), ybA = (t) => sampleArr(yb, t);
  if (!T.open) {
    const NG = 26, gts = Array.from({ length: NG }, (_, i) => lerp(ws, rb, i / (NG - 1)));
    const roofPts = [[ws, 0], [rf, 1], [rr, 1], [rb, 0]];
    let rh = smoothArr(gts.map((t) => piecewise(roofPts, t)), 2);
    rh[0] = 0; rh[NG - 1] = 0;
    const base = gts.map(ytA), top = gts.map((t, i) => lerp(base[i], H, rh[i]));
    const GS = [[-1, 0], [-0.97, 0.4], [-0.9, 0.78], [-0.75, 0.95], [-0.42, 1.01], [0, 1.03]];
    const GSF = [...GS, ...GS.slice(0, -1).reverse().map(([x, y]) => [-x, y])];
    const ringFor = (i, inflate, cap) => GSF.map(([fx, fy]) => {
      const yy = Math.min(fy, cap);
      const halfW = hwA(gts[i]) * T.cabW * lerp(1, T.tumble, yy) + inflate;
      return [fx * halfW, base[i] - 0.01 + yy * (top[i] - base[i] + 0.01)];
    });
    // whole cabin is glass...
    const glassRings = gts.map((_, i) => ringFor(i, 0, 2));
    if (T.panel) { // van: body-coloured cabin with glass only at the front
      for (const g of loft(glassRings, gts.map(zAt), gts, (v) => lerp(R.topLo, R.topHi, v), false)) P.raw('body', g);
      const cut = gts.findIndex((t) => t > rf + 0.13);
      const front = gts.slice(0, cut).map((_, i) => GSF.map(([fx, fy]) => { const yy = Math.min(fy, 0.82); const hw = hwA(gts[i]) * T.cabW * lerp(1, T.tumble, yy) + 0.02; return [fx * hw, base[i] - 0.01 + yy * (top[i] - base[i]) + 0.012]; }));
      for (const g of loft(front, gts.slice(0, cut).map(zAt), gts.slice(0, cut), (v) => v, false)) P.raw('glass', g);
    } else {
      for (const g of loft(glassRings, gts.map(zAt), gts, (v) => v, false)) P.raw('glass', g);
      // ...with a painted roof panel on top
      const RS = [[-0.86, 0.86], [-0.75, 0.95], [-0.42, 1.01], [0, 1.03]];
      const RSF = [...RS, ...RS.slice(0, -1).reverse().map(([x, y]) => [-x, y])];
      const idx = gts.map((t, i) => i).filter((i) => rh[i] > 0.82);
      const i0 = Math.max(0, idx[0] - 1), i1 = Math.min(NG - 1, idx[idx.length - 1] + 1);
      const sel = gts.slice(i0, i1 + 1);
      const panel = sel.map((t, k) => { const i = i0 + k; return RSF.map(([fx, fy]) => { const hw = hwA(gts[i]) * T.cabW * lerp(1, T.tumble, fy) + 0.012; return [fx * hw, base[i] - 0.01 + fy * (top[i] - base[i] + 0.01) + 0.012]; }); });
      for (const g of loft(panel, sel.map(zAt), sel, (v) => lerp(R.topLo, R.topHi, v), false)) P.raw(s.ex.twoTone ? 'roofc' : 'body', g);
      // pillars
      const tp = (rf + rr) / 2, ip = gts.findIndex((t) => t >= tp);
      if (ip > 0) P.box(s.ex.twoTone ? 'roofc' : 'paint', hwA(tp) * T.cabW * 2 * lerp(1, T.tumble, 0.45) + 0.05, (top[ip] - base[ip]) * 0.85, 0.09, 0, base[ip] + (top[ip] - base[ip]) * 0.42, zAt(tp), 0.02);
      for (const sx of [-1, 1]) {
        const ia = Math.max(1, Math.floor(i0 / 2)), ib = Math.min(NG - 2, Math.floor((i1 + NG - 1) / 2));
        for (const [ii, jj] of [[ia, i0], [ib, i1]]) {
          const za = zAt(gts[ii]), zb = zAt(gts[jj]);
          const ya = base[ii] + (top[ii] - base[ii]) * 0.5, yb2 = top[jj];
          const xa = sx * (hwA(gts[ii]) * T.cabW * lerp(1, T.tumble, 0.5) + 0.012), xb = sx * (hwA(gts[jj]) * T.cabW * T.tumble + 0.0);
          const len = Math.hypot(zb - za, yb2 - ya, xb - xa);
          const pillar = rbox(0.05, 0.05, len, 0.015);
          const g = place(pillar, (xa + xb) / 2, (ya + yb2) / 2, (za + zb) / 2, -Math.atan2(yb2 - ya, zb - za), 0, 0);
          P.raw(s.ex.twoTone ? 'roofc' : 'paint', g);
        }
      }
    }
    // mirrors
    const tm = ws + 0.03;
    for (const sx of [-1, 1]) {
      P.box('paint', 0.17, 0.09, 0.12, sx * (hwA(tm) * T.cabW + 0.13), ytA(tm) + 0.11, zAt(tm) + 0.06, 0.035);
      P.box('dark', 0.1, 0.03, 0.05, sx * (hwA(tm) * T.cabW + 0.05), ytA(tm) + 0.08, zAt(tm) + 0.06, 0.01);
    }
  } else {
    const tw0 = ws, bz = zAt(tw0), by = ytA(tw0);
    P.box('glass', hwA(tw0) * 1.7, 0.36, 0.04, 0, by + 0.15, bz + 0.05, 0.015, -0.55, 0, 0);
    P.box('trim', hwA(tw0) * 1.72, 0.04, 0.06, 0, by + 0.31, bz + 0.13, 0.015, -0.55, 0, 0);
    const cz = zAt(tw0 + 0.12);
    P.box('dark', hwA(tw0 + 0.12) * 1.5, 0.05, L * 0.24, 0, by + 0.0, cz + 0.08, 0.02);
    for (const sx of [-1, 1]) {
      P.box('trim', hwA(cz) * 0.55, 0.42, 0.12, sx * hwA(tw0) * 0.38, by + 0.2, zAt(tw0 + 0.17), 0.05);
      P.box('chrome', 0.05, 0.36, 0.05, sx * hwA(tw0) * 0.38, by + 0.2, zAt(tw0 + 0.2), 0.02);
    }
  }
  // wheels
  for (const za of [zF, zR]) for (const sx of [-1, 1]) {
    const t = (za + L / 2) / L;
    const x = big ? sx * (W / 2 + 0.2) : sx * (hwA(t) - tw * 0.42);
    addWheel(P, wr, tw, x, wr, za, sx, s.ex.spokes || 5, !big);
  }
  if (big) for (const za of [zF, zR]) { P.box('dark', W * 0.95, 0.2, 0.2, 0, wr, za, 0.04); P.box('chrome', 0.12, gc - wr + 0.2, 0.12, 0, (gc + wr) / 2, za, 0.03); }
  // front end
  const hw0 = hwA(0.005), yt0 = yt[0], yb0 = yb[0], zf = -L / 2;
  headLights(P, T, hw0, yt0, yb0, zf);
  const fh = yt0 - yb0;
  P.box('dark', hw0 * (T.bar ? 0.9 : 0.75), Math.max(0.06, fh * (T.bar ? 0.25 : 0.32)), 0.06, 0, yb0 + fh * (T.bar ? 0.3 : 0.38), zf - 0.005, 0.02);
  P.box('trim', hw0 * 1.85, 0.04, 0.2, 0, yb0 + 0.02, zf + 0.07, 0.015);
  P.box('plateW', 0.48, 0.11, 0.03, 0, yb0 + Math.max(0.07, fh * 0.12), zf - 0.035, 0.01);
  // rear end
  const hw1 = hwA(0.995), yt1 = yt[N - 1], yb1 = yb[N - 1], zr = L / 2;
  tailLights(P, T, hw1, yt1, yb1, zr);
  const rh2 = yt1 - yb1;
  P.box('trim', hw1 * 1.7, Math.min(0.12, rh2 * 0.25), 0.1, 0, yb1 + 0.05, zr - 0.02, 0.02);
  P.box('plateY', 0.48, 0.11, 0.03, 0, yb1 + rh2 * 0.45, zr + 0.02, 0.01);
  const exX = s.cls === 'Sport' || s.cls === 'Super' || s.cls === 'Hyper' ? [-0.12, 0.12] : s.cls === 'Muscle' ? [-hw1 * 0.6, hw1 * 0.6] : [-hw1 * 0.55];
  for (const ex of exX) P.cyl('chrome', 0.045, 0.045, 0.2, 10, ex, yb1 + 0.06, zr + 0.02, Math.PI / 2);
  // side skirts + door handles
  for (const sx of [-1, 1]) {
    const tm = 0.5, hm = hwA(tm);
    P.box('trim', 0.05, 0.08, (zR - zF) - archR * 2 - 0.05, sx * (hm - 0.005), gc + 0.05, (zF + zR) / 2, 0.015);
    if (!T.open) for (const t of [ws + 0.12, (ws + rb) / 2 + 0.05]) if (t < rb) P.box('trim', 0.03, 0.03, 0.14, sx * (hwA(t) + 0.0), ytA(t) - 0.12, zAt(t), 0.01);
  }
  // extras
  const ex = s.ex;
  if (ex.wing) {
    const wzp = L / 2 - 0.32, top = tailY + ex.wing;
    P.box('paint2', W * 0.9, 0.05, 0.34, 0, top, wzp, 0.02, -0.08);
    for (const sx of [-1, 1]) { P.box('trim', 0.04, 0.22, 0.4, sx * W * 0.45, top - 0.04, wzp, 0.01); P.box('trim', 0.05, ex.wing, 0.14, sx * W * 0.28, tailY + ex.wing / 2, wzp + 0.05, 0.01); }
  }
  if (s.tpl === 'nine') P.box('paint', W * 0.7, 0.05, 0.22, 0, tailY + 0.04, L / 2 - 0.25, 0.02, -0.15);
  const hoodT = ws * 0.55, hoodY = ytA(hoodT), hoodAng = Math.atan2(belt - noseY, ws * L);
  if (ex.scoop) {
    P.box('paint', W * 0.3, 0.12, L * 0.16, 0, hoodY + 0.05, zAt(hoodT), 0.04, -hoodAng);
    P.box('dark', W * 0.24, 0.06, 0.04, 0, hoodY + 0.07, zAt(hoodT) - L * 0.08, 0.01, -hoodAng);
  }
  if (T.bed) { P.box('dark', hwA(0.8) * 1.6, 0.04, L * 0.34, 0, belt + 0.01, zAt(0.79), 0.01); P.box('trim', hwA(0.99) * 1.8, 0.3, 0.06, 0, belt - 0.1, L / 2 - 0.02, 0.02); }
  const roofZ = zAt((rf + rr) / 2);
  if (ex.taxi) P.box('yellow', 0.55, 0.16, 0.25, 0, H + 0.08, roofZ, 0.04);
  let flash = null;
  if (ex.police) {
    P.box('trim', W * 0.72, 0.06, 0.3, 0, H + 0.04, roofZ, 0.02);
    flash = [{ key: 'red', w: W * 0.33, x: -W * 0.18 }, { key: 'blue', w: W * 0.33, x: W * 0.18 }].map((f) => ({ ...f, y: H + 0.13, z: roofZ }));
  }
  if (ex.cone) {
    const z = zAt(0.45);
    P.add('wafer', new THREE.ConeGeometry(0.35, 0.9, 12).rotateX(Math.PI), 0, H + 0.48, z);
    P.add('white', new THREE.SphereGeometry(0.42, 14, 10), 0, H + 1.0, z);
    P.add('red', new THREE.SphereGeometry(0.15, 10, 8), 0.1, H + 1.38, z);
  }
  if (ex.rack) { P.box('trim', W * 0.8, 0.05, L * 0.5, 0, H + 0.12, zAt(0.55), 0.02); P.box('paint2', 0.45, 0.1, L * 0.55, 0.3, H + 0.2, zAt(0.55), 0.04); }
  return { P, R, flash, wr };
}

// ------------------------------------------------------------------ special vehicles
function lights4(P, W, fy, ry, L, fz = -L / 2, rz = L / 2) {
  for (const s of [-1, 1]) { P.box('head', W * 0.18, 0.14, 0.06, s * W * 0.36, fy, fz - 0.01, 0.03); P.box('tail', W * 0.16, 0.16, 0.06, s * W * 0.38, ry, rz + 0.01, 0.03); }
}
function busModel(s, deck2 = true) {
  const P = new Parts(), L = s.len, W = s.w, H = s.h, wr = 0.52;
  P.box('paint', W, H - 0.4, L, 0, 0.4 + (H - 0.4) / 2, 0, 0.18);
  const ys = deck2 ? [1.55, 3.3] : [1.8];
  for (const y of ys) { P.box('glass', W + 0.03, 0.8, L * 0.9, 0, y, 0.15, 0.05); P.box('glass', W * 0.9, deck2 && y < 2 ? 1.1 : 0.8, 0.06, 0, y + (deck2 && y < 2 ? 0.1 : 0), -L / 2 - 0.01, 0.03); }
  P.box('dark', W * 0.6, 0.28, 0.05, 0, H - 0.3, -L / 2 - 0.02, 0.02);
  P.box('yellow', W * 0.5, 0.2, 0.05, 0, H - 0.3, -L / 2 - 0.035, 0.02);
  P.box('paint2', W + 0.02, 0.14, L * 0.99, 0, deck2 ? 2.35 : 1.25, 0, 0.03);
  P.box('trim', W * 1.01, 0.3, L * 1.01, 0, 0.45, 0, 0.06);
  for (const z of [-L * 0.33, L * 0.3]) for (const sx of [-1, 1]) addWheel(P, wr, 0.34, sx * (W / 2 - 0.15), wr, z, sx, 8, false);
  lights4(P, W, 0.8, 0.9, L);
  P.box('plateY', 0.5, 0.12, 0.03, 0, 0.8, L / 2 + 0.02, 0.01);
  return { P, wr };
}
function lorryModel(s) {
  const P = new Parts(), L = s.len, W = s.w, wr = 0.52, cabL = 2.3;
  P.box('paint', W, 2.6, cabL, 0, 1.75, -L / 2 + cabL / 2, 0.15);
  P.box('glass', W * 0.92, 0.85, 0.06, 0, 2.45, -L / 2 - 0.01, 0.03);
  P.box('glass', W + 0.03, 0.7, 0.9, 0, 2.45, -L / 2 + 0.55, 0.03);
  P.box('chrome', W * 0.8, 0.5, 0.05, 0, 1.0, -L / 2 - 0.02, 0.02);
  P.box('paint', W * 0.94, 0.5, 1.1, 0, 3.3, -L / 2 + 0.75, 0.15);
  P.box('paint2', W, 3.4, L - cabL - 0.4, 0, 2.2, cabL / 2 + 0.2, 0.06);
  P.box('trim', W * 0.9, 0.3, L - cabL - 0.6, 0, 0.5, cabL / 2 + 0.2, 0.03);
  for (const z of [-L / 2 + 1.2, L / 2 - 2.2, L / 2 - 1.1]) for (const sx of [-1, 1]) addWheel(P, wr, 0.34, sx * (W / 2 - 0.15), wr, z, sx, 8, false);
  lights4(P, W, 1.0, 0.75, L);
  return { P, wr };
}
function fireModel(s) {
  const P = new Parts(), L = s.len, W = s.w, wr = 0.5, cabL = 2.6;
  P.box('paint', W, 2.4, cabL, 0, 1.55, -L / 2 + cabL / 2, 0.12);
  P.box('glass', W + 0.03, 0.8, cabL * 0.7, 0, 2.15, -L / 2 + cabL * 0.4, 0.04);
  P.box('glass', W * 0.92, 0.8, 0.06, 0, 2.15, -L / 2 - 0.01, 0.03);
  P.box('paint', W, 2.3, L - cabL - 0.1, 0, 1.5, cabL / 2 + 0.05, 0.08);
  for (let i = 0; i < 4; i++) P.box('chrome', 0.03, 1.6, 1.4, W / 2 + 0.01, 1.4, -0.3 + i * 1.5, 0.01);
  for (let i = 0; i < 4; i++) P.box('chrome', 0.03, 1.6, 1.4, -W / 2 - 0.01, 1.4, -0.3 + i * 1.5, 0.01);
  P.box('white', W + 0.03, 0.12, L * 0.98, 0, 0.85, 0, 0.02);
  for (const sx of [-1, 1]) P.box('chrome', 0.1, 0.1, L * 0.75, sx * 0.45, 2.85, 0.6, 0.02);
  for (let i = 0; i < 12; i++) P.box('chrome', 0.9, 0.06, 0.08, 0, 2.85, -2.2 + i * 0.6, 0.01);
  P.box('chrome', W * 0.8, 0.4, 0.05, 0, 0.95, -L / 2 - 0.02, 0.02);
  for (const z of [-L * 0.3, L * 0.22, L * 0.36]) for (const sx of [-1, 1]) addWheel(P, wr, 0.34, sx * (W / 2 - 0.15), wr, z, sx, 8, false);
  lights4(P, W, 0.95, 0.95, L);
  const flash = [{ key: 'red', w: W * 0.35, x: -W * 0.2, y: 2.85, z: -L / 2 + 0.6 }, { key: 'blue', w: W * 0.35, x: W * 0.2, y: 2.85, z: -L / 2 + 0.6 }];
  return { P, wr, flash };
}
function rigModel(s) {
  const P = new Parts(), L = s.len, W = s.w, wr = 0.52, cabL = 2.4;
  P.box('paint', W, 2.8, cabL, 0, 1.9, -L / 2 + cabL / 2, 0.15);
  P.box('glass', W * 0.92, 0.9, 0.06, 0, 2.55, -L / 2 - 0.01, 0.03);
  P.box('glass', W + 0.03, 0.8, 1.0, 0, 2.55, -L / 2 + 0.6, 0.03);
  P.box('paint', W * 0.95, 0.7, 1.2, 0, 3.65, -L / 2 + 0.8, 0.2);
  P.box('chrome', W * 0.85, 0.65, 0.06, 0, 1.0, -L / 2 - 0.03, 0.02);
  P.box('trim', W * 0.8, 0.35, L - cabL, 0, 0.75, cabL / 2, 0.03);
  P.box('dark', 1.4, 0.15, 1.4, 0, 1.0, L / 2 - 1.4, 0.03);
  for (const sx of [-1, 1]) { P.cyl('chrome', 0.09, 0.09, 2.4, 10, sx * (W / 2 - 0.15), 3.3, -L / 2 + cabL + 0.1); P.box('chrome', 0.5, 0.5, 1.1, sx * (W / 2 - 0.2), 0.75, -L / 2 + cabL + 0.6, 0.15); }
  for (const z of [-L / 2 + 1.2, L / 2 - 1.9, L / 2 - 0.8]) for (const sx of [-1, 1]) addWheel(P, wr, 0.34, sx * (W / 2 - 0.15), wr, z, sx, 8, false);
  lights4(P, W, 1.0, 0.9, L);
  return { P, wr };
}
function tractorModel(s) {
  const P = new Parts(), L = s.len, W = s.w;
  P.box('paint', 0.95, 0.95, 1.9, 0, 1.2, -L / 2 + 0.95, 0.1);
  P.box('dark', 0.8, 0.5, 0.06, 0, 1.15, -L / 2 - 0.01, 0.02);
  P.box('glass', 1.3, 1.3, 1.3, 0, 2.05, L / 2 - 1.2, 0.06);
  P.box('paint', 1.45, 0.1, 1.5, 0, 2.75, L / 2 - 1.2, 0.04);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) P.box('trim', 0.06, 1.3, 0.06, x * 0.64, 2.05, L / 2 - 1.2 + z * 0.64, 0.02);
  P.box('paint', 1.2, 0.6, 1.4, 0, 1.05, L / 2 - 1.2, 0.08);
  P.cyl('dark', 0.07, 0.07, 1.4, 8, 0.25, 2.2, -L / 2 + 0.7);
  for (const sx of [-1, 1]) { addWheel(P, 0.48, 0.32, sx * 0.75, 0.48, -L / 2 + 0.6, sx, 6, false); addWheel(P, 0.92, 0.55, sx * (W / 2 - 0.25), 0.92, L / 2 - 1.2, sx, 8, false); }
  P.box('paint', 0.5, 0.06, 1.6, 0.0, 1.9, L / 2 - 1.2, 0.02);
  for (const sx of [-1, 1]) P.box('head', 0.14, 0.12, 0.05, sx * 0.3, 1.45, -L / 2 - 0.02, 0.02);
  return { P, wr: 0.92 };
}
function tuktukModel(s) {
  const P = new Parts(), L = s.len, W = s.w, H = s.h;
  P.box('paint', 0.8, 0.9, 0.7, 0, 0.8, -L / 2 + 0.45, 0.15);
  P.box('paint', W, 0.6, L * 0.6, 0, 0.6, L * 0.15, 0.12);
  P.box('trim', W * 0.85, 0.5, 0.5, 0, 1.05, L * 0.25, 0.08);
  P.box('glass', 0.95, 0.55, 0.05, 0, 1.45, -L / 2 + 0.7, 0.02);
  P.box('paint2', W + 0.12, 0.12, L * 0.85, 0, H, 0.05, 0.05);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) P.box('trim', 0.05, H - 0.85, 0.05, x * (W / 2 - 0.04), 0.85 + (H - 0.85) / 2, z * L * 0.38, 0.015);
  addWheel(P, 0.28, 0.18, 0, 0.28, -L / 2 + 0.35, 1, 5, false);
  for (const sx of [-1, 1]) addWheel(P, 0.3, 0.2, sx * (W / 2 - 0.05), 0.3, L / 2 - 0.5, sx, 5, false);
  P.cyl('head', 0.09, 0.09, 0.05, 12, 0, 1.1, -L / 2 + 0.08, Math.PI / 2);
  for (const sx of [-1, 1]) P.box('tail', 0.14, 0.1, 0.05, sx * W * 0.38, 0.7, L / 2 - 0.12, 0.02);
  return { P, wr: 0.3 };
}
function kartModel(s) {
  const P = new Parts(), L = s.len, W = s.w;
  P.box('trim', W * 0.75, 0.06, L * 0.92, 0, 0.14, 0, 0.02);
  P.box('paint', W * 0.62, 0.18, 0.4, 0, 0.24, -L / 2 + 0.22, 0.06);
  for (const sx of [-1, 1]) P.box('paint', 0.18, 0.16, L * 0.45, sx * W * 0.33, 0.24, 0.05, 0.05);
  P.box('dark', 0.5, 0.45, 0.32, 0, 0.42, 0.3, 0.08);
  P.box('jacket', 0.44, 0.44, 0.3, 0, 0.6, 0.15, 0.1);
  P.add('helmet', new THREE.SphereGeometry(0.2, 14, 10), 0, 0.98, 0.12);
  P.box('glass', 0.32, 0.1, 0.06, 0, 0.98, -0.06, 0.02);
  P.cyl('trim', 0.14, 0.14, 0.03, 12, 0, 0.6, -0.15, Math.PI / 2.6);
  P.cyl('chrome', 0.04, 0.04, 0.3, 8, 0.18, 0.36, L / 2 - 0.1, Math.PI / 2);
  for (const [z, r] of [[-L / 2 + 0.32, 0.2], [L / 2 - 0.3, 0.24]]) for (const sx of [-1, 1]) addWheel(P, r, 0.24, sx * (W / 2 - 0.12), r, z, sx, 5, false);
  return { P, wr: 0.24 };
}
function f1Model(s) {
  const P = new Parts(), L = s.len, W = s.w;
  const N = 30, ts = Array.from({ length: N }, (_, i) => i / (N - 1));
  const hgt = ts.map((t) => 0.18 + 0.48 * smooth(t / 0.45) - 0.18 * smooth((t - 0.75) / 0.25));
  const wid = ts.map((t) => 0.14 + 0.2 * smooth(t / 0.4) + 0.08 * Math.exp(-(((t - 0.6) / 0.12) ** 2)) - 0.12 * smooth((t - 0.8) / 0.2));
  const rings = ts.map((t, i) => SECTION_FULL.map(([fx, fy]) => [fx * wid[i], 0.14 + fy * hgt[i]]));
  for (const g of loft(rings, ts.map((t) => -L / 2 + t * L), ts)) P.raw('body', g);
  for (const sx of [-1, 1]) P.box('paint', 0.34, 0.36, L * 0.3, sx * 0.4, 0.36, L * 0.1, 0.12);
  P.box('dark', 0.42, 0.16, 0.62, 0, 0.72, -L * 0.04, 0.06);
  P.add('helmet', new THREE.SphereGeometry(0.19, 14, 10), 0, 0.86, 0.02);
  P.box('glass', 0.3, 0.08, 0.06, 0, 0.88, -0.14, 0.02);
  P.box('paint2', W * 0.95, 0.04, 0.42, 0, 0.12, -L / 2 + 0.26, 0.01);
  for (const sx of [-1, 1]) P.box('trim', 0.04, 0.2, 0.5, sx * W * 0.47, 0.2, -L / 2 + 0.28, 0.01);
  P.box('paint2', W * 0.7, 0.05, 0.42, 0, 0.98, L / 2 - 0.26, 0.01);
  P.box('paint2', W * 0.7, 0.04, 0.3, 0, 0.86, L / 2 - 0.2, 0.01);
  for (const sx of [-1, 1]) P.box('trim', 0.04, 0.7, 0.5, sx * W * 0.35, 0.68, L / 2 - 0.26, 0.01);
  for (const [z, r, w] of [[-L / 2 + 1.0, 0.33, 0.32], [L / 2 - 0.75, 0.36, 0.44]]) for (const sx of [-1, 1]) {
    addWheel(P, r, w, sx * (W / 2 - w / 2), r, z, sx, 6, false);
    P.box('trim', W / 2 - 0.3, 0.03, 0.05, sx * W * 0.25, r + 0.05, z, 0.01, 0, 0, sx * 0.1);
  }
  P.box('tail', 0.14, 0.1, 0.05, 0, 0.42, L / 2 + 0.02, 0.02);
  return { P, wr: 0.36 };
}
const SPECIAL = { bus2: (s) => busModel(s, true), citybus: (s) => busModel(s, false), lorry: lorryModel, fire: fireModel, rig: rigModel, tractor: tractorModel, tuktuk: tuktukModel, kart: kartModel, f1: f1Model };

// ------------------------------------------------------------------ prototypes & instances
const protos = new Map();
// non-paint parts are merged into 3 meshes (glossy / matte / lights) with baked vertex colours: ~5 draw calls per car
const GROUPS = {
  glossy: { glass: '#0b1118', chrome: '#e4e7ec', rim: null, helmet: '#f4f4f4' },
  matte: { dark: '#141518', trim: '#22242a', tire: '#121214', caliper: '#d8202a', plateW: '#f4f4f4', plateY: '#ffcf1a', white: '#fff6ee', wafer: '#d9a45a', jacket: '#e8233a', wood: '#6b4a2a' },
  lights: { head: '#fff6dc', tail: '#ff2626', amber: '#ff9a20', yellow: '#ffd21a' },
};
const GROUP_MATS = {
  glossy: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.6, roughness: 0.14 }),
  matte: new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.1, roughness: 0.75 }),
  lights: new THREE.MeshBasicMaterial({ vertexColors: true }),
};
function tinted(g, hex) {
  const c = new THREE.Color(hex), n = g.attributes.position.count, arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3)); return g;
}
function withColor(g) { if (!g.attributes.color) tinted(g, '#ffffff'); return g; }
function proto(spec) {
  if (protos.has(spec.id)) return protos.get(spec.id);
  const res = (SPECIAL[spec.tpl] || genericCar)(spec);
  const by = res.P.by, out = new Map();
  // paint parts join the body, sampling a plain-colour corner of the livery
  const body = [...(by.get('body') || [])];
  for (const g of by.get('paint') || []) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.995, 0.42); body.push(g); }
  if (body.length) out.set('body', mergeGeometries(body, false));
  for (const [grp, keys] of Object.entries(GROUPS)) {
    const list = [];
    for (const [k, col] of Object.entries(keys)) for (const g of by.get(k) || []) list.push(tinted(g, col || spec.ex.rim || '#c3c8cf'));
    if (list.length) out.set(grp, mergeGeometries(list, false));
  }
  for (const k of ['paint2', 'roofc', 'red', 'blue']) if (by.get(k)) out.set(k, mergeGeometries(by.get(k), false));
  const p = { geos: out, R: res.R || { sideLo: 0.1, sideMid: 0.2, sideHi: 0.3, topLo: 0.4, topHi: 0.6 }, flash: res.flash || null };
  if (p.flash) p.flash.forEach((f) => { f.geo = rbox(f.w, 0.14, 0.26, 0.04); });
  protos.set(spec.id, p);
  return p;
}

// paint: livery {p, c}; opts.livery = true for the player car (painted texture), otherwise a plain colour
export function buildVehicle(spec, paint, ghost = false, opts = {}) {
  const pr = proto(spec);
  const g = new THREE.Group();
  let M = null, bodyMat = null;
  if (!ghost) {
    const c = paint.c;
    M = { paint2: std(c[1] || c[0], PAINT_OPTS), roofc: std(spec.ex.twoTone || c[0], PAINT_OPTS), red: RED, blue: BLUE, ...GROUP_MATS };
    if (opts.livery && paint.p !== 'solid') {
      bodyMat = new THREE.MeshStandardMaterial({ map: drawLivery(spec, paint, pr.R), ...PAINT_OPTS });
      bodyMat.userData.own = true;
    } else bodyMat = std(c[0], PAINT_OPTS);
  }
  for (const [k, geo] of pr.geos) {
    const m = new THREE.Mesh(geo, ghost ? GHOST_MAT : k === 'body' ? bodyMat : M[k]);
    m.castShadow = !ghost && (k === 'body' || k === 'glossy' || k === 'matte');
    g.add(m);
  }
  const flash = [];
  if (pr.flash) for (const f of pr.flash) {
    const m = new THREE.Mesh(f.geo, ghost ? GHOST_MAT : M[f.key]); m.position.set(f.x, f.y, f.z); g.add(m); flash.push(m);
  }
  if (!ghost) {
    const sh = new THREE.Mesh(SHADOW_GEO, SHADOW_MAT);
    sh.scale.set(spec.w * 1.2, 1, spec.len * 1.08); sh.position.y = 0.015; g.add(sh);
  }
  g.userData = { len: spec.len, w: spec.ex.big ? spec.w + 0.4 : spec.w, flash, bodyMat };
  return g;
}
const RED = new THREE.MeshBasicMaterial({ color: '#ff2030' }), BLUE = new THREE.MeshBasicMaterial({ color: '#2a6bff' });
export function disposeVehicle(g) {
  const m = g.userData.bodyMat;
  if (m && m.userData.own) { if (m.map) m.map.dispose(); m.dispose(); }
}
