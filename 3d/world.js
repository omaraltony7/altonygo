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
// One color family for the whole world, taken from the showreel: near-black violet, lit by a
// violet accent that drifts a little toward blue and back from stop to stop.
const FOG = 0x07040f, INK = 0x3f2c5e, ACCENT = 0xa050ff;
const MOOD = [0xa050ff, 0x9058ff, 0x7474ff, 0x8866ff, 0xa050ff, 0xb24eff, 0x9058ff];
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
    scene.fog = new THREE.Fog(FOG, 11, 40);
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
                    vec3 col=mix(vec3(.0055,.0028,.014),vec3(.034,.015,.078),c);
                    // one soft light, far ahead
                    col+=vec3(.085,.036,.21)*exp(-(p.x*p.x*2.6+pow(p.y-.16,2.)*9.))*step(p.z,0.)*(.35+.65*w);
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
        panel(0xf3efff, 8, 6, 1, 0, 7, 2);      // long softbox above
        panel(0xcfa8ff, 4.5, 1.4, 7, -8, 1, 1);   // two slim strips at the sides
        panel(0xb4c2ff, 3.6, 1.4, 7, 8, 1, 0);
        panel(0xd2b8ff, 0.55, 9, 3, 0, 2, -8);   // faint glow ahead: gives the satin floor its sheen
        panel(0xd9d0ff, 0.5, 7, 4, 0, 1, 9);    // and one behind the visitor, so dark objects keep their shape
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(studio, 0.03).texture;
        pmrem.dispose();
    }

    const mood = new THREE.Color(MOOD[0]), moodTo = new THREE.Color(), accents = []; // everything lit in the accent color
    const hemi = new THREE.HemisphereLight(ACCENT, 0x05030c, 0.55); scene.add(hemi);
    const key = new THREE.DirectionalLight(0xe6deff, 0.95);
    key.position.set(-4, 9, 5);
    scene.add(key);
    const cursorLight = new THREE.PointLight(0xb9a2ff, 24, 16, 1.8);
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
    const follow = (mat, color, power) => { if (color === ACCENT) accents.push([mat.color, power]); return mat; };
    const chrome = (color, o = {}) => follow(new THREE.MeshPhysicalMaterial({
        color, metalness: 0.85, roughness: 0.26, clearcoat: 1, clearcoatRoughness: 0.16, ...o
    }), color, 1);
    const lit = new Map(); // shared, so rebuilding on resize adds nothing
    const glow = (color, power = 2.2) => {
        const k = color + '/' + power;
        if (!lit.has(k)) lit.set(k, follow(new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) }), color, power));
        return lit.get(k);
    };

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
    const LANES = SMALL ? 3 : 5, LANE_W = 2.5; // a few calm tracks
    const AUDIO = SMALL ? [2] : [3];
    const laneX = (l) => (l - (LANES - 1) / 2) * LANE_W;
    const palette = [0x4a2a70, 0x55317f, 0x3f2460, 0x5f3a8c].map((c) => new THREE.Color(c)), hot = new THREE.Color(0xa468ff);
    const clips = [];
    for (let l = 0; l < LANES; l++) {
        if (AUDIO.includes(l)) continue;
        let z = Z_NEAR - rnd() * 4;
        while (z > Z_FAR) {
            const len = 4.5 + rnd() * 11; // long, calm clips
            if (rnd() > 0.1) {
                clips.push({ x: laneX(l), z: z - len / 2, len, h: 0.17 + rnd() * 0.06, lift: 0, heat: 0, color: palette[Math.floor(rnd() * palette.length)] });
            }
            z -= len + 0.16;
        }
    }
    const clipMesh = new THREE.InstancedMesh(
        extrude(rect(0.94, 0.8, 0.12), 0.94, 0.03, 1, 3),
        new THREE.MeshStandardMaterial({ metalness: 0.7, roughness: 0.3, envMapIntensity: 0.62 }), clips.length);
    clipMesh.frustumCulled = false;
    ground.add(clipMesh);
    // dark glossy table the tracks lie on
    const table = new THREE.Mesh(new THREE.PlaneGeometry(120, Z_NEAR - Z_FAR + 60), new THREE.MeshStandardMaterial({ color: 0x0d0918, metalness: 0.6, roughness: 0.42, envMapIntensity: 0.35 }));
    table.rotation.x = -Math.PI / 2; table.position.set(0, FLOOR_Y - 0.12, (Z_NEAR + Z_FAR) / 2); ground.add(table);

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
                transformed.y *= .05 + a*(.34 + vHot*.16*sin(uT*1.4+iz*1.3));`);
            s.fragmentShader = 'varying float vHot;\n' + s.fragmentShader.replace('#include <color_fragment>',
                'diffuseColor.rgb = mix(vec3(.035,.026,.075), vec3(.26,.16,.72), vHot*vHot);');
        };
        const bars = new THREE.InstancedMesh(new THREE.BoxGeometry(0.26, 1, 0.05), mat, per * tracks.length);
        const m = new THREE.Matrix4();
        tracks.forEach((t, k) => { for (let i = 0; i < per; i++) bars.setMatrixAt(k * per + i, m.makeTranslation(laneX(t), FLOOR_Y + 0.1, Z_NEAR - i * step)); });
        bars.frustumCulled = false;
        ground.add(bars);
    }

    /* The playhead travels with you */
    const playhead = new THREE.Group();
    let bar, head, w0 = 1, headX = 1;
    {
        // like an editor's playhead: a handle at one end and a fine line of light that always
        // lies level in the picture, whatever way the camera looks
        const w = LANES * LANE_W + 1.5;
        bar = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.034), new THREE.ShaderMaterial({
            transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color(ACCENT) } },
            vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
            fragmentShader: 'varying vec2 u; uniform vec3 c; void main(){ gl_FragColor=vec4(mix(c,vec3(1.),.45)*1.5, smoothstep(1.,.45,u.x)); }'
        }));
        accents.push([bar.material.uniforms.c.value, 1]);
        head = new THREE.Mesh(extrude(roundedPoly([[-0.3, -0.2], [0.1, -0.2], [0.34, 0], [0.1, 0.2], [-0.3, 0.2]], 0.05), 0.07, 0.03, 4), chrome(ACCENT, { metalness: 0.3, roughness: 0.25, emissive: 0x7a38ff, emissiveIntensity: 0.7 }));
        w0 = w; headX = w / 2 + 0.3;
        const curtain = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.5), new THREE.ShaderMaterial({
            transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
            vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
            fragmentShader: 'varying vec2 u; void main(){ gl_FragColor=vec4(.50,.30,1., pow(1.-u.y,3.)*.09*smoothstep(0.,.12,u.x)*smoothstep(1.,.5,u.x)); }'
        }));
        curtain.position.y = 0.75;
        playhead.add(bar, head, curtain);
        playhead.position.y = FLOOR_Y + 0.45;
        ground.add(playhead);
    }

    /* ---------- Objects along the way ---------- */
    const items = []; // {o, x, y, z, s, spin, push}
    const place = (o, x, y, z, s = 1, opts = {}) => { scene.add(o); items.push({ o, x, y, z, s, vx: 0, vy: 0, rx: 0, ry: 0, base: opts.base || 0, tall: opts.tall, sway: opts.sway ?? 0.35, phase: rnd() * 6 }); return o; };

    // The three apps, as thick glossy tiles. Drawn here, so they stay sharp at any size
    {
        const face = (paint) => { const c = document.createElement('canvas'); c.width = c.height = 512; paint(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
        const adobe = (letters) => face((x) => {
            x.fillStyle = '#00005b'; x.fillRect(0, 0, 512, 512);
            x.fillStyle = '#9999ff'; x.font = '700 262px "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText(letters, 256, 348);
        });
        const resolve = face((x) => {
            const bg = x.createLinearGradient(0, 0, 0, 512); bg.addColorStop(0, '#26313f'); bg.addColorStop(1, '#121922'); x.fillStyle = bg; x.fillRect(0, 0, 512, 512);
            [[0, '#4fd2e6', '#1f7fd0'], [Math.PI * 2 / 3, '#ff9a3c', '#e0313c'], [Math.PI * 4 / 3, '#5fce5a', '#f3dc3a']].forEach(([a, c1, c2]) => { // three petals meeting in the middle
                x.save(); x.translate(256, 268); x.rotate(a);
                const g = x.createLinearGradient(-70, -170, 70, -40); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g;
                x.beginPath(); x.moveTo(0, -14); x.bezierCurveTo(-28, -52, -76, -66, -76, -116); x.arc(0, -116, 76, Math.PI, 0); x.bezierCurveTo(76, -66, 28, -52, 0, -14); x.fill(); x.restore();
            });
        });
        const S = 2.1, body = extrude(rect(S, S, 0.46), 0.26, 0.09, 6), geo = new THREE.ShapeGeometry(rect(S, S, 0.46), 16), p = geo.attributes.position, uv = geo.attributes.uv;
        for (let k = 0; k < p.count; k++) uv.setXY(k, p.getX(k) / S + 0.5, p.getY(k) / S + 0.5);
        const app = (map, edge, x, y, z, base, tall) => {
            const g = new THREE.Group();
            const front = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0.3, roughness: 0.35, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12 })); front.position.z = 0.225;
            g.add(new THREE.Mesh(body, chrome(edge, { metalness: 0.5, roughness: 0.28 })), front);
            place(g, x, y, z, 1, { base, sway: 0.3, tall });
        };
        app(adobe('Ae'), 0x2a2a9c, -9.6, 4.1, -13, 0.4, [-2.75, 5.2]);
        app(adobe('Pr'), 0x2a2a9c, 9.7, 4.7, -13, -0.4, [2.75, 5.4]);
        app(resolve, 0x33414f, -2.7, -1.7, -13, -0.3, [2.85, 2.2]);
    }
    // Closing scene: a graph editor. Keyframes on a curve, each with its bezier handles
    {
        const g = new THREE.Group();
        const keysAt = [[-11.4, -3.4], [-9.7, 1.5], [0, 3.5], [9.7, 1.5], [11.4, -3.4]].map(([x, y], i) => new THREE.Vector3(x, y, i % 2 ? 0.6 : 0));
        const slope = [[0.5, 1.7], [1.8, 2], [3.6, 0], [1.8, -2], [0.5, -1.7]].map(([x, y]) => new THREE.Vector3(x, y, 0));
        const path = new THREE.CurvePath();
        for (let i = 0; i < 4; i++) path.add(new THREE.CubicBezierCurve3(keysAt[i], keysAt[i].clone().add(slope[i]), keysAt[i + 1].clone().sub(slope[i + 1]), keysAt[i + 1]));
        g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path.getSpacedPoints(120)), 220, 0.03, 10), glow(ACCENT, 1.2)));
        const big = extrude(rect(0.95, 0.95, 0.12), 0.16, 0.07), metal = chrome(ACCENT, { metalness: 0.75, roughness: 0.22, emissive: 0x3a1290, emissiveIntensity: 0.5 });
        const stick = glow(0xcbb8ff, 0.7), knob = new THREE.SphereGeometry(0.13, 20, 14);
        const keys = keysAt.map((p, i) => {
            const k = new THREE.Mesh(big, metal); k.position.copy(p); k.rotation.z = Math.PI / 4; g.add(k);
            for (const side of [-1, 1]) {
                if ((i === 0 && side < 0) || (i === 4 && side > 0)) continue;
                const end = p.clone().addScaledVector(slope[i], side * 0.62);
                const dot = new THREE.Mesh(knob, stick); dot.position.copy(end); g.add(dot);
                const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, p.distanceTo(end), 8), stick);
                rod.position.copy(p).lerp(end, 0.5); rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.clone().sub(p).normalize()); g.add(rod);
            }
            return k;
        });
        const runner = halo(0xe6dcff, 0.9, 0.9); g.add(runner);
        g.userData.tick = (t) => { keys.forEach((k, i) => { k.rotation.y = Math.sin(t * 0.7 + i * 1.3) * 0.7; }); path.getPointAt(smooth((t * 0.12) % 1), runner.position); };
        place(g, 0, 2.1, -(stage.D0 + stage.GAP * 6 + 3), 1, { sway: 0.08 });
    }
    // Loose keyframes drifting everywhere
    const drift = [];
    const driftMesh = new THREE.InstancedMesh(extrude(rect(0.42, 0.42, 0.06), 0.1, 0.04, 3), chrome(0xffffff, { roughness: 0.16 }), SMALL ? 8 : 16);
    {
        const cols = [ACCENT, 0x2e2547, 0x2e2547].map((c) => new THREE.Color(c));
        for (let i = 0; i < driftMesh.count; i++) {
            const side = rnd() > 0.5 ? 1 : -1;
            drift.push({ x: side * (2.5 + rnd() * 10), y: -1 + rnd() * 8, z: -5 - rnd() * (stage.GAP * 6 + 20), s: 0.35 + rnd() * 0.5, p: rnd() * 6, r: 0.3 + rnd() });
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
        const dust = new THREE.Points(geo, new THREE.PointsMaterial({ map: glowTex, size: 0.09, color: 0xcdbcff, transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending }));
        dust.frustumCulled = false;
        scene.add(dust);
    }

    /* ---------- Bodies of the page's own elements ---------- */
    // A window in the picture: the real page element behind the canvas shows through it, faded by the fog
    const windowMat = new THREE.ShaderMaterial({
        uniforms: { fogC: { value: new THREE.Color(FOG) } }, blending: THREE.NoBlending, side: THREE.FrontSide,
        vertexShader: 'varying float d; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); d=-p.z; gl_Position=projectionMatrix*p; }',
        fragmentShader: 'uniform vec3 fogC; varying float d; void main(){ float f=smoothstep(12.,29.,d); gl_FragColor=vec4(fogC*f,f); }'
    });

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
            b.mat = b.mat || chrome(INK, { roughness: 0.3, transparent: true });
            add(thick(w, h, r, 0.08 * u, 0.025 * u), b.mat, 0, 0, -1);
            return;
        }
        add(new THREE.ShapeGeometry(rect(w, h, Math.max(1, Math.min(r, h / 2 - 0.5, w / 2 - 0.5))), 14), windowMat);
        if (b.kind === 'tower') { // a clip standing on its end, rooted in the timeline
            b.mat = b.mat || chrome(0x4a3170, { roughness: 0.3 });
            const rim = 0.07 * u, full = h + rim * 2 + down + 0.6 * u;
            add(thick(w + rim * 2, full, r + rim, 0.34 * u, 0.05 * u), b.mat, 0, -(full - h) / 2 + rim, -1);
        } else if (b.kind === 'screen' || b.kind === 'wall') {
            b.mat = b.mat || chrome(INK, { roughness: 0.25 });
            const rim = 0.11 * u;
            add(thick(w + rim * 2, h + rim * 2, r + rim, 0.12 * u, 0.04 * u), b.mat, 0, 0, -1);
            const line = add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rect(w + rim * 1.05, h + rim * 1.05, r + rim * 0.5).getPoints(8).map((p) => new THREE.Vector3(p.x, p.y, 0)), true, 'catmullrom', 0), 220, 0.014 * u, 6, true), glow(ACCENT, 1.15), 0, 0, 0.5);
            line.renderOrder = 1;
            // stand
            const leg = Math.max(down + 0.5 * u, 0.6 * u), lx = w * 0.3;
            for (const sx of [-1, 1]) {
                add(new THREE.CylinderGeometry(0.055 * u, 0.055 * u, leg, 18), b.mat, sx * lx, -h / 2 - leg / 2, -0.12 * u);
                add(new THREE.CylinderGeometry(0.42 * u, 0.46 * u, 0.06 * u, 28), b.mat, sx * lx, -h / 2 - down + 0.2 * u, -0.12 * u);
            }
            const back = halo(ACCENT, 1, 0.13); back.scale.set(w * 1.7, h * 2, 1); back.position.z = -1.2 * u; g.add(back);
        } else add(thick(w + 0.12 * u, h + 0.12 * u, r + 0.06 * u, 0.06 * u, 0.025 * u), b.mat = b.mat || chrome(INK, { roughness: 0.3 }), 0, 0, -1);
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

    /* Inner pages: soft lights that breathe slowly in a fixed picture */
    const lights = new THREE.Group(), LIGHTS = [];
    scene.add(lights);
    for (let i = 0; i < (SMALL ? 12 : 22); i++) {
        const h = halo(i % 3 ? ACCENT : 0x5f86ff, 0.5 + rnd() * 1.5, 0), side = i % 2 ? 1 : -1;
        h.position.set(side * (1.5 + rnd() * 13), -2.5 + rnd() * 8, -40 - rnd() * 14);
        lights.add(h); LIGHTS.push([h.material, rnd() * 6.3, 0.25 + rnd() * 0.35, 0.25 + rnd() * 0.45]);
    }

    /* Depth of field: the picture is drawn once, then blurred by distance from the focus, like a
       real lens. The focus follows the stop the visitor is at (stage.focus). */
    const shot = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: SMALL ? 2 : 4, depthTexture: new THREE.DepthTexture(4, 4) });
    const lens = new THREE.ShaderMaterial({
        depthTest: false, depthWrite: false, blending: THREE.NoBlending,
        uniforms: { tC: { value: shot.texture }, tD: { value: shot.depthTexture }, focus: { value: 11 }, blur: { value: 12 }, px: { value: new THREE.Vector2() } },
        vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }',
        fragmentShader: `
            varying vec2 u; uniform sampler2D tC, tD; uniform float focus, blur; uniform vec2 px;
            const int N = ${SMALL ? 16 : 36};
            float dist(vec2 p){ float d=texture2D(tD,p).x; return ${(0.1 * 160).toFixed(1)}/(160.-d*159.9); }
            float coc(float z){ return clamp(abs(z-focus)/z-.2,0.,.6)*blur; }
            void main(){
                float z0=dist(u), c0=coc(z0), R=.6*blur, n=1.;
                vec4 sum=texture2D(tC,u);
                float turn=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*.6;
                for(int i=0;i<N;i++){
                    float r=sqrt((float(i)+.5)/float(N))*R, a=float(i)*2.39996+turn;
                    vec2 p=u+vec2(cos(a),sin(a))*r*px;
                    float z=dist(p), c=coc(z); if(z>z0) c=min(c,c0*1.5);
                    sum+=mix(sum/n, min(texture2D(tC,p),vec4(6.)), smoothstep(r-1.2,r+1.2,c)); n+=1.;
                }
                gl_FragColor=sum/n;
                #include <tonemapping_fragment>
                #include <colorspace_fragment>
            }`
    });
    const WHITE = new THREE.Color(0xffffff), lensScene = new THREE.Scene(), flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), lens);
    sheet.frustumCulled = false; lensScene.add(sheet);

    function resize() {
        const w = innerWidth, h = innerHeight;
        renderer.setPixelRatio(quality);
        renderer.setSize(w, h, false);
        const W = Math.floor(w * quality), H = Math.floor(h * quality);
        shot.setSize(W, H); lens.uniforms.px.value.set(1 / W, 1 / H); lens.uniforms.blur.value = H * 0.024;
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
        if (cam.pointer && !stage.still && ray.ray.intersectPlane(plane, V) && V.distanceTo(camera.position) < 42) hit.copy(V); else hit.set(0, FLOOR_Y, 999);
        ray.ray.at(7.5, cursorLight.position);

        // clips: rise under the pointer, light up as the playhead crosses them
        const pz = z - 10.4;
        playZ.value = pz; wave.value = t; playhead.rotation.y = cam.yaw; playhead.position.x = cam.x - Math.sin(cam.yaw) * 10.4; playhead.position.z = z - Math.cos(cam.yaw) * 10.4;
        playhead.visible = !stage.still;
        const half = 10.4 * Math.tan(camera.fov * Math.PI / 360) * camera.aspect; // the handle never leaves the picture
        head.position.x = Math.max(-headX, -half * 0.88); bar.scale.x = (headX - 0.3) / (w0 / 2); bar.position.x = head.position.x + 0.3 + bar.scale.x * w0 / 2;
        for (let i = 0; i < clips.length; i++) {
            const c = clips[i];
            if (c.done && (c.z > z + 14 || c.z < z - 70)) continue;
            c.done = true;
            const dx = c.x - hit.x, dz = Math.max(0, Math.abs(c.z - hit.z) - c.len / 2);
            const near = Math.exp(-(dx * dx + dz * dz) * 0.13), on = Math.abs(c.z - pz) < c.len / 2 ? 1 : 0;
            c.lift = lerp(c.lift, near * 1.5 + on * 0.22, 1 - Math.exp(-dt * 7));
            const live = stage.still ? Math.max(0, Math.sin(t * 0.55 + i * 2.4)) ** 6 : on; // inner pages: clips glow one after another
            c.heat = lerp(c.heat, Math.max(live, near * 0.7), 1 - Math.exp(-dt * (on ? 14 : 2.6)));
            P.set(c.x, FLOOR_Y + c.lift, c.z); S.set(LANE_W - 0.2, c.h * 2, c.len);
            clipMesh.setMatrixAt(i, M.compose(P, NOROT, S));
            clipMesh.setColorAt(i, C.copy(c.color).lerp(hot, Math.min(1, c.heat * 0.3)));
        }
        clipMesh.instanceMatrix.needsUpdate = true; clipMesh.instanceColor.needsUpdate = true;

        // objects: float, face the pointer, and get pushed away when it is over them
        for (const it of items) {
            const vis = it.z < z + 4 && it.z > z - 64; it.o.visible = vis; if (!vis) continue;
            const tall = it.tall && camera.aspect < 1; // portrait screens have their own places for the app icons
            const x = tall ? it.tall[0] : it.x * spread, y = (tall ? it.tall[1] : it.y + push0) + Math.sin(t * 0.7 + it.phase) * 0.18;
            V.set(x, y, it.z).project(camera);
            const px = V.x - m.x, py = V.y - m.y, d = Math.hypot(px * camera.aspect, py);
            const push = cam.pointer && !stage.still ? Math.exp(-d * d * 3.5) : 0;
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
        lights.visible = !!stage.still;
        if (stage.still) for (const [mat, p0, sp, top] of LIGHTS) mat.opacity = top * (0.5 + 0.5 * Math.sin(t * sp + p0)) ** 2;
        syncBodies();
        mood.lerp(moodTo.set(MOOD[stage.active || 0]), 1 - Math.exp(-dt * 1.6)); // colors drift, never jump
        for (const [c, power] of accents) c.copy(mood).multiplyScalar(power);
        hemi.color.copy(mood).lerp(WHITE, 0.55); // mostly white: a fully violet light turns violet things blue
        lens.uniforms.focus.value = stage.focus || 11;
        renderer.setRenderTarget(shot); renderer.render(scene, camera);
        renderer.setRenderTarget(null); renderer.render(lensScene, flat);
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
