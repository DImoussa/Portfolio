/* =========================================================
   Moussa.dev — L'archipel
   Scène Three.js pilotée par le défilement de la page.
   Build : npm run build  →  assets/world.js
   ========================================================= */
import * as THREE from 'three';
import portraitUrl from '../Image/portrait-moussa.jpg'; // intégré au build : marche aussi en ouvrant index.html directement

const doc = document;
const $ = (s, c = doc) => c.querySelector(s);
const $$ = (s, c = doc) => Array.from(c.querySelectorAll(s));
const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* =========================================================
   1. Interface (fonctionne même sans WebGL)
   ========================================================= */

const stations = $$('.station');
const N = stations.length;
let anchors = [];          // position de défilement où chaque île est centrée
let progress = 0;          // progression « cible » (lue sur le scroll)
let current = -1;          // île affichée dans le HUD

function measure() {
    const vh = window.innerHeight;
    anchors = stations.map((s) => {
        const top = s.offsetTop;
        const h = s.offsetHeight;
        // section plus haute que l'écran (mobile) : on arrive en haut, l'île est visible au-dessus du panneau
        return Math.max(0, h > vh + 4 ? top : top + (h - vh) / 2);
    });
    anchors[0] = 0;
    const max = doc.documentElement.scrollHeight - vh;
    anchors[N - 1] = Math.min(anchors[N - 1], max);
}

function readProgress() {
    const y = window.scrollY;
    if (y <= anchors[0]) return 0;
    for (let i = 0; i < N - 1; i++) {
        if (y < anchors[i + 1]) return i + (y - anchors[i]) / Math.max(1, anchors[i + 1] - anchors[i]);
    }
    return N - 1;
}

function go(i, instant) {
    i = clamp(i, 0, N - 1);
    window.scrollTo({ top: anchors[i], behavior: instant || reduceMQ.matches ? 'auto' : 'smooth' });
}

/* rail + plan */
const rail = $('#rail');
const planList = $('#planList');
const plan = $('#plan');
const subtitles = {
    accueil: 'Point de départ', parcours: 'Études et expériences', mindairy: 'App de réunions IA',
    crm: 'Pilotage commercial', ssd: 'App de bureau Electron', kubiq: 'React vers React Native',
    dbmapper: 'Bundle open source', gesttravaux: 'Symfony et Java', arcade: 'Le jeu', competences: 'Ma boîte à outils',
    contact: 'Écris-moi'
};

stations.forEach((s, i) => {
    const name = s.dataset.name;
    const b = doc.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', name);
    b.innerHTML = `<span>${name}</span>`;
    b.addEventListener('click', () => go(i));
    rail.appendChild(b);

    const li = doc.createElement('li');
    li.innerHTML = `<button type="button"><span class="plan-num">${i + 1}</span><span class="plan-label"><strong>${name}</strong><small>${subtitles[s.id] || ''}</small></span></button>`;
    li.firstChild.addEventListener('click', () => { closePlan(); go(i); });
    planList.appendChild(li);
});

let lastFocus = null;
function openPlan() {
    lastFocus = doc.activeElement;
    plan.hidden = false;
    doc.body.style.overflow = 'hidden';
    const btns = $$('button', planList);
    (btns[current] || btns[0]).focus();
}
function closePlan() {
    if (plan.hidden) return;
    plan.hidden = true;
    doc.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
}
$('#planBtn').addEventListener('click', openPlan);
$$('[data-open-plan]').forEach((b) => b.addEventListener('click', openPlan));
$('#planClose').addEventListener('click', closePlan);
plan.addEventListener('click', (e) => { if (e.target === plan) closePlan(); });

$$('[data-go]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    go(parseInt(a.dataset.go, 10));
}));

$('#prevBtn').addEventListener('click', () => go(Math.round(progress) - 1));
$('#nextBtn').addEventListener('click', () => go(Math.round(progress) + 1));

doc.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closePlan(); return; }
    if (!plan.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = (doc.activeElement && doc.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.round(progress) + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.round(progress) - 1); }
});

/* focus piégé dans le plan */
plan.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('button', plan);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
});

function updateHud() {
    const i = clamp(Math.round(progress), 0, N - 1);
    if (i === current) return;
    current = i;
    doc.body.classList.toggle('at-start', i === 0);
    $('#hudCount').textContent = `${i + 1} / ${N}`;
    $('#hudName').textContent = stations[i].dataset.name;
    $('#prevBtn').disabled = i === 0;
    $('#nextBtn').disabled = i === N - 1;
    $$('button', rail).forEach((b, k) => {
        b.classList.toggle('active', k === i);
        if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    $$('button', planList).forEach((b, k) => b.classList.toggle('active', k === i));
}

/* apparition des panneaux */
if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => en.target.classList.toggle('in', en.isIntersecting));
    }, { threshold: 0.15 });
    stations.forEach((s) => io.observe(s));
} else {
    stations.forEach((s) => s.classList.add('in'));
}

/* copier l'email */
const toast = $('#toast');
let toastTimer;
function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
const copyBtn = $('#copyMail');
copyBtn.addEventListener('click', () => {
    const text = copyBtn.dataset.copy;
    const done = () => showToast('Adresse copiée');
    const fail = () => showToast('Copie impossible : sélectionne l’adresse à la main');
    const legacy = () => {
        const ta = doc.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        doc.body.appendChild(ta); ta.select();
        let ok = false;
        try { ok = doc.execCommand('copy'); } catch (err) { ok = false; }
        ta.remove();
        ok ? done() : fail();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, legacy);
    else legacy();
});

/* scroll */
function onScroll() {
    progress = readProgress();
    updateHud();
}
window.addEventListener('scroll', onScroll, { passive: true });

function relayout() {
    measure();
    onScroll();
}
window.addEventListener('resize', relayout);
if ('ResizeObserver' in window) new ResizeObserver(relayout).observe($('#stations'));
measure();

/* arrivée par une ancre (#projets, #contact…) */
function initialStation() {
    if (!location.hash) return 0;
    const el = doc.getElementById(decodeURIComponent(location.hash.slice(1)));
    const st = el && el.closest('.station');
    return st ? stations.indexOf(st) : 0;
}
const startAt = initialStation();
if (startAt > 0) {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    requestAnimationFrame(() => { measure(); go(startAt, true); onScroll(); });
}
onScroll();

/* ---------- installations du bundle, en direct depuis Packagist ---------- */
(function packagist() {
    const out = $('#dbInstalls'), ver = $('#dbVersion');
    if (!out || !window.fetch) return;
    fetch('https://packagist.org/packages/dimoussa/doctrine-db-mapper-bundle.json')
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((data) => {
            const total = data.package.downloads.total;
            out.textContent = total >= 1000 ? (total / 1000).toFixed(1).replace('.', ',') + ' k' : String(total);
            const versions = Object.keys(data.package.versions)
                .filter((v) => /^v?\d+\.\d+\.\d+$/.test(v))
                .sort((a, b) => {
                    const pa = a.replace(/^v/, '').split('.').map(Number), pb = b.replace(/^v/, '').split('.').map(Number);
                    for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pb[i] - pa[i];
                    return 0;
                });
            if (versions.length && ver) ver.textContent = versions[0].replace(/^v/, '');
        })
        .catch(() => { /* hors ligne : on garde les valeurs écrites dans la page */ });
})();

/* ---------- rideau de lumière des lockups « × Fantasmagorie » ---------- */
(function curtains() {
    const canvases = $$('.fx-curtain');
    if (!canvases.length) return;
    const palette = [[255, 40, 80], [235, 40, 150], [170, 60, 255], [90, 90, 255], [60, 150, 255]];
    const colorAt = (u) => {
        const f = clamp(u, 0, 0.999) * (palette.length - 1), i = Math.floor(f), t = f - i;
        const a = palette[i], b = palette[i + 1];
        return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    };
    const items = canvases.map((c, k) => ({ c, x: c.getContext('2d'), seed: k * 3.7, visible: false, strands: Array.from({ length: 80 }, (_, i) => ({ u: i / 79 + (Math.random() - 0.5) * 0.01, w: 2.4 + Math.random() * 6, ph: Math.random() * 6.28, sp: 0.4 + Math.random() * 0.9, a: 0.14 + Math.random() * 0.36 })) }));
    function size(it) {
        const r = it.c.getBoundingClientRect();
        const dpr = 0.6; // basse définition volontaire : le flou du rideau masque tout, et ça coûte 3x moins cher
        it.W = Math.max(1, Math.round(r.width)); it.H = Math.max(1, Math.round(r.height));
        it.c.width = it.W * dpr; it.c.height = it.H * dpr;
        it.x.setTransform(dpr, 0, 0, dpr, 0, 0);
        it.grads = null;
    }
    function draw(it, t) {
        const { x, W, H } = it;
        x.globalCompositeOperation = 'source-over';
        x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
        x.globalCompositeOperation = 'lighter';
        const drift = Math.sin(t * 0.15 + it.seed) * 0.12;
        for (const s of it.strands) {
            const wave = Math.sin(t * s.sp + s.ph) * 0.012;
            const u = s.u + wave;
            const cx = u * W;
            // les fils s'évasent vers le bas, comme un rideau
            const spread = (u - 0.5) * W * 0.42;
            if (!it.grads) it.grads = new Map();
            let grad = it.grads.get(s);
            if (!grad) {
                const [r, g, b] = colorAt(s.u);
                grad = x.createLinearGradient(0, 0, 0, H);
                grad.addColorStop(0, `rgba(${r | 0},${g | 0},${b | 0},0)`);
                grad.addColorStop(0.35, `rgba(${r | 0},${g | 0},${b | 0},${(s.a * 0.35).toFixed(3)})`);
                grad.addColorStop(0.8, `rgba(${r | 0},${g | 0},${b | 0},${s.a.toFixed(3)})`);
                grad.addColorStop(1, `rgba(${r | 0},${g | 0},${b | 0},${(s.a * 0.6).toFixed(3)})`);
                it.grads.set(s, grad);
            }
            x.strokeStyle = grad; x.lineWidth = s.w;
            x.beginPath(); x.moveTo(cx, 0);
            x.bezierCurveTo(cx, H * 0.45, cx + spread * 0.35, H * 0.75, cx + spread, H);
            x.stroke();
        }
        // brume blanche en bas, puis retour au fond du panneau
        x.globalCompositeOperation = 'source-over';
        const mist = x.createLinearGradient(0, H * 0.55, 0, H);
        mist.addColorStop(0, 'rgba(255,255,255,0)');
        mist.addColorStop(0.62, 'rgba(255,244,252,0.78)');
        mist.addColorStop(1, 'rgba(17,14,48,1)');
        x.fillStyle = mist; x.fillRect(0, H * 0.55, W, H * 0.45);
        // bords noirs qui cintrent le rideau
        const side = x.createRadialGradient(W / 2, -H * 0.2, W * 0.05, W / 2, -H * 0.2, W * 0.75);
        side.addColorStop(0.6, 'rgba(0,0,0,0)'); side.addColorStop(1, 'rgba(0,0,0,0.85)');
        x.fillStyle = side; x.fillRect(0, 0, W, H * 0.7);
    }
    items.forEach(size);
    window.addEventListener('resize', () => items.forEach(size));
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => es.forEach((e) => { const it = items.find((i) => i.c === e.target); if (it) it.visible = e.isIntersecting; }));
        items.forEach((it) => io.observe(it.c));
    } else items.forEach((it) => { it.visible = true; });
    const still = reduceMQ.matches;
    items.forEach((it) => draw(it, 0));
    if (still) return;
    let last = 0;
    (function loop(now) {
        requestAnimationFrame(loop);
        if (now - last < 40) return; // ~25 images/s suffisent pour un rideau lent
        last = now;
        const t = now / 1000;
        items.forEach((it) => { if (it.visible) { if (!it.W || it.c.width < 2) size(it); draw(it, t); } });
    })(performance.now());
})();

/* =========================================================
   2. Scène 3D
   ========================================================= */

const canvas = $('#scene');
const loader = $('#loader');
let renderer = null;
try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
    renderer = null;
}

if (!renderer) {
    doc.documentElement.classList.add('no-webgl');
    loader.classList.add('done');
} else {
    const fontsReady = doc.fonts && doc.fonts.load
        ? Promise.race([
            Promise.all([doc.fonts.load('700 48px "Funnel Display"'), doc.fonts.load('500 32px "Funnel Sans"')]),
            new Promise((r) => setTimeout(r, 1500))
        ]).catch(() => {})
        : Promise.resolve();
    fontsReady.then(() => buildWorld(renderer));
}

function buildWorld(renderer) {
    const C = {
        violet: 0x8577ff, violetDeep: 0x4b3bd6, pink: 0xff3d8b, amber: 0xffb547,
        ink: 0x15113f, white: 0xf3f1fc, top: 0x3a2e8c, rock: 0x241b5e
    };

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x2a1d63, 0.0145);

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1500);

    /* ---------- ciel, étoiles ---------- */
    const skyGroup = new THREE.Group();
    scene.add(skyGroup);
    const sky = new THREE.Mesh(
        new THREE.SphereGeometry(900, 32, 16),
        new THREE.ShaderMaterial({
            side: THREE.BackSide, depthWrite: false, fog: false,
            uniforms: {
                top: { value: new THREE.Color(0x0a0724) },
                horizon: { value: new THREE.Color(0x4a2a86) },
                bottom: { value: new THREE.Color(0x2a1a62) },
                glow: { value: new THREE.Color(0xff4f9a) }
            },
            vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
            fragmentShader: `uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 glow; varying vec3 vP;
                void main(){ vec3 d = normalize(vP); float y = d.y;
                vec3 c = mix(horizon, top, smoothstep(0.0, 0.55, y));
                c = mix(c, bottom, smoothstep(0.0, -0.6, y));
                c += vec3(0.16, 0.05, 0.2) * (1.0 - smoothstep(-0.5, 0.0, y)) * 0.35;
                float g = pow(max(0.0, dot(d, normalize(vec3(0.35, -0.02, -1.0)))), 6.0);
                c += glow * g * 0.55 * (1.0 - smoothstep(0.05, 0.4, abs(y)));
                gl_FragColor = vec4(c, 1.0); }`
        })
    );
    sky.renderOrder = -10;
    skyGroup.add(sky);

    {
        const n = 1400, pos = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) {
            const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2;
            const y = Math.abs(u) * 0.95 + 0.03;
            const r = Math.sqrt(1 - y * y);
            pos[i * 3] = Math.cos(th) * r * 700; pos[i * 3 + 1] = y * 700; pos[i * 3 + 2] = Math.sin(th) * r * 700;
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.75, fog: false, depthWrite: false }));
        skyGroup.add(stars);
    }

    /* ---------- lumières ---------- */
    scene.add(new THREE.HemisphereLight(0xa59cff, 0x2a1240, 1.25));
    const sun = new THREE.DirectionalLight(0xffd9ec, 2.0);
    sun.position.set(25, 40, 20);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0xff4f9a, 1.1);
    rim.position.set(-30, 10, -40);
    scene.add(rim);

    /* ---------- utilitaires ---------- */
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

    const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, flatShading: true, ...o });
    const glowMat = (color, intensity = 1.6) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.4 });

    const M = {
        top: mat(C.top), rock: mat(C.rock), white: mat(0xe9e6ff), ink: mat(0x1b1648, { flatShading: false, roughness: 0.5 }),
        violet: mat(C.violet), pink: mat(C.pink), amber: mat(C.amber), deep: mat(C.violetDeep),
        gPink: glowMat(C.pink), gViolet: glowMat(C.violet, 1.2), gAmber: glowMat(C.amber, 1.8), gWhite: glowMat(0xffffff, 0.9)
    };

    function jitter(geo, amt, keepTop) {
        const p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) {
            const y = p.getY(i);
            if (keepTop !== undefined && y >= keepTop) continue;
            p.setXYZ(i, p.getX(i) + (rnd() - 0.5) * amt, y + (rnd() - 0.5) * amt * 0.6, p.getZ(i) + (rnd() - 0.5) * amt);
        }
        geo.computeVertexNormals();
        return geo;
    }

    function glowSprite(color, size, opacity = 0.55) {
        const c = doc.createElement('canvas'); c.width = c.height = 128;
        const x = c.getContext('2d');
        const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g; x.fillRect(0, 0, 128, 128);
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
        s.scale.set(size, size, 1);
        return s;
    }

    function label(text, { size = 0.7, bg = 'rgba(14,11,46,0.88)', fg = '#F3F1FC', border = 'rgba(255,255,255,0.18)', weight = 700 } = {}) {
        const px = 64, pad = 34, dpr = 2;
        const c = doc.createElement('canvas');
        const x = c.getContext('2d');
        x.font = `${weight} ${px}px "Funnel Display", "Funnel Sans", sans-serif`;
        const w = Math.ceil(x.measureText(text).width) + pad * 2, h = px + 40;
        c.width = w * dpr / 2; c.height = h * dpr / 2;
        x.scale(dpr / 2, dpr / 2);
        x.font = `${weight} ${px}px "Funnel Display", "Funnel Sans", sans-serif`;
        x.fillStyle = bg; x.strokeStyle = border; x.lineWidth = 3;
        x.beginPath(); x.roundRect(2, 2, w - 4, h - 4, (h - 4) / 2); x.fill(); x.stroke();
        x.fillStyle = fg; x.textBaseline = 'middle'; x.textAlign = 'center';
        x.fillText(text, w / 2, h / 2 + 3);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: true }));
        s.scale.set(size * w / h, size, 1);
        s.renderOrder = 5;
        return s;
    }

    function roundedPanel(w, h, r, depth, material) {
        const s = new THREE.Shape();
        const x = -w / 2, y = -h / 2;
        s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
        s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
        const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2, curveSegments: 6 });
        g.translate(0, 0, -depth / 2);
        return new THREE.Mesh(g, material);
    }

    function canvasScreen(w, h, cw, ch) {
        const c = doc.createElement('canvas'); c.width = cw; c.height = ch;
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
        return { mesh: m, ctx: c.getContext('2d'), tex, w: cw, h: ch };
    }

    function rr(x, X, Y, W, H, R) { x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); }

    /* île flottante */
    const islands = [];
    const pickables = [];
    function makeIsland(index, r) {
        const g = new THREE.Group();
        const topGeo = jitter(new THREE.CylinderGeometry(r, r * 0.95, 0.9, 11, 1), 0.25, 0.44);
        const top = new THREE.Mesh(topGeo, M.top);
        g.add(top);
        const rockGeo = jitter(new THREE.ConeGeometry(r * 0.95, r * 1.7, 11, 4), 0.6, 1e9);
        rockGeo.rotateX(Math.PI);
        const rock = new THREE.Mesh(rockGeo, M.rock);
        rock.position.y = -0.45 - r * 0.85;
        g.add(rock);
        // rochers et petits arbres sur le bord
        const decoCount = 4 + Math.floor(rnd() * 4);
        for (let k = 0; k < decoCount; k++) {
            const a = Math.PI * 1.05 + rnd() * Math.PI * 0.9, d = r * (0.7 + rnd() * 0.2);
            if (rnd() > 0.45) {
                const h = 0.9 + rnd() * 1.2;
                const tree = new THREE.Mesh(new THREE.ConeGeometry(0.35 + rnd() * 0.2, h, 6), rnd() > 0.6 ? M.pink : M.violet);
                tree.position.set(Math.cos(a) * d, 0.45 + h / 2, Math.sin(a) * d);
                g.add(tree);
            } else {
                const s = 0.25 + rnd() * 0.35;
                const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), M.rock);
                stone.position.set(Math.cos(a) * d, 0.45 + s * 0.5, Math.sin(a) * d);
                g.add(stone);
            }
        }
        const halo = glowSprite(C.pink, r * 3.2, 0.32);
        halo.position.y = -r * 1.3;
        g.add(halo);
        top.userData.station = index; rock.userData.station = index;
        pickables.push(top, rock);
        return g;
    }

    /* ---------- dioramas ---------- */
    const builders = [];

    // 0 · phare d'accueil
    builders.push((g) => {
        const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.15, 5.5, 12), M.white);
        tower.position.y = 3.2; g.add(tower);
        for (const y of [1.6, 3.4]) {
            const band = new THREE.Mesh(new THREE.CylinderGeometry(0.98 - y * 0.06, 1.02 - y * 0.06, 0.5, 12), M.pink);
            band.position.y = y + 0.45; g.add(band);
        }
        const deck = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.2, 12), M.ink);
        deck.position.y = 6.05; g.add(deck);
        const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.9, 12), M.gAmber);
        lamp.position.y = 6.6; g.add(lamp);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.9, 0.9, 12), M.pink);
        cap.position.y = 7.5; g.add(cap);
        const lg = glowSprite(C.amber, 5, 0.6); lg.position.y = 6.6; g.add(lg);
        const beamPivot = new THREE.Group(); beamPivot.position.y = 6.6; g.add(beamPivot);
        const beamGeo = new THREE.ConeGeometry(1.8, 15, 24, 1, true);
        beamGeo.translate(0, -7.5, 0); beamGeo.rotateZ(Math.PI / 2);
        const beamMat = new THREE.MeshBasicMaterial({ color: 0xffc9e2, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
        const beam = new THREE.Mesh(beamGeo, beamMat);
        beamPivot.add(beam);
        // portrait encadré qui flotte devant le phare
        const frame = new THREE.Group();
        frame.add(roundedPanel(2.7, 3.1, 0.3, 0.16, M.pink));
        const photoTex = new THREE.TextureLoader().load(portraitUrl);
        photoTex.colorSpace = THREE.SRGBColorSpace;
        photoTex.anisotropy = 4;
        const photo = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.8), new THREE.MeshBasicMaterial({ map: photoTex, toneMapped: false }));
        photo.position.z = 0.14; frame.add(photo);
        frame.position.set(-3.4, 3.4, 1.6); frame.rotation.y = 0.32;
        g.add(frame);
        const fg = glowSprite(C.pink, 6, 0.3); fg.position.set(-3.4, 3.4, 1.2); g.add(fg);
        const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 0.5, 8), M.deep);
        plinth.position.set(-3.4, 0.7, 1.6); g.add(plinth);
        return (t) => { beamPivot.rotation.y = t * 0.6; frame.position.y = 3.4 + Math.sin(t * 1.1) * 0.15; frame.rotation.y = 0.32 + Math.sin(t * 0.5) * 0.06; };
    });

    // 1 · parcours : piliers qui montent
    builders.push((g) => {
        const years = ['2023', '2024', '2025', '2026'];
        const caps = [];
        years.forEach((yr, k) => {
            const h = 1 + k * 0.9;
            const a = -0.9 + k * 0.6;
            const x = Math.sin(a) * 2.8, z = Math.cos(a) * 1.6 - 0.6;
            const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, h, 7), M.deep);
            pil.position.set(x, 0.45 + h / 2, z); g.add(pil);
            const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.22, 7), k === 3 ? M.gPink : M.gViolet);
            cap.position.set(x, 0.45 + h + 0.11, z); g.add(cap); caps.push(cap);
            const tag = label(yr, { size: 0.5, bg: k === 3 ? '#FF3D8B' : 'rgba(14,11,46,0.88)' });
            tag.position.set(x, 0.45 + h + 1, z); g.add(tag);
        });
        return (t) => { caps.forEach((c, k) => { c.position.y += Math.sin(t * 2 + k) * 0.002; }); };
    });

    // 2 · Mindairy : téléphone qui transcrit
    builders.push((g) => {
        const phone = new THREE.Group();
        const body = roundedPanel(3.1, 6.2, 0.45, 0.3, M.ink);
        phone.add(body);
        const scr = canvasScreen(2.8, 5.8, 420, 870);
        scr.mesh.position.z = 0.21; phone.add(scr.mesh);
        phone.position.set(0.4, 4.2, 0); phone.rotation.set(-0.08, -0.32, 0.04);
        g.add(phone);
        const bubbles = [];
        [[-2.6, 5.6, 0.8, M.white], [2.9, 3.4, 0.5, M.pink], [-2.2, 2.6, 1.2, M.violet]].forEach(([x, y, z, m], k) => {
            const b = new THREE.Group();
            b.add(roundedPanel(1.5, 0.9, 0.4, 0.2, m));
            for (let d = 0; d < 3; d++) {
                const dot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), m === M.white ? M.ink : M.white);
                dot.position.set(-0.32 + d * 0.32, 0, 0.17); b.add(dot);
            }
            b.position.set(x, y, z); b.userData.y = y; b.userData.k = k;
            g.add(b); bubbles.push(b);
        });
        const store = label(' App Store', { size: 0.55, bg: '#ffffff', fg: '#0E0B2E', border: 'rgba(0,0,0,0)' });
        store.position.set(0.4, 8.1, 0); g.add(store);

        const x = scr.ctx, W = scr.w, H = scr.h;
        let acc = 0;
        const lines = [];
        for (let i = 0; i < 9; i++) lines.push({ who: i % 3, w: 0.45 + Math.random() * 0.45 });
        function draw(t) {
            x.fillStyle = '#100C2C'; x.fillRect(0, 0, W, H);
            x.fillStyle = '#F3F1FC'; x.font = '700 44px "Funnel Display", sans-serif'; x.textBaseline = 'alphabetic';
            x.fillText('Mindairy', 34, 84);
            x.fillStyle = '#B9B4DB'; x.font = '500 24px "Funnel Sans", sans-serif';
            x.fillText("Réunion d'équipe", 34, 122);
            // pastille d'enregistrement
            x.fillStyle = 'rgba(255,61,139,0.16)'; rr(x, 34, 146, 230, 46, 23);
            x.fillStyle = Math.sin(t * 5) > -0.2 ? '#FF3D8B' : '#7a2550';
            x.beginPath(); x.arc(60, 169, 9, 0, Math.PI * 2); x.fill();
            const secs = 768 + Math.floor(t);
            x.fillStyle = '#FFD1E3'; x.font = '600 22px "Funnel Sans", sans-serif';
            x.fillText(`En cours  ${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`, 80, 177);
            // onde audio
            const bars = 34, bw = (W - 68) / bars;
            for (let i = 0; i < bars; i++) {
                const v = Math.abs(Math.sin(t * 3.1 + i * 0.55) * Math.sin(t * 1.7 + i * 0.23)) * 0.85 + 0.08;
                const bh = v * 120;
                x.fillStyle = i % 5 === 0 ? '#FF3D8B' : '#8577FF';
                rr(x, 34 + i * bw + 2, 290 - bh / 2, bw - 5, bh, 4);
            }
            // transcription qui défile
            x.fillStyle = '#F3F1FC'; x.font = '700 28px "Funnel Display", sans-serif';
            x.fillText('Transcription', 34, 400);
            x.save(); x.beginPath(); x.rect(0, 420, W, 300); x.clip();
            const off = (t * 22) % 70;
            const cols = ['#FFB547', '#8577FF', '#FF3D8B'];
            for (let i = 0; i < 6; i++) {
                const L = lines[(i + Math.floor(t * 22 / 70)) % lines.length];
                const y = 440 + i * 70 - off;
                x.fillStyle = cols[L.who]; x.beginPath(); x.arc(56, y + 18, 18, 0, Math.PI * 2); x.fill();
                x.fillStyle = 'rgba(243,241,252,0.85)'; rr(x, 90, y + 6, (W - 130) * L.w, 12, 6);
                x.fillStyle = 'rgba(185,180,219,0.5)'; rr(x, 90, y + 26, (W - 130) * L.w * 0.7, 10, 5);
            }
            x.restore();
            // résumé IA
            x.fillStyle = '#FF3D8B'; rr(x, 34, 735, W - 68, 104, 22);
            x.fillStyle = '#fff'; x.font = '700 26px "Funnel Display", sans-serif';
            x.fillText('Résumé IA prêt', 60, 778);
            x.font = '500 21px "Funnel Sans", sans-serif'; x.fillStyle = 'rgba(255,255,255,0.88)';
            x.fillText('3 décisions, 5 actions, 4 pôles', 60, 812);
            scr.tex.needsUpdate = true;
        }
        draw(0);
        return (t, dt, near) => {
            bubbles.forEach((b) => { b.position.y = b.userData.y + Math.sin(t * 1.4 + b.userData.k * 2) * 0.25; b.rotation.y = Math.sin(t * 0.8 + b.userData.k) * 0.25; });
            phone.rotation.y = -0.32 + Math.sin(t * 0.5) * 0.06;
            if (near) { acc += dt; if (acc > 1 / 24) { acc = 0; draw(t); } }
        };
    });

    // 3 · CRM : graphique 3D
    builders.push((g) => {
        const base = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.25, 3.6), M.ink);
        base.position.y = 0.6; g.add(base);
        const grid = new THREE.GridHelper(6, 6, 0x8577ff, 0x3a2e8c);
        grid.position.y = 0.74; grid.scale.z = 3.4 / 6; g.add(grid);
        const heights = [1.3, 2.1, 1.7, 3.0, 2.5, 3.8];
        const bars = heights.map((h, k) => {
            const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(C.violet).lerp(new THREE.Color(C.pink), k / 5), roughness: 0.45, emissive: new THREE.Color(C.violet).lerp(new THREE.Color(C.pink), k / 5), emissiveIntensity: 0.25 });
            const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1, 0.62), m);
            b.geometry.translate(0, 0.5, 0);
            b.position.set(-2.5 + k, 0.74, 0.3);
            b.userData.h = h; b.scale.y = 0.05;
            g.add(b);
            return b;
        });
        // courbe de tendance
        const pts = heights.map((h, k) => new THREE.Vector3(-2.5 + k, 0.74 + h + 0.45, 0.3));
        const curve = new THREE.CatmullRomCurve3(pts);
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 60, 0.05, 6), M.gAmber);
        g.add(tube);
        tube.scale.y = 0.05; tube.position.y = 0;
        // anneau « camembert »
        const pie = new THREE.Group();
        const parts = [[0.42, M.gViolet], [0.28, M.gPink], [0.18, M.gAmber], [0.12, M.white]];
        let a0 = 0;
        parts.forEach(([f, m]) => {
            const arc = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.28, 8, 40, f * Math.PI * 2 - 0.06), m);
            arc.rotation.z = a0; a0 += f * Math.PI * 2;
            pie.add(arc);
        });
        pie.position.set(2.6, 5.6, -1.2); g.add(pie);
        const tag = label('Pipeline commercial', { size: 0.5 }); tag.position.set(-1.0, 5.9, 0.3); g.add(tag);
        let grow = 0;
        return (t, dt, near, focus) => {
            grow = lerp(grow, focus > 0.5 ? 1 : 0.05, 1 - Math.exp(-dt * 2.5));
            bars.forEach((b, k) => {
                const target = b.userData.h * (0.85 + Math.sin(t * 1.2 + k) * 0.08);
                b.scale.y = Math.max(0.05, target * clamp(grow * 1.4 - k * 0.08, 0, 1));
            });
            tube.scale.y = clamp((grow - 0.6) * 2.5, 0.02, 1);
            tube.position.y = (1 - tube.scale.y) * 0.74;
            pie.rotation.y = Math.sin(t * 0.6) * 0.5;
            pie.rotation.z = t * 0.25;
        };
    });

    // 4 · SSD Drive Sync : SSD → tableur
    builders.push((g) => {
        const ssds = [];
        for (let k = 0; k < 3; k++) {
            const s = new THREE.Group();
            s.add(new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.32, 1.2), M.ink));
            const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.34, 1.22), M.gPink);
            stripe.position.x = -0.55; s.add(stripe);
            s.position.set(-2.8, 1.0 + k * 0.9, 0.6 - k * 0.3); s.rotation.y = 0.25;
            g.add(s); ssds.push(s);
        }
        const sheet = new THREE.Group();
        const frame = roundedPanel(4.2, 3.6, 0.25, 0.18, M.white);
        sheet.add(frame);
        const header = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.38, 0.05), M.deep);
        header.position.set(0, 1.4, 0.15); sheet.add(header);
        const cells = [];
        const cellGeo = new THREE.BoxGeometry(0.56, 0.34, 0.05);
        for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
            const m = new THREE.MeshStandardMaterial({ color: 0xd9d5f5, emissive: C.amber, emissiveIntensity: 0, roughness: 0.6 });
            const cell = new THREE.Mesh(cellGeo, m);
            cell.position.set(-1.6 + c * 0.64, 0.95 - r * 0.45, 0.15);
            sheet.add(cell); cells.push(cell);
        }
        sheet.position.set(1.7, 3.0, -0.4); sheet.rotation.y = -0.3;
        g.add(sheet);
        const tag = label('Google Sheets', { size: 0.48 }); tag.position.set(1.7, 5.4, -0.4); g.add(tag);
        // tubes + paquets
        const flows = ssds.map((s, k) => {
            const a = s.position.clone().add(new THREE.Vector3(0.95, 0, 0));
            const b = new THREE.Vector3(-0.2, 3.6 - k * 0.6, -0.1);
            const curve = new THREE.CubicBezierCurve3(a, a.clone().add(new THREE.Vector3(1.3, 0.4, 0.3)), b.clone().add(new THREE.Vector3(-1.2, 0, 0.3)), b);
            g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 30, 0.05, 6), M.violet));
            const dot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), M.gAmber);
            g.add(dot);
            return { curve, dot, k };
        });
        let lit = 0, acc = 0;
        return (t, dt, near) => {
            flows.forEach((f) => { const u = (t * 0.45 + f.k / 3) % 1; f.dot.position.copy(f.curve.getPoint(u)); });
            ssds.forEach((s, k) => { s.position.y = 1.0 + k * 0.9 + Math.sin(t * 1.3 + k) * 0.06; });
            if (!near) return;
            acc += dt;
            if (acc > 0.14) {
                acc = 0;
                cells[lit % cells.length].material.emissiveIntensity = 1.3;
                lit++;
                if (lit % cells.length === 0) cells.forEach((c) => { c.material.emissiveIntensity = 0; });
            }
            cells.forEach((c) => { if (c.material.emissiveIntensity > 0.35) c.material.emissiveIntensity -= dt * 0.25; });
        };
    });

    // 5 · Kubiq : du navigateur au téléphone
    builders.push((g) => {
        const browser = new THREE.Group();
        browser.add(roundedPanel(4.6, 3.1, 0.2, 0.18, M.ink));
        const bs = canvasScreen(4.3, 2.75, 640, 410);
        bs.mesh.position.z = 0.15; browser.add(bs.mesh);
        browser.position.set(-1.6, 2.6, -0.3); browser.rotation.y = 0.28;
        g.add(browser);
        const phone = new THREE.Group();
        phone.add(roundedPanel(1.5, 3, 0.25, 0.2, M.ink));
        const ps = canvasScreen(1.32, 2.8, 220, 466);
        ps.mesh.position.z = 0.16; phone.add(ps.mesh);
        phone.position.set(2.5, 2.2, 0.6); phone.rotation.y = -0.35;
        g.add(phone);
        const feed = (s, mobile) => {
            const x = s.ctx, W = s.w, H = s.h;
            x.fillStyle = '#F4F2FF'; x.fillRect(0, 0, W, H);
            x.fillStyle = '#2B2370'; x.fillRect(0, 0, W, mobile ? 58 : 46);
            x.fillStyle = '#fff'; x.font = `700 ${mobile ? 26 : 24}px "Funnel Display", sans-serif`;
            x.fillText('kubiq', mobile ? 18 : 22, mobile ? 38 : 31);
            if (!mobile) { ['#FF6B6B', '#FFB547', '#4ADE80'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(W - 70 + i * 22, 23, 6, 0, 7); x.fill(); }); }
            const cols = mobile ? 1 : 2, cw = (W - 24 * (cols + 1)) / cols;
            for (let i = 0; i < (mobile ? 3 : 4); i++) {
                const cx = 24 + (i % cols) * (cw + 24), cy = (mobile ? 76 : 66) + Math.floor(i / cols) * (mobile ? 128 : 170);
                x.fillStyle = '#fff'; rr(x, cx, cy, cw, mobile ? 112 : 150, 14);
                x.fillStyle = i % 2 ? '#FF3D8B' : '#8577FF'; x.beginPath(); x.arc(cx + 26, cy + 26, 14, 0, 7); x.fill();
                x.fillStyle = '#2B2370'; rr(x, cx + 50, cy + 18, cw * 0.45, 10, 5);
                x.fillStyle = '#C9C3F0'; rr(x, cx + 16, cy + 52, cw - 32, 9, 4); rr(x, cx + 16, cy + 70, (cw - 32) * 0.7, 9, 4);
                if (!mobile) { x.fillStyle = '#E8E4FF'; rr(x, cx + 16, cy + 92, cw - 32, 42, 8); }
            }
            s.tex.needsUpdate = true;
        };
        feed(bs, false); feed(ps, true);
        const a = new THREE.Vector3(0.5, 3.6, 0.1), b = new THREE.Vector3(2.2, 3.4, 0.7);
        const arc = new THREE.QuadraticBezierCurve3(a, new THREE.Vector3(1.3, 6.2, 0.4), b);
        const dots = [];
        for (let k = 0; k < 7; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), k % 2 ? M.gPink : M.gViolet); g.add(d); dots.push(d); }
        const tag = label('React vers React Native', { size: 0.46 }); tag.position.set(0.5, 6.6, 0.2); g.add(tag);
        return (t) => {
            dots.forEach((d, k) => d.position.copy(arc.getPoint((t * 0.35 + k / dots.length) % 1)));
            phone.position.y = 2.2 + Math.sin(t * 1.2) * 0.1;
        };
    });

    // 6 · DB Mapper : base de données + paquet
    builders.push((g) => {
        const disks = [];
        for (let k = 0; k < 3; k++) {
            const d = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.75, 24), k === 2 ? M.violet : M.deep);
            d.position.set(-1.4, 1.0 + k * 0.95, 0); g.add(d);
            const ring = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.05, 6, 40), M.gPink);
            ring.rotation.x = Math.PI / 2; ring.position.set(-1.4, 1.38 + k * 0.95, 0); g.add(ring);
            disks.push(d);
        }
        // terminal qui génère les entités
        const term = new THREE.Group();
        term.add(roundedPanel(4.4, 3.0, 0.22, 0.2, M.ink));
        const ts = canvasScreen(4.1, 2.7, 600, 395);
        ts.mesh.position.z = 0.16; term.add(ts.mesh);
        term.position.set(1.9, 3.5, 0.2); term.rotation.y = -0.22;
        g.add(term);
        const tag = label('Packagist', { size: 0.48 }); tag.position.set(1.9, 5.5, 0.2); g.add(tag);
        const link = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.1, 3.0, 0), new THREE.Vector3(0.1, 4.4, 0.2), new THREE.Vector3(0.1, 3.6, 0.3));
        g.add(new THREE.Mesh(new THREE.TubeGeometry(link, 20, 0.04, 6), M.violet));
        const out = [
            ['#B9B4DB', '$ php bin/console dbmapper:generate-entities'],
            ['#B9B4DB', 'Analyse du schéma de la base…'],
            ['#FFB547', 'Tables ManyToMany : user_roles, post_tags'],
            ['#7CF0B0', '+ User.php  [2 OneToMany] [1 ManyToMany]'],
            ['#7CF0B0', '+ Post.php  [1 OneToMany] [1 ManyToMany]'],
            ['#7CF0B0', '+ Comment.php'],
            ['#FF8FB8', 'Base synchronisée avec le mapping.'],
            ['#F3F1FC', 'Génération terminée.']
        ];
        let shown = -1;
        function drawTerm(n, caret) {
            const x = ts.ctx, W = ts.w, H = ts.h;
            x.fillStyle = '#0D0A26'; x.fillRect(0, 0, W, H);
            x.fillStyle = '#1C1750'; x.fillRect(0, 0, W, 38);
            ['#FF6B6B', '#FFB547', '#4ADE80'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(22 + i * 22, 19, 6, 0, 7); x.fill(); });
            x.fillStyle = '#B9B4DB'; x.font = '600 17px "Funnel Sans", sans-serif'; x.fillText('dbmapper', 96, 25);
            x.font = '500 19px ui-monospace, "Cascadia Mono", Consolas, monospace';
            for (let i = 0; i <= Math.min(n, out.length - 1); i++) {
                x.fillStyle = out[i][0]; x.fillText(out[i][1], 20, 72 + i * 40);
            }
            if (caret && n < out.length) { x.fillStyle = '#FF3D8B'; x.fillRect(20, 58 + (n + 1) * 40, 11, 20); }
            ts.tex.needsUpdate = true;
        }
        drawTerm(out.length - 1, false);
        let acc = 0, blink = 0;
        return (t, dt, near) => {
            disks.forEach((d, k) => { d.rotation.y = t * (0.2 + k * 0.1); });
            term.position.y = 3.5 + Math.sin(t * 1.1) * 0.08;
            if (!near) return;
            acc += dt; blink += dt;
            if (acc > (shown >= out.length - 1 ? 2.2 : 0.55)) { acc = 0; shown = shown >= out.length - 1 ? -1 : shown + 1; drawTerm(shown, true); }
            else if (blink > 0.4) { blink = 0; drawTerm(shown, Math.floor(t * 2.5) % 2 === 0); }
        };
    });

    // 7 · GestTravaux : chantier
    builders.push((g) => {
        const house = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.9, 2.1), M.white);
        house.position.set(-1.3, 1.4, 0.3); g.add(house);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.3, 4), M.pink);
        roof.rotation.y = Math.PI / 4; roof.position.set(-1.3, 3.0, 0.3); roof.scale.z = 0.85; g.add(roof);
        [[-1.9, 1.5], [-0.7, 1.5]].forEach(([x, y]) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), M.gAmber); w.position.set(x, y, 1.36); g.add(w); });
        const door = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.9), M.deep); door.position.set(-1.3, 0.9, 1.36); g.add(door);
        const mast = new THREE.Mesh(new THREE.BoxGeometry(0.28, 6.4, 0.28), M.amber);
        mast.position.set(2.0, 3.6, -0.6); g.add(mast);
        const jibPivot = new THREE.Group(); jibPivot.position.set(2.0, 6.7, -0.6); g.add(jibPivot);
        const jib = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 0.22), M.amber); jib.position.x = -1.6; jibPivot.add(jib);
        const counter = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.5), M.ink); counter.position.x = 0.9; jibPivot.add(counter);
        const hookPivot = new THREE.Group(); hookPivot.position.x = -3.4; jibPivot.add(hookPivot);
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.2, 4), M.white); cable.position.y = -1.1; hookPivot.add(cable);
        const load = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.45, 0.7), M.violet); load.position.y = -2.4; hookPivot.add(load);
        return (t) => { jibPivot.rotation.y = Math.sin(t * 0.35) * 0.6; hookPivot.rotation.z = Math.sin(t * 1.3) * 0.08; };
    });

    // 8 · Arcade : borne qui joue toute seule
    builders.push((g) => {
        const cab = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.8, 1.9), M.deep);
        body.position.y = 2.4; cab.add(body);
        const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 5.0, 2.0), M.pink); sideL.position.set(-1.33, 2.5, 0); cab.add(sideL);
        const sideR = sideL.clone(); sideR.position.x = 1.33; cab.add(sideR);
        const marquee = canvasScreen(2.4, 0.7, 384, 112);
        marquee.mesh.position.set(0, 4.45, 0.96); cab.add(marquee.mesh);
        {
            const x = marquee.ctx; const gr = x.createLinearGradient(0, 0, 384, 0);
            gr.addColorStop(0, '#FF3D8B'); gr.addColorStop(1, '#8577FF');
            x.fillStyle = gr; x.fillRect(0, 0, 384, 112);
            x.fillStyle = '#fff'; x.font = '800 58px "Funnel Display", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
            x.fillText('Arcade', 192, 60); marquee.tex.needsUpdate = true;
        }
        const scr = canvasScreen(2.1, 2.2, 256, 268);
        scr.mesh.position.set(0, 2.95, 0.97); scr.mesh.rotation.x = -0.12; cab.add(scr.mesh);
        const panel = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.35, 1.0), M.ink);
        panel.position.set(0, 1.75, 1.2); panel.rotation.x = 0.35; cab.add(panel);
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 6), M.white); stick.position.set(-0.6, 2.05, 1.25); cab.add(stick);
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), M.gPink); ball.position.set(-0.6, 2.27, 1.25); cab.add(ball);
        [0.3, 0.7].forEach((bx, k) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 12), k ? M.gAmber : M.gViolet); b.position.set(bx, 1.98, 1.3); b.rotation.x = 0.35; cab.add(b); });
        cab.position.y = 0.45; cab.rotation.y = 0.12; cab.scale.setScalar(1.15);
        g.add(cab);
        const glow = glowSprite(C.violet, 6, 0.35); glow.position.set(0, 3.4, 1.4); g.add(glow);

        // mini casse-briques automatique
        const x = scr.ctx, W = scr.w, H = scr.h;
        const cols = 7, rows = 6, bw = (W - 16) / cols, bh = 16;
        const colors = ['#FF3D8B', '#FF6FA8', '#FF8FB8', '#FFB547', '#8577FF', '#C9C3FF'];
        let bricks, score = 0;
        const reset = () => { bricks = Array.from({ length: rows * cols }, () => true); };
        reset();
        const b = { x: W / 2, y: H - 60, vx: 150, vy: -170 };
        let px = W / 2;
        let acc = 0;
        function step(dt) {
            b.x += b.vx * dt; b.y += b.vy * dt;
            if (b.x < 6 || b.x > W - 6) { b.vx *= -1; b.x = clamp(b.x, 6, W - 6); }
            if (b.y < 34) { b.vy = Math.abs(b.vy); }
            px = lerp(px, b.x + Math.sin(b.y * 0.05) * 14, 1 - Math.exp(-dt * 9));
            if (b.y > H - 26 && b.vy > 0) { b.vy = -Math.abs(b.vy); b.vx += (b.x - px) * 2.2; b.vx = clamp(b.vx, -220, 220); if (Math.abs(b.vx) < 60) b.vx = 60 * Math.sign(b.vx || 1); }
            const c = Math.floor((b.x - 8) / bw), r = Math.floor((b.y - 40) / (bh + 4));
            if (r >= 0 && r < rows && c >= 0 && c < cols && bricks[r * cols + c]) {
                bricks[r * cols + c] = false; b.vy *= -1; score += 10 * (rows - r);
                if (bricks.filter(Boolean).length < cols * rows * 0.35) reset();
            }
        }
        function draw() {
            x.fillStyle = '#0D0A26'; x.fillRect(0, 0, W, H);
            x.fillStyle = '#F3F1FC'; x.font = '700 16px "Funnel Display", sans-serif'; x.textBaseline = 'alphabetic';
            x.fillText(`Score ${score}`, 10, 22);
            for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
                if (!bricks[r * cols + c]) continue;
                x.fillStyle = colors[r]; rr(x, 8 + c * bw + 2, 40 + r * (bh + 4), bw - 4, bh, 3);
            }
            x.fillStyle = '#FF3D8B'; rr(x, px - 28, H - 20, 56, 8, 4);
            x.fillStyle = '#fff'; x.beginPath(); x.arc(b.x, b.y, 5, 0, 7); x.fill();
            scr.tex.needsUpdate = true;
        }
        draw();
        return (t, dt, near) => {
            if (!near) return;
            const d = Math.min(dt, 0.05);
            step(d / 2); step(d / 2);
            acc += dt; if (acc > 1 / 30) { acc = 0; draw(); }
        };
    });

    // 9 · Compétences : système en orbite
    builders.push((g) => {
        const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 1), M.gViolet);
        core.position.y = 4; g.add(core);
        const shell = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.5, 1)), new THREE.LineBasicMaterial({ color: C.pink, transparent: true, opacity: 0.6 }));
        shell.position.y = 4; g.add(shell);
        { const gs = glowSprite(C.violet, 7, 0.5); gs.position.y = 4; g.add(gs); }
        const names = ['React', 'Symfony', 'AWS', 'Next.js', 'n8n', 'Docker', 'OpenAI', 'TypeScript'];
        const orbits = [];
        names.forEach((n, k) => {
            const ring = k % 3;
            const radius = 2.4 + ring * 1.0;
            const tilt = [0.25, -0.35, 0.55][ring];
            const s = label(n, { size: 0.4, bg: k % 2 ? 'rgba(14,11,46,0.9)' : 'rgba(133,119,255,0.92)' });
            g.add(s);
            const idx = Math.floor(k / 3), count = ring === 2 ? 2 : 3;
            orbits.push({ s, radius, tilt, speed: 0.16, phase: (idx / count) * Math.PI * 2 + ring * 1.05 });
        });
        [2.4, 3.4, 4.4].forEach((r, k) => {
            const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.02, 4, 80), new THREE.MeshBasicMaterial({ color: C.violet, transparent: true, opacity: 0.35 }));
            ring.rotation.x = Math.PI / 2 + [0.25, -0.35, 0.55][k]; ring.position.y = 4; g.add(ring);
        });
        return (t) => {
            core.rotation.y = t * 0.4; shell.rotation.y = -t * 0.25; shell.rotation.x = t * 0.15;
            orbits.forEach((o) => {
                const a = o.phase + t * o.speed;
                const v = new THREE.Vector3(Math.cos(a) * o.radius, 0, Math.sin(a) * o.radius);
                v.applyAxisAngle(new THREE.Vector3(1, 0, 0), o.tilt);
                o.s.position.set(v.x, 4 + v.y, v.z);
            });
        };
    });

    // 10 · Contact : portail
    builders.push((g) => {
        const portal = new THREE.Group(); portal.position.y = 3.6; g.add(portal);
        portal.add(new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.28, 12, 64), M.gPink));
        portal.add(new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.05, 6, 64), M.gAmber));
        const disc = new THREE.Mesh(new THREE.CircleGeometry(2.2, 48), new THREE.MeshBasicMaterial({ color: 0x8577ff, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
        portal.add(disc);
        const n = 260, pos = new Float32Array(n * 3), seeds = [];
        for (let i = 0; i < n; i++) seeds.push({ a: Math.random() * Math.PI * 2, r: Math.random(), s: 0.3 + Math.random() * 0.6 });
        const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffc9e2, size: 0.09, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
        portal.add(pts);
        // enveloppe
        const env = new THREE.Group();
        env.add(new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.85, 0.1), M.white));
        const flapShape = new THREE.Shape(); flapShape.moveTo(-0.65, 0.42); flapShape.lineTo(0.65, 0.42); flapShape.lineTo(0, -0.1); flapShape.lineTo(-0.65, 0.42);
        const flap = new THREE.Mesh(new THREE.ShapeGeometry(flapShape), M.pink); flap.position.z = 0.06; env.add(flap);
        g.add(env);
        return (t) => {
            portal.rotation.y = Math.sin(t * 0.4) * 0.2;
            for (let i = 0; i < n; i++) {
                const p = seeds[i];
                const r = 2.1 * ((p.r + t * p.s * 0.25) % 1);
                const a = p.a + t * p.s + (1 - r / 2.1) * 3;
                pos[i * 3] = Math.cos(a) * (2.1 - r); pos[i * 3 + 1] = Math.sin(a) * (2.1 - r); pos[i * 3 + 2] = 0;
            }
            pg.attributes.position.needsUpdate = true;
            const u = (t * 0.18) % 1;
            env.position.set(Math.sin(u * Math.PI * 2) * 0.6, 3.6 + Math.cos(u * Math.PI * 2) * 0.3, lerp(4, -4, u));
            env.rotation.y = Math.sin(t) * 0.3;
            env.scale.setScalar(Math.sin(u * Math.PI) * 1.1 + 0.05);
        };
    });

    /* ---------- placement des îles ---------- */
    const P = [];      // centre de chaque île
    const updaters = [];
    for (let i = 0; i < N; i++) {
        const pos = new THREE.Vector3(i === 0 ? 0 : (i % 2 ? 13 : -13), Math.sin(i * 0.8) * 3.5, -i * 42);
        P.push(pos);
        const r = i === 0 ? 5.2 : 4.6;
        const g = new THREE.Group();
        g.position.copy(pos);
        g.add(makeIsland(i, r));
        const build = builders[i] || (() => () => {});
        updaters.push(build(g) || (() => {}));
        g.userData.base = pos.y;
        scene.add(g);
        islands.push(g);
    }

    /* rochers flottants pour la profondeur */
    {
        const geo = new THREE.DodecahedronGeometry(1, 0);
        const count = 70;
        const inst = new THREE.InstancedMesh(geo, M.rock, count);
        const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
        for (let k = 0; k < count; k++) {
            const z = 30 - rnd() * (N * 42 + 40);
            const side = rnd() > 0.5 ? 1 : -1;
            p.set(side * (22 + rnd() * 40), -14 + rnd() * 30, z);
            q.setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, rnd() * 3));
            const sc = 0.4 + rnd() * 1.8; s.set(sc, sc * (0.6 + rnd() * 0.6), sc);
            m4.compose(p, q, s); inst.setMatrixAt(k, m4);
        }
        scene.add(inst);
    }

    /* ---------- trajectoire de la caméra ---------- */
    const camPts = [], lookPts = [];
    for (let i = 0; i < N; i++) {
        const side = i === 0 ? 0 : (i % 2 ? 1 : -1);
        const off = i === 0 ? new THREE.Vector3(-2, 6.5, 21) : new THREE.Vector3(side * 3, 5.2, 15.5);
        camPts.push(P[i].clone().add(off));
        lookPts.push(P[i].clone().add(new THREE.Vector3(0, i === 0 ? 3.6 : 3, 0)));
        // chaque île tourne sa face avant vers la caméra qui s'arrête devant elle
        islands[i].rotation.y = Math.atan2(camPts[i].x - P[i].x, camPts[i].z - P[i].z) + (i === 0 ? 0.35 : 0);
    }
    const path = [];
    for (let i = 0; i < N; i++) {
        path.push(camPts[i]);
        if (i < N - 1) {
            const mid = camPts[i].clone().lerp(camPts[i + 1], 0.5);
            mid.y = Math.max(camPts[i].y, camPts[i + 1].y) + 3.5;
            path.push(mid);
        }
    }
    const curve = new THREE.CatmullRomCurve3(path, false, 'centripetal');

    /* ---------- cadrage ---------- */
    let W = 0, H = 0, mobile = false;
    function resize() {
        W = window.innerWidth; H = window.innerHeight;
        mobile = W < 760 || (W < 1100 && H > W);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5));
        renderer.setSize(W, H, false);
        camera.aspect = W / H;
        camera.fov = mobile ? 58 : 46;
        // décale le centre de l'image : à droite du panneau sur ordinateur, au-dessus sur mobile
        if (mobile) camera.setViewOffset(W, H, 0, H * 0.2, W, H);
        else camera.setViewOffset(W, H, -Math.min(W * 0.2, 320), 0, W, H);
        camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    /* ---------- interactions : clic sur une île, parallaxe ---------- */
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let downAt = null;

    function pick(ev) {
        ndc.set((ev.clientX / W) * 2 - 1, -(ev.clientY / H) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(pickables, false)[0];
        return hit ? hit.object.userData.station : -1;
    }
    canvas.addEventListener('pointerdown', (e) => { downAt = { x: e.clientX, y: e.clientY }; });
    canvas.addEventListener('pointerup', (e) => {
        if (!downAt || Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 8) return;
        downAt = null;
        const i = pick(e);
        if (i >= 0 && i !== Math.round(progress)) go(i);
    });
    let hoverTick = 0;
    window.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'mouse') {
            mouse.tx = (e.clientX / W) * 2 - 1;
            mouse.ty = (e.clientY / H) * 2 - 1;
            if (e.target === canvas && ++hoverTick % 3 === 0) canvas.style.cursor = pick(e) >= 0 ? 'pointer' : '';
        }
    }, { passive: true });

    /* ---------- boucle ---------- */
    let lastT = performance.now();
    let eased = progress;
    let intro = reduceMQ.matches || startAt > 0 ? 1 : 0;
    const introFrom = camPts[0].clone().add(new THREE.Vector3(-6, 22, 46));
    const camPos = new THREE.Vector3(), look = new THREE.Vector3(), tmp = new THREE.Vector3();
    let running = true, firstFrame = true, time = 0;

    function dwell(p) {
        const i = Math.floor(p), f = p - i;
        return i + smooth(0.14, 0.86, f);
    }

    function frame() {
        if (!running) return;
        requestAnimationFrame(frame);
        const nowT = performance.now(); const dt = Math.min((nowT - lastT) / 1000, 0.1); lastT = nowT;
        const still = reduceMQ.matches;
        time += still ? 0 : dt;

        eased = firstFrame && startAt > 0 ? progress : lerp(eased, progress, 1 - Math.exp(-dt * (still ? 30 : 4.2)));
        const u = clamp(dwell(clamp(eased, 0, N - 1)), 0, N - 1);

        curve.getPoint(u / (N - 1), camPos);
        const i0 = Math.floor(u), i1 = Math.min(N - 1, i0 + 1);
        look.copy(lookPts[i0]).lerp(lookPts[i1], u - i0);
        look.y += Math.sin((u - i0) * Math.PI) * 3.5; // regard à l'horizon pendant le vol

        mouse.x = lerp(mouse.x, mouse.tx, 1 - Math.exp(-dt * 3));
        mouse.y = lerp(mouse.y, mouse.ty, 1 - Math.exp(-dt * 3));
        const back = mobile ? (W < 760 ? 1.22 : 1.05) : 1;
        tmp.copy(camPos).sub(look).multiplyScalar(back).add(look);
        camPos.copy(tmp);
        if (!still) { camPos.x += mouse.x * 1.4; camPos.y -= mouse.y * 0.8; }

        if (intro < 1) {
            intro = Math.min(1, intro + dt / 2.4);
            const k = 1 - Math.pow(1 - intro, 3);
            camPos.lerpVectors(introFrom, camPos, k);
        }
        camera.position.copy(camPos);
        camera.lookAt(look);
        skyGroup.position.copy(camPos);

        for (let i = 0; i < N; i++) {
            const dist = Math.abs(eased - i);
            const near = dist < 1.4;
            const isl = islands[i];
            if (!still) isl.position.y = isl.userData.base + Math.sin(time * 0.6 + i) * 0.25;
            if (near || dist < 2.5) updaters[i](time, still ? 0 : dt, near, 1 - Math.min(1, dist));
        }

        renderer.render(scene, camera);
        if (firstFrame) {
            firstFrame = false;
            loader.classList.add('done');
            stations[0].classList.add('in');
        }
    }

    doc.addEventListener('visibilitychange', () => {
        if (doc.hidden) { running = false; }
        else if (!running) { running = true; lastT = performance.now(); frame(); }
    });

    renderer.domElement.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        running = false;
        doc.documentElement.classList.add('no-webgl');
    });

    frame();
}
