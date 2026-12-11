// The 8 places to throw: scenery, light, weather, ambient sound and the targets in each.
import * as THREE from 'three';
import { M, metal, wood, box, cyl, sph, cone, tor, plane, shape, groundTex, cachedTex, canvasTex, makeSky, WIND } from './lib.js';
import { tree, bush, rock, mountains, hills, fence, crate, barrel, hay, torii, post, buildPerson, R } from './scenery.js';
import { grass, flowers, rain, snowfall, motes, petals, leaves, campfire, birds, butterflies, flag, tumbleweeds, driftClouds, swinger, lightShaft, rainyGlass } from './fx.js';
import { Prop, makeDartboard, makeArcheryBoss, makeLog, Dummy, IceStack, Gong, Popper, KnifeBoard } from './targets.js';

const PI = Math.PI, H = PI / 2, TAU = PI * 2;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const rand = R;

// ---------- shared bits ----------
function sky(s, top, bot, sun, sunCol, stars = false) { s.add(makeSky(top, bot, sun, sunCol, stars)); }
function sunLight(s, dir, col, I, cz, ext = 9) {
  const d = new THREE.DirectionalLight(col, I);
  d.position.copy(dir).normalize().multiplyScalar(30).add(V(0, 0, cz)); d.target.position.set(0, 0, cz);
  d.castShadow = true;
  Object.assign(d.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: 1, far: 80 });
  d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -0.0004; d.shadow.normalBias = 0.03;
  s.add(d, d.target); return d;
}
function floorMesh(s, tex, size = 300, r = 0.95, extra = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ map: tex, roughness: r, ...extra }));
  m.rotation.x = -H; m.receiveShadow = true; s.add(m); return m;
}
function tex(key, w, h, draw, rep) { return cachedTex(key, w, h, draw, rep); }
const speck = (x, w, h, n, a, cols) => { for (let i = 0; i < n; i++) { x.globalAlpha = rand(0.03, a); x.fillStyle = cols[(Math.random() * cols.length) | 0]; const s = rand(1, 3); x.fillRect(Math.random() * w, Math.random() * h, s, s); } x.globalAlpha = 1; };
function propFrom(game, s, colliders) { const g = new THREE.Group(); s.add(g); return { g, prop: () => new Prop(game, g, colliders) }; }

// =====================================================================
export const MAPS = [
  // -------------------------------------------------------------------
  {
    id: 'pub', name: 'The Pub', emoji: '🎯', blurb: 'Darts on a rainy night', card: ['#4a2a18', '#1a0e08'],
    build(s, fx, game) {
      const W = 6.4, HT = 3, Z0 = -3.6, Z1 = 6;
      s.background = new THREE.Color(0x120c08);
      // floor boards
      const floorTex = tex('pubfloor', 512, 512, (x, w, h) => {
        for (let i = 0; i < 8; i++) { x.fillStyle = ['#5a3a22', '#4e321c', '#623f25', '#553620'][i % 4]; x.fillRect(0, i * 64, w, 64); x.fillStyle = 'rgba(0,0,0,0.55)'; x.fillRect(0, i * 64, w, 3); x.fillRect((i * 173) % w, i * 64, 3, 64); }
        for (let i = 0; i < 900; i++) { x.globalAlpha = 0.08; x.fillStyle = Math.random() < 0.5 ? '#000' : '#a07850'; x.fillRect(rand(0, w), rand(0, h), rand(10, 60), 1.5); }
        x.globalAlpha = 1;
      }, [3, 6]);
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, Z1 - Z0), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55 }));
      fl.rotation.x = -H; fl.position.z = (Z0 + Z1) / 2; fl.receiveShadow = true; s.add(fl);
      // walls: dark panelling below, green paper above
      const paper = tex('pubpaper', 256, 256, (x, w) => { x.fillStyle = '#1d3a2c'; x.fillRect(0, 0, w, w); x.strokeStyle = 'rgba(200,170,90,0.25)'; x.lineWidth = 2; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.ellipse(i * 64 + 32, j * 64 + 32, 14, 24, 0, 0, TAU); x.stroke(); x.beginPath(); x.moveTo(i * 64 + 32, j * 64 + 4); x.lineTo(i * 64 + 32, j * 64 + 60); x.stroke(); } speck(x, w, w, 2000, 0.15, ['#000', '#3a5a4a']); }, [6, 2]);
      const panel = tex('pubpanel', 256, 128, (x, w, h) => { x.fillStyle = '#3a2214'; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { x.strokeStyle = '#26150c'; x.lineWidth = 6; x.strokeRect(i * 64 + 8, 14, 48, h - 28); x.strokeStyle = 'rgba(255,200,140,0.12)'; x.lineWidth = 2; x.strokeRect(i * 64 + 11, 17, 42, h - 34); } }, [4, 1]);
      const wallP = new THREE.MeshStandardMaterial({ map: paper, roughness: 0.9 }), wallW = new THREE.MeshStandardMaterial({ map: panel, roughness: 0.6 });
      const wall = (w, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); plane(g, wallW, w, 1.1, 0, 0.55, 0).receiveShadow = true; plane(g, wallP, w, HT - 1.1, 0, 1.1 + (HT - 1.1) / 2, 0).receiveShadow = true; box(g, wood(0x2a170c), w, 0.06, 0.05, 0, 1.12, 0.02); return g; };
      wall(W, 0, Z0, 0); wall(Z1 - Z0, -W / 2, (Z0 + Z1) / 2, H); wall(Z1 - Z0, W / 2, (Z0 + Z1) / 2, -H); wall(W, 0, Z1, PI);
      plane(s, M(0x1a120c, { r: 1 }), W, Z1 - Z0, 0, HT, (Z0 + Z1) / 2, H, 0, 0);
      for (let z = Z0 + 0.8; z < Z1; z += 1.6) box(s, wood(0x2a1a10), W, 0.18, 0.16, 0, HT - 0.09, z);
      // dartboard cabinet
      const cab = new THREE.Group(); cab.position.set(0, 1.73, Z0 + 0.03); s.add(cab);
      const dark = wood(0x2a1a0e);
      box(cab, dark, 1.15, 1.15, 0.05, 0, 0, 0.025);
      for (const sx of [-1, 1]) {
        const door = new THREE.Group(); door.position.set(sx * 0.575, 0, 0.06); door.rotation.y = sx * -2.2; cab.add(door);
        box(door, dark, 0.58, 1.15, 0.04, sx * 0.29, 0, 0);
        const chalk = tex('chalk' + sx, 256, 512, (x, w, h) => { x.fillStyle = '#1c2420'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(240,240,230,0.85)'; x.font = 'bold 44px Georgia, serif'; x.textAlign = 'center'; x.fillText(sx < 0 ? 'HOME' : 'AWAY', w / 2, 60); x.font = '36px Georgia, serif'; let v = 501; for (let i = 0; i < 8; i++) { x.fillText(v, w / 2, 120 + i * 46); v -= (40 + ((i * 37) % 60)); if (v < 0) break; } x.globalAlpha = 0.08; for (let i = 0; i < 300; i++) { x.fillStyle = '#fff'; x.fillRect(rand(0, w), rand(0, h), rand(2, 30), rand(1, 4)); } });
        plane(door, new THREE.MeshStandardMaterial({ map: chalk, roughness: 1 }), 0.48, 1.02, sx * 0.29, 0, 0.022, 0, sx > 0 ? 0 : 0, 0);
      }
      // black foam surround
      const sur = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.46, 48), M(0x141414, { r: 0.95 })); sur.position.z = 0.055; cab.add(sur);
      const surRim = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.04, 48, 1, true), M(0x0e0e0e, { r: 0.9 })); surRim.rotation.x = H; surRim.position.z = 0.035; cab.add(surRim);
      const back = new Prop(game, cab, [
        { type: 'box', c: V(0, 0, 0.03), h: V(0.575, 0.575, 0.03), surface: 'wood' },
        { type: 'box', round: 'z', c: V(0, 0, 0.055), h: V(0.46, 0.46, 0.012), surface: 'sisal', test: l => Math.hypot(l.x, l.y) > 0.3 },
      ]);
      // oche
      box(s, metal(0xc8a040, 0.3), 1.2, 0.012, 0.05, 0, 0.006, Z0 + 2.37 * 1.3);
      // lamp over the board
      const lampG = new THREE.Group(); lampG.position.set(0, HT, Z0 + 0.85); s.add(lampG);
      cyl(lampG, M(0x111111), 0.006, 0.006, 0.6, 0, -0.3, 0, 0, 0, 0, 4);
      cone(lampG, M(0x1e3a2a, { r: 0.4, m: 0.5, ds: true }), 0.28, 0.2, 0, -0.68, 0, 0, 0, 0, 20);
      sph(lampG, M(0xfff0c8, { e: 0xffe0a0, ei: 3 }), 0.06, 0, -0.74, 0);
      const spot = new THREE.SpotLight(0xffe2b0, 28, 6, 0.75, 0.55, 1.4); spot.position.set(0, HT - 0.72, Z0 + 0.85); spot.target.position.set(0, 1.6, Z0); spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0005; s.add(spot, spot.target);
      lightShaft(s, 0, HT - 0.72, Z0 + 0.85, 0.12, 0.9, 1.9, 0xffe0a8, 0.07, -0.45, 0);
      s.add(new THREE.HemisphereLight(0x8a6a50, 0x1a120c, 0.55));
      const warm = new THREE.PointLight(0xffb070, 5, 9, 1.5); warm.position.set(1.8, 2.4, 1.5); s.add(warm);
      // bar on the right
      const bar = new THREE.Group(); bar.position.set(W / 2 - 0.55, 0, 2.2); s.add(bar);
      box(bar, wood(0x4a2a16), 0.6, 1.05, 4, 0, 0.525, 0); box(bar, wood(0x2e1a0e), 0.75, 0.06, 4.1, -0.05, 1.08, 0);
      box(bar, metal(0xc8a040, 0.3), 0.04, 0.04, 4, -0.36, 0.2, 0);
      for (let i = 0; i < 4; i++) { const st = new THREE.Group(); st.position.set(-0.75, 0, -1.4 + i * 0.9); bar.add(st); cyl(st, metal(0x2a2a2a, 0.4), 0.025, 0.025, 0.75, 0, 0.375, 0, 0, 0, 0, 6); cyl(st, M(0x6a1a1a, { r: 0.5 }), 0.2, 0.2, 0.08, 0, 0.78, 0, 0, 0, 0, 16); }
      for (let i = 0; i < 3; i++) { cyl(bar, metal(0xd8d0b0, 0.2), 0.02, 0.025, 0.35, -0.1, 1.28, -1 + i * 0.4, 0, 0, 0, 8); box(bar, M([0x1a1a1a, 0xc8a040, 0x8a1a1a][i]), 0.05, 0.12, 0.03, -0.12, 1.44, -1 + i * 0.4); }
      // shelves of bottles on the right wall
      for (let r = 0; r < 2; r++) { box(s, wood(0x2e1a0e), 0.25, 0.03, 3, W / 2 - 0.13, 1.5 + r * 0.5, 2.2); for (let i = 0; i < 12; i++) { const c = [0x3a6a2a, 0x8a4a1a, 0xd8c890, 0x2a3a6a, 0x6a1a2a][(i + r) % 5]; cyl(s, M(c, { r: 0.1, t: 0.75 }), 0.035, 0.04, 0.26, W / 2 - 0.13, 1.645 + r * 0.5, 0.9 + i * 0.22, 0, 0, 0, 10); } }
      // window on the left with rain outside
      const win = new THREE.Group(); win.position.set(-W / 2 + 0.01, 1.7, 0.6); win.rotation.y = H; s.add(win);
      box(win, wood(0x2a170c), 1.6, 0.08, 0.1, 0, 0.62, 0); box(win, wood(0x2a170c), 1.6, 0.08, 0.1, 0, -0.62, 0);
      for (const x of [-0.78, 0, 0.78]) box(win, wood(0x2a170c), 0.07, 1.3, 0.1, x, 0, 0);
      box(win, wood(0x2a170c), 1.6, 0.05, 0.08, 0, 0, 0);
      plane(win, rainyGlass(1.5, 1.2), 1.5, 1.2, 0, 0, 0.02);
      const night = plane(win, M(0x0a1424, { e: 0x0a1830, ei: 0.6 }), 4, 3, 0, 0, -1.6); night.material.fog = false;
      // street lamp glow outside
      sph(win, M(0xffd890, { e: 0xffc060, ei: 3 }), 0.08, 0.9, 0.7, -1.5);
      rain(fx, { area: [-W / 2 - 3, -W / 2 - 0.3, -1.6, 2.8], top: 4, count: 500, wind: 0.4, ripples: 0, color: 0x8898b0, opacity: 0.5 });
      // pictures
      for (const [z, c] of [[-1.6, 0x6a3a2a], [3.2, 0x2a4a6a]]) { const pic = new THREE.Group(); pic.position.set(-W / 2 + 0.03, 2.1, z); pic.rotation.y = H; s.add(pic); box(pic, wood(0x8a6a2a), 0.62, 0.48, 0.04, 0, 0, 0); plane(pic, M(c, { r: 1 }), 0.52, 0.38, 0, 0, 0.025); }
      // fireplace
      const fp = new THREE.Group(); fp.position.set(W / 2 - 0.05, 0, -1.5); fp.rotation.y = -H; s.add(fp);
      const brick = new THREE.MeshStandardMaterial({ map: groundTex('bricks', 0x6a2a1a, 0x8a3a22, 2), roughness: 0.95 });
      box(fp, brick, 1.4, 1.1, 0.5, 0, 0.55, 0.1); box(fp, M(0x0a0806, { r: 1 }), 0.8, 0.7, 0.3, 0, 0.35, 0.22); box(fp, wood(0x2a170c), 1.6, 0.08, 0.6, 0, 1.14, 0.12);
      campfire(fx, W / 2 - 0.25, -1.5, 0.45);
      // dust in the lamp light
      motes(fx, [-1, 1, 0.9, 2.6, Z0 + 0.1, Z0 + 1.8], 220);
      // flickering lamp
      let flick = 0;
      return {
        floor: 0, ground: 'floor', mu: 0.45, env: 'room', exposure: 1.05,
        focus: V(0, 1.73, Z0 + 0.09), halfW: 0.36, dists: [2.6, 3.1, 4.5], label: ['Close', 'Oche', 'Far'],
        slots: [{ make: () => makeDartboard(game), pos: V(0, 1.73, Z0 + 0.105) }],
        props: [back],
        ambient: [{ name: 'Rain', vol: 0.45, lowpass: 900 }, { name: 'Fire', vol: 0.18 }],
        update(dt, T) {
          flick -= dt;
          spot.intensity = 28 * (flick > 0 ? 0.55 + Math.random() * 0.3 : 1) * (0.97 + Math.sin(T * 50) * 0.01);
          if (flick < -rand(4, 12)) flick = rand(0.05, 0.18);
        },
      };
    },
  },
  // -------------------------------------------------------------------
  {
    id: 'meadow', name: 'Archery Meadow', emoji: '🏹', blurb: 'Long grass, butterflies, a straw boss', card: ['#5ab04a', '#2a6a3a'],
    build(s, fx, game) {
      const sun = V(0.5, 0.75, 0.3);
      sky(s, 0x4a90e0, 0xcfe8f5, sun, 0xfff2c8);
      s.fog = new THREE.Fog(0xcfe0e8, 40, 200);
      s.add(new THREE.HemisphereLight(0xbfe0ff, 0x5a6a30, 1.1));
      sunLight(s, sun, 0xfff0d0, 2.6, -8, 12);
      floorMesh(s, groundTex('grass', 0x5a8a34, 0x7aa848, 80));
      // grass everywhere; a mown path to the target
      const path = (x, z) => Math.abs(x) < 0.6 && z < 1 && z > -10;
      grass(fx, { area: [-12, 12, -30, 4], count: 26000, h: [0.25, 0.6], skip: path, dense: 1.3, clump: 12 });
      grass(fx, { area: [-0.65, 0.65, -10, 1], count: 1800, h: [0.06, 0.13], colors: [0x7aa84a, 0x8ab85a] });
      flowers(fx, { area: [-10, 10, -24, 2], count: 260, skip: path, colors: [0xffffff, 0xffd84a, 0xc86ad8, 0xff6a6a] });
      // trees and hills
      for (const [x, z, sc] of [[-7, -14, 1.5], [-9, -6, 1.3], [8, -12, 1.6], [10, -4, 1.2], [-4, -22, 1.8], [5, -24, 1.7], [-12, -18, 1.4], [13, -18, 1.5]]) tree(s, x, z, sc);
      hills(s, 0x5a8a40, 12, 70); hills(s, 0x6a9a50, 8, 110);
      for (let i = 0; i < 10; i++) bush(s, rand(-11, 11), rand(-26, -14), rand(0.8, 1.4), [0x3f7a32, 0x4a8a3a][i % 2]);
      fence(s, -12, 12, -20, 1, 0xa07a52, false);
      hay(s, -2.2, -12.6, 0.3); hay(s, 2.4, -12.8, -0.2); hay(s, 2.2, -12.4, 0.1);
      // A-frame stand
      const st = new THREE.Group(); st.position.set(0, 0, -11); s.add(st);
      const sw = wood(0x8a6a42);
      for (const sx of [-1, 1]) box(st, sw, 0.08, 2.0, 0.08, sx * 0.55, 0.95, 0.05, -0.2, 0, sx * 0.12);
      box(st, sw, 0.08, 2.1, 0.08, 0, 0.95, -0.55, 0.45, 0, 0);
      box(st, sw, 1.3, 0.08, 0.1, 0, 0.62, 0.15);
      const stand = new Prop(game, st, [
        { type: 'box', c: V(-0.55, 0.95, 0.05), h: V(0.04, 1, 0.04), surface: 'wood' },
        { type: 'box', c: V(0.55, 0.95, 0.05), h: V(0.04, 1, 0.04), surface: 'wood' },
        { type: 'box', c: V(0, 0.62, 0.15), h: V(0.65, 0.04, 0.05), surface: 'wood' },
      ]);
      // quiver bench near the player
      box(s, wood(0x8a6a42), 1.2, 0.06, 0.35, -1.6, 0.45, -0.5); for (const x of [-2.1, -1.1]) box(s, wood(0x7a5a32), 0.06, 0.45, 0.3, x, 0.22, -0.5);
      butterflies(fx, { area: [-6, 6, -14, -1], count: 7 });
      birds(fx, { x: 0, z: -40, y: 22, radius: 25, count: 5, color: 0x2a2a30, scale: 0.7 });
      driftClouds(fx, 10, 32);
      leaves(fx, { box: [-10, 10, 2, 5, -20, 0], count: 50, sources: [V(-7, 3.4, -14), V(-9, 3, -6), V(8, 3.6, -12), V(10, 2.8, -4)] });
      let bird = 3;
      return {
        floor: 0, ground: 'grass', mu: 0.7, env: { top: 0x4a90e0, bot: 0xcfe8f5, sun, sunCol: 0xfff2c8 },
        focus: V(0, 1.27, -11), halfW: 0.75, dists: [7, 11, 16],
        slots: [{ make: () => { const t = makeArcheryBoss(game); t.group.rotation.x = -0.2; return t; }, pos: V(0, 1.27, -10.9) }],
        props: [stand],
        ambient: [{ name: 'Wind2', vol: 0.18 }, { name: 'Bird', vol: 0.3 }],
        update(dt, T) { WIND.uStrength.value = 0.8 + 0.25 * Math.sin(T * 0.13); },
      };
    },
  },
  // -------------------------------------------------------------------
  {
    id: 'lumber', name: 'Lumber Camp', emoji: '🪵', blurb: 'Rain, pine trees and a log round', card: ['#4a5a4a', '#1a2420'],
    build(s, fx, game) {
      const sun = V(-0.3, 0.5, -0.6);
      sky(s, 0x4a5560, 0x8a9498, sun, 0x9aa0a8);
      s.fog = new THREE.Fog(0x7a8488, 10, 55);
      s.add(new THREE.HemisphereLight(0xa0acb8, 0x3a3428, 1.25));
      sunLight(s, V(0.4, 0.8, 0.4), 0xc8d0d8, 0.9, -6, 10);
      const mud = groundTex('dirt', 0x4a3a2a, 0x2e241a, 60);
      floorMesh(s, mud, 300, 0.42, { metalness: 0.05 });
      // puddles
      for (const [x, z, r] of [[-1.4, -2.5, 0.7], [1.6, -4.2, 0.9], [-2.4, -7.5, 1.1], [0.4, -9.5, 0.8], [2.8, -1.5, 0.6]]) { const p = new THREE.Mesh(new THREE.CircleGeometry(r, 28), new THREE.MeshStandardMaterial({ color: 0x1a1e22, roughness: 0.03, metalness: 0.2 })); p.rotation.x = -H; p.position.set(x, 0.004, z); p.scale.y = rand(0.5, 0.8); p.receiveShadow = true; s.add(p); }
      grass(fx, { area: [-14, 14, -30, 3], count: 7000, h: [0.12, 0.32], colors: [0x4a5a2a, 0x5a6a32, 0x3a4a22, 0x6a6a3a], skip: (x, z) => Math.abs(x) < 3 && z > -9, clump: 14 });
      for (let i = 0; i < 46; i++) { const a = rand(-PI, 0), d = rand(9, 30), x = Math.cos(a) * d * 1.2, z = Math.sin(a) * d - 3; if (Math.abs(x) < 4 && z > -12) continue; tree(s, x, z, rand(1.1, 2), 'pine'); }
      mountains(s, 0x5a6670, 140, false, 12);
      // log stand
      const st = new THREE.Group(); st.position.set(0, 0, -6); s.add(st);
      const rough = wood(0x6a4a2e);
      for (const sx of [-1, 1]) { box(st, rough, 0.12, 1.25, 0.12, sx * 0.38, 0.55, 0.15, 0, 0, sx * 0.35); box(st, rough, 0.12, 1.25, 0.12, sx * 0.38, 0.55, -0.15, 0, 0, sx * 0.35); }
      box(st, rough, 1.1, 0.1, 0.5, 0, 0.88, 0);
      const stand = new Prop(game, st, [{ type: 'box', c: V(0, 0.88, 0), h: V(0.55, 0.05, 0.25), surface: 'wood' }]);
      // camp
      campfire(fx, -3.4, -4.5, 1);
      for (let i = 0; i < 3; i++) { const l = cyl(s, wood(0x5a3e26), 0.18, 0.18, 1.4, -3.4 + Math.cos(i * 2.1) * 1.1, 0.18, -4.5 + Math.sin(i * 2.1) * 1.1, 0, i * 2.1 + H, H, 10); }
      // log pile
      for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) cyl(s, wood(0x6a4a2e), 0.2, 0.2, 2.6, 4.2 + (i - (3 - r) / 2) * 0.41, 0.2 + r * 0.36, -8, H, 0, 0, 12);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.2, 12), M(0xc8a070, { r: 0.9 })); e.position.set(4.2 + (i - (3 - r) / 2) * 0.41, 0.2 + r * 0.36, -6.69); s.add(e); }
      // chopping block with an axe in it
      cyl(s, wood(0x7a5a3a), 0.35, 0.4, 0.6, 2.8, 0.3, -3.2, 0, 0, 0, 14);
      const ax = new THREE.Group(); ax.position.set(2.8, 0.75, -3.2); ax.rotation.set(0.5, 0.4, 0.2); s.add(ax);
      cyl(ax, wood(0x8a5a32), 0.02, 0.025, 0.7, 0, 0.2, 0, 0, 0, 0, 8); box(ax, metal(0x7a8088, 0.35), 0.03, 0.1, 0.2, 0, -0.12, 0.04);
      // tent
      const tentG = new THREE.Group(); tentG.position.set(-5.5, 0, -9); tentG.rotation.y = 0.5; s.add(tentG);
      const canvasM = M(0x6a7a4a, { r: 0.95, ds: true });
      const tg = new THREE.CylinderGeometry(0.01, 1.3, 1.6, 3, 1, true); const tm = new THREE.Mesh(tg, canvasM); tm.position.y = 0.8; tm.rotation.y = PI / 6; tm.scale.z = 1.6; tm.castShadow = true; tentG.add(tm);
      rain(fx, { area: [-12, 12, -24, 4], top: 11, count: 1700, wind: -0.6, ripples: 0.6, rippleX: 8, rippleZ: -14 });
      return {
        floor: 0, ground: 'mud', mu: 0.6, env: { top: 0x4a5560, bot: 0x8a9498, sun, sunCol: 0x9aa0a8 }, exposure: 1.05,
        focus: V(0, 1.38, -6), halfW: 0.55, dists: [4, 6, 9],
        slots: [{ make: () => makeLog(game), pos: V(0, 1.38, -6) }],
        props: [stand],
        ambient: [{ name: 'Rain2', vol: 0.55 }, { name: 'Fire', vol: 0.3 }],
        update(dt, T) { WIND.uStrength.value = 1.1 + 0.4 * Math.sin(T * 0.2); },
      };
    },
  },
  // -------------------------------------------------------------------
  {
    id: 'yard', name: 'Training Yard', emoji: '🥋', blurb: 'Knock the dummies apart', card: ['#c8823a', '#6a3a1a'],
    build(s, fx, game) {
      const sun = V(-0.6, 0.45, 0.35);
      sky(s, 0x5a8ad0, 0xf2d8b0, sun, 0xffd8a0);
      s.fog = new THREE.Fog(0xe8d0b0, 35, 160);
      s.add(new THREE.HemisphereLight(0xffe0c0, 0x6a5040, 1.05));
      sunLight(s, sun, 0xffd8a8, 2.8, -7, 10);
      floorMesh(s, groundTex('grass', 0x6a8a3a, 0x8aa04a, 70));
      // packed dirt yard
      const yardTex = groundTex('dirt', 0xa8885a, 0x8a6a44, 6);
      const yd = new THREE.Mesh(new THREE.CircleGeometry(7, 48), new THREE.MeshStandardMaterial({ map: yardTex, roughness: 1 })); yd.rotation.x = -H; yd.position.set(0, 0.003, -5); yd.scale.set(1, 1.3, 1); yd.receiveShadow = true; s.add(yd);
      const inYard = (x, z) => (x * x) / 49 + ((z + 5) * (z + 5)) / (82) < 1;
      grass(fx, { area: [-16, 16, -26, 4], count: 16000, h: [0.18, 0.45], skip: inYard, clump: 12 });
      grass(fx, { area: [-6.5, 6.5, -13, 2], count: 1200, h: [0.06, 0.16], colors: [0x8a8a4a, 0x7a8a3a, 0xa09a5a], skip: (x, z) => !inYard(x, z) || Math.random() < 0.85, clump: 6 });
      // palisade
      const pal = wood(0x7a5a38);
      for (let a = -PI * 0.95; a < -PI * 0.05; a += 0.05) { const x = Math.cos(a) * 9, z = Math.sin(a) * 11 - 3; cyl(s, pal, 0.13, 0.14, 2.6 + rand(-0.2, 0.2), x, 1.3, z, 0, 0, 0, 7); cone(s, pal, 0.13, 0.3, x, 2.75, z, 0, 0, 0, 7); }
      // flags
      const flagTex = (a, b) => canvasTex(128, 96, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; x.fillRect(0, h * 0.38, w, h * 0.24); x.beginPath(); x.arc(w * 0.35, h / 2, h * 0.22, 0, TAU); x.fill(); });
      for (const [x, z, a, b] of [[-4.5, -12, '#c82a2a', '#f2d84a'], [4.5, -12, '#2a4ac8', '#ffffff'], [-7.5, -7, '#2a8a3a', '#f2f2f2']]) {
        cyl(s, wood(0x5a3a22), 0.04, 0.05, 5, x, 2.5, z, 0, 0, 0, 8); sph(s, metal(0xd8b040, 0.3), 0.07, x, 5.05, z);
        flag(fx, s, x, 4.55, z, 1.5, 0.95, flagTex(a, b), 0.2);
      }
      // weapon racks, barrels, hay
      const rack = new THREE.Group(); rack.position.set(4.2, 0, -3.5); rack.rotation.y = -0.6; s.add(rack);
      box(rack, wood(0x6a4a2a), 1.6, 0.08, 0.1, 0, 1.4, 0); box(rack, wood(0x6a4a2a), 1.6, 0.08, 0.1, 0, 0.3, 0); for (const x of [-0.75, 0.75]) box(rack, wood(0x6a4a2a), 0.08, 1.6, 0.1, x, 0.8, 0);
      for (let i = 0; i < 5; i++) { cyl(rack, wood(0x9a7a4a), 0.018, 0.018, 1.9, -0.6 + i * 0.3, 0.95, 0.06, 0.1, 0, 0, 6); cone(rack, metal(0xb8bcc0, 0.3), 0.035, 0.16, -0.6 + i * 0.3 + 0.01, 1.95, 0.16, 0.1, 0, 0, 6); }
      barrel(s, -4.3, -3.2); barrel(s, -4.9, -3.9, 0x7a4a22); hay(s, 4.8, -9, 0.4); hay(s, -5.2, -10, -0.3);
      for (const [x, z, sc] of [[-10, -16, 1.6], [11, -15, 1.7], [-13, -6, 1.4], [14, -5, 1.5]]) tree(s, x, z, sc);
      hills(s, 0x7a8a50, 10, 80);
      birds(fx, { x: 0, z: -40, y: 20, radius: 25, count: 4, scale: 0.6 });
      driftClouds(fx, 8, 34, 0xfff0e0);
      // gusts kick up dust
      let gust = 0;
      return {
        floor: 0, ground: 'dirt', mu: 0.65, env: { top: 0x5a8ad0, bot: 0xf2d8b0, sun, sunCol: 0xffd8a0 },
        focus: V(0, 1.15, -7.3), halfW: 2.3, dists: [4.5, 7, 10],
        slots: [
          { make: () => new Dummy(game), pos: V(-1.75, 0, -6.6), rot: 0.15 },
          { make: () => new Dummy(game), pos: V(0, 0, -8), rot: 0 },
          { make: () => new Dummy(game), pos: V(1.75, 0, -6.6), rot: -0.15 },
        ],
        props: [],
        ambient: [{ name: 'Wind2', vol: 0.25 }, { name: 'Bird', vol: 0.12 }],
        update(dt, T) {
          WIND.uStrength.value = 0.9 + 0.5 * Math.max(0, Math.sin(T * 0.21));
          if ((gust -= dt) < 0) { gust = rand(0.08, 0.2); if (Math.sin(T * 0.21) > 0.4) fx.puffs.emit(V(rand(-6, -2), 0.05, rand(-11, -2)), 1, { color: [0xc8a878, 0xb89868], size: [0.4, 0.8], dir: V(1, 0.15, 0), spread: 0.2, speed: [1.5, 3], drag: 0.3, life: [1.5, 2.5], alpha: 0.22, grow: 2 }); }
        },
      };
    },
  },
  // -------------------------------------------------------------------
  {
    id: 'ice', name: 'Frozen Lake', emoji: '🧊', blurb: 'Shatter ice blocks in the snow', card: ['#8ac8e8', '#2a4a6a'],
    build(s, fx, game) {
      const sun = V(0.4, 0.35, -0.6);
      sky(s, 0x8aa8c8, 0xdce8f0, sun, 0xf0f4ff);
      s.fog = new THREE.Fog(0xd0dce6, 18, 110);
      s.add(new THREE.HemisphereLight(0xdce8ff, 0x8a9aaa, 1.3));
      sunLight(s, V(0.5, 0.8, 0.3), 0xf0f4ff, 1.6, -8, 10);
      const iceTex = tex('lakeice', 512, 512, (x, w, h) => {
        x.fillStyle = '#6e9cba'; x.fillRect(0, 0, w, h);
        for (let i = 0; i < 20; i++) { const g = x.createRadialGradient(rand(0, w), rand(0, h), 0, rand(0, w), rand(0, h), rand(60, 160)); g.addColorStop(0, 'rgba(60,110,150,0.35)'); g.addColorStop(1, 'rgba(60,110,150,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
        x.strokeStyle = 'rgba(255,255,255,0.55)'; for (let i = 0; i < 26; i++) { x.lineWidth = rand(0.5, 2); x.beginPath(); let px = rand(0, w), py = rand(0, h); x.moveTo(px, py); for (let k = 0; k < 8; k++) { px += rand(-50, 50); py += rand(-50, 50); x.lineTo(px, py); } x.stroke(); }
        for (let i = 0; i < 30; i++) { x.fillStyle = 'rgba(255,255,255,0.5)'; x.beginPath(); x.ellipse(rand(0, w), rand(0, h), rand(10, 50), rand(4, 14), rand(0, 3), 0, TAU); x.fill(); }
      }, [14, 14]);
      floorMesh(s, iceTex, 300, 0.12, { metalness: 0.05, envMapIntensity: 1.2 });
      // snowy shore, drifts
      const snowM = M(0xf4f8ff, { r: 0.9 });
      for (let i = 0; i < 40; i++) { const a = rand(-PI, 0), d = rand(14, 26), m = sph(s, snowM, rand(2, 5), Math.cos(a) * d * 1.3, -rand(0.8, 1.6), Math.sin(a) * d - 4, 1.5, 0.5, 1, 10); m.castShadow = false; }
      for (let i = 0; i < 18; i++) { const d = new THREE.Mesh(new THREE.CircleGeometry(rand(0.4, 1.4), 16), M(0xf4f8ff, { r: 0.95, t: 0.85 })); d.rotation.x = -H; d.position.set(rand(-8, 8), 0.003, rand(-14, 2)); d.scale.y = rand(0.3, 0.6); s.add(d); }
      for (let i = 0; i < 40; i++) { const a = rand(-PI, 0), d = rand(15, 32), x = Math.cos(a) * d * 1.3, z = Math.sin(a) * d - 4; tree(s, x, z, rand(1.2, 2.2), 'snowpine'); }
      mountains(s, 0x8aa0b8, 150, true, 14);
      // a fishing hut and a rod hole
      const hut = new THREE.Group(); hut.position.set(-5.5, 0, -10); hut.rotation.y = 0.4; s.add(hut);
      box(hut, wood(0x8a3a2a), 1.6, 1.6, 1.6, 0, 0.8, 0); const rf = box(hut, M(0xf4f8ff, { r: 0.9 }), 1.9, 0.18, 1.9, 0, 1.7, 0);
      box(hut, M(0x3a2a1a), 0.5, 0.9, 0.05, 0.3, 0.45, 0.81);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(0.3, 20), M(0x0a1a2a, { r: 0.05 })); hole.rotation.x = -H; hole.position.set(3.4, 0.004, -4.6); s.add(hole);
      snowfall(fx, [-12, 12, 0, 9, -22, 3], 1800, 1.2);
      let drift = 0;
      const stack = (blocks) => () => new IceStack(game, blocks);
      const B = 0.5;
      return {
        floor: 0, ground: 'icefloor', mu: 0.05, env: { top: 0x8aa8c8, bot: 0xdce8f0, sun, sunCol: 0xf0f4ff }, exposure: 0.95,
        focus: V(0, 0.75, -8), halfW: 2.3, dists: [5, 8, 11],
        slots: [
          { make: stack([[-B, 0, 0, B, B, B], [0, 0, 0, B, B, B], [B, 0, 0, B, B, B], [-B / 2, B, 0, B, B, B], [B / 2, B, 0, B, B, B], [0, 2 * B, 0, B, B, B]]), pos: V(0, 0, -8) },
          { make: stack([[0, 0, 0, 0.45, 0.6, 0.45], [0, 0.6, 0, 0.4, 0.4, 0.4]]), pos: V(-2.3, 0, -6.8), rot: 0.3 },
          { make: stack([[0, 0, 0, 0.7, 0.35, 0.5], [0, 0.35, 0, 0.35, 0.35, 0.35]]), pos: V(2.3, 0, -9.2), rot: -0.25 },
        ],
        props: [],
        ambient: [{ name: 'Wind2', vol: 0.55 }],
        update(dt, T) {
          WIND.uStrength.value = 1.3 + 0.8 * Math.max(0, Math.sin(T * 0.11 + 1));
          if ((drift -= dt) < 0) { drift = 0.06; if (Math.sin(T * 0.11 + 1) > 0.3) fx.puffs.emit(V(rand(-10, -4), 0.05, rand(-14, 1)), 1, { color: [0xffffff, 0xeef4ff], size: [0.3, 0.7], dir: V(1, 0.05, 0), spread: 0.15, speed: [2.5, 4.5], drag: 0.2, life: [2, 3], alpha: 0.35, grow: 1.5 }); }
        },
      };
    },
  },
  // -------------------------------------------------------------------
  {
    id: 'temple', name: 'Temple Gong', emoji: '🔔', blurb: 'Blossom, lanterns and a huge bronze gong', card: ['#e87a5a', '#6a2a4a'],
    build(s, fx, game) {
      const sun = V(-0.5, 0.18, -0.8);
      sky(s, 0x4a5a9a, 0xffb880, sun, 0xffa860);
      s.fog = new THREE.Fog(0xe8a890, 22, 120);
      s.add(new THREE.HemisphereLight(0xffc8b0, 0x5a4050, 1.15));
      sunLight(s, V(-0.6, 0.55, -0.4), 0xffb080, 2.4, -8, 10);
      const tiles = tex('stonetiles', 512, 512, (x, w, h) => {
        x.fillStyle = '#7a746c'; x.fillRect(0, 0, w, h);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const o = r % 2 ? 64 : 0; x.fillStyle = `rgb(${120 + rand(-18, 18)},${114 + rand(-18, 18)},${106 + rand(-18, 18)})`; x.fillRect(c * 128 + o + 3, r * 128 + 3, 122, 122); x.fillRect(c * 128 + o + 3 - 512, r * 128 + 3, 122, 122); }
        speck(x, w, h, 9000, 0.2, ['#000', '#fff', '#5a6a4a']);
      }, [40, 40]);
      floorMesh(s, tiles, 160, 0.8);
      grass(fx, { area: [-16, 16, -28, 4], count: 6000, h: [0.08, 0.2], skip: (x, z) => Math.abs(x) < 7 && z > -18, clump: 8, colors: [0x5a7a3a, 0x6a8a3a] });
      // gong frame
      const fr = new THREE.Group(); fr.position.set(0, 0, -8); s.add(fr);
      const red = M(0xb8262a, { r: 0.45 }), blk = M(0x1a1414, { r: 0.6 }), gold = metal(0xd8a840, 0.3);
      for (const sx of [-1, 1]) { cyl(fr, red, 0.11, 0.13, 3.4, sx * 1.25, 1.7, 0, 0, 0, 0, 12); cyl(fr, blk, 0.2, 0.22, 0.25, sx * 1.25, 0.12, 0, 0, 0, 0, 12); tor(fr, gold, 0.12, 0.02, sx * 1.25, 3.0, 0, H, 0, 0); }
      box(fr, red, 3.1, 0.2, 0.2, 0, 3.12, 0); box(fr, blk, 3.6, 0.14, 0.42, 0, 3.4, 0); box(fr, red, 2.6, 0.1, 0.12, 0, 0.55, 0);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.3, 3.8, 4, 1), blk); cap.rotation.set(0, PI / 4, H); cap.scale.set(1, 1, 0.4); cap.position.y = 3.55; fr.add(cap);
      const frame = new Prop(game, fr, [
        { type: 'box', round: 'y', c: V(-1.25, 1.7, 0), h: V(0.12, 1.7, 0.12), surface: 'wood' },
        { type: 'box', round: 'y', c: V(1.25, 1.7, 0), h: V(0.12, 1.7, 0.12), surface: 'wood' },
        { type: 'box', c: V(0, 3.12, 0), h: V(1.55, 0.1, 0.1), surface: 'wood' },
      ]);
      // mallet stand
      cyl(s, wood(0x5a3a22), 0.05, 0.05, 1.0, 1.8, 0.5, -7.6, 0, 0, 0.15, 8); sph(s, M(0xe8d8b8, { r: 0.9 }), 0.13, 1.88, 1.02, -7.6);
      // blossom trees and petals
      const trees = [[-4.2, -9, 1.7], [4.5, -10, 1.8], [-6.5, -4, 1.5], [6.8, -5, 1.4], [-3, -16, 2], [3.5, -17, 2.1]];
      for (const [x, z, sc] of trees) tree(s, x, z, sc, 'blossom');
      petals(fx, { box: [-9, 9, 1, 5, -20, 2], count: 260, sources: trees.map(([x, z, sc]) => V(x, 3.2 * sc, z)) });
      // stone lanterns
      for (const [x, z] of [[-2.4, -6], [2.4, -6], [-2.4, -11], [2.4, -11]]) {
        const st = M(0x8a8680, { r: 0.95 });
        box(s, st, 0.5, 0.15, 0.5, x, 0.075, z); cyl(s, st, 0.09, 0.11, 0.7, x, 0.5, z, 0, 0, 0, 8); box(s, st, 0.4, 0.08, 0.4, x, 0.88, z); box(s, M(0xffd890, { e: 0xffb050, ei: 1.6 }), 0.26, 0.26, 0.26, x, 1.05, z); cone(s, st, 0.38, 0.28, x, 1.32, z, 0, PI / 4, 0, 4);
        const pl = new THREE.PointLight(0xffa050, 1.6, 4, 1.6); pl.position.set(x, 1.05, z); s.add(pl);
      }
      // paper lanterns on a rope, swinging
      for (const [x, y] of [[-4.5, 2.9], [-3.2, 2.7], [3.2, 2.7], [4.5, 2.9]]) {
        const g = new THREE.Group(); g.position.set(x, y + 0.6, -6.6); s.add(g);
        cyl(g, M(0x222222), 0.005, 0.005, 0.5, 0, -0.25, 0, 0, 0, 0, 4);
        const l = sph(g, M(0xff5a3a, { e: 0xff4020, ei: 1.1, r: 0.8 }), 0.2, 0, -0.75, 0, 1, 1.3, 1, 14); l.castShadow = false;
        cyl(g, M(0x1a1a1a), 0.08, 0.08, 0.05, 0, -0.48, 0, 0, 0, 0, 10); cyl(g, M(0x1a1a1a), 0.08, 0.08, 0.05, 0, -1.02, 0, 0, 0, 0, 10);
        swinger(fx, g, 0.12, 1.5);
      }
      cyl(s, M(0x2a2420), 0.008, 0.008, 9.2, 0, 3.55, -6.6, 0, 0, H, 4);
      torii(s, -22); torii(s, -30);
      for (let i = 0; i < 5; i++) box(s, M(0x8a8478, { r: 0.95 }), 8 - i * 0.4, 0.18, 0.5, 0, 0.09 + i * 0.18, -19 - i * 0.5);
      mountains(s, 0x6a5a7a, 130, true, 12);
      driftClouds(fx, 9, 30, 0xffc8b0);
      birds(fx, { x: 0, z: -50, y: 25, radius: 30, count: 5, scale: 0.6 });
      return {
        floor: 0, ground: 'stone', mu: 0.45, env: { top: 0x4a5a9a, bot: 0xffb880, sun, sunCol: 0xffa860 },
        focus: V(0, 1.75, -8), halfW: 1.0, dists: [5, 8, 11],
        slots: [{ make: () => new Gong(game), pos: V(0, 3.0, -8) }],
        props: [frame],
        ambient: [{ name: 'Wind2', vol: 0.22 }, { name: 'Bird', vol: 0.1 }],
        update(dt, T) { WIND.uStrength.value = 0.9 + 0.4 * Math.sin(T * 0.17); },
      };
    },
  },
  // -------------------------------------------------------------------
  {
    id: 'desert', name: 'Desert Range', emoji: '🌵', blurb: 'Steel poppers that ping and fall', card: ['#e8a85a', '#8a4a2a'],
    build(s, fx, game) {
      const sun = V(0.3, 0.8, -0.4);
      sky(s, 0x3a7ad8, 0xf8dcb0, sun, 0xfff0c0);
      s.fog = new THREE.Fog(0xf0d0a8, 40, 220);
      s.add(new THREE.HemisphereLight(0xcfe4ff, 0xc89060, 1.05));
      sunLight(s, V(0.4, 0.9, 0.3), 0xfff0d0, 3.0, -9, 11);
      const sand = groundTex('sand', 0xd8b07a, 0xc89a62, 50);
      // gentle dunes in the distance
      const dg = new THREE.PlaneGeometry(300, 300, 120, 120); const dp = dg.attributes.position;
      for (let i = 0; i < dp.count; i++) { const x = dp.getX(i), y = dp.getY(i), d = Math.hypot(x, y + 8); dp.setZ(i, Math.max(0, d - 22) * 0.04 * (Math.sin(x * 0.08) * 0.6 + Math.sin(y * 0.11 + x * 0.03) * 0.8 + 1)); }
      dg.computeVertexNormals();
      const dunes = new THREE.Mesh(dg, new THREE.MeshStandardMaterial({ map: sand, roughness: 1 })); dunes.rotation.x = -H; dunes.receiveShadow = true; s.add(dunes);
      // mesas
      const rockM = M(0xb8643a, { r: 1, flat: true }), rockD = M(0x9a4a2a, { r: 1, flat: true });
      for (const [x, z, w, h] of [[-60, -120, 40, 28], [20, -150, 60, 36], [80, -110, 30, 22], [-110, -90, 30, 18]]) { cyl(s, rockM, w * 0.45, w * 0.55, h, x, h / 2, z, 0, rand(0, 3), 0, 7); cyl(s, rockD, w * 0.56, w * 0.75, h * 0.25, x, h * 0.12, z, 0, rand(0, 3), 0, 7); }
      for (const [x, z, sc] of [[-6, -14, 1.3], [7, -12, 1.1], [-9, -5, 0.9], [10, -20, 1.5], [-12, -22, 1.4], [5, -3, 0.7]]) tree(s, x, z, sc, 'cactus');
      for (let i = 0; i < 14; i++) { const x = rand(3, 14) * (i % 2 ? 1 : -1); rock(s, x, rand(-30, -3), rand(0.3, 0.9), 0xa8784a); }
      for (let i = 0; i < 18; i++) { const b = new THREE.Group(); b.position.set(rand(-14, 14), 0, rand(-28, 2)); s.add(b); for (let k = 0; k < 6; k++) cone(b, M(0x9a8a4a, { r: 1, wind: 4 }), 0.02, rand(0.2, 0.45), rand(-0.1, 0.1), 0.12, rand(-0.1, 0.1), rand(-0.5, 0.5), 0, rand(-0.5, 0.5), 4); }
      // sandbag berm behind the plates
      const bag = M(0xb89a68, { r: 1 });
      for (let r = 0; r < 3; r++) for (let i = -9; i <= 9; i++) { const m = sph(s, bag, 0.3, i * 0.52 + (r % 2) * 0.26, 0.17 + r * 0.26, -11.5 + r * 0.05, 1, 0.45, 0.75, 8); m.rotation.y = rand(-0.1, 0.1); }
      // range sign and distance stakes
      const sign = new THREE.Group(); sign.position.set(-3.6, 0, -2.5); sign.rotation.y = 0.5; s.add(sign);
      for (const x of [-0.4, 0.4]) cyl(sign, wood(0x8a6a42), 0.04, 0.04, 1.6, x, 0.8, 0, 0, 0, 0, 6);
      const st = canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#d8b880'; x.fillRect(0, 0, w, h); x.fillStyle = '#5a2a1a'; x.font = 'bold 40px Georgia, serif'; x.textAlign = 'center'; x.fillText('RANGE', w / 2, 52); x.font = '24px Georgia, serif'; x.fillText('steel only', w / 2, 92); speck(x, w, h, 900, 0.25, ['#000', '#fff']); });
      box(sign, new THREE.MeshStandardMaterial({ map: st, roughness: 1 }), 1.0, 0.5, 0.04, 0, 1.35, 0);
      for (const z of [-5, -7, -9, -11]) { cyl(s, wood(0xd8d0c0), 0.025, 0.025, 0.5, 3.6, 0.25, z, 0, 0, 0, 6); box(s, M(0xd8262f), 0.06, 0.08, 0.055, 3.6, 0.46, z); }
      tumbleweeds(fx, { count: 3, x0: -16, x1: 16, z0: -14, z1: -2 });
      birds(fx, { x: 0, z: -30, y: 18, radius: 14, count: 3, color: 0x1a1414, scale: 1.3, glide: true });
      driftClouds(fx, 5, 40);
      let wasAll = false, swept = 0;
      const pops = [];
      const mk = (sz, col) => () => { const p = new Popper(game, sz, col); pops.push(p); return p; };
      return {
        floor: 0, ground: 'sand', mu: 0.75, env: { top: 0x3a7ad8, bot: 0xf8dcb0, sun, sunCol: 0xfff0c0 }, exposure: 0.95,
        focus: V(0, 0.7, -8), halfW: 2.0, dists: [4.5, 7, 10],
        slots: [
          { make: mk(1.25, 0xf2efe6), pos: V(-1.9, 0, -6.5) },
          { make: mk(1, 0xff7a2a), pos: V(-0.95, 0, -8) },
          { make: mk(1.45, 0xf2efe6), pos: V(0, 0, -9.5) },
          { make: mk(1, 0xff7a2a), pos: V(0.95, 0, -8) },
          { make: mk(1.25, 0xf2efe6), pos: V(1.9, 0, -6.5) },
        ],
        props: [],
        ambient: [{ name: 'Wind2', vol: 0.38 }],
        update(dt, T) {
          WIND.uStrength.value = 1 + 0.5 * Math.sin(T * 0.15);
          const live = pops.filter(p => game.alive(p));
          const all = live.length >= 5 && live.every(p => p.state === 'down' || p.state === 'falling');
          if (all && !wasAll) { game.score(50, V(0, 1.4, -9), 'CLEAN SWEEP!', 'great'); game.synth('cheer', 1); game.slowmo(0.4, 0.5); live.forEach(p => { p.hold = true; }); swept = 1.6; }
          if (swept > 0 && (swept -= dt) <= 0) live.forEach(p => { p.hold = false; p.t = 3.2; });
          wasAll = all;
        },
      };
    },
  },
  // -------------------------------------------------------------------
  {
    id: 'circus', name: 'Circus Act', emoji: '🎪', blurb: 'Knife board. Do NOT hit the assistant', card: ['#d8262f', '#2a1250'],
    build(s, fx, game) {
      s.background = new THREE.Color(0x0a0612);
      s.fog = new THREE.Fog(0x0a0612, 14, 40);
      // tent: striped walls and roof
      const stripes = tex('stripes', 512, 64, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#e8e0d0' : '#b81e28'; x.fillRect(i * 32, 0, 32, h); } speck(x, w, h, 1500, 0.15, ['#000']); }, [3, 1]);
      const wallM = new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.9, side: THREE.BackSide });
      const wall = new THREE.Mesh(new THREE.CylinderGeometry(12, 12, 5, 48, 1, true), wallM); wall.position.set(0, 2.5, -4); wall.receiveShadow = true; s.add(wall);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(12, 7, 48, 1, true), wallM); roof.position.set(0, 8.5, -4); s.add(roof);
      for (const x of [-2.5, 2.5]) cyl(s, M(0xd8b040, { m: 0.6, r: 0.4 }), 0.1, 0.12, 12, x, 6, -9, 0, 0, 0, 10);
      // sawdust floor and ring curb
      const saw = groundTex('sand', 0xc8a26a, 0xa8824a, 20);
      floorMesh(s, saw, 40, 1);
      const ringFloor = new THREE.Mesh(new THREE.CircleGeometry(6.5, 64), new THREE.MeshStandardMaterial({ map: groundTex('sand', 0xd8b07a, 0xb89060, 8), roughness: 1 })); ringFloor.rotation.x = -H; ringFloor.position.set(0, 0.003, -4.5); ringFloor.receiveShadow = true; s.add(ringFloor);
      const curb = new THREE.Mesh(new THREE.TorusGeometry(6.6, 0.18, 10, 72), M(0xb81e28, { r: 0.5 })); curb.rotation.x = H; curb.position.set(0, 0.12, -4.5); s.add(curb);
      for (let i = 0; i < 36; i++) { const a = i / 36 * TAU; sph(s, M(0xffd84a, { e: 0xffb000, ei: 0.6 }), 0.06, Math.cos(a) * 6.6, 0.3, -4.5 + Math.sin(a) * 6.6); }
      // bleachers with a crowd
      for (let r = 0; r < 4; r++) {
        for (let a = -PI * 0.95; a < -PI * 0.05; a += 0.16) {
          const d = 8.2 + r * 0.8, x = Math.cos(a) * d, z = Math.sin(a) * d - 4;
          if (z < -11) continue;
          box(s, wood(0x3a2a40), 1.3, 0.4 + r * 0.45, 0.7, x, (0.4 + r * 0.45) / 2, z, 0, -a - H, 0);
          if (Math.random() < 0.7) { const p = buildPerson({ face: false }); p.position.set(x, 0.4 + r * 0.45, z); p.rotation.y = Math.atan2(-x, -4 - z); p.scale.setScalar(0.95); s.add(p); game.crowd.push(p); p.userData.idle = rand(0, 9); }
        }
      }
      // spotlights and beams
      s.add(new THREE.HemisphereLight(0x6a5a9a, 0x2a1a1a, 0.55));
      const spot = new THREE.SpotLight(0xfff2d8, 90, 18, 0.32, 0.45, 1.2); spot.position.set(0, 9, -1); spot.target.position.set(0, 1.4, -5.6); spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0004; s.add(spot, spot.target);
      for (const [x, c] of [[-4, 0xff6aa0], [4, 0x6ab0ff]]) { const sp = new THREE.SpotLight(c, 40, 20, 0.35, 0.6, 1.2); sp.position.set(x, 8, -2); sp.target.position.set(x * 0.2, 0, -5); s.add(sp, sp.target); }
      lightShaft(s, 0, 9, -1, 0.15, 1.9, 8.4, 0xfff2d8, 0.06, -0.55, 0);
      const sh2 = lightShaft(s, -4, 8, -2, 0.12, 1.5, 8.5, 0xff6aa0, 0.05, -0.38, -0.4);
      const sh3 = lightShaft(s, 4, 8, -2, 0.12, 1.5, 8.5, 0x6ab0ff, 0.05, -0.38, 0.4);
      motes(fx, [-2.5, 2.5, 0.5, 6, -7, -1], 320, 0xfff0d0);
      // string lights across the top
      const lights = new THREE.Group(); s.add(lights);
      for (let k = 0; k < 4; k++) { const a = k / 4 * PI + 0.3; for (let i = 0; i < 18; i++) { const t = i / 17, x = Math.cos(a) * (-9 + 18 * t), z = Math.sin(a) * (-9 + 18 * t) - 4, y = 7.2 - Math.sin(t * PI) * 1.5; sph(lights, M([0xffe08a, 0xff8a6a, 0x8ae0ff, 0xa0ff8a][i % 4], { e: [0xffe08a, 0xff8a6a, 0x8ae0ff, 0xa0ff8a][i % 4], ei: 2.5 }), 0.07, x, y, z, 1, 1, 1, 6).castShadow = false; } }
      // drum and podium
      cyl(s, M(0xd8262f, { r: 0.4 }), 0.45, 0.45, 0.5, 3.4, 0.25, -3, 0, 0, 0, 20); cyl(s, M(0xf4f0e8, { r: 0.6 }), 0.44, 0.44, 0.02, 3.4, 0.51, -3, 0, 0, 0, 20);
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; cyl(s, metal(0xd8b040, 0.3), 0.008, 0.008, 0.52, 3.4 + Math.cos(a) * 0.45, 0.25, -3 + Math.sin(a) * 0.45, 0, 0, 0.3 * (i % 2 ? 1 : -1), 4); }
      const pod = cyl(s, M(0x3a2a8a, { r: 0.5 }), 0.5, 0.6, 0.45, -3.6, 0.22, -3.2, 0, 0, 0, 20); tor(s, metal(0xd8b040, 0.3), 0.55, 0.03, -3.6, 0.45, -3.2, H, 0, 0);
      return {
        floor: 0, ground: 'sawdust', mu: 0.7, env: 'room', exposure: 1.0,
        focus: V(0, 1.45, -5.6), halfW: 1.15, dists: [3.5, 5, 7],
        slots: [{ make: () => new KnifeBoard(game), pos: V(0, 0, -5.6) }],
        props: [],
        ambient: [],
        update(dt, T) {
          lights.rotation.y = Math.sin(T * 0.2) * 0.02;
          sh2.rotation.z = -0.4 + Math.sin(T * 0.5) * 0.12; sh3.rotation.z = 0.4 + Math.sin(T * 0.45 + 1) * 0.12;
        },
      };
    },
  },
];
