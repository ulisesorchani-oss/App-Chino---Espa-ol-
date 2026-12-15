// ============================================================
// redaccion.js — ✍️ Redacción (Practicar): consignas de escritura tipo examen para docentes
// ============================================================
// Lista los lotes de window.REDACCION_LOTES (redaccion-consignas.js) y, al elegir una consigna, muestra:
//   · el tipo de pregunta, el material (si hay), la consigna, las partes a escribir (教案, actividad);
//   · el largo pedido (字) y los minutos sugeridos; los conectores para practicar (se marcan ✓ al usarlos)
//     y la estructura que conviene (desplegable);
//   · un reloj que cuenta para atrás desde los minutos sugeridos (▶ / ⏸ / ↺; pasado el tiempo sigue
//     contando en «+m:ss» y avisa una vez); avisos por aria-live a 5 minutos del final y al terminar;
//   · un cuadro para escribir con el contador de 字 en vivo (todo carácter que no sea espacio, como en la
//     hoja cuadriculada) contra el largo pedido;
//   · «Copiar para corregir»: copia la consigna y el texto juntos, listos para pegar donde lo corrijan.
// La app NO corrige ni pone nota. El escrito del examen es a mano: el cuadro sirve para pasarlo o para borradores.
// Borradores en 'ac_redaccion_v1' = { v: 1, d: { [id de consigna]: { t: texto, s: segundos usados, u: fecha, ok: hecha } } }:
// se guardan solos (al escribir, al pausar, al salir), viajan con el respaldo (/^ac_/) y NO los borra «Borrar progreso»
// (son textos del alumno, como «Mis lecturas»).
// Sin audio (no suma fuentes a docs/matriz-de-audio.md). Solo en «aprendo chino»: app.js oculta la tarjeta en cn-es.
// Script clásico, después de app.js. No toca el SRS ni checkAnswer.
// ============================================================
(function () {
    'use strict';

    const KEY = 'ac_redaccion_v1';
    const SAVE_MS = 400;
    const $ = (id) => document.getElementById(id);
    const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g,
        c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    let pop = null, body = null, numEl = null, segEl = null, opener = null;
    // view: 'list' | 'item' | 'guia'; cur: consigna abierta; T: reloj de la consigna abierta
    let view = 'list', cur = null, T = null, saveT = 0, lastId = null;

    // ── datos ──
    function lotes() {
        const a = window.REDACCION_LOTES;
        return Array.isArray(a) ? a.filter(l => l && Array.isArray(l.consignas) && l.consignas.length) : [];
    }
    function find(id) {
        for (const l of lotes()) {
            const i = l.consignas.findIndex(c => c && c.id === id);
            if (i !== -1) return { c: l.consignas[i], lote: l, i };
        }
        return null;
    }

    // ── borradores ──
    function readDB() {
        try {
            const o = JSON.parse(localStorage.getItem(KEY) || '{}');
            return (o && typeof o === 'object' && o.d && typeof o.d === 'object') ? o : { v: 1, d: {} };
        } catch (e) { return { v: 1, d: {} }; }
    }
    function draftOf(id) { const d = readDB().d[id]; return (d && typeof d === 'object') ? d : null; }
    function putDraft(id, patch) {
        const db = readDB();
        const prev = (db.d[id] && typeof db.d[id] === 'object') ? db.d[id] : {};
        const next = Object.assign({}, prev, patch, { u: Date.now() });
        if (!next.t && !next.s && !next.ok) delete db.d[id]; else db.d[id] = next;
        db.v = 1;
        try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* sin storage: sigue sin guardar */ }
    }
    function dropDraft(id) {
        const db = readDB();
        delete db.d[id];
        try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* noop */ }
    }

    // ── medidas ──
    // 字 como en la hoja cuadriculada: cada carácter que no sea espacio (hanzi, puntuación y cifras cuentan uno)
    const countChars = (text) => Array.from(String(text || '').replace(/\s+/g, '')).length;
    // largo: número → ≈ ese largo (±10 %); [a, b] → de a a b; null → sin largo fijo
    function rangeOf(largo) {
        if (typeof largo === 'number' && largo > 0) return { lo: Math.round(largo * 0.9), hi: Math.round(largo * 1.1), txt: '≈' + largo + ' 字', zh: largo + '字左右' };
        if (Array.isArray(largo) && largo.length === 2) return { lo: largo[0], hi: largo[1], txt: largo[0] + '–' + largo[1] + ' 字', zh: largo[0] + '–' + largo[1] + '字' };
        return null;
    }
    // un conector partido (不仅…而且) cuenta si están todas sus partes, en orden
    function connectorUsed(pattern, text) {
        const parts = String(pattern).split('…').map(s => s.trim()).filter(Boolean);
        let pos = 0;
        for (const p of parts) {
            const at = String(text || '').indexOf(p, pos);
            if (at === -1) return false;
            pos = at + p.length;
        }
        return parts.length > 0;
    }
    const fmt = (sec) => { sec = Math.max(0, Math.floor(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };

    // ── piel ──
    function shell(num, segs, html) {
        numEl.textContent = num || '';
        segEl.innerHTML = (segs || []).map(s => '<span class="lq-seg' + (s ? ' ' + s : '') + '"></span>').join('');
        body.innerHTML = html;
        body.scrollTop = 0;
    }
    function segsOf(lote, curId) {
        return lote.consignas.map(c => {
            const d = draftOf(c.id);
            return [d && d.ok ? 'ok' : (d && d.t ? 'red-draft' : ''), c.id === curId ? 'red-cur' : ''].filter(Boolean).join(' ');
        });
    }
    function statusOf(c) {
        const d = draftOf(c.id);
        if (d && d.ok) return '<span class="last red-st ok">✅ Hecha</span>';
        if (d && d.t) return '<span class="last red-st">Borrador · ' + countChars(d.t) + ' 字</span>';
        return '<span class="last red-st">—</span>';
    }
    function metaOf(c) {
        const r = rangeOf(c.largo);
        return [esc(c.tipoEs || ''), r ? r.txt : '', c.min ? c.min + ' min' : ''].filter(Boolean).join(' · ');
    }

    // ── lista ──
    function renderList(focusId) {
        stopTimer(true);
        view = 'list'; cur = null; T = null;
        const L = lotes();
        let done = 0, total = 0;
        L.forEach(l => l.consignas.forEach(c => { total++; const d = draftOf(c.id); if (d && d.ok) done++; }));
        if (!total) {
            shell('✍️', null, '<h2 class="ex-title">Redacción</h2><p class="ex-sub">Todavía no hay consignas cargadas.</p>');
            return;
        }
        shell(done + '/' + total, L.length === 1 ? segsOf(L[0], null) : null,
            '<span class="ex-pill">Práctica · sin nota</span>' +
            '<h2 class="ex-title">Redacción <span lang="zh">写作</span></h2>' +
            '<p class="ex-sub">Preguntas abiertas como las de una prueba escrita para docentes de chino. Elegí una consigna, poné el reloj y escribí. ' +
            'El escrito del examen es a mano: si podés, hacelo en papel y usá el cuadro para pasarlo.</p>' +
            '<button type="button" class="lq-btn lq-ghost red-guia-btn" id="red-guia">📐 Estructuras y frases docentes</button>' +
            L.map(l =>
                '<h3 class="ex-sec red-lote">' + esc(l.titulo || l.id) + (l.sub ? ' · ' + esc(l.sub) : '') + '</h3>' +
                (l.revision === 'pendiente' ? '<p class="red-rev">El chino de estas consignas está pendiente de revisión.</p>' : '') +
                l.consignas.map((c, i) =>
                    '<button type="button" class="ex-lv red-item" data-id="' + esc(c.id) + '">' +
                    '<span class="red-n" aria-hidden="true">' + (i + 1) + '</span>' +
                    '<span class="red-txt"><span class="t" lang="zh">' + esc(c.tipo) + '</span>' +
                    '<span class="d">' + metaOf(c) + '</span>' +
                    '<span class="red-prev" lang="zh">' + esc(c.material || c.zh) + '</span></span>' +
                    statusOf(c) + '</button>').join('') +
                (l.consejo ? '<p class="ex-note">' + esc(l.consejo) + '</p>' : '')
            ).join(''));
        const target = (focusId && body.querySelector('.red-item[data-id="' + CSS.escape(focusId) + '"]')) || body.querySelector('.red-item');
        if (target) { try { target.focus({ preventScroll: !focusId }); } catch (e) { /* noop */ } }
    }

    // ── guía: estructuras y frases ──
    function renderGuia() {
        stopTimer(true);
        view = 'guia'; cur = null; T = null;
        const seen = new Set(), E = [], F = [];
        lotes().forEach(l => {
            (l.estructuras || []).forEach(e => { if (e && !seen.has(e.id)) { seen.add(e.id); E.push(e); } });
            (l.frases || []).forEach(f => { if (F.indexOf(f) === -1) F.push(f); });
        });
        shell('📐', null,
            '<button type="button" class="red-back" id="red-back">‹ Consignas</button>' +
            '<h2 class="ex-title">Estructuras y frases</h2>' +
            '<p class="ex-sub">Un esqueleto que sirve para casi todo: con él no perdés tiempo pensando cómo ordenar.</p>' +
            E.map(estrHtml).join('') +
            (F.length ? '<h3 class="ex-sec">Frases docentes para tener a mano</h3><div class="red-frases" lang="zh">' +
                F.map(f => '<span class="red-frase">' + esc(f) + '</span>').join('') + '</div>' : ''));
        try { $('red-back').focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
    function estrHtml(e) {
        return '<div class="red-estr-box"><div class="red-estr-t"><span lang="zh">' + esc(e.zh) + '</span>' +
            (e.es ? ' <span class="red-estr-es">' + esc(e.es) + '</span>' : '') + '</div><ol class="red-pasos">' +
            (e.pasos || []).map(p => '<li><span lang="zh">' + esc(p.zh) + '</span>' + (p.es ? '<span class="es">' + esc(p.es) + '</span>' : '') + '</li>').join('') +
            '</ol></div>';
    }

    // ── consigna ──
    function renderItem(id) {
        const f = find(id);
        if (!f) { renderList(); return; }
        stopTimer(true);
        view = 'item'; cur = f.c; lastId = f.c.id;
        const c = f.c, r = rangeOf(c.largo), d = draftOf(c.id) || {};
        const estr = c.estructura ? (f.lote.estructuras || []).find(e => e.id === c.estructura) : null;
        shell((f.i + 1) + '/' + f.lote.consignas.length, segsOf(f.lote, c.id),
            '<button type="button" class="red-back" id="red-back">‹ Consignas</button>' +
            '<div class="ex-sec"><span lang="zh">' + esc(c.tipo) + '</span> · ' + esc(c.tipoEs || '') + '</div>' +
            (c.material ? '<div class="red-box red-material"><span class="red-lbl" lang="zh">材料</span><p lang="zh">' + esc(c.material) + '</p></div>' : '') +
            '<p class="red-zh" lang="zh">' + esc(c.zh) + '</p>' +
            (Array.isArray(c.partes) && c.partes.length ? '<div class="red-box"><span class="red-lbl"><span lang="zh">写出</span> · Escribí</span><ul class="red-partes" lang="zh">' +
                c.partes.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul></div>' : '') +
            '<div class="red-meta">' + (r ? '<span>📏 ' + esc(r.txt) + '</span>' : '<span>📏 Sin largo fijo</span>') +
            (c.min ? '<span>⏱️ ' + c.min + ' min</span>' : '') + '</div>' +
            (Array.isArray(c.usa) && c.usa.length ? '<div class="red-usa"><span class="red-lbl">Usá</span>' +
                c.usa.map((u, i) => '<span class="red-con" data-k="' + i + '" lang="zh">' + esc(u) + '</span>').join('') + '</div>' : '') +
            (estr ? '<details class="red-estr"><summary>📐 Ver la estructura</summary>' + estrHtml(estr) + '</details>' : '') +
            '<div class="red-timer">' +
            '<span id="red-clock" class="red-clock" role="timer" aria-label="Tiempo que queda">' + fmt(c.min * 60) + '</span>' +
            '<button type="button" class="lq-btn lq-primary" id="red-tgo">▶ Empezar</button>' +
            '<button type="button" class="lq-btn lq-ghost" id="red-treset" aria-label="Reiniciar el reloj">↺</button></div>' +
            '<p id="red-tmsg" class="red-tmsg" aria-live="polite"></p>' +
            '<label for="red-text" class="red-lbl red-lbl-text">Tu texto</label>' +
            '<textarea id="red-text" class="red-text" lang="zh" rows="10" spellcheck="false" placeholder="在这里写……"></textarea>' +
            '<div id="red-count" class="red-count" aria-live="polite"></div>' +
            '<div class="ex-actions col">' +
            '<button type="button" class="lq-btn lq-primary" id="red-copy">📋 Copiar para corregir</button>' +
            '<div class="ex-actions"><button type="button" class="lq-btn lq-ghost" id="red-done"></button>' +
            '<button type="button" class="lq-btn lq-ghost" id="red-del">🗑️ Borrar</button></div></div>' +
            '<p id="red-copied" class="red-copied" aria-live="polite"></p>' +
            '<p class="ex-note">El texto se guarda solo, en este dispositivo, y viaja con el respaldo. La app no corrige: copialo y pegalo donde te lo corrijan.</p>');
        const ta = $('red-text');
        ta.value = d.t || '';
        T = { total: (c.min || 0) * 60, base: Number(d.s) || 0, t0: 0, iv: 0, warned5: false, warned0: false };
        T.warned5 = T.total >= 600 && T.total - T.base <= 300;
        T.warned0 = T.total > 0 && T.base >= T.total;
        paintClock(); paintCount(); paintDone();
        try { $('red-back').focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }

    function elapsed() { return T ? T.base + (T.iv ? (Date.now() - T.t0) / 1000 : 0) : 0; }
    function paintClock() {
        const el = $('red-clock'), go = $('red-tgo');
        if (!el || !T) return;
        const left = T.total - elapsed();
        el.textContent = left >= 0 ? fmt(left) : '+' + fmt(-left);
        el.classList.toggle('over', left < 0);
        el.classList.toggle('low', left >= 0 && left <= 300 && T.total >= 600);
        if (go) go.textContent = T.iv ? '⏸ Pausa' : (T.base > 0 ? '▶ Seguir' : '▶ Empezar');
        const msg = $('red-tmsg');
        if (msg && T.iv) {
            if (!T.warned5 && T.total >= 600 && left <= 300 && left > 0) { T.warned5 = true; msg.textContent = 'Quedan 5 minutos: andá cerrando la idea.'; }
            if (!T.warned0 && left <= 0) { T.warned0 = true; msg.textContent = 'Se terminó el tiempo sugerido. El reloj sigue contando: terminá la oración y cerrá.'; }
        }
    }
    function startTimer() {
        if (!T || T.iv) return;
        T.t0 = Date.now();
        T.iv = setInterval(paintClock, 1000);
        paintClock();
    }
    // pausa y guarda el tiempo usado (silent: sin repintar, al salir de la consigna)
    function stopTimer(silent) {
        if (!T) return;
        if (T.iv) { T.base = elapsed(); clearInterval(T.iv); T.iv = 0; }
        if (cur) flush();
        if (!silent) paintClock();
    }
    function resetTimer() {
        if (!T) return;
        if (T.iv) { clearInterval(T.iv); T.iv = 0; }
        T.base = 0; T.warned5 = false; T.warned0 = false;
        const msg = $('red-tmsg'); if (msg) msg.textContent = '';
        if (cur) putDraft(cur.id, { s: 0 });
        paintClock();
    }

    function paintCount() {
        const ta = $('red-text'), out = $('red-count');
        if (!ta || !out || !cur) return;
        const n = countChars(ta.value), r = rangeOf(cur.largo);
        let cls = '', tip = '';
        if (r && n) {
            if (n < r.lo) { cls = 'short'; tip = 'te faltan unos ' + (r.lo - n); }
            else if (n > r.hi) { cls = 'long'; tip = 'te pasaste por ' + (n - r.hi); }
            else { cls = 'ok'; tip = 'en el largo pedido'; }
        }
        out.className = 'red-count' + (cls ? ' ' + cls : '');
        out.textContent = n + ' 字' + (r ? ' · meta ' + r.txt + (tip ? ' · ' + tip : '') : '');
        document.querySelectorAll('#red-body .red-con').forEach(el => {
            const on = connectorUsed(el.textContent, ta.value);
            el.classList.toggle('on', on);
            el.setAttribute('aria-label', el.textContent + (on ? ', usado' : ', sin usar'));
        });
    }
    function paintDone() {
        const b = $('red-done');
        if (!b || !cur) return;
        const d = draftOf(cur.id);
        b.textContent = d && d.ok ? '↩ Desmarcar hecha' : '✅ Marcar como hecha';
        b.setAttribute('aria-pressed', d && d.ok ? 'true' : 'false');
    }
    function flush() {
        clearTimeout(saveT); saveT = 0;
        const ta = $('red-text');
        if (!cur || !ta) return;
        putDraft(cur.id, { t: ta.value, s: Math.round(elapsed()) });
    }

    function copyText() {
        if (!cur) return;
        const c = cur, r = rangeOf(c.largo), ta = $('red-text'), txt = ta ? ta.value.trim() : '';
        const head = '【' + c.tipo + '】' + [r ? r.zh : '', c.min ? c.min + '分钟' : ''].filter(Boolean).join('，');
        const lines = [head];
        if (c.material) lines.push('材料：' + c.material);
        lines.push('题目：' + c.zh);
        if (Array.isArray(c.partes) && c.partes.length) lines.push('写出：' + c.partes.join('、'));
        if (Array.isArray(c.usa) && c.usa.length) lines.push('要求使用：' + c.usa.join('、'));
        lines.push('', '我的回答（' + countChars(txt) + '字，用时' + fmt(elapsed()) + '）：', txt || '（还没写）');
        const all = lines.join('\n');
        const say = (m) => { const el = $('red-copied'); if (el) el.textContent = m; };
        const fallback = () => {
            try {
                const tmp = document.createElement('textarea');
                tmp.value = all; tmp.setAttribute('readonly', ''); tmp.style.position = 'fixed'; tmp.style.opacity = '0';
                document.body.appendChild(tmp); tmp.select();
                const ok = document.execCommand('copy');
                tmp.remove();
                say(ok ? 'Copiado: la consigna y tu texto.' : 'No pude copiar: seleccioná el texto y copialo a mano.');
            } catch (e) { say('No pude copiar: seleccioná el texto y copialo a mano.'); }
        };
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(all).then(() => say('Copiado: la consigna y tu texto.'), fallback);
            else fallback();
        } catch (e) { fallback(); }
        return all;
    }

    // ── abrir / cerrar ──
    function open() {
        if (!pop) return;
        opener = document.activeElement;
        pop.classList.remove('hidden');
        renderList();
        if (typeof syncBodyScroll === 'function') syncBodyScroll();
    }
    function close() {
        if (!pop || pop.classList.contains('hidden')) return;
        stopTimer(true);
        pop.classList.add('hidden');
        view = 'list'; cur = null; T = null;
        if (body) body.innerHTML = ''; // sin tarjetas .ex-lv ocultas que confundan a otras vistas
        if (typeof syncBodyScroll === 'function') syncBodyScroll();
        if (opener && opener.isConnected && typeof opener.focus === 'function') { try { opener.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
        opener = null;
    }

    function init() {
        pop = $('red-pop'); body = $('red-body'); numEl = $('red-num'); segEl = $('red-seg');
        const btn = $('btn-redaccion');
        if (!pop || !body || !btn) return;
        btn.addEventListener('click', open);
        $('red-close').addEventListener('click', close);
        body.addEventListener('click', (e) => {
            const t = e.target;
            const it = t.closest('.red-item');
            if (it) { renderItem(it.dataset.id); return; }
            if (t.closest('#red-guia')) { renderGuia(); return; }
            if (t.closest('#red-back')) { renderList(view === 'item' ? lastId : null); return; }
            if (t.closest('#red-tgo')) { if (T && T.iv) stopTimer(false); else startTimer(); return; }
            if (t.closest('#red-treset')) { resetTimer(); return; }
            if (t.closest('#red-copy')) { flush(); copyText(); return; }
            if (t.closest('#red-done') && cur) {
                flush();
                const d = draftOf(cur.id);
                putDraft(cur.id, { ok: !(d && d.ok) });
                paintDone();
                const f = find(cur.id); if (f) segEl.innerHTML = segsOf(f.lote, cur.id).map(s => '<span class="lq-seg' + (s ? ' ' + s : '') + '"></span>').join('');
                return;
            }
            if (t.closest('#red-del') && cur) {
                if (!confirm('¿Borrar el texto, el tiempo y la marca de esta consigna?')) return;
                const id = cur.id;
                if (T && T.iv) clearInterval(T.iv);
                clearTimeout(saveT); saveT = 0;
                cur = null; T = null;            // sin esto, renderItem guardaría el texto viejo al «salir»
                dropDraft(id);
                renderItem(id);
                return;
            }
        });
        body.addEventListener('input', (e) => {
            if (!e.target || e.target.id !== 'red-text') return;
            paintCount();
            clearTimeout(saveT);
            saveT = setTimeout(flush, SAVE_MS);
        });
        document.addEventListener('visibilitychange', () => { if (document.hidden && cur) flush(); });
        window.addEventListener('pagehide', () => { if (cur) flush(); });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !pop.classList.contains('hidden')) {
                if (e.isComposing || e.keyCode === 229) return; // Escape del IME cancela la composición, no cierra
                if (typeof topLayerOpen === 'function' && topLayerOpen()) return;
                e.stopImmediatePropagation(); close();
            }
        }, true);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();

    // solo lectura: pruebas E2E y tools/check-redaccion.js
    window.RedaccionDebug = {
        open, close, item: renderItem, list: renderList, guia: renderGuia, copy: copyText,
        state: () => ({ view, id: cur ? cur.id : null, running: !!(T && T.iv), elapsed: elapsed(), total: T ? T.total : 0 }),
        count: countChars, used: connectorUsed, range: rangeOf, key: KEY
    };
})();
