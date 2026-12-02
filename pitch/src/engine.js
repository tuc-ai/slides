        /* === DECK CONTROLLER ===
           Final slide state is the default CSS. Motion only animates FROM hidden states,
           so a missing CDN or reduced motion leaves every element visible.
           Build steps: elements carry data-b (step index), data-a (animation), data-t (offset in s), data-d (duration). */
        (() => {
            const stage = document.getElementById('deckStage');
            const slides = [...stage.querySelectorAll('.slide')];
            const N = slides.length;
            const M = window.Motion;
            const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
            let reduced = mq.matches;
            let scale = 1, cur = -1, step = 0, run = null, editing = false;

            const EASE = [0.23, 1, 0.32, 1];
            const EIO = [0.77, 0, 0.175, 1];
            const DUR = { up: 0.65, down: 0.6, left: 0.65, right: 0.65, scale: 0.6, pop: 0.55, fade: 0.5, out: 0.3, draw: 0.8, wipe: 0.7 };
            const KF = {
                wipe: () => ({ transform: ['scaleX(0)', 'scaleX(1)'] }),
                up: () => ({ opacity: [0, 1], transform: ['translateY(28px)', 'translateY(0px)'] }),
                down: () => ({ opacity: [0, 1], transform: ['translateY(-20px)', 'translateY(0px)'] }),
                left: () => ({ opacity: [0, 1], transform: ['translateX(-32px)', 'translateX(0px)'] }),
                right: () => ({ opacity: [0, 1], transform: ['translateX(36px)', 'translateX(0px)'] }),
                scale: () => ({ opacity: [0, 1], transform: ['scale(0.95)', 'scale(1)'] }),
                pop: () => ({ opacity: [0, 1, 1], transform: ['scale(0.9)', 'scale(1.03)', 'scale(1)'] }),
                fade: () => ({ opacity: [0, 1] }),
                out: () => ({ opacity: [1, 0] }),
                draw: () => ({ strokeDashoffset: [1, 0] })
            };

            /* === HERO SEQUENCES ===
               Keyed by data-hero, falling back to data-id. Every lookup is null-safe. */
            const $$ = (s, sel) => [...s.querySelectorAll(sel)];
            const HERO = {
                cover(s, add) {
                    $$(s, '.wipe').forEach((el, i) => { add(0, { el, kf: { transform: ['scaleX(0)', 'scaleX(1)'] }, d: 0.9, t: i * 0.12, ease: EIO }); });
                    $$(s, '.wordmark .ch').forEach((el, i) => { add(0, { el, kf: { opacity: [0, 1], transform: ['translateY(0.5em)', 'translateY(0em)'] }, d: 0.6, t: 0.4 + i * 0.035 }); });
                    $$(s, '.hl-line').forEach((el, i) => { add(0, { el, kf: KF.up(), d: 0.65, t: 0.75 + i * 0.08 }); });
                    $$(s, '.ybar').forEach((el, i) => { add(0, { el, kf: { transform: ['scaleX(0)', 'scaleX(1)'] }, d: 0.7, t: 1 + i * 0.1, ease: EIO }); });
                },
                crm(s, add) {
                    const el = s.querySelector('.k-move');
                    if (!el) return;
                    const x = -(+el.dataset.dx || 0), y = -(+el.dataset.dy || 0);
                    add(0, { el, kf: { opacity: [0, 1], transform: [`translate(${x}px, ${y + 20}px)`, `translate(${x}px, ${y}px)`] }, d: 0.6, t: 0.9 });
                    add(1, { el, kf: { transform: [`translate(${x}px, ${y}px)`, `translate(${x / 2}px, ${y - 14}px)`, 'translate(0px, 0px)'] }, d: 0.85, t: 0, ease: EIO });
                },
                e2e(s, add) {
                    const packet = (el, k) => add(k, { el, kf: { opacity: [0, 1, 1, 0], transform: ['translateX(0px)', 'translateX(0px)', `translateX(${+el.dataset.dx || 0}px)`, `translateX(${+el.dataset.dx || 0}px)`] }, d: 1, t: 0.1, times: [0, 0.12, 0.88, 1], ease: EIO });
                    $$(s, '.pk').forEach((el) => { packet(el, parseInt(el.dataset.k, 10) || 2); });
                },
                fields(s, add) {
                    const g = s.querySelector('.ghost'), src = s.querySelector('.pal-cpf'), dst = s.querySelector('.dst-cpf');
                    if (!g || !src || !dst) return;
                    const r = (el) => el.getBoundingClientRect();
                    const a = r(src), b = r(dst), o = r(g);
                    const ax = (a.left - o.left) / scale, ay = (a.top - o.top) / scale, bx = (b.left - o.left) / scale, by = (b.top - o.top) / scale;
                    add(1, { el: g, kf: { opacity: [0, 1, 1, 0], transform: [`translate(${ax}px, ${ay}px) scale(1)`, `translate(${ax}px, ${ay - 10}px) scale(1.06)`, `translate(${bx}px, ${by}px) scale(1.06)`, `translate(${bx}px, ${by}px) scale(1)`] }, d: 1.1, t: 0, times: [0, 0.15, 0.85, 1], ease: EIO });
                },
                forms(s, add) {
                    const el = s.querySelector('.ver-v1');
                    if (!el) return;
                    add(0, { el, kf: { opacity: [0, 1] }, d: 0.3, t: 0.6 });
                    add(1, { el, kf: { opacity: [1, 0] }, d: 0.3, t: 0.2 });
                },
                national(s, add) {
                    $$(s, '.nx-uf').forEach((el, i) => { add(0, { el, kf: KF.pop(), d: 0.5, t: 0.4 + i * 0.03 }); });
                    $$(s, '.nx-pills i').forEach((el, i) => { add(2, { el, kf: KF.pop(), d: 0.3, t: 0.3 + i * 0.04 }); });
                    $$(s, '.nx-one span').forEach((el, i) => {
                        const x = -60 - (i * 37) % 80, y = (i * 53) % 41 - 20, r = (i * 29) % 17 - 8;
                        add(3, { el, kf: { opacity: [0, 1], transform: [`translate(${x}px, ${y}px) rotate(${r}deg) scale(0.8)`, 'translate(0px, 0px) rotate(0deg) scale(1)'] }, d: 0.75, t: 0.4 + i * 0.022, ease: EIO });
                    });
                }
            };

            const motionOK = () => !reduced && !!(M && typeof M.animate === 'function' && typeof M.scopeMotion === 'function');

            function buildRun(slide) {
                if (!motionOK()) return null;
                const steps = [], count = [];
                const add = (k, seg) => {
                    if (!seg || !seg.el) return;
                    if (!steps[k]) steps[k] = [];
                    steps[k].push(seg);
                };
                const stg = parseFloat(slide.dataset.stg || '0.07');
                slide.querySelectorAll('[data-b]').forEach((el) => {
                    const k = parseInt(el.dataset.b, 10) || 0;
                    const a = el.dataset.a || 'up';
                    const i = count[k] || 0;
                    count[k] = i + 1;
                    const t = el.dataset.t != null ? +el.dataset.t : i * stg;
                    const chars = el.hasAttribute('data-split') ? $$(el, '.ch') : [];
                    if (chars.length) {
                        chars.forEach((c, j) => { add(k, { el: c, kf: { opacity: [0, 1], transform: ['translateY(0.5em)', 'translateY(0em)'] }, d: 0.6, t: t + j * 0.03 }); });
                        return;
                    }
                    add(k, { el, kf: KF[a](), d: el.dataset.d ? +el.dataset.d : DUR[a], t });
                });
                const hero = HERO[slide.dataset.hero || slide.dataset.id];
                if (hero) hero(slide, add);
                slide.querySelectorAll('.k-logo[data-play]').forEach((lg) => {
                    const k = parseInt(lg.dataset.b, 10) || 0;
                    const t0 = lg.dataset.t != null ? +lg.dataset.t : 0;
                    const side = (x) => ({ opacity: [0, 1], transform: ['translateX(' + x + ')', 'translateX(0%)'] });
                    add(k, { el: lg.querySelector('.k-logo-l'), kf: side('-18%'), d: 0.6, t: t0 });
                    add(k, { el: lg.querySelector('.k-logo-r'), kf: side('18%'), d: 0.6, t: t0 });
                    add(k, { el: lg.querySelector('.k-logo-h'), kf: { opacity: [0, 1, 1], transform: ['scale(0.4)', 'scale(1.18)', 'scale(1)'] }, d: 0.5, t: t0 + 0.5, times: [0, 0.6, 1] });
                    add(k, { el: lg.querySelector('.k-logo-word'), kf: KF.up(), d: DUR.up, t: t0 + 0.35 });
                });
                const seq = [];
                let T = 0, n = -1;
                for (let k = 0; k < steps.length; k++) {
                    let end = T;
                    (steps[k] || []).forEach((s) => {
                        const o = { duration: s.d, ease: s.ease || EASE, at: T + s.t };
                        if (s.times) o.times = s.times;
                        seq.push([s.el, s.kf, o]);
                        end = Math.max(end, T + s.t + s.d);
                    });
                    seq.push({ name: 's' + k, at: end });
                    T = end;
                    n = k;
                }
                if (n < 0) return null;
                let tl = null;
                const scope = M.scopeMotion(slide, () => { tl = M.animate(seq, { autoplay: false }); });
                if (!tl || typeof tl.playTo !== 'function' || tl.getLabelTime('s0') === undefined) {
                    try { scope.cancel(); } catch (e) { }
                    return null;
                }
                return { scope, tl, n };
            }

            /* === SLIDE HOOKS ===
               window.DECK.onEnter(id, fn): fn(slide, ctx) runs each time the slide whose id or data-id is `id`
               becomes active, after its step-0 entrance. ctx = { reduced, atEnd, motion, scale }. Under reduced
               motion, in edit mode or when Motion is missing it runs at once with reduced: true and must only
               set the final state. A function returned by fn runs when the slide is left.
               window.DECK.onLeave(id, fn): fn(slide) runs before navigation leaves that slide. If it returns a
               Promise, navigation waits for it (capped at LEAVE_CAP ms). Skipped under reduced motion, in edit
               mode, without Motion and on forced navigation; input during the wait is ignored. */
            const hooks = {}, leaveHooks = {};
            const LEAVE_CAP = 1500;
            let leaving = false;
            let hookTimer = null, cleanups = [];
            const idOf = (s) => s.dataset.id || s.id;
            function stopHooks() {
                clearTimeout(hookTimer);
                cleanups.forEach((f) => { try { f(); } catch (e) { console.warn('DECK cleanup:', e); } });
                cleanups = [];
            }
            function callHook(fn, i, atEnd) {
                const ctx = { reduced: !run, atEnd: !!atEnd, motion: run ? M : null, scale };
                try {
                    const c = fn(slides[i], ctx);
                    if (typeof c === 'function') cleanups.push(c);
                } catch (e) { console.warn('DECK onEnter ' + idOf(slides[i]) + ':', e); }
            }
            function fireHooks(i, atEnd, only) {
                const list = only ? [only] : (hooks[idOf(slides[i])] || []);
                if (!list.length) return;
                const wait = run && !atEnd ? Math.max(0, (run.tl.getLabelTime('s0') || 0) * 1000 - (Date.now() - enteredAt)) : 0;
                const fire = () => { if (cur === i) list.forEach((fn) => { callHook(fn, i, atEnd); }); };
                if (wait) { const t = setTimeout(fire, wait); if (!only) hookTimer = t; } else fire();
            }
            let enteredAt = 0, enteredAtEnd = false;

            function leave() {
                stopHooks();
                if (!run) return;
                try { run.scope.cancel(); } catch (e) { }
                run = null;
            }

            /* === NAVIGATION === */
            function go(i, atEnd, force) {
                i = Math.max(0, Math.min(N - 1, i));
                if (i === cur && !force) return;
                if (leaving) return;
                const lh = cur >= 0 ? (leaveHooks[idOf(slides[cur])] || []) : [];
                if (!force && !editing && motionOK() && lh.length) {
                    const ps = [];
                    lh.forEach((fn) => {
                        try { const p = fn(slides[cur]); if (p && typeof p.then === 'function') ps.push(p); }
                        catch (e) { console.warn('DECK onLeave ' + idOf(slides[cur]) + ':', e); }
                    });
                    if (ps.length) {
                        leaving = true;
                        Promise.race([Promise.allSettled(ps), new Promise((r) => { setTimeout(r, LEAVE_CAP); })])
                            .then(() => { leaving = false; go(i, atEnd, true); });
                        return;
                    }
                }
                leave();
                slides.forEach((s, j) => {
                    const on = j === i;
                    s.classList.toggle('active', on);
                    s.classList.toggle('visible', on);
                    s.toggleAttribute('inert', !on);
                    s.setAttribute('aria-hidden', on ? 'false' : 'true');
                });
                cur = i;
                step = 0;
                if (!editing) {
                    try { run = buildRun(slides[i]); } catch (e) { console.warn('Animação desativada neste slide:', e); leave(); }
                    if (run) {
                        if (atEnd) { step = run.n; run.tl.seek('s' + run.n); }
                        else run.tl.playTo('s0');
                    }
                }
                enteredAt = Date.now();
                enteredAtEnd = !!atEnd;
                if (!editing) fireHooks(i, atEnd);
                document.getElementById('count').textContent = (i + 1) + ' / ' + N;
                document.getElementById('progBar').style.transform = 'scaleX(' + ((i + 1) / N) + ')';
                document.getElementById('announcer').textContent = slides[i].getAttribute('aria-label');
                try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) { }
            }
            function next() {
                if (run && step < run.n) { step++; run.tl.playTo('s' + step); }
                else if (cur < N - 1) go(cur + 1);
            }
            function prev() {
                if (run && step > 0) { step--; run.tl.playTo('s' + step); }
                else if (cur > 0) go(cur - 1, true);
            }

            /* === STAGE SCALE === */
            function fit() {
                const w = window.innerWidth, h = window.innerHeight;
                scale = Math.min(w / 1920, h / 1080);
                stage.style.transform = `translate(${(w - 1920 * scale) / 2}px, ${(h - 1080 * scale) / 2}px) scale(${scale})`;
            }

            /* === TEXT SPLIT (scramble layers) === */
            function split() {
                document.querySelectorAll('[data-split]').forEach((el) => {
                    if (el.dataset.text != null) return;
                    const t = el.textContent;
                    el.dataset.text = t;
                    el.textContent = '';
                    for (const c of t) {
                        const s = document.createElement('span');
                        s.className = 'ch';
                        s.textContent = c;
                        el.appendChild(s);
                    }
                });
            }

            /* === INLINE EDITING === */
            const EDIT_SEL = '.slide h1, .slide h2, .slide h3, .slide p, .slide li, .slide [data-edit]';
            const editables = () => [...document.querySelectorAll(EDIT_SEL)].filter((el) => !el.closest('.scr') && !el.closest('[aria-hidden="true"]:not(.slide)'));
            const hashOf = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return String(h >>> 0); };
            const KEY = 'social-app-deck-edits:' + hashOf(editables().map((el) => el.innerHTML).join('\u0001'));
            function save() {
                try { localStorage.setItem(KEY, JSON.stringify(editables().map((el) => el.innerHTML))); } catch (e) { }
            }
            function restore() {
                try {
                    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
                    const els = editables();
                    if (Array.isArray(v) && v.length === els.length) els.forEach((el, i) => { el.innerHTML = v[i]; });
                } catch (e) { }
            }
            const toggle = document.getElementById('editToggle');
            function setEdit(on) {
                editing = on;
                document.body.classList.toggle('editing', on);
                toggle.classList.toggle('active', on);
                toggle.setAttribute('aria-pressed', String(on));
                editables().forEach((el) => {
                    if (on) el.setAttribute('contenteditable', 'true');
                    else el.removeAttribute('contenteditable');
                });
                if (on) { leave(); step = 0; }
                else { save(); toggle.classList.remove('show'); go(cur, true, true); }
            }
            function exportHtml() {
                /* Motion parks the hidden "from" state inline on [data-b] elements; drop it before save and clone */
                leave();
                save();
                const doc = document.documentElement.cloneNode(true);
                doc.querySelectorAll('[contenteditable]').forEach((el) => { el.removeAttribute('contenteditable'); });
                doc.querySelectorAll('[data-split]').forEach((el) => { if (el.dataset.text != null) { el.textContent = el.dataset.text; el.removeAttribute('data-text'); } });
                doc.querySelectorAll('.slide').forEach((s, j) => {
                    s.classList.toggle('active', j === 0);
                    s.classList.toggle('visible', j === 0);
                    s.removeAttribute('inert');
                    s.removeAttribute('aria-hidden');
                });
                doc.querySelector('#deckStage').removeAttribute('style');
                doc.querySelector('body').classList.remove('editing');
                doc.querySelector('#editToggle').classList.remove('show', 'active');
                doc.querySelector('#announcer').textContent = '';
                const html = '<!DOCTYPE html>\n' + doc.outerHTML;
                const a = document.createElement('a');
                a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
                a.download = decodeURIComponent(location.pathname.split('/').pop()) || 'pitch.socialapp.html';
                a.click();
                setTimeout(() => URL.revokeObjectURL(a.href), 1000);
            }
            const hotzone = document.querySelector('.edit-hotzone');
            let hideTimeout = null;
            const hideSoon = () => { hideTimeout = setTimeout(() => { if (!editing) toggle.classList.remove('show'); }, 400); };
            hotzone.addEventListener('mouseenter', () => { clearTimeout(hideTimeout); toggle.classList.add('show'); });
            hotzone.addEventListener('mouseleave', hideSoon);
            toggle.addEventListener('mouseenter', () => clearTimeout(hideTimeout));
            toggle.addEventListener('mouseleave', hideSoon);
            hotzone.addEventListener('click', () => setEdit(!editing));
            toggle.addEventListener('click', () => setEdit(!editing));
            let saveTimer = null;
            stage.addEventListener('input', () => { clearTimeout(saveTimer); saveTimer = setTimeout(save, 400); });

            /* === INPUT === */
            document.addEventListener('keydown', (e) => {
                if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); exportHtml(); return; }
                if (e.target.isContentEditable) { if (e.key === 'Escape') setEdit(false); return; }
                if (e.altKey || e.ctrlKey || e.metaKey) return;
                if (e.target.closest && e.target.closest('button') && (e.key === ' ' || e.key === 'Enter')) return;
                switch (e.key) {
                    case 'ArrowRight': case 'ArrowDown': case 'PageDown':
                        e.preventDefault(); next(); break;
                    case ' ':
                        e.preventDefault(); e.shiftKey ? prev() : next(); break;
                    case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
                        e.preventDefault(); prev(); break;
                    case 'Home': e.preventDefault(); go(0); break;
                    case 'End': e.preventDefault(); go(N - 1, true); break;
                    case 'e': case 'E': setEdit(!editing); break;
                    case 'Escape': if (editing) setEdit(false); break;
                    case 'f': case 'F':
                        if (document.fullscreenElement) document.exitFullscreen && document.exitFullscreen();
                        else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => { });
                        break;
                }
            });
            document.getElementById('prevBtn').addEventListener('click', prev);
            document.getElementById('nextBtn').addEventListener('click', next);
            let wheelUntil = 0;
            window.addEventListener('wheel', (e) => {
                if (editing || Math.abs(e.deltaY) < 24) return;
                const now = Date.now();
                if (now < wheelUntil) return;
                wheelUntil = now + 700;
                e.deltaY > 0 ? next() : prev();
            }, { passive: true });
            let tx = 0, ty = 0;
            window.addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; tx = t.clientX; ty = t.clientY; }, { passive: true });
            window.addEventListener('touchend', (e) => {
                if (editing) return;
                const t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
                if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return;
                (Math.abs(dx) > Math.abs(dy) ? dx < 0 : dy < 0) ? next() : prev();
            }, { passive: true });
            stage.addEventListener('click', (e) => {
                if (editing || e.target.closest('a, button')) return;
                e.clientX < window.innerWidth * 0.3 ? prev() : next();
            });

            /* === MOTION PREFERENCES, PRINT, RESIZE === */
            const onReduce = (e) => { reduced = e.matches; go(cur, true, true); };
            mq.addEventListener ? mq.addEventListener('change', onReduce) : mq.addListener(onReduce);
            window.addEventListener('beforeprint', () => leave());
            window.addEventListener('afterprint', () => go(cur, true, true));
            window.addEventListener('resize', fit);

            /* === PAGE NUMBERS ===
               Sections never write their own number: aria-label holds the bare title and footers carry
               empty .k-foot-num / [data-page] / [data-pages] spans, filled here from DOM order.
               A slide with data-nonum is skipped: it takes no number, its page spans stay empty and it does
               not count in [data-pages] (P). The first slide with data-appendix starts a second sequence:
               from it on, pages read A01 / A21, so the main flow counts only itself. */
            let P = N;
            function number() {
                const numbered = slides.filter((s) => !s.hasAttribute('data-nonum'));
                const a = numbered.findIndex((s) => s.hasAttribute('data-appendix'));
                const main = a < 0 ? numbered : numbered.slice(0, a);
                const app = a < 0 ? [] : numbered.slice(a);
                P = main.length;
                const pad = (n) => String(n).padStart(2, '0');
                slides.forEach((s) => {
                    const title = s.dataset.title || s.getAttribute('aria-label') || ((s.querySelector('h1, h2') || {}).textContent || '').trim();
                    const i = main.indexOf(s), k = app.indexOf(s);
                    s.dataset.title = title;
                    const label = i >= 0 ? (i + 1) + ' de ' + P + ': ' + title : k >= 0 ? 'Apêndice ' + (k + 1) + ' de ' + app.length + ': ' + title : title;
                    s.setAttribute('aria-label', label);
                    s.querySelectorAll('.k-foot-num, [data-page]').forEach((el) => { el.textContent = i >= 0 ? pad(i + 1) : k >= 0 ? 'A' + pad(k + 1) : ''; });
                    s.querySelectorAll('[data-pages]').forEach((el) => { el.textContent = k >= 0 ? 'A' + pad(app.length) : pad(P); });
                });
            }

            window.DECK = {
                onEnter(id, fn) {
                    if (typeof fn !== 'function') return;
                    if (!hooks[id]) hooks[id] = [];
                    hooks[id].push(fn);
                    if (cur >= 0 && idOf(slides[cur]) === id && !editing) fireHooks(cur, enteredAtEnd, fn);
                },
                onLeave(id, fn) {
                    if (typeof fn !== 'function') return;
                    if (!leaveHooks[id]) leaveHooks[id] = [];
                    leaveHooks[id].push(fn);
                },
                go: (n) => go(n - 1),
                get index() { return cur + 1; },
                get total() { return N; },
                get reduced() { return !motionOK(); }
            };

            /* === HASH NAVIGATION ===
               "#12" is the 1-based position, "#s90-acesso" a slide id; -1 when the hash is neither.
               a.k-jump needs no click handler: the browser sets the hash, the stage click handler already skips
               anchors, and the same href is a native link in the exported PDF. A jump is forced: no leave wait. */
            const hashIndex = () => {
                const h = location.hash.slice(1), n = parseInt(h, 10);
                return Number.isFinite(n) ? n - 1 : h ? slides.findIndex((s) => s.id === h) : -1;
            };
            window.addEventListener('hashchange', () => {
                const i = hashIndex();
                if (!editing && i >= 0 && i !== cur) go(i, false, true);
            });

            /* === INIT === */
            number();
            fit();
            split();
            restore();
            go(hashIndex());
        })();
