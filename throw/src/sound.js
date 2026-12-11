// Real recorded sounds (CC0, see sfx/CREDITS.txt) played through WebAudio,
// with random variation, distance fall-off and stereo placement.
let ctx = null, master = null, amb = null, enabled = true, noiseBuf = null;
const buf = new Map();
const r5 = n => [0, 1, 2, 3, 4].map(i => `${n}_00${i}`);
export const BANKS = {
  whoosh: ['sword1', 'sword2', 'sword3', 'Whoosh', 'Whoosh2'],
  chop: ['chop'],
  woodHeavy: r5('impactWood_heavy'),
  woodMed: r5('impactWood_medium'),
  woodLight: r5('impactWood_light'),
  plank: r5('impactPlank_medium'),
  metalHeavy: [...r5('impactMetal_heavy'), 'swordMetal1', 'swordMetal2', 'swordMetal3'],
  metalMed: r5('impactMetal_medium'),
  metalLight: [...r5('impactMetal_light'), ...r5('impactTin_medium')],
  bell: r5('impactBell_heavy'),
  bellLong: ['impactBell_heavy_000', 'impactBell_heavy_001'],
  pot: ['metalPot1', 'metalPot2', 'metalPot3'],
  helmet: ['hitHelmet1', 'hitHelmet2', 'hitHelmet3'],
  glassHeavy: r5('impactGlass_heavy'),
  glassMed: r5('impactGlass_medium'),
  glassLight: r5('impactGlass_light'),
  crack: [...r5('impactMining'), 'swordStone1', 'swordStone2'],
  softHeavy: r5('impactSoft_heavy'),
  softLight: r5('impactSoft_medium'),
  cloth: ['cloth1', 'cloth2', 'cloth3', 'cloth4', 'dropLeather'],
  punch: r5('impactPunch_heavy'),
  punchMed: r5('impactPunch_medium'),
  slice: ['knifeSlice', 'knifeSlice2'],
  draw: ['drawKnife1', 'drawKnife2', 'drawKnife3'],
  voice: ['Voice1', 'Voice2', 'Voice3', 'Voice4', 'Voice5'],
  bird: ['Bird'],
};
const AMBIENT = ['Rain', 'Rain2', 'Wind2', 'Fire'];

export function setSound(on) { enabled = on; if (master) master.gain.value = on ? 0.9 : 0; }
let loading = null;
export function unlockAudio() {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -10; comp.ratio.value = 4; comp.connect(ctx.destination);
      master = ctx.createGain(); master.gain.value = enabled ? 0.9 : 0; master.connect(comp);
      amb = ctx.createGain(); amb.gain.value = 1; amb.connect(master);
      const n = ctx.sampleRate * 2; noiseBuf = ctx.createBuffer(1, n, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      loadAll();
    } catch (e) { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
}
function loadAll() {
  if (loading) return loading;
  const names = new Set([...Object.values(BANKS).flat(), ...AMBIENT]);
  loading = Promise.all([...names].map(n => fetch(`sfx/${n}.mp3`).then(r => r.arrayBuffer()).then(a => new Promise((res) => ctx.decodeAudioData(a, b => { buf.set(n, b); res(); }, () => res()))).catch(() => { })));
  loading.then(() => { if (pendingAmb) startAmbient(pendingAmb); });
  return loading;
}

// Listener position for distance and panning.
const L = { x: 0, y: 1.6, z: 0 };
const last = new Map();
// play('woodHeavy', { pos, vol, rate })
export function play(bank, o = {}) {
  if (!ctx || !enabled) return;
  const list = BANKS[bank] || [bank];
  let name = list[(Math.random() * list.length) | 0];
  if (list.length > 1 && name === last.get(bank)) name = list[(list.indexOf(name) + 1) % list.length];
  last.set(bank, name);
  const b = buf.get(name); if (!b) return;
  const t = ctx.currentTime + (o.delay || 0);
  const s = ctx.createBufferSource(); s.buffer = b;
  s.playbackRate.value = (o.rate || 1) * (1 + (Math.random() - 0.5) * (o.var ?? 0.1));
  const g = ctx.createGain();
  let vol = o.vol ?? 1;
  let pan = 0;
  if (o.pos) {
    const dx = o.pos.x - L.x, dz = o.pos.z - L.z, d = Math.hypot(dx, dz);
    vol *= 1 / (1 + Math.max(0, d - 3) * 0.07);
    pan = Math.max(-0.8, Math.min(0.8, dx / Math.max(2, d) * 1.5));
  }
  g.gain.value = vol;
  let node = s;
  if (o.lowpass) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lowpass; node.connect(f); node = f; }
  node.connect(g);
  if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(master); } else g.connect(master);
  s.start(t);
}

// ---------- synthesised layers (for things recordings can't cover) ----------
function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
function tone(type, f0, f1, dur, vol, delay = 0, a = 0.004) {
  const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  env(g, t, a, vol, dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + a + 0.05);
}
function noise(dur, vol, type, f0, f1, q = 1, delay = 0, a = 0.003) {
  const t = ctx.currentTime + delay, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  env(g, t, a, vol, dur); s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + dur + a + 0.05);
}
export function synth(name, k = 1, v = 1) {
  if (!ctx || !enabled) return;
  try {
    if (name === 'whoosh') noise(0.28, 0.18 * k, 'bandpass', 300, 1800 + k * 1500, 1.4, 0, 0.07);
    else if (name === 'gongHum') { // long shimmering body of a big gong (k = pitch, v = loudness)
      for (const [f, a, d] of [[92, 0.3, 5.5], [131, 0.13, 4.5], [187, 0.1, 3.8], [254, 0.07, 3], [341, 0.05, 2.4], [469, 0.035, 1.8], [612, 0.02, 1.2]]) tone('sine', f * k, f * k * 0.982, d * (0.6 + 0.4 * v), a * v, 0, 0.01);
      noise(0.6, 0.1 * v, 'lowpass', 1400, 200, 1);
    } else if (name === 'ping') { for (const r of [1, 2.71, 5.1]) tone('sine', 1500 * k * r, 1490 * k * r, 0.7 / r, 0.08 * v / r); }
    else if (name === 'cheer') { for (let i = 0; i < 3; i++) noise(1.1, 0.05 * k, 'bandpass', 800 + i * 400, 1300 + i * 300, 2, i * 0.06, 0.2); }
    else if (name === 'gasp') noise(0.5, 0.06 * k, 'bandpass', 1200, 700, 3, 0, 0.05);
    else if (name === 'click') tone('sine', 900, 600, 0.05, 0.1);
    else if (name === 'thwop') { tone('sine', 300, 120, 0.12, 0.35); noise(0.06, 0.2, 'lowpass', 800, 300); }
    else if (name === 'snow') noise(0.22, 0.35 * k, 'lowpass', 2500, 500, 0.7, 0, 0.002);
    else if (name === 'streak') [784, 988, 1175].forEach((f, i) => tone('triangle', f * k, f * k, 0.12, 0.05, i * 0.05));
  } catch (e) { }
}

// ---------- ambience loops ----------
let ambNodes = [], pendingAmb = null;
export function startAmbient(list) {
  stopAmbient();
  pendingAmb = list;
  if (!ctx) return;
  for (const a of list) {
    const b = buf.get(a.name); if (!b) continue;
    const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = a.rate || 1;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(a.vol, ctx.currentTime + 1.5);
    let node = s;
    if (a.lowpass) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = a.lowpass; s.connect(f); node = f; }
    node.connect(g); g.connect(amb); s.start(0, Math.random() * b.duration);
    ambNodes.push({ s, g });
  }
}
export function stopAmbient() {
  if (ctx) for (const n of ambNodes) { try { n.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.3); n.s.stop(ctx.currentTime + 1.5); } catch (e) { } }
  ambNodes = [];
}
export function setListener(p) { L.x = p.x; L.y = p.y; L.z = p.z; }
export function ready() { return !!ctx; }
