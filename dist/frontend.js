/*
 * Pocket Pets v2 — a Spindle frontend extension for Lumiverse.
 * Chibi pets that roam the whole screen, chatter in speech bubbles, get dragged and petted.
 *
 * Frontend only, no permissions. Built-in art is drawn as SVG at runtime (zero downloads).
 * Import your own pets as a GIF/PNG/WebP or a ZIP of animations (see README).
 */
const ANIMS = ['idle', 'walk', 'drag', 'happy', 'sleep'];
const COUNT = { idle: 3, walk: 4, drag: 2, happy: 2, sleep: 2 };
const FPS = { idle: 2.5, walk: 9, drag: 7, happy: 6, sleep: 1.1 };
const IDLE_SEQ = [0, 1, 0, 1, 0, 1, 2]; // 0/1 breathe, 2 blink
const BASE = 96;
const SETTINGS_KEY = 'pocket_pets_v2';
const DEFAULTS = {
    on: {},
    scale: 1.3,
    roam: true,
    react: true,
    quips: 'normal',
    hinted: false,
    halfOpacity: 0.4,
    halfSide: 'right',
    halfY: 0.55,
    customQuips: {},
};
/* ------------------------------------------------------------------ */
/* Quips                                                               */
/* ------------------------------------------------------------------ */
const HUSKY_Q = {
    idle: [
        'Forget something? (me)', 'I was NOT howling. I was singing.', 'Awoo? ...no? Okay.',
        'Did someone say walk? No? Okay.', 'I have been very good. Allegedly.', 'Blue eyes, zero thoughts.',
        'Fluff check: 100%.', 'Pssst. Snacks?', 'Just vibing in your sidebar.', 'I could fetch your next plot twist.',
    ],
    poke: ['Boop!', 'Hey! Eyes up here.', 'Ack, my dignity!', 'Did you need something? (me)', 'Again.'],
    pet: ['Yes. Correct. More.', 'Awooo~', 'Left. Right. You get it.', 'My tail has left the chat.', '10/10 pets.'],
    drop: ['Whee!', "Wasn't ready for that.", 'New spot. Same fluff.', 'Nice landing. Ish.'],
    wake: ['I was resting my eyes.', 'Hm? Who? What?', "I'm up! ...I'm up."],
    start: ['Ooh, thinking noises...', 'Typing sounds. I like them.', 'Go, go, go!'],
    end: ['New message! Read it to me.', 'Fresh words just dropped.', 'Ding! Plot twist?'],
    lock: ['Staying right here.', "Okay, I'll sit. Dramatically."],
    unlock: ['Zoomies unlocked!', 'Free roam, baby!'],
};
const GOLDEN_Q = {
    idle: [
        'Hi. Hi. Hi hi hi.', 'Is that a snack? Is it for me?', "I love you. That's the whole thought.",
        'Best day ever. Again.', "I'm a very good boy. Ask anyone.", "Tail's wagging. Can't stop. Won't.",
        'Want me to fetch the next chapter?', 'Everyone here is my favourite.',
    ],
    poke: ['Oh! Hi!!', 'You touched me! Yay!', 'Boop received.', 'Hello again!!'],
    pet: ['Ahhh yes.', 'Best. Day. Ever.', "Don't stop, don't stop!", 'Happy tail go brrr.'],
    drop: ['Wheee!!', 'Again! Again!', 'Okay, that was fun.'],
    wake: ["Nap's over? Okay! Hi!", 'Huh? Snack time?'],
    start: ["You're writing! I'm so proud.", 'Ooh, ooh, what happens next?'],
    end: ['A reply! A reply!', 'Fetched it for you!', 'Fresh words! Good words!'],
    lock: ["I'll stay! I'm staying! Look!", 'Sit. Good boy. Me.'],
    unlock: ['Zoomies!!', "I'm free! Hi everyone!"],
};
const GENERIC_Q = {
    idle: ['Hi!', 'Pet me?', '...', "What's up?", 'Just checking in.'],
    poke: ['Boop!', 'Hey!', 'Hm?'],
    pet: ['Mmm.', 'Nice.', 'More!'],
    drop: ['Whee!', 'Okay!'],
    wake: ['Huh?', 'Up!'],
    start: ['Ooh?'],
    end: ['New message!'],
    lock: ['Staying put.'],
    unlock: ['Free!'],
};
function poseFor(a, f) {
    const p = { dy: 0, breath: 0, fl: 0, fr: 0, tail: 0, ear: 0, eyes: 'open', mouth: 'smile', hang: false, sleep: false };
    if (a === 'idle') {
        p.dy = f === 1 ? -1 : 0;
        p.breath = f === 1 ? 1 : 0;
        p.eyes = f === 2 ? 'blink' : 'open';
        p.tail = f === 1 ? 0.4 : -0.2;
    }
    else if (a === 'walk') {
        const ph = (f * Math.PI) / 2;
        p.fl = Math.max(0, Math.sin(ph)) * 5;
        p.fr = Math.max(0, -Math.sin(ph)) * 5;
        p.dy = -Math.abs(Math.sin(ph)) * 1.5;
        p.tail = f % 2 ? 0.8 : -0.8;
        p.ear = f % 2 ? 3 : -3;
        p.mouth = f % 2 ? 'tongue' : 'smile';
    }
    else if (a === 'drag') {
        p.hang = true;
        p.fl = f ? -4 : 4;
        p.fr = f ? 4 : -4;
        p.eyes = 'wide';
        p.mouth = 'o';
        p.tail = f ? 0.3 : -0.3;
        p.ear = 8;
    }
    else if (a === 'happy') {
        p.dy = f ? 0 : -3;
        p.eyes = 'happy';
        p.mouth = 'tongue';
        p.tail = f ? -1 : 1;
        p.ear = f ? -6 : 6;
    }
    else {
        p.sleep = true;
        p.dy = 10;
        p.eyes = 'closed';
        p.breath = f;
        p.tail = f ? 0.2 : 0;
        p.ear = -4;
    }
    return p;
}
const n1 = (v) => v.toFixed(1);
const DEFS_SVG = `<defs>` +
    `<radialGradient id="ie" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#b6e6ff"/><stop offset=".55" stop-color="#3f94f0"/><stop offset="1" stop-color="#2461c9"/></radialGradient>` +
    `<filter id="o" x="-12%" y="-12%" width="124%" height="124%">` +
    `<feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/>` +
    `<feFlood flood-color="#ffffff"/><feComposite in2="d" operator="in" result="ol"/>` +
    `<feMerge><feMergeNode in="ol"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
function mouthSVG(p, ink) {
    const line = `<path d="M60 63.6V65" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>`;
    if (p.mouth === 'o')
        return `<ellipse cx="60" cy="70" rx="3" ry="3.6" fill="#7a2b3a"/>`;
    if (p.mouth === 'open')
        return `<path d="M54 66Q60 78 66 66Z" fill="#7a2b3a"/><ellipse cx="60" cy="72.5" rx="3.4" ry="2.6" fill="#ff8fa3"/>`;
    const smile = `<path d="M53 65Q56.5 69.5 60 65Q63.5 69.5 67 65" stroke="${ink}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (p.mouth === 'tongue')
        return line + `<ellipse cx="60" cy="71.5" rx="4.2" ry="5" fill="#ff8fa3"/><path d="M60 68V74" stroke="#e8607a" stroke-width="1" stroke-linecap="round"/>` + smile;
    return line + smile;
}
function eyeSVG(p, x, y, kind) {
    const ink = kind === 'husky' ? '#10131c' : '#3a2418';
    if (p.eyes === 'closed' || p.eyes === 'blink')
        return `<path d="M${x - 6} ${y + 1}Q${x} ${y + 5} ${x + 6} ${y + 1}" stroke="${ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    if (p.eyes === 'happy')
        return `<path d="M${x - 6} ${y + 2.5}Q${x} ${y - 5} ${x + 6} ${y + 2.5}" stroke="${ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    const w = p.eyes === 'wide';
    if (kind === 'husky')
        return `<ellipse cx="${x}" cy="${y}" rx="${w ? 8 : 7}" ry="${w ? 8.6 : 7.6}" fill="url(#ie)"/>` +
            `<circle cx="${x}" cy="${y + 0.4}" r="${w ? 2.4 : 3.4}" fill="${ink}"/>` +
            `<circle cx="${x - 2.4}" cy="${y - 2.8}" r="2.3" fill="#fff"/><circle cx="${x + 2.6}" cy="${y + 2.6}" r="1.1" fill="#fff"/>`;
    return `<circle cx="${x}" cy="${y}" r="${w ? 6.6 : 5.8}" fill="${ink}"/>` +
        `<circle cx="${x - 1.9}" cy="${y - 2.2}" r="2.1" fill="#fff"/><circle cx="${x + 1.9}" cy="${y + 2.1}" r="1" fill="#fff"/>`;
}
function drawHusky(p) {
    const D = '#3b4250', W = '#ffffff', PK = '#f5b3c1', ST = '#c9d0dc';
    const bodyRy = 19 + p.breath * 0.8;
    let s = '';
    // tail
    const ty = p.hang ? 10 : 0;
    s += `<path d="M80 ${96 + ty}Q${n1(102 + p.tail * 5)} ${98 + ty} ${n1(100 + p.tail * 7)} ${74 + ty}Q${n1(94 + p.tail * 3)} ${88 + ty} 82 ${88 + ty}Z" fill="${D}"/>`;
    s += `<path d="M${n1(100 + p.tail * 7)} ${74 + ty}Q${n1(97 + p.tail * 6)} ${80 + ty} ${n1(94 + p.tail * 4)} ${84 + ty}" stroke="${W}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    const up = p.hang ? -5 : 0;
    if (p.hang) {
        s += `<path d="M47 100L${n1(47 + p.fl)} 113" stroke="${D}" stroke-width="10" stroke-linecap="round"/><ellipse cx="${n1(47 + p.fl)}" cy="114" rx="7.5" ry="5.5" fill="${W}" stroke="${ST}"/>`;
        s += `<path d="M73 100L${n1(73 + p.fr)} 113" stroke="${D}" stroke-width="10" stroke-linecap="round"/><ellipse cx="${n1(73 + p.fr)}" cy="114" rx="7.5" ry="5.5" fill="${W}" stroke="${ST}"/>`;
    }
    else if (!p.sleep) {
        s += `<ellipse cx="46" cy="${n1(100 - p.fl * 0.6)}" rx="8" ry="11" fill="${D}"/><ellipse cx="74" cy="${n1(100 - p.fr * 0.6)}" rx="8" ry="11" fill="${D}"/>`;
    }
    // body
    s += `<g transform="translate(0 ${up})">`;
    s += p.sleep
        ? `<ellipse cx="60" cy="98" rx="29" ry="${n1(13 + p.breath * 1.2)}" fill="${D}"/><ellipse cx="60" cy="102" rx="16" ry="8" fill="${W}"/>`
        : `<ellipse cx="60" cy="93" rx="25" ry="${n1(bodyRy)}" fill="${D}"/><ellipse cx="60" cy="98" rx="14" ry="14" fill="${W}"/>`;
    s += `</g>`;
    if (!p.hang) {
        const lf = p.sleep ? 0 : p.fl, rf = p.sleep ? 0 : p.fr;
        s += `<ellipse cx="46" cy="${n1((p.sleep ? 106 : 108) - lf)}" rx="9" ry="6.5" fill="${W}" stroke="${ST}"/>`;
        s += `<ellipse cx="74" cy="${n1((p.sleep ? 106 : 108) - rf)}" rx="9" ry="6.5" fill="${W}" stroke="${ST}"/>`;
    }
    // head
    s += `<g transform="translate(0 ${n1(p.dy + up)})">`;
    s += `<g transform="rotate(${-p.ear} 38 36)"><path d="M34 40L28 10Q40 14 52 28Z" fill="${D}" stroke="${D}" stroke-width="2" stroke-linejoin="round"/><path d="M36 34L33 18Q40 21 46 28Z" fill="${PK}"/></g>`;
    s += `<g transform="rotate(${p.ear} 82 36)"><path d="M86 40L92 10Q80 14 68 28Z" fill="${D}" stroke="${D}" stroke-width="2" stroke-linejoin="round"/><path d="M84 34L87 18Q80 21 74 28Z" fill="${PK}"/></g>`;
    s += `<ellipse cx="60" cy="52" rx="33" ry="28" fill="${D}"/>`;
    s += `<path d="M60 26L53 45Q60 50 67 45Z" fill="${W}" stroke="${W}" stroke-width="1.5" stroke-linejoin="round"/>`;
    s += `<ellipse cx="44" cy="62" rx="15" ry="12" fill="${W}"/><ellipse cx="76" cy="62" rx="15" ry="12" fill="${W}"/><ellipse cx="60" cy="66" rx="14" ry="11" fill="${W}"/>`;
    s += `<circle cx="46" cy="39.5" r="2.6" fill="${W}"/><circle cx="74" cy="39.5" r="2.6" fill="${W}"/>`;
    s += eyeSVG(p, 46, 51, 'husky') + eyeSVG(p, 74, 51, 'husky');
    s += `<ellipse cx="37" cy="61" rx="5" ry="3" fill="#ff9fb3" opacity=".55"/><ellipse cx="83" cy="61" rx="5" ry="3" fill="#ff9fb3" opacity=".55"/>`;
    s += `<ellipse cx="60" cy="60" rx="5" ry="3.6" fill="#1b1b24"/><ellipse cx="58.4" cy="58.8" rx="1.7" ry=".9" fill="#fff" opacity=".65"/>`;
    s += mouthSVG(p, '#1b1b24');
    s += `</g>`;
    return s;
}
function drawGolden(p) {
    const G = '#ffdc9a', GD = '#efae55', GL = '#fff0cc', ST = '#e7c685';
    const bodyRy = 19 + p.breath * 0.8;
    let s = '';
    const ty = p.hang ? 10 : 0;
    s += `<path d="M80 ${98 + ty}Q${n1(104 + p.tail * 5)} ${100 + ty} ${n1(102 + p.tail * 6)} ${76 + ty}Q${n1(95 + p.tail * 3)} ${90 + ty} 82 ${90 + ty}Z" fill="${GD}"/>`;
    const up = p.hang ? -5 : 0;
    if (p.hang) {
        s += `<path d="M47 100L${n1(47 + p.fl)} 113" stroke="${G}" stroke-width="10" stroke-linecap="round"/><ellipse cx="${n1(47 + p.fl)}" cy="114" rx="7.5" ry="5.5" fill="${GL}" stroke="${ST}"/>`;
        s += `<path d="M73 100L${n1(73 + p.fr)} 113" stroke="${G}" stroke-width="10" stroke-linecap="round"/><ellipse cx="${n1(73 + p.fr)}" cy="114" rx="7.5" ry="5.5" fill="${GL}" stroke="${ST}"/>`;
    }
    else if (!p.sleep) {
        s += `<ellipse cx="46" cy="${n1(100 - p.fl * 0.6)}" rx="8" ry="11" fill="${G}"/><ellipse cx="74" cy="${n1(100 - p.fr * 0.6)}" rx="8" ry="11" fill="${G}"/>`;
    }
    s += `<g transform="translate(0 ${up})">`;
    s += p.sleep
        ? `<ellipse cx="60" cy="98" rx="29" ry="${n1(13 + p.breath * 1.2)}" fill="${G}"/><ellipse cx="60" cy="102" rx="16" ry="8" fill="${GL}"/>`
        : `<ellipse cx="60" cy="94" rx="24" ry="${n1(bodyRy)}" fill="${G}"/><ellipse cx="60" cy="98" rx="14" ry="13" fill="${GL}"/>`;
    s += `</g>`;
    if (!p.hang) {
        const lf = p.sleep ? 0 : p.fl, rf = p.sleep ? 0 : p.fr;
        s += `<ellipse cx="46" cy="${n1((p.sleep ? 106 : 108) - lf)}" rx="9" ry="6.5" fill="${GL}" stroke="${ST}"/>`;
        s += `<ellipse cx="74" cy="${n1((p.sleep ? 106 : 108) - rf)}" rx="9" ry="6.5" fill="${GL}" stroke="${ST}"/>`;
    }
    s += `<g transform="translate(0 ${n1(p.dy + up)})">`;
    s += `<ellipse cx="60" cy="52" rx="33" ry="28" fill="${G}"/>`;
    s += `<ellipse cx="60" cy="36" rx="13" ry="6" fill="#fff" opacity=".35"/>`;
    s += `<g transform="rotate(${n1(p.ear * 0.6)} 34 36)"><path d="M36 32Q16 34 18 62Q18 74 30 70Q40 66 40 46Z" fill="${GD}"/></g>`;
    s += `<g transform="rotate(${n1(-p.ear * 0.6)} 86 36)"><path d="M84 32Q104 34 102 62Q102 74 90 70Q80 66 80 46Z" fill="${GD}"/></g>`;
    s += `<ellipse cx="60" cy="65" rx="16" ry="12" fill="${GL}"/>`;
    s += `<circle cx="45" cy="41" r="2.2" fill="${GD}" opacity=".85"/><circle cx="75" cy="41" r="2.2" fill="${GD}" opacity=".85"/>`;
    s += eyeSVG(p, 45, 50, 'golden') + eyeSVG(p, 75, 50, 'golden');
    s += `<ellipse cx="37" cy="61" rx="5" ry="3" fill="#ff9fb3" opacity=".55"/><ellipse cx="83" cy="61" rx="5" ry="3" fill="#ff9fb3" opacity=".55"/>`;
    s += `<ellipse cx="60" cy="59.5" rx="5.5" ry="4" fill="#2a1c18"/><ellipse cx="58.3" cy="58.2" rx="1.8" ry=".9" fill="#fff" opacity=".65"/>`;
    s += mouthSVG(p, '#5a3a2a');
    s += `</g>`;
    return s;
}
function frameSVG(kind, a, f) {
    const p = poseFor(a, f);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">${DEFS_SVG}<g filter="url(#o)">${kind === 'husky' ? drawHusky(p) : drawGolden(p)}</g></svg>`;
}
function builtin(kind, name, quips) {
    const svg = {};
    const frames = {};
    for (const a of ANIMS) {
        svg[a] = [];
        for (let f = 0; f < COUNT[a]; f++)
            svg[a].push(frameSVG(kind, a, f));
        frames[a] = { urls: svg[a].map((x) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(x)), fps: FPS[a] };
    }
    return { id: kind, name, builtin: true, frames, quips, flip: false, svg };
}
/* ------------------------------------------------------------------ */
/* ZIP (read with DecompressionStream, write store-only)               */
/* ------------------------------------------------------------------ */
async function readZip(buf) {
    const u8 = new Uint8Array(buf), dv = new DataView(buf);
    let e = -1;
    for (let i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) {
        if (dv.getUint32(i, true) === 0x06054b50) {
            e = i;
            break;
        }
    }
    if (e < 0)
        throw new Error('That is not a valid zip file');
    const n = dv.getUint16(e + 10, true);
    let off = dv.getUint32(e + 16, true);
    const out = [];
    let total = 0;
    for (let k = 0; k < n && k < 400; k++) {
        if (dv.getUint32(off, true) !== 0x02014b50)
            break;
        const method = dv.getUint16(off + 10, true);
        const csize = dv.getUint32(off + 20, true), usize = dv.getUint32(off + 24, true);
        const nl = dv.getUint16(off + 28, true), el = dv.getUint16(off + 30, true), cl = dv.getUint16(off + 32, true);
        const lh = dv.getUint32(off + 42, true);
        const name = new TextDecoder().decode(u8.subarray(off + 46, off + 46 + nl));
        off += 46 + nl + el + cl;
        if (name.endsWith('/') || name.startsWith('__MACOSX') || /(^|\/)\./.test(name))
            continue;
        total += usize;
        if (total > 40e6)
            throw new Error('Zip is too large (limit 40 MB unpacked)');
        const ds = lh + 30 + dv.getUint16(lh + 26, true) + dv.getUint16(lh + 28, true);
        const raw = u8.subarray(ds, ds + csize);
        let data;
        if (method === 0)
            data = raw;
        else if (method === 8) {
            const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
            data = new Uint8Array(await new Response(stream).arrayBuffer());
        }
        else
            continue;
        out.push({ name, data });
    }
    return out;
}
const CRC_T = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++)
            c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        t[i] = c >>> 0;
    }
    return t;
})();
function crc32(d) {
    let c = 0xffffffff;
    for (let i = 0; i < d.length; i++)
        c = CRC_T[(c ^ d[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
}
function writeZip(files) {
    const parts = [], central = [];
    let offset = 0;
    const enc = new TextEncoder();
    for (const f of files) {
        const nm = enc.encode(f.name), crc = crc32(f.data);
        const lh = new DataView(new ArrayBuffer(30));
        lh.setUint32(0, 0x04034b50, true);
        lh.setUint16(4, 20, true);
        lh.setUint16(6, 0x0800, true);
        lh.setUint32(14, crc, true);
        lh.setUint32(18, f.data.length, true);
        lh.setUint32(22, f.data.length, true);
        lh.setUint16(26, nm.length, true);
        parts.push(lh.buffer, nm, f.data);
        const ch = new DataView(new ArrayBuffer(46));
        ch.setUint32(0, 0x02014b50, true);
        ch.setUint16(4, 20, true);
        ch.setUint16(6, 20, true);
        ch.setUint16(8, 0x0800, true);
        ch.setUint32(16, crc, true);
        ch.setUint32(20, f.data.length, true);
        ch.setUint32(24, f.data.length, true);
        ch.setUint16(28, nm.length, true);
        ch.setUint32(42, offset, true);
        central.push(ch.buffer, nm);
        offset += 30 + nm.length + f.data.length;
    }
    const csize = central.reduce((a, b) => a + (b instanceof ArrayBuffer ? b.byteLength : b.length), 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, csize, true);
    end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, end.buffer], { type: 'application/zip' });
}
const MIME = {
    png: 'image/png', gif: 'image/gif', webp: 'image/webp', apng: 'image/png',
    jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml',
};
const ALIAS = {
    idle: 'idle', stand: 'idle', walk: 'walk', run: 'walk', drag: 'drag', held: 'drag', grab: 'drag',
    happy: 'happy', pet: 'happy', petted: 'happy', love: 'happy', sleep: 'sleep', nap: 'sleep', rest: 'sleep',
};
const EXT = 'png|gif|webp|apng|jpe?g|svg';
function classify(path) {
    const p = path.toLowerCase();
    let m = p.match(new RegExp(`(?:^|/)([a-z]+)/(\\d+)\\.(${EXT})$`));
    if (m && ALIAS[m[1]])
        return { state: ALIAS[m[1]], idx: +m[2], ext: m[3] };
    m = p.match(new RegExp(`(?:^|/)([a-z]+)[ _-]?(\\d+)?\\.(${EXT})$`));
    if (m && ALIAS[m[1]])
        return { state: ALIAS[m[1]], idx: m[2] ? +m[2] : 0, ext: m[3] };
    return null;
}
function sanitizeQuips(v) {
    const out = {};
    const clean = (a) => (Array.isArray(a) ? a.filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim().slice(0, 140)).slice(0, 60) : []);
    if (Array.isArray(v))
        out.idle = clean(v);
    else if (v && typeof v === 'object')
        for (const k of ['idle', 'poke', 'pet', 'drop', 'wake', 'start', 'end', 'lock', 'unlock'])
            if (v[k])
                out[k] = clean(v[k]);
    return out;
}
async function packFromFiles(files) {
    const id = 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const first = files[0];
    const lower = first.name.toLowerCase();
    const baseName = first.name.replace(/\.[^.]+$/, '').slice(0, 24) || 'My pet';
    if (lower.endsWith('.zip')) {
        const entries = await readZip(await first.arrayBuffer());
        const rec = { id, name: baseName, files: [], fps: {}, flip: true, quips: {} };
        for (const en of entries) {
            const lname = en.name.toLowerCase();
            if (lname.endsWith('pack.json')) {
                try {
                    const j = JSON.parse(new TextDecoder().decode(en.data));
                    if (typeof j.name === 'string')
                        rec.name = j.name.slice(0, 24);
                    if (typeof j.flip === 'boolean')
                        rec.flip = j.flip;
                    if (j.fps && typeof j.fps === 'object')
                        for (const a of ANIMS)
                            if (typeof j.fps[a] === 'number')
                                rec.fps[a] = Math.max(1, Math.min(30, j.fps[a]));
                    if (j.quips)
                        rec.quips = sanitizeQuips(j.quips);
                }
                catch { /* ignore a bad pack.json */ }
                continue;
            }
            if (lname.endsWith('quips.txt')) {
                rec.quips.idle = [...(rec.quips.idle || []), ...sanitizeQuips(new TextDecoder().decode(en.data).split('\n')).idle];
                continue;
            }
            const c = classify(en.name);
            if (c)
                rec.files.push({ state: c.state, idx: c.idx, type: MIME[c.ext] || 'image/png', blob: new Blob([en.data], { type: MIME[c.ext] || 'image/png' }) });
        }
        if (!rec.files.length)
            throw new Error('No images found. Name them idle.gif, walk_1.png, happy.webp ... (see README)');
        return rec;
    }
    const ext = (lower.match(/\.([a-z0-9]+)$/) || [])[1] || '';
    if (!MIME[ext])
        throw new Error('Use a GIF, PNG, WebP, SVG or a ZIP');
    if (first.size > 12e6)
        throw new Error('That image is over 12 MB');
    return { id, name: baseName, files: [{ state: 'idle', idx: 0, type: MIME[ext], blob: first }], fps: {}, flip: true, quips: {} };
}
function defFromPack(rec, urls) {
    const frames = {};
    for (const a of ANIMS) {
        const fs = rec.files.filter((f) => f.state === a).sort((x, y) => x.idx - y.idx).slice(0, 24);
        if (fs.length) {
            const u = fs.map((f) => URL.createObjectURL(f.blob));
            urls.push(...u);
            frames[a] = { urls: u, fps: rec.fps[a] || (a === 'walk' ? 8 : a === 'happy' ? 6 : 5) };
        }
    }
    if (!frames.idle) {
        const k = ANIMS.find((a) => frames[a]);
        if (k)
            frames.idle = frames[k];
    }
    return { id: rec.id, name: rec.name, builtin: false, frames, quips: { ...GENERIC_Q, ...rec.quips }, flip: rec.flip };
}
function idb() {
    return new Promise((res, rej) => {
        const r = indexedDB.open('pocket_pets', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('packs', { keyPath: 'id' });
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
    });
}
async function packsAll() {
    try {
        const db = await idb();
        return await new Promise((res, rej) => {
            const q = db.transaction('packs').objectStore('packs').getAll();
            q.onsuccess = () => res(q.result);
            q.onerror = () => rej(q.error);
        });
    }
    catch {
        return [];
    }
}
async function packPut(rec) {
    try {
        const db = await idb();
        return await new Promise((res) => {
            const t = db.transaction('packs', 'readwrite');
            t.objectStore('packs').put(rec);
            t.oncomplete = () => res(true);
            t.onerror = () => res(false);
            t.onabort = () => res(false);
        });
    }
    catch {
        return false;
    }
}
async function packDel(id) {
    try {
        const db = await idb();
        db.transaction('packs', 'readwrite').objectStore('packs').delete(id);
    }
    catch { /* ignore */ }
}
/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
function loadSettings() {
    try {
        const raw = localStorage.getItem(SETTINGS_KEY);
        if (raw) {
            const s = JSON.parse(raw);
            return { ...DEFAULTS, ...s, on: { ...(s.on || {}) }, customQuips: { ...(s.customQuips || {}) } };
        }
    }
    catch { /* storage unavailable */ }
    return { ...DEFAULTS, on: {}, customQuips: {} };
}
function saveSettings(s) {
    try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
    }
    catch { /* ignore */ }
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const QF = { off: [1e9, 1e9], rare: [90, 180], normal: [40, 90], chatty: [14, 35] };
const HEART = 'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a93"/><stop offset="1" stop-color="#e02848"/></linearGradient></defs><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.8-8 11-8 11z" fill="url(#g)" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><circle cx="8.5" cy="8" r="1.6" fill="#fff" opacity=".75"/></svg>`);
const PAW = 'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#fff"><ellipse cx="12" cy="16.5" rx="5" ry="4.2"/><ellipse cx="5.6" cy="11" rx="2" ry="2.6"/><ellipse cx="9.4" cy="6.6" rx="2" ry="2.8"/><ellipse cx="14.6" cy="6.6" rx="2" ry="2.8"/><ellipse cx="18.4" cy="11" rx="2" ry="2.6"/></svg>`);
/* ------------------------------------------------------------------ */
/* Extension entry                                                     */
/* ------------------------------------------------------------------ */
export function setup(ctx) {
    const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const settings = loadSettings();
    const defs = new Map();
    const blobUrls = [];
    defs.set('husky', builtin('husky', 'Husky', HUSKY_Q));
    defs.set('golden', builtin('golden', 'Golden', GOLDEN_Q));
    const removeStyle = ctx.dom.addStyle(`
    .pp-layer{position:fixed;inset:0;pointer-events:none;z-index:100;overflow:hidden}
    .pp-pet{position:absolute;left:0;top:0;pointer-events:auto;touch-action:none;cursor:grab;will-change:transform;
      user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
    .pp-pet.pp-held{cursor:grabbing}
    .pp-shadow{position:absolute;left:22%;right:22%;bottom:1%;height:9%;border-radius:50%;pointer-events:none;
      background:radial-gradient(closest-side,rgba(0,0,0,.35),rgba(0,0,0,0));transition:transform .15s,opacity .15s}
    .pp-held .pp-shadow{transform:translateY(16%) scale(.75);opacity:.6}
    .pp-body{position:absolute;inset:0;transform-origin:50% 92%;will-change:transform}
    .pp-held .pp-body{transform-origin:50% 18%}
    .pp-f{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;visibility:hidden;pointer-events:none;
      -webkit-user-drag:none;user-select:none}
    .pp-f.pp-on{visibility:visible}
    .pp-px{image-rendering:pixelated}
    .pp-say{position:absolute;left:50%;bottom:100%;margin-bottom:-6px;width:max-content;max-width:190px;
      transform:translateX(calc(-50% + var(--bx,0px))) scale(.8);opacity:0;transition:opacity .18s,transform .18s;
      pointer-events:none;z-index:2;background:#fff;color:#1c1b22;font:600 13px/1.3 system-ui,sans-serif;
      padding:8px 11px;border-radius:14px;text-align:left;box-shadow:0 3px 12px rgba(0,0,0,.3)}
    .pp-say.pp-on{opacity:1;transform:translateX(calc(-50% + var(--bx,0px))) scale(1)}
    .pp-say::after{content:"";position:absolute;left:calc(50% - var(--bx,0px) - 7px);bottom:-7px;
      border:7px solid transparent;border-top-color:#fff;border-bottom:0}
    .pp-say.pp-below{bottom:auto;top:100%;margin:-6px 0 0}
    .pp-say.pp-below::after{bottom:auto;top:-7px;border-top:0;border-bottom:7px solid #fff;border-top-color:transparent}
    .pp-fx{position:absolute;width:20px;height:20px;pointer-events:none;background:center/contain no-repeat;
      animation:pp-float 1.3s ease-out forwards}
    .pp-z{position:absolute;pointer-events:none;font:800 14px/1 system-ui,sans-serif;color:#fff;
      text-shadow:0 1px 3px rgba(0,0,0,.7);animation:pp-float 2s ease-out forwards}
    @keyframes pp-float{
      0%{opacity:0;transform:translate(0,4px) scale(.6)}
      15%{opacity:1;transform:translate(0,-4px) scale(1)}
      100%{opacity:0;transform:translate(var(--dx,0px),-44px) scale(1)}}
    .pp-half{position:fixed;z-index:100;width:30px;height:60px;pointer-events:auto;touch-action:none;cursor:pointer;
      background:rgba(255,255,255,.22);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
      border:1px solid rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center;
      user-select:none;-webkit-user-select:none}
    .pp-half.pp-r{right:0;border-right:0;border-radius:60px 0 0 60px}
    .pp-half.pp-l{left:0;border-left:0;border-radius:0 60px 60px 0}
    .pp-half img{width:15px;height:15px;opacity:.9;pointer-events:none}
    .pp-half.pp-locked img{opacity:.4}
    .pp-panel{position:fixed;z-index:102;box-sizing:border-box;width:316px;max-width:calc(100vw - 16px);max-height:calc(100vh - 16px);
      overflow:auto;padding:12px;pointer-events:auto;background:var(--lumiverse-fill,#1c1c22);
      border:1px solid var(--lumiverse-border,#444);border-radius:var(--lumiverse-radius,12px);
      color:var(--lumiverse-text,#eee);font:13px/1.4 system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.45)}
    .pp-panel h4{margin:0 0 8px;font-size:13px;letter-spacing:.06em}
    .pp-panel h5{margin:12px 0 4px;font-size:11px;letter-spacing:.08em;color:var(--lumiverse-text-muted,#aaa);text-transform:uppercase}
    .pp-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0}
    .pp-row input[type=range]{flex:1;accent-color:var(--lumiverse-accent,#8b7cff)}
    .pp-row input[type=checkbox]{accent-color:var(--lumiverse-accent,#8b7cff);width:16px;height:16px}
    .pp-row select,.pp-panel textarea{font:inherit;color:inherit;background:var(--lumiverse-fill-subtle,#2a2a33);
      border:1px solid var(--lumiverse-border,#555);border-radius:8px;padding:4px 6px}
    .pp-panel textarea{width:100%;min-height:70px;resize:vertical;box-sizing:border-box}
    .pp-btn{font:inherit;font-size:12px;padding:5px 10px;color:var(--lumiverse-text,#eee);cursor:pointer;
      background:var(--lumiverse-fill-subtle,#2a2a33);border:1px solid var(--lumiverse-border,#555);border-radius:8px}
    .pp-btn:hover{border-color:var(--lumiverse-border-hover,#888)}
    .pp-note{margin:6px 0 0;font-size:11px;color:var(--lumiverse-text-muted,#aaa)}
  `);
    const mount = ctx.dom.inject('body', '<div class="pp-layer"></div>');
    const layer = mount.querySelector?.('.pp-layer') || mount;
    const mk = (tag, cls, text) => {
        const e = document.createElement(tag);
        if (cls)
            e.className = cls;
        if (text !== undefined)
            e.textContent = text;
        return e;
    };
    let size = BASE * settings.scale;
    const maxX = () => Math.max(0, innerWidth - size);
    const maxY = () => Math.max(0, innerHeight - size);
    /* ---------------- particles ---------------- */
    let fxCount = 0;
    function particle(el) {
        if (fxCount >= 18)
            return;
        fxCount++;
        layer.appendChild(el);
        const done = () => { if (el.parentNode) {
            el.remove();
            fxCount--;
        } };
        el.addEventListener('animationend', done, { once: true });
        setTimeout(done, 2600);
    }
    function heart(x, y) {
        const e = mk('span', 'pp-fx');
        e.style.left = x + 'px';
        e.style.top = y + 'px';
        e.style.backgroundImage = `url("${HEART}")`;
        e.style.setProperty('--dx', rand(-16, 16).toFixed(0) + 'px');
        particle(e);
    }
    function zzz(x, y) {
        const e = mk('span', 'pp-z', 'z');
        e.style.left = x + 'px';
        e.style.top = y + 'px';
        e.style.setProperty('--dx', '10px');
        particle(e);
    }
    class Pet {
        constructor(def) {
            this.def = def;
            this.el = mk('div', 'pp-pet');
            this.shadow = mk('div', 'pp-shadow');
            this.body = mk('div', 'pp-body');
            this.say = mk('div', 'pp-say');
            this.imgs = new Map();
            this.curKey = '';
            this.x = 0;
            this.y = 0;
            this.vx = 0;
            this.vy = 0;
            this.dir = 1;
            this.state = 'idle';
            this.stateT = 0;
            this.animT = 0;
            this.stateDur = 3;
            this.tx = 0;
            this.ty = 0;
            this.run = false;
            this.tilt = 0;
            this.sq = 0;
            this.sqv = 0;
            this.velX = 0;
            this.velY = 0;
            this.sleepFx = 0;
            this.quipIn = 0;
            this.bubbleT = 0;
            this.bubbleW = 140;
            this.tfKey = '';
            this.bodyKey = '';
            this.hoverDist = 0;
            this.lastTap = 0;
            this.g = null;
            this.el.append(this.shadow, this.body, this.say);
            for (const a of ANIMS) {
                const fr = def.frames[a];
                if (!fr)
                    continue;
                fr.urls.forEach((u, i) => {
                    const im = mk('img', 'pp-f');
                    im.src = u;
                    im.alt = '';
                    im.draggable = false;
                    im.decoding = 'sync';
                    if (i === 0 && a === 'idle' && !def.builtin)
                        im.addEventListener('load', () => { if (im.naturalWidth <= 96)
                            this.body.classList.add('pp-px'); });
                    this.body.appendChild(im);
                    this.imgs.set(a + i, im);
                });
            }
            layer.appendChild(this.el);
            this.resize();
            this.x = rand(0.1, 0.9) * maxX();
            this.y = rand(0.15, 0.85) * maxY();
            this.dir = Math.random() < 0.5 ? 1 : -1;
            this.bind();
            this.setState('idle');
            this.quipIn = rand(8, 20);
        }
        resize() { this.el.style.width = this.el.style.height = size + 'px'; }
        pool(k) {
            const base = this.def.quips[k] || GENERIC_Q[k] || [];
            if (k === 'idle' || k === 'poke') {
                const extra = (settings.customQuips[this.def.id] || '').split('\n').map((s) => s.trim()).filter(Boolean);
                return base.concat(extra);
            }
            return base;
        }
        quip(k, chance = 1) {
            if (settings.quips === 'off' || Math.random() > chance)
                return;
            const p = this.pool(k);
            if (p.length)
                this.speak(pick(p));
        }
        speak(text) {
            this.say.textContent = text;
            this.say.classList.add('pp-on');
            this.bubbleW = Math.min(190, 24 + text.length * 7.2);
            window.clearTimeout(this.bubbleT);
            this.bubbleT = window.setTimeout(() => this.say.classList.remove('pp-on'), 2300 + text.length * 55);
        }
        setState(s) {
            this.state = s;
            this.stateT = 0;
            if (s === 'idle')
                this.stateDur = rand(2, 6);
            if (s === 'sleep')
                this.stateDur = rand(14, 38);
            if (s === 'happy')
                this.stateDur = 1.7;
            if (s === 'walk') {
                this.run = Math.random() < 0.18;
                this.tx = rand(6, Math.max(7, maxX() - 6));
                this.ty = rand(6, Math.max(7, maxY() - 6));
                this.dir = this.tx >= this.x ? 1 : -1;
            }
        }
        decide() {
            const r = Math.random();
            if (!settings.roam || reduced)
                return this.setState(r < 0.3 ? 'sleep' : 'idle');
            if (r < 0.6)
                this.setState('walk');
            else if (r < 0.72)
                this.setState('sleep');
            else
                this.setState('idle');
        }
        poke() {
            const woke = this.state === 'sleep';
            this.setState('happy');
            this.sq = 0.18;
            this.sqv = 0;
            heart(this.x + size * 0.5 + rand(-10, 10), this.y + size * 0.1);
            this.quip(woke ? 'wake' : 'poke', 0.8);
        }
        stroked() {
            if (this.state !== 'happy')
                this.setState('happy');
            this.stateT = 0;
            this.sq = 0.12;
            this.sqv = 0;
            heart(this.x + size * 0.5 + rand(-24, 24), this.y + size * 0.05);
            this.quip('pet', 0.22);
        }
        hop() {
            if (this.state === 'drag')
                return;
            this.setState('happy');
            this.sq = 0.2;
            this.sqv = 0;
        }
        /* ---- pointer gestures: hold = drag, swipe left/right = pet, tap = poke ---- */
        bind() {
            const el = this.el;
            el.addEventListener('contextmenu', (e) => { e.preventDefault(); openPanel(e.clientX, e.clientY); });
            el.addEventListener('pointerdown', (e) => {
                if (e.button !== 0)
                    return;
                e.preventDefault();
                el.setPointerCapture(e.pointerId);
                const now = performance.now();
                const g = this.g = {
                    mode: 'pending', sx: e.clientX, sy: e.clientY, t0: now, lx: e.clientX, ly: e.clientY, lt: now,
                    dir: 0, strokeStart: e.clientX, extreme: e.clientX, strokes: 0, gx: 0, gy: 0, moved: 0, timer: 0,
                };
                this.velX = this.velY = 0;
                g.timer = window.setTimeout(() => { if (this.g === g && g.mode === 'pending')
                    this.beginDrag(g.lx, g.ly); }, 220);
            });
            el.addEventListener('pointermove', (e) => {
                const g = this.g;
                if (!g) {
                    if (e.pointerType === 'mouse' && e.buttons === 0 && (this.state === 'idle' || this.state === 'walk' || this.state === 'sleep')) {
                        this.hoverDist += Math.hypot(e.movementX || 0, e.movementY || 0);
                        if (this.hoverDist > 300) {
                            this.hoverDist = 0;
                            this.stroked();
                        }
                    }
                    return;
                }
                const now = performance.now();
                const dx = e.clientX - g.lx, dy = e.clientY - g.ly;
                const dt = Math.max(1, now - g.lt) / 1000;
                g.moved += Math.hypot(dx, dy);
                this.velX = this.velX * 0.7 + (dx / dt) * 0.3;
                this.velY = this.velY * 0.7 + (dy / dt) * 0.3;
                g.lx = e.clientX;
                g.ly = e.clientY;
                g.lt = now;
                if (g.mode === 'drag') {
                    if (Math.abs(dx) > 1)
                        this.dir = dx > 0 ? 1 : -1;
                    this.x = clamp(e.clientX - g.gx, 0, maxX());
                    this.y = clamp(e.clientY - g.gy, 0, maxY());
                    return;
                }
                // stroke detection: count left/right reversals with at least 12 px of travel
                const d = Math.abs(dx) > 0.5 ? Math.sign(dx) : 0;
                if (d) {
                    if (g.dir === 0) {
                        g.dir = d;
                        g.extreme = e.clientX;
                    }
                    else if (d === g.dir)
                        g.extreme = e.clientX;
                    else {
                        if (Math.abs(g.extreme - g.strokeStart) >= 12) {
                            g.strokes++;
                            if (g.strokes >= 2 && g.mode === 'pending') {
                                g.mode = 'pet';
                                window.clearTimeout(g.timer);
                            }
                            if (g.mode === 'pet')
                                this.stroked();
                        }
                        g.strokeStart = g.extreme;
                        g.dir = d;
                        g.extreme = e.clientX;
                    }
                }
                if (g.mode === 'pending' && g.strokes < 1 && Math.hypot(e.clientX - g.sx, e.clientY - g.sy) > 60)
                    this.beginDrag(e.clientX, e.clientY);
            });
            const up = (e) => {
                const g = this.g;
                if (!g)
                    return;
                window.clearTimeout(g.timer);
                this.g = null;
                el.classList.remove('pp-held');
                try {
                    el.releasePointerCapture(e.pointerId);
                }
                catch { /* already released */ }
                if (g.mode === 'drag') {
                    const sp = Math.hypot(this.velX, this.velY);
                    if (sp > 260) {
                        this.vx = clamp(this.velX * 0.6, -1400, 1400);
                        this.vy = clamp(this.velY * 0.6, -1400, 1400);
                        this.setState('glide');
                    }
                    else {
                        this.setState('idle');
                        this.stateDur = rand(1.5, 3);
                        this.sq = 0.16;
                        this.sqv = 0;
                        this.quip('drop', 0.45);
                    }
                }
                else if (g.mode === 'pending' && g.moved < 10 && performance.now() - g.t0 < 320) {
                    const now = performance.now();
                    if (now - this.lastTap < 320) {
                        this.lastTap = 0;
                        openPanel(e.clientX, e.clientY);
                    }
                    else {
                        this.lastTap = now;
                        this.poke();
                    }
                }
            };
            el.addEventListener('pointerup', up);
            el.addEventListener('pointercancel', up);
            el.addEventListener('pointerleave', () => { this.hoverDist = 0; });
        }
        beginDrag(cx, cy) {
            const g = this.g;
            if (!g)
                return;
            g.mode = 'drag';
            g.gx = cx - this.x;
            g.gy = cy - this.y;
            this.el.classList.add('pp-held');
            this.setState('drag');
        }
        calm() {
            return (this.state === 'idle' || this.state === 'sleep') && Math.abs(this.sq) < 0.002 && Math.abs(this.tilt) < 0.1;
        }
        tick(dt) {
            this.stateT += dt;
            this.animT += dt;
            switch (this.state) {
                case 'idle':
                    if (this.stateT > this.stateDur)
                        this.decide();
                    break;
                case 'walk': {
                    const dx = this.tx - this.x, dy = this.ty - this.y, d = Math.hypot(dx, dy);
                    const sp = size * 0.55 * (this.run ? 1.9 : 1);
                    if (!settings.roam)
                        this.setState('idle');
                    else if (d <= sp * dt + 1) {
                        this.x = this.tx;
                        this.y = this.ty;
                        this.setState('idle');
                    }
                    else {
                        this.x += (dx / d) * sp * dt;
                        this.y += (dy / d) * sp * dt;
                        if (Math.abs(dx) > 3)
                            this.dir = dx > 0 ? 1 : -1;
                    }
                    break;
                }
                case 'sleep':
                    this.sleepFx += dt;
                    if (this.sleepFx > 2.4) {
                        this.sleepFx = 0;
                        if (!reduced)
                            zzz(this.x + size * 0.7, this.y + size * 0.2);
                    }
                    if (this.stateT > this.stateDur)
                        this.setState('idle');
                    break;
                case 'happy':
                    if (this.stateT > this.stateDur)
                        this.setState('idle');
                    break;
                case 'glide': {
                    this.x += this.vx * dt;
                    this.y += this.vy * dt;
                    if (this.x < 0) {
                        this.x = 0;
                        this.vx *= -0.55;
                    }
                    else if (this.x > maxX()) {
                        this.x = maxX();
                        this.vx *= -0.55;
                    }
                    if (this.y < 0) {
                        this.y = 0;
                        this.vy *= -0.55;
                    }
                    else if (this.y > maxY()) {
                        this.y = maxY();
                        this.vy *= -0.55;
                    }
                    const k = Math.exp(-3.2 * dt);
                    this.vx *= k;
                    this.vy *= k;
                    if (Math.hypot(this.vx, this.vy) < 30) {
                        this.setState('idle');
                        this.stateDur = rand(1.5, 3);
                        this.sq = 0.2;
                        this.sqv = 0;
                        this.quip('drop', 0.5);
                    }
                    break;
                }
                case 'drag':
                    break;
            }
            // squash/stretch spring + tilt
            this.sqv += (-220 * this.sq - 14 * this.sqv) * dt;
            this.sq = clamp(this.sq + this.sqv * dt, -0.3, 0.3);
            let tt = 0;
            if (this.state === 'drag')
                tt = clamp(this.velX * 0.035, -18, 18) + Math.sin(this.animT * 6) * 2.5;
            else if (this.state === 'glide')
                tt = clamp(this.vx * 0.02, -14, 14);
            if (this.state === 'drag') {
                const k = Math.pow(0.04, dt);
                this.velX *= k;
                this.velY *= k;
            }
            this.tilt += (tt - this.tilt) * Math.min(1, dt * 10);
            // idle chatter
            if (this.state !== 'drag' && this.state !== 'sleep' && !this.say.classList.contains('pp-on')) {
                this.quipIn -= dt;
                if (this.quipIn <= 0) {
                    const [a, b] = QF[settings.quips];
                    this.quipIn = rand(a, b);
                    this.quip('idle');
                }
            }
            this.render();
        }
        render() {
            let a;
            let f;
            if (this.state === 'glide') {
                a = 'drag';
                f = 0;
            }
            else {
                a = this.state === 'drag' ? 'drag' : this.state;
                if (!this.def.frames[a])
                    a = 'idle';
                const fr = this.def.frames[a];
                const n = fr.urls.length;
                const i = Math.floor(this.animT * (a === 'walk' && this.run ? fr.fps * 1.8 : fr.fps));
                f = this.def.builtin && a === 'idle' ? IDLE_SEQ[i % IDLE_SEQ.length] : i % n;
            }
            if (!this.def.frames[a])
                a = 'idle';
            const key = a + Math.min(f, (this.def.frames[a]?.urls.length || 1) - 1);
            if (key !== this.curKey) {
                this.imgs.get(this.curKey)?.classList.remove('pp-on');
                this.imgs.get(key)?.classList.add('pp-on');
                this.curKey = key;
            }
            const tf = `translate3d(${this.x.toFixed(1)}px,${this.y.toFixed(1)}px,0)`;
            if (tf !== this.tfKey) {
                this.tfKey = tf;
                this.el.style.transform = tf;
            }
            let hop = 0, wad = 0;
            if (this.state === 'walk') {
                const ph = this.animT * FPS.walk * (this.run ? 1.8 : 1) * (Math.PI / 2);
                wad = Math.sin(ph) * 4;
                hop = -Math.abs(Math.sin(ph)) * size * 0.03;
            }
            const sx = (this.def.flip ? this.dir : 1) * (1 + this.sq);
            const bk = `translateY(${hop.toFixed(1)}px) rotate(${(this.tilt + wad).toFixed(1)}deg) scale(${sx.toFixed(3)},${(1 - this.sq).toFixed(3)})`;
            if (bk !== this.bodyKey) {
                this.bodyKey = bk;
                this.body.style.transform = bk;
            }
            if (this.say.classList.contains('pp-on')) {
                const cx = this.x + size / 2;
                const shift = clamp(cx - this.bubbleW / 2, 8, innerWidth - this.bubbleW - 8) - (cx - this.bubbleW / 2);
                this.say.style.setProperty('--bx', shift.toFixed(0) + 'px');
                this.say.classList.toggle('pp-below', this.y < 90);
            }
        }
        destroy() { window.clearTimeout(this.bubbleT); if (this.g)
            window.clearTimeout(this.g.timer); this.el.remove(); }
    }
    const pets = new Map();
    const isOn = (id) => settings.on[id] !== false;
    function syncPets() {
        size = BASE * settings.scale;
        defs.forEach((d, id) => {
            const want = isOn(id);
            const have = pets.get(id);
            if (want && !have)
                pets.set(id, new Pet(d));
            else if (!want && have) {
                have.destroy();
                pets.delete(id);
            }
            else if (have)
                have.resize();
        });
        pets.forEach((p, id) => { if (!defs.has(id)) {
            p.destroy();
            pets.delete(id);
        } });
        pets.forEach((p) => { p.x = clamp(p.x, 0, maxX()); p.y = clamp(p.y, 0, maxY()); p.render(); });
    }
    function anyPet() {
        const a = [...pets.values()];
        return a.length ? pick(a) : undefined;
    }
    /* ---------------- edge half-circle ---------------- */
    const half = mk('div', 'pp-half');
    half.title = 'Pocket Pets: tap = stop/free roaming, hold = settings';
    const halfIcon = mk('img');
    halfIcon.src = PAW;
    halfIcon.alt = '';
    half.appendChild(halfIcon);
    layer.appendChild(half);
    function applyHalf() {
        half.classList.toggle('pp-r', settings.halfSide === 'right');
        half.classList.toggle('pp-l', settings.halfSide === 'left');
        half.classList.toggle('pp-locked', !settings.roam);
        half.style.opacity = String(settings.halfOpacity);
        half.style.top = clamp(settings.halfY * innerHeight - 30, 8, innerHeight - 68) + 'px';
    }
    let hg = null;
    half.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        half.setPointerCapture(e.pointerId);
        const g = { sx: e.clientX, sy: e.clientY, moved: 0, t0: performance.now(), timer: 0, long: false };
        hg = g;
        g.timer = window.setTimeout(() => { if (hg === g && g.moved < 8) {
            g.long = true;
            openPanel(e.clientX, e.clientY);
        } }, 550);
    });
    half.addEventListener('pointermove', (e) => {
        const g = hg;
        if (!g)
            return;
        g.moved = Math.max(g.moved, Math.hypot(e.clientX - g.sx, e.clientY - g.sy));
        if (g.moved > 8) {
            window.clearTimeout(g.timer);
            settings.halfY = clamp(e.clientY / innerHeight, 0.04, 0.96);
            settings.halfSide = e.clientX < innerWidth / 2 ? 'left' : 'right';
            applyHalf();
        }
    });
    const halfUp = (e) => {
        const g = hg;
        if (!g)
            return;
        window.clearTimeout(g.timer);
        hg = null;
        try {
            half.releasePointerCapture(e.pointerId);
        }
        catch { /* ignore */ }
        if (g.moved > 8) {
            saveSettings(settings);
            return;
        }
        if (g.long)
            return;
        settings.roam = !settings.roam;
        saveSettings(settings);
        applyHalf();
        const p = anyPet();
        if (p) {
            if (!settings.roam && p.state === 'walk')
                p.setState('idle');
            p.quip(settings.roam ? 'unlock' : 'lock');
        }
    };
    half.addEventListener('pointerup', halfUp);
    half.addEventListener('pointercancel', halfUp);
    /* ---------------- settings panel ---------------- */
    let panel = null;
    const outside = (e) => { if (panel && !panel.contains(e.target))
        closePanel(); };
    const onKey = (e) => { if (e.key === 'Escape')
        closePanel(); };
    function closePanel() {
        if (panel) {
            panel.remove();
            panel = null;
        }
        document.removeEventListener('pointerdown', outside, true);
        document.removeEventListener('keydown', onKey, true);
    }
    function row(label, control) {
        const r = mk('div', 'pp-row');
        r.appendChild(mk('span', undefined, label));
        r.appendChild(control);
        return r;
    }
    function check(get, set) {
        const c = mk('input');
        c.type = 'checkbox';
        c.checked = get();
        c.addEventListener('change', () => { set(c.checked); saveSettings(settings); syncPets(); applyHalf(); });
        return c;
    }
    function range(min, max, step, get, set) {
        const r = mk('input');
        r.type = 'range';
        r.min = String(min);
        r.max = String(max);
        r.step = String(step);
        r.value = String(get());
        r.addEventListener('input', () => { set(parseFloat(r.value)); saveSettings(settings); syncPets(); applyHalf(); });
        return r;
    }
    function download(blob, name) {
        const a = mk('a');
        a.href = URL.createObjectURL(blob);
        a.download = name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
    function exportSample() {
        const d = defs.get('husky');
        const enc = new TextEncoder();
        const files = [];
        files.push({
            name: 'pack.json',
            data: enc.encode(JSON.stringify({
                name: 'Sample', flip: false, fps: { walk: 9, happy: 6, sleep: 1.1 },
                quips: { idle: ['Replace me!', 'I came from a zip.'], poke: ['Boop!'] },
            }, null, 2)),
        });
        for (const a of ANIMS)
            d.svg[a].forEach((s, i) => files.push({ name: `${a}_${i + 1}.svg`, data: enc.encode(s) }));
        files.push({ name: 'README.txt', data: enc.encode('Name files idle / walk / drag / happy / sleep, as one animated GIF (idle.gif) or numbered frames (walk_1.png, walk_2.png ...). pack.json and quips.txt are optional.\n') });
        download(writeZip(files), 'pocket-pets-sample-pack.zip');
    }
    async function importFiles(list, status, rebuild) {
        if (!list || !list.length)
            return;
        const all = Array.from(list);
        const zips = all.filter((f) => f.name.toLowerCase().endsWith('.zip'));
        const jobs = zips.length ? zips : all;
        let ok = 0;
        for (const f of jobs) {
            try {
                const rec = await packFromFiles([f]);
                const saved = await packPut(rec);
                const d = defFromPack(rec, blobUrls);
                defs.set(rec.id, d);
                settings.on[rec.id] = true;
                ok++;
                status.textContent = saved ? `Added ${rec.name}.` : `Added ${rec.name} (could not be saved, it will last until reload).`;
            }
            catch (err) {
                status.textContent = err.message;
            }
        }
        if (ok) {
            saveSettings(settings);
            syncPets();
            rebuild();
        }
    }
    function openPanel(cx, cy) {
        closePanel();
        const p = mk('div', 'pp-panel');
        const build = () => {
            p.textContent = '';
            p.appendChild(mk('h4', undefined, 'POCKET PETS'));
            p.appendChild(mk('h5', undefined, 'Pets'));
            defs.forEach((d, id) => {
                const r = mk('div', 'pp-row');
                r.appendChild(mk('span', undefined, (d.builtin ? (id === 'husky' ? '🐺 ' : '🐕 ') : '✨ ') + d.name));
                const right = mk('span');
                if (!d.builtin) {
                    const x = mk('button', 'pp-btn', 'Remove');
                    x.style.marginRight = '8px';
                    x.addEventListener('click', () => {
                        defs.delete(id);
                        delete settings.on[id];
                        packDel(id);
                        saveSettings(settings);
                        syncPets();
                        build();
                    });
                    right.appendChild(x);
                }
                right.appendChild(check(() => isOn(id), (v) => (settings.on[id] = v)));
                r.appendChild(right);
                p.appendChild(r);
            });
            const status = mk('p', 'pp-note', 'Import a GIF, PNG, WebP or a ZIP of animations.');
            const file = mk('input');
            file.type = 'file';
            file.accept = '.zip,.gif,.png,.webp,.apng,.svg,image/*';
            file.style.display = 'none';
            file.addEventListener('change', () => importFiles(file.files, status, build));
            const imp = mk('button', 'pp-btn', 'Import GIF / ZIP');
            imp.addEventListener('click', () => file.click());
            const smp = mk('button', 'pp-btn', 'Sample pack');
            smp.addEventListener('click', exportSample);
            const br = mk('div', 'pp-row');
            br.append(imp, smp);
            p.append(br, file, status);
            p.appendChild(mk('h5', undefined, 'Behaviour'));
            p.appendChild(row('Size', range(0.7, 2.4, 0.1, () => settings.scale, (v) => (settings.scale = v))));
            p.appendChild(row('Roam the screen', check(() => settings.roam, (v) => (settings.roam = v))));
            const sel = mk('select');
            ['off', 'rare', 'normal', 'chatty'].forEach((q) => { const o = mk('option', undefined, q); o.value = q; sel.appendChild(o); });
            sel.value = settings.quips;
            sel.addEventListener('change', () => { settings.quips = sel.value; saveSettings(settings); pets.forEach((pt) => (pt.quipIn = rand(4, 12))); });
            p.appendChild(row('Quips', sel));
            p.appendChild(row('React to replies', check(() => settings.react, (v) => (settings.react = v))));
            p.appendChild(mk('h5', undefined, 'Edge half-circle'));
            p.appendChild(row('Opacity', range(0, 1, 0.05, () => settings.halfOpacity, (v) => (settings.halfOpacity = v))));
            p.appendChild(mk('p', 'pp-note', 'Tap it to stop or free roaming. Hold for this panel. Drag it along the edge. At 0 it is invisible but still works. Double-tap any pet to open this panel too.'));
            p.appendChild(mk('h5', undefined, 'Your own quips'));
            const ps = mk('select');
            defs.forEach((d, id) => { const o = mk('option', undefined, d.name); o.value = id; ps.appendChild(o); });
            const ta = mk('textarea');
            ta.placeholder = 'One line per quip. Mixed into the random chatter.';
            ta.value = settings.customQuips[ps.value] || '';
            ps.addEventListener('change', () => { ta.value = settings.customQuips[ps.value] || ''; });
            ta.addEventListener('input', () => { settings.customQuips[ps.value] = ta.value; saveSettings(settings); });
            p.append(row('Pet', ps), ta);
        };
        build();
        layer.appendChild(p);
        panel = p;
        const w = 316, h = p.offsetHeight || 400;
        p.style.left = clamp(cx - w / 2, 8, innerWidth - w - 8) + 'px';
        p.style.top = clamp(cy - h / 2, 8, Math.max(8, innerHeight - h - 8)) + 'px';
        setTimeout(() => {
            document.addEventListener('pointerdown', outside, true);
            document.addEventListener('keydown', onKey, true);
        }, 0);
    }
    /* ---------------- loop ---------------- */
    let raf = 0;
    let last = performance.now();
    const loop = (t) => {
        raf = requestAnimationFrame(loop);
        let all = true;
        pets.forEach((p) => { if (!p.calm())
            all = false; });
        if (all && t - last < 90)
            return;
        const dt = Math.min(0.1, (t - last) / 1000);
        last = t;
        pets.forEach((p) => p.tick(dt));
    };
    const onResize = () => { pets.forEach((p) => { p.x = clamp(p.x, 0, maxX()); p.y = clamp(p.y, 0, maxY()); }); applyHalf(); };
    addEventListener('resize', onResize);
    /* ---------------- Lumiverse reactions ---------------- */
    const unsubs = [];
    try {
        const u1 = ctx.events?.on('GENERATION_STARTED', () => {
            if (!settings.react)
                return;
            const p = anyPet();
            if (p) {
                if (p.state === 'sleep')
                    p.setState('idle');
                p.quip('start');
            }
        });
        const u2 = ctx.events?.on('GENERATION_ENDED', () => {
            if (!settings.react)
                return;
            pets.forEach((p) => { if (p.state === 'sleep')
                p.setState('idle'); p.hop(); });
            const p = anyPet();
            if (p)
                setTimeout(() => p.quip('end'), 350);
        });
        if (typeof u1 === 'function')
            unsubs.push(u1);
        if (typeof u2 === 'function')
            unsubs.push(u2);
    }
    catch { /* events unavailable: pets still work */ }
    applyHalf();
    syncPets();
    raf = requestAnimationFrame(loop);
    // load imported packs from IndexedDB, then add them
    packsAll().then((recs) => {
        for (const rec of recs) {
            if (!defs.has(rec.id))
                defs.set(rec.id, defFromPack(rec, blobUrls));
        }
        if (recs.length)
            syncPets();
    });
    if (!settings.hinted) {
        setTimeout(() => {
            const p = anyPet();
            if (p)
                p.speak('Swipe me left and right! Hold to drag.');
            settings.hinted = true;
            saveSettings(settings);
        }, 1800);
    }
    return () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', onResize);
        unsubs.forEach((u) => { try {
            u();
        }
        catch { /* ignore */ } });
        closePanel();
        pets.forEach((p) => p.destroy());
        pets.clear();
        blobUrls.forEach((u) => URL.revokeObjectURL(u));
        removeStyle();
        ctx.dom.cleanup();
    };
}
