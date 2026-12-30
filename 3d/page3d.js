/* =====================================================================
   3D EXPERIMENT — the page's own cards live in the same 3D space:
   they swing in from the depth on scroll and turn toward the mouse.
   ===================================================================== */
const mq = (q) => window.matchMedia(q).matches;
const FINE = mq('(hover: hover) and (pointer: fine)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);

if (!mq('(prefers-reduced-motion: reduce)')) init();

function init() {
    const CARDS = '.showreel-compact-wrapper, .stat-box, .bento-card, .contact-card, .term-card, .about-avatar-card, .about-lead-card, .about-highlight-card, .about-mentor-card';
    const TILT_ONLY = '.chat-bubble'; // these ride in the moving testimonials strip
    const K = innerWidth < 769 ? 0.6 : 1;
    const items = new Map();

    function add(el, enter) {
        const glare = document.createElement('span');
        glare.className = 'glare3d'; glare.setAttribute('aria-hidden', 'true');
        const inner = el.matches('.showreel-compact-wrapper') ? el.querySelector('.video-container') : el;
        inner.appendChild(glare);
        el.classList.add('card3d');
        items.set(el, { el, enter, glare, top: 0, h: 0, side: 0, first: false, rx: 0, ry: 0, tx: 0, ty: 0, lift: 0, hover: false, was: '', layers: enter ? [...el.querySelectorAll('.bento-card-bg'), ...el.querySelectorAll('.bento-top-row, .bento-bottom-group')] : [] });
    }
    document.querySelectorAll(CARDS).forEach((el) => add(el, true));
    document.querySelectorAll(TILT_ONLY).forEach((el) => add(el, false));

    // Layout position without our own transforms
    function measure() {
        const vh = innerHeight, vw = innerWidth;
        items.forEach((it) => {
            if (!it.enter) return;
            let y = 0, x = 0, n = it.el;
            while (n) { y += n.offsetTop; x += n.offsetLeft; n = n.offsetParent; }
            it.top = y; it.h = it.el.offsetHeight;
            it.side = clamp(((x + it.el.offsetWidth / 2) - vw / 2) / (vw / 2), -1, 1);
            it.first = y < vh * 0.8; // already on screen when the page opens
        });
    }

    const mouse = { x: 0, y: 0 }, soft = { x: 0, y: 0 };
    let hovered = null;
    if (FINE) {
        addEventListener('pointermove', (e) => {
            mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1;
            const el = e.target.closest && e.target.closest('.card3d');
            if (hovered && hovered.el !== el) { hovered.hover = false; hovered.tx = hovered.ty = 0; hovered = null; }
            if (el && items.has(el)) {
                hovered = items.get(el); hovered.hover = true;
                const r = el.getBoundingClientRect();
                const px = clamp((e.clientX - r.left) / r.width), py = clamp((e.clientY - r.top) / r.height);
                const max = clamp(4200 / Math.max(r.width, 1), 5, 15);
                hovered.ty = (px - 0.5) * 2 * max; hovered.tx = (0.5 - py) * 2 * max;
                hovered.glare.style.setProperty('--gx', px * 100 + '%'); hovered.glare.style.setProperty('--gy', py * 100 + '%');
            }
        }, { passive: true });
        document.documentElement.addEventListener('pointerleave', () => { mouse.x = mouse.y = 0; if (hovered) { hovered.hover = false; hovered.tx = hovered.ty = 0; hovered = null; } });
    }

    // Hero pieces float at different depths
    const hero = [['.hero-title', 60, 16, 9], ['.hero-subtitle-badge', 110, 26, 7], ['.hero-cta-group', 150, 34, 7]].map(([s, z, move, tilt]) => ({ el: document.querySelector(s), z, move, tilt })).filter((h) => h.el);
    const badges = [...document.querySelectorAll('.hero-floating-elements')];

    // Brand logos roll on a cylinder
    const strip = document.getElementById('brandsMarqueeContainer'), track = document.getElementById('brandsTrack');
    const logos = track ? [...track.children] : [];
    let logoX = [], stripW = 0;
    const measureLogos = () => { stripW = strip ? strip.clientWidth : 0; logoX = logos.map((l) => l.offsetLeft + l.offsetWidth / 2); };

    const set = (el, v) => el.style.setProperty('transform', v, 'important');
    const busy = () => document.hidden || document.body.classList.contains('v3-modal-open') || document.body.classList.contains('v3-overlay-open');

    function frame() {
        requestAnimationFrame(frame);
        if (busy()) return;
        const vh = innerHeight, sy = scrollY;
        soft.x += (mouse.x - soft.x) * 0.08; soft.y += (mouse.y - soft.y) * 0.08;

        if (sy < vh * 1.2) {
            const out = clamp(sy / (vh * 0.75));
            hero.forEach((h) => set(h.el, `perspective(900px) translate3d(${(soft.x * h.move).toFixed(2)}px, ${(soft.y * h.move * 0.6 - out * h.z * 0.5).toFixed(2)}px, ${(out * h.z * 1.5).toFixed(1)}px) rotateX(${(-soft.y * h.tilt + out * 26 * K).toFixed(2)}deg) rotateY(${(soft.x * h.tilt).toFixed(2)}deg)`));
            badges.forEach((b) => set(b, `translate3d(${(-soft.x * 34).toFixed(1)}px, ${(-soft.y * 26 - out * 120).toFixed(1)}px, 0)`));
        }

        items.forEach((it) => {
            it.rx += (it.tx - it.rx) * 0.13; it.ry += (it.ty - it.ry) * 0.13; it.lift += ((it.hover ? 1 : 0) - it.lift) * 0.13;
            let p = 1, q = 0;
            if (it.enter) {
                const y = it.top - sy;
                if (y > vh * 1.6 || y + it.h < -vh * 0.6) return;
                p = it.first ? 1 : ease(clamp((vh * 1.04 - y) / (vh * 0.42)));   // coming in from below
                q = clamp((vh * 0.12 - (y + it.h * 0.62)) / (vh * 0.4));          // leaving at the top
            } else if (!it.hover && it.lift < 0.004) { if (it.was) { it.el.style.removeProperty('transform'); it.was = ''; } return; }
            const a = 1 - p;
            const v = `perspective(1100px) translate3d(${(it.side * a * 90 * K).toFixed(1)}px, ${(a * 110 * K).toFixed(1)}px, ${(-a * 420 * K - q * 160 + it.lift * 34).toFixed(1)}px) rotateX(${(it.rx - a * 42 * K + q * 24 * K).toFixed(2)}deg) rotateY(${(it.ry - it.side * a * 34 * K).toFixed(2)}deg)`;
            if (v !== it.was) {
                it.was = v; set(it.el, v);
                it.layers.forEach((l, i) => set(l, i === 0 && l.classList.contains('bento-card-bg') ? `translate3d(${(-it.ry * 0.9).toFixed(1)}px, ${(it.rx * 0.9).toFixed(1)}px, 0) scale(${(1 + it.lift * 0.07).toFixed(3)})` : `translate3d(${(it.ry * 0.75).toFixed(1)}px, ${(-it.rx * 0.75).toFixed(1)}px, 0)`));
            }
            it.glare.style.opacity = it.lift.toFixed(2);
        });

        if (strip && stripW) {
            const r = strip.getBoundingClientRect();
            if (r.bottom > 0 && r.top < vh) {
                const m = /translate3d\((-?[\d.]+)px/.exec(track.style.transform), off = m ? parseFloat(m[1]) : 0;
                logos.forEach((l, i) => {
                    const n = (logoX[i] + off - stripW / 2) / (stripW / 2);
                    if (n < -1.4 || n > 1.4) return;
                    set(l, `perspective(700px) translateZ(${(-n * n * 170 * K).toFixed(0)}px) rotateY(${(n * 58 * K).toFixed(1)}deg)`);
                });
            }
        }
    }

    const remeasure = () => { measure(); measureLogos(); };
    new ResizeObserver(remeasure).observe(document.body);
    addEventListener('resize', remeasure);
    addEventListener('load', remeasure);
    document.querySelectorAll('.page-section').forEach((s) => new MutationObserver(remeasure).observe(s, { attributes: true, attributeFilter: ['class'] }));
    remeasure();
    requestAnimationFrame(frame);
}
