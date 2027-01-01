/* =====================================================================
   THE STAGE — the home page's real sections stand inside the 3D world.
   One camera (computed here) drives both the page elements (CSS matrix3d)
   and the WebGL scene (3d/world.js), so they move as one space.
   Scrolling flies the camera from stop to stop.
   ===================================================================== */
(function () {
if (!window.USE_3D) return;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const mq = (q) => window.matchMedia(q).matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const root = document.documentElement;
const FINE = mq('(hover: hover) and (pointer: fine)');
const home = $('#home-section');

const D0 = 11;    // how far the camera stands from a section (there it shows 1:1)
const GAP = 17;   // distance between two sections
const BASE_Y = 1.1;

/* Shared with world.js */
const cam = { x: 0, y: BASE_Y, z: 7, yaw: 0, pitch: 0, roll: 0, fov: 55, elev: 0, speed: 0, mx: 0, my: 0, pointer: false };
const stage = window.stage3d = { cam, onFrame: null, onResize: null, D0, GAP, count: 6 };

/* ---------- Build the stops out of the existing sections ---------- */
// The portrait stands in the opening scene, pointing at the headline
const me = document.createElement('div');
me.className = 'hero-me';
me.innerHTML = '<span><img src="images and videos/altony-cutout.webp?v=2" alt="Omar Altony" width="990" height="1335" fetchpriority="high" decoding="async"></span>';
$('.hero').prepend(me);
// title, subtitle and buttons share one axis (and one depth, so perspective cannot pull them apart)
const words = document.createElement('div');
words.className = 'hero-words';
words.append($('.hero-title'), $('.hero-subtitle-badge'), $('.hero-cta-group'));
me.after(words);
$('.hero-floating-elements').remove(); // the app icons are real 3D objects now (world.js)
// numbers and the companies behind them share one stop, after the projects
const proof = document.createElement('div');
proof.className = 'proof';
$('#work-section').after(proof);
proof.append($('#stats-counter-strip'), $('.trusted-container'));

const finale = document.createElement('div');          // closing stop: call to action + footer
const cta = $('.inquiry-banner').cloneNode(true), foot = $('body > footer').cloneNode(true);
finale.append(cta, foot);
home.append(finale);

const defs = [
    { el: $('.hero'), ar: 'البداية', en: 'Start', x: 0, yaw: 0, units: [['.hero-me', 60], ['.hero-title', 30], ['.hero-subtitle-badge', 30], ['.hero-cta-group', 30]] },
    { el: $('#showreel-section'), ar: 'الشوريل', en: 'Showreel', x: -2.4, yaw: 0.26, units: [['.showreel-compact-badge', 0], ['.video-container', 0]], solid: 'door', size: 0.86 },
    { el: $('#work-section'), ar: 'المشاريع', en: 'Projects', x: 0, yaw: 0, units: [['.section-header', 50], ['.bento-card', 20]], curve: true, size: 0.9 },
    { el: proof, ar: 'الأرقام والشركات', en: 'Numbers', x: 2.4, yaw: -0.26, units: [['.stat-box', 40], ['.trusted-header-pill', 20], ['.brands-marquee-wrapper', 30]], float: 7 },
    { el: $('.testimonials'), ar: 'الآراء', en: 'Reviews', x: -2.4, yaw: 0.26, units: [['.section-header', 20]] },
    { el: finale, ar: 'تواصل', en: 'Contact', x: 0, yaw: 0, units: [['.inquiry-banner', 60], ['footer', 20]] }
];

const WORK = defs.findIndex((d) => d.curve), REVIEWS = defs.findIndex((d) => d.en === 'Reviews');
stage.count = defs.length;
/* Physical bodies: world.js builds a thick 3D object for each of these and keeps it glued to the
   page element. In "solid" stops the element is seen through a window cut in the 3D picture, so
   the scene can pass in front of it. */
const bodies = stage.bodies = [];
let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const units = new Map();
const stops = defs.map((d, i) => {
    d.el.classList.add('st'); d.el.dataset.stop = i;
    const s = { ...d, i, z: -D0 - i * GAP, s: 1, fit: 1, first: 0, last: 0, pan: 0, shown: null, list: [] };
    d.units.forEach(([sel, z]) => $$(sel, d.el).forEach((el) => {
        el.classList.add('st-unit');
        const u = { el, z, dx: 0, dy: 0, far: 0.4 + rnd() * 0.9, spin: rnd() - 0.5, rx: 0, ry: 0, tx: 0, ty: 0, lift: 0, hover: false, was: '', card: el.matches('.bento-card, .video-container, .inquiry-banner'), layers: $$('.bento-card-bg, .bento-top-row, .bento-bottom-group', el), glare: null };
        if (u.card) { u.glare = document.createElement('span'); u.glare.className = 'glare3d'; u.glare.setAttribute('aria-hidden', 'true'); el.append(u.glare); }
        s.list.push(u); units.set(el, u);
        if (d.solid || u.card) bodies.push({ el, s, u, solid: !!d.solid, kind: el.matches('.video-container') ? 'screen' : el.matches('.stat-box') ? 'tower' : el.matches('.brands-marquee-wrapper') ? 'wall' : 'slab', n: s.list.length - 1, x: 0, y: 0, w: 1, h: 1, ops: [], alpha: 1 });
    }));
    return s;
});

// Everything that used to fade in on scroll is now revealed by the camera
$$('.reveal', home).forEach((el) => el.classList.add('active'));

/* Comments: a ring that turns */
const ring = (() => {
    const slider = $('#testimonialsSlider'), track = $('#testimonialsTrack');
    const all = [...track.children], items = all.slice(0, all.length / 2);
    all.slice(all.length / 2).forEach((e) => { e.style.display = 'none'; }); // second copy was only for the endless strip
    const r = { slider, track, items, step: 360 / items.length, R: 400, a: 0, target: 0, next: 4, drag: null, hover: false };
    slider.addEventListener('pointerenter', () => { r.hover = true; });
    slider.addEventListener('pointerleave', () => { r.hover = false; });
    slider.addEventListener('pointerdown', (e) => { r.drag = { x: e.clientX, a: r.target }; });
    addEventListener('pointermove', (e) => { if (r.drag) { r.target = r.drag.a + (e.clientX - r.drag.x) * 0.22; } }, { passive: true });
    const end = () => { if (r.drag) { r.target = Math.round(r.target / r.step) * r.step; r.drag = null; r.next = 4; } };
    addEventListener('pointerup', end); addEventListener('pointercancel', end);
    r.bodies = items.map((el, n) => { const b = { el, s: stops[REVIEWS], solid: false, kind: 'slab', n, x: 0, y: 0, w: 1, h: 1, ops: [], alpha: 1 }; bodies.push(b); return b; });
    items.forEach((el, i) => el.addEventListener('click', () => { // bring a side comment to the front
        let want = -i * r.step; while (want - r.target > 180) want -= 360; while (want - r.target < -180) want += 360;
        r.target = want; r.next = 5;
    }));
    return r;
})();

/* Scroll track */
const track = document.createElement('div');
track.id = 'stageTrack'; track.setAttribute('aria-hidden', 'true');
home.append(track);

/* Stop markers, like a mini timeline */
const nav = document.createElement('nav');
nav.id = 'stageNav'; nav.setAttribute('aria-label', 'أقسام الصفحة / Sections');
stops.forEach((s) => {
    const b = document.createElement('button');
    b.type = 'button'; b.innerHTML = `<span class="l-ar">${s.ar}</span><span class="l-en">${s.en}</span><i></i>`;
    b.addEventListener('click', () => glideTo(s.first));
    nav.append(b); s.dot = b;
});
const hint = document.createElement('div');
hint.id = 'stageHint'; hint.setAttribute('aria-hidden', 'true');
hint.innerHTML = '<i></i><span class="l-ar">اسكرول عشان تطير</span><span class="l-en">Scroll to fly</span>';
document.body.append(nav, hint);

/* ---------- Measure ---------- */
let PX = 1, vw = 1, vh = 1, portrait = false, STEP = 600, total = 6, tilt0 = 0, k = 1;
const poses = []; // camera pose of every stop (tall sections have several)
const isHome = () => home.classList.contains('active');

function measure() {
    vw = Math.max(root.clientWidth, 200); vh = Math.max(innerHeight, 200); portrait = vw < vh; // a page loaded while hidden can report a size of 0
    cam.fov = portrait ? 68 : 55;
    k = clamp((vw / vh) / 1.6, 0.25, 1);
    tilt0 = portrait ? -0.2 : -0.035;
    STEP = Math.round(vh * 0.85);
    const P = vh / 2 / Math.tan(cam.fov * Math.PI / 360), px = D0 / P; PX = px;
    const availW = vw * (portrait ? 0.88 : 0.9), availH = vh - (portrait ? 118 : 128);
    poses.length = 0;
    stops.forEach((s) => {
        const w = s.el.offsetWidth || 1, h = s.el.offsetHeight || 1;
        const fw = Math.min(1, availW / w * (s.size && !portrait ? s.size / 0.9 * 1.1 : 1)), tall = h * fw > availH * 1.45;
        s.fit = tall ? fw : Math.min(fw, availH / h * (s.size || 1));
        s.s = px * s.fit; s.w = w; s.h = h;
        const H = h * s.fit;
        s.pan = tall ? (H - availH) * px : 0;
        const n = tall ? Math.ceil((H - availH) / (availH * 0.8)) + 1 : 1;
        s.X = s.x * k; s.Yaw = s.yaw * (portrait ? 0.6 : 1);
        // solid things stand upright on the timeline and are seen a little from the side and from above
        s.Pitch = s.solid ? 0 : tilt0;
        const camYaw = s.solid ? s.Yaw * 0.55 : s.Yaw, camPitch = s.solid ? (portrait ? -0.2 : -0.1) : tilt0;
        // the menu covers the top of the screen: sit a little lower than center
        s.Y = BASE_Y - 26 * px + s.pan / 2;
        s.first = poses.length;
        for (let j = 0; j < n; j++) {
            const up = 26 * px - s.pan / 2 + (n > 1 ? s.pan * (1 - j / (n - 1)) : 0), U = rot(s.Yaw, s.Pitch, 0); // slide along the panel, which leans back
            const nx = Math.sin(camYaw) * Math.cos(camPitch), ny = -Math.sin(camPitch), nz = Math.cos(camYaw) * Math.cos(camPitch);
            poses.push({ x: s.X + U[1] * up + nx * D0, y: s.Y + U[4] * up + ny * D0, z: s.z + U[7] * up + nz * D0, yaw: camYaw, pitch: camPitch, elev: s.solid ? 0 : s.Y + U[4] * up - BASE_Y });
        }
        s.last = poses.length - 1;
        s.list.forEach((u) => {
            const o = offset(u.el, s.el);
            u.dx = clamp((o.x + u.el.offsetWidth / 2 - w / 2) / (w / 2), -1, 1);
            u.dy = clamp((o.y + u.el.offsetHeight / 2 - h / 2) / (h / 2), -1, 1);
        });
    });
    bodies.forEach((b) => {
        const el = b.u ? b.el : ring.slider, o = offset(el, b.s.el);
        b.x = o.x + el.offsetWidth / 2 - b.s.w / 2; b.y = o.y + el.offsetHeight / 2 - b.s.h / 2;
        b.w = b.el.offsetWidth; b.h = b.el.offsetHeight;
        b.r = Math.min(parseFloat(getComputedStyle(b.u ? b.el : b.el.querySelector('.chat-bubble') || b.el).borderTopLeftRadius) || 0, b.h / 2);
    });
    stage.version = (stage.version || 0) + 1;
    total = poses.length;
    track.style.height = isHome() ? (total - 1) * STEP + vh + 'px' : '0px';
    ring.R = Math.round((ring.items[0].offsetWidth + 40) / 2 / Math.tan(Math.PI / ring.items.length) * (portrait ? 1.12 : 1.6));
}
function offset(el, top) { let x = 0, y = 0; while (el && el !== top) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return { x, y }; }

/* ---------- Scrolling: one scroll = one stop ---------- */
let cur = 0, glide = null, idle = 0, touching = false;
const maxStop = () => total - 1;
function glideTo(i) {
    i = clamp(Math.round(i), 0, maxStop());
    const from = scrollY, to = i * STEP;
    cur = i;
    if (Math.abs(to - from) < 2) { glide = null; return; }
    glide = { from, to, t: 0, d: 0.75 + Math.min(Math.abs(to - from) / STEP, 4) * 0.14 };
}
function settle() {
    if (!isHome() || touching || glide || busy()) return;
    const u = scrollY / STEP, d = u - cur;
    if (Math.abs(d) < 0.05) glideTo(cur);
    else glideTo(d > 0 ? Math.max(cur + 1, Math.round(u)) : Math.min(cur - 1, Math.round(u)));
}
addEventListener('scroll', () => { if (glide || !isHome()) return; clearTimeout(idle); idle = setTimeout(settle, 110); }, { passive: true });
addEventListener('wheel', (e) => {
    if (!glide || !isHome()) return;
    const dir = Math.sign(e.deltaY), going = Math.sign(glide.to - glide.from);
    if (dir && dir !== going) glideTo(cur + dir);                       // changed their mind
    else if (dir && glide.t / glide.d > 0.55) glideTo(cur + dir);       // keeps scrolling: go one further
}, { passive: true });
addEventListener('touchstart', () => { touching = true; glide = null; clearTimeout(idle); }, { passive: true });
const lift = () => { touching = false; clearTimeout(idle); idle = setTimeout(settle, 140); };
addEventListener('touchend', lift, { passive: true }); addEventListener('touchcancel', lift, { passive: true });
addEventListener('keydown', (e) => {
    if (!isHome() || busy() || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    const step = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key] || (e.key === ' ' && e.target === document.body ? (e.shiftKey ? -1 : 1) : 0);
    if (step) { e.preventDefault(); glideTo(cur + step); }
    else if (e.key === 'Home') { e.preventDefault(); glideTo(0); } else if (e.key === 'End') { e.preventDefault(); glideTo(maxStop()); }
});
// keyboard users: tabbing into a section flies there
home.addEventListener('focusin', (e) => {
    const st = e.target.closest('.st'); if (!st || !e.target.matches(':focus-visible')) return;
    const s = stops[st.dataset.stop]; if (cur < s.first || cur > s.last) glideTo(s.first);
});
document.addEventListener('click', (e) => {
    if (e.target.closest('#exploreWorkBtn')) { e.preventDefault(); e.stopPropagation(); glideTo(stops[WORK].first); }
}, true);

/* ---------- Diving into a project ----------
   One continuous move: the camera eases toward the card while the project page fades in over it,
   and the same move backwards on closing. */
const dive = { k: 0, t: 0, on: false, pose: null, card: null };
home.addEventListener('click', (e) => {
    const card = e.target.closest('.bento-card'); if (!card || !e.isTrusted) return;
    e.stopPropagation(); e.preventDefault();
    if (dive.on) return;
    const s = stops[WORK], o = offset(card, s.el), R = rot(s.Yaw, s.Pitch, 0);
    const lx = (o.x + card.offsetWidth / 2 - s.w / 2) * s.s, ly = -(o.y + card.offsetHeight / 2 - s.h / 2) * s.s;
    const d = D0 * 0.55;
    dive.pose = { x: s.X + R[0] * lx + R[1] * ly + R[2] * d, y: s.Y + R[3] * lx + R[4] * ly + R[5] * d, z: s.z + R[6] * lx + R[7] * ly + R[8] * d };
    dive.on = true; dive.card = card;
    // build the project page first (it can hold the browser for a moment), then move: CSS fades it in later
    card.click(); last = 0; // untrusted click: goes straight to the site's own handler
    setTimeout(() => { if (!modalOpen()) dive.on = false; }, 1200);
}, true);
const modalOpen = () => document.body.classList.contains('v3-modal-open');
new MutationObserver(() => { if (!modalOpen()) dive.on = false; }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

/* ---------- Pointer ---------- */
const mouse = { x: 0, y: 0 }; let hovered = null;
const drop = () => { if (hovered) { hovered.hover = false; hovered.tx = hovered.ty = 0; hovered = null; } };
const onMove = (e) => {
    mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = -(e.clientY / innerHeight * 2 - 1); cam.pointer = true;
    if (!FINE) return;
    const el = e.target.closest && e.target.closest('.st-unit'), u = el && units.get(el);
    if (hovered && hovered !== u) drop();
    if (u && u.card) {
        hovered = u; u.hover = true;
        const r = el.getBoundingClientRect(), px = clamp((e.clientX - r.left) / r.width), py = clamp((e.clientY - r.top) / r.height);
        const max = clamp(4200 / r.width, 4, 15);
        u.ty = (px - 0.5) * 2 * max; u.tx = (0.5 - py) * 2 * max;
        u.glare.style.setProperty('--gx', px * 100 + '%'); u.glare.style.setProperty('--gy', py * 100 + '%');
    }
};
addEventListener('pointermove', onMove, { passive: true });
addEventListener('pointerdown', onMove, { passive: true });
root.addEventListener('pointerleave', () => { mouse.x = mouse.y = 0; cam.pointer = false; drop(); });

/* ---------- Math ---------- */
// rotation Ry(yaw)·Rx(pitch)·Rz(roll), row-major 3x3
function rot(y, p, r) {
    const cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p), cr = Math.cos(r), sr = Math.sin(r);
    return [cy * cr + sy * sp * sr, -cy * sr + sy * sp * cr, sy * cp, cp * sr, cp * cr, -sp, -sy * cr + cy * sp * sr, sy * sr + cy * sp * cr, cy * cp];
}
const f = (n) => (Math.abs(n) < 1e-7 ? 0 : +n.toFixed(6));
const set = (el, p, v) => el.style.setProperty(p, v, 'important');

/* ---------- Frame ---------- */
let su = 0, last = 0, now = 0, sectionShown = -1;
const busy = () => modalOpen() || document.body.classList.contains('v3-overlay-open') || !!$('#uaeCinemaModal.active');

function pose(u) {
    const i = clamp(Math.floor(u), 0, total - 1), j = Math.min(i + 1, total - 1), a = poses[i], b = poses[j], t = u - i;
    const o = {}; for (const key in a) o[key] = lerp(a[key], b[key], t);
    // between two sections the camera swoops up a little and leans into the turn
    if (b.z !== a.z) { const h = Math.sin(t * Math.PI); o.y += h * 0.35; o.pitch -= h * 0.02; o.lean = h * (b.yaw - a.yaw) * 0.22; } else o.lean = 0;
    return o;
}

function update(dt) {
    now += dt;
    if (glide) {
        glide.t += dt; const t = clamp(glide.t / glide.d);
        scrollTo(0, lerp(glide.from, glide.to, t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2));
        if (t >= 1) glide = null;
    }
    const homeNow = isHome();
    let p;
    if (homeNow) {
        const raw = clamp(scrollY / STEP, 0, total - 1), i = Math.floor(raw);
        su += (i + smooth(clamp((raw - i - 0.05) / 0.9)) - su) * (1 - Math.exp(-dt * 6));
        p = pose(su);
    } else { // other pages: a fixed picture. It ignores the scroll and the mouse, only its lights move
        p = { x: 0, y: BASE_Y, z: -30, yaw: 0, pitch: tilt0, elev: 0, lean: 0 };
        cam.mx = cam.my = 0;
    }
    dive.k = clamp(dive.k + (dive.on ? dt / 1.05 : -dt / 0.9));
    dive.t = dive.k * dive.k * dive.k * (dive.k * (dive.k * 6 - 15) + 10); // starts and stops without a jerk
    if (dive.pose && dive.t > 0.002) { p.x = lerp(p.x, dive.pose.x, dive.t); p.y = lerp(p.y, dive.pose.y, dive.t); p.z = lerp(p.z, dive.pose.z, dive.t); }

    const idleX = Math.sin(now * 0.42) * (portrait ? 0.28 : 0.16), idleY = Math.sin(now * 0.31) * (portrait ? 0.35 : 0.12); // the camera breathes even without a mouse
    if (homeNow) { cam.mx += (mouse.x + idleX - cam.mx) * (1 - Math.exp(-dt * 5)); cam.my += (mouse.y + idleY - cam.my) * (1 - Math.exp(-dt * 5)); }
    const calm = 1 - dive.t, ease = 1; stage.still = !homeNow;
    const nz = lerp(cam.z, p.z, ease), sway = portrait ? 0.35 : 1;
    cam.speed = lerp(cam.speed, (nz - cam.z) / Math.max(dt, 0.001), 0.15);
    cam.x = lerp(cam.x, p.x + cam.mx * 1.25 * sway * calm, ease); cam.y = lerp(cam.y, p.y + cam.my * 0.6 * sway * calm, ease); cam.z = nz;
    cam.yaw = lerp(cam.yaw, p.yaw + cam.mx * 0.045 * sway * calm, ease); cam.pitch = lerp(cam.pitch, p.pitch - cam.my * 0.018 * sway * calm, ease);
    cam.roll = -p.lean; cam.elev = lerp(cam.elev, p.elev, ease);
    const wide = (portrait ? 68 : 55) + clamp(Math.abs(cam.speed) * 0.1, 0, 3) * calm;
    cam.fov = lerp(cam.fov, wide, 0.2);

    if (homeNow) place(dt); else { stage.focus = 5; stage.active = 0; } // other pages: a soft backdrop
}

function place(dt) {
    const P = vh / 2 / Math.tan(cam.fov * Math.PI / 360), Rc = rot(cam.yaw, cam.pitch, cam.roll);
    let active = 0;
    stops.forEach((s) => { if (su >= s.first - 0.5) active = s.i; });

    for (const s of stops) {
        const dx = s.X - cam.x, dy = s.Y - cam.y, dz = s.z - cam.z;
        // section center in camera space (Rcᵀ · d)
        const tx = Rc[0] * dx + Rc[3] * dy + Rc[6] * dz, ty = Rc[1] * dx + Rc[4] * dy + Rc[7] * dz, tz = Rc[2] * dx + Rc[5] * dy + Rc[8] * dz;
        const depth = -tz, dist = su < s.first ? s.first - su : su > s.last ? su - s.last : 0;
        const alpha = s.solid ? 1 : (dive.t > 0.02 && s.i === WORK ? 1 : clamp((depth - 2.2) / 4.5)) * (1 - clamp((depth - 14) / 15));
        const show = s.solid ? depth > 1.2 && dist < 0.95 : alpha > 0.01 && dist < 1;
        s.depth = depth;
        const soft = s.solid ? Math.round(clamp((dist - 0.15) / 0.6) * 12) / 2 : 0; // px out of focus, 0 when standing at it
        const near = dist < 0.6; if (near !== s.near) { s.near = near; if (!near) quiet(s.el); }
        if (show !== s.shown) { s.shown = show; s.el.classList.toggle('st-on', show); }
        if (!show) { if (s.live) { s.live = false; s.el.classList.remove('st-live'); } continue; }

        const Ro = rot(s.Yaw, s.Pitch, 0), A = [];
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) A.push((Rc[r] * Ro[c] + Rc[r + 3] * Ro[c + 3] + Rc[r + 6] * Ro[c + 6]) * s.fit);
        set(s.el, 'transform', `translate(-50%,-50%) perspective(${P.toFixed(2)}px) translateZ(${P.toFixed(2)}px) matrix3d(${f(A[0])},${f(-A[3])},${f(A[6])},0,${f(-A[1])},${f(A[4])},${f(-A[7])},0,${f(A[2])},${f(-A[5])},${f(A[8])},0,${f(tx / PX)},${f(-ty / PX)},${f(tz / PX)},1)`);
        set(s.el, 'z-index', String(20 - s.i + (s.solid ? 0 : 30))); // the 3D canvas sits at 25: solid stops are behind its window
        const live = s.i === active && !dive.on; if (live !== s.live) { s.live = live; s.el.classList.toggle('st-live', live); }

        // sections come together out of flying pieces, and open up again as the camera passes through
        const e = smooth(clamp((dist - 0.1) / 0.75)), out = su > s.last;
        const still = dist < 0.01 && dive.t < 0.01; // standing still: let the browser redraw the text sharp
        if (still !== s.still) { s.still = still; s.el.classList.toggle("st-still", still); }
        for (const u of s.list) {
            u.rx += (u.tx - u.rx) * 0.14; u.ry += (u.ty - u.ry) * 0.14; u.lift += ((u.hover ? 1 : 0) - u.lift) * 0.14;
            const cx = s.curve && !portrait ? u.dx : 0;
            let x, y, z, ax, ay, az = 0;
            if (s.solid) {
                // real objects: numbers grow out of the timeline, screens stand there and swing aside like a door
                const go = out ? smooth(clamp(dist / 0.36)) : 0, side = Math.sign(s.x);
                const rise = !out && s.solid === 'sink' ? smooth(clamp((dist - 0.12 - Math.abs(u.dx + 0.8) * 0.09) / 0.42)) : 0;
                const door = s.solid === 'door' ? go : 0, sink = s.solid === 'sink' ? go : 0;
                x = door * side * s.w * 1.25; y = (rise + sink) * (s.h + 420); z = u.lift * 26 + door * 160;
                ax = u.rx * 0.5; ay = u.ry * 0.5 + door * side * -62;
            } else {
                x = u.dx * e * (out ? 620 : 340); y = u.dy * e * (out ? 380 : 220); z = u.z * (portrait ? 0.2 : 1) + cx * cx * 22 + u.lift * 46 + e * u.far * (out ? 260 : -620);
                if (s.float && !e) { // hangs in the air
                    const w = now * 0.8 + s.list.indexOf(u) * 1.9;
                    y += Math.sin(w) * s.float; z += Math.cos(w * 0.7) * s.float;
                }
                ax = u.rx - u.dy * e * 45; ay = u.ry - cx * 6 * (1 - u.lift) + u.dx * e * 60; az = u.spin * e * 26;
            }
            u.ops = [['t', x, y, z], ['r', ax, ay, az]];
            const v = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateX(${ax.toFixed(2)}deg) rotateY(${ay.toFixed(2)}deg) rotateZ(${az.toFixed(2)}deg)`;
            if (v !== u.was) {
                u.was = v; set(u.el, 'transform', v);
                u.layers.forEach((l) => set(l, 'transform', l.classList.contains('bento-card-bg') ? `translate3d(${(-u.ry * 0.9).toFixed(1)}px,${(u.rx * 0.9).toFixed(1)}px,0) scale(${(1 + u.lift * 0.07).toFixed(3)})` : `translate3d(${(u.ry * 0.75).toFixed(1)}px,${(-u.rx * 0.75).toFixed(1)}px,0)`));
            }
            // while diving, everything but the chosen project steps aside
            set(u.el, 'opacity', (s.i === WORK && dive.t && u.el !== dive.card ? alpha * (1 - dive.t) : alpha).toFixed(3));
            if (soft !== u.soft) { u.soft = soft; u.el.style.filter = soft ? `blur(${soft}px)` : ''; }
            if (u.glare) u.glare.style.opacity = u.lift.toFixed(2);
        }
        s.alpha = alpha;
        if (s.i === REVIEWS) turnRing(dt, alpha, e);
    }

    // the lens pulls focus from one stop to the next
    stage.active = active;
    const want = clamp(stops[active].depth, 2.5, 40);
    stage.focus = stage.focus ? lerp(stage.focus, want, 1 - Math.exp(-dt * 7)) : want;

    if (active !== sectionShown) {
        sectionShown = active;
        stops.forEach((s) => { s.dot.classList.toggle('on', s.i === active); s.dot.classList.toggle('past', s.i < active); if (s.i === active) s.dot.setAttribute('aria-current', 'true'); else s.dot.removeAttribute('aria-current'); });
    }
    hint.classList.toggle('gone', su > 0.15);
}

// leaving a stop pauses its video
function quiet(el) {
    $$('iframe', el).forEach((f) => { if (/vimeo/.test(f.src)) f.contentWindow.postMessage('{"method":"pause"}', 'https://player.vimeo.com'); });
    $$('video', el).forEach((v) => v.pause());
}

function turnRing(dt, alpha, e) {
    if (!ring.drag && !ring.hover) { ring.next -= dt; if (ring.next <= 0) { ring.next = 4; ring.target -= ring.step; } }
    ring.a += (ring.target - ring.a) * (1 - Math.exp(-dt * 4.5));
    set(ring.track, 'transform', `translateZ(${-ring.R}px) rotateX(${(-5 + cam.my * 4).toFixed(2)}deg) rotateY(${(ring.a + e * 140).toFixed(2)}deg)`);
    ring.items.forEach((el, i) => {
        const a = i * ring.step, facing = Math.cos((a + ring.a) * Math.PI / 180); // 1 = front
        const turned = ((a + ring.a + 180) % 360 + 360) % 360 - 180; // side cards still look toward the visitor
        set(el, 'transform', `translate(-50%,-50%) rotateY(${a}deg) translateZ(${(ring.R * (1 + e * 1.2)).toFixed(0)}px) rotateY(${(-turned * 0.62).toFixed(2)}deg)`);
        const o = alpha * clamp(0.32 + facing * 0.9, 0.12, 1), b = ring.bodies[i];
        set(el, 'opacity', o.toFixed(3));
        b.alpha = o;
        b.ops = [['t', 0, 0, -ring.R], ['r', -5 + cam.my * 4, ring.a + e * 140, 0], ['r', 0, a, 0], ['t', 0, 0, ring.R * (1 + e * 1.2)], ['r', 0, -turned * 0.62, 0]];
        el.classList.toggle('front', facing > 0.9);
        const soft = Math.round(clamp((0.94 - facing) / 0.6) * 6) / 2; // side comments fall out of focus
        if (soft !== b.soft) { b.soft = soft; el.firstElementChild.style.filter = soft ? `blur(${soft}px)` : ''; }
    });
}

function loop(t) {
    requestAnimationFrame(loop);
    if (document.hidden || (busy() && dive.t > 0.985) || (busy() && !dive.on)) { last = 0; return; } // covered: rest
    const raw = last ? t - last : 16; last = t;
    const dt = Math.min(raw, 50) / 1000;
    update(dt);
    if (stage.onFrame) stage.onFrame(dt, raw);
}

/* ---------- Start ---------- */
function mode() {
    root.classList.toggle('home3d', isHome());
    glide = null;
    measure();
    if (isHome()) { cur = 0; su = 0; scrollTo(0, 0); }
}
let rz = 0, late = 0, lw = innerWidth, lh = innerHeight;
addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
        if (innerWidth === lw && !FINE && Math.abs(innerHeight - lh) < 140) return; // phone address bar
        lw = innerWidth; lh = innerHeight;
        const s = stops.find((q) => cur <= q.last) || stops[0];
        measure(); if (stage.onResize) stage.onResize();
        if (isHome()) { cur = s.first; su = cur; scrollTo(0, cur * STEP); }
    }, 120);
});
history.scrollRestoration = 'manual';
root.classList.add('home3d');
let wasHome = isHome();
new MutationObserver(() => { if (isHome() !== wasHome) { wasHome = isHome(); mode(); } }).observe(home, { attributes: true, attributeFilter: ['class'] });
mode();
// late fonts, images and language changes can change section sizes
new ResizeObserver(() => { const n = total; measure(); if (n !== total && isHome()) { cur = clamp(cur, 0, total - 1); scrollTo(0, cur * STEP); } }).observe($('#work-section'));
stops.forEach((s) => new ResizeObserver(() => { clearTimeout(late); late = setTimeout(measure, 80); }).observe(s.el));
requestAnimationFrame(loop);
stage.go = glideTo;
stage.step = (sec) => { for (let i = 0; i < sec * 60; i++) update(1 / 60); if (stage.onFrame) stage.onFrame(1 / 60, 999); }; // for tests
stage.go = glideTo; stage.info = () => ({ su: +su.toFixed(3), cur, total, STEP, dive: +dive.t.toFixed(2), stops: stops.map((s) => [s.en, s.first, s.last, +s.fit.toFixed(2)]) });
})();
