/* Moussa.dev — scripts partagés (accueil + pages projet) */
(function () {
    'use strict';

    var root = document.documentElement;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function $(sel, ctx) { return (ctx || document).querySelector(sel); }
    function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

    /* ---------- thème ---------- */
    var themeToggle = $('#themeToggle');
    var themeMeta = $('meta[name="theme-color"]');

    function currentTheme() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#16133A' : '#E8E6F0');
        if (themeToggle) {
            var icon = themeToggle.querySelector('i');
            if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre');
        }
    }

    (function initTheme() {
        var saved = null;
        try { saved = localStorage.getItem('theme'); } catch (e) { /* stockage indisponible */ }
        if (saved !== 'dark' && saved !== 'light') saved = 'dark';
        applyTheme(saved);
    })();

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            var next = currentTheme() === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('theme', next); } catch (e) { /* ignore */ }
        });
    }

    /* ---------- menu mobile ---------- */
    var hamburger = $('#hamburger');
    var navMenu = $('#navMenu');

    function setMenu(open) {
        if (!hamburger || !navMenu) return;
        navMenu.classList.toggle('active', open);
        hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
        hamburger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
        document.body.classList.toggle('menu-open', open);
    }

    if (hamburger && navMenu) {
        if (hamburger.tagName !== 'BUTTON') {
            hamburger.setAttribute('role', 'button');
            hamburger.setAttribute('tabindex', '0');
        }
        hamburger.addEventListener('click', function () {
            setMenu(!navMenu.classList.contains('active'));
        });
        hamburger.addEventListener('keydown', function (e) {
            if (hamburger.tagName !== 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                setMenu(!navMenu.classList.contains('active'));
            }
        });
        $all('.nav-link', navMenu).forEach(function (link) {
            link.addEventListener('click', function () { setMenu(false); });
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                setMenu(false);
                hamburger.focus();
            }
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth > 860 && navMenu.classList.contains('active')) setMenu(false);
        });
    }

    /* ---------- barre de nav, retour en haut, paquet sur le fil ---------- */
    var navbar = $('#navbar');
    var backToTop = $('#backToTop');
    var flow = $('.flow');
    var packet = $('#flowPacket');
    var wire = $('.flow-wire');
    var ticking = false;

    function onScroll() {
        var y = window.pageYOffset || document.documentElement.scrollTop;
        if (navbar) navbar.classList.toggle('scrolled', y > 16);
        if (backToTop) backToTop.classList.toggle('show', y > 600);

        if (flow && packet && wire) {
            var rect = wire.getBoundingClientRect();
            var focus = window.innerHeight * 0.45;
            var p = (focus - rect.top) / Math.max(rect.height, 1);
            p = Math.min(1, Math.max(0, p));
            packet.style.transform = 'translate3d(0,' + (p * (rect.height - 12)).toFixed(1) + 'px,0)';
        }
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
        });
    }

    /* ---------- lien actif dans la nav ---------- */
    var sections = $all('main section[id]');
    if (sections.length && 'IntersectionObserver' in window) {
        var linkFor = {};
        $all('.nav-link').forEach(function (l) {
            var h = l.getAttribute('href') || '';
            if (h.charAt(0) === '#') linkFor[h.slice(1)] = l;
        });
        var visible = {};
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
            var activeId = null;
            sections.forEach(function (s) { if (!activeId && visible[s.id]) activeId = s.id; });
            Object.keys(linkFor).forEach(function (id) { linkFor[id].classList.toggle('active', id === activeId); });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(function (s) { spy.observe(s); });
    }

    /* ---------- copier l'email ---------- */
    var toast = $('#toast');
    var toastTimer;
    function showToast(msg) {
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast';
            toast.setAttribute('role', 'status');
            document.body.appendChild(toast);
        }
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise(function (resolve, reject) {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
            document.body.removeChild(ta);
        });
    }

    var copyBtn = $('#copyMail');
    if (copyBtn) {
        copyBtn.addEventListener('click', function () {
            var label = copyBtn.querySelector('span');
            copyText(copyBtn.getAttribute('data-copy')).then(function () {
                showToast('Adresse copiée');
                if (label) { label.textContent = 'Copiée'; setTimeout(function () { label.textContent = 'Copier'; }, 2000); }
            }, function () {
                showToast('Copie impossible, sélectionne l’adresse à la main');
            });
        });
    }

    /* ---------- graphe de nœuds (accueil) ---------- */
    var graph = $('#graph');
    if (graph) initGraph(graph);

    function initGraph(graph) {
        var svg = $('#graphWires');
        var NS = 'http://www.w3.org/2000/svg';
        var nodes = $all('.node', graph);
        var byId = {};
        var edges = [];
        var W = 0, H = 0, compact = false;
        var PAD = 12;
        var zTop = 10;

        nodes.forEach(function (el, i) {
            el.style.setProperty('--i', i);
            el.setAttribute('draggable', 'false');
            var n = {
                el: el,
                id: el.getAttribute('data-id'),
                wide: { x: parseFloat(el.getAttribute('data-x')), y: parseFloat(el.getAttribute('data-y')) },
                narrow: { x: parseFloat(el.getAttribute('data-mx')), y: parseFloat(el.getAttribute('data-my')) },
                moved: { wide: null, narrow: null },
                x: 0, y: 0, w: 0, h: 0
            };
            byId[n.id] = n;
        });

        nodes.forEach(function (el) {
            var from = el.getAttribute('data-from');
            if (from && byId[from]) {
                var path = document.createElementNS(NS, 'path');
                path.setAttribute('class', 'wire');
                var endA = document.createElementNS(NS, 'circle');
                var endB = document.createElementNS(NS, 'circle');
                endA.setAttribute('class', 'end'); endA.setAttribute('r', '4.5');
                endB.setAttribute('class', 'end'); endB.setAttribute('r', '4.5');
                var dot = document.createElementNS(NS, 'circle');
                dot.setAttribute('class', 'packet'); dot.setAttribute('r', '4');
                svg.appendChild(path);
                svg.appendChild(dot);
                svg.appendChild(endA);
                svg.appendChild(endB);
                edges.push({ a: byId[from], b: byId[el.getAttribute('data-id')], path: path, endA: endA, endB: endB, dot: dot, len: 0, phase: Math.random() });
            }
        });

        function clampNode(n) {
            n.x = Math.min(Math.max(PAD, n.x), Math.max(PAD, W - n.w - PAD));
            n.y = Math.min(Math.max(PAD, n.y), Math.max(PAD, H - n.h - PAD));
        }

        function place(n) {
            n.el.style.setProperty('--x', n.x.toFixed(1) + 'px');
            n.el.style.setProperty('--y', n.y.toFixed(1) + 'px');
        }

        function layout() {
            W = graph.clientWidth;
            H = graph.clientHeight;
            compact = W < 600;
            var key = compact ? 'narrow' : 'wide';
            Object.keys(byId).forEach(function (id) {
                var n = byId[id];
                n.w = n.el.offsetWidth;
                n.h = n.el.offsetHeight;
                var f = n.moved[key] || n[key];
                n.x = f.x * W - n.w / 2;
                n.y = f.y * H - n.h / 2;
                clampNode(n);
                place(n);
            });
            drawWires();
        }

        // Choisit les points d'accroche selon la position relative des deux nœuds
        function anchors(a, b) {
            var acx = a.x + a.w / 2, acy = a.y + a.h / 2;
            var bcx = b.x + b.w / 2, bcy = b.y + b.h / 2;
            var dx = bcx - acx, dy = bcy - acy;
            var horizontal = Math.abs(dx) > (a.w + b.w) / 2 * 0.9;
            if (horizontal) {
                var s = dx > 0 ? 1 : -1;
                var x1 = s > 0 ? a.x + a.w : a.x, y1 = acy;
                var x2 = s > 0 ? b.x : b.x + b.w, y2 = bcy;
                var k = Math.max(40, Math.abs(x2 - x1) * 0.5);
                return { x1: x1, y1: y1, x2: x2, y2: y2, c1x: x1 + s * k, c1y: y1, c2x: x2 - s * k, c2y: y2 };
            }
            var v = dy > 0 ? 1 : -1;
            var X1 = acx, Y1 = v > 0 ? a.y + a.h : a.y;
            var X2 = bcx, Y2 = v > 0 ? b.y : b.y + b.h;
            var kk = Math.max(30, Math.abs(Y2 - Y1) * 0.5);
            return { x1: X1, y1: Y1, x2: X2, y2: Y2, c1x: X1, c1y: Y1 + v * kk, c2x: X2, c2y: Y2 - v * kk };
        }

        function drawWires() {
            edges.forEach(function (e) {
                var p = anchors(e.a, e.b);
                e.path.setAttribute('d', 'M' + p.x1.toFixed(1) + ' ' + p.y1.toFixed(1) +
                    ' C' + p.c1x.toFixed(1) + ' ' + p.c1y.toFixed(1) + ' ' + p.c2x.toFixed(1) + ' ' + p.c2y.toFixed(1) +
                    ' ' + p.x2.toFixed(1) + ' ' + p.y2.toFixed(1));
                e.endA.setAttribute('cx', p.x1); e.endA.setAttribute('cy', p.y1);
                e.endB.setAttribute('cx', p.x2); e.endB.setAttribute('cy', p.y2);
                e.len = e.path.getTotalLength();
            });
        }

        function highlight(n, on) {
            edges.forEach(function (e) {
                if (e.a === n || e.b === n) e.path.classList.toggle('hot', on);
            });
        }

        /* glisser-déposer (souris + tactile via Pointer Events) */
        var drag = null;

        nodes.forEach(function (el) {
            var n = byId[el.getAttribute('data-id')];

            el.addEventListener('pointerdown', function (ev) {
                if (ev.button !== 0) return;
                drag = { n: n, sx: ev.clientX, sy: ev.clientY, ox: n.x, oy: n.y, moved: false, id: ev.pointerId };
                try { el.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
                el.style.zIndex = ++zTop;
            });

            el.addEventListener('pointermove', function (ev) {
                if (!drag || drag.n !== n || ev.pointerId !== drag.id) return;
                var dx = ev.clientX - drag.sx, dy = ev.clientY - drag.sy;
                if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
                if (!drag.moved) {
                    drag.moved = true;
                    el.classList.add('dragging');
                    highlight(n, true);
                }
                ev.preventDefault();
                n.x = drag.ox + dx;
                n.y = drag.oy + dy;
                clampNode(n);
                place(n);
                drawWires();
            });

            function end(ev) {
                if (!drag || drag.n !== n) return;
                if (drag.moved) {
                    n.moved[compact ? 'narrow' : 'wide'] = { x: (n.x + n.w / 2) / W, y: (n.y + n.h / 2) / H };
                    el.classList.remove('dragging');
                    highlight(n, false);
                    el._justDragged = true;
                    setTimeout(function () { el._justDragged = false; }, 60);
                }
                try { el.releasePointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
                drag = null;
            }
            el.addEventListener('pointerup', end);
            el.addEventListener('pointercancel', end);
            el.addEventListener('lostpointercapture', function (ev) { if (drag && drag.n === n) end(ev); });

            // un glisser ne doit pas ouvrir le lien
            el.addEventListener('click', function (ev) {
                if (el._justDragged) { ev.preventDefault(); ev.stopPropagation(); }
            });
            el.addEventListener('dragstart', function (ev) { ev.preventDefault(); });

            el.addEventListener('mouseenter', function () { if (!drag) highlight(n, true); });
            el.addEventListener('mouseleave', function () { if (!drag) highlight(n, false); });
            el.addEventListener('focus', function () { highlight(n, true); });
            el.addEventListener('blur', function () { highlight(n, false); });
        });

        /* paquets de données sur les fils */
        var running = false, last = 0, inView = true;

        function tick(t) {
            if (!running) return;
            var dt = last ? Math.min(t - last, 64) : 16;
            last = t;
            edges.forEach(function (e) {
                e.phase = (e.phase + dt / 2600) % 1;
                if (!e.len) return;
                var pt = e.path.getPointAtLength(e.phase * e.len);
                e.dot.setAttribute('cx', pt.x.toFixed(1));
                e.dot.setAttribute('cy', pt.y.toFixed(1));
                e.dot.style.opacity = Math.sin(e.phase * Math.PI).toFixed(2);
            });
            requestAnimationFrame(tick);
        }

        function updateRunning() {
            var should = inView && !document.hidden && !reduceMotion.matches;
            if (should && !running) { running = true; last = 0; requestAnimationFrame(tick); }
            if (!should) running = false;
            edges.forEach(function (e) { e.dot.style.display = reduceMotion.matches ? 'none' : ''; });
        }

        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                inView = entries[0].isIntersecting;
                updateRunning();
            }).observe(graph);
        }
        document.addEventListener('visibilitychange', updateRunning);
        if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', updateRunning);

        /* mise en page initiale, puis entrée orchestrée */
        function start() {
            layout();
            requestAnimationFrame(function () {
                graph.classList.add('ready');
                setTimeout(function () { graph.classList.add('settled'); }, 1200);
                updateRunning();
            });
        }

        if ('ResizeObserver' in window) {
            var rTimer;
            new ResizeObserver(function () {
                clearTimeout(rTimer);
                rTimer = setTimeout(layout, 60);
            }).observe(graph);
        } else {
            window.addEventListener('resize', layout);
        }

        // attendre les polices pour mesurer la vraie largeur des nœuds
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(start, start);
        } else {
            window.addEventListener('load', start);
        }
    }
})();
