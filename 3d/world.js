/* =====================================================================
   3D EXPERIMENT — the page is a flight over a video-editing timeline.
   Scrolling moves the camera (and the playhead) along the timeline; the
   mouse steers the camera, lights the scene and lifts the clips under it.
   ===================================================================== */
import * as THREE from './three.module.min.js';

const stage = window.stage3d;
const canvas = document.getElementById('world3d');
const mq = (q) => window.matchMedia(q).matches;
const SMALL = mq('(max-width: 768px)') || mq('(pointer: coarse)');
const FOG = 0x0a0420;
const FLOOR_Y = -4.1;
const Z_NEAR = 12, Z_FAR = -(stage.D0 + stage.GAP * (stage.count - 1) + 62);

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
// Seeded random: the timeline looks the same on every visit
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

let renderer;
try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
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
    const extrude = (shape, depth, bevel, seg = 5, curve = 20) => {
        const g = new THREE.ExtrudeGeometry(shape, { depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: seg, curveSegments: curve });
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
    const ground = new THREE.Group(); scene.add(ground);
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
        extrude(rect(0.94, 0.8, 0.12), 0.94, 0.03, 1, 3),
        new THREE.MeshStandardMaterial({ metalness: 0.3, roughness: 0.42, envMapIntensity: 0.32 }), clips.length);
    clipMesh.frustumCulled = false;
    ground.add(clipMesh);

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
        ground.add(bars);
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
        ground.add(playhead);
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
        place(g, -11.6, 4.4, -16, 1, { base: 0.42 });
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
        place(g, 12, 3.6, -16.5, 1.05, { base: -0.5 });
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
        place(g, side * (i < 2 ? 18 : 10.5), (i < 2 ? 4.5 : 2) + (i % 3) * 0.8, [-22, -29, -52, -76, -127, -133][i], 1, { base: -side * 0.55 });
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
        place(g, 3, 4.6, -154, 1.15, { sway: 0.15 });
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
        place(g, 8.2, 2.6, -171, 1.1, { base: -0.55 });
    }
    // Loose keyframes drifting everywhere
    const drift = [];
    const driftMesh = new THREE.InstancedMesh(extrude(rect(0.42, 0.42, 0.06), 0.1, 0.04, 3), chrome(0xffffff, { roughness: 0.16 }), SMALL ? 34 : 80);
    {
        const cols = [0xf5a524, 0xa855f7, 0x38bdf8, 0xd946ef].map((c) => new THREE.Color(c));
        for (let i = 0; i < driftMesh.count; i++) {
            const side = rnd() > 0.5 ? 1 : -1;
            drift.push({ x: side * (2.5 + rnd() * 10), y: -1 + rnd() * 8, z: -5 - rnd() * 176, s: 0.4 + rnd() * 1.1, p: rnd() * 6, r: 0.3 + rnd() });
            // nothing floats between the visitor and something they are reading
            const d = drift[i], n = Math.round((-d.z - stage.D0) / stage.GAP), front = d.z + stage.D0 + n * stage.GAP;
            if (n > 0 && front > -3 && Math.abs(d.x) < 11) d.x += side * 9;
            driftMesh.setColorAt(i, cols[i % cols.length]);
        }
        driftMesh.frustumCulled = false;
        scene.add(driftMesh);
    }
    // Dust, for depth and speed
    {
        const n = SMALL ? 700 : 1800, pos = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { pos[i * 3] = (rnd() - 0.5) * 44; pos[i * 3 + 1] = FLOOR_Y + rnd() * 17; pos[i * 3 + 2] = 6 - rnd() * 185; }
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const dust = new THREE.Points(geo, new THREE.PointsMaterial({ map: glowTex, size: 0.13, color: 0xc4b5fd, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
        dust.frustumCulled = false;
        scene.add(dust);
    }

    /* ---------- Bodies of the page's own elements ---------- */
    // A window in the picture: the real page element behind the canvas shows through it, faded by the fog
    const windowMat = new THREE.ShaderMaterial({
        uniforms: { fogC: { value: new THREE.Color(FOG).convertLinearToSRGB() } }, blending: THREE.NoBlending, side: THREE.FrontSide,
        vertexShader: 'varying float d; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); d=-p.z; gl_Position=projectionMatrix*p; }',
        fragmentShader: 'uniform vec3 fogC; varying float d; void main(){ float f=smoothstep(16.,56.,d); gl_FragColor=vec4(fogC*f,f); }'
    });
    const TOWER = [0xf08a12, 0x7c3aed, 0x0ea5e9];
    const thick = (w, h, r, depth, bevel) => { // front face at z = 0, body behind it
        const g = new THREE.ExtrudeGeometry(rect(w - bevel * 2, h - bevel * 2, Math.max(1, Math.min(r, Math.min(w, h) / 2 - bevel - 0.5))), { depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 10 });
        g.translate(0, 0, -depth - bevel); return g;
    };
    function build(b) {
        const g = b.g || (b.g = new THREE.Group()); g.matrixAutoUpdate = false;
        g.traverse((o) => { if (o.geometry && o !== g) o.geometry.dispose(); }); g.clear();
        const { w, h, r } = b, u = 1 / b.s.s, add = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
        if (w < 2 || h < 2) return;
        const down = Math.max(0, (b.s.Y - b.y * b.s.s - h / 2 * b.s.s - FLOOR_Y) * u); // from its lower edge to the timeline
        if (!b.solid) {
            b.mat = b.mat || chrome(b.el.matches('.bento-card') ? 0x3b1d8f : 0x24124d, { roughness: 0.3, transparent: true });
            add(thick(w, h, r, 0.34 * u, 0.05 * u), b.mat, 0, 0, -1);
            return;
        }
        add(new THREE.ShapeGeometry(rect(w, h, Math.max(1, Math.min(r, h / 2 - 0.5, w / 2 - 0.5))), 14), windowMat);
        if (b.kind === 'tower') { // a clip standing on its end, rooted in the timeline
            b.mat = b.mat || chrome(TOWER[b.n % 3], { metalness: 0.45, roughness: 0.28, emissive: TOWER[b.n % 3], emissiveIntensity: 0.22 });
            const rim = 0.13 * u, full = h + rim * 2 + down + 0.6 * u;
            add(thick(w + rim * 2, full, r + rim, 1.5 * u, 0.09 * u), b.mat, 0, -(full - h) / 2 + rim, -1);
        } else if (b.kind === 'screen' || b.kind === 'wall') {
            b.mat = b.mat || chrome(0x1b1236, { roughness: 0.25 });
            const rim = 0.2 * u;
            add(thick(w + rim * 2, h + rim * 2, r + rim, 0.42 * u, 0.09 * u), b.mat, 0, 0, -1);
            const line = add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rect(w + rim * 1.05, h + rim * 1.05, r + rim * 0.5).getPoints(8).map((p) => new THREE.Vector3(p.x, p.y, 0)), true, 'catmullrom', 0), 220, 0.022 * u, 6, true), glow(b.kind === 'wall' ? 0x38bdf8 : 0xb067ff, 1.9), 0, 0, 0.5);
            line.renderOrder = 1;
            // stand
            const leg = Math.max(down + 0.5 * u, 0.6 * u), lx = w * 0.3;
            for (const sx of [-1, 1]) {
                add(new THREE.CylinderGeometry(0.13 * u, 0.13 * u, leg, 18), b.mat, sx * lx, -h / 2 - leg / 2, -0.3 * u);
                add(new THREE.CylinderGeometry(0.62 * u, 0.72 * u, 0.16 * u, 28), b.mat, sx * lx, -h / 2 - down + 0.55 * u, -0.3 * u);
            }
            const back = halo(b.kind === 'wall' ? 0x1e9bff : 0x8b3dff, 1, 0.42); back.scale.set(w * 1.7, h * 2, 1); back.position.z = -1.2 * u; g.add(back);
        } else add(thick(w + 0.12 * u, h + 0.12 * u, r + 0.06 * u, 0.2 * u, 0.04 * u), b.mat = b.mat || chrome(0x3b1d8f, { roughness: 0.3 }), 0, 0, -1);
        g.traverse((o) => { o.frustumCulled = false; });
    }
    let built = -1; const A4 = new THREE.Matrix4(), B4 = new THREE.Matrix4(), EU = new THREE.Euler(), RAD = Math.PI / 180;
    function syncBodies() {
        if (built !== stage.version) {
            built = stage.version;
            for (const b of stage.bodies) {
                const sign = [b.w, b.h, b.r, b.y, b.s.s, b.s.Y].map((n) => n.toFixed(4)).join();
                if (sign !== b.sign) { b.sign = sign; build(b); scene.add(b.g); }
            }
        }
        const home = document.documentElement.classList.contains('home3d');
        for (const b of stage.bodies) {
            const s = b.s, ops = b.u ? b.u.ops : b.ops, a = b.solid ? 1 : b.u ? s.alpha : b.alpha;
            const vis = b.g.visible = !!(home && s.shown && ops && ops.length && a > 0.03);
            if (!vis) continue;
            if (!b.solid && b.mat) b.mat.opacity = a;
            // same chain of moves as the CSS transform (page y points down, world y up)
            A4.makeRotationFromEuler(EU.set(s.Pitch, s.Yaw, 0, 'YXZ')).setPosition(s.X, s.Y, s.z).multiply(B4.makeScale(s.s, s.s, s.s)).multiply(B4.makeTranslation(b.x, -b.y, 0));
            for (const o of ops) A4.multiply(o[0] === 't' ? B4.makeTranslation(o[1], -o[2], o[3]) : B4.makeRotationFromEuler(EU.set(-o[1] * RAD, o[2] * RAD, -o[3] * RAD, 'XYZ')));
            b.g.matrix.copy(A4); b.g.matrixWorldNeedsUpdate = true;
        }
    }

    /* ---------- Frame: camera and pointer come from stage.js ---------- */
    const cam = stage.cam;
    const BEST = Math.min(devicePixelRatio || 1, SMALL ? 1.25 : 1.5), times = [];
    let quality = BEST, good = 0, t = 0, spread = 1, small = 1, push0 = 1;
    camera.rotation.order = 'YXZ';

    function resize() {
        const w = innerWidth, h = innerHeight;
        renderer.setPixelRatio(quality);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        spread = clamp(camera.aspect / 1.75, 0.34, 1.12);
        small = clamp(0.35 + spread * 0.65, 0.5, 1);
        push0 = camera.aspect < 1 ? 1.6 : 0;
    }

    const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(0, FLOOR_Y, -999), m = new THREE.Vector2();
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler(), C = new THREE.Color(), V = new THREE.Vector3();
    const NOROT = new THREE.Quaternion();

    function draw(dt) {
        t += dt;
        camera.position.set(cam.x, cam.y, cam.z);
        camera.rotation.set(cam.pitch, cam.yaw, cam.roll);
        camera.fov = cam.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
        const z = cam.z;
        ground.position.y = cam.elev; // tall sections lift the camera: the timeline comes along

        m.set(cam.mx, cam.my);
        ray.setFromCamera(m, camera);
        plane.constant = -(FLOOR_Y + 0.4 + cam.elev);
        if (cam.pointer && ray.ray.intersectPlane(plane, V) && V.distanceTo(camera.position) < 42) hit.copy(V); else hit.set(0, FLOOR_Y, 999);
        ray.ray.at(7.5, cursorLight.position);

        // clips: rise under the pointer, light up as the playhead crosses them
        const pz = z - 8.5;
        playZ.value = pz; wave.value = t; playhead.position.z = pz;
        for (let i = 0; i < clips.length; i++) {
            const c = clips[i];
            if (c.done && (c.z > z + 14 || c.z < z - 70)) continue;
            c.done = true;
            const dx = c.x - hit.x, dz = Math.max(0, Math.abs(c.z - hit.z) - c.len / 2);
            const near = Math.exp(-(dx * dx + dz * dz) * 0.13), on = Math.abs(c.z - pz) < c.len / 2 ? 1 : 0;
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
            const x = it.x * spread, y = it.y + push0 + Math.sin(t * 0.7 + it.phase) * 0.18;
            V.set(x, y, it.z).project(camera);
            const px = V.x - m.x, py = V.y - m.y, d = Math.hypot(px * camera.aspect, py);
            const push = cam.pointer ? Math.exp(-d * d * 3.5) : 0;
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
        syncBodies();
        renderer.render(scene, camera);
    }

    stage.onResize = resize;
    stage.onFrame = (dt, raw) => {
        draw(dt);
        // Slow machine: lower the resolution, and go back up once it is fast again.
        // The median ignores one-off stalls (tab covered, video loading).
        if (raw < 120) times.push(raw);
        if (times.length === 60) {
            const mid = times.sort((a, b) => a - b)[30]; times.length = 0;
            if (mid > 24) { good = 0; if (quality > 0.75) { quality = Math.max(0.75, quality - 0.25); resize(); } }
            else if (mid < 18 && ++good >= 4 && quality < BEST) { good = -12; quality = Math.min(BEST, quality + 0.25); resize(); }
        }
    };
    resize(); draw(0.016);
    canvas.classList.add('ready');
    window.world3d = {
        bench: (n = 60) => { const gl = renderer.getContext(), px = new Uint8Array(4), a = performance.now(); for (let i = 0; i < n; i++) draw(0.016); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return +((performance.now() - a) / n).toFixed(2); },
        info: () => ({ quality, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, clips: clips.length })
    };
}
