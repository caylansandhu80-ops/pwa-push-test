// Everything you can throw: stats, behaviour and 3D model.
// Models point their tip along -Z. "flat" items lie in the XZ plane and spin around Y.
import * as THREE from 'three';
import { M, metal, wood, plastic, glass, box, cyl, sph, cone, tor, lathe, shape } from './lib.js';

const PI = Math.PI, H = PI / 2;
export const TIERS = ['Desk drawer', 'Toolbox', 'Kitchen', 'Sports', 'Outdoors', 'Pro thrower', 'Legendary & silly'];

// behave: stick | knock | slice | return     flight: flip | point | flat | tumble | glide
// stats 1-10: pow, acc, spin, wt.  stick = chance to stick in wood.  r = hit radius (m).
const D = [
  // ---- Tier 1: Desk drawer
  ['pencil', 'Pencil', 0, 0, 2, 4, 6, 1, 'stick', 'flip', 0.7, 0.03, 'A trusty HB. Sticks most of the time.'],
  ['biro', 'Biro', 0, 40, 2, 5, 6, 1, 'stick', 'flip', 0.75, 0.03, 'Clicky pen with a sharp nib.'],
  ['eraser', 'Eraser', 0, 80, 2, 5, 3, 1, 'knock', 'tumble', 0, 0.04, 'Bounces off things. Good for knocking cans.'],
  ['ruler', 'Ruler', 0, 130, 3, 4, 8, 1, 'slice', 'flat', 0.2, 0.05, 'Spins flat and slices through small targets.'],
  ['plane', 'Paper plane', 0, 180, 1, 6, 1, 1, 'stick', 'glide', 0.5, 0.05, 'Floats gently. The wind loves it.'],
  ['stapler', 'Stapler', 0, 240, 4, 4, 3, 3, 'knock', 'tumble', 0, 0.06, 'Heavy for a desk item. Knocks things flying.'],
  ['cd', 'CD', 0, 300, 3, 6, 9, 1, 'slice', 'flat', 0.3, 0.06, 'Old album, new purpose. Slices fruit.'],
  // ---- Tier 2: Toolbox
  ['nail', 'Nail', 1, 450, 2, 7, 2, 1, 'stick', 'point', 0.85, 0.03, 'Flies straight, point first.'],
  ['screwdriver', 'Screwdriver', 1, 600, 3, 5, 6, 2, 'stick', 'flip', 0.75, 0.035, 'Flat-head with a rubber grip.'],
  ['chisel', 'Chisel', 1, 780, 4, 5, 6, 2, 'stick', 'flip', 0.8, 0.035, 'Sharp wood chisel. Bites deep.'],
  ['spanner', 'Spanner', 1, 950, 5, 4, 7, 3, 'knock', 'flip', 0, 0.05, 'Heavy steel. Clangs off everything.'],
  ['hammer', 'Hammer', 1, 1150, 6, 5, 6, 4, 'knock', 'flip', 0, 0.06, 'Spins end over end. Big knock power.'],
  ['tape', 'Tape measure', 1, 1350, 5, 4, 4, 3, 'knock', 'tumble', 0, 0.05, 'Chunky and solid.'],
  // ---- Tier 3: Kitchen
  ['fork', 'Fork', 2, 1600, 3, 5, 6, 1, 'stick', 'flip', 0.7, 0.035, 'Four prongs of fury.'],
  ['butterknife', 'Butter knife', 2, 1850, 3, 6, 6, 1, 'stick', 'flip', 0.35, 0.035, 'Blunt. Sticks if you are lucky.'],
  ['chefknife', "Chef's knife", 2, 2200, 5, 6, 7, 2, 'stick', 'flip', 0.85, 0.04, 'Razor sharp and well balanced.'],
  ['pizzacutter', 'Pizza cutter', 2, 2550, 4, 5, 9, 2, 'slice', 'flip', 0.3, 0.045, 'The wheel slices through fruit.'],
  ['cleaver', 'Cleaver', 2, 2900, 6, 5, 6, 4, 'stick', 'flip', 0.85, 0.05, 'Heavy blade. Chops and sticks.'],
  ['rollingpin', 'Rolling pin', 2, 3300, 6, 5, 6, 4, 'knock', 'flip', 0, 0.05, 'Spins like a log. Knocks things down.'],
  ['pan', 'Frying pan', 2, 3700, 7, 4, 6, 5, 'knock', 'flip', 0, 0.09, 'BONG. Wide and heavy.'],
  // ---- Tier 4: Sports
  ['darts', 'Darts', 3, 4200, 3, 10, 2, 1, 'stick', 'point', 0.98, 0.03, 'Proper pub darts. Pin-point accurate.'],
  ['tennis', 'Tennis ball', 3, 4500, 3, 6, 4, 1, 'knock', 'tumble', 0, 0.045, 'Fuzzy and bouncy.'],
  ['baseball', 'Baseball', 3, 5000, 5, 7, 5, 2, 'knock', 'tumble', 0, 0.05, 'A fast, straight fastball.'],
  ['frisbee', 'Frisbee', 3, 5600, 3, 7, 9, 1, 'slice', 'flat', 0, 0.12, 'Glides on air. Wide hit area.'],
  ['boomerang', 'Boomerang', 3, 6200, 4, 6, 9, 2, 'return', 'flat', 0, 0.1, 'Comes back if it misses. Free throw!'],
  ['discus', 'Discus', 3, 6800, 6, 6, 8, 5, 'slice', 'flat', 0, 0.1, 'Olympic weight. Powers through.'],
  ['javelin', 'Javelin', 3, 7500, 7, 8, 1, 4, 'stick', 'point', 0.95, 0.04, 'Long range, flies true.'],
  ['shotput', 'Shot put', 3, 8200, 9, 5, 2, 8, 'knock', 'tumble', 0, 0.07, 'A heavy iron ball. Flattens things.'],
  ['bowling', 'Bowling ball', 3, 9000, 10, 4, 3, 9, 'knock', 'tumble', 0, 0.11, 'Strike! Nothing stays standing.'],
  // ---- Tier 5: Outdoors
  ['hatchet', 'Hatchet', 4, 10000, 7, 6, 6, 4, 'stick', 'flip', 0.9, 0.06, 'Camp axe. Thunk.'],
  ['machete', 'Machete', 4, 11500, 7, 6, 7, 3, 'slice', 'flip', 0.85, 0.06, 'Slices through, then sticks.'],
  ['tomahawk', 'Tomahawk', 4, 13000, 7, 7, 7, 3, 'stick', 'flip', 0.92, 0.06, 'Built for throwing.'],
  ['pole', 'Sharpened pole', 4, 14500, 8, 8, 1, 5, 'stick', 'point', 0.95, 0.05, 'A long stick with a very pointy end.'],
  ['pitchfork', 'Pitchfork', 4, 16000, 8, 7, 1, 6, 'stick', 'point', 0.9, 0.13, 'Three prongs means a wider hit.'],
  ['spear', 'Spear', 4, 18000, 8, 9, 1, 4, 'stick', 'point', 0.97, 0.045, 'Ancient and deadly accurate.'],
  // ---- Tier 6: Pro thrower
  ['tknives', 'Throwing knives', 5, 20000, 6, 9, 8, 2, 'stick', 'flip', 0.97, 0.04, 'Throws two at once.', 'double'],
  ['taxe', 'Throwing axe', 5, 22500, 9, 8, 6, 5, 'stick', 'flip', 0.96, 0.07, 'Competition axe. Huge thunk.'],
  ['kunai', 'Kunai', 5, 25000, 6, 10, 7, 1, 'stick', 'flip', 0.98, 0.035, 'Ninja steel. Perfect aim.'],
  ['shuriken', 'Shuriken', 5, 28000, 5, 8, 10, 1, 'slice', 'flat', 0.95, 0.06, 'Throws three stars at once.', 'triple'],
  ['chakram', 'Chakram', 5, 31000, 7, 8, 10, 3, 'return', 'flat', 0, 0.1, 'Slices through and flies back.'],
  // ---- Tier 7: Legendary & silly
  ['plunger', 'Toilet plunger', 6, 12000, 4, 6, 2, 2, 'stick', 'point', 1, 0.07, 'Sticks to ANYTHING. Thwop.', 'suction'],
  ['chicken', 'Rubber chicken', 6, 15000, 4, 5, 5, 2, 'knock', 'tumble', 0, 0.07, 'Squeaks on impact.', 'squeak'],
  ['banana', 'Banana', 6, 18000, 3, 6, 8, 1, 'return', 'flat', 0, 0.07, 'Curves back like a boomerang.'],
  ['fish', 'Frozen fish', 6, 21000, 7, 5, 6, 5, 'knock', 'flip', 0, 0.07, 'Rock-hard mackerel. Thwack.'],
  ['sink', 'Kitchen sink', 6, 30000, 10, 4, 3, 10, 'knock', 'tumble', 0, 0.16, 'Everything AND the kitchen sink.'],
  ['anvil', 'Anvil', 6, 34000, 10, 5, 2, 10, 'knock', 'tumble', 0, 0.13, 'Smashes anything it touches.'],
  ['katana', 'Katana', 6, 38000, 9, 9, 8, 4, 'slice', 'flip', 0.95, 0.05, 'Slices through everything, sticks clean.'],
  ['trident', 'Trident', 6, 42000, 10, 9, 1, 6, 'stick', 'point', 1, 0.13, 'Wide, powerful, never misses its grip.'],
  ['goldaxe', 'Golden axe', 6, 50000, 10, 9, 7, 6, 'stick', 'flip', 1, 0.07, 'Earns double coins.', 'gold'],
];

export const ITEMS = D.map(([id, name, tier, price, pow, acc, spin, wt, behave, flight, stick, r, desc, special]) =>
  ({ id, name, tier, price, pow, acc, spin, wt, behave, flight, stick, r, desc, special: special || null }));
export const ITEM = Object.fromEntries(ITEMS.map(i => [i.id, i]));

// Launch speed (m/s) at full power.
export function maxSpeed(it) { return 21 + it.pow * 1.2 - Math.max(0, it.wt - 5) * 0.6; }

// ---------- models ----------
const steel = () => metal(0xd6dbe0, 0.22);
const dark = () => M(0x2a2a2e, { r: 0.6 });
function blade(g, len, w, x = 0, y = 0, z = 0, mat = steel(), thick = 0.004) {
  // knife blade in YZ plane (edge down), tip at -Z
  return shape(g, mat, [[0, 0], [len * 0.85, 0], [len, w * 0.15], [len * 0.15, w], [0, w]], thick, x, y, z, 0, H, 0);
}
function handle(g, mat, len, r, z) { return cyl(g, mat, r, r, len, 0, 0, z, H, 0, 0, 10); }

const B = {
  pencil(g) {
    cyl(g, M(0xf6c31b, { r: 0.5 }), 0.0075, 0.0075, 0.15, 0, 0, 0.01, H, 0, 0, 6);
    cone(g, M(0xe9c79a), 0.0075, 0.022, 0, 0, -0.076, -H, 0, 0, 6);
    cone(g, dark(), 0.0028, 0.008, 0, 0, -0.084, -H, 0, 0, 6);
    cyl(g, metal(0xbfc5c9), 0.008, 0.008, 0.014, 0, 0, 0.092, H, 0, 0, 10);
    cyl(g, M(0xf08aa0), 0.0075, 0.0075, 0.014, 0, 0, 0.105, H, 0, 0, 10);
  },
  biro(g) {
    cyl(g, M(0xe8eef4, { r: 0.2, t: 0.75 }), 0.0065, 0.0065, 0.13, 0, 0, 0, H, 0, 0, 6);
    cyl(g, M(0x2255cc), 0.0018, 0.0018, 0.12, 0, 0, 0, H, 0, 0, 6);
    cone(g, plastic(0x2255cc), 0.0065, 0.02, 0, 0, -0.075, -H, 0, 0, 10);
    cone(g, metal(0xdddddd), 0.0015, 0.006, 0, 0, -0.087, -H);
    cyl(g, plastic(0x2255cc), 0.0066, 0.0066, 0.012, 0, 0, 0.07, H, 0, 0, 10);
  },
  eraser(g) { box(g, M(0xf3a3b6, { r: 0.9 }), 0.035, 0.018, 0.06, 0, 0, 0.01); box(g, M(0x4a8de0, { r: 0.9 }), 0.036, 0.019, 0.03, 0, 0, -0.02); },
  ruler(g) {
    box(g, M(0xf3e2a8, { r: 0.4 }), 0.035, 0.003, 0.3, 0, 0, 0);
    for (let i = 0; i < 15; i++) box(g, dark(), 0.012 + (i % 5 === 0 ? 0.01 : 0), 0.0035, 0.0015, -0.012, 0, -0.14 + i * 0.02);
  },
  plane(g) {
    shape(g, M(0xffffff, { r: 0.9, ds: true }), [[0, -0.12], [0.11, 0.08], [0.012, 0.05], [0, 0.07], [-0.012, 0.05], [-0.11, 0.08]], 0.002, 0, 0, 0, -H, 0, 0);
    shape(g, M(0xe8e8e8, { r: 0.9, ds: true }), [[0, -0.12], [0.03, 0.08], [-0.03, 0.08]], 0.002, 0, -0.015, 0, 0, H, H);
  },
  stapler(g) {
    box(g, M(0x2a2d33, { r: 0.4 }), 0.04, 0.012, 0.15, 0, -0.016, 0);
    box(g, M(0xd8262f, { r: 0.35 }), 0.038, 0.02, 0.145, 0, 0.006, 0.002, -0.06, 0, 0);
    box(g, steel(), 0.03, 0.004, 0.02, 0, -0.008, -0.066);
  },
  cd(g) {
    const m = M(0xe8ecf4, { m: 1, r: 0.08, e: 0x40206a, ei: 0.2 });
    lathe(g, m, [[0.0075, -0.0007], [0.06, -0.0007], [0.06, 0.0007], [0.0075, 0.0007], [0.0075, -0.0007]], 0, 0, 0, 40);
    cyl(g, M(0xdedede, { t: 0.6 }), 0.018, 0.018, 0.0016, 0, 0, 0, 0, 0, 0, 24);
  },
  nail(g) {
    cyl(g, steel(), 0.003, 0.003, 0.09, 0, 0, 0, H, 0, 0, 8);
    cone(g, steel(), 0.003, 0.01, 0, 0, -0.05, -H, 0, 0, 8);
    cyl(g, steel(), 0.008, 0.008, 0.003, 0, 0, 0.046, H, 0, 0, 14);
  },
  screwdriver(g) {
    cyl(g, steel(), 0.0035, 0.0035, 0.11, 0, 0, -0.045, H, 0, 0, 8);
    box(g, steel(), 0.009, 0.002, 0.012, 0, 0, -0.103);
    cyl(g, plastic(0xe23b2f), 0.013, 0.011, 0.1, 0, 0, 0.055, H, 0, 0, 8);
    cyl(g, M(0x222222), 0.0135, 0.0135, 0.02, 0, 0, 0.03, H, 0, 0, 8);
  },
  chisel(g) {
    box(g, steel(), 0.02, 0.005, 0.1, 0, 0, -0.04);
    shape(g, steel(), [[0, 0], [0.02, 0], [0.02, 0.005]], 0.02, 0, 0.0, -0.09, 0, H, 0);
    cyl(g, wood(0xb8803e), 0.013, 0.016, 0.1, 0, 0, 0.06, H, 0, 0, 10);
    cyl(g, metal(0xc69a3a), 0.014, 0.014, 0.01, 0, 0, 0.012, H, 0, 0, 10);
  },
  spanner(g) {
    const s = steel();
    box(g, s, 0.018, 0.006, 0.16, 0, 0, 0);
    tor(g, s, 0.017, 0.006, 0, 0, -0.09, H, 0, 0, PI * 1.5);
    tor(g, s, 0.015, 0.006, 0, 0, 0.088, H, 0, 0);
  },
  hammer(g) {
    cyl(g, wood(0xc28a4c), 0.011, 0.013, 0.24, 0, 0, 0.02, H, 0, 0, 10);
    box(g, metal(0x55595f, 0.35), 0.03, 0.03, 0.06, 0, 0.0, -0.11, 0, 0, 0);
    box(g, metal(0x55595f, 0.35), 0.026, 0.07, 0.026, 0, -0.03, -0.11);
    shape(g, metal(0x55595f, 0.35), [[0, 0], [0.05, 0.01], [0.05, 0.016], [0, 0.026]], 0.024, 0, 0.022, -0.11, H, 0, H);
  },
  tape(g) {
    box(g, plastic(0xffcc11), 0.06, 0.035, 0.065, 0, 0, 0);
    cyl(g, M(0x222222), 0.022, 0.022, 0.037, 0, 0, 0, 0, 0, H);
    box(g, metal(0xf3d66a), 0.02, 0.003, 0.02, 0, -0.012, -0.04);
    box(g, M(0x333333), 0.012, 0.03, 0.02, 0, 0, 0.037);
  },
  fork(g) {
    const s = steel();
    box(g, s, 0.012, 0.004, 0.11, 0, 0, 0.04);
    box(g, s, 0.024, 0.004, 0.025, 0, 0.002, -0.025, 0.15, 0, 0);
    for (let i = 0; i < 4; i++) cone(g, s, 0.0025, 0.05, -0.009 + i * 0.006, 0.006, -0.06, -H, 0, 0, 6);
  },
  butterknife(g) {
    box(g, steel(), 0.016, 0.003, 0.09, 0, 0, -0.04);
    cyl(g, steel(), 0.008, 0.008, 0.003, 0, 0, -0.085, 0, 0, 0);
    box(g, metal(0xbfc4c8, 0.4), 0.014, 0.009, 0.09, 0, 0, 0.05);
  },
  chefknife(g) {
    blade(g, 0.18, 0.04, 0, -0.022, 0.0);
    box(g, M(0x1d1d1f, { r: 0.4 }), 0.014, 0.024, 0.11, 0, -0.008, 0.055);
    for (const z of [0.03, 0.06, 0.09]) cyl(g, steel(), 0.003, 0.003, 0.016, 0, -0.008, z, 0, 0, H, 6);
  },
  pizzacutter(g) {
    cyl(g, steel(), 0.038, 0.038, 0.003, 0, 0, -0.075, 0, 0, H, 28);
    box(g, steel(), 0.01, 0.012, 0.05, 0, 0, -0.05);
    cyl(g, plastic(0xe24a2a), 0.012, 0.012, 0.11, 0, 0, 0.03, H, 0, 0, 10);
  },
  cleaver(g) {
    box(g, steel(), 0.004, 0.08, 0.15, 0, -0.03, -0.06);
    cyl(g, M(0x111111), 0.008, 0.008, 0.005, 0, 0.0, -0.11, 0, 0, H, 10);
    box(g, wood(0x5a3a22), 0.015, 0.025, 0.11, 0, 0, 0.07);
  },
  rollingpin(g) {
    cyl(g, wood(0xe2b47a), 0.03, 0.03, 0.22, 0, 0, 0, H, 0, 0, 16);
    cyl(g, wood(0xc89458), 0.011, 0.014, 0.07, 0, 0, -0.14, H, 0, 0, 10);
    cyl(g, wood(0xc89458), 0.014, 0.011, 0.07, 0, 0, 0.14, H, 0, 0, 10);
  },
  pan(g) {
    lathe(g, M(0x2b2b2e, { r: 0.35, m: 0.6 }), [[0, 0], [0.1, 0], [0.12, 0.04], [0.112, 0.04], [0.093, 0.008], [0, 0.008]], 0, -0.02, -0.06, 28);
    box(g, M(0x1a1a1a), 0.02, 0.012, 0.16, 0, 0.005, 0.12, -0.1, 0, 0);
  },
  darts(g) {
    cone(g, steel(), 0.002, 0.04, 0, 0, -0.07, -H, 0, 0, 6);
    cyl(g, metal(0x9aa0a8, 0.2), 0.0055, 0.004, 0.05, 0, 0, -0.03, H, 0, 0, 10);
    cyl(g, plastic(0x222222), 0.002, 0.002, 0.04, 0, 0, 0.012, H, 0, 0, 6);
    for (let i = 0; i < 4; i++) shape(g, M(0xd42a2a, { ds: true }), [[0, 0], [0.018, 0.012], [0.018, 0.04], [0, 0.03]], 0.001, 0, 0, 0.065, -H, 0, i * H).rotation.set(-H, 0, i * H);
  },
  tennis(g) { sph(g, M(0xd7f034, { r: 0.95 }), 0.033, 0, 0, 0); tor(g, M(0xffffff), 0.033, 0.002, 0, 0, 0, 0.6, 0, 0); },
  baseball(g) { sph(g, M(0xf6f2ea, { r: 0.7 }), 0.037, 0, 0, 0); tor(g, M(0xc83030), 0.036, 0.0018, 0, 0, 0, 1.2, 0.3, 0); tor(g, M(0xc83030), 0.036, 0.0018, 0, 0, 0, -1.2, 0.3, 0); },
  frisbee(g) { lathe(g, plastic(0xff6a1a), [[0, 0.012], [0.1, 0.008], [0.135, -0.004], [0.13, -0.018], [0.12, -0.016], [0.122, -0.002], [0, 0.004]], 0, 0, 0, 32); },
  boomerang(g) {
    const pts = [[-0.17, -0.08], [-0.13, -0.1], [0, 0.02], [0.13, -0.1], [0.17, -0.08], [0.02, 0.07], [-0.02, 0.07]];
    shape(g, wood(0xc8743a), pts, 0.012, 0, 0, 0, H, 0, 0);
    shape(g, M(0xffe08a), [[-0.14, -0.08], [-0.12, -0.09], [-0.03, -0.0], [-0.05, 0.01]], 0.013, 0, 0, 0, H, 0, 0);
  },
  discus(g) {
    lathe(g, metal(0xc9ccd0, 0.25), [[0, 0.022], [0.04, 0.02], [0.1, 0.005], [0.11, 0], [0.1, -0.005], [0.04, -0.02], [0, -0.022]], 0, 0, 0, 32);
    cyl(g, M(0x1b3fa0, { r: 0.4 }), 0.075, 0.075, 0.03, 0, 0, 0, 0, 0, 0, 28);
  },
  javelin(g) {
    cyl(g, metal(0xd8dde2, 0.3), 0.009, 0.007, 1.5, 0, 0, 0.05, H, 0, 0, 8);
    cone(g, steel(), 0.009, 0.16, 0, 0, -0.78, -H, 0, 0, 8);
    cyl(g, M(0x1d1d1d, { r: 0.9 }), 0.0115, 0.0115, 0.16, 0, 0, -0.1, H, 0, 0, 8);
  },
  shotput(g) { sph(g, metal(0x3e4144, 0.45), 0.06, 0, 0, 0, 1, 1, 1, 20); },
  bowling(g) {
    sph(g, M(0x2245c8, { r: 0.15, m: 0.1 }), 0.108, 0, 0, 0, 1, 1, 1, 24);
    for (const [x, y] of [[-0.018, 0.09], [0.018, 0.09], [0, 0.065]]) cyl(g, M(0x0b0b0b), 0.01, 0.01, 0.03, x, y, -0.035, 0.6, 0, 0, 10);
  },
  hatchet(g) {
    cyl(g, wood(0xb07a42), 0.013, 0.015, 0.34, 0, 0, 0.06, H, 0, 0, 10);
    shape(g, steel(), [[0, 0], [0.05, -0.03], [0.1, -0.035], [0.1, 0.035], [0.05, 0.03], [0, 0.02]], 0.014, 0, -0.02, -0.12, H, -H, 0);
    box(g, metal(0x2a2a2a), 0.03, 0.04, 0.05, 0, 0.0, -0.12);
  },
  machete(g) {
    shape(g, steel(), [[0, 0], [0.38, 0.0], [0.45, 0.03], [0.42, 0.06], [0, 0.045]], 0.004, 0, -0.03, 0.05, 0, H, 0);
    box(g, M(0x222222, { r: 0.6 }), 0.016, 0.03, 0.13, 0, -0.01, 0.12);
  },
  tomahawk(g) {
    cyl(g, wood(0x8a5a32), 0.012, 0.014, 0.4, 0, 0, 0.08, H, 0, 0, 10);
    for (const z of [0.18, 0.22]) cyl(g, M(0xc8322a), 0.0145, 0.0145, 0.012, 0, 0, z, H, 0, 0, 10);
    shape(g, metal(0xb0b6bc, 0.3), [[0, 0], [0.04, -0.02], [0.085, -0.05], [0.09, 0.03], [0.04, 0.02], [0, 0.015]], 0.01, 0, -0.025, -0.1, H, -H, 0);
    for (let i = 0; i < 3; i++) cone(g, M(0xf5f1e6, { ds: true }), 0.008, 0.06, 0, -0.02 - i * 0.008, 0.2, PI, 0, 0, 4);
  },
  pole(g) {
    cyl(g, wood(0x9b7148), 0.02, 0.022, 1.6, 0, 0, 0.1, H, 0, 0, 8);
    cone(g, wood(0xd8b48a), 0.02, 0.2, 0, 0, -0.8, -H, 0, 0, 8);
    for (const z of [0.3, 0.5]) cyl(g, M(0x6b4a2a), 0.023, 0.023, 0.04, 0, 0, z, H, 0, 0, 8);
  },
  pitchfork(g) {
    cyl(g, wood(0xa0773e), 0.015, 0.017, 1.3, 0, 0, 0.45, H, 0, 0, 8);
    box(g, metal(0x55595f, 0.4), 0.2, 0.014, 0.02, 0, 0, -0.21);
    for (const x of [-0.09, 0, 0.09]) { cyl(g, metal(0x7a7e84, 0.35), 0.006, 0.006, 0.22, x, 0, -0.32, H, 0, 0, 6); cone(g, metal(0x7a7e84, 0.35), 0.006, 0.04, x, 0, -0.45, -H, 0, 0, 6); }
  },
  spear(g) {
    cyl(g, wood(0x7a5232), 0.014, 0.016, 1.5, 0, 0, 0.12, H, 0, 0, 8);
    shape(g, metal(0xc0c6cc, 0.25), [[0, -0.03], [0.2, 0], [0, 0.03]], 0.008, 0, 0, -0.73, 0, H, 0);
    cyl(g, M(0x3a2a1a), 0.018, 0.018, 0.06, 0, 0, -0.62, H, 0, 0, 8);
  },
  tknives(g) {
    blade(g, 0.16, 0.026, 0, -0.012, -0.03);
    box(g, M(0x111111, { r: 0.5 }), 0.008, 0.02, 0.09, 0, -0.002, 0.08);
    cyl(g, steel(), 0.008, 0.008, 0.01, 0, -0.002, 0.13, 0, 0, H, 12);
  },
  taxe(g) {
    cyl(g, wood(0x6b4426), 0.014, 0.016, 0.42, 0, 0, 0.08, H, 0, 0, 10);
    shape(g, metal(0x9aa2aa, 0.25), [[0, 0], [0.06, -0.04], [0.13, -0.07], [0.13, 0.07], [0.06, 0.04], [0, 0.025]], 0.012, 0, -0.04, -0.12, H, -H, 0);
    box(g, M(0x222222), 0.03, 0.06, 0.05, 0, 0.0, -0.12);
  },
  kunai(g) {
    shape(g, M(0x3b3f45, { m: 0.8, r: 0.3 }), [[0, -0.022], [0.1, 0], [0, 0.022], [-0.01, 0]], 0.005, 0, 0, -0.06, 0, H, 0);
    cyl(g, M(0x7a2222, { r: 0.9 }), 0.007, 0.007, 0.08, 0, 0, 0.0, H, 0, 0, 8);
    tor(g, M(0x3b3f45, { m: 0.8, r: 0.3 }), 0.014, 0.004, 0, 0, 0.055, 0, H, 0);
  },
  shuriken(g) {
    const pts = []; for (let i = 0; i < 8; i++) { const a = i * PI / 4, r = i % 2 ? 0.02 : 0.07; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    shape(g, M(0x34383e, { m: 0.85, r: 0.25 }), pts, 0.004, 0, 0, 0, H, 0, 0);
    cyl(g, M(0x111111), 0.008, 0.008, 0.006, 0, 0, 0, 0, 0, 0, 12);
  },
  chakram(g) {
    tor(g, metal(0xd8b04a, 0.25), 0.12, 0.012, 0, 0, 0, H, 0, 0, PI * 2, 36);
    tor(g, steel(), 0.132, 0.004, 0, 0, 0, H, 0, 0, PI * 2, 36);
  },
  plunger(g) {
    lathe(g, M(0xb5161a, { r: 0.4 }), [[0.0, 0.0], [0.03, 0.005], [0.06, 0.03], [0.065, 0.06], [0.06, 0.062], [0.012, 0.01], [0, 0.01]], 0, 0, -0.17, 20).rotation.x = H;
    cyl(g, wood(0xb98a5a), 0.012, 0.012, 0.38, 0, 0, 0.05, H, 0, 0, 10);
  },
  chicken(g) {
    const y = M(0xf7dd2a, { r: 0.5 });
    sph(g, y, 0.04, 0, 0, 0.04, 1, 0.8, 1.6);
    cyl(g, y, 0.014, 0.02, 0.09, 0, 0.0, -0.06, H, 0, 0, 10);
    sph(g, y, 0.028, 0, 0.005, -0.12);
    cone(g, M(0xf28a1a), 0.01, 0.03, 0, 0, -0.155, -H, 0, 0, 8);
    box(g, M(0xe0302a), 0.004, 0.025, 0.03, 0, 0.03, -0.115);
    for (const x of [-0.015, 0.015]) cyl(g, M(0xf28a1a), 0.004, 0.004, 0.08, x, -0.05, 0.08, 0.6, 0, 0, 6);
  },
  banana(g) {
    const pts = []; const n = 10;
    for (let i = 0; i <= n; i++) { const a = -0.9 + 1.8 * i / n; pts.push([Math.sin(a) * 0.12, Math.cos(a) * 0.12 - 0.1]); }
    for (let i = n; i >= 0; i--) { const a = -0.9 + 1.8 * i / n, w = 0.08 - Math.abs(a) * 0.02; pts.push([Math.sin(a) * (0.12 - w * 0.4), Math.cos(a) * (0.12 - w * 0.4) - 0.1]); }
    shape(g, M(0xf5d33a, { r: 0.6 }), pts, 0.03, 0, 0, 0, H, 0, 0, 0.006);
    cyl(g, M(0x4a3a1a), 0.005, 0.005, 0.015, 0.095, 0, -0.03, H, 0, 0, 6);
  },
  fish(g) {
    const ice = M(0xa8c8dc, { r: 0.15, m: 0.3 });
    sph(g, ice, 0.04, 0, 0, 0, 0.6, 1, 3.2);
    shape(g, ice, [[0, 0], [0.05, 0.04], [0.05, -0.04]], 0.006, 0, 0, 0.12, 0, -H, 0);
    sph(g, M(0x111111), 0.007, 0.016, 0.012, -0.09); sph(g, M(0x111111), 0.007, -0.016, 0.012, -0.09);
  },
  sink(g) {
    box(g, metal(0xd8dde2, 0.2), 0.42, 0.03, 0.32, 0, -0.08, 0);
    for (const [sx, sz, x, z] of [[0.42, 0.01, 0, -0.16], [0.42, 0.01, 0, 0.16], [0.01, 0.32, -0.21, 0], [0.01, 0.32, 0.21, 0]]) box(g, metal(0xd8dde2, 0.2), sx, 0.16, sz, x, 0, z);
    cyl(g, steel(), 0.012, 0.012, 0.15, 0, 0.12, 0.13, 0, 0, 0, 8);
    cyl(g, steel(), 0.01, 0.01, 0.12, 0, 0.19, 0.08, H, 0, 0, 8);
  },
  anvil(g) {
    const s = M(0x2c2f33, { m: 0.8, r: 0.45 });
    box(g, s, 0.16, 0.06, 0.14, 0, -0.08, 0);
    box(g, s, 0.08, 0.08, 0.1, 0, -0.02, 0);
    box(g, s, 0.14, 0.05, 0.26, 0, 0.045, 0.02);
    cone(g, s, 0.035, 0.12, 0, 0.045, -0.17, -H, 0, 0, 8);
  },
  katana(g) {
    shape(g, metal(0xe8edf2, 0.12), [[0, 0], [0.68, 0.03], [0.72, 0.022], [0.68, 0.0], [0, -0.028]], 0.004, 0, 0, -0.18, 0, H, 0);
    cyl(g, metal(0xc49a3a, 0.3), 0.035, 0.035, 0.008, 0, 0, 0.17, H, 0, 0, 16);
    cyl(g, M(0x15151a, { r: 0.8 }), 0.014, 0.014, 0.26, 0, 0, 0.31, H, 0, 0, 8);
    for (let i = 0; i < 6; i++) box(g, M(0xc8c8d8), 0.03, 0.03, 0.006, 0, 0, 0.2 + i * 0.04, 0, 0, PI / 4);
  },
  trident(g) {
    cyl(g, metal(0xc9a23a, 0.25), 0.014, 0.014, 1.4, 0, 0, 0.45, H, 0, 0, 10);
    const gd = metal(0xe0b84a, 0.2);
    box(g, gd, 0.22, 0.02, 0.03, 0, 0, -0.24);
    for (const x of [-0.1, 0, 0.1]) { cyl(g, gd, 0.008, 0.008, 0.18, x, 0, -0.33, H, 0, 0, 6); cone(g, gd, 0.02, 0.06, x, 0, -0.45, -H, 0, 0, 4); }
  },
  goldaxe(g) {
    cyl(g, M(0x3a2414, { r: 0.5 }), 0.015, 0.017, 0.46, 0, 0, 0.08, H, 0, 0, 10);
    const gd = metal(0xf3c540, 0.18);
    shape(g, gd, [[0, 0], [0.07, -0.05], [0.14, -0.09], [0.15, 0.09], [0.07, 0.05], [0, 0.025]], 0.014, 0, -0.045, -0.13, H, -H, 0);
    shape(g, gd, [[0, 0], [0.05, -0.04], [0.09, -0.06], [0.09, 0.06], [0.05, 0.04], [0, 0.025]], 0.012, 0, 0.04, -0.13, -H, -H, 0);
    sph(g, M(0x22c0ff, { e: 0x1188ff, ei: 0.6 }), 0.012, 0, 0, -0.13);
  },
};

const SCALE = 1.6; // models are shown a little larger than life so you can see them fly
export function buildItem(id) {
  const g = new THREE.Group();
  const inner = new THREE.Group();
  B[id](inner);
  inner.scale.setScalar(SCALE);
  g.add(inner);
  const box3 = new THREE.Box3().setFromObject(g);
  g.userData.tip = -box3.min.z; // distance from centre to tip along -Z
  g.userData.size = box3.getSize(new THREE.Vector3()).length();
  return g;
}
