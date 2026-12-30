/* =====================================================================
   3D EXPERIMENT — the page is a flight over a video-editing timeline.
   Scrolling moves the camera (and the playhead) along the timeline; the
   mouse steers the camera, lights the scene and lifts the clips under it.
   ===================================================================== */
import * as THREE from './three.module.min.js';

const canvas = document.getElementById('world3d');
const mq = (q) => window.matchMedia(q).matches;
const REDUCED = mq('(prefers-reduced-motion: reduce)');
const SMALL = mq('(max-width: 768px)') || mq('(pointer: coarse)');
const FOG = 0x0a0420;
const FLOOR_Y = -4.1;
const Z_NEAR = 12, Z_FAR = -128;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
// Seeded random: the timeline looks the same on every visit
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

let renderer;
try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
    document.documentElement.classList.remove('three-d'); // back to the flat background
}
if (renderer) start();

function start() {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(FOG, 14, 62);
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 160);

    /* ---------- Sky: a nebula, painted once into a cube map ---------- */
    {
        const sky = new THREE.Scene();
        sky.add(new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), new THREE.ShaderMaterial({
            side: THREE.BackSide,
            uniforms: { fog: { value: new THREE.Color(FOG) } },
            vertexShader: 'varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
            fragmentShader: `
                varying vec3 d; uniform vec3 fog;
                float h(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
                float n(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
                    return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                               mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
                float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
                void main(){
                    vec3 p=normalize(d);
                    float w=fbm(p*2.2+fbm(p*3.)*1.6);
                    float c=smoothstep(.42,.85,w);
                    vec3 col=mix(vec3(.012,.006,.035),vec3(.19,.045,.42),c);
                    col+=vec3(.03,.22,.42)*smoothstep(.58,.95,fbm(p*2.8+4.))*.75;
                    col+=vec3(.5,.1,.38)*pow(c,3.)*.4;
                    // melt into the fog color at the horizon so the timeline fades into the sky
                    col=mix(fog,col,smoothstep(-.02,.34,p.y));
                    gl_FragColor=vec4(col,1.);
                }`
        })));
        const rt = new THREE.WebGLCubeRenderTarget(SMALL ? 512 : 1024, { type: THREE.HalfFloatType, generateMipmaps: false });
        new THREE.CubeCamera(0.1, 20, rt).update(renderer, sky);
        scene.background = rt.texture;
    }

    /* ---------- Reflections: a small studio of colored light panels ---------- */
    {
        const studio = new THREE.Scene();
        studio.background = new THREE.Color(0x07030f);
        const panel = (color, power, w, h, x, y, z) => {
            const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
                new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
            m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m);
        };
        panel(0xffffff, 9, 5, 1.2, 0, 7, 2);
        panel(0xa855f7, 8, 3, 7, -8, 1, 1);
        panel(0x22b8ff, 7, 3, 7, 8, 1, 0);
        panel(0xf5a524, 6, 6, 1, 0, -4, 7);
        panel(0xd946ef, 4, 6, 3, 2, 3, -8);
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(studio, 0.03).texture;
        pmrem.dispose();
    }

    scene.add(new THREE.HemisphereLight(0x8b5cf6, 0x120624, 0.7));
    const key = new THREE.DirectionalLight(0xe9d5ff, 1.3);
    key.position.set(-4, 9, 5);
    scene.add(key);
    const cursorLight = new THREE.PointLight(0x7dd3fc, 55, 18, 1.8);
    scene.add(cursorLight);

    /* ---------- Shapes ---------- */
    function roundedPoly(points, r) {
        const s = new THREE.Shape(), n = points.length;
        for (let i = 0; i < n; i++) {
            const p = new THREE.Vector2(...points[i]);
            const a = new THREE.Vector2(...points[(i + n - 1) % n]).sub(p).setLength(r).add(p);
            const b = new THREE.Vector2(...points[(i + 1) % n]).sub(p).setLength(r).add(p);
            if (i) s.lineTo(a.x, a.y); else s.moveTo(a.x, a.y);
            s.quadraticCurveTo(p.x, p.y, b.x, b.y);
        }
        s.closePath();
        return s;
    }
    const rect = (w, h, r) => roundedPoly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], r);
    const extrude = (shape, depth, bevel, seg = 5) => {
        const g = new THREE.ExtrudeGeometry(shape, { depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: seg, curveSegments: 20 });
        g.center();
        return g;
    };
    const chrome = (color, o = {}) => new THREE.MeshPhysicalMaterial({
        color, metalness: 0.85, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12,
        iridescence: 0.7, iridescenceIOR: 1.6, ...o
    });
    const glow = (color, power = 2.2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) });

    const glowTex = (() => {
        const c = document.createElement('canvas'); c.width = c.height = 128;
        const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g; x.fillRect(0, 0, 128, 128);
        return new THREE.CanvasTexture(c);
    })();
    const halo = (color, size, opacity) => {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, opacity, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
        s.scale.setScalar(size);
        return s;
    };

    /* ---------- The timeline: clips on tracks ---------- */
    const LANES = SMALL ? 5 : 9, LANE_W = 2.35;
    const AUDIO = SMALL ? [3] : [2, 7];
    const laneX = (l) => (l - (LANES - 1) / 2) * LANE_W;
    const palette = [0x7c3aed, 0x7c3aed, 0x9333ea, 0x4f46e5, 0x0ea5e9, 0xc026d3, 0xf59e0b].map((c) => new THREE.Color(c));
    const clips = [];
    for (let l = 0; l < LANES; l++) {
        if (AUDIO.includes(l)) continue;
        let z = Z_NEAR - rnd() * 4;
        while (z > Z_FAR) {
            const len = 1.8 + rnd() * rnd() * 8;
            if (rnd() > 0.14) {
                clips.push({ x: laneX(l), z: z - len / 2, len, h: 0.3 + rnd() * 0.35, lift: 0, heat: 0, color: palette[Math.floor(rnd() * palette.length)] });
            }
            z -= len + 0.16;
        }
    }
    const clipMesh = new THREE.InstancedMesh(
        extrude(rect(0.94, 0.8, 0.12), 0.94, 0.03, 2),
        new THREE.MeshStandardMaterial({ metalness: 0.3, roughness: 0.42, envMapIntensity: 0.32 }), clips.length);
    clipMesh.frustumCulled = false;
    scene.add(clipMesh);

    /* Audio tracks: waveforms that keep playing (animated on the GPU) */
    const wave = { value: 0 }, playZ = { value: 0 };
    {
        const step = 0.42, per = Math.floor((Z_NEAR - Z_FAR) / step), tracks = AUDIO;
        const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        mat.onBeforeCompile = (s) => {
            s.uniforms.uT = wave; s.uniforms.uP = playZ;
            s.vertexShader = 'uniform float uT; uniform float uP; varying float vHot;\n' + s.vertexShader.replace('#include <begin_vertex>', `
                vec3 transformed = position;
                float iz = instanceMatrix[3].z, ix = instanceMatrix[3].x;
                float a = abs(sin(iz*1.7+ix))*.55 + abs(sin(iz*4.3-ix*2.))*.45;
                vHot = exp(-abs(iz-uP)*.55);
                a *= .35 + .65*abs(sin(iz*.35)) ;
                transformed.y *= .12 + a*(1.1 + vHot*1.3*abs(sin(uT*7.+iz*3.)));`);
            s.fragmentShader = 'varying float vHot;\n' + s.fragmentShader.replace('#include <color_fragment>',
                'diffuseColor.rgb = mix(vec3(.015,.17,.3), vec3(.12,.95,1.5), vHot);');
        };
        const bars = new THREE.InstancedMesh(new THREE.BoxGeometry(1.15, 1, 0.1), mat, per * tracks.length);
        const m = new THREE.Matrix4();
        tracks.forEach((t, k) => { for (let i = 0; i < per; i++) bars.setMatrixAt(k * per + i, m.makeTranslation(laneX(t), FLOOR_Y + 0.1, Z_NEAR - i * step)); });
        bars.frustumCulled = false;
        scene.add(bars);
    }

    /* The playhead travels with you */
    const playhead = new THREE.Group();
    {
        const w = LANES * LANE_W + 1;
        const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, 0.05), glow(0xffa51f, 1.6));
        const curtain = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.5), new THREE.ShaderMaterial({
            transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
            vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
            fragmentShader: 'varying vec2 u; void main(){ gl_FragColor=vec4(1.,.62,.12, pow(1.-u.y,3.)*.38*smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x)); }'
        }));
        curtain.position.y = 0.75;
        playhead.add(bar, curtain);
        playhead.position.y = FLOOR_Y + 0.75;
        scene.add(playhead);
    }

    /* ---------- Objects along the way ---------- */
    const items = []; // {o, x, y, z, s, spin, push}
    const place = (o, x, y, z, s = 1, opts = {}) => { scene.add(o); items.push({ o, x, y, z, s, vx: 0, vy: 0, rx: 0, ry: 0, base: opts.base || 0, sway: opts.sway ?? 0.35, phase: rnd() * 6 }); return o; };

    // Play button
    {
        const g = new THREE.Group();
        g.add(new THREE.Mesh(extrude(roundedPoly([[-1, -1.25], [1.35, 0], [-1, 1.25]], 0.42), 0.55, 0.16, 8), chrome(0x7c3aed)));
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.1, 20, 110), chrome(0xf5a524, { roughness: 0.14 }));
        const thin = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.018, 8, 120), glow(0x38bdf8));
        const back = halo(0x8b3dff, 10, 0.4); back.position.z = -2.4; g.add(ring, thin, back);
        g.userData.tick = (t) => { ring.rotation.y = Math.sin(t * 0.5) * 0.5; thin.rotation.set(t * 0.35, t * 0.5, 0); };
        place(g, -7.4, 1.9, -11.5, 1, { base: 0.42 });
    }
    // Camera lens
    {
        const g = new THREE.Group();
        const pts = [[0.95, -1.3], [1.32, -1.3], [1.36, -1.22], [1.36, -0.5], [1.52, -0.42], [1.52, 0.35], [1.62, 0.42], [1.62, 1.05], [1.56, 1.12], [1.36, 1.12], [1.22, 0.7], [0.9, 0.35]].map((p) => new THREE.Vector2(...p));
        const barrel = new THREE.Mesh(new THREE.LatheGeometry(pts, 80), chrome(0x1b1430, { iridescence: 0.2, roughness: 0.32 }));
        barrel.rotation.x = Math.PI / 2;
        const glass = new THREE.Mesh(new THREE.SphereGeometry(1.9, 48, 24, 0, Math.PI * 2, 0, 0.72), chrome(0x3b1d8f, { metalness: 1, roughness: 0.05, iridescence: 1 }));
        glass.rotation.x = Math.PI / 2; glass.position.z = -1.05;
        const gold = new THREE.Mesh(new THREE.TorusGeometry(1.57, 0.035, 12, 90), glow(0xffa51f, 1.7)); gold.position.z = 0.36;
        const grip = new THREE.InstancedMesh(new THREE.BoxGeometry(0.075, 0.07, 0.62), chrome(0x2c2348, { iridescence: 0 }), 44);
        const d = new THREE.Object3D();
        for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2; d.position.set(Math.cos(a) * 1.54, Math.sin(a) * 1.54, -0.04); d.rotation.z = a; d.updateMatrix(); grip.setMatrixAt(i, d.matrix); }
        const back = halo(0x1e9bff, 9, 0.3); back.position.z = -2.4; g.add(barrel, glass, gold, grip, back);
        g.userData.tick = (t) => { grip.rotation.z = t * 0.25; };
        place(g, 7.9, 2, -12, 1.05, { base: -0.5 });
    }
    // Project screens
    const loader = new THREE.TextureLoader();
    [['bento-art-uae.jpg', 1.79], ['bento-art-doctors.jpg', 1.78], ['bento-art-brands.jpg', 1], ['bento-art-films.jpg', 1], ['bento-art-media.jpg', 1], ['bento-art-creators.jpg', 0.5625]].forEach(([file, ar], i) => {
        const h = ar > 1.2 ? 2.7 : ar < 0.8 ? 4.4 : 3.4, w = h * ar, side = i % 2 ? 1 : -1;
        const g = new THREE.Group();
        g.add(new THREE.Mesh(extrude(rect(w + 0.2, h + 0.2, 0.22), 0.16, 0.05), chrome(side > 0 ? 0x5b21b6 : 0x0c6fa8)));
        const geo = new THREE.ShapeGeometry(rect(w, h, 0.16), 12), p = geo.attributes.position, uv = geo.attributes.uv;
        for (let k = 0; k < p.count; k++) uv.setXY(k, p.getX(k) / w + 0.5, p.getY(k) / h + 0.5);
        const mat = new THREE.MeshBasicMaterial({ color: 0x0b0620, toneMapped: false });
        loader.load('images and videos/' + file, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; mat.map = t; mat.color.set(0xffffff); mat.needsUpdate = true; });
        const screen = new THREE.Mesh(geo, mat); screen.position.z = 0.15;
        g.add(screen);
        place(g, side * (6.6 + (i % 3) * 0.7), 1.3 + (i % 3) * 0.75, -33 - i * 5.4, 1, { base: -side * 0.55 });
    });
    // Graph-editor curve with keyframes (easing)
    {
        const g = new THREE.Group();
        const pts = [[-9, -1.6], [-6, -1.5], [-3.4, 2.4], [0, 2.6], [3.2, 2.5], [5.6, -0.8], [9, -0.6]].map(([x, y], i) => new THREE.Vector3(x, y, Math.sin(i * 1.4) * 1.4));
        const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
        g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 160, 0.055, 10), glow(0x38bdf8, 1.9)));
        const kf = extrude(rect(0.6, 0.6, 0.08), 0.16, 0.06), gold = chrome(0xf5a524, { emissive: 0x7a3d00, emissiveIntensity: 0.6 });
        const keys = [0, 2, 3, 5, 6].map((i) => { const m = new THREE.Mesh(kf, gold); m.position.copy(pts[i]); m.rotation.z = Math.PI / 4; g.add(m); return m; });
        const runner = halo(0xffffff, 1.5, 0.95); g.add(runner);
        g.userData.tick = (t) => { keys.forEach((k, i) => { k.rotation.y = t * 0.9 + i; }); curve.getPointAt(smooth((t * 0.16) % 1), runner.position); };
        place(g, 0, 3.4, -80, 1, { sway: 0.15 });
    }
    // Film reel at the end of the timeline
    {
        const face = new THREE.Shape(); face.absarc(0, 0, 2.5, 0, Math.PI * 2);
        const hole = (x, y, r) => { const h = new THREE.Path(); h.absarc(x, y, r, 0, Math.PI * 2, true); face.holes.push(h); };
        hole(0, 0, 0.32); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; hole(Math.cos(a) * 1.45, Math.sin(a) * 1.45, 0.62); }
        const g = new THREE.Group(), reel = new THREE.Group(), geo = extrude(face, 0.12, 0.05);
        const a = new THREE.Mesh(geo, chrome(0x8b5cf6)), b = new THREE.Mesh(geo, chrome(0x8b5cf6)); a.position.z = 0.5; b.position.z = -0.5;
        const film = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.15, 0.8, 80, 1, true), chrome(0x140b2a, { side: THREE.DoubleSide })); film.rotation.x = Math.PI / 2;
        reel.add(a, b, film); const back = halo(0xf5a524, 11, 0.3); back.position.z = -2; g.add(reel, back);
        g.userData.tick = (t) => { reel.rotation.z = -t * 0.6; };
        place(g, 5.6, 2.2, -99, 1.15, { base: -0.55 });
    }
    // Loose keyframes drifting everywhere
    const drift = [];
    const driftMesh = new THREE.InstancedMesh(extrude(rect(0.42, 0.42, 0.06), 0.1, 0.04, 3), chrome(0xffffff, { roughness: 0.16 }), SMALL ? 26 : 60);
    {
        const cols = [0xf5a524, 0xa855f7, 0x38bdf8, 0xd946ef].map((c) => new THREE.Color(c));
        for (let i = 0; i < driftMesh.count; i++) {
            const side = rnd() > 0.5 ? 1 : -1;
            drift.push({ x: side * (2.5 + rnd() * 10), y: -1 + rnd() * 8, z: -5 - rnd() * 105, s: 0.4 + rnd() * 1.1, p: rnd() * 6, r: 0.3 + rnd() });
            driftMesh.setColorAt(i, cols[i % cols.length]);
        }
        driftMesh.frustumCulled = false;
        scene.add(driftMesh);
    }
    // Dust, for depth and speed
    {
        const n = SMALL ? 500 : 1400, pos = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { pos[i * 3] = (rnd() - 0.5) * 44; pos[i * 3 + 1] = FLOOR_Y + rnd() * 17; pos[i * 3 + 2] = 6 - rnd() * 125; }
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const dust = new THREE.Points(geo, new THREE.PointsMaterial({ map: glowTex, size: 0.13, color: 0xc4b5fd, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
        dust.frustumCulled = false;
        scene.add(dust);
    }

    /* ---------- Scroll → position on the timeline ---------- */
    // Each section of the home page has its own stop on the timeline
    const STOPS = [['.hero', 0], ['#showreel-section', -9], ['#stats-counter-strip', -17], ['.bento-grid-container', -40], ['#testimonialsSlider', -66], ['footer', -86]];
    let marks = [], maxScroll = 1;
    function measure() {
        maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
        marks = [];
        const home = document.getElementById('home-section');
        if (home && home.classList.contains('active')) {
            STOPS.forEach(([sel, z], i) => {
                const el = document.querySelector(sel); if (!el) return;
                const r = el.getBoundingClientRect();
                let y = i === 0 ? 0 : i === STOPS.length - 1 ? maxScroll : clamp(r.top + scrollY + r.height / 2 - innerHeight / 2, 0, maxScroll);
                const last = marks[marks.length - 1];
                if (last && y <= last[0]) y = last[0] + 1;
                marks.push([y, z]);
            });
        } else marks = [[0, -20], [maxScroll, -75]];
    }
    function targetZ() {
        const y = scrollY;
        for (let i = 1; i < marks.length; i++) {
            if (y <= marks[i][0]) return lerp(marks[i - 1][1], marks[i][1], clamp((y - marks[i - 1][0]) / (marks[i][0] - marks[i - 1][0])));
        }
        return marks.length ? marks[marks.length - 1][1] : 0;
    }

    let spread = 1, small = 1;
    function resize() {
        const w = innerWidth, h = innerHeight;
        renderer.setPixelRatio(Math.min(devicePixelRatio || 1, quality));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.fov = w < h ? 68 : 55;
        camera.updateProjectionMatrix();
        spread = clamp(camera.aspect / 1.75, 0.34, 1.12);
        small = clamp(0.35 + spread * 0.65, 0.5, 1);
        measure();
    }

    /* ---------- Pointer ---------- */
    const mouse = new THREE.Vector2(0, 0), m = new THREE.Vector2(0, 0);
    let pointerOn = false;
    const onMove = (e) => { pointerOn = true; mouse.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); };
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerdown', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { pointerOn = false; mouse.set(0, 0); });

    /* ---------- Frame ---------- */
    const BEST = Math.min(devicePixelRatio || 1, SMALL ? 1.25 : 1.5), times = [];
    let quality = BEST, z = 0, speed = 0, last = 0, good = 0, half = false, flip = false, t = 0;
    const ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(FLOOR_Y + 0.4)), hit = new THREE.Vector3(0, FLOOR_Y, -999);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler(), C = new THREE.Color(), V = new THREE.Vector3();
    const NOROT = new THREE.Quaternion();
    const covered = () => document.body.classList.contains('v3-modal-open') || document.body.classList.contains('v3-overlay-open') || document.querySelector('#uaeCinemaModal.active');

    function draw(dt) {
        const k = REDUCED ? 1 : 1 - Math.exp(-dt * 4.2);
        const nz = lerp(z, targetZ(), k);
        speed = lerp(speed, (nz - z) / Math.max(dt, 0.001), 0.12); z = nz;
        m.lerp(REDUCED ? V2ZERO : mouse, 1 - Math.exp(-dt * 5));

        const wind = Math.sin(z * 0.07) * 1.3 * spread;
        camera.position.set(wind + m.x * 1.3, 1.15 + m.y * 0.8, z);
        camera.lookAt(wind * 0.6 + m.x * 2.3, (camera.aspect < 1 ? -1.7 : 0.75) + m.y * 1.5, z - 13); // phones look down more, so the timeline fills the tall screen
        camera.rotateZ(-m.x * 0.035 + clamp(speed * 0.0022, -0.07, 0.07));
        const fov = (camera.aspect < 1 ? 68 : 55) + clamp(Math.abs(speed) * 0.35, 0, 11); // speed rush
        if (Math.abs(fov - camera.fov) > 0.05) { camera.fov = fov; camera.updateProjectionMatrix(); }
        camera.updateMatrixWorld();

        // where the pointer touches the timeline
        ray.setFromCamera(m, camera);
        if (pointerOn && ray.ray.intersectPlane(ground, V) && V.distanceTo(camera.position) < 42) hit.copy(V);
        else if (!pointerOn) hit.set(0, FLOOR_Y, z - 999);
        ray.ray.at(7.5, cursorLight.position);

        // clips: rise under the pointer, light up as the playhead crosses them
        const pz = z - 8.5;
        playZ.value = pz; wave.value = t;
        playhead.position.z = pz;
        for (let i = 0; i < clips.length; i++) {
            const c = clips[i];
            const dx = c.x - hit.x, dz = Math.max(0, Math.abs(c.z - hit.z) - c.len / 2);
            const near = Math.exp(-(dx * dx + dz * dz) * 0.13);
            const on = Math.abs(c.z - pz) < c.len / 2 ? 1 : 0;
            c.lift = lerp(c.lift, near * 1.5 + on * 0.22, 1 - Math.exp(-dt * 7));
            c.heat = lerp(c.heat, Math.max(on, near * 0.7), 1 - Math.exp(-dt * (on ? 14 : 2.6)));
            P.set(c.x, FLOOR_Y + c.lift, c.z); S.set(LANE_W - 0.2, c.h * 2, c.len);
            clipMesh.setMatrixAt(i, M.compose(P, NOROT, S));
            clipMesh.setColorAt(i, C.copy(c.color).multiplyScalar(0.42 + c.heat * 1.25));
        }
        clipMesh.instanceMatrix.needsUpdate = true; clipMesh.instanceColor.needsUpdate = true;

        // objects: float, face the pointer, and get pushed away when it is over them
        for (const it of items) {
            const vis = it.z < z + 4 && it.z > z - 64; it.o.visible = vis; if (!vis) continue;
            const x = it.x * spread, y = it.y + (camera.aspect < 1 ? 1.3 : 0) + Math.sin(t * 0.7 + it.phase) * 0.18;
            V.set(x, y, it.z).project(camera);
            const px = V.x - m.x, py = V.y - m.y, d = Math.hypot(px * camera.aspect, py);
            const push = pointerOn && !REDUCED ? Math.exp(-d * d * 3.5) : 0;
            it.vx = lerp(it.vx, px / (d + 0.12) * push * 1.1, 0.07); it.vy = lerp(it.vy, py / (d + 0.12) * push * 0.8, 0.07);
            it.ry = lerp(it.ry, it.base + Math.sin(t * 0.5 + it.phase) * it.sway * 0.45 - px * 0.55, 0.06);
            it.rx = lerp(it.rx, Math.cos(t * 0.45 + it.phase) * it.sway * 0.25 + py * 0.45, 0.06);
            it.o.position.set(x + it.vx, y + it.vy, it.z);
            it.o.rotation.set(it.rx, it.ry, 0);
            it.o.scale.setScalar(it.s * small * (1 + push * 0.07));
            if (it.o.userData.tick) it.o.userData.tick(t);
        }
        for (let i = 0; i < drift.length; i++) {
            const d = drift[i];
            E.set(t * 0.3 * d.r + d.p, t * 0.7 * d.r, Math.PI / 4);
            P.set(d.x * Math.max(spread, 0.5), d.y + Math.sin(t * 0.6 + d.p) * 0.35, d.z); S.setScalar(d.s * small);
            driftMesh.setMatrixAt(i, M.compose(P, Q.setFromEuler(E), S));
        }
        driftMesh.instanceMatrix.needsUpdate = true;
        renderer.render(scene, camera);
    }
    const V2ZERO = new THREE.Vector2();

    function loop(now) {
        requestAnimationFrame(loop);
        if (document.hidden || covered()) { last = 0; return; } // nothing to see: rest the GPU
        if (half && (flip = !flip)) return;
        const raw = last ? now - last : 16; last = now;
        const dt = Math.min(raw, 60) / 1000;
        if (!REDUCED) t += dt;
        draw(dt);
        // Slow machine: lower the resolution first, then the frame rate; go back up
        // once it is fast again. The median ignores one-off stalls (tab covered, video loading).
        if (raw < 120) times.push(raw);
        if (times.length === 60) {
            const mid = times.sort((a, b) => a - b)[30]; times.length = 0;
            if (mid > 24 && !half) {
                good = 0;
                if (quality > 0.85) { quality = Math.max(0.85, quality - 0.25); resize(); } else if (mid > 34) half = true;
            } else if (mid < 18 && ++good >= 4 && quality < BEST) { good = -12; quality = Math.min(BEST, quality + 0.25); resize(); }
        }
    }

    let rt = 0, lw = innerWidth, lh = innerHeight;
    addEventListener('resize', () => {
        clearTimeout(rt);
        rt = setTimeout(() => { // ignore a phone's address bar sliding in and out
            if (innerWidth === lw && SMALL && Math.abs(innerHeight - lh) < 140) { measure(); return; }
            lw = innerWidth; lh = innerHeight; resize();
        }, 120);
    });
    new ResizeObserver(() => measure()).observe(document.body);
    document.querySelectorAll('.page-section').forEach((s) => new MutationObserver(() => { measure(); }).observe(s, { attributes: true, attributeFilter: ['class'] }));

    resize();
    z = targetZ() + (REDUCED ? 0 : 7); // short fly-in when the page opens
    draw(0.016);
    canvas.classList.add('ready');
    requestAnimationFrame(loop);
    window.world3d = { bench: (n = 60) => { const gl = renderer.getContext(), px = new Uint8Array(4), a = performance.now(); for (let i = 0; i < n; i++) draw(0.016); const cpu = performance.now() - a; gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return { jsMs: +(cpu / n).toFixed(2), totalMs: +((performance.now() - a) / n).toFixed(2), size: [canvas.width, canvas.height] }; }, info: () => ({ z, quality, half, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, clips: clips.length }) };
}
