// Every car in the game: stats, prices and 3D models.
// Names are made up; most are inspired by well-known real cars (noted in comments).
import * as THREE from 'three';
import { BOX, lam, basic, SHADOW_MAT, SHADOW_GEO, GHOST_MAT } from './gfx.js';

export const CLASSES = ['Starter', 'Street', 'Tuner', 'Muscle', 'Sport', 'Super', 'Hyper', 'Fun'];

// c(id, name, class, price, top mph, accel mph/s, steering, grip, body template, length, width, height, colour, extras)
const c = (id, name, cls, price, top, accel, steer, grip, tpl, len, w, h, col, ex = {}) =>
  ({ id, name, cls, price, top, accel, steer, grip, tpl, len, w, h, col, ex });

export const CARS = [
  // ---- Starter: cheap, slow, soft handling
  c('hatch', 'Pocket Hatch', 'Starter', 0, 100, 11, 1.05, 0.95, 'hatch', 3.8, 1.75, 1.42, '#3a7bff', { twoTone: '#f2f2f2' }), // Mini
  c('boxy', 'Box Panda', 'Starter', 200, 88, 9, 0.95, 0.85, 'hatch', 3.6, 1.6, 1.55, '#d9473b', { shape: { nose: 0.9, cab: [0.28, 0.36, 0.95, 0.98] } }), // Panda
  c('bubble', 'Bubbly 500', 'Starter', 250, 92, 9, 1.0, 0.9, 'hatch', 3.55, 1.65, 1.5, '#9fe0d0', { twoTone: '#f2f2f2', shape: { nose: 0.6 } }), // Fiat 500
  c('bug', 'Bug', 'Starter', 300, 90, 8, 0.85, 0.85, 'beetle', 4.1, 1.75, 1.5, '#e8c33a'), // Beetle
  c('runner', 'Runabout', 'Starter', 350, 100, 10.5, 1.0, 0.9, 'hatch', 3.95, 1.73, 1.45, '#ffd21a'), // Corsa
  c('citi', 'Citi Hatch', 'Starter', 450, 105, 11, 1.0, 0.95, 'hatch', 4.0, 1.72, 1.45, '#c6ccd4'), // Polo
  c('wagon', 'Swede Wagon', 'Starter', 550, 104, 9, 0.8, 0.9, 'estate', 4.8, 1.75, 1.45, '#2b4a7a'), // Volvo 240
  c('gti', 'Hot Hatch Mk1', 'Starter', 800, 115, 14, 1.15, 1.0, 'hatch', 3.85, 1.65, 1.4, '#e8233a', { shape: { nose: 0.8 } }), // Golf GTI Mk1

  // ---- Street: everyday cars and hot saloons
  c('family', 'Family Saloon', 'Street', 700, 112, 12, 0.9, 1.0, 'saloon', 4.85, 1.84, 1.45, '#8c9198'), // Camry
  c('roadster', 'Roadster MX', 'Street', 1300, 118, 13, 1.4, 1.15, 'roadster', 3.95, 1.7, 1.23, '#d8202a'), // Miata
  c('kanji', 'Kanji Type R', 'Street', 1700, 145, 18, 1.25, 1.15, 'hatch', 4.55, 1.88, 1.42, '#f2f2f2', { wing: 0.28 }), // Civic Type R
  c('rallyh', 'Rally Hatch RS', 'Street', 1900, 150, 20, 1.2, 1.2, 'hatch', 4.4, 1.82, 1.45, '#3a9bdc', { wing: 0.15 }), // Focus RS
  c('bav', 'Bavaria 330', 'Street', 2100, 150, 17, 1.1, 1.1, 'saloon', 4.7, 1.82, 1.42, '#1d2a44'), // BMW 3 Series
  c('sti', 'Rally Blue STi', 'Street', 2400, 155, 21, 1.15, 1.25, 'saloon', 4.6, 1.8, 1.47, '#1f45b8', { wing: 0.32, scoop: true }), // Impreza WRX STi
  c('evo', 'Evo Ten', 'Street', 2600, 157, 22, 1.2, 1.2, 'saloon', 4.5, 1.81, 1.45, '#e9e9ee', { wing: 0.34, scoop: true }), // Lancer Evo X
  c('volt', 'Volt S', 'Street', 2900, 145, 30, 1.0, 1.1, 'saloon', 4.7, 1.85, 1.44, '#c8202a', { shape: { cab: [0.3, 0.44, 0.66, 0.9] } }), // Tesla Model 3

  // ---- Tuner: Japanese legends, great handling
  c('tofu', 'Tofu 86', 'Tuner', 1500, 118, 12, 1.4, 0.8, 'coupe', 4.2, 1.63, 1.33, '#f2f2f2', { twoTone: '#16181d', shape: { nose: 0.75 } }), // AE86
  c('rotary', 'Rotary 7', 'Tuner', 3200, 158, 21, 1.3, 1.15, 'coupe', 4.3, 1.76, 1.23, '#e23b2a', { wing: 0.2, shape: { nose: 0.45 } }), // RX-7 FD
  c('sky', 'Sky R34', 'Tuner', 3800, 165, 23, 1.15, 1.25, 'coupe', 4.6, 1.79, 1.36, '#2b4fd8', { wing: 0.22 }), // Skyline R34
  c('supreme', 'Supreme Mk4', 'Tuner', 4300, 172, 23, 1.1, 1.15, 'coupe', 4.5, 1.81, 1.28, '#ff7a1a', { wing: 0.3, shape: { nose: 0.5 } }), // Supra Mk4

  // ---- Muscle: big power, heavy steering
  c('stallion', 'Stallion GT', 'Muscle', 3000, 150, 22, 0.85, 0.8, 'muscle', 4.8, 1.92, 1.38, '#2a63d6', { stripes: '#f2f2f2' }), // Mustang
  c('hornet', 'Hornet SS', 'Muscle', 3400, 155, 23, 0.9, 0.85, 'muscle', 4.8, 1.9, 1.35, '#ffc21a', { stripes: '#16181d' }), // Camaro
  c('fastback', "Fastback '68", 'Muscle', 3900, 145, 21, 0.8, 0.75, 'muscle', 4.75, 1.8, 1.32, '#3a5f3a', { shape: { cab: [0.4, 0.5, 0.64, 0.9] } }), // '68 Mustang fastback
  c('brute', 'Brute R/T', 'Muscle', 4600, 165, 25, 0.8, 0.8, 'muscle', 5.0, 1.95, 1.45, '#7a1fd6', { scoop: true, stripes: '#16181d' }), // Challenger
  c('hellion', 'Hellion', 'Muscle', 6000, 178, 29, 0.85, 0.85, 'muscle', 5.0, 1.95, 1.43, '#16181d', { scoop: true, stripes: '#e8233a' }), // Hellcat

  // ---- Sport
  c('feather', 'Featherlight', 'Sport', 5500, 150, 22, 1.55, 1.4, 'roadster', 3.8, 1.72, 1.12, '#18c46a', { shape: { nose: 0.45 } }), // Lotus Elise
  c('alpina', 'Alpine A1', 'Sport', 6500, 155, 23, 1.45, 1.3, 'coupe', 4.2, 1.8, 1.25, '#2a6be8', { shape: { nose: 0.45, cab: [0.32, 0.46, 0.62, 0.92] } }), // Alpine A110
  c('mfour', 'M Four', 'Sport', 7500, 165, 25, 1.15, 1.2, 'coupe', 4.7, 1.87, 1.38, '#b6f01a'), // BMW M4
  c('catf', 'Cat F', 'Sport', 8000, 170, 26, 1.15, 1.15, 'coupe', 4.47, 1.92, 1.3, '#2b5a3e', { shape: { nose: 0.5, cab: [0.36, 0.5, 0.64, 0.92] } }), // Jaguar F-Type
  c('stutt', 'Stuttgart 9', 'Sport', 9500, 180, 28, 1.25, 1.3, 'nine', 4.5, 1.85, 1.3, '#d8d8d8', { wing: 0.12 }), // Porsche 911
  c('sting', 'Sting C8', 'Sport', 10500, 185, 29, 1.15, 1.2, 'wedge', 4.6, 1.93, 1.24, '#d8202a'), // Corvette C8
  c('godz', 'Godzilla GT', 'Sport', 11500, 190, 31, 1.15, 1.3, 'coupe', 4.7, 1.9, 1.37, '#9aa0a6', { wing: 0.25 }), // GT-R
  c('ring8', 'Ring 8', 'Sport', 13000, 195, 30, 1.2, 1.3, 'wedge', 4.43, 1.94, 1.24, '#f2f2f2', { shape: { nose: 0.4 } }), // Audi R8

  // ---- Super
  c('wedge74', 'Wedge 74', 'Super', 16000, 190, 28, 1.1, 1.15, 'wedge', 4.15, 1.99, 1.07, '#f4f4f4', { wing: 0.3, shape: { nose: 0.2 } }), // Countach
  c('forty', 'Forty', 'Super', 18000, 200, 31, 1.2, 1.25, 'wedge', 4.36, 1.97, 1.12, '#e8101a', { wing: 0.1, shape: { nose: 0.25 } }), // F40
  c('bullv10', 'Bull V10', 'Super', 22000, 202, 33, 1.3, 1.3, 'wedge', 4.52, 1.93, 1.17, '#7bd61a'), // Huracan
  c('prancer', 'Prancer 8', 'Super', 24000, 205, 34, 1.3, 1.3, 'wedge', 4.57, 1.95, 1.21, '#e8101a', { shape: { nose: 0.38 } }), // 488
  c('lemans', 'Le Mans GT', 'Super', 25000, 210, 33, 1.2, 1.25, 'wedge', 4.78, 2.0, 1.11, '#1f3fa8', { stripes: '#f2f2f2' }), // Ford GT
  c('papaya720', 'Papaya 720', 'Super', 27000, 212, 36, 1.3, 1.35, 'wedge', 4.54, 1.93, 1.2, '#ff7a1a', { shape: { cab: [0.24, 0.42, 0.58, 0.86] } }), // McLaren 720S
  c('ragebull', 'Raging Bull V12', 'Super', 32000, 217, 36, 1.2, 1.3, 'wedge', 4.8, 2.03, 1.14, '#ffb81a', { wing: 0.2, shape: { nose: 0.22 } }), // Aventador

  // ---- Hyper: the best of the best
  c('p1', 'Papaya P1', 'Hyper', 42000, 217, 40, 1.35, 1.4, 'wedge', 4.59, 1.95, 1.19, '#ffd21a', { wing: 0.3 }), // McLaren P1
  c('laprancer', 'La Prancer', 'Hyper', 46000, 218, 41, 1.35, 1.4, 'wedge', 4.7, 1.99, 1.12, '#e8101a', { shape: { nose: 0.25 } }), // LaFerrari
  c('voltx', 'Volt Hyper', 'Hyper', 50000, 230, 48, 1.3, 1.35, 'wedge', 4.75, 1.99, 1.21, '#2a6be8'), // Rimac Nevera
  c('jk', 'Swede JK', 'Hyper', 56000, 250, 44, 1.35, 1.4, 'wedge', 4.6, 2.03, 1.21, '#f2f2f2', { wing: 0.45 }), // Koenigsegg Jesko
  c('molsheim', 'Molsheim 16', 'Hyper', 65000, 261, 46, 1.2, 1.35, 'wedge', 4.54, 2.04, 1.21, '#1f2a6a', { twoTone: '#16181d', shape: { nose: 0.45 } }), // Bugatti Chiron
  c('formula', 'Formula One-Off', 'Hyper', 80000, 230, 50, 1.65, 1.6, 'f1', 5.6, 2.0, 0.95, '#e8101a'), // F1 car

  // ---- Fun: silly, slow, big... and brilliant
  c('whitevan', 'White Van Man', 'Fun', 600, 95, 9, 0.75, 0.8, 'van', 5.5, 2.0, 2.4, '#f2f2f2'), // Transit
  c('cabbie', 'Cabbie', 'Fun', 800, 85, 9, 0.9, 0.9, 'cab', 4.6, 1.85, 1.75, '#16181d', { taxi: true }), // London taxi
  c('tuktuk', 'Tuk-Tuk', 'Fun', 900, 55, 6, 1.1, 0.7, 'tuktuk', 2.7, 1.35, 1.8, '#2ad46a'),
  c('hippie', 'Hippie Van', 'Fun', 1100, 70, 6, 0.7, 0.75, 'van', 4.5, 1.75, 2.0, '#f08a2a', { twoTone: '#f2f2f2', rack: true, shape: { nose: 0.95, cab: [0.02, 0.06, 1, 1] } }), // VW camper
  c('tractor', 'Farmhand', 'Fun', 1200, 45, 5, 0.7, 0.8, 'tractor', 3.8, 2.0, 2.7, '#2f9a3a'),
  c('softserve', 'Soft Serve', 'Fun', 1500, 70, 6, 0.7, 0.75, 'van', 5.2, 2.0, 2.6, '#f7f2ea', { cone: true, stripes: '#ff8ac8' }), // ice cream van
  c('kart', 'Go-Kart', 'Fun', 2000, 75, 18, 1.65, 1.5, 'kart', 1.9, 1.3, 0.7, '#ffd21a'),
  c('bigred', 'Big Red', 'Fun', 3500, 70, 5, 0.55, 0.7, 'bus2', 11, 2.55, 4.4, '#d8202a'), // double-decker bus
  c('limo', 'Stretch', 'Fun', 4000, 120, 12, 0.6, 0.8, 'limo', 7.5, 1.9, 1.45, '#16181d'),
  c('police', 'Interceptor', 'Fun', 5000, 150, 22, 1.0, 1.1, 'saloon', 4.95, 1.88, 1.48, '#f2f2f2', { police: true, stripes: '#1f45b8' }),
  c('fire', 'Fire Engine', 'Fun', 6000, 80, 8, 0.6, 0.75, 'fire', 9.5, 2.5, 3.2, '#d8202a'),
  c('monster', 'Crusher', 'Fun', 7000, 100, 18, 0.8, 0.7, 'pickup', 5.0, 2.4, 3.2, '#3a7bff', { big: true, stripes: '#ffd21a' }), // monster truck
  c('rig', 'Big Rig', 'Fun', 9000, 95, 10, 0.55, 0.75, 'rig', 6.5, 2.5, 3.6, '#f2f2f2'), // lorry cab
];

// 0-60 time in seconds using the game's acceleration curve (Infinity if it can't reach 60)
export function zeroToSixty(car) {
  if (car.top < 60) return Infinity;
  let v = 0, t = 0;
  while (v < 60 && t < 60) { v += car.accel * (1 - (v / (car.top + 20)) * 0.5) * 0.01; t += 0.01; }
  return t;
}
export const handlingScore = (car) => Math.round(Math.min(10, (car.steer * car.grip) / 2.64 * 10) * 10) / 10;

// ------------------------------------------------------------------ 3D models
// Side profile templates. belt = window-line height, nose / tail = height of front / back as a share of the belt,
// cab = [windscreen base, roof front, roof back, rear window base] as shares of the length from the front.
const TPL = {
  hatch: { belt: 0.5, nose: 0.72, tail: 0.95, cab: [0.3, 0.44, 0.9, 0.97], cabW: 0.88 },
  beetle: { belt: 0.42, nose: 0.55, tail: 0.6, cab: [0.28, 0.4, 0.6, 0.86], cabW: 0.82 },
  saloon: { belt: 0.5, nose: 0.75, tail: 0.92, cab: [0.3, 0.44, 0.7, 0.82], cabW: 0.86 },
  estate: { belt: 0.5, nose: 0.75, tail: 0.95, cab: [0.28, 0.4, 0.95, 0.98], cabW: 0.88 },
  coupe: { belt: 0.48, nose: 0.62, tail: 0.9, cab: [0.33, 0.48, 0.68, 0.86], cabW: 0.84 },
  nine: { belt: 0.46, nose: 0.45, tail: 0.7, cab: [0.32, 0.46, 0.6, 0.96], cabW: 0.8 },
  wedge: { belt: 0.5, nose: 0.3, tail: 0.95, cab: [0.26, 0.44, 0.6, 0.84], cabW: 0.74 },
  muscle: { belt: 0.56, nose: 0.85, tail: 0.9, cab: [0.4, 0.52, 0.7, 0.84], cabW: 0.82 },
  roadster: { belt: 0.6, nose: 0.6, tail: 0.9, cab: [0.4, 0.47, 0.47, 0.47], cabW: 0.86, open: true },
  cab: { belt: 0.45, nose: 0.8, tail: 0.9, cab: [0.3, 0.4, 0.85, 0.93], cabW: 0.9 },
  van: { belt: 0.45, nose: 0.75, tail: 1, cab: [0.08, 0.22, 1, 1], cabW: 1, panel: true },
  pickup: { belt: 0.55, nose: 0.85, tail: 0.9, cab: [0.3, 0.38, 0.56, 0.6], cabW: 0.9 },
  limo: { belt: 0.5, nose: 0.75, tail: 0.92, cab: [0.22, 0.3, 0.84, 0.9], cabW: 0.86 },
};

const lerp = (a, b, t) => a + (b - a) * t;
function extrude(pts, width, bevel = 0.04) {
  const sh = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
  const d = Math.max(0.01, width - bevel * 2);
  const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, steps: 1, curveSegments: 4 });
  g.translate(0, 0, -d / 2); g.rotateY(-Math.PI / 2); // profile x -> world z (front = -z)
  return g;
}
const wheelGeos = new Map();
function wheelGeo(r, w) {
  const k = r + ':' + w;
  if (!wheelGeos.has(k)) wheelGeos.set(k, new THREE.CylinderGeometry(r, r, w, 14).rotateZ(Math.PI / 2));
  return wheelGeos.get(k);
}
// add a mesh tagged with a material key (filled in per colour when the model is cloned)
function part(g, geo, key, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo || BOX, null);
  m.userData.m = key; m.position.set(x, y, z); m.scale.set(sx, sy, sz); g.add(m); return m;
}
const bx = (g, key, sx, sy, sz, x, y, z) => part(g, BOX, key, x, y, z, sx, sy, sz);
function wheel(g, r, w, x, y, z) {
  part(g, wheelGeo(r, w), 'tire', x, y, z);
  part(g, wheelGeo(r * 0.55, w + 0.02), 'hub', x, y, z);
}
function lights(g, W, frontY, rearY, L, fz = -L / 2 - 0.05, rz = L / 2 + 0.05) {
  for (const s of [-1, 1]) {
    bx(g, 'head', W * 0.22, 0.11, 0.06, s * W * 0.32, frontY, fz);
    bx(g, 'tail', W * 0.24, 0.12, 0.06, s * W * 0.33, rearY, rz);
  }
}

function genericModel(g, s) {
  const T = { ...TPL[s.tpl], ...(s.ex.shape || {}) };
  const L = s.len, W = s.w, H = s.h;
  const big = s.ex.big;
  const wr = big ? 0.9 : s.h > 2 ? 0.42 : 0.33;
  const gc = big ? 1.25 : wr * 0.55;
  const belt = gc + (H - gc) * T.belt, noseY = gc + (belt - gc) * T.nose, tailY = gc + (belt - gc) * T.tail;
  const f = -L / 2, X = (fr) => f + L * fr;
  const [ws, rf, rr, rb] = T.cab;
  const body = [[f, gc + 0.06], [f, noseY], [X(ws), belt], [Math.max(X(ws), X(rb)), belt], [L / 2, tailY], [L / 2, gc + 0.06], [L / 2 - 0.1, gc], [f + 0.1, gc]];
  part(g, extrude(body, W), 'body');
  const roofY = H;
  if (!T.open) {
    const A = [X(ws), belt], B = [X(rf), roofY], C = [X(rr), roofY], D = [X(rb), belt];
    part(g, extrude([A, B, C, D], W * T.cabW, 0.03), 'roof');
    const k = 0.78, gy = lerp(belt, roofY, k);
    let glass;
    if (T.panel) {
      const gx = lerp(A[0], B[0], k) - 0.03;
      glass = [[A[0] - 0.03, belt + 0.02], [gx, gy], [X(rf) + L * 0.12, gy], [X(rf) + L * 0.12, belt + 0.02]];
    } else {
      glass = [[A[0] - 0.03, belt + 0.02], [lerp(A[0], B[0], k) - 0.03, gy], [lerp(D[0], C[0], k) + 0.03, gy], [D[0] + 0.03, belt + 0.02]];
    }
    part(g, extrude(glass, W * T.cabW + 0.05, 0.02), 'glass');
  } else {
    // open top: windscreen, seats and roll hoops
    const wz = X(ws);
    const scr = bx(g, 'glass', W * 0.8, 0.38, 0.05, 0, belt + 0.16, wz); scr.rotation.x = -0.6;
    for (const sx of [-1, 1]) {
      bx(g, 'dark', W * 0.3, 0.45, 0.12, sx * W * 0.2, belt + 0.18, wz + L * 0.2);
      bx(g, 'dark', W * 0.32, 0.08, 0.5, sx * W * 0.2, belt - 0.02, wz + L * 0.12);
    }
  }
  // wheels
  const wx = big ? W / 2 + 0.15 : W / 2 - 0.07, ww = big ? 0.7 : 0.26, wz = L / 2 - Math.min(L * 0.18, 1.0);
  for (const z of [-wz, wz]) for (const sx of [-1, 1]) wheel(g, wr, ww, sx * wx, wr, z);
  if (big) { // suspension struts
    for (const z of [-wz, wz]) bx(g, 'dark', W * 0.9, 0.18, 0.18, 0, wr, z);
  }
  lights(g, W, Math.max(gc + 0.1, noseY - 0.1), Math.max(gc + 0.12, tailY - 0.12), L);
  // extras
  const ex = s.ex;
  if (ex.wing) {
    const wzp = L / 2 - 0.3, top = tailY + ex.wing;
    bx(g, 'dark', W * 0.94, 0.06, 0.38, 0, top, wzp);
    for (const sx of [-1, 1]) bx(g, 'dark', 0.06, ex.wing, 0.18, sx * W * 0.32, tailY + ex.wing / 2, wzp);
  }
  const hoodLen = X(ws) - f, hoodAng = Math.atan2(belt - noseY, hoodLen);
  if (ex.scoop) {
    const sc = bx(g, 'dark', W * 0.3, 0.12, hoodLen * 0.35, 0, lerp(noseY, belt, 0.55) + 0.07, f + hoodLen * 0.55);
    sc.rotation.x = -hoodAng;
  }
  if (ex.stripes) {
    for (const sx of [-1, 1]) {
      const st = bx(g, 'stripe', 0.2, 0.02, Math.hypot(hoodLen, belt - noseY), sx * 0.17, (noseY + belt) / 2 + 0.045, f + hoodLen / 2);
      st.rotation.x = -hoodAng;
      if (!T.open && !T.panel) bx(g, 'stripe', 0.2, 0.02, L * (rr - rf), sx * 0.17, roofY + 0.035, X((rf + rr) / 2));
      if (rb < 0.95) bx(g, 'stripe', 0.2, 0.02, L * (1 - rb) * 0.95, sx * 0.17, belt + 0.045, X((rb + 1) / 2));
    }
  }
  if (ex.taxi) bx(g, 'yellow', 0.55, 0.16, 0.25, 0, roofY + 0.1, X((rf + rr) / 2));
  if (ex.police) {
    const z = X((rf + rr) / 2);
    bx(g, 'dark', W * 0.7, 0.06, 0.3, 0, roofY + 0.05, z);
    const r = bx(g, 'red', W * 0.32, 0.14, 0.26, -W * 0.18, roofY + 0.14, z);
    const b = bx(g, 'blue', W * 0.32, 0.14, 0.26, W * 0.18, roofY + 0.14, z);
    g.userData.flash = [r, b];
  }
  if (ex.cone) { // giant ice cream on the roof
    const z = X(0.45);
    part(g, new THREE.ConeGeometry(0.35, 0.9, 10).rotateX(Math.PI), 'wafer', 0, roofY + 0.5, z);
    part(g, new THREE.SphereGeometry(0.42, 10, 8), 'white', 0, roofY + 1.0, z);
    part(g, new THREE.SphereGeometry(0.15, 8, 6), 'red', 0.1, roofY + 1.38, z);
  }
  if (ex.rack) bx(g, 'dark', W * 0.8, 0.08, L * 0.55, 0, roofY + 0.1, X(0.55));
}

function busModel(g, s) { // double-decker
  const L = s.len, W = s.w, H = s.h, wr = 0.52;
  bx(g, 'body', W, H - 0.35, L, 0, 0.35 + (H - 0.35) / 2, 0);
  for (const y of [1.55, 3.3]) bx(g, 'glass', W + 0.04, 0.75, L * 0.94, 0, y, 0.1);
  bx(g, 'glass', W * 0.92, 1.2, 0.06, 0, 1.6, -L / 2 - 0.02);
  bx(g, 'glass', W * 0.92, 0.75, 0.06, 0, 3.3, -L / 2 - 0.02);
  bx(g, 'yellow', W * 0.6, 0.3, 0.07, 0, H - 0.35, -L / 2 - 0.03);
  bx(g, 'roof', W * 0.98, 0.1, L * 0.98, 0, H + 0.02, 0);
  for (const z of [-L * 0.32, L * 0.3]) for (const sx of [-1, 1]) wheel(g, wr, 0.32, sx * (W / 2 - 0.12), wr, z);
  lights(g, W, 0.75, 0.85, L);
}
function fireModel(g, s) {
  const L = s.len, W = s.w, H = s.h, wr = 0.5, cabL = 2.6;
  bx(g, 'body', W, 2.4, cabL, 0, 1.55, -L / 2 + cabL / 2);
  bx(g, 'glass', W + 0.04, 0.8, cabL * 0.7, 0, 2.15, -L / 2 + cabL * 0.4);
  bx(g, 'glass', W * 0.92, 0.8, 0.06, 0, 2.15, -L / 2 - 0.02);
  bx(g, 'body', W, 2.3, L - cabL - 0.1, 0, 1.5, cabL / 2 + 0.05);
  bx(g, 'chrome', W + 0.02, 0.18, L - cabL - 0.3, 0, 1.1, cabL / 2 + 0.05);
  bx(g, 'white', W + 0.02, 0.12, L * 0.98, 0, 0.85, 0);
  for (const sx of [-1, 1]) bx(g, 'chrome', 0.1, 0.1, L * 0.75, sx * 0.45, 2.85, 0.6);
  for (let i = 0; i < 12; i++) bx(g, 'chrome', 0.9, 0.06, 0.08, 0, 2.85, -2.2 + i * 0.6);
  const r = bx(g, 'red', W * 0.35, 0.16, 0.3, -W * 0.2, 2.85, -L / 2 + 0.6);
  const b = bx(g, 'blue', W * 0.35, 0.16, 0.3, W * 0.2, 2.85, -L / 2 + 0.6);
  g.userData.flash = [r, b];
  for (const z of [-L * 0.3, L * 0.22, L * 0.36]) for (const sx of [-1, 1]) wheel(g, wr, 0.34, sx * (W / 2 - 0.12), wr, z);
  lights(g, W, 0.95, 0.95, L);
}
function rigModel(g, s) {
  const L = s.len, W = s.w, wr = 0.52, cabL = 2.4;
  bx(g, 'body', W, 2.8, cabL, 0, 1.9, -L / 2 + cabL / 2);
  bx(g, 'glass', W * 0.92, 0.9, 0.06, 0, 2.55, -L / 2 - 0.02);
  bx(g, 'glass', W + 0.04, 0.8, 1.0, 0, 2.55, -L / 2 + 0.6);
  bx(g, 'body', W * 0.95, 0.6, 1.0, 0, 3.6, -L / 2 + 0.8); // roof fairing
  bx(g, 'chrome', W * 0.85, 0.55, 0.08, 0, 0.95, -L / 2 - 0.03); // grille
  bx(g, 'dark', W * 0.8, 0.35, L - cabL, 0, 0.75, cabL / 2);
  bx(g, 'dark', 1.4, 0.15, 1.4, 0, 1.0, L / 2 - 1.4); // fifth wheel
  for (const sx of [-1, 1]) part(g, new THREE.CylinderGeometry(0.09, 0.09, 2.2, 8), 'chrome', sx * (W / 2 - 0.15), 3.2, -L / 2 + cabL + 0.1);
  for (const z of [-L / 2 + 1.2, L / 2 - 1.9, L / 2 - 0.8]) for (const sx of [-1, 1]) wheel(g, wr, 0.34, sx * (W / 2 - 0.12), wr, z);
  lights(g, W, 1.0, 0.9, L);
}
function tractorModel(g, s) {
  const L = s.len, W = s.w;
  bx(g, 'body', 0.9, 0.9, 1.9, 0, 1.15, -L / 2 + 0.95);
  bx(g, 'dark', 0.95, 0.2, 0.3, 0, 0.85, -L / 2 + 0.2);
  bx(g, 'glass', 1.3, 1.3, 1.3, 0, 2.0, L / 2 - 1.2);
  bx(g, 'roof', 1.4, 0.1, 1.45, 0, 2.7, L / 2 - 1.2);
  bx(g, 'body', 1.2, 0.6, 1.4, 0, 1.0, L / 2 - 1.2);
  part(g, new THREE.CylinderGeometry(0.07, 0.07, 1.3, 8), 'dark', 0.25, 2.1, -L / 2 + 0.7);
  for (const sx of [-1, 1]) { wheel(g, 0.48, 0.32, sx * 0.75, 0.48, -L / 2 + 0.6); wheel(g, 0.9, 0.55, sx * (W / 2 - 0.25), 0.9, L / 2 - 1.2); }
  lights(g, 0.9, 1.15, 1.3, L, -L / 2 - 0.02, L / 2 - 0.4);
}
function tuktukModel(g, s) {
  const L = s.len, W = s.w;
  bx(g, 'body', 0.8, 0.9, 0.7, 0, 0.75, -L / 2 + 0.4);
  bx(g, 'body', W, 0.6, L * 0.6, 0, 0.55, L * 0.15);
  bx(g, 'dark', W * 0.8, 0.5, 0.5, 0, 1.0, L * 0.25);
  bx(g, 'glass', 0.9, 0.5, 0.05, 0, 1.4, -L / 2 + 0.6);
  bx(g, 'yellow', W + 0.1, 0.12, L * 0.85, 0, s.h, 0.05);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) bx(g, 'dark', 0.06, s.h - 0.85, 0.06, x * (W / 2 - 0.05), 0.85 + (s.h - 0.85) / 2, z * L * 0.38);
  wheel(g, 0.28, 0.18, 0, 0.28, -L / 2 + 0.35);
  for (const sx of [-1, 1]) wheel(g, 0.3, 0.2, sx * (W / 2 - 0.05), 0.3, L / 2 - 0.5);
  lights(g, 0.7, 1.05, 0.6, L);
}
function kartModel(g, s) {
  const L = s.len, W = s.w;
  bx(g, 'body', W * 0.7, 0.12, L * 0.9, 0, 0.18, 0);
  bx(g, 'body', W * 0.6, 0.2, 0.35, 0, 0.25, -L / 2 + 0.2);
  bx(g, 'dark', 0.5, 0.45, 0.35, 0, 0.45, 0.3);
  bx(g, 'jacket', 0.45, 0.45, 0.3, 0, 0.62, 0.15);
  part(g, new THREE.SphereGeometry(0.2, 10, 8), 'helmet', 0, 1.0, 0.12);
  bx(g, 'glass', 0.3, 0.1, 0.05, 0, 1.0, -0.06);
  part(g, new THREE.CylinderGeometry(0.05, 0.05, 0.4, 6), 'chrome', 0.0, 0.62, 0.55);
  for (const [z, r] of [[-L / 2 + 0.3, 0.2], [L / 2 - 0.3, 0.24]]) for (const sx of [-1, 1]) wheel(g, r, 0.24, sx * (W / 2 - 0.1), r, z);
  lights(g, 0.5, 0.3, 0.3, L);
}
function f1Model(g, s) {
  const L = s.len, W = s.w;
  const nose = [[-L / 2, 0.15], [-L / 2, 0.3], [-L * 0.1, 0.55], [L * 0.1, 0.7], [L * 0.38, 0.62], [L / 2, 0.45], [L / 2, 0.15]];
  part(g, extrude(nose, 0.55, 0.05), 'body');
  for (const sx of [-1, 1]) bx(g, 'body', 0.38, 0.38, L * 0.32, sx * 0.42, 0.38, L * 0.12);
  bx(g, 'dark', 0.45, 0.2, 0.6, 0, 0.62, -L * 0.03);
  part(g, new THREE.SphereGeometry(0.2, 10, 8), 'helmet', 0, 0.82, 0.0);
  bx(g, 'body', W * 0.95, 0.05, 0.45, 0, 0.12, -L / 2 + 0.25);
  bx(g, 'body', W * 0.72, 0.05, 0.4, 0, 0.95, L / 2 - 0.25);
  for (const sx of [-1, 1]) bx(g, 'dark', 0.05, 0.6, 0.45, sx * W * 0.36, 0.7, L / 2 - 0.25);
  for (const [z, r, w] of [[-L / 2 + 1.0, 0.33, 0.32], [L / 2 - 0.75, 0.36, 0.42]]) for (const sx of [-1, 1]) wheel(g, r, w, sx * (W / 2 - w / 2), r, z);
  bx(g, 'tail', 0.15, 0.1, 0.05, 0, 0.35, L / 2 + 0.03);
  bx(g, 'head', 0.25, 0.06, 0.05, 0, 0.25, -L / 2 - 0.04);
}

const BUILDERS = { bus2: busModel, fire: fireModel, rig: rigModel, tractor: tractorModel, tuktuk: tuktukModel, kart: kartModel, f1: f1Model };
const protos = new Map();
function proto(spec) {
  if (!protos.has(spec.id)) {
    const g = new THREE.Group();
    (BUILDERS[spec.tpl] || genericModel)(g, spec);
    const fl = g.userData.flash;
    g.userData = { flashIdx: fl ? fl.map((m) => g.children.indexOf(m)) : [] };
    protos.set(spec.id, g);
  }
  return protos.get(spec.id);
}

export function buildVehicle(spec, color, ghost = false) {
  const p = proto(spec);
  const g = p.clone(true);
  const M = {
    body: lam(color), roof: lam(spec.ex.twoTone || color), glass: lam('#141c26'), dark: lam('#17181c'),
    tire: lam('#0d0d0f'), hub: lam('#b9bdc4'), chrome: lam('#c9cdd3'), head: basic('#fff7d6'), tail: basic('#ff2a2a'),
    stripe: lam(spec.ex.stripes || '#ffffff'), yellow: basic('#ffd21a'), red: basic('#ff2030'), blue: basic('#2a6bff'),
    white: lam('#fff6ee'), wafer: lam('#d9a45a'), jacket: lam('#e8233a'), helmet: lam('#f2f2f2'),
  };
  g.traverse((o) => { if (o.isMesh) o.material = ghost ? GHOST_MAT : M[o.userData.m] || M.body; });
  if (!ghost) {
    const sh = new THREE.Mesh(SHADOW_GEO, SHADOW_MAT);
    sh.scale.set(spec.w * 1.15, 1, spec.len * 1.06); sh.position.y = 0.02; g.add(sh);
  }
  // re-link flashing lights on the clone
  const flash = p.userData.flashIdx.map((i) => g.children[i]);
  g.userData = { len: spec.len, w: spec.ex.big ? spec.w + 0.3 : spec.w, flash };
  return g;
}
export const carById = (id) => CARS.find((x) => x.id === id) || CARS[0];
