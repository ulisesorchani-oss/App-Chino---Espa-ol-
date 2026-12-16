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
// 🔗 Conectores (datos: window.CONECTORES de conectores-items.js; botón en la lista, solo si hay datos):
//   · menú con lo practicado y lo que queda para repasar;
//   · tanda de 10 oraciones con hueco y 4 opciones (una sola correcta): al responder se ve la oración completa, el pinyin,
//     la traducción y la nota de por qué; primero salen las falladas la última vez, después las nunca vistas, después las
//     vistas hace más tiempo, y en lo posible un solo ítem por conector;
//   · ficha de conectores por grupos (significado, cómo se arma, ejemplo).
//   Progreso en 'ac_conectores_v1' = { v: 1, d: { [id de oración]: { n: vistas, e: errores, w: 1 si la última fue error, u: fecha } } }:
//   viaja con el respaldo (/^ac_/) y no lo borra «Borrar progreso» (como ac_exam_v1).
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
    // view: 'list' | 'item' | 'guia' | 'con' | 'cq' | 'cres' | 'cficha'; cur: consigna abierta; T: reloj de la consigna abierta
    let view = 'list', cur = null, T = null, saveT = 0, lastId = null;
    // Q: tanda de conectores en curso = { items, order: opciones barajadas por ítem, idx, res: 1 | 0 | null, answered }
    let Q = null;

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
        view = 'list'; cur = null; T = null; Q = null;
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
            (conData() ? '<button type="button" class="lq-btn lq-ghost red-guia-btn" id="red-conectores">🔗 Conectores HSK 4–5 <span lang="zh">关联词</span></button>' : '') +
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
        view = 'guia'; cur = null; T = null; Q = null;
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


    // ── 🔗 conectores (datos: conectores-items.js) ──
    const CKEY = 'ac_conectores_v1';
    const TANDA = 10;
    const BLANK = '＿＿';
    function conData() {
        const C = window.CONECTORES;
        return (C && Array.isArray(C.items) && C.items.length && Array.isArray(C.fichas) && Array.isArray(C.grupos)) ? C : null;
    }
    function fichaOf(id) { const C = conData(); return C ? C.fichas.find(f => f && f.id === id) || null : null; }
    function conRead() {
        try {
            const o = JSON.parse(localStorage.getItem(CKEY) || '{}');
            return (o && typeof o === 'object' && o.d && typeof o.d === 'object') ? o : { v: 1, d: {} };
        } catch (e) { return { v: 1, d: {} }; }
    }
    function conMark(id, good) {
        const db = conRead();
        const p = (db.d[id] && typeof db.d[id] === 'object') ? db.d[id] : {};
        db.d[id] = { n: (Number(p.n) || 0) + 1, e: (Number(p.e) || 0) + (good ? 0 : 1), w: good ? 0 : 1, u: Date.now() };
        db.v = 1;
        try { localStorage.setItem(CKEY, JSON.stringify(db)); } catch (e) { /* sin storage: sigue sin guardar */ }
    }
    function shuffle(a, rnd) {
        a = a.slice(); rnd = rnd || Math.random;
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
        return a;
    }
    // la tanda: primero las falladas la última vez, después las nunca vistas, después las vistas hace más tiempo;
    // en lo posible un solo ítem por conector (dos del mismo en la misma tanda se delatan). Se devuelve barajada.
    function pickTanda(items, d, n, rnd) {
        d = (d && typeof d === 'object') ? d : {};
        const failed = [], fresh = [], seen = [];
        shuffle(items || [], rnd).forEach(it => {
            const r = d[it.id];
            if (r && r.w) failed.push(it); else if (!r || !r.n) fresh.push(it); else seen.push(it);
        });
        seen.sort((a, b) => (Number(d[a.id].u) || 0) - (Number(d[b.id].u) || 0));
        const queue = failed.concat(fresh, seen), out = [], cons = new Set();
        queue.forEach(it => { if (out.length < n && !cons.has(it.con)) { out.push(it); cons.add(it.con); } });
        queue.forEach(it => { if (out.length < n && out.indexOf(it) === -1) out.push(it); });
        return shuffle(out, rnd);
    }
    const pyOf = (t) => { try { return typeof pinyinFor === 'function' ? pinyinFor(t, 'hsk') : ''; } catch (e) { return ''; } };
    const focusEl = (el) => { if (el) { try { el.focus({ preventScroll: true }); } catch (e) { /* noop */ } } };

    function renderCon(focusId) {
        stopTimer(true);
        view = 'con'; cur = null; T = null; Q = null;
        const C = conData();
        if (!C) { renderList(); return; }
        const d = conRead().d;
        const seen = C.items.filter(it => d[it.id] && d[it.id].n).length;
        const rep = C.items.filter(it => d[it.id] && d[it.id].w).length;
        shell('🔗', null,
            '<button type="button" class="red-back" id="red-back">‹ Consignas</button>' +
            '<span class="ex-pill">Práctica · HSK 4–5</span>' +
            '<h2 class="ex-title">Conectores <span lang="zh">关联词</span></h2>' +
            '<p class="ex-sub">Los conectores que ordenan un texto escrito. Completá cada oración con el que va: al responder ves la oración entera y por qué.</p>' +
            '<div class="red-meta" id="red-cstats"><span>' + C.fichas.length + ' conectores</span>' +
            '<span>' + seen + '/' + C.items.length + ' oraciones practicadas</span>' +
            (rep ? '<span class="red-crep">' + rep + ' para repasar</span>' : '') + '</div>' +
            '<div class="ex-actions col">' +
            '<button type="button" class="lq-btn lq-primary" id="red-cgo">▶ Practicar ' + Math.min(TANDA, C.items.length) + ' oraciones</button>' +
            '<button type="button" class="lq-btn lq-ghost" id="red-cficha">📋 Ficha de conectores</button></div>' +
            (C.revision === 'pendiente' ? '<p class="red-rev red-crev">El chino de esta práctica está pendiente de revisión.</p>' : '') +
            '<p class="ex-note">Primero salen las que fallaste la última vez y las que todavía no viste. El progreso queda en este dispositivo y viaja con el respaldo.</p>');
        focusEl((focusId && $(focusId)) || $('red-cgo'));
    }

    function startTanda() {
        const C = conData();
        if (!C) return;
        const items = pickTanda(C.items, conRead().d, TANDA);
        Q = { items, order: items.map(it => shuffle(it.opts)), idx: 0, res: items.map(() => null), answered: false };
        renderQ();
    }
    function qSegs() {
        return Q.res.map((r, i) => [r === 1 ? 'ok' : r === 0 ? 'bad' : '', i === Q.idx ? 'red-cur' : ''].filter(Boolean).join(' '));
    }
    function renderQ() {
        view = 'cq';
        const it = Q.items[Q.idx], parts = String(it.zh).split(BLANK);
        Q.answered = false;
        shell((Q.idx + 1) + '/' + Q.items.length, qSegs(),
            '<button type="button" class="red-back" id="red-cback">‹ Conectores</button>' +
            '<p class="ex-q">Elegí el conector que va en el hueco</p>' +
            '<div class="ex-cz red-cz" lang="zh">' + esc(parts[0]) + '<span class="lq-blank" id="red-cblank">？</span>' + esc(parts[1] || '') + '</div>' +
            '<div class="lq-opts" id="red-copts">' + Q.order[Q.idx].map((o, i) =>
                '<button type="button" class="lq-opt red-copt" data-o="' + esc(o) + '"><span class="lq-opt-letter">' + 'ABCD'[i] +
                '</span><span class="lq-opt-zh" lang="zh">' + esc(o) + '</span></button>').join('') + '</div>' +
            '<div id="red-cfb" class="ex-fbwrap" aria-live="polite"></div>');
        focusEl(body.querySelector('.red-copt'));
    }
    function answerQ(o) {
        if (!Q || Q.answered || view !== 'cq') return;
        const it = Q.items[Q.idx], good = o === it.ok;
        Q.answered = true;
        Q.res[Q.idx] = good ? 1 : 0;
        conMark(it.id, good);
        body.querySelectorAll('.red-copt').forEach(b => {
            b.disabled = true;
            if (b.dataset.o === it.ok) b.classList.add('is-right'); else if (b.dataset.o === o) b.classList.add('is-wrong');
        });
        const bl = $('red-cblank');
        if (bl) { bl.textContent = it.ok; bl.classList.add(good ? 'fill-ok' : 'fill-bad'); }
        const full = String(it.zh).replace(BLANK, it.ok), py = pyOf(full), f = fichaOf(it.con);
        const last = Q.idx === Q.items.length - 1;
        $('red-cfb').innerHTML =
            (good ? '<div class="lq-verdict ok">✓ ¡Correcto!</div>' : '<div class="lq-verdict bad">✗ Iba <span lang="zh">' + esc(it.ok) + '</span></div>') +
            '<div class="ex-fb' + (good ? ' ok' : ' bad') + '"><span class="ex-fb-zh" lang="zh">' + esc(full) + '</span>' +
            (py ? '<span class="py">' + esc(py) + '</span>' : '') + '<span class="es">' + esc(it.es) + '</span></div>' +
            '<p class="red-cnota">' + esc(it.nota) + '</p>' +
            (f ? '<p class="red-cfi"><span lang="zh">' + esc(f.zh) + '</span> · ' + esc(f.es) + '</p>' : '') +
            '<button type="button" class="lq-btn lq-primary ex-next" id="red-cnext">' + (last ? 'Ver resultado 🏁' : 'Siguiente ›') + '</button>';
        segEl.innerHTML = qSegs().map(s => '<span class="lq-seg' + (s ? ' ' + s : '') + '"></span>').join('');
        const nx = $('red-cnext');
        focusEl(nx);
        if (nx && nx.scrollIntoView) nx.scrollIntoView({ block: 'nearest' });
    }
    function nextQ() {
        if (!Q || !Q.answered) return;
        if (Q.idx < Q.items.length - 1) { Q.idx++; renderQ(); } else renderRes();
    }
    function renderRes() {
        view = 'cres';
        const good = Q.res.filter(r => r === 1).length, tot = Q.items.length;
        const wrong = Q.items.filter((it, i) => Q.res[i] !== 1);
        shell(good + '/' + tot, Q.res.map(r => r === 1 ? 'ok' : 'bad'),
            '<h2 class="ex-title">Conectores <span lang="zh">关联词</span></h2>' +
            '<div class="ex-score" id="red-cscore">' + good + '<span>/' + tot + '</span></div>' +
            (wrong.length
                ? '<h3 class="ex-sec">Para repasar</h3><ul class="red-cwrong">' + wrong.map(it =>
                    '<li><span lang="zh">' + esc(String(it.zh).replace(BLANK, '【' + it.ok + '】')) + '</span><span class="es">' + esc(it.es) + '</span></li>').join('') +
                    '</ul><p class="ex-note">Estas salen primero en la próxima tanda.</p>'
                : '<p class="ex-sub red-cperfect">Todas bien.</p>') +
            '<div class="ex-actions col"><button type="button" class="lq-btn lq-primary" id="red-cgo">▶ Otra tanda</button>' +
            '<button type="button" class="lq-btn lq-ghost" id="red-cback">‹ Conectores</button></div>');
        focusEl($('red-cgo'));
    }
    function fichaHtml(f) {
        return '<div class="red-estr-box red-ficha" data-id="' + esc(f.id) + '"><div class="red-estr-t"><span lang="zh">' + esc(f.zh) + '</span>' +
            (f.py ? ' <span class="red-fpy">' + esc(f.py) + '</span>' : '') +
            '<span class="red-estr-es">' + esc(f.es) + '</span></div>' +
            '<p class="red-fuso">' + esc(f.uso) + '</p>' +
            '<p class="red-fej"><span lang="zh">' + esc(f.ej) + '</span><span class="es">' + esc(f.ejEs) + '</span></p></div>';
    }
    function renderFicha() {
        const C = conData();
        if (!C) { renderList(); return; }
        stopTimer(true);
        view = 'cficha'; cur = null; T = null; Q = null;
        shell('📋', null,
            '<button type="button" class="red-back" id="red-cback">‹ Conectores</button>' +
            '<h2 class="ex-title">Ficha de conectores</h2>' +
            '<p class="ex-sub">Qué significa cada uno, cómo se arma y un ejemplo. Para tenerla a mano antes de escribir.</p>' +
            C.grupos.map(g => {
                const fs = C.fichas.filter(f => f && f.grupo === g.id);
                return fs.length ? '<h3 class="ex-sec">' + esc(g.es) + ' <span lang="zh">' + esc(g.zh) + '</span></h3>' + fs.map(fichaHtml).join('') : '';
            }).join('') +
            (C.revision === 'pendiente' ? '<p class="red-rev red-crev">El chino de esta ficha está pendiente de revisión.</p>' : ''));
        focusEl($('red-cback'));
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
        view = 'list'; cur = null; T = null; Q = null;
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
            const co = t.closest('.red-copt');
            if (co) { answerQ(co.dataset.o); return; }
            if (t.closest('#red-cnext')) { nextQ(); return; }
            if (t.closest('#red-conectores')) { renderCon(); return; }
            if (t.closest('#red-cgo')) { startTanda(); return; }
            if (t.closest('#red-cficha')) { renderFicha(); return; }
            if (t.closest('#red-cback')) { renderCon(view === 'cficha' ? 'red-cficha' : null); return; }
            const it = t.closest('.red-item');
            if (it) { renderItem(it.dataset.id); return; }
            if (t.closest('#red-guia')) { renderGuia(); return; }
            if (t.closest('#red-back')) {
                const from = view;
                renderList(from === 'item' ? lastId : null);
                if (from === 'con') focusEl($('red-conectores'));
                return;
            }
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
        count: countChars, used: connectorUsed, range: rangeOf, key: KEY,
        con: renderCon, conGo: startTanda, conAnswer: answerQ, conNext: nextQ, conFicha: renderFicha,
        conPick: pickTanda, conKey: CKEY, conTanda: TANDA,
        conState: () => ({ view, idx: Q ? Q.idx : -1, ids: Q ? Q.items.map(i => i.id) : [], res: Q ? Q.res.slice() : [], answered: !!(Q && Q.answered) })
    };
})();
