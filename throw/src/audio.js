// Synthesised sound effects (no audio files needed).
let ctx = null, master = null, enabled = true, noiseBuf = null;
export function setSound(on) { enabled = on; }
export function unlockAudio() {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.7; master.connect(ctx.destination);
      const n = ctx.sampleRate * 1.5; noiseBuf = ctx.createBuffer(1, n, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
}
function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
function tone(type, f0, f1, dur, vol = 0.3, delay = 0, a = 0.005) {
  const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  env(g, t, a, vol, dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + a + 0.05);
}
function noise(dur, vol, ftype, f0, f1, q = 1, delay = 0, a = 0.003) {
  const t = ctx.currentTime + delay, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf; f.type = ftype; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  env(g, t, a, vol, dur); s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + dur + a + 0.05);
}
function metalHit(base, dur, vol) { for (const r of [1, 2.76, 5.4, 8.93]) tone('sine', base * r, base * r * 0.995, dur / Math.sqrt(r), vol / r); }
const S = {
  whoosh(p = 1) { noise(0.25, 0.25 * p, 'bandpass', 400, 2200 + p * 1500, 1.2, 0, 0.06); },
  thunk() { tone('sine', 180, 60, 0.12, 0.5); noise(0.06, 0.4, 'lowpass', 2500, 400); },
  clang() { metalHit(620 + Math.random() * 200, 0.5, 0.25); noise(0.05, 0.3, 'highpass', 3000, 6000); },
  gong() { metalHit(110, 3.5, 0.45); tone('sine', 220, 214, 2.5, 0.15); noise(0.08, 0.3, 'lowpass', 1500, 300); },
  bell() { metalHit(880, 2.5, 0.3); tone('sine', 1760, 1755, 1.5, 0.1); },
  smash() { noise(0.4, 0.5, 'highpass', 3000, 1500, 0.7); for (let i = 0; i < 8; i++) tone('sine', 2500 + Math.random() * 4000, 2000, 0.08, 0.06, Math.random() * 0.25); },
  splat() { noise(0.3, 0.6, 'lowpass', 1400, 200, 2); tone('sine', 140, 50, 0.2, 0.3); },
  pop() { noise(0.08, 0.6, 'bandpass', 1500, 600, 0.8); tone('square', 300, 80, 0.06, 0.12); },
  thud() { tone('sine', 120, 45, 0.18, 0.5); noise(0.1, 0.3, 'lowpass', 900, 200); },
  bonk() { tone('triangle', 500, 900, 0.08, 0.25); tone('triangle', 700, 300, 0.15, 0.2, 0.06); },
  oi() { tone('sawtooth', 260, 420, 0.12, 0.12); tone('sawtooth', 420, 220, 0.25, 0.12, 0.12); },
  squeak() { tone('square', 900, 1800, 0.08, 0.1); tone('square', 1800, 1100, 0.15, 0.1, 0.08); },
  coin() { tone('square', 988, 988, 0.08, 0.08); tone('square', 1319, 1319, 0.25, 0.08, 0.08); },
  star(i = 0) { tone('triangle', 523 * Math.pow(1.26, i), 523 * Math.pow(1.26, i), 0.3, 0.2); tone('sine', 1046 * Math.pow(1.26, i), 1046 * Math.pow(1.26, i), 0.4, 0.08); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, f, 0.3, 0.18, i * 0.11)); },
  lose() { [392, 330, 262].forEach((f, i) => tone('triangle', f, f * 0.98, 0.35, 0.16, i * 0.16)); },
  click() { tone('sine', 900, 600, 0.05, 0.12); },
  buy() { [659, 880, 1175].forEach((f, i) => tone('square', f, f, 0.12, 0.07, i * 0.07)); },
  tick() { tone('sine', 1200, 1200, 0.03, 0.05); },
  cheer() { for (let i = 0; i < 3; i++) noise(0.9, 0.08, 'bandpass', 900 + i * 400, 1400 + i * 300, 2, i * 0.05, 0.15); },
};
export function sfx(name, ...a) { if (!enabled || !ctx) return; try { S[name](...a); } catch (e) { } }
