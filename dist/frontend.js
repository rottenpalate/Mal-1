// HelloPet Companions — Native Lumiverse Spindle Frontend Extension
// Zero permissions required (Frontend-Only). CSS injected via ctx.dom.addStyle().

const STORAGE_KEY = 'hellopet_lumiverse_config_v1';

const PET_SVGS = {
  husky: "<svg viewBox=\"0 0 120 120\" xmlns=\"http://www.w3.org/2000/svg\" class=\"hp-pet-sprite\">\n        <!-- Fluffy curled tail -->\n        <g class=\"hp-svg-tail\">\n          <path d=\"M84 82 C104 78, 109 56, 95 50 C88 47, 83 56, 86 64 C88 68, 82 72, 79 75 Z\" fill=\"#23262f\" stroke=\"#14161c\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n          <path d=\"M94 52 C100 54, 100 64, 92 67 C90 61, 90 55, 94 52 Z\" fill=\"#ffffff\"/>\n        </g>\n        <!-- Back & front stubby paws -->\n        <g class=\"hp-svg-paw-l\">\n          <path d=\"M40 90 C38 101, 39 109, 45 109 C51 109, 52 101, 51 92 Z\" fill=\"#ffffff\" stroke=\"#14161c\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n        </g>\n        <g class=\"hp-svg-paw-r\">\n          <path d=\"M69 90 C68 101, 69 109, 75 109 C81 109, 82 101, 80 90 Z\" fill=\"#ffffff\" stroke=\"#14161c\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n        </g>\n        <!-- Body -->\n        <path d=\"M37 64 C32 76, 33 93, 44 97 C53 100, 67 100, 76 97 C87 93, 88 76, 83 64 Z\" fill=\"#23262f\" stroke=\"#14161c\" stroke-width=\"3.4\" stroke-linejoin=\"round\"/>\n        <!-- White chest & belly -->\n        <path d=\"M46 66 C42 76, 43 93, 52 96 C57 98, 63 98, 68 96 C77 93, 78 76, 74 66 Z\" fill=\"#ffffff\"/>\n        <!-- Little front arm paws -->\n        <ellipse cx=\"44\" cy=\"79\" rx=\"6\" ry=\"8\" fill=\"#ffffff\" stroke=\"#14161c\" stroke-width=\"2.6\"/>\n        <ellipse cx=\"76\" cy=\"79\" rx=\"6\" ry=\"8\" fill=\"#ffffff\" stroke=\"#14161c\" stroke-width=\"2.6\"/>\n        <!-- Ears -->\n        <g class=\"hp-svg-ears\">\n          <path d=\"M35 37 L29 14 C29 11, 33 10, 36 12 L51 26 Z\" fill=\"#23262f\" stroke=\"#14161c\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n          <path d=\"M35 32 L33 18 L45 27 Z\" fill=\"#f9d5d8\"/>\n          <path d=\"M85 37 L91 14 C91 11, 87 10, 84 12 L69 26 Z\" fill=\"#23262f\" stroke=\"#14161c\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n          <path d=\"M85 32 L87 18 L75 27 Z\" fill=\"#f9d5d8\"/>\n        </g>\n        <!-- Chibi Head -->\n        <ellipse cx=\"60\" cy=\"46\" rx=\"28\" ry=\"23\" fill=\"#23262f\" stroke=\"#14161c\" stroke-width=\"3.4\"/>\n        <!-- Classic Husky white M-mask -->\n        <path d=\"M36 48 C36 37, 45 32, 53 35 C56 36, 58 40, 60 42 C62 40, 64 36, 67 35 C75 32, 84 37, 84 48 C84 61, 74 68, 60 68 C46 68, 36 61, 36 48 Z\" fill=\"#ffffff\"/>\n        <!-- Cute tiny white eyebrow dots -->\n        <ellipse cx=\"48\" cy=\"31.5\" rx=\"3\" ry=\"1.8\" fill=\"#ffffff\" transform=\"rotate(-12 48 31.5)\"/>\n        <ellipse cx=\"72\" cy=\"31.5\" rx=\"3\" ry=\"1.8\" fill=\"#ffffff\" transform=\"rotate(12 72 31.5)\"/>\n        <!-- Bright blue husky eyes -->\n        <g class=\"hp-svg-eyes-open\">\n          <circle cx=\"48\" cy=\"47\" r=\"5.6\" fill=\"#2596f3\" stroke=\"#14161c\" stroke-width=\"1.6\"/>\n          <circle cx=\"48\" cy=\"47\" r=\"2.8\" fill=\"#111827\"/>\n          <circle cx=\"46.2\" cy=\"44.8\" r=\"1.8\" fill=\"#ffffff\"/>\n          <circle cx=\"50\" cy=\"49\" r=\"0.9\" fill=\"#ffffff\"/>\n\n          <circle cx=\"72\" cy=\"47\" r=\"5.6\" fill=\"#2596f3\" stroke=\"#14161c\" stroke-width=\"1.6\"/>\n          <circle cx=\"72\" cy=\"47\" r=\"2.8\" fill=\"#111827\"/>\n          <circle cx=\"70.2\" cy=\"44.8\" r=\"1.8\" fill=\"#ffffff\"/>\n          <circle cx=\"74\" cy=\"49\" r=\"0.9\" fill=\"#ffffff\"/>\n        </g>\n        <!-- Happy petting eyes ^ ^ -->\n        <g class=\"hp-svg-eyes-happy\" stroke=\"#14161c\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\">\n          <path d=\"M43 48 Q48 41 53 48\"/>\n          <path d=\"M67 48 Q72 41 77 48\"/>\n        </g>\n        <!-- Rosy blush -->\n        <g class=\"hp-svg-blush\">\n          <ellipse cx=\"40\" cy=\"54\" rx=\"4.5\" ry=\"2.6\" fill=\"#fb7185\"/>\n          <ellipse cx=\"80\" cy=\"54\" rx=\"4.5\" ry=\"2.6\" fill=\"#fb7185\"/>\n        </g>\n        <!-- Button nose & cute w smile -->\n        <ellipse cx=\"60\" cy=\"53.5\" rx=\"3.8\" ry=\"2.7\" fill=\"#14161c\"/>\n        <path d=\"M54 58 Q57 61.5 60 58 Q63 61.5 66 58\" fill=\"none\" stroke=\"#14161c\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n      </svg>",
  golden: "<svg viewBox=\"0 0 120 120\" xmlns=\"http://www.w3.org/2000/svg\" class=\"hp-pet-sprite\">\n        <!-- Fluffy golden tail -->\n        <g class=\"hp-svg-tail\">\n          <path d=\"M84 86 C100 84, 108 72, 102 64 C97 59, 90 66, 89 72 C87 76, 82 78, 79 80 Z\" fill=\"#f7d07a\" stroke=\"#a66f32\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n        </g>\n        <!-- Plump puppy body -->\n        <path d=\"M35 66 C30 78, 32 97, 46 101 C56 104, 72 104, 82 99 C93 93, 92 75, 82 65 Z\" fill=\"#fce4a6\" stroke=\"#a66f32\" stroke-width=\"3.2\" stroke-linejoin=\"round\"/>\n        <!-- Soft belly highlight -->\n        <ellipse cx=\"56\" cy=\"86\" rx=\"14\" ry=\"11\" fill=\"#fff3d1\"/>\n        <!-- Stubby front & back paws -->\n        <g class=\"hp-svg-paw-l\">\n          <path d=\"M38 90 C35 99, 37 107, 44 107 C50 107, 52 100, 50 91 Z\" fill=\"#fce4a6\" stroke=\"#a66f32\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n        </g>\n        <g class=\"hp-svg-paw-r\">\n          <path d=\"M58 92 C56 101, 58 108, 65 108 C71 108, 73 101, 71 92 Z\" fill=\"#fce4a6\" stroke=\"#a66f32\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n        </g>\n        <!-- Back sitting haunch paw -->\n        <path d=\"M77 91 C82 91, 88 94, 88 100 C88 105, 81 106, 75 104\" fill=\"#f8d687\" stroke=\"#a66f32\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n        <!-- Chibi Head -->\n        <ellipse cx=\"55\" cy=\"48\" rx=\"26\" ry=\"22\" fill=\"#fce4a6\" stroke=\"#a66f32\" stroke-width=\"3.2\"/>\n        <!-- Sweet muzzle puff -->\n        <ellipse cx=\"45\" cy=\"54\" rx=\"11\" ry=\"8\" fill=\"#fff4d6\"/>\n        <!-- Floppy Golden Retriever Ears -->\n        <g class=\"hp-svg-ears\">\n          <path d=\"M34 38 C24 41, 20 55, 25 63 C29 68, 36 63, 37 54 Z\" fill=\"#f2c464\" stroke=\"#a66f32\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n          <path d=\"M72 37 C83 40, 91 56, 86 67 C82 74, 71 71, 69 60 C68 52, 68 44, 72 37 Z\" fill=\"#f2c464\" stroke=\"#a66f32\" stroke-width=\"3\" stroke-linejoin=\"round\"/>\n        </g>\n        <!-- Cute dark puppy eyes -->\n        <g class=\"hp-svg-eyes-open\">\n          <circle cx=\"43\" cy=\"47\" r=\"3.6\" fill=\"#2d1e12\"/>\n          <circle cx=\"41.8\" cy=\"45.6\" r=\"1.3\" fill=\"#ffffff\"/>\n          <circle cx=\"60\" cy=\"47\" r=\"3.6\" fill=\"#2d1e12\"/>\n          <circle cx=\"58.8\" cy=\"45.6\" r=\"1.3\" fill=\"#ffffff\"/>\n        </g>\n        <!-- Happy petting eyes ^ ^ -->\n        <g class=\"hp-svg-eyes-happy\" stroke=\"#5a3818\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\">\n          <path d=\"M39 48 Q43 42 47 48\"/>\n          <path d=\"M56 48 Q60 42 64 48\"/>\n        </g>\n        <!-- Rosy blush -->\n        <g class=\"hp-svg-blush\">\n          <ellipse cx=\"36\" cy=\"53\" rx=\"4.2\" ry=\"2.4\" fill=\"#fb7185\"/>\n          <ellipse cx=\"66\" cy=\"53\" rx=\"4.2\" ry=\"2.4\" fill=\"#fb7185\"/>\n        </g>\n        <!-- Cute brown nose & gentle mouth -->\n        <ellipse cx=\"47\" cy=\"52.5\" rx=\"3.4\" ry=\"2.4\" fill=\"#4a2e16\"/>\n        <path d=\"M43 57.5 Q47 60.5 51 57.5\" fill=\"none\" stroke=\"#5a3818\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n      </svg>"
};

const DEFAULT_QUIPS = ["Forget something?\n(me)","Pet me!! swipe swipe 🐾","Are we roleplaying or ignoring me?","ooh that last reply was juicy 👀","hydrate!! also give treats","i am just a little guy","drag me to the edge if i'm in the way!","10/10 storytelling, 0/10 snacks","tail wagging intensifies ✨","psst... swipe left & right on me!"];
const PET_QUIPS_ON_PET = ["hehehe more!! 💕","yes right there!! ✨","best human ever 🐾","purring? no i'm a dog—*happy pant*","💖💖💖","don't stop!!","ok i forgive you for everything"];
const PET_QUIPS_ON_DOCK = ["cozy spot! i'll stay put 📌","parked! drag me out anytime","guarding the edge of your screen 🫡","nap mode activated 💤"];
const PET_QUIPS_ON_REPLY = ["oooh new reply! 👀","plot twist?!","i read that too!!","good one! now pet me 🐾","wait what happens next?!"];

const EXTENSION_CSS = `
:root { --hp-dock-opacity: 0.35; }
.hp-stage-overlay { position: fixed; inset: 0; pointer-events: none; z-index: 9500; overflow: hidden; }
.hp-dock {
  position: fixed; top: 50%; width: 78px; height: 156px;
  transform: translateY(-50%) scale(0.88); opacity: 0; pointer-events: none;
  transition: opacity 0.24s cubic-bezier(0.22,1,0.36,1), transform 0.24s cubic-bezier(0.22,1,0.36,1);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
  z-index: 9510; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  background: rgba(255,255,255, calc(var(--hp-dock-opacity) * 0.42));
  border: 1.5px solid rgba(255,255,255, calc(var(--hp-dock-opacity) * 0.65));
  box-shadow: 0 8px 32px rgba(0,0,0, calc(var(--hp-dock-opacity) * 0.45));
}
.hp-dock-left { left: 0; border-left: none; border-radius: 0 999px 999px 0; padding-right: 10px; }
.hp-dock-right { right: 0; border-right: none; border-radius: 999px 0 0 999px; padding-left: 10px; }
.hp-dock.visible { opacity: var(--hp-dock-opacity); transform: translateY(-50%) scale(1); }
.hp-dock.visible.hovered {
  opacity: max(var(--hp-dock-opacity), 0.14); transform: translateY(-50%) scale(1.09);
  background: rgba(167,139,250, calc(max(var(--hp-dock-opacity), 0.22) * 0.55));
}
.hp-dock.fully-transparent, .hp-dock.fully-transparent.visible, .hp-dock.fully-transparent.visible.hovered {
  opacity: 0 !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important;
}
.hp-dock-label { font-size: 10px; font-weight: 700; text-transform: uppercase; color: #fff; text-align: center; line-height: 1.15; text-shadow: 0 1px 4px rgba(0,0,0,0.55); }
.hp-pet {
  position: fixed; left: 0; top: 0; width: 96px; height: 96px;
  pointer-events: auto; user-select: none; touch-action: none; cursor: grab;
  z-index: 9520; will-change: transform; display: flex; align-items: center; justify-content: center;
}
.hp-pet.is-dragging { cursor: grabbing; z-index: 9550; }
.hp-pet-body-wrap { width: 100%; height: 100%; position: relative; display: flex; align-items: center; justify-content: center; transform-origin: center bottom; }
.hp-pet-flip { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; transition: transform 0.22s cubic-bezier(0.34,1.56,0.64,1); }
.hp-pet.facing-left .hp-pet-flip { transform: scaleX(-1); }
.hp-pet-sprite { width: 92px; height: 92px; object-fit: contain; filter: drop-shadow(0 6px 10px rgba(0,0,0,0.42)); pointer-events: none; }
.hp-pet.state-idle .hp-pet-body-wrap { animation: hpBreathe 2.6s ease-in-out infinite; }
.hp-pet.state-walk .hp-pet-body-wrap { animation: hpTrot 0.42s ease-in-out infinite; }
.hp-pet.state-docked .hp-pet-body-wrap { animation: hpCozy 3.4s ease-in-out infinite; }
.hp-pet.state-pet .hp-pet-body-wrap { animation: hpHappyBounce 0.34s ease-in-out infinite; }
.hp-pet.is-dragging .hp-pet-body-wrap { animation: none; }
@keyframes hpBreathe { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-2px) scale(0.975,1.035)} }
@keyframes hpTrot { 0%,100%{transform:translateY(0) rotate(0)} 25%{transform:translateY(-7px) rotate(-3deg) scaleY(1.05)} 50%{transform:translateY(0) scaleY(0.95)} 75%{transform:translateY(-7px) rotate(3deg) scaleY(1.05)} }
@keyframes hpCozy { 0%,100%{transform:translateY(0) scale(0.96)} 50%{transform:translateY(-1.5px) scale(0.985,0.95)} }
@keyframes hpHappyBounce { 0%,100%{transform:translateY(0) scale(1.06,0.94)} 50%{transform:translateY(-8px) scale(0.96,1.07)} }
.hp-svg-tail { transform-box: fill-box; transform-origin: bottom center; animation: hpTailWag 1.3s ease-in-out infinite; }
.hp-pet.state-pet .hp-svg-tail { animation: hpTailWagFast 0.22s ease-in-out infinite; }
@keyframes hpTailWag { 0%,100%{transform:rotate(-10deg)} 50%{transform:rotate(14deg)} }
@keyframes hpTailWagFast { 0%,100%{transform:rotate(-22deg)} 50%{transform:rotate(24deg)} }
.hp-svg-ears { transform-box: fill-box; transform-origin: center bottom; animation: hpEarTwitch 4.5s ease-in-out infinite; }
@keyframes hpEarTwitch { 0%,92%,100%{transform:rotate(0)} 94%{transform:rotate(-5deg)} 96%{transform:rotate(4deg)} }
.hp-svg-eyes-open { transform-box: fill-box; transform-origin: center; animation: hpBlink 4.2s infinite; }
@keyframes hpBlink { 0%,94%,100%{transform:scaleY(1)} 96%{transform:scaleY(0.1)} }
.hp-svg-eyes-happy { opacity: 0; }
.hp-svg-blush { opacity: 0; transition: opacity 0.2s ease; }
.hp-pet.state-pet .hp-svg-eyes-open { opacity: 0; animation: none; }
.hp-pet.state-pet .hp-svg-eyes-happy { opacity: 1; }
.hp-pet.state-pet .hp-svg-blush { opacity: 0.9; }
.hp-quip {
  position: absolute; bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%) scale(0.85); opacity: 0;
  background: #ffffff; color: #111827; font-weight: 700; font-size: 12.5px; line-height: 1.25;
  padding: 8px 12px; border-radius: 12px; box-shadow: 0 8px 22px rgba(0,0,0,0.36);
  max-width: 175px; min-width: 82px; width: max-content; pointer-events: none;
  transition: opacity 0.22s ease, transform 0.24s cubic-bezier(0.34,1.56,0.64,1); z-index: 9560;
}
.hp-quip::after { content: ''; position: absolute; bottom: -6px; left: 24px; width: 12px; height: 12px; background: #fff; transform: rotate(45deg); border-radius: 2px; }
.hp-quip.show { opacity: 1; transform: translateX(-50%) scale(1); }
.hp-pet.docked-left .hp-quip { left: 8px; transform: translateX(0) scale(0.85); }
.hp-pet.docked-left .hp-quip.show { transform: translateX(0) scale(1); }
.hp-pet.docked-right .hp-quip { left: auto; right: 8px; transform: translateX(0) scale(0.85); }
.hp-pet.docked-right .hp-quip.show { transform: translateX(0) scale(1); }
.hp-pet.docked-right .hp-quip::after { left: auto; right: 24px; }
.hp-heart-particle { position: fixed; pointer-events: none; z-index: 9570; animation: hpHeartFloat 1.15s cubic-bezier(0.22,1,0.36,1) forwards; }
@keyframes hpHeartFloat { 0%{opacity:0;transform:translate(-50%,0) scale(0.45)} 20%{opacity:1;transform:translate(-50%,-14px) scale(1.12)} 100%{opacity:0;transform:translate(calc(-50% + var(--dx,0px)),-64px) scale(0.82)} }
.hp-panel { padding: 14px; display: flex; flex-direction: column; gap: 14px; color: var(--lumiverse-text, #f3f4f6); font-size: 13px; }
.hp-card { background: var(--lumiverse-fill-subtle, rgba(255,255,255,0.05)); border: 1px solid var(--lumiverse-border, rgba(255,255,255,0.1)); border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
.hp-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.hp-btn { background: var(--lumiverse-accent, #7c3aed); color: #fff; border: none; border-radius: 8px; padding: 7px 12px; font-weight: 600; font-size: 12px; cursor: pointer; }
.hp-btn-ghost { background: rgba(255,255,255,0.1); color: inherit; border: none; border-radius: 8px; padding: 6px 10px; font-weight: 600; font-size: 11px; cursor: pointer; }
.hp-input { width: 100%; background: rgba(0,0,0,0.25); border: 1px solid var(--lumiverse-border, rgba(255,255,255,0.12)); border-radius: 8px; padding: 7px 10px; color: inherit; font-size: 12px; }
`;

async function extractZipImages(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);
  let eocd = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
    if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd === -1) throw new Error('Invalid ZIP');
  const total = view.getUint16(eocd + 10, true);
  let offset = view.getUint32(eocd + 16, true);
  const dec = new TextDecoder();
  const out = [];
  for (let i = 0; i < total; i++) {
    if (view.getUint32(offset, true) !== 0x02014b50) break;
    const method = view.getUint16(offset + 10, true);
    const compSize = view.getUint32(offset + 20, true);
    const nLen = view.getUint16(offset + 28, true);
    const eLen = view.getUint16(offset + 30, true);
    const cLen = view.getUint16(offset + 32, true);
    const lh = view.getUint32(offset + 42, true);
    const name = dec.decode(bytes.subarray(offset + 46, offset + 46 + nLen));
    offset += 46 + nLen + eLen + cLen;
    if (name.endsWith('/') || name.includes('__MACOSX') || !/\.(gif|png|webp|jpg|jpeg)$/i.test(name)) continue;
    const start = lh + 30 + view.getUint16(lh + 26, true) + view.getUint16(lh + 28, true);
    const comp = bytes.subarray(start, start + compSize);
    let raw = comp;
    if (method === 8 && typeof DecompressionStream !== 'undefined') {
      const ds = new DecompressionStream('deflate-raw');
      const w = ds.writable.getWriter(); w.write(comp); w.close();
      raw = new Uint8Array(await new Response(ds.readable).arrayBuffer());
    } else if (method !== 0) continue;
    const ext = name.split('.').pop().toLowerCase();
    const mime = ext === 'gif' ? 'image/gif' : ext === 'webp' ? 'image/webp' : 'image/png';
    const dataUrl = await new Promise((res) => {
      const fr = new FileReader();
      fr.onload = () => res(fr.result);
      fr.readAsDataURL(new Blob([raw], { type: mime }));
    });
    out.push({ name: name.split('/').pop().toLowerCase(), url: dataUrl });
  }
  out.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  return out;
}

export function setup(ctx) {
  const removeStyle = ctx.dom.addStyle(EXTENSION_CSS);

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch {}

  const state = {
    dockOpacity: typeof saved.dockOpacity === 'number' ? saved.dockOpacity : 35,
    quips: Array.isArray(saved.quips) && saved.quips.length ? saved.quips : [...DEFAULT_QUIPS],
    pets: Array.isArray(saved.pets) && saved.pets.length ? saved.pets : [
      { id: 'husky', name: 'Husky', type: 'builtin', builtinKey: 'husky', enabled: true, docked: null },
      { id: 'golden', name: 'Golden', type: 'builtin', builtinKey: 'golden', enabled: true, docked: null }
    ]
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        dockOpacity: state.dockOpacity,
        quips: state.quips,
        pets: state.pets.map(p => ({
          id: p.id, name: p.name, type: p.type, builtinKey: p.builtinKey,
          enabled: p.enabled, docked: p.docked, media: p.media, frames: p.frames
        }))
      }));
    } catch {}
  }

  state.pets.forEach((p, idx) => {
    p.x = 120 + idx * 140;
    p.y = 180 + idx * 50;
    p.facing = idx % 2 === 0 ? 'right' : 'left';
    p.state = p.docked ? 'docked' : 'idle';
    p.stateTimer = 1500 + idx * 700;
    p.quipTimer = 6000 + idx * 4000;
    p.petCooldown = 0;
  });

  const stage = document.createElement('div');
  stage.className = 'hp-stage-overlay';
  const dockLeft = document.createElement('div');
  dockLeft.className = 'hp-dock hp-dock-left';
  dockLeft.innerHTML = '<span>📌</span><span class="hp-dock-label">Dock<br/>Here</span>';
  const dockRight = document.createElement('div');
  dockRight.className = 'hp-dock hp-dock-right';
  dockRight.innerHTML = '<span>📌</span><span class="hp-dock-label">Dock<br/>Here</span>';
  stage.append(dockLeft, dockRight);
  document.body.appendChild(stage);

  const domMap = new Map();
  let rafId = 0;

  function applyDockOpacity() {
    document.documentElement.style.setProperty('--hp-dock-opacity', (state.dockOpacity / 100).toFixed(2));
    const zero = state.dockOpacity === 0;
    dockLeft.classList.toggle('fully-transparent', zero);
    dockRight.classList.toggle('fully-transparent', zero);
  }
  applyDockOpacity();

  function showDocks(v) {
    dockLeft.classList.toggle('visible', v);
    dockRight.classList.toggle('visible', v);
    if (!v) { dockLeft.classList.remove('hovered'); dockRight.classList.remove('hovered'); }
  }

  function checkDock(cx, cy) {
    if (Math.abs(cy - window.innerHeight / 2) > 120) return null;
    if (cx <= 86) return 'left';
    if (cx >= window.innerWidth - 86) return 'right';
    return null;
  }

  function spawnHearts(x, y) {
    for (let i = 0; i < 4; i++) {
      const h = document.createElement('div');
      h.className = 'hp-heart-particle';
      h.style.left = (x + (Math.random() - 0.5) * 28) + 'px';
      h.style.top = (y - 8) + 'px';
      h.style.setProperty('--dx', ((Math.random() - 0.5) * 60) + 'px');
      h.textContent = i % 2 === 0 ? '❤️' : '✨';
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1200);
    }
  }

  function sayQuip(pet, text) {
    const entry = domMap.get(pet.id);
    if (!entry) return;
    entry.quip.innerText = text || state.quips[Math.floor(Math.random() * state.quips.length)];
    entry.quip.classList.add('show');
    clearTimeout(entry.qt);
    entry.qt = setTimeout(() => entry.quip.classList.remove('show'), 3600);
  }

  function syncClasses(pet) {
    const entry = domMap.get(pet.id);
    if (!entry) return;
    const el = entry.el;
    el.classList.toggle('facing-left', pet.facing === 'left');
    el.classList.toggle('state-idle', pet.state === 'idle');
    el.classList.toggle('state-walk', pet.state === 'walk');
    el.classList.toggle('state-docked', pet.state === 'docked');
    el.classList.toggle('state-pet', pet.state === 'pet');
    el.classList.toggle('docked-left', pet.docked === 'left');
    el.classList.toggle('docked-right', pet.docked === 'right');
    if (pet.type === 'custom' && entry.img && pet.media) {
      const key = pet.isDragging ? 'drag' : (pet.state === 'docked' ? 'sit' : pet.state);
      const src = pet.media[key] || pet.media.idle || pet.media.default;
      if (src && entry.img.src !== src) entry.img.src = src;
    }
  }

  function reactPet(pet) {
    const now = performance.now();
    if (now - pet.petCooldown < 950) return;
    pet.petCooldown = now;
    pet.state = 'pet';
    pet.stateTimer = 1700;
    syncClasses(pet);
    spawnHearts(pet.x + 48, pet.y + 18);
    sayQuip(pet, PET_QUIPS_ON_PET[Math.floor(Math.random() * PET_QUIPS_ON_PET.length)]);
  }

  function mountPet(pet) {
    if (domMap.has(pet.id)) return;
    const el = document.createElement('div');
    el.className = 'hp-pet state-idle';
    const quip = document.createElement('div');
    quip.className = 'hp-quip';
    const body = document.createElement('div');
    body.className = 'hp-pet-body-wrap';
    const flip = document.createElement('div');
    flip.className = 'hp-pet-flip';
    let img = null;
    if (pet.type === 'builtin') {
      flip.innerHTML = PET_SVGS[pet.builtinKey];
    } else {
      img = document.createElement('img');
      img.className = 'hp-pet-sprite';
      img.draggable = false;
      img.src = pet.media?.idle || pet.media?.default || '';
      flip.appendChild(img);
    }
    body.appendChild(flip);
    el.append(quip, body);
    stage.appendChild(el);
    domMap.set(pet.id, { el, quip, body, img, qt: null });

    let down = false, mode = null, sx = 0, sy = 0, ox = 0, oy = 0, lx = 0, ldir = 0, changes = 0, t0 = 0;
    let hlx = null, hdir = 0, hch = 0, ht = null;

    el.addEventListener('pointermove', (e) => {
      if (down || e.pointerType === 'touch') return;
      if (hlx !== null) {
        const dx = e.clientX - hlx;
        if (Math.abs(dx) > 5) {
          const d = dx > 0 ? 1 : -1;
          if (hdir && d !== hdir && ++hch >= 2) { reactPet(pet); hch = 0; }
          hdir = d; hlx = e.clientX;
          clearTimeout(ht); ht = setTimeout(() => { hch = 0; hdir = 0; }, 650);
        }
      } else hlx = e.clientX;
    });
    el.addEventListener('pointerleave', () => { hlx = null; hdir = 0; hch = 0; });

    el.addEventListener('pointerdown', (e) => {
      e.preventDefault(); el.setPointerCapture(e.pointerId);
      down = true; mode = 'undecided'; sx = lx = e.clientX; sy = e.clientY;
      ox = e.clientX - pet.x; oy = e.clientY - pet.y; ldir = 0; changes = 0; t0 = performance.now();
    });

    el.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dxT = e.clientX - sx, dyT = e.clientY - sy, step = e.clientX - lx;
      if (mode === 'undecided') {
        if (Math.abs(step) > 4) {
          const d = step > 0 ? 1 : -1;
          if (ldir && d !== ldir) changes++;
          ldir = d; lx = e.clientX;
        }
        if (changes >= 2 && Math.hypot(dxT, dyT) < 95) { mode = 'pet'; reactPet(pet); return; }
        if (Math.hypot(dxT, dyT) > 18 && (Math.abs(dyT) > 12 || Math.abs(dxT) > 42 || performance.now() - t0 > 280)) {
          mode = 'drag'; pet.isDragging = true; pet.docked = null;
          el.classList.add('is-dragging'); showDocks(true); syncClasses(pet);
        }
      } else if (mode === 'pet') {
        if (Math.abs(step) > 6) {
          const d = step > 0 ? 1 : -1;
          if (ldir && d !== ldir) reactPet(pet);
          ldir = d; lx = e.clientX;
        }
      } else if (mode === 'drag') {
        const px = pet.x; pet.x = e.clientX - ox; pet.y = e.clientY - oy;
        body.style.transform = `rotate(${Math.max(-22, Math.min(22, (pet.x - px) * 1.6))}deg) scale(1.06)`;
        el.style.transform = `translate3d(${pet.x}px,${pet.y}px,0)`;
        const z = checkDock(e.clientX, e.clientY);
        dockLeft.classList.toggle('hovered', z === 'left');
        dockRight.classList.toggle('hovered', z === 'right');
      }
    });

    const end = (e) => {
      if (!down) return;
      down = false;
      try { el.releasePointerCapture(e.pointerId); } catch {}
      if (mode === 'drag') {
        pet.isDragging = false; el.classList.remove('is-dragging'); body.style.transform = '';
        const z = checkDock(e.clientX, e.clientY); showDocks(false);
        if (z === 'left') {
          pet.docked = 'left'; pet.state = 'docked'; pet.facing = 'right';
          pet.x = 6; pet.y = window.innerHeight / 2 - 48;
          sayQuip(pet, PET_QUIPS_ON_DOCK[Math.floor(Math.random() * PET_QUIPS_ON_DOCK.length)]);
        } else if (z === 'right') {
          pet.docked = 'right'; pet.state = 'docked'; pet.facing = 'left';
          pet.x = window.innerWidth - 98; pet.y = window.innerHeight / 2 - 48;
          sayQuip(pet, PET_QUIPS_ON_DOCK[Math.floor(Math.random() * PET_QUIPS_ON_DOCK.length)]);
        } else {
          pet.docked = null; pet.state = 'idle'; pet.stateTimer = 1500;
        }
        syncClasses(pet); persist();
      } else if (mode === 'undecided') {
        sayQuip(pet);
      }
      mode = null;
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }

  let lastT = performance.now();
  function tick(now) {
    const dt = Math.min(48, now - lastT); lastT = now;
    const maxX = Math.max(120, window.innerWidth - 104);
    const maxY = Math.max(120, window.innerHeight - 104);
    for (const pet of state.pets) {
      if (!pet.enabled) {
        const ex = domMap.get(pet.id);
        if (ex) { clearTimeout(ex.qt); ex.el.remove(); domMap.delete(pet.id); }
        continue;
      }
      mountPet(pet);
      const entry = domMap.get(pet.id);
      if (pet.type === 'custom' && pet.frames?.length > 1 && entry?.img) {
        pet.fa = (pet.fa || 0) + dt;
        if (pet.fa >= 140) { pet.fa = 0; pet.fi = ((pet.fi || 0) + 1) % pet.frames.length; entry.img.src = pet.frames[pet.fi]; }
      }
      if (!pet.isDragging) {
        if (pet.state === 'pet') {
          if ((pet.stateTimer -= dt) <= 0) { pet.state = pet.docked ? 'docked' : 'idle'; pet.stateTimer = 2000; syncClasses(pet); }
        } else if (pet.docked) {
          pet.x = pet.docked === 'left' ? 6 : window.innerWidth - 98;
        } else {
          pet.stateTimer -= dt;
          if (pet.state === 'idle' && pet.stateTimer <= 0) {
            pet.state = 'walk';
            pet.tx = 12 + Math.random() * (maxX - 12);
            pet.ty = 56 + Math.random() * (maxY - 56);
            pet.facing = pet.tx < pet.x ? 'left' : 'right';
            pet.stateTimer = 4500 + Math.random() * 3000;
            syncClasses(pet);
          } else if (pet.state === 'walk') {
            const dx = pet.tx - pet.x, dy = pet.ty - pet.y, d = Math.hypot(dx, dy);
            if (d < 6 || pet.stateTimer <= 0) { pet.state = 'idle'; pet.stateTimer = 2500 + Math.random() * 3000; syncClasses(pet); }
            else { pet.x += (dx / d) * 0.068 * dt; pet.y += (dy / d) * 0.068 * dt; }
          }
        }
        if ((pet.quipTimer -= dt) <= 0) { pet.quipTimer = 14000 + Math.random() * 16000; sayQuip(pet); }
        if (entry) entry.el.style.transform = `translate3d(${pet.x}px,${pet.y}px,0)`;
      }
    }
    rafId = requestAnimationFrame(tick);
  }
  rafId = requestAnimationFrame(tick);

  // React to Lumiverse AI chat replies!
  const unsubGen = ctx.events?.on?.('GENERATION_ENDED', () => {
    const active = state.pets.filter(p => p.enabled);
    if (!active.length) return;
    const chosen = active[Math.floor(Math.random() * active.length)];
    sayQuip(chosen, PET_QUIPS_ON_REPLY[Math.floor(Math.random() * PET_QUIPS_ON_REPLY.length)]);
  });

  // Register native Lumiverse sidebar drawer tab
  let drawerHandle = null;
  if (ctx.ui?.registerDrawerTab) {
    drawerHandle = ctx.ui.registerDrawerTab({
      id: 'hellopet_companions',
      title: 'HelloPet Companions',
      shortName: 'HelloPet',
      description: 'Roaming chibi pets, sheer edge docks, quips & GIF/ZIP imports'
    });
    const root = drawerHandle.root || drawerHandle.element;
    if (root) {
      const renderPanel = () => {
        root.innerHTML = '';
        const wrap = document.createElement('div');
        wrap.className = 'hp-panel';

        const petsCard = document.createElement('div');
        petsCard.className = 'hp-card';
        petsCard.innerHTML = '<strong>Active Pets</strong>';
        state.pets.forEach((p) => {
          const row = document.createElement('div');
          row.className = 'hp-row';
          const lbl = document.createElement('label');
          lbl.style.display = 'flex'; lbl.style.alignItems = 'center'; lbl.style.gap = '6px';
          const cb = document.createElement('input');
          cb.type = 'checkbox'; cb.checked = p.enabled;
          cb.onchange = () => { p.enabled = cb.checked; persist(); };
          lbl.append(cb, document.createTextNode(p.name + (p.docked ? ' (Docked)' : '')));
          row.appendChild(lbl);
          if (p.type === 'custom') {
            const del = document.createElement('button');
            del.className = 'hp-btn-ghost'; del.textContent = 'Remove';
            del.onclick = () => {
              p.enabled = false;
              state.pets = state.pets.filter(x => x.id !== p.id);
              persist(); renderPanel();
            };
            row.appendChild(del);
          }
          petsCard.appendChild(row);
        });
        wrap.appendChild(petsCard);

        const dockCard = document.createElement('div');
        dockCard.className = 'hp-card';
        dockCard.innerHTML = `<div class="hp-row"><strong>Edge Dock Opacity</strong><span id="hp-op-lbl">${state.dockOpacity}%</span></div>`;
        const slider = document.createElement('input');
        slider.type = 'range'; slider.min = '0'; slider.max = '100'; slider.value = String(state.dockOpacity);
        slider.oninput = () => {
          state.dockOpacity = Number(slider.value);
          dockCard.querySelector('#hp-op-lbl').textContent = state.dockOpacity + '%';
          applyDockOpacity(); persist();
        };
        dockCard.appendChild(slider);
        wrap.appendChild(dockCard);

        const impCard = document.createElement('div');
        impCard.className = 'hp-card';
        impCard.innerHTML = '<strong>Import GIF or ZIP Pack</strong>';
        const nameIn = document.createElement('input');
        nameIn.className = 'hp-input'; nameIn.placeholder = 'Custom pet name';
        const fileIn = document.createElement('input');
        fileIn.type = 'file'; fileIn.accept = '.gif,.png,.webp,.zip';
        fileIn.onchange = async () => {
          const f = fileIn.files?.[0];
          if (!f) return;
          const petName = nameIn.value.trim() || f.name.replace(/\.[^.]+$/, '');
          let media = {}, frames = null;
          if (f.name.toLowerCase().endsWith('.zip')) {
            const imgs = await extractZipImages(await f.arrayBuffer());
            if (!imgs.length) return;
            imgs.forEach(im => {
              if (im.name.includes('idle')) media.idle = im.url;
              else if (im.name.includes('walk')) media.walk = im.url;
              else if (im.name.includes('pet')) media.pet = im.url;
              else if (im.name.includes('drag')) media.drag = im.url;
              else if (im.name.includes('sit')) media.sit = im.url;
            });
            media.default = media.idle || imgs[0].url;
            if (Object.keys(media).length <= 1 && imgs.length > 1) frames = imgs.map(x => x.url);
          } else {
            const url = await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(f); });
            media.default = url;
          }
          state.pets.push({
            id: 'custom_' + Date.now(), name: petName, type: 'custom', enabled: true,
            docked: null, media, frames, x: 160, y: 200, facing: 'right', state: 'idle', stateTimer: 1500, quipTimer: 5000, petCooldown: 0
          });
          persist(); renderPanel();
        };
        impCard.append(nameIn, fileIn);
        wrap.appendChild(impCard);

        root.appendChild(wrap);
      };
      renderPanel();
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
