/* =========================================================
   Arcade Designer — casse-briques 3D immersif
   Three.js + bloom, physique à pas fixe, son synthétisé.
   Build : npm run build  →  assets/arcade.js
   ========================================================= */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

const doc = document;
const $ = (s) => doc.querySelector(s);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- réglages ---------- */
const FIELD_HALF = 9.6;          // demi-largeur de l'arène (axe X)
const TOP_Z = -14.5;             // mur du fond
const PADDLE_Z = 12;             // ligne de la planche
const LOSE_Z = 15.5;             // balle perdue au-delà
const BALL_R = 0.36;
const BASE_SPEED = 15;
const MAX_SPEED = 27;
const STEP = 1 / 240;            // pas de physique fixe : pas d'effet tunnel
const COLS = 9, BRICK_W = 1.82, BRICK_D = 0.78, GAP_X = 0.2, GAP_Z = 0.28, BRICKS_TOP = -12.6;

const LEVELS = [
    ['111111111', '111111111', '222222222', '111111111', '111111111'],
    ['....3....', '...222...', '..11111..', '.2222222.', '111111111', '.1.1.1.1.'],
    ['2.2.2.2.2', '.1.1.1.1.', '3.3.3.3.3', '.1.1.1.1.', '2.2.2.2.2', '111111111'],
    ['.22...22.', '2112.2112', '211111112', '.2111112.', '..21112..', '...212...', '....2....'],
    ['333333333', '2.......2', '2.11111.2', '2.1.3.1.2', '2.11111.2', '2.......2', '222222222']
];

const ROW_COLORS = [0xff2d7a, 0xff5ea0, 0xffa62b, 0x7a5cff, 0x22c8ff, 0x3ef0a0, 0xb79cff];
const HP_TINT = { 2: 0xffffff, 3: 0xffe29a };

/* =========================================================
   Rendu
   ========================================================= */
const canvas = $('#game');
let renderer;
try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
} catch (e) {
    doc.documentElement.classList.add('no-webgl');
    throw e;
}
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x1a0b3d, 70, 220);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 600);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.75, 0.45, 0.62);
composer.addPass(bloom);
composer.addPass(new OutputPass());

/* ---------- ciel + soleil synthwave ---------- */
const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec3 vP; void main(){ vec3 d = normalize(vP);
        vec3 top = vec3(0.003,0.002,0.016), mid = vec3(0.025,0.006,0.06), hor = vec3(0.32,0.03,0.12);
        float y = d.y;
        vec3 c = mix(hor, mid, smoothstep(0.0, 0.18, y)); c = mix(c, top, smoothstep(0.18, 0.7, y));
        c = mix(c, vec3(0.012,0.004,0.03), smoothstep(0.0, -0.2, y));
        gl_FragColor = vec4(c, 1.0); }`
}));
scene.add(sky);

{   // étoiles
    const n = 900, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
        const th = Math.random() * Math.PI * 2, y = 0.12 + Math.random() * 0.85, r = Math.sqrt(1 - y * y);
        pos.set([Math.cos(th) * r * 350, y * 350, Math.sin(th) * r * 350], i * 3);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.7 })));
}

const sun = new THREE.Mesh(new THREE.CircleGeometry(38, 64), new THREE.ShaderMaterial({
    fog: false, transparent: true, depthWrite: false,
    uniforms: { t: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform float t; varying vec2 vUv; void main(){
        vec3 c = mix(vec3(1.0,0.25,0.55), vec3(1.0,0.82,0.35), vUv.y);
        float bands = step(0.5, fract(vUv.y * 14.0 + t * 0.25));
        float cut = vUv.y < 0.55 ? bands : 1.0;
        gl_FragColor = vec4(c * 0.95, cut); }`
}));
sun.position.set(0, 18, -230);
scene.add(sun);

{   // montagnes basses
    const g = new THREE.Group();
    const m = new THREE.MeshBasicMaterial({ color: 0x120628, fog: false });
    const edge = new THREE.LineBasicMaterial({ color: 0xff3d8b, transparent: true, opacity: 0.55, fog: false });
    for (let i = 0; i < 26; i++) {
        const h = 10 + Math.random() * 26, w = 18 + Math.random() * 26;
        const geo = new THREE.ConeGeometry(w, h, 4, 1);
        const mesh = new THREE.Mesh(geo, m);
        const x = (i - 13) * 22 + (Math.random() - 0.5) * 10;
        mesh.position.set(x, h / 2 - 3, -200 - Math.random() * 30);
        mesh.rotation.y = Math.random();
        g.add(mesh);
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edge);
        e.position.copy(mesh.position); e.rotation.copy(mesh.rotation);
        g.add(e);
    }
    scene.add(g);
}

/* ---------- sol néon qui défile ---------- */
const floorMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { t: { value: 0 }, pulse: { value: 0 } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float t; uniform float pulse; varying vec3 vW;
        float line(float v, float w){ float f = abs(fract(v) - 0.5); return smoothstep(0.5 - w, 0.5, f); }
        void main(){
            vec2 p = vW.xz / 4.0; p.y -= t * 0.6;
            float g = max(line(p.x, 0.035), line(p.y, 0.035));
            float dist = length(vW.xz);
            float fade = 1.0 - smoothstep(30.0, 180.0, dist);
            vec3 col = mix(vec3(0.55,0.2,1.0), vec3(1.0,0.24,0.55), smoothstep(-20.0, -120.0, vW.z));
            gl_FragColor = vec4(col * (0.9 + pulse), g * fade * 0.8);
        }`
});
const floor = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), floorMat);
floor.rotation.x = -Math.PI / 2; floor.position.y = -1.6;
scene.add(floor);

/* ---------- arène ---------- */
scene.add(new THREE.HemisphereLight(0x9f8cff, 0x200a30, 0.6));
const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(6, 18, 14); scene.add(key);

const arena = new THREE.Mesh(
    new THREE.BoxGeometry(FIELD_HALF * 2, 0.4, PADDLE_Z - TOP_Z + 4),
    new THREE.MeshStandardMaterial({ color: 0x0c0826, roughness: 0.25, metalness: 0.7 })
);
arena.position.set(0, -0.2, (PADDLE_Z + TOP_Z) / 2 + 1.5);
scene.add(arena);

// grille de l'arène
{
    const lines = [];
    for (let x = -FIELD_HALF; x <= FIELD_HALF + 0.01; x += 1.6) lines.push(x, 0.01, TOP_Z, x, 0.01, PADDLE_Z + 3);
    for (let z = TOP_Z; z <= PADDLE_Z + 3; z += 1.6) lines.push(-FIELD_HALF, 0.01, z, FIELD_HALF, 0.01, z);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3));
    scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x3b2a8f, transparent: true, opacity: 0.55 })));
}

const wallMat = (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.7, roughness: 0.4 });
const walls = {
    left: new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.9, PADDLE_Z - TOP_Z + 4), wallMat(0x8577ff)),
    right: new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.9, PADDLE_Z - TOP_Z + 4), wallMat(0x8577ff)),
    top: new THREE.Mesh(new THREE.BoxGeometry(FIELD_HALF * 2 + 0.6, 0.9, 0.3), wallMat(0xff3d8b))
};
walls.left.position.set(-FIELD_HALF - 0.15, 0.45, arena.position.z);
walls.right.position.set(FIELD_HALF + 0.15, 0.45, arena.position.z);
walls.top.position.set(0, 0.45, TOP_Z - 0.15);
Object.values(walls).forEach((w) => { w.userData.flash = 0; scene.add(w); });

// ligne de danger derrière la planche
const danger = new THREE.Mesh(new THREE.PlaneGeometry(FIELD_HALF * 2, 0.12), new THREE.MeshBasicMaterial({ color: 0xff3d8b, transparent: true, opacity: 0.5 }));
danger.rotation.x = -Math.PI / 2; danger.position.set(0, 0.02, PADDLE_Z + 1.8);
scene.add(danger);

/* ---------- planche ---------- */
function roundedBox(w, h, d, r) {
    const s = new THREE.Shape();
    const x = -w / 2, y = -d / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
    s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 3, curveSegments: 8 });
    g.rotateX(Math.PI / 2); g.translate(0, h / 2, 0);
    return g;
}

const paddle = {
    mesh: new THREE.Group(), x: 0, targetX: 0, half: 1.7, baseHalf: 1.7, depth: 0.62, wideT: 0, squash: 0
};
const paddleBody = new THREE.Mesh(roundedBox(1, 0.45, 0.62, 0.2), new THREE.MeshStandardMaterial({ color: 0x1b1450, roughness: 0.3, metalness: 0.6 }));
const paddleGlow = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 0.66), new THREE.MeshStandardMaterial({ color: 0xff3d8b, emissive: 0xff3d8b, emissiveIntensity: 2.4 }));
paddleGlow.position.y = 0.3;
paddle.mesh.add(paddleBody, paddleGlow);
paddle.mesh.position.set(0, 0.25, PADDLE_Z);
scene.add(paddle.mesh);
const paddleLight = new THREE.PointLight(0xff3d8b, 6, 8, 2);
paddleLight.position.set(0, 1, PADDLE_Z);
scene.add(paddleLight);

/* ---------- balles ---------- */
const ballGeo = new THREE.SphereGeometry(BALL_R, 24, 16);
const ballMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffd6ea, emissiveIntensity: 2.6 });
const ballLight = new THREE.PointLight(0xffc2e0, 14, 10, 2);
scene.add(ballLight);
const TRAIL = 22;
const balls = [];

function makeBall() {
    const mesh = new THREE.Mesh(ballGeo, ballMat);
    scene.add(mesh);
    const tg = new THREE.BufferGeometry();
    const tp = new Float32Array(TRAIL * 3), tc = new Float32Array(TRAIL * 3);
    tg.setAttribute('position', new THREE.BufferAttribute(tp, 3));
    tg.setAttribute('color', new THREE.BufferAttribute(tc, 3));
    const trail = new THREE.Line(tg, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    trail.frustumCulled = false;
    scene.add(trail);
    const b = { mesh, trail, x: 0, z: 0, vx: 0, vz: 0, speed: BASE_SPEED, stuck: true, hist: [] };
    balls.push(b);
    return b;
}
function removeBall(b) {
    scene.remove(b.mesh); scene.remove(b.trail);
    b.trail.geometry.dispose();
    balls.splice(balls.indexOf(b), 1);
}

/* ---------- briques ---------- */
const brickGeo = roundedBox(BRICK_W, 0.85, BRICK_D, 0.12);
const bricks = [];

function buildLevel(n) {
    bricks.forEach((b) => scene.remove(b.mesh));
    bricks.length = 0;
    const map = LEVELS[n % LEVELS.length];
    const startX = -((COLS - 1) * (BRICK_W + GAP_X)) / 2;
    map.forEach((row, r) => {
        [...row].forEach((ch, c) => {
            if (ch === '.') return;
            const hp = parseInt(ch, 10);
            const color = new THREE.Color(ROW_COLORS[r % ROW_COLORS.length]);
            const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.24, roughness: 0.28, metalness: 0.15 });
            const mesh = new THREE.Mesh(brickGeo, mat);
            const x = startX + c * (BRICK_W + GAP_X), z = BRICKS_TOP + r * (BRICK_D + GAP_Z);
            mesh.position.set(x, 0.44, z);
            if (hp > 1) {
                const cap = new THREE.Mesh(new THREE.BoxGeometry(BRICK_W * 0.7, 0.06, 0.12), new THREE.MeshStandardMaterial({ color: HP_TINT[hp], emissive: HP_TINT[hp], emissiveIntensity: 2 }));
                cap.position.y = 0.48; mesh.add(cap);
                if (hp > 2) { const cap2 = cap.clone(); cap2.position.z = 0.22; mesh.add(cap2); }
            }
            // entrée : les briques tombent du ciel
            mesh.position.y = 14 + r * 1.5 + c * 0.3;
            scene.add(mesh);
            bricks.push({ mesh, x, z, hp, maxHp: hp, color, row: r, alive: true, hit: 0, dropDelay: r * 0.06 + c * 0.025 });
        });
    });
}

/* ---------- particules (pool instancié) ---------- */
const PCOUNT = 600;
const pMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), new THREE.MeshBasicMaterial({ toneMapped: false }), PCOUNT);
pMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
pMesh.frustumCulled = false;
scene.add(pMesh);
const parts = Array.from({ length: PCOUNT }, () => ({ life: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, s: 1, rx: 0, ry: 0 }));
let pNext = 0;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color();
for (let i = 0; i < PCOUNT; i++) { _m.makeScale(0, 0, 0); pMesh.setMatrixAt(i, _m); pMesh.setColorAt(i, _c.set(0xffffff)); }

function burst(x, y, z, color, n = 26, power = 1) {
    for (let k = 0; k < n; k++) {
        const p = parts[pNext]; pNext = (pNext + 1) % PCOUNT;
        const a = Math.random() * Math.PI * 2, sp = (3 + Math.random() * 7) * power;
        p.life = 0.6 + Math.random() * 0.6; p.max = p.life;
        p.x = x; p.y = y; p.z = z;
        p.vx = Math.cos(a) * sp; p.vz = Math.sin(a) * sp; p.vy = 3 + Math.random() * 7 * power;
        p.s = 0.6 + Math.random() * 1.2; p.rx = Math.random() * 6; p.ry = Math.random() * 6;
        _c.copy(color).multiplyScalar(1.6 + Math.random());
        pMesh.setColorAt((pNext + PCOUNT - 1) % PCOUNT, _c);
    }
    pMesh.instanceColor.needsUpdate = true;
}

function updateParts(dt) {
    for (let i = 0; i < PCOUNT; i++) {
        const p = parts[i];
        if (p.life <= 0) continue;
        p.life -= dt;
        p.vy -= 22 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        if (p.y < 0.08) { p.y = 0.08; p.vy *= -0.35; p.vx *= 0.7; p.vz *= 0.7; }
        p.rx += dt * 8; p.ry += dt * 6;
        const k = Math.max(0, p.life / p.max) * p.s;
        _m.compose(_p.set(p.x, p.y, p.z), _q.setFromEuler(_e.set(p.rx, p.ry, 0)), _s.set(k, k, k));
        pMesh.setMatrixAt(i, _m);
    }
    pMesh.instanceMatrix.needsUpdate = true;
}

/* ---------- bonus ---------- */
const POWER = {
    wide: { color: 0x4fd1ff, label: 'Planche XL', glyph: '↔' },
    multi: { color: 0xffb547, label: 'Multi-balle', glyph: '×3' },
    slow: { color: 0x7cf0b0, label: 'Ralenti', glyph: '◷' },
    life: { color: 0xff3d8b, label: 'Vie en plus', glyph: '♥' }
};
function glyphTexture(text, color) {
    const c = doc.createElement('canvas'); c.width = c.height = 128;
    const x = c.getContext('2d');
    x.fillStyle = '#' + new THREE.Color(color).getHexString();
    x.beginPath(); x.arc(64, 64, 58, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#0d0a26'; x.font = '800 56px "Funnel Display", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(text, 64, 68);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const powerTex = {};
const drops = [];
function spawnDrop(x, z) {
    const r = Math.random();
    // le ralenti est rare (environ 1 bonus sur 12)
    const type = r < 0.06 ? 'life' : r < 0.5 ? 'multi' : r < 0.92 ? 'wide' : 'slow';
    const def = POWER[type];
    if (!powerTex[type]) powerTex[type] = glyphTexture(def.glyph, def.color);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: powerTex[type], toneMapped: false }));
    s.scale.set(1.1, 1.1, 1);
    s.position.set(x, 0.9, z);
    scene.add(s);
    drops.push({ s, type, x, z });
}

/* =========================================================
   Son (synthèse WebAudio, aucun fichier)
   ========================================================= */
let actx = null, master = null, muted = false;
try { muted = localStorage.getItem('arcade-muted') === '1'; } catch (e) { /* ignore */ }
function audio() {
    if (!actx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        actx = new AC();
        master = actx.createGain(); master.gain.value = muted ? 0 : 0.5;
        master.connect(actx.destination);
    }
    if (actx.state === 'suspended') actx.resume();
    return actx;
}
function tone(freq, dur = 0.12, type = 'square', vol = 0.18, slide = 0, delay = 0) {
    const a = actx; if (!a || muted) return;
    const t0 = a.currentTime + delay;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + dur + 0.02);
}
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const sfx = {
    paddle: () => tone(220, 0.09, 'triangle', 0.25, 1.6),
    wall: () => tone(330, 0.05, 'square', 0.06),
    brick: (combo) => { const f = 440 * Math.pow(2, SCALE[Math.min(combo, SCALE.length - 1)] / 12); tone(f, 0.14, 'square', 0.12); tone(f * 2, 0.08, 'sine', 0.06); },
    hard: () => tone(160, 0.08, 'sawtooth', 0.1, 0.6),
    lose: () => { tone(300, 0.5, 'sawtooth', 0.15, 0.25); },
    power: () => { [0, 4, 7, 12].forEach((s, i) => tone(523 * Math.pow(2, s / 12), 0.12, 'triangle', 0.15, 0, i * 0.06)); },
    clear: () => { [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => tone(392 * Math.pow(2, s / 12), 0.18, 'square', 0.1, 0, i * 0.08)); },
    launch: () => tone(600, 0.1, 'triangle', 0.15, 1.8)
};

/* =========================================================
   État de jeu + HUD
   ========================================================= */
const ui = {
    score: $('#score'), level: $('#level'), lives: $('#lives'), combo: $('#combo'), best: $('#best'),
    start: $('#screenStart'), pause: $('#screenPause'), over: $('#screenOver'), banner: $('#banner'),
    finalScore: $('#finalScore'), finalBest: $('#finalBest'), overTitle: $('#overTitle'), toast: $('#powerToast'),
    mute: $('#muteBtn'), pauseBtn: $('#pauseBtn'), hint: $('#launchHint')
};

const state = { mode: 'start', score: 0, lives: 3, level: 0, combo: 0, best: 0, slowT: 0, timeScale: 1, slowmoT: 0, shake: 0, levelIntro: 0 };
try { state.best = parseInt(localStorage.getItem('arcade-best') || '0', 10) || 0; } catch (e) { /* ignore */ }
ui.best.textContent = state.best.toLocaleString('fr-FR');

function setMuteUi() {
    ui.mute.setAttribute('aria-pressed', muted ? 'true' : 'false');
    ui.mute.setAttribute('aria-label', muted ? 'Activer le son' : 'Couper le son');
    ui.mute.querySelector('i').className = muted ? 'fas fa-volume-xmark' : 'fas fa-volume-high';
}
setMuteUi();

function renderHud() {
    ui.score.textContent = state.score.toLocaleString('fr-FR');
    ui.level.textContent = state.level + 1;
    ui.lives.innerHTML = Array.from({ length: Math.max(state.lives, 0) }, () => '<i class="fas fa-heart" aria-hidden="true"></i>').join('');
    ui.lives.setAttribute('aria-label', `${state.lives} vie${state.lives > 1 ? 's' : ''}`);
}

let toastTimer;
function popToast(text, color) {
    ui.toast.textContent = text;
    ui.toast.style.setProperty('--c', '#' + new THREE.Color(color).getHexString());
    ui.toast.classList.remove('show'); void ui.toast.offsetWidth; ui.toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => ui.toast.classList.remove('show'), 1400);
}

function showCombo() {
    if (state.combo < 3) { ui.combo.classList.remove('show'); return; }
    ui.combo.textContent = `Combo ×${multiplier()}`;
    ui.combo.classList.remove('bump'); void ui.combo.offsetWidth; ui.combo.classList.add('show', 'bump');
}
const multiplier = () => 1 + Math.floor(state.combo / 3);

function showScreen(name) {
    ['start', 'pause', 'over'].forEach((k) => { ui[k].hidden = k !== name; });
    const el = ui[name];
    if (el) { const f = el.querySelector('[data-autofocus]'); if (f) setTimeout(() => f.focus(), 50); }
}

function banner(text, sub) {
    ui.banner.innerHTML = `<strong>${text}</strong>${sub ? `<span>${sub}</span>` : ''}`;
    ui.banner.classList.remove('show'); void ui.banner.offsetWidth; ui.banner.classList.add('show');
}

function resetBallOnPaddle() {
    while (balls.length) removeBall(balls[0]);
    const b = makeBall();
    b.stuck = true;
    b.speed = BASE_SPEED + Math.min(state.level, 6) * 1.2;
    ui.hint.classList.add('show');
}

function newGame() {
    audio();
    if (doc.activeElement && doc.activeElement.blur) doc.activeElement.blur();
    state.score = 0; state.lives = 3; state.level = 0; state.combo = 0; state.slowT = 0;
    paddle.wideT = 0;
    drops.forEach((d) => scene.remove(d.s)); drops.length = 0;
    buildLevel(0);
    resetBallOnPaddle();
    state.levelIntro = 1.2;
    state.mode = 'play';
    showScreen(null);
    renderHud();
    banner('Niveau 1', 'Casse tout');
}

function nextLevel() {
    state.mode = 'play';
    state.level++;
    drops.forEach((d) => scene.remove(d.s)); drops.length = 0;
    buildLevel(state.level);
    resetBallOnPaddle();
    state.levelIntro = 1.2;
    renderHud();
    banner(`Niveau ${state.level + 1}`, state.level >= LEVELS.length ? 'Ça accélère' : 'Nouveau motif');
}

function gameOver(won) {
    state.mode = 'over';
    if (state.score > state.best) {
        state.best = state.score;
        try { localStorage.setItem('arcade-best', String(state.best)); } catch (e) { /* ignore */ }
    }
    ui.best.textContent = state.best.toLocaleString('fr-FR');
    ui.overTitle.textContent = won ? 'Bravo !' : 'Partie terminée';
    ui.finalScore.textContent = state.score.toLocaleString('fr-FR');
    ui.finalBest.textContent = state.best.toLocaleString('fr-FR');
    showScreen('over');
}

function setPause(on) {
    if (state.mode !== 'play' && state.mode !== 'pause') return;
    state.mode = on ? 'pause' : 'play';
    showScreen(on ? 'pause' : null);
    ui.pauseBtn.setAttribute('aria-label', on ? 'Reprendre' : 'Pause');
}

function launch() {
    if (state.mode !== 'play') return;
    if (state.levelIntro > 0) { state.queued = true; return; }
    state.queued = false;
    let did = false;
    balls.forEach((b) => {
        if (!b.stuck) return;
        b.stuck = false; did = true;
        const a = (paddle.x / FIELD_HALF) * 0.35 + (Math.random() - 0.5) * 0.25;
        b.vx = Math.sin(a) * b.speed; b.vz = -Math.cos(a) * b.speed;
    });
    if (did) { sfx.launch(); ui.hint.classList.remove('show'); }
}

/* =========================================================
   Entrées
   ========================================================= */
const keys = { left: false, right: false };
let pointerActive = false;

function pointerToX(clientX) {
    // projette le pointeur sur la ligne de la planche, pour qu'elle suive exactement le doigt ou la souris
    const ndc = new THREE.Vector3((clientX / innerWidth) * 2 - 1, 0, 0.5);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(ndc.x, -((paddleScreenY()) / innerHeight) * 2 + 1), camera);
    const t = (PADDLE_Z - ray.ray.origin.z) / ray.ray.direction.z;
    return ray.ray.origin.x + ray.ray.direction.x * t;
}
let _pY = innerHeight * 0.8;
function paddleScreenY() { return _pY; }
function updatePaddleScreenY() {
    const v = new THREE.Vector3(0, 0.25, PADDLE_Z).project(camera);
    _pY = (-v.y + 1) / 2 * innerHeight;
}

canvas.addEventListener('pointerdown', (e) => {
    audio();
    pointerActive = true;
    paddle.targetX = pointerToX(e.clientX);
    if (state.mode === 'play') launch();
});
window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' || pointerActive) paddle.targetX = pointerToX(e.clientX);
}, { passive: true });
window.addEventListener('pointerup', () => { pointerActive = false; });

window.addEventListener('keydown', (e) => {
    const k = e.key;
    if (k === 'ArrowLeft' || k === 'a' || k === 'q') { keys.left = true; e.preventDefault(); }
    if (k === 'ArrowRight' || k === 'd') { keys.right = true; e.preventDefault(); }
    if (k === ' ' || k === 'Enter') {
        if (doc.activeElement && doc.activeElement.tagName === 'BUTTON' && state.mode !== 'play') return;
        e.preventDefault(); audio();
        if (state.mode === 'start' || state.mode === 'over') newGame();
        else if (state.mode === 'pause') setPause(false);
        else launch();
    }
    if (k === 'p' || k === 'P' || k === 'Escape') { if (state.mode === 'play') setPause(true); else if (state.mode === 'pause') setPause(false); }
    if (k === 'm' || k === 'M') toggleMute();
});
window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'q') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd') keys.right = false;
});

function toggleMute() {
    muted = !muted;
    try { localStorage.setItem('arcade-muted', muted ? '1' : '0'); } catch (e) { /* ignore */ }
    if (master) master.gain.value = muted ? 0 : 0.5;
    setMuteUi();
}

$('#playBtn').addEventListener('click', newGame);
$('#againBtn').addEventListener('click', newGame);
$('#resumeBtn').addEventListener('click', () => setPause(false));
ui.pauseBtn.addEventListener('click', () => setPause(state.mode !== 'pause'));
ui.mute.addEventListener('click', toggleMute);
doc.addEventListener('visibilitychange', () => { if (doc.hidden && state.mode === 'play') setPause(true); });

/* =========================================================
   Physique (pas fixe)
   ========================================================= */
function hitBrick(br, b) {
    br.hp--;
    br.hit = 1;
    state.shake = Math.max(state.shake, reduceMotion ? 0.05 : 0.22);
    if (br.hp > 0) {
        sfx.hard();
        burst(br.x, 0.4, br.z, br.color, 8, 0.5);
        const caps = br.mesh.children;
        if (caps.length) br.mesh.remove(caps[caps.length - 1]);
        return;
    }
    br.alive = false;
    state.combo++;
    const pts = 10 * br.maxHp * multiplier();
    state.score += pts;
    sfx.brick(state.combo);
    burst(br.x, 0.4, br.z, br.color, 30, 1);
    floatScore(br.x, br.z, pts, br.color);
    showCombo();
    renderHud();
    if (Math.random() < 0.15) spawnDrop(br.x, br.z);
    if (bricks.every((x) => !x.alive)) {
        // dernière brique : ralenti cinéma
        state.slowmoT = reduceMotion ? 0 : 1.1;
        state.shake = reduceMotion ? 0 : 0.6;
        burst(br.x, 0.4, br.z, new THREE.Color(0xffffff), 80, 1.6);
        sfx.clear();
        setTimeout(() => { if (state.mode === 'clear') nextLevel(); }, 1600);
        state.mode = 'clear';
    }
}

function stepPhysics(dt) {
    // planche
    if (keys.left) paddle.targetX -= 22 * dt;
    if (keys.right) paddle.targetX += 22 * dt;
    paddle.half = lerp(paddle.half, paddle.wideT > 0 ? paddle.baseHalf * 1.55 : paddle.baseHalf, 1 - Math.exp(-dt * 10));
    const limit = FIELD_HALF - paddle.half;
    paddle.targetX = clamp(paddle.targetX, -limit, limit);
    const prevX = paddle.x;
    paddle.x = lerp(paddle.x, paddle.targetX, 1 - Math.exp(-dt * 28));
    paddle.vel = (paddle.x - prevX) / dt;

    const speedMul = state.slowT > 0 ? 0.55 : 1;

    for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i];
        if (b.stuck) { b.x = paddle.x; b.z = PADDLE_Z - paddle.depth / 2 - BALL_R - 0.02; continue; }
        const sp = b.speed * speedMul;
        const len = Math.hypot(b.vx, b.vz) || 1;
        b.vx = b.vx / len * sp; b.vz = b.vz / len * sp;
        b.x += b.vx * dt; b.z += b.vz * dt;

        // murs
        if (b.x < -FIELD_HALF + BALL_R) { b.x = -FIELD_HALF + BALL_R; b.vx = Math.abs(b.vx); walls.left.userData.flash = 1; sfx.wall(); }
        if (b.x > FIELD_HALF - BALL_R) { b.x = FIELD_HALF - BALL_R; b.vx = -Math.abs(b.vx); walls.right.userData.flash = 1; sfx.wall(); }
        if (b.z < TOP_Z + BALL_R) { b.z = TOP_Z + BALL_R; b.vz = Math.abs(b.vz); walls.top.userData.flash = 1; sfx.wall(); }

        // planche
        const pz = PADDLE_Z - paddle.depth / 2;
        if (b.vz > 0 && b.z + BALL_R >= pz && b.z - BALL_R <= PADDLE_Z + paddle.depth / 2 && Math.abs(b.x - paddle.x) <= paddle.half + BALL_R) {
            const off = clamp((b.x - paddle.x) / paddle.half, -1, 1);
            const ang = off * 1.05 + clamp(paddle.vel / 60, -0.15, 0.15);
            b.speed = Math.min(MAX_SPEED, b.speed + 0.25);
            b.vx = Math.sin(ang) * b.speed; b.vz = -Math.cos(ang) * b.speed;
            b.z = pz - BALL_R;
            paddle.squash = 1;
            state.combo = 0; showCombo();
            sfx.paddle();
            burst(b.x, 0.3, pz, new THREE.Color(0xff3d8b), 6, 0.35);
        }

        // évite les trajectoires presque horizontales (balle coincée entre les murs)
        if (Math.abs(b.vz) < sp * 0.22) { b.vz = (b.vz >= 0 ? 1 : -1) * sp * 0.22; }

        // briques : cercle contre rectangle, normale par pénétration minimale
        for (let k = 0; k < bricks.length; k++) {
            const br = bricks[k];
            if (!br.alive) continue;
            const hx = BRICK_W / 2, hz = BRICK_D / 2;
            const cx = clamp(b.x, br.x - hx, br.x + hx), cz = clamp(b.z, br.z - hz, br.z + hz);
            const dx = b.x - cx, dz = b.z - cz;
            if (dx * dx + dz * dz > BALL_R * BALL_R) continue;
            const ox = hx + BALL_R - Math.abs(b.x - br.x), oz = hz + BALL_R - Math.abs(b.z - br.z);
            if (ox < oz) { b.vx = Math.sign(b.x - br.x) * Math.abs(b.vx); b.x = br.x + Math.sign(b.x - br.x) * (hx + BALL_R); }
            else { b.vz = Math.sign(b.z - br.z) * Math.abs(b.vz); b.z = br.z + Math.sign(b.z - br.z) * (hz + BALL_R); }
            hitBrick(br, b);
            break;
        }

        if (b.z > LOSE_Z) {
            burst(b.x, 0.3, PADDLE_Z + 1.8, new THREE.Color(0xff3d8b), 20, 0.8);
            removeBall(b);
        }
    }

    if (balls.length === 0 && state.mode === 'play') {
        state.lives--;
        state.combo = 0; showCombo();
        sfx.lose();
        state.shake = reduceMotion ? 0.05 : 0.5;
        renderHud();
        if (state.lives <= 0) { gameOver(false); return; }
        popToast('Balle perdue', 0xff3d8b);
        resetBallOnPaddle();
    }

    // bonus qui tombent
    for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.z += 6.5 * dt;
        if (Math.abs(d.z - PADDLE_Z) < 0.7 && Math.abs(d.x - paddle.x) < paddle.half + 0.5) {
            applyPower(d.type);
            scene.remove(d.s); drops.splice(i, 1);
        } else if (d.z > LOSE_Z) { scene.remove(d.s); drops.splice(i, 1); }
    }
    if (paddle.wideT > 0) paddle.wideT -= dt;
    if (state.slowT > 0) state.slowT -= dt;
}

function applyPower(type) {
    const def = POWER[type];
    sfx.power();
    popToast(def.label, def.color);
    burst(paddle.x, 0.5, PADDLE_Z, new THREE.Color(def.color), 24, 0.7);
    if (type === 'wide') paddle.wideT = 12;
    if (type === 'slow') state.slowT = 3;
    if (type === 'life') { state.lives = Math.min(5, state.lives + 1); renderHud(); }
    if (type === 'multi') {
        const src = balls.find((b) => !b.stuck) || balls[0];
        if (!src) return;
        [-0.5, 0.5].forEach((da) => {
            if (balls.length >= 8) return;
            const nb = makeBall();
            nb.stuck = false; nb.x = src.x; nb.z = src.z; nb.speed = src.speed;
            const a = Math.atan2(src.vx, -src.vz) + da;
            nb.vx = Math.sin(a) * nb.speed; nb.vz = -Math.cos(a) * nb.speed;
            if (src.stuck) { nb.z = PADDLE_Z - 1.2; }
        });
        if (src.stuck) launch();
    }
}

/* ---------- textes de score flottants ---------- */
const floaters = [];
function floatScore(x, z, pts, color) {
    const c = doc.createElement('canvas'); c.width = 256; c.height = 96;
    const g = c.getContext('2d');
    g.font = '800 64px "Funnel Display", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = '#' + color.getHexString(); g.fillText(`+${pts}`, 128, 52);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }));
    s.scale.set(2.2, 0.82, 1); s.position.set(x, 1.2, z);
    scene.add(s);
    floaters.push({ s, life: 0.9 });
}

/* =========================================================
   Caméra + boucle
   ========================================================= */
let W = 0, H = 0, followK = 0.18;
const camBase = new THREE.Vector3(), camLook = new THREE.Vector3(0, 0, -2.5);
function resize() {
    W = innerWidth; H = innerHeight;
    const mobile = W < 760;
    const dpr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    composer.setPixelRatio(dpr);
    composer.setSize(W, H);
    bloom.resolution.set(W, H);
    const aspect = W / H;
    camera.aspect = aspect;
    camera.fov = aspect < 0.8 ? 64 : 52;
    // recule la caméra jusqu'à ce que toute la largeur de l'arène tienne à l'écran
    const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * aspect);
    const portrait = aspect < 0.8;
    // direction de la caméra (hauteur, recul) : plus plongeante en portrait pour remplir l'écran en hauteur
    const ky = portrait ? 0.82 : 0.5, kz = portrait ? 0.36 : 0.56;
    // la planche est la ligne la plus proche, donc la plus large à l'écran : c'est elle qui doit tenir en entier
    const needed = (FIELD_HALF + 0.9) / Math.tan(hfov / 2);
    const dist = Math.max(needed / Math.hypot(ky, kz) * 1.04, portrait ? 20 : 25);
    camBase.set(0, dist * ky, PADDLE_Z + dist * kz);
    camLook.set(0, 0, portrait ? -2.2 : -4.2);
    followK = portrait ? 0.04 : 0.18;
    camera.updateProjectionMatrix();
    camera.position.copy(camBase); camera.lookAt(camLook);
    camera.updateMatrixWorld();
    updatePaddleScreenY();
}
resize();
window.addEventListener('resize', resize);

let acc = 0, last = performance.now(), time = 0;
buildLevel(0);
bricks.forEach((b) => { b.dropDelay = 0; });
resetBallOnPaddle();
ui.hint.classList.remove('show');

function frame(now) {
    requestAnimationFrame(frame);
    let dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;

    // ralenti de fin de niveau
    if (state.slowmoT > 0) { state.slowmoT -= dt; state.timeScale = lerp(state.timeScale, 0.25, 0.2); }
    else state.timeScale = lerp(state.timeScale, 1, 0.1);
    const gdt = dt * state.timeScale;

    if (state.levelIntro > 0) { state.levelIntro -= dt; if (state.levelIntro <= 0 && state.queued) launch(); }

    if (state.mode === 'play' || state.mode === 'clear' || state.mode === 'start') {
        acc += gdt;
        let guard = 0;
        while (acc >= STEP && guard++ < 40) {
            if (state.mode === 'play' || state.mode === 'clear') stepPhysics(STEP);
            else if (state.mode === 'start') demoStep(STEP);
            acc -= STEP;
        }
    }

    // briques : chute d'entrée, pulsation, éclat à l'impact, disparition
    bricks.forEach((br, i) => {
        if (!br.alive) {
            if (br.mesh.parent) {
                br.mesh.scale.multiplyScalar(0.8);
                if (br.mesh.scale.x < 0.05) scene.remove(br.mesh);
            }
            return;
        }
        if (br.dropDelay > 0) br.dropDelay -= dt;
        else br.mesh.position.y = lerp(br.mesh.position.y, 0.44 + Math.sin(time * 2 + i * 0.4) * 0.03, 1 - Math.exp(-dt * 9));
        br.hit = Math.max(0, br.hit - dt * 4);
        br.mesh.material.emissiveIntensity = 0.24 + br.hit * 2.4 + Math.sin(time * 3 + br.row) * 0.06;
        const s = 1 + br.hit * 0.12;
        br.mesh.scale.set(s, 1 + br.hit * 0.35, s);
    });

    // planche
    paddle.squash = Math.max(0, paddle.squash - dt * 6);
    paddle.mesh.position.x = paddle.x;
    paddle.mesh.scale.set(paddle.half * 2 * (1 + paddle.squash * 0.08), 1 - paddle.squash * 0.25, 1);
    paddleLight.position.x = paddle.x;
    paddleGlow.material.emissive.set(paddle.wideT > 0 ? 0x4fd1ff : 0xff3d8b);

    // balles + traînées
    balls.forEach((b) => {
        b.mesh.position.set(b.x, 0.45, b.z);
        b.hist.unshift(b.x, 0.45, b.z);
        if (b.hist.length > TRAIL * 3) b.hist.length = TRAIL * 3;
        const pa = b.trail.geometry.attributes.position, ca = b.trail.geometry.attributes.color;
        for (let k = 0; k < TRAIL; k++) {
            const j = Math.min(k, b.hist.length / 3 - 1) * 3;
            pa.array[k * 3] = b.hist[j]; pa.array[k * 3 + 1] = b.hist[j + 1]; pa.array[k * 3 + 2] = b.hist[j + 2];
            const f = 1 - k / TRAIL;
            ca.array[k * 3] = 1 * f; ca.array[k * 3 + 1] = 0.35 * f; ca.array[k * 3 + 2] = 0.75 * f;
        }
        pa.needsUpdate = true; ca.needsUpdate = true;
    });
    const lead = balls[0];
    if (lead) ballLight.position.set(lead.x, 1.2, lead.z);
    ballLight.intensity = balls.length ? 14 : 0;

    // murs qui s'illuminent à l'impact
    Object.values(walls).forEach((w) => {
        w.userData.flash = Math.max(0, w.userData.flash - dt * 4);
        w.material.emissiveIntensity = 0.7 + w.userData.flash * 3;
    });

    drops.forEach((d) => { d.s.position.set(d.x, 0.9 + Math.sin(time * 6 + d.x) * 0.15, d.z); d.s.material.rotation = Math.sin(time * 3) * 0.3; });
    for (let i = floaters.length - 1; i >= 0; i--) {
        const f = floaters[i];
        f.life -= dt; f.s.position.y += dt * 2.2; f.s.material.opacity = Math.max(0, f.life / 0.9);
        if (f.life <= 0) { scene.remove(f.s); f.s.material.map.dispose(); floaters.splice(i, 1); }
    }
    updateParts(gdt);

    // caméra : suit légèrement la planche, secousses
    state.shake = Math.max(0, state.shake - dt * 1.8);
    const sh = state.shake * state.shake;
    camera.position.set(
        camBase.x + paddle.x * followK + (Math.random() - 0.5) * sh * 1.4,
        camBase.y + (Math.random() - 0.5) * sh * 1.0,
        camBase.z
    );
    camera.lookAt(camLook.x + paddle.x * followK * 0.5, camLook.y, camLook.z);

    floorMat.uniforms.t.value = time * (state.mode === 'play' ? 1 + state.level * 0.15 : 0.6);
    floorMat.uniforms.pulse.value = state.shake;
    sun.material.uniforms.t.value = time;
    bloom.strength = 0.75 + state.shake * 0.6;

    composer.render();
}

/* démo sur l'écran d'accueil : l'IA joue en fond */
function demoStep(dt) {
    const b = balls[0];
    if (!b) return;
    if (b.stuck) { b.stuck = false; b.vx = 6; b.vz = -14; }
    paddle.targetX = clamp(b.x + Math.sin(time) * 0.6, -FIELD_HALF + paddle.half, FIELD_HALF - paddle.half);
    paddle.x = lerp(paddle.x, paddle.targetX, 1 - Math.exp(-dt * 12));
    const len = Math.hypot(b.vx, b.vz) || 1, sp = 14;
    b.vx = b.vx / len * sp; b.vz = b.vz / len * sp;
    b.x += b.vx * dt; b.z += b.vz * dt;
    if (b.x < -FIELD_HALF + BALL_R) b.vx = Math.abs(b.vx);
    if (b.x > FIELD_HALF - BALL_R) b.vx = -Math.abs(b.vx);
    if (b.z < TOP_Z + BALL_R) b.vz = Math.abs(b.vz);
    if (b.vz > 0 && b.z > PADDLE_Z - 0.7) { const off = clamp((b.x - paddle.x) / paddle.half, -1, 1); b.vx = Math.sin(off) * sp; b.vz = -Math.cos(off) * sp; }
    for (const br of bricks) {
        if (!br.alive) continue;
        if (Math.abs(b.x - br.x) < BRICK_W / 2 + BALL_R && Math.abs(b.z - br.z) < BRICK_D / 2 + BALL_R) {
            b.vz = -b.vz; br.alive = false; burst(br.x, 0.4, br.z, br.color, 22, 0.9);
            if (bricks.every((x) => !x.alive)) { buildLevel(Math.floor(Math.random() * LEVELS.length)); }
            break;
        }
    }
}

showScreen('start');
renderHud();
requestAnimationFrame((t) => { last = t; frame(t); doc.documentElement.classList.add('ready'); });

// accès de test : ?debug dans l'URL
if (/[?&]debug\b/.test(location.search)) window.__arcade = { state, balls, paddle, bricks, camera, pointerToX, bloom, scene, floor, sky, sun, renderer, composer };
