/* =====================================================================
   3D cards outside the home stage: the About / Contact / Terms pages and
   everything inside an opened category page. Cards swing in from the depth
   as they scroll into view and turn toward the mouse.
   ===================================================================== */
const mq = (q) => window.matchMedia(q).matches;
const FINE = mq('(hover: hover) and (pointer: fine)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const PAGE = '.contact-card, .term-card, .about-avatar-card, .about-lead-card, .about-highlight-card, .about-mentor-card, .inquiry-banner:not(.st-unit)';
const MODAL = '.uae-video-card, .doctor-video-card, .branded-ad-card, .film-video-card, .film-bts-card, .other-project-card, .uae-hero-box, .modal-generic-header, .creator-philosophy-card';
const K = innerWidth < 769 ? 0.55 : 1;
const body = document.getElementById('modalScrollBody');
const items = new Map();

function add(el, box) {
    if (items.has(el)) return;
    el.classList.add('card3d');
    items.set(el, { el, box, top: 0, h: 1, side: 0, rx: 0, ry: 0, tx: 0, ty: 0, lift: 0, hover: false, p: 0, was: '' });
}
function measure() {
    items.forEach((it, el) => {
        if (!el.isConnected) { items.delete(el); return; }
        if (!el.offsetParent) { it.h = 0; return; } // hidden page or category
        let y = 0, x = 0, n = el;
        while (n && n !== it.box) { y += n.offsetTop; x += n.offsetLeft; n = n.offsetParent; }
        const w = it.box ? it.box.clientWidth : innerWidth;
        it.top = y; it.h = el.offsetHeight; it.side = clamp((x + el.offsetWidth / 2 - w / 2) / (w / 2), -1, 1);
    });
}
let due = 0;
const refresh = () => { clearTimeout(due); due = setTimeout(() => {
    document.querySelectorAll(PAGE).forEach((el) => add(el, null));
    body.querySelectorAll(MODAL).forEach((el) => add(el, body));
    measure();
}, 60); };
new MutationObserver((l) => { if (l.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && !/IFRAME|BUTTON|SPAN/.test(n.tagName)) || m.type === 'attributes')) refresh(); })
    .observe(body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] , attributeOldValue: false });
document.querySelectorAll('.page-section').forEach((s) => new MutationObserver(refresh).observe(s, { attributes: true, attributeFilter: ['class'] }));
let opened = false;
new MutationObserver(() => { // a category just opened: play its entrance again
    const now = document.body.classList.contains('v3-modal-open');
    if (now && !opened) { items.forEach((it) => { if (it.box) it.p = 0; }); refresh(); }
    opened = now;
}).observe(document.body, { attributes: true, attributeFilter: ['class'] });
new ResizeObserver(refresh).observe(body); addEventListener('resize', refresh); addEventListener('load', refresh);

let hovered = null;
if (FINE) addEventListener('pointermove', (e) => {
    const el = e.target.closest && e.target.closest('.card3d'), it = el && items.get(el);
    if (hovered && hovered !== it) { hovered.hover = false; hovered.tx = hovered.ty = 0; }
    hovered = it || null;
    if (!it) return;
    it.hover = true;
    const r = el.getBoundingClientRect(), max = clamp(3600 / Math.max(r.width, 1), 2.5, 13);
    it.ty = (clamp((e.clientX - r.left) / r.width) - 0.5) * 2 * max; it.tx = (0.5 - clamp((e.clientY - r.top) / r.height)) * 2 * max;
}, { passive: true });

let last = 0;
function frame(t) {
    requestAnimationFrame(frame);
    const dt = Math.min(t - (last || t), 50) / 1000; last = t;
    if (document.hidden || document.body.classList.contains('v3-overlay-open')) return;
    const inModal = document.body.classList.contains('v3-modal-open');
    items.forEach((it) => {
        if (!it.h || !!it.box !== inModal) return;
        const vh = it.box ? it.box.clientHeight : innerHeight, y = it.top - (it.box ? it.box.scrollTop : scrollY);
        if (y > vh * 1.3 || y + it.h < -vh * 0.5) { if (y > vh) it.p = 0; return; }
        // each card plays its own entrance once it is on screen
        const want = y < vh * 0.94 ? 1 : 0;
        it.p += (want - it.p) * (1 - Math.exp(-dt * (4.2 - Math.abs(it.side) * 1.4)));
        if (it.p > 0.998) it.p = 1;
        it.rx += (it.tx - it.rx) * 0.14; it.ry += (it.ty - it.ry) * 0.14; it.lift += ((it.hover ? 1 : 0) - it.lift) * 0.14;
        const a = 1 - it.p;
        const v = a === 0 && it.lift < 0.003 ? 'none' : `perspective(1100px) translate3d(${(it.side * a * 60 * K).toFixed(1)}px,${(a * 90 * K).toFixed(1)}px,${(-a * 240 * K + it.lift * 36).toFixed(1)}px) rotateX(${(it.rx - a * 16 * K).toFixed(2)}deg) rotateY(${(it.ry + it.side * a * 20 * K).toFixed(2)}deg)`;
        if (v !== it.was) { it.was = v; it.el.style.setProperty('transform', v, 'important'); it.el.style.setProperty('opacity', clamp(it.p * 1.6).toFixed(3), a ? 'important' : ''); }
    });
}

// Brand logos roll on a cylinder
const strip = document.getElementById('brandsMarqueeContainer'), track = document.getElementById('brandsTrack'), logos = [...track.children];
// each logo gets a band of light that sweeps across its own shape
logos.forEach((l, i) => {
    const img = l.querySelector('img'); if (!img) return;
    const box = document.createElement('span'), shine = document.createElement('i');
    box.className = 'logo3d'; img.before(box); box.append(img, shine);
    shine.style.setProperty('--logo', `url("${img.src}")`);
    shine.style.animationDelay = (i % 9) * -0.55 + 's';
});
function roll() {
    requestAnimationFrame(roll);
    if (document.hidden || !strip.closest('.st-on') || document.body.classList.contains('v3-modal-open')) return;
    const w = strip.clientWidth, m = /translate3d\((-?[\d.]+)px/.exec(track.style.transform), off = m ? +m[1] : 0;
    const now = performance.now() / 1000;
    logos.forEach((l, i) => {
        const n = (l.offsetLeft + l.offsetWidth / 2 + off - w / 2) / (w / 2);
        if (n > -1.4 && n < 1.4) l.style.setProperty('transform', `perspective(900px) translate3d(0,${(Math.sin(now * 0.9 + i * 1.7) * 11 * K).toFixed(1)}px,${(-n * n * 190 * K).toFixed(0)}px) rotateY(${(n * 42 * K + Math.sin(now * 0.6 + i) * 6).toFixed(1)}deg)`, 'important');
    });
}
refresh(); requestAnimationFrame(frame); requestAnimationFrame(roll);
