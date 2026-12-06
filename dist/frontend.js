// HelloPet Companions v2 — Native Lumiverse Spindle Frontend Extension
// 11-State Smooth Engine + IndexedDB Persistence + Rich Settings Panel

const CFG_KEY = 'hellopet_lumiverse_cfg_v2';
const DB_NAME = 'hellopet_lumiverse_packs_v2';
const STORE_NAME = 'packs';

const WHITE_DOBERMAN_SVG = "<svg viewBox=\"0 0 120 120\" xmlns=\"http://www.w3.org/2000/svg\" class=\"hp-pet-sprite\">\n      <!-- Sleek docked white tail -->\n      <g class=\"hp-svg-tail\">\n        <path d=\"M84 74 C93 70, 98 62, 95 57 C91 54, 84 61, 81 67 Z\" fill=\"#f8fafc\" stroke=\"#475569\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n      </g>\n      <!-- Back legs -->\n      <path d=\"M70 84 C69 96, 70 107, 76 107 C82 107, 83 96, 81 84 Z\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n      <!-- Athletic chibi white body -->\n      <path d=\"M38 64 C35 76, 37 91, 48 94 C59 96, 73 94, 83 87 C89 82, 88 68, 79 62 Z\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n      <!-- Soft cream/tan albino-doberman chest marking -->\n      <path d=\"M42 66 C40 76, 42 87, 50 90 C55 91, 59 87, 60 79 C61 72, 57 66, 51 65 Z\" fill=\"#fef3c7\"/>\n      <!-- Front slender legs -->\n      <path d=\"M42 84 C40 97, 41 108, 47 108 C53 108, 54 97, 52 85 Z\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n      <path d=\"M55 86 C54 98, 55 108, 61 108 C67 108, 68 98, 65 86 Z\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n      <!-- Sleek red/gold collar -->\n      <path d=\"M40 60 Q54 67 68 60\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n      <circle cx=\"52\" cy=\"66\" r=\"3\" fill=\"#fbbf24\" stroke=\"#92400e\" stroke-width=\"1.2\"/>\n      <!-- Tall pointed Doberman ears -->\n      <path d=\"M39 36 L34 11 C34 8, 38 7, 41 10 L51 28 Z\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n      <path d=\"M40 31 L38 15 L47 28 Z\" fill=\"#fecdd3\"/>\n      <path d=\"M68 35 L74 10 C75 7, 79 8, 79 12 L77 32 Z\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n      <path d=\"M70 30 L75 15 L75 29 Z\" fill=\"#fecdd3\"/>\n      <!-- Chibi White Doberman Head -->\n      <path d=\"M35 45 C35 31, 46 24, 58 25 C71 26, 79 35, 78 48 C77 59, 67 64, 54 64 C41 64, 32 58, 30 51 C29 47, 32 45, 35 45 Z\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n      <!-- Soft cream eyebrow pips -->\n      <ellipse cx=\"45\" cy=\"36\" rx=\"3\" ry=\"1.8\" fill=\"#fde68a\"/>\n      <ellipse cx=\"62\" cy=\"36\" rx=\"3\" ry=\"1.8\" fill=\"#fde68a\"/>\n      <!-- Ice-blue eyes -->\n      <g class=\"hp-svg-eyes-open\">\n        <circle cx=\"45\" cy=\"44\" r=\"4.6\" fill=\"#38bdf8\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n        <circle cx=\"45\" cy=\"44\" r=\"2.2\" fill=\"#0f172a\"/>\n        <circle cx=\"43.6\" cy=\"42.4\" r=\"1.5\" fill=\"#ffffff\"/>\n        <circle cx=\"62\" cy=\"44\" r=\"4.6\" fill=\"#38bdf8\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n        <circle cx=\"62\" cy=\"44\" r=\"2.2\" fill=\"#0f172a\"/>\n        <circle cx=\"60.6\" cy=\"42.4\" r=\"1.5\" fill=\"#ffffff\"/>\n      </g>\n      <!-- Happy eyes ^ ^ -->\n      <g class=\"hp-svg-eyes-happy\" stroke=\"#334155\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\">\n        <path d=\"M40 45 Q45 39 50 45\"/>\n        <path d=\"M57 45 Q62 39 67 45\"/>\n      </g>\n      <!-- Sleeping eyes - - -->\n      <g class=\"hp-svg-eyes-sleep\" stroke=\"#475569\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\">\n        <path d=\"M41 45 Q45 48 49 45\"/>\n        <path d=\"M58 45 Q62 48 66 45\"/>\n      </g>\n      <!-- Blush -->\n      <g class=\"hp-svg-blush\">\n        <ellipse cx=\"38\" cy=\"50\" rx=\"4\" ry=\"2.2\" fill=\"#fb7185\"/>\n        <ellipse cx=\"68\" cy=\"50\" rx=\"4\" ry=\"2.2\" fill=\"#fb7185\"/>\n      </g>\n      <!-- Pinkish-tan nose & cute smile -->\n      <ellipse cx=\"48\" cy=\"51.5\" rx=\"3.5\" ry=\"2.4\" fill=\"#d6a388\" stroke=\"#64748b\" stroke-width=\"1\"/>\n      <path d=\"M44 56 Q48 59.5 53 56\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n      <!-- Open bark mouth -->\n      <ellipse class=\"hp-svg-bark-mouth\" cx=\"49\" cy=\"58\" rx=\"4.2\" ry=\"3.2\" fill=\"#fb7185\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n    </svg>";
const WHITE_DOBERMAN_THUMB = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(WHITE_DOBERMAN_SVG);

const DEFAULT_QUIPS = ["Forget something?\n(me)","Swipe left & right to pet me! 🐾","Ready for zoomies anytime ✨","Standing guard over your chat 🫡","ooh that reply was good 👀","hydrate!! also give treats","drag me to the edge if i'm in the way!","10/10 storytelling, 0/10 snacks"];
const QUIPS_PET = ["hehehe more!! 💕","yes right there!! ✨","best human ever 🐾","💖💖💖","tail wagging at max speed!"];
const QUIPS_PARK = ["parked & locked! 📌","cozy edge spot 🫡","guarding the border, drag me out anytime"];
const QUIPS_REPLY = ["woof! new reply! 👀","oooh plot twist?!","arf! good one 🐾","wait what happens next?!"];
const QUIPS_ZOOMIES = ["ZOOMIES ACTIVATED!! ⚡","NYOOOOM!! 💨","can't catch me!! ✨"];
const DEFAULT_FPS = {"walk_side":10,"walk_front":10,"walk_back":10,"idle":6,"sit":6,"run_side":14,"jump_side":12,"happy":10,"sleep":5,"play_bow":10,"bark":10};

const CSS = `
:root { --hp-dock-op: 0.35; --hp-size: 92px; }
.hp-stage { position: fixed; inset: 0; pointer-events: none; z-index: 9500; overflow: hidden; }
.hp-dock {
  position: fixed; top: 50%; width: 76px; height: 152px;
  transform: translateY(-50%) scale(0.88); opacity: 0; pointer-events: none;
  transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22,1,0.36,1);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
  z-index: 9510; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  background: rgba(255,255,255, calc(var(--hp-dock-op) * 0.42));
  border: 1.5px solid rgba(255,255,255, calc(var(--hp-dock-op) * 0.65));
}
.hp-dock-left { left: 0; border-left: none; border-radius: 0 999px 999px 0; padding-right: 8px; }
.hp-dock-right { right: 0; border-right: none; border-radius: 999px 0 0 999px; padding-left: 8px; }
.hp-dock.visible { opacity: var(--hp-dock-op); transform: translateY(-50%) scale(1); }
.hp-dock.visible.hovered { opacity: max(var(--hp-dock-op), 0.16); transform: translateY(-50%) scale(1.08); background: rgba(74,222,128, calc(max(var(--hp-dock-op),0.22)*0.45)); }
.hp-dock.zero, .hp-dock.zero.visible, .hp-dock.zero.visible.hovered { opacity: 0 !important; backdrop-filter: none !important; }
.hp-dock-lbl { font-size: 10px; font-weight: 700; text-transform: uppercase; color: #fff; text-align: center; text-shadow: 0 1px 4px rgba(0,0,0,0.6); }
.hp-pet { position: fixed; left: 0; top: 0; width: var(--hp-size); height: var(--hp-size); pointer-events: auto; user-select: none; touch-action: none; cursor: grab; z-index: 9520; will-change: transform; display: flex; align-items: center; justify-content: center; }
.hp-pet.is-dragging { cursor: grabbing; z-index: 9550; }
.hp-body { width: 100%; height: 100%; position: relative; display: flex; align-items: center; justify-content: center; transform-origin: center bottom; }
.hp-flip { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; transition: transform 0.18s cubic-bezier(0.34,1.56,0.64,1); }
.hp-pet.facing-left .hp-flip { transform: scaleX(-1); }
.hp-pet-sprite { width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 6px 10px rgba(0,0,0,0.42)); pointer-events: none; }
.hp-pet.use-css.state-idle .hp-body { animation: hpBreathe 2.6s ease-in-out infinite; }
.hp-pet.use-css.state-walk_side .hp-body, .hp-pet.use-css.state-walk_front .hp-body, .hp-pet.use-css.state-walk_back .hp-body { animation: hpTrot 0.42s ease-in-out infinite; }
.hp-pet.use-css.state-run_side .hp-body { animation: hpRun 0.26s ease-in-out infinite; }
.hp-pet.use-css.state-jump_side .hp-body { animation: hpJump 0.45s ease-in-out infinite; }
.hp-pet.use-css.state-happy .hp-body { animation: hpHappy 0.32s ease-in-out infinite; }
.hp-pet.use-css.state-bark .hp-body { animation: hpBark 0.36s ease-in-out infinite; }
.hp-pet.is-dragging .hp-body { animation: none !important; }
@keyframes hpBreathe { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-2px) scale(0.98,1.03)} }
@keyframes hpTrot { 0%,100%{transform:translateY(0)} 25%{transform:translateY(-6px) rotate(-2.5deg)} 75%{transform:translateY(-6px) rotate(2.5deg)} }
@keyframes hpRun { 0%,100%{transform:translateY(0) rotate(4deg)} 50%{transform:translateY(-9px) rotate(-4deg)} }
@keyframes hpJump { 0%,100%{transform:translateY(0)} 45%{transform:translateY(-18px)} }
@keyframes hpHappy { 0%,100%{transform:translateY(0) scale(1.06,0.94)} 50%{transform:translateY(-8px) scale(0.96,1.06)} }
@keyframes hpBark { 0%,100%{transform:translateY(0)} 35%{transform:translateY(-5px) scale(1.05,0.96)} }
.hp-svg-tail { transform-box: fill-box; transform-origin: bottom left; animation: hpTail 1.1s ease-in-out infinite; }
@keyframes hpTail { 0%,100%{transform:rotate(-8deg)} 50%{transform:rotate(14deg)} }
.hp-svg-eyes-happy, .hp-svg-eyes-sleep, .hp-svg-bark-mouth, .hp-svg-blush { opacity: 0; }
.hp-pet.state-happy .hp-svg-eyes-open, .hp-pet.state-sleep .hp-svg-eyes-open { opacity: 0; }
.hp-pet.state-happy .hp-svg-eyes-happy, .hp-pet.state-happy .hp-svg-blush, .hp-pet.state-sleep .hp-svg-eyes-sleep, .hp-pet.state-bark .hp-svg-bark-mouth { opacity: 1; }
.hp-zzz { position: absolute; top: -6px; right: 4px; font-weight: 700; font-size: 13px; color: #a5f3fc; opacity: 0; pointer-events: none; }
.hp-pet.state-sleep .hp-zzz { opacity: 1; animation: hpZzz 2s ease-in-out infinite; }
@keyframes hpZzz { 0%{transform:translate(0,4px) scale(0.8);opacity:0} 40%{opacity:1} 100%{transform:translate(8px,-14px) scale(1.15);opacity:0} }
.hp-quip {
  position: absolute; bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%) scale(0.85); opacity: 0;
  background: #fff; color: #111827; font-weight: 700; font-size: 12.5px; line-height: 1.25;
  padding: 8px 12px; border-radius: 12px; box-shadow: 0 8px 22px rgba(0,0,0,0.36);
  max-width: 185px; min-width: 82px; width: max-content; pointer-events: none;
  transition: opacity 0.22s ease, transform 0.24s cubic-bezier(0.34,1.56,0.64,1); z-index: 9560;
}
.hp-quip::after { content: ''; position: absolute; bottom: -6px; left: 24px; width: 12px; height: 12px; background: #fff; transform: rotate(45deg); border-radius: 2px; }
.hp-quip.show { opacity: 1; transform: translateX(-50%) scale(1); }
.hp-pet.docked-left .hp-quip { left: 8px; transform: translateX(0) scale(0.85); }
.hp-pet.docked-left .hp-quip.show { transform: translateX(0) scale(1); }
.hp-pet.docked-right .hp-quip { left: auto; right: 8px; transform: translateX(0) scale(0.85); }
.hp-pet.docked-right .hp-quip.show { transform: translateX(0) scale(1); }
.hp-pet.docked-right .hp-quip::after { left: auto; right: 24px; }
.hp-heart { position: fixed; pointer-events: none; z-index: 9570; animation: hpHeart 1.15s ease-out forwards; }
@keyframes hpHeart { 0%{opacity:0;transform:translate(-50%,0) scale(0.5)} 20%{opacity:1;transform:translate(-50%,-14px) scale(1.1)} 100%{opacity:0;transform:translate(calc(-50% + var(--dx,0px)),-64px) scale(0.8)} }

/* Lumiverse Drawer UI */
.hp-ui { padding: 12px; display: flex; flex-direction: column; gap: 12px; color: var(--lumiverse-text, #f3f4f6); font-size: 12.5px; }
.hp-card { background: var(--lumiverse-fill-subtle, rgba(255,255,255,0.04)); border: 1px solid var(--lumiverse-border, rgba(255,255,255,0.1)); border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 10px; }
.hp-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.hp-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.hp-muted { font-size: 11px; opacity: 0.68; line-height: 1.3; }
.hp-btn { background: rgba(255,255,255,0.06); color: inherit; border: 1px solid var(--lumiverse-border, rgba(255,255,255,0.14)); border-radius: 9px; padding: 8px 10px; font-weight: 600; font-size: 12px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; }
.hp-btn:hover { background: rgba(255,255,255,0.12); }
.hp-input, .hp-select { width: 100%; background: rgba(0,0,0,0.28); border: 1px solid var(--lumiverse-border, rgba(255,255,255,0.14)); border-radius: 8px; padding: 7px 10px; color: inherit; font-size: 12px; }
.hp-thumb { width: 42px; height: 42px; border-radius: 10px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; overflow: hidden; flex-shrink: 0; }
.hp-thumb img { width: 38px; height: 38px; object-fit: contain; }
.hp-paw-btn { padding: 6px 10px; border-radius: 8px; background: rgba(255,255,255,0.06); border: 1px solid var(--lumiverse-border, rgba(255,255,255,0.14)); cursor: pointer; }
`;

function openDB() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB_NAME, 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(STORE_NAME)) r.result.createObjectStore(STORE_NAME, { keyPath: 'id' }); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
}
async function dbPut(rec) { const db = await openDB(); return new Promise((res, rej) => { const tx = db.transaction(STORE_NAME, 'readwrite'); tx.objectStore(STORE_NAME).put(rec); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); }
async function dbDel(id) { const db = await openDB(); return new Promise((res, rej) => { const tx = db.transaction(STORE_NAME, 'readwrite'); tx.objectStore(STORE_NAME).delete(id); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); }
async function dbAll() { try { const db = await openDB(); return await new Promise((res, rej) => { const r = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).getAll(); r.onsuccess = () => res(r.result || []); r.onerror = () => rej(r.error); }); } catch { return []; } }

function mapState(path) {
  const p = path.toLowerCase();
  if (p.includes('walk_side') || p.includes('01_walk') || p.includes('walking')) return 'walk_side';
  if (p.includes('walk_front') || p.includes('02_walk')) return 'walk_front';
  if (p.includes('walk_back') || p.includes('03_walk')) return 'walk_back';
  if (p.includes('idle') || p.includes('04_idle') || p.includes('breathe_blink')) return 'idle';
  if (p.includes('sitting') || p.includes('05_sit') || p.includes('/sit')) return 'sit';
  if (p.includes('running') || p.includes('run_side') || p.includes('06_run')) return 'run_side';
  if (p.includes('jumping') || p.includes('jump_side') || p.includes('07_jump')) return 'jump_side';
  if (p.includes('happy') || p.includes('hearts') || p.includes('08_happy') || p.includes('pet')) return 'happy';
  if (p.includes('sleep') || p.includes('09_sleep')) return 'sleep';
  if (p.includes('play_bow') || p.includes('10_play') || p.includes('play')) return 'play_bow';
  if (p.includes('bark') || p.includes('11_bark')) return 'bark';
  return null;
}

async function parseZip(ab) {
  const bytes = new Uint8Array(ab), view = new DataView(ab);
  let eocd = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) { if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; } }
  if (eocd === -1) throw new Error('Invalid ZIP');
  const total = view.getUint16(eocd + 10, true);
  let off = view.getUint32(eocd + 16, true);
  const dec = new TextDecoder(), entries = [];
  let cfg = null;
  for (let i = 0; i < total; i++) {
    if (view.getUint32(off, true) !== 0x02014b50) break;
    const m = view.getUint16(off + 10, true), cs = view.getUint32(off + 20, true);
    const nl = view.getUint16(off + 28, true), el = view.getUint16(off + 30, true), cl = view.getUint16(off + 32, true);
    const lh = view.getUint32(off + 42, true);
    const name = dec.decode(bytes.subarray(off + 46, off + 46 + nl));
    off += 46 + nl + el + cl;
    if (name.endsWith('/') || name.includes('__MACOSX')) continue;
    const st = lh + 30 + view.getUint16(lh + 26, true) + view.getUint16(lh + 28, true);
    const comp = bytes.subarray(st, st + cs);
    let raw = null;
    if (m === 0) raw = comp.slice();
    else if (m === 8 && typeof DecompressionStream !== 'undefined') {
      const ds = new DecompressionStream('deflate-raw'); const w = ds.writable.getWriter(); w.write(comp); w.close();
      raw = new Uint8Array(await new Response(ds.readable).arrayBuffer());
    } else continue;
    if (name.toLowerCase().endsWith('animation_config.json')) { try { cfg = JSON.parse(dec.decode(raw)); } catch {} continue; }
    if (!/\.(png|gif|webp|jpg|jpeg)$/i.test(name)) continue;
    const ext = name.split('.').pop().toLowerCase();
    const mime = ext === 'gif' ? 'image/gif' : ext === 'webp' ? 'image/webp' : 'image/png';
    entries.push({ path: name, blob: new Blob([raw], { type: mime }) });
  }
  entries.sort((a, b) => a.path.localeCompare(b.path, undefined, { numeric: true }));
  const nonPrev = entries.filter(e => !e.path.toLowerCase().includes('previews/'));
  const src = nonPrev.length ? nonPrev : entries;
  const statesBlobs = {}, fb = [];
  src.forEach(e => { const s = mapState(e.path); if (s) { (statesBlobs[s] = statesBlobs[s] || []).push(e.blob); } else fb.push(e.blob); });
  if (!Object.keys(statesBlobs).length && fb.length) statesBlobs.idle = fb;
  const fpsMap = { ...DEFAULT_FPS };
  if (cfg) {
    const a = cfg.animations || cfg;
    if (Array.isArray(a)) a.forEach(x => { const s = mapState(x.folder || x.name || ''); if (s && x.fps) fpsMap[s] = Number(x.fps); });
    else if (typeof a === 'object') Object.entries(a).forEach(([k, v]) => { const s = mapState(k); if (s && v?.fps) fpsMap[s] = Number(v.fps); });
  }
  const thumbBlob = statesBlobs.idle?.[0] || statesBlobs.walk_side?.[0] || Object.values(statesBlobs)[0]?.[0] || null;
  return { statesBlobs, fpsMap, thumbBlob };
}

function hydrate(statesBlobs) {
  const statesUrls = {}; let totalFrames = 0;
  for (const [s, arr] of Object.entries(statesBlobs)) {
    statesUrls[s] = arr.map(b => {
      const u = typeof b === 'string' ? b : URL.createObjectURL(b);
      const im = new Image(); im.src = u; if (im.decode) im.decode().catch(() => {});
      totalFrames++; return u;
    });
  }
  return { statesUrls, totalFrames, stateCount: Object.keys(statesUrls).length };
}

export function setup(ctx) {
  const removeStyle = ctx.dom.addStyle(CSS);
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(CFG_KEY) || '{}'); } catch {}

  const st = {
    masterEnabled: saved.masterEnabled ?? true,
    petSize: saved.petSize ?? 92,
    speedMult: saved.speedMult ?? 1.0,
    dockOpacity: saved.dockOpacity ?? 35,
    dragToEdgeLock: saved.dragToEdgeLock ?? true,
    parkSide: saved.parkSide || 'right',
    reactToAi: saved.reactToAi ?? true,
    tapBubbles: saved.tapBubbles ?? true,
    quips: Array.isArray(saved.quips) && saved.quips.length ? saved.quips : [...DEFAULT_QUIPS],
    pets: [
      {
        id: 'white_doberman_template', name: 'White Doberman', type: 'builtin',
        enabled: saved.dobermanEnabled ?? true, docked: saved.dobermanDocked ?? null,
        thumbUrl: WHITE_DOBERMAN_THUMB, fpsMap: { ...DEFAULT_FPS },
        x: 130, y: 200, facing: 'right', state: 'idle', stateTimer: 1600, quipTimer: 6000, petCooldown: 0, zoomiesTimer: 0
      }
    ]
  };

  function persistCfg() {
    try {
      const dob = st.pets.find(p => p.id === 'white_doberman_template');
      localStorage.setItem(CFG_KEY, JSON.stringify({
        masterEnabled: st.masterEnabled, petSize: st.petSize, speedMult: st.speedMult,
        dockOpacity: st.dockOpacity, dragToEdgeLock: st.dragToEdgeLock, parkSide: st.parkSide,
        reactToAi: st.reactToAi, tapBubbles: st.tapBubbles, quips: st.quips,
        dobermanEnabled: dob?.enabled ?? true, dobermanDocked: dob?.docked ?? null
      }));
    } catch {}
  }

  const stage = document.createElement('div'); stage.className = 'hp-stage';
  const dockL = document.createElement('div'); dockL.className = 'hp-dock hp-dock-left'; dockL.innerHTML = '<span>📌</span><span class="hp-dock-lbl">Park<br/>Left</span>';
  const dockR = document.createElement('div'); dockR.className = 'hp-dock hp-dock-right'; dockR.innerHTML = '<span>📌</span><span class="hp-dock-lbl">Park<br/>Right</span>';
  stage.append(dockL, dockR);
  document.body.appendChild(stage);

  const domMap = new Map();
  let rafId = 0, renderPanelFn = () => {};

  function applyVars() {
    document.documentElement.style.setProperty('--hp-size', st.petSize + 'px');
    document.documentElement.style.setProperty('--hp-dock-op', (st.dockOpacity / 100).toFixed(2));
    dockL.classList.toggle('zero', st.dockOpacity === 0);
    dockR.classList.toggle('zero', st.dockOpacity === 0);
  }
  applyVars();

  function showDocks(v) {
    const ok = v && st.dragToEdgeLock;
    dockL.classList.toggle('visible', ok); dockR.classList.toggle('visible', ok);
    if (!ok) { dockL.classList.remove('hovered'); dockR.classList.remove('hovered'); }
  }

  function checkDock(cx, cy) {
    if (!st.dragToEdgeLock || Math.abs(cy - window.innerHeight / 2) > 130) return null;
    if (cx <= 86) return 'left';
    if (cx >= window.innerWidth - 86) return 'right';
    return null;
  }

  function resolveFrames(pet, sName) {
    if (pet.type !== 'custom' || !pet.statesUrls) return null;
    const m = pet.statesUrls;
    if (m[sName]?.length) return m[sName];
    if (sName.startsWith('walk_') || sName === 'run_side') return m.walk_side || m.idle || Object.values(m)[0];
    if (sName === 'sleep') return m.sit || m.idle || Object.values(m)[0];
    return m.happy || m.idle || m.walk_side || Object.values(m)[0];
  }

  const STATES = ['idle','walk_side','walk_front','walk_back','sit','run_side','jump_side','happy','sleep','play_bow','bark'];
  function syncClasses(pet) {
    const e = domMap.get(pet.id); if (!e) return;
    const frames = resolveFrames(pet, pet.state);
    e.el.classList.toggle('use-css', !(frames && frames.length > 1));
    e.el.classList.toggle('facing-left', pet.facing === 'left' && pet.state !== 'walk_front' && pet.state !== 'walk_back');
    STATES.forEach(s => e.el.classList.remove('state-' + s));
    e.el.classList.add('state-' + pet.state);
    e.el.classList.toggle('docked-left', pet.docked === 'left');
    e.el.classList.toggle('docked-right', pet.docked === 'right');
    if (pet.type === 'custom' && e.img && frames?.length) {
      const u = frames[pet.frameIndex % frames.length];
      if (e.img.src !== u) e.img.src = u;
    }
  }

  function setState(pet, sName, ms) {
    if (pet.state !== sName) { pet.state = sName; pet.frameIndex = 0; pet.frameAccum = 0; }
    if (typeof ms === 'number') pet.stateTimer = ms;
    syncClasses(pet);
  }

  function say(pet, txt) {
    if (!st.tapBubbles && !txt) return;
    const e = domMap.get(pet.id); if (!e) return;
    e.quip.innerText = txt || st.quips[Math.floor(Math.random() * st.quips.length)];
    e.quip.classList.add('show');
    clearTimeout(e.qt); e.qt = setTimeout(() => e.quip.classList.remove('show'), 3600);
  }

  function hearts(x, y) {
    for (let i = 0; i < 4; i++) {
      const h = document.createElement('div'); h.className = 'hp-heart';
      h.style.left = (x + (Math.random() - 0.5) * 28) + 'px'; h.style.top = (y - 8) + 'px';
      h.style.setProperty('--dx', ((Math.random() - 0.5) * 60) + 'px');
      h.textContent = i % 2 === 0 ? '❤️' : '✨';
      document.body.appendChild(h); setTimeout(() => h.remove(), 1200);
    }
  }

  function reactPet(pet) {
    const now = performance.now(); if (now - pet.petCooldown < 900) return;
    pet.petCooldown = now; pet.zoomiesTimer = 0;
    setState(pet, 'happy', 2200);
    hearts(pet.x + st.petSize / 2, pet.y + 14);
    say(pet, QUIPS_PET[Math.floor(Math.random() * QUIPS_PET.length)]);
  }

  function mountPet(pet) {
    if (domMap.has(pet.id)) return;
    const el = document.createElement('div'); el.className = 'hp-pet use-css state-idle';
    const quip = document.createElement('div'); quip.className = 'hp-quip';
    const zzz = document.createElement('div'); zzz.className = 'hp-zzz'; zzz.textContent = 'Zzz';
    const body = document.createElement('div'); body.className = 'hp-body';
    const flip = document.createElement('div'); flip.className = 'hp-flip';
    let img = null;
    if (pet.type === 'builtin') flip.innerHTML = WHITE_DOBERMAN_SVG;
    else { img = document.createElement('img'); img.className = 'hp-pet-sprite'; img.draggable = false; img.src = resolveFrames(pet, 'idle')?.[0] || ''; flip.appendChild(img); }
    body.appendChild(flip); el.append(quip, zzz, body); stage.appendChild(el);
    domMap.set(pet.id, { el, quip, body, img, qt: null });
    syncClasses(pet);

    let down = false, mode = null, sx = 0, sy = 0, ox = 0, oy = 0, lx = 0, ldir = 0, ch = 0, t0 = 0;
    let hlx = null, hdir = 0, hch = 0, ht = null;
    el.addEventListener('pointermove', e => {
      if (down || e.pointerType === 'touch') return;
      if (hlx !== null) {
        const dx = e.clientX - hlx;
        if (Math.abs(dx) > 5) { const d = dx > 0 ? 1 : -1; if (hdir && d !== hdir && ++hch >= 2) { reactPet(pet); hch = 0; } hdir = d; hlx = e.clientX; clearTimeout(ht); ht = setTimeout(() => { hch = 0; hdir = 0; }, 650); }
      } else hlx = e.clientX;
    });
    el.addEventListener('pointerleave', () => { hlx = null; hdir = 0; hch = 0; });
    el.addEventListener('pointerdown', e => {
      e.preventDefault(); el.setPointerCapture(e.pointerId);
      down = true; mode = 'undecided'; sx = lx = e.clientX; sy = e.clientY;
      ox = e.clientX - pet.x; oy = e.clientY - pet.y; ldir = 0; ch = 0; t0 = performance.now();
    });
    el.addEventListener('pointermove', e => {
      if (!down) return;
      const dxT = e.clientX - sx, dyT = e.clientY - sy, step = e.clientX - lx;
      if (mode === 'undecided') {
        if (Math.abs(step) > 4) { const d = step > 0 ? 1 : -1; if (ldir && d !== ldir) ch++; ldir = d; lx = e.clientX; }
        if (ch >= 2 && Math.hypot(dxT, dyT) < 95) { mode = 'pet'; reactPet(pet); return; }
        if (Math.hypot(dxT, dyT) > 18 && (Math.abs(dyT) > 12 || Math.abs(dxT) > 42 || performance.now() - t0 > 280)) {
          mode = 'drag'; pet.isDragging = true; pet.docked = null; pet.zoomiesTimer = 0;
          el.classList.add('is-dragging'); showDocks(true); setState(pet, 'jump_side');
        }
      } else if (mode === 'pet') {
        if (Math.abs(step) > 6) { const d = step > 0 ? 1 : -1; if (ldir && d !== ldir) reactPet(pet); ldir = d; lx = e.clientX; }
      } else if (mode === 'drag') {
        const px = pet.x; pet.x = e.clientX - ox; pet.y = e.clientY - oy;
        body.style.transform = `rotate(${Math.max(-20, Math.min(20, (pet.x - px) * 1.4))}deg) scale(1.05)`;
        el.style.transform = `translate3d(${pet.x}px,${pet.y}px,0)`;
        const z = checkDock(e.clientX, e.clientY);
        dockL.classList.toggle('hovered', z === 'left'); dockR.classList.toggle('hovered', z === 'right');
      }
    });
    const end = e => {
      if (!down) return; down = false;
      try { el.releasePointerCapture(e.pointerId); } catch {}
      if (mode === 'drag') {
        pet.isDragging = false; el.classList.remove('is-dragging'); body.style.transform = '';
        const z = checkDock(e.clientX, e.clientY); showDocks(false);
        if (z === 'left' || z === 'right') {
          pet.docked = z; pet.facing = z === 'left' ? 'right' : 'left';
          pet.x = z === 'left' ? 6 : window.innerWidth - st.petSize - 6;
          pet.y = window.innerHeight / 2 - st.petSize / 2;
          pet.sleepTimer = 9000; setState(pet, 'sit', 9000);
          say(pet, QUIPS_PARK[Math.floor(Math.random() * QUIPS_PARK.length)]);
        } else { pet.docked = null; setState(pet, 'idle', 1600); }
        persistCfg(); renderPanelFn();
      } else if (mode === 'undecided') { setState(pet, 'bark', 1200); if (st.tapBubbles) say(pet); }
      mode = null;
    };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }

  let lastT = performance.now();
  function tick(now) {
    const dt = Math.min(48, now - lastT); lastT = now;
    const maxX = Math.max(120, window.innerWidth - st.petSize - 8);
    const maxY = Math.max(120, window.innerHeight - st.petSize - 12);
    for (const pet of st.pets) {
      if (!st.masterEnabled || !pet.enabled) {
        const ex = domMap.get(pet.id); if (ex) { clearTimeout(ex.qt); ex.el.remove(); domMap.delete(pet.id); }
        continue;
      }
      mountPet(pet);
      const entry = domMap.get(pet.id);
      if (pet.type === 'custom' && entry?.img) {
        const fr = resolveFrames(pet, pet.state);
        if (fr && fr.length > 1) {
          const fps = (pet.fpsMap?.[pet.state] || DEFAULT_FPS[pet.state] || 10) * ((pet.state.startsWith('walk') || pet.state === 'run_side') ? Math.max(0.65, st.speedMult) : 1);
          pet.frameAccum = (pet.frameAccum || 0) + dt;
          if (pet.frameAccum >= 1000 / fps) { pet.frameAccum %= (1000 / fps); pet.frameIndex = ((pet.frameIndex || 0) + 1) % fr.length; entry.img.src = fr[pet.frameIndex]; }
        }
      }
      if (!pet.isDragging) {
        if (pet.zoomiesTimer > 0) {
          pet.zoomiesTimer -= dt;
          const dx = (pet.tx ?? pet.x) - pet.x, dy = (pet.ty ?? pet.y) - pet.y, d = Math.hypot(dx, dy);
          if (d < 14) { pet.tx = 10 + Math.random() * (maxX - 10); pet.ty = 56 + Math.random() * (maxY - 56); pet.facing = pet.tx < pet.x ? 'left' : 'right'; setState(pet, Math.random() < 0.35 ? 'jump_side' : 'run_side', 1400); }
          else { pet.x += (dx / d) * 0.21 * st.speedMult * dt; pet.y += (dy / d) * 0.21 * st.speedMult * dt; pet.facing = dx < -0.5 ? 'left' : (dx > 0.5 ? 'right' : pet.facing); }
          if (pet.zoomiesTimer <= 0) { setState(pet, 'play_bow', 1800); renderPanelFn(); }
        } else if (['happy','bark','play_bow','jump_side'].includes(pet.state)) {
          if ((pet.stateTimer -= dt) <= 0) setState(pet, pet.docked ? 'sit' : 'idle', 2200);
        } else if (pet.docked) {
          pet.x = pet.docked === 'left' ? 6 : window.innerWidth - st.petSize - 6;
          if (pet.state !== 'sleep' && (pet.sleepTimer = (pet.sleepTimer || 8000) - dt) <= 0) setState(pet, 'sleep', 999999);
        } else {
          pet.stateTimer -= dt;
          if (['idle','sit','sleep'].includes(pet.state) && pet.stateTimer <= 0) {
            const r = Math.random();
            if (r < 0.68) {
              pet.tx = 10 + Math.random() * (maxX - 10); pet.ty = 56 + Math.random() * (maxY - 56);
              const dx = pet.tx - pet.x, dy = pet.ty - pet.y;
              pet.facing = dx < 0 ? 'left' : 'right';
              setState(pet, Math.abs(dy) > Math.abs(dx) * 1.15 ? (dy > 0 ? 'walk_front' : 'walk_back') : 'walk_side', 4500 + Math.random() * 3000);
            } else if (r < 0.82) setState(pet, 'sit', 3200);
            else if (r < 0.92) setState(pet, 'play_bow', 1800);
            else setState(pet, 'sleep', 4500);
          } else if (pet.state.startsWith('walk_')) {
            const dx = (pet.tx ?? pet.x) - pet.x, dy = (pet.ty ?? pet.y) - pet.y, d = Math.hypot(dx, dy);
            if (d < 8 || pet.stateTimer <= 0) setState(pet, Math.random() < 0.35 ? 'sit' : 'idle', 2400 + Math.random() * 2500);
            else {
              pet.x += (dx / d) * 0.072 * st.speedMult * dt; pet.y += (dy / d) * 0.072 * st.speedMult * dt;
              const ws = Math.abs(dy) > Math.abs(dx) * 1.2 ? (dy > 0 ? 'walk_front' : 'walk_back') : 'walk_side';
              if (ws !== pet.state) setState(pet, ws);
              pet.facing = dx < -0.5 ? 'left' : (dx > 0.5 ? 'right' : pet.facing);
            }
          }
        }
        if ((pet.quipTimer -= dt) <= 0) { pet.quipTimer = 14000 + Math.random() * 14000; if (pet.state !== 'sleep' && st.tapBubbles) say(pet); }
        if (!pet.docked) { pet.x = Math.max(8, Math.min(maxX, pet.x)); pet.y = Math.max(56, Math.min(maxY, pet.y)); }
        if (entry) entry.el.style.transform = `translate3d(${pet.x}px,${pet.y}px,0)`;
      }
    }
    rafId = requestAnimationFrame(tick);
  }
  rafId = requestAnimationFrame(tick);

  // Load saved custom packs from IndexedDB
  dbAll().then(packs => {
    packs.forEach((rec, i) => {
      const h = hydrate(rec.statesBlobs);
      const thumbUrl = rec.thumbBlob ? (typeof rec.thumbBlob === 'string' ? rec.thumbBlob : URL.createObjectURL(rec.thumbBlob)) : Object.values(h.statesUrls)[0]?.[0];
      st.pets.push({
        id: rec.id, name: rec.name, type: 'custom', enabled: rec.enabled ?? true, docked: null,
        statesUrls: h.statesUrls, stateCount: h.stateCount, totalFrames: h.totalFrames,
        fpsMap: rec.fpsMap || { ...DEFAULT_FPS }, thumbUrl,
        x: 150 + i * 70, y: 200, facing: 'right', state: 'idle', stateTimer: 1500, quipTimer: 7000, petCooldown: 0, zoomiesTimer: 0
      });
    });
    renderPanelFn();
  });

  const unsubGen = ctx.events?.on?.('GENERATION_ENDED', () => {
    if (!st.masterEnabled || !st.reactToAi) return;
    const act = st.pets.filter(p => p.enabled);
    if (!act.length) return;
    const c = act[Math.floor(Math.random() * act.length)];
    setState(c, 'bark', 1300);
    say(c, QUIPS_REPLY[Math.floor(Math.random() * QUIPS_REPLY.length)]);
  });

  let drawerHandle = null;
  if (ctx.ui?.registerDrawerTab) {
    drawerHandle = ctx.ui.registerDrawerTab({ id: 'hellopet_companions', title: 'HelloPet', shortName: 'Pets', description: '11-State Screen Pets & Master Pack Loader' });
    const root = drawerHandle.root || drawerHandle.element;
    if (root) {
      renderPanelFn = () => {
        root.innerHTML = '';
        const ui = document.createElement('div'); ui.className = 'hp-ui';

        // Master Card
        const mc = document.createElement('div'); mc.className = 'hp-card';
        mc.innerHTML = `
          <div class="hp-row"><div><strong>Enable Screen Pets</strong><div class="hp-muted">Pets roam the chat area. Drag any pet to the left/right screen edge to park & lock it.</div></div><input type="checkbox" id="hp-m-en" ${st.masterEnabled ? 'checked' : ''} /></div>
          <div class="hp-grid2">
            <div><div class="hp-row"><span>Size:</span><strong id="hp-sz-v">${st.petSize}px</strong></div><input type="range" id="hp-sz" min="48" max="150" value="${st.petSize}" style="width:100%" /></div>
            <div><div class="hp-row"><span>Speed:</span><strong id="hp-sp-v">${st.speedMult.toFixed(1)}x</strong></div><input type="range" id="hp-sp" min="0.4" max="2.5" step="0.1" value="${st.speedMult}" style="width:100%" /></div>
          </div>
          <div><div class="hp-row"><span>Edge Dock Opacity (0% = invisible)</span><strong id="hp-op-v">${st.dockOpacity}%</strong></div><input type="range" id="hp-op" min="0" max="100" value="${st.dockOpacity}" style="width:100%" /></div>
          <div class="hp-row">
            <label style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="hp-el" ${st.dragToEdgeLock ? 'checked' : ''} />Drag-to-edge lock</label>
            <select id="hp-ps" class="hp-select" style="width:auto"><option value="right" ${st.parkSide==='right'?'selected':''}>Park: Right</option><option value="left" ${st.parkSide==='left'?'selected':''}>Park: Left</option></select>
          </div>
          <div class="hp-row">
            <label style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="hp-ra" ${st.reactToAi ? 'checked' : ''} />React to AI replies</label>
            <label style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="hp-tb" ${st.tapBubbles ? 'checked' : ''} />Tap bubbles</label>
          </div>
          <div class="hp-grid2">
            <button class="hp-btn" id="hp-park-all">🔒 Park All on Side</button>
            <button class="hp-btn" id="hp-zoomies">✨ Zoomies!</button>
          </div>
        `;
        mc.querySelector('#hp-m-en').onchange = e => { st.masterEnabled = e.target.checked; persistCfg(); };
        mc.querySelector('#hp-sz').oninput = e => { st.petSize = Number(e.target.value); mc.querySelector('#hp-sz-v').textContent = st.petSize + 'px'; applyVars(); persistCfg(); };
        mc.querySelector('#hp-sp').oninput = e => { st.speedMult = Number(e.target.value); mc.querySelector('#hp-sp-v').textContent = st.speedMult.toFixed(1) + 'x'; persistCfg(); };
        mc.querySelector('#hp-op').oninput = e => { st.dockOpacity = Number(e.target.value); mc.querySelector('#hp-op-v').textContent = st.dockOpacity + '%'; applyVars(); persistCfg(); };
        mc.querySelector('#hp-el').onchange = e => { st.dragToEdgeLock = e.target.checked; persistCfg(); };
        mc.querySelector('#hp-ps').onchange = e => { st.parkSide = e.target.value; persistCfg(); };
        mc.querySelector('#hp-ra').onchange = e => { st.reactToAi = e.target.checked; persistCfg(); };
        mc.querySelector('#hp-tb').onchange = e => { st.tapBubbles = e.target.checked; persistCfg(); };
        mc.querySelector('#hp-park-all').onclick = () => {
          const active = st.pets.filter(p => p.enabled);
          const allParked = active.every(p => p.docked);
          active.forEach((p, idx) => {
            if (allParked) { p.docked = null; setState(p, 'idle', 1200); }
            else { p.docked = st.parkSide; p.facing = st.parkSide === 'left' ? 'right' : 'left'; p.y = 140 + idx * (st.petSize + 12); p.sleepTimer = 9000; setState(p, 'sit', 9000); }
          });
          persistCfg(); renderPanelFn();
        };
        mc.querySelector('#hp-zoomies').onclick = () => {
          st.pets.filter(p => p.enabled).forEach(p => {
            p.docked = null; p.zoomiesTimer = 5500;
            p.tx = 20 + Math.random() * (window.innerWidth - 140); p.ty = 80 + Math.random() * (window.innerHeight - 200);
            setState(p, 'run_side', 1500);
            say(p, QUIPS_ZOOMIES[Math.floor(Math.random() * QUIPS_ZOOMIES.length)]);
          });
        };
        ui.appendChild(mc);

        // Pet Cards
        st.pets.forEach(p => {
          const pc = document.createElement('div'); pc.className = 'hp-card';
          const row = document.createElement('div'); row.className = 'hp-row';
          const left = document.createElement('div'); left.style.cssText = 'display:flex;align-items:center;gap:10px;min-width:0';
          left.innerHTML = `<div class="hp-thumb"><img src="${p.thumbUrl || WHITE_DOBERMAN_THUMB}" /></div><div style="min-width:0"><div style="font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.name}</div><div class="hp-muted">${p.docked ? 'Parked (' + p.docked + ')' : (p.type === 'custom' ? (p.stateCount || 1) + ' states · ' + (p.totalFrames || 1) + ' frames' : 'Roaming chat')}</div></div>`;
          const right = document.createElement('div'); right.style.cssText = 'display:flex;align-items:center;gap:6px';
          const paw = document.createElement('button'); paw.className = 'hp-paw-btn'; paw.textContent = '🐾';
          paw.onclick = () => { p.enabled = true; reactPet(p); };
          right.appendChild(paw);
          if (p.type === 'custom') {
            const del = document.createElement('button'); del.className = 'hp-paw-btn'; del.textContent = '✕';
            del.onclick = async () => { p.enabled = false; st.pets = st.pets.filter(x => x.id !== p.id); await dbDel(p.id).catch(() => {}); renderPanelFn(); };
            right.appendChild(del);
          }
          const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = p.enabled;
          cb.onchange = () => { p.enabled = cb.checked; persistCfg(); };
          right.appendChild(cb);
          row.append(left, right); pc.appendChild(row); ui.appendChild(pc);
        });

        // Custom Pet Slot
        const cs = document.createElement('div'); cs.className = 'hp-card';
        cs.innerHTML = `
          <strong>Custom Pet Slot</strong>
          <div class="hp-muted">Upload 11-State Master Pack (.ZIP), Animated GIF, or Transparent PNG</div>
          <input class="hp-input" id="hp-cname" placeholder="Pet Name (e.g. White Doberman)" />
          <input type="file" id="hp-cfile" accept=".zip,.gif,.png,.webp" />
          <div class="hp-row"><input class="hp-input" id="hp-curl" placeholder="Or Image URL (https://...)" /><button class="hp-btn" id="hp-curl-btn">Add</button></div>
        `;
        cs.querySelector('#hp-cfile').onchange = async e => {
          const f = e.target.files?.[0]; if (!f) return;
          const name = cs.querySelector('#hp-cname').value.trim() || f.name.replace(/\.[^.]+$/, '');
          let statesBlobs = {}, fpsMap = { ...DEFAULT_FPS }, thumbBlob = null;
          if (f.name.toLowerCase().endsWith('.zip')) {
            const parsed = await parseZip(await f.arrayBuffer());
            statesBlobs = parsed.statesBlobs; fpsMap = parsed.fpsMap; thumbBlob = parsed.thumbBlob;
          } else { statesBlobs.idle = [f]; thumbBlob = f; }
          const id = 'pack_' + Date.now();
          await dbPut({ id, name, enabled: true, statesBlobs, fpsMap, thumbBlob }).catch(() => {});
          const h = hydrate(statesBlobs);
          st.pets.push({
            id, name, type: 'custom', enabled: true, docked: null, statesUrls: h.statesUrls, stateCount: h.stateCount, totalFrames: h.totalFrames,
            fpsMap, thumbUrl: thumbBlob ? URL.createObjectURL(thumbBlob) : WHITE_DOBERMAN_THUMB,
            x: 140, y: 200, facing: 'right', state: 'idle', stateTimer: 1500, quipTimer: 5000, petCooldown: 0, zoomiesTimer: 0
          });
          renderPanelFn();
        };
        cs.querySelector('#hp-curl-btn').onclick = async () => {
          const url = cs.querySelector('#hp-curl').value.trim(); if (!url) return;
          const name = cs.querySelector('#hp-cname').value.trim() || 'URL Pet';
          const id = 'url_' + Date.now();
          const statesBlobs = { idle: [url] };
          await dbPut({ id, name, enabled: true, statesBlobs, fpsMap: { ...DEFAULT_FPS }, thumbBlob: url }).catch(() => {});
          st.pets.push({
            id, name, type: 'custom', enabled: true, docked: null, statesUrls: { idle: [url] }, stateCount: 1, totalFrames: 1,
            fpsMap: { ...DEFAULT_FPS }, thumbUrl: url, x: 140, y: 200, facing: 'right', state: 'idle', stateTimer: 1500, quipTimer: 5000, petCooldown: 0, zoomiesTimer: 0
          });
          renderPanelFn();
        };
        ui.appendChild(cs);
        root.appendChild(ui);
      };
      renderPanelFn();
    }
  }

  return () => {
    cancelAnimationFrame(rafId);
    if (typeof unsubGen === 'function') unsubGen();
    if (drawerHandle?.dispose) drawerHandle.dispose();
    if (typeof removeStyle === 'function') removeStyle();
    stage.remove();
    ctx.dom?.cleanup?.();
  };
}
