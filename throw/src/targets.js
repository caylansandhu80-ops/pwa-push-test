// Targets you throw at, the people you must not hit, and their reactions.
import * as THREE from 'three';
import { M, metal, wood, plastic, glass, box, cyl, sph, cone, tor, lathe, shape, cachedTex, plane } from './lib.js';

const PI = Math.PI, H = PI / 2;
const v3 = () => new THREE.Vector3();

// ---------- board faces (canvas textures) ----------
function ringsTex(key, rings, extra) {
  return cachedTex(key, 512, 512, (x, w) => {
    const c = w / 2;
    for (const [r, col] of rings) { x.fillStyle = col; x.beginPath(); x.arc(c, c, r * c, 0, 7); x.fill(); }
    if (extra) extra(x, w, c);
  });
}
const TEX = {
  dart: () => ringsTex('dart', [[1, '#111'], [0.78, '#111']], (x, w, c) => {
    const R = c * 0.78, order = [];
    for (let i = 0; i < 20; i++) {
      const a0 = (i - 0.5) * PI / 10 - H, a1 = a0 + PI / 10;
      const band = (r0, r1, col) => { x.fillStyle = col; x.beginPath(); x.arc(c, c, r1 * R, a0, a1); x.arc(c, c, r0 * R, a1, a0, true); x.fill(); };
      const even = i % 2 === 0;
      band(0.1, 1, even ? '#1b1b1b' : '#f2e6c8');
      band(0.94, 1, even ? '#d42a2a' : '#1f8f45');
      band(0.58, 0.64, even ? '#d42a2a' : '#1f8f45');
    }
    x.fillStyle = '#1f8f45'; x.beginPath(); x.arc(c, c, 0.1 * R, 0, 7); x.fill();
    x.fillStyle = '#d42a2a'; x.beginPath(); x.arc(c, c, 0.045 * R, 0, 7); x.fill();
    x.strokeStyle = '#c8c8c8'; x.lineWidth = 1.5;
    for (const r of [0.1, 0.58, 0.64, 0.94, 1]) { x.beginPath(); x.arc(c, c, r * R, 0, 7); x.stroke(); }
    const nums = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
    x.fillStyle = '#fff'; x.font = 'bold 30px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    nums.forEach((n, i) => { const a = i * PI / 10 - H; x.fillText(n, c + Math.cos(a) * c * 0.89, c + Math.sin(a) * c * 0.89); });
  }),
  archery: () => ringsTex('arch', [[1, '#f4f4f4'], [0.8, '#202020'], [0.6, '#2f7fe0'], [0.4, '#e2312b'], [0.2, '#f7d11e']], (x, w, c) => {
    x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 2;
    for (let i = 1; i <= 10; i++) { x.beginPath(); x.arc(c, c, i * 0.1 * c, 0, 7); x.stroke(); }
  }),
  log: () => cachedTex('logface', 512, 512, (x, w) => {
    const c = w / 2;
    for (let i = 24; i > 0; i--) { x.fillStyle = i % 2 ? '#d9a868' : '#c8935a'; x.beginPath(); x.arc(c + Math.sin(i) * 3, c, (i / 24) * c, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(200,30,30,0.9)'; x.lineWidth = 12;
    for (const r of [0.2, 0.5, 0.8]) { x.beginPath(); x.arc(c, c, r * c, 0, 7); x.stroke(); }
    x.fillStyle = '#c81e1e'; x.beginPath(); x.arc(c, c, 0.1 * c, 0, 7); x.fill();
    x.fillStyle = 'rgba(60,30,10,0.4)'; for (let i = 0; i < 9; i++) { x.save(); x.translate(c, c); x.rotate(i * 0.7); x.fillRect(0, -1, c * 0.95, 3); x.restore(); }
  }),
  paper: () => cachedTex('paper', 256, 384, (x, w, h) => {
    x.fillStyle = '#f2efe6'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#20262e';
    x.beginPath(); x.arc(w / 2, 95, 50, 0, 7); x.fill();
    x.beginPath(); x.moveTo(40, h); x.quadraticCurveTo(30, 170, w / 2, 160); x.quadraticCurveTo(w - 30, 170, w - 40, h); x.fill();
    x.strokeStyle = '#f2efe6'; x.lineWidth = 3;
    for (const r of [25, 55, 85, 115]) { x.beginPath(); x.arc(w / 2, 220, r, 0, 7); x.stroke(); }
    x.beginPath(); x.arc(w / 2, 95, 22, 0, 7); x.stroke();
    x.fillStyle = '#f2efe6'; x.font = 'bold 18px sans-serif'; x.textAlign = 'center';
    x.fillText('X', w / 2, 226); x.fillText('5', w / 2, 290); x.fillText('4', w / 2, 320);
  }),
  gong: () => cachedTex('gong', 512, 512, (x, w) => {
    const c = w / 2, gr = x.createRadialGradient(c * 0.8, c * 0.8, 10, c, c, c);
    gr.addColorStop(0, '#ffe9a0'); gr.addColorStop(0.5, '#d9a63a'); gr.addColorStop(1, '#8a5d1a');
    x.fillStyle = gr; x.beginPath(); x.arc(c, c, c, 0, 7); x.fill();
    x.strokeStyle = 'rgba(80,40,0,0.5)'; x.lineWidth = 4;
    for (const r of [0.25, 0.6, 0.92]) { x.beginPath(); x.arc(c, c, r * c, 0, 7); x.stroke(); }
    x.fillStyle = '#7a1a10'; x.font = 'bold 120px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('龍', c, c + 6);
  }),
};

// ---------- people ----------
const SKIN = [0xf2c9a5, 0xd9a07a, 0xa8714a, 0x7a4a2c, 0xffdcbc];
const SHIRT = [0xe4473b, 0x3b7de4, 0x2fb36a, 0xf2b632, 0x8a4be0, 0xf0f0f0, 0x222831, 0xff7ab6, 0x29b6c8];
const HAIR = [0x2a1a10, 0x6a3a1a, 0xe0b050, 0x111111, 0xb04a20, 0x888888];
export function buildPerson(opts = {}) {
  const r = Math.random;
  const pick = a => a[(r() * a.length) | 0];
  const g = new THREE.Group();
  const body = new THREE.Group(); g.add(body);
  const skin = M(opts.skin ?? pick(SKIN)), shirt = M(opts.shirt ?? pick(SHIRT), { r: 0.8 }), legs = M(opts.legs ?? pick([0x2d3a5a, 0x3a3a3a, 0x5a4a3a, 0x1d2a44]), { r: 0.8 });
  const L = [], A = [];
  for (const s of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(s * 0.09, 0.82, 0); body.add(leg);
    cyl(leg, legs, 0.065, 0.055, 0.78, 0, -0.39, 0, 0, 0, 0, 10);
    box(leg, M(0x222222), 0.11, 0.07, 0.2, 0, -0.78, -0.03);
    L.push(leg);
    const arm = new THREE.Group(); arm.position.set(s * 0.24, 1.38, 0); body.add(arm);
    cyl(arm, shirt, 0.05, 0.045, 0.32, 0, -0.16, 0, 0, 0, 0, 8);
    cyl(arm, skin, 0.042, 0.038, 0.28, 0, -0.44, 0, 0, 0, 0, 8);
    sph(arm, skin, 0.05, 0, -0.6, 0);
    arm.rotation.z = s * 0.12; A.push(arm);
  }
  lathe(body, shirt, [[0, 0.78], [0.2, 0.8], [0.23, 1.05], [0.25, 1.3], [0.2, 1.42], [0.06, 1.46], [0, 1.46]], 0, 0, 0, 14);
  const head = new THREE.Group(); head.position.y = 1.62; body.add(head);
  cyl(head, skin, 0.05, 0.05, 0.12, 0, -0.1, 0, 0, 0, 0, 8);
  sph(head, skin, 0.13, 0, 0.02, 0, 0.95, 1.05, 1);
  const hair = M(opts.hair ?? pick(HAIR), { r: 0.9 });
  sph(head, hair, 0.135, 0, 0.06, 0.015, 1, 0.75, 1);
  for (const s of [-1, 1]) { sph(head, M(0xffffff), 0.026, s * 0.045, 0.03, -0.118); sph(head, M(0x111111), 0.013, s * 0.045, 0.03, -0.138); }
  const mouth = box(head, M(0x7a2a2a), 0.05, 0.012, 0.01, 0, -0.04, -0.125);
  if (opts.hat) opts.hat(head);
  if (opts.face !== false) g.rotation.y = PI; // face the player by default
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  g.userData = { body, head, legs: L, arms: A, mouth };
  return g;
}

// ---------- target models ----------
export const MODELS = {
  bottle(g, col = 0x2f8a4a) {
    const m = glass(col, 0.75);
    lathe(g, m, [[0, 0], [0.04, 0], [0.042, 0.02], [0.042, 0.17], [0.03, 0.21], [0.014, 0.25], [0.013, 0.3], [0, 0.3]], 0, 0, 0, 16);
    box(g, M(0xf4eccc), 0.002, 0.07, 0.06, 0, 0.1, 0.042, 0, H, 0);
    return { c: [0, 0.14, 0], h: [0.045, 0.15, 0.045], col: [col, 0xe8fff0] };
  },
  can(g, col = 0xd8322a) {
    cyl(g, M(col, { r: 0.4, m: 0.4 }), 0.045, 0.045, 0.13, 0, 0.065, 0, 0, 0, 0, 16);
    cyl(g, metal(0xd0d4d8, 0.3), 0.044, 0.044, 0.004, 0, 0.131, 0, 0, 0, 0, 16);
    cyl(g, M(0xffffff, { r: 0.4 }), 0.0455, 0.0455, 0.04, 0, 0.065, 0, 0, 0, 0, 16);
    return { c: [0, 0.065, 0], h: [0.047, 0.067, 0.047], col: [col, 0xcccccc] };
  },
  melon(g) {
    sph(g, M(0x2e7d32, { r: 0.5 }), 0.17, 0, 0.15, 0, 1.15, 0.9, 1, 20);
    for (let i = 0; i < 8; i++) sph(g, M(0x1b5e20, { r: 0.5 }), 0.171, 0, 0.15, 0, 0.12, 0.9, 1.0, 20).rotation.y = i * PI / 8;
    return { c: [0, 0.15, 0], r: 0.17, col: [0xe53935, 0x2e7d32, 0xffcdd2] };
  },
  balloon(g, col) {
    col = col ?? [0xff3b4a, 0x3b9bff, 0xffd23b, 0x3bd16f, 0xc65bff, 0xff8a3b][(Math.random() * 6) | 0];
    sph(g, M(col, { r: 0.2, m: 0.05 }), 0.15, 0, 0.2, 0, 1, 1.2, 1);
    cone(g, M(col), 0.02, 0.03, 0, 0.025, 0, PI);
    cyl(g, M(0xffffff), 0.002, 0.002, 0.5, 0, -0.23, 0, 0, 0, 0, 4);
    return { c: [0, 0.2, 0], r: 0.16, col: [col] };
  },
  pumpkin(g) {
    for (let i = 0; i < 6; i++) sph(g, M(0xf07a12, { r: 0.6 }), 0.17, Math.cos(i * PI / 3) * 0.05, 0.14, Math.sin(i * PI / 3) * 0.05, 0.75, 0.85, 1.1).rotation.y = i * PI / 3;
    cyl(g, M(0x4a6a1a), 0.018, 0.025, 0.08, 0, 0.3, 0, 0.2, 0, 0, 6);
    // carved face
    shape(g, M(0x2a1200, { e: 0xffa020, ei: 0.5 }), [[0, 0], [0.04, 0], [0.02, 0.04]], 0.02, -0.06, 0.18, -0.2);
    shape(g, M(0x2a1200, { e: 0xffa020, ei: 0.5 }), [[0, 0], [0.04, 0], [0.02, 0.04]], 0.02, 0.03, 0.18, -0.2);
    shape(g, M(0x2a1200, { e: 0xffa020, ei: 0.5 }), [[0, 0], [0.12, 0], [0.1, -0.03], [0.02, -0.03]], 0.02, -0.06, 0.12, -0.2);
    return { c: [0, 0.14, 0], r: 0.2, col: [0xf07a12, 0xffd08a] };
  },
  plate(g) {
    lathe(g, M(0xfafafa, { r: 0.25 }), [[0, 0], [0.09, 0], [0.13, 0.025], [0.125, 0.028], [0.085, 0.006], [0, 0.006]], 0, 0, 0, 24);
    tor(g, M(0x2a6ad8), 0.11, 0.004, 0, 0.012, 0, H, 0, 0);
    return { c: [0, 0.012, 0], h: [0.13, 0.03, 0.13], col: [0xffffff, 0x2a6ad8] };
  },
  pane(g) {
    box(g, glass(0xbfe8ff, 0.35), 0.8, 0.8, 0.012, 0, 0.4, 0);
    for (const [sx, sy, x, y] of [[0.84, 0.04, 0, 0.82], [0.84, 0.04, 0, -0.02], [0.04, 0.84, -0.42, 0.4], [0.04, 0.84, 0.42, 0.4]]) box(g, wood(0xf0f0ea), sx, sy, 0.04, x, y, 0);
    return { c: [0, 0.4, 0], h: [0.42, 0.42, 0.03], col: [0xdff4ff, 0xbfe8ff, 0xffffff] };
  },
  ice(g) {
    box(g, M(0x7ac0f0, { r: 0.08, t: 0.82, m: 0.2 }), 0.4, 0.4, 0.4, 0, 0.2, 0);
    box(g, M(0xffffff, { t: 0.35 }), 0.3, 0.3, 0.3, 0, 0.2, 0);
    return { c: [0, 0.2, 0], h: [0.21, 0.21, 0.21], col: [0xdff4ff, 0xffffff, 0x9fd8ff] };
  },
  duck(g) {
    const y = M(0xffd22a, { r: 0.4 });
    sph(g, y, 0.09, 0, 0.1, 0, 1.3, 0.9, 0.8); sph(g, y, 0.06, -0.08, 0.2, 0);
    cone(g, M(0xf07a12), 0.02, 0.05, -0.14, 0.2, 0, 0, 0, H);
    sph(g, M(0x111111), 0.012, -0.11, 0.22, -0.04);
    box(g, M(0x8a5a2a), 0.2, 0.02, 0.06, 0, 0.0, 0);
    return { c: [0, 0.13, 0], r: 0.13, col: [0xffd22a, 0xf07a12, 0xffffff] };
  },
  waterbottle(g) {
    lathe(g, M(0x7ac8ff, { r: 0.05, t: 0.55 }), [[0, 0], [0.035, 0], [0.037, 0.02], [0.035, 0.05], [0.037, 0.08], [0.035, 0.15], [0.02, 0.19], [0.014, 0.2], [0, 0.2]], 0, 0, 0, 16);
    cyl(g, plastic(0x1a5ad0), 0.015, 0.015, 0.02, 0, 0.21, 0);
    cyl(g, M(0x4aa8ff, { t: 0.5 }), 0.033, 0.033, 0.12, 0, 0.065, 0);
    cyl(g, M(0xffffff), 0.0365, 0.0365, 0.04, 0, 0.11, 0);
    return { c: [0, 0.11, 0], h: [0.04, 0.11, 0.04], col: [0x7ac8ff, 0xffffff, 0x4aa8ff] };
  },
  coconut(g) {
    sph(g, M(0x5a3a1e, { r: 0.95 }), 0.09, 0, 0.09, 0, 1, 1.05, 1);
    for (let i = 0; i < 3; i++) sph(g, M(0x2a1a0a), 0.012, Math.cos(i * 2.1) * 0.025, 0.17, Math.sin(i * 2.1) * 0.025 - 0.02);
    return { c: [0, 0.09, 0], r: 0.095, col: [0x5a3a1e, 0xffffff] };
  },
  apple(g) {
    sph(g, M(0xd9261c, { r: 0.35 }), 0.05, 0, 0.05, 0, 1, 0.9, 1);
    cyl(g, M(0x4a2a10), 0.004, 0.004, 0.03, 0, 0.105, 0);
    box(g, M(0x3a9a2a), 0.03, 0.003, 0.015, 0.015, 0.1, 0, 0, 0, 0.4);
    return { c: [0, 0.05, 0], r: 0.055, col: [0xd9261c, 0xfff2c0] };
  },
  popper(g) {
    const s = metal(0xe8e8e8, 0.5);
    cyl(g, s, 0.15, 0.15, 0.015, 0, 0.45, 0, H, 0, 0, 24);
    box(g, s, 0.06, 0.3, 0.015, 0, 0.18, 0);
    box(g, metal(0x555555, 0.5), 0.2, 0.04, 0.1, 0, 0.02, 0);
    return { c: [0, 0.45, 0], h: [0.15, 0.15, 0.02], round: 'z', col: [0xe8e8e8] };
  },
  coin(g) {
    cyl(g, metal(0xf3c540, 0.2), 0.03, 0.03, 0.005, 0, 0.03, 0, H, 0, 0, 20);
    return { c: [0, 0.03, 0], h: [0.032, 0.032, 0.01], col: [0xf3c540, 0xffeeaa] };
  },
  snowhead(g) {
    sph(g, M(0xffffff, { r: 0.9 }), 0.2, 0, 0.2, 0);
    cone(g, M(0xf07a12), 0.03, 0.18, 0, 0.2, 0.26, H);
    for (const s of [-1, 1]) sph(g, M(0x111111), 0.02, s * 0.07, 0.27, 0.18);
    cyl(g, M(0x222222), 0.14, 0.14, 0.02, 0, 0.36, 0, 0, 0, 0, 16);
    cyl(g, M(0x222222), 0.1, 0.1, 0.2, 0, 0.46, 0, 0, 0, 0, 16);
    cyl(g, M(0xc82a2a), 0.102, 0.102, 0.04, 0, 0.39, 0, 0, 0, 0, 16);
    return { c: [0, 0.22, 0], r: 0.21, col: [0xffffff, 0x222222, 0xf07a12] };
  },
  pinata(g) {
    const cols = [0xff4aa0, 0x4ad0ff, 0xffd02a, 0x6aff4a, 0xff7a2a];
    for (let i = 0; i < 6; i++) cyl(g, M(cols[i % 5], { r: 0.9 }), 0.17, 0.17, 0.07, 0, 0, 0.21 - i * 0.07, H, 0, 0, 12);
    for (let i = 0; i < 4; i++) cyl(g, M(cols[(i + 2) % 5], { r: 0.9 }), 0.06, 0.06, 0.08, (i % 2 ? 0.1 : -0.1), -0.2, i < 2 ? 0.15 : -0.15, 0, 0, 0, 8);
    cyl(g, M(cols[1], { r: 0.9 }), 0.07, 0.07, 0.3, 0, 0.2, -0.22, 0, 0, 0, 10);
    sph(g, M(cols[3], { r: 0.9 }), 0.1, 0, 0.38, -0.26, 1, 1, 1.3);
    for (const s of [-1, 1]) cone(g, M(cols[0]), 0.03, 0.12, s * 0.05, 0.5, -0.24);
    sph(g, M(0x111111), 0.02, 0.06, 0.4, -0.34); sph(g, M(0x111111), 0.02, -0.06, 0.4, -0.34);
    return { c: [0, 0.05, -0.05], h: [0.2, 0.32, 0.36], col: cols };
  },
  weak(g) {
    sph(g, M(0xff2a2a, { e: 0xff2020, ei: 1.6 }), 0.14, 0, 0, 0);
    tor(g, metal(0x333333, 0.4), 0.15, 0.03, 0, 0, 0, 0, 0, 0);
    return { c: [0, 0, 0], r: 0.16, col: [0xff4a2a, 0xffd02a, 0x333333] };
  },
  bell(g) {
    lathe(g, metal(0xd9a63a, 0.2), [[0, 0.3], [0.08, 0.29], [0.12, 0.22], [0.14, 0.08], [0.2, 0.0], [0.19, -0.01], [0, -0.01]].map(([a, b]) => [a, b]), 0, -0.3, 0, 24);
    sph(g, metal(0x7a5a1a), 0.04, 0, -0.32, 0);
    tor(g, metal(0x7a5a1a), 0.04, 0.012, 0, 0.02, 0, 0, 0, 0);
    return { c: [0, -0.16, 0], r: 0.2, col: [0xd9a63a] };
  },
};

// ---------- Target ----------
// kind: board | break | knock | person | obstacle | bell
// mat: wood | soft | metal | glass | fruit | person
export class Target {
  constructor(o) {
    Object.assign(this, { kind: 'break', mat: 'soft', goal: false, hp: 1, need: 0, done: false, score: 0, stuck: [] }, o);
    this.holder = new THREE.Group(); // animated by motion
    this.root = new THREE.Group(); // model
    this.holder.add(this.root);
    this.colliders = [];
    this.t = Math.random() * 10;
    this.anim = null;
    this.base = new THREE.Vector3();
  }
  addCollider(c) { c.obj = c.obj || this.root; this.colliders.push(c); return c; }
}

// Board target: a disc (or rectangle) facing the player. ringR is the scoring radius.
export function makeBoard(type, size) {
  const t = new Target({ kind: 'board', mat: type === 'gong' ? 'metal' : 'wood', goal: false, type });
  const g = t.root;
  let R = size;
  if (type === 'dart') {
    cyl(g, M(0x1a1a1a, { r: 0.8 }), R * 1.08, R * 1.08, 0.04, 0, 0, 0.0, H, 0, 0, 40);
    const face = new THREE.Mesh(new THREE.CircleGeometry(R * 1.06, 48), M(0xffffff, { extra: { map: TEX.dart() }, r: 0.9 }));
    face.position.z = 0.0205; g.add(face); t.faceZ = 0.022;
    t.ringR = R * 1.06 * 0.78; t.rings = DART_RINGS;
  } else if (type === 'archery') {
    cyl(g, M(0xd8c48a, { r: 1 }), R * 1.1, R * 1.1, 0.18, 0, 0, 0.0, H, 0, 0, 32);
    const face = new THREE.Mesh(new THREE.CircleGeometry(R, 48), M(0xffffff, { extra: { map: TEX.archery() }, r: 0.9 }));
    face.position.z = 0.091; g.add(face); t.faceZ = 0.092;
    for (const s of [-1, 1]) cyl(g, wood(0x7a5a3a), 0.03, 0.03, R * 3.4, s * R * 0.7, -R * 1.1, -0.3, 0.25, 0, s * -0.18, 6);
    t.ringR = R; t.rings = ARCH_RINGS;
  } else if (type === 'paper') {
    const w = R * 1.3, h = R * 2;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M(0xffffff, { extra: { map: TEX.paper() }, r: 1, ds: true }));
    g.add(face);
    box(g, M(0x333333), w * 1.05, 0.02, 0.02, 0, h / 2, 0);
    cyl(g, M(0x333333), 0.004, 0.004, 3, 0, h / 2 + 1.5, 0, 0, 0, 0, 4);
    t.ringR = R * 0.9; t.center = new THREE.Vector3(0, -R * 0.15, 0); t.rings = PAPER_RINGS;
    t.addCollider({ type: 'box', c: v3(), h: new THREE.Vector3(w / 2, h / 2, 0.01), face: true });
    t.mat = 'soft';
    return t;
  } else if (type === 'log' || type === 'spinlog') {
    const d = type === 'spinlog' ? R * 0.9 : 0.5;
    cyl(g, M(0x6b4423, { r: 1 }), R, R, d, 0, 0, -d / 2 + 0.02, H, 0, 0, 28);
    const face = new THREE.Mesh(new THREE.CircleGeometry(R * 0.97, 40), M(0xffffff, { extra: { map: TEX.log() }, r: 0.9 }));
    face.position.z = 0.021; g.add(face); t.faceZ = 0.022;
    t.ringR = R; t.rings = ARCH_RINGS;
  } else if (type === 'gong') {
    const face = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.03, 40), M(0xffffff, { extra: { map: TEX.gong() }, m: 0.85, r: 0.3 }));
    face.rotation.x = H; face.rotation.y = 0; g.add(face);
    face.geometry.rotateY(PI / 2);
    tor(g, metal(0x9a6a1a, 0.3), R, 0.03, 0, 0, 0, 0, 0, 0, PI * 2, 40);
    t.ringR = R; t.rings = ARCH_RINGS;
  }
  const fz = t.faceZ || 0.02;
  t.addCollider({ type: 'box', c: new THREE.Vector3(0, 0, fz / 2), h: new THREE.Vector3(R * 1.06, R * 1.06, fz / 2 + 0.015), round: 'z', face: true });
  return t;
}
const DART_RINGS = [[0.045, 100, 'BULLSEYE!'], [0.1, 50, 'BULL!'], [0.58, 20], [0.64, 40, 'TRIPLE!'], [0.94, 15], [1.0, 30, 'DOUBLE!'], [1.36, 5]];
const ARCH_RINGS = [[0.1, 100, 'BULLSEYE!'], [0.2, 60, 'GOLD!'], [0.4, 40], [0.6, 25], [0.8, 15], [1.0, 10], [1.1, 5]];
const PAPER_RINGS = [[0.12, 100, 'X-RING!'], [0.32, 50], [0.55, 30], [0.8, 15], [1.2, 5]];

export function scoreBoard(t, localP) {
  const c = t.center || new THREE.Vector3();
  let d = Math.hypot(localP.x - c.x, localP.y - c.y) / t.ringR;
  if (t.type === 'paper') { // head shot zone
    const hy = t.ringR / 0.9 * 0.53; const dh = Math.hypot(localP.x, localP.y - hy) / t.ringR;
    if (dh < 0.28) return { pts: 80, txt: 'HEADSHOT!' };
  }
  for (const [r, p, txt] of t.rings) if (d <= r) return { pts: p, txt };
  return { pts: 2 };
}

// Breakable / knockable from a model.
export function makeThing(model, kind, o = {}, ...args) {
  const t = new Target({ kind, goal: true, ...o });
  const info = MODELS[model](t.root, ...args);
  t.model = model; t.cols = info.col;
  const c = new THREE.Vector3(...info.c);
  if (info.r) t.addCollider({ type: 'sphere', c, r: info.r });
  else t.addCollider({ type: 'box', c, h: new THREE.Vector3(...info.h), round: info.round });
  return t;
}

// A person to avoid (or one holding a target).
export function makePerson(opts = {}) {
  const t = new Target({ kind: 'person', mat: 'person', goal: false });
  const p = buildPerson(opts); t.root.add(p); t.person = p;
  t.addCollider({ type: 'box', c: new THREE.Vector3(0, 0.95, 0), h: new THREE.Vector3(0.26, 0.85, 0.15), obj: p });
  t.addCollider({ type: 'sphere', c: new THREE.Vector3(0, 1.64, 0), r: 0.16, obj: p });
  return t;
}

// Knock-down figure / training dummy on a hinge.
export function makeDummy(style = 'dummy') {
  const t = new Target({ kind: 'knock', mat: 'wood', goal: true, need: 1, topple: true, stickable: true });
  const g = t.root;
  if (style === 'dummy') {
    const sack = M(0xc8a46a, { r: 1 });
    cyl(g, wood(0x6b4a2a), 0.04, 0.04, 0.9, 0, 0.45, 0, 0, 0, 0, 8);
    cyl(g, sack, 0.2, 0.18, 0.7, 0, 1.15, 0, 0, 0, 0, 14);
    sph(g, sack, 0.15, 0, 1.65, 0);
    cyl(g, wood(0x6b4a2a), 0.03, 0.03, 0.8, 0, 1.3, 0, 0, 0, H, 6);
    for (const y of [0.95, 1.35]) tor(g, M(0x5a3a1a), 0.2, 0.01, 0, y, 0, H, 0, 0);
    plane(g, M(0xe23b2f, { ds: true }), 0.16, 0.16, 0, 1.2, 0.205);
    plane(g, M(0xffffff, { ds: true }), 0.08, 0.08, 0, 1.2, 0.207);
  } else {
    // flat plywood "bad guy" silhouette
    const m = M(0xf2efe6, { r: 1 });
    shape(g, m, [[-0.25, 0], [0.25, 0], [0.28, 1.2], [0.15, 1.42], [-0.15, 1.42], [-0.28, 1.2]], 0.03, 0, 0, 0, 0, PI, 0);
    sph(g, m, 0.15, 0, 1.6, 0, 1, 1, 0.2);
    plane(g, M(0x20262e, { ds: true }), 0.4, 0.9, 0, 0.75, 0.02);
    for (const r of [0.07, 0.15]) tor(g, M(0xe23b2f), r, 0.012, 0, 0.95, 0.025, 0, 0, 0);
    box(g, M(0x555555), 0.5, 0.05, 0.3, 0, 0, 0);
  }
  t.addCollider({ type: 'box', c: new THREE.Vector3(0, 1.1, 0), h: new THREE.Vector3(0.26, 0.6, 0.2) });
  t.addCollider({ type: 'sphere', c: new THREE.Vector3(0, 1.62, 0), r: 0.17, head: true });
  return t;
}

// Static obstacle (robot body, wheel, fence...) built by a function.
export function makeObstacle(build, colliders, mat = 'wood') {
  const t = new Target({ kind: 'obstacle', mat, goal: false });
  build(t.root);
  for (const c of colliders) t.addCollider(c);
  return t;
}

// Speech bubble sprite ("OI!")
export function textSprite(text, color = '#fff', bg = '#e23b2f') {
  const tex = cachedTex('sp' + text + color + bg, 256, 128, (x, w, h) => {
    x.fillStyle = bg; x.beginPath(); x.roundRect(8, 8, w - 16, h - 36, 30); x.fill();
    x.beginPath(); x.moveTo(w / 2 - 14, h - 30); x.lineTo(w / 2, h - 4); x.lineTo(w / 2 + 14, h - 30); x.fill();
    x.fillStyle = color; x.font = 'bold 56px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(text, w / 2, (h - 28) / 2 + 6);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
  s.scale.set(0.8, 0.4, 1); s.renderOrder = 10;
  return s;
}
