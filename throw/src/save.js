// Progress saved on the phone (falls back to memory where storage is blocked).
const KEY = 'throwdown-save-v1';
let store = null;
try { const t = '__t'; localStorage.setItem(t, t); localStorage.removeItem(t); store = localStorage; } catch (e) { store = null; }
const fresh = () => ({ coins: 0, owned: ['pencil'], equipped: 'pencil', stars: {}, best: {}, settings: { sound: true, vibe: true, guide: true, quality: 'high' }, seenHint: false });
export function load() {
  let d = null;
  try { d = store && JSON.parse(store.getItem(KEY)); } catch (e) { d = null; }
  const f = fresh();
  if (!d) return f;
  return { ...f, ...d, settings: { ...f.settings, ...(d.settings || {}) } };
}
export function save(d) { try { store && store.setItem(KEY, JSON.stringify(d)); } catch (e) { } }
export function reset() { const f = fresh(); save(f); return f; }
