#!/usr/bin/env node
// tools/check-oraciones-hsk.js — valida las oraciones de HSK 2 y HSK 3 de la práctica tipo examen (v274). Solo Node, sin navegador.
//   node tools/check-oraciones-hsk.js
// Qué revisa (exam-items.js: el banco de HSK2 y los `clozes` de HSK2 y HSK3):
//   1) Forma: ids únicos; HSK2 con 6 diálogos, 6 lecturas, de 9 a 20 oraciones para ordenar y clozes; HSK3 SOLO con clozes
//      (si trajera diálogos/lecturas/órdenes dejaría de ser la tanda de lecturas).
//   2) Nivel: TODOS los caracteres (simplificado) están en el vocabulario de la app hasta ese nivel (HSK2 = HSK 1 + 2,
//      HSK3 = HSK 1 a 3; data-embedded.js). El tradicional tiene el mismo largo y cada par simplificado→tradicional
//      aparece en ese vocabulario (o es el mismo carácter).
//   3) Clozes: un solo hueco ___ en zh y en zhT (en el mismo lugar); 3 opciones distintas; cada opción es una palabra del
//      vocabulario hasta el nivel con SU tradicional, pinyin y glosa (salvo 2 locuciones documentadas abajo); la oración
//      completa no es una línea ni un hueco de las lecciones; sin oraciones ni traducciones repetidas.
//   4) Gramática: entre HSK2 y HSK3 aparecen 正在, 被, 跟…一样, 越来越, 除了, 为了 y 一…就, y cada oración marcada con g lo usa.
//   5) Español: voseo (sin tuteo) y sin campos vacíos.
//   6) Tandas (ExamDebug.build en una VM, sin DOM): HSK2 = 20 ítems 5/3/6/3/3 con al menos 3 huecos del banco;
//      HSK3 = tanda de lecturas (texto + escuchar + completar) con al menos la mitad de los huecos del banco;
//      HSK1 = sin cambios (todos los huecos salen de sus lecciones).
//   7) Autoprueba: sin el banco de clozes, las tandas ya no traen huecos del banco (si no, la herramienta está rota).
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
let n = 0, fails = 0;
const ok = (c, m) => { n++; if (!c) { fails++; console.log('FAIL ' + m); } };
const leer = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

// ── vocabulario HSK de la app ──
const vctx = { window: {}, console };
vm.createContext(vctx);
vm.runInContext(leer('data-embedded.js') + '\n;this.__D = EMBEDDED_MODULE_DATA;', vctx);
const D = vctx.__D;
const VOC = {}; // palabra simplificada → { n, t, p, e }
const PARES = new Set(); // 'simp|trad' por carácter, de todo el vocabulario
Object.keys(D).forEach((k) => (Array.isArray(D[k]) ? D[k] : []).forEach((r) => {
    if (!Array.isArray(r) || typeof r[0] !== 'string') return;
    const t = r[1] || r[0];
    if (t.length === r[0].length) for (let i = 0; i < t.length; i++) PARES.add(r[0][i] + '|' + t[i]);
}));
[1, 2, 3].forEach((lv) => D['HSK' + lv].forEach((r) => {
    if (!VOC[r[0]]) VOC[r[0]] = { n: lv, t: r[1] || r[0], p: r[2], e: r[3] };
}));
const charsHasta = (N) => {
    const s = new Set();
    for (let lv = 1; lv <= N; lv++) D['HSK' + lv].forEach((r) => Array.from(r[0]).forEach((c) => s.add(c)));
    return s;
};
const CH = { 2: charsHasta(2), 3: charsHasta(3) };
// locuciones de opción que no son UNA entrada del vocabulario (sus caracteres sí lo son)
const LOCUCIONES = { '什么时候': { t: '什麼時候', p: 'shénme shíhou' } };
const HAN = /[㐀-鿿]/;

// ── la app en una VM (lecciones, banco, lecturas y la práctica) ──
function cargarApp(mutar) {
    const store = {};
    const ctx = {
        console, Math, JSON, Date,
        localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
        document: { readyState: 'loading', addEventListener() {}, getElementById: () => null, querySelectorAll: () => [] },
        scriptFor: () => 'simp'
    };
    ctx.window = ctx;
    vm.createContext(ctx);
    ['lessons.js', 'lessons-extra.js', 'readings-pilot.js', 'exam-items.js'].forEach((f) => vm.runInContext(leer(f), ctx, { filename: f }));
    if (mutar) mutar(ctx);
    vm.runInContext(leer('exam-practice.js'), ctx, { filename: 'exam-practice.js' });
    return ctx;
}
const APP = cargarApp();
const E = APP.EXAM_ITEMS;
const LECC = APP.GRADED_LESSONS;
const sinPunt = (s) => String(s).replace(/[。！？!?.，,、；：「」『』…—\s]/g, '');
const LINEAS = new Set(), QUIZ = new Set();
LECC.forEach((l) => {
    (l.lines || []).forEach((x) => { LINEAS.add(sinPunt(x.zh)); if (x.zhT) LINEAS.add(sinPunt(x.zhT)); });
    (l.quiz || []).forEach((q) => QUIZ.add(sinPunt(q.zh)));
});

const TU = /\b(tú|tienes|quieres|puedes|eres|haces|piensas|prefieres|sabes|necesitas|debes|vienes|dices|cuídate|ponte)\b/i;
const nivelOk = (zh, N, tag) => {
    const fuera = Array.from(zh).filter((c) => HAN.test(c) && !CH[N].has(c));
    ok(!fuera.length, tag + ': caracteres fuera de HSK 1-' + N + ' «' + fuera.join('') + '» en ' + zh);
};
const tradOk = (zh, zhT, tag) => {
    ok(typeof zhT === 'string' && zhT.length === zh.length, tag + ': el tradicional tiene otro largo ' + zh + ' / ' + zhT);
    if (!zhT || zhT.length !== zh.length) return;
    const raros = [];
    for (let i = 0; i < zh.length; i++) if (zh[i] !== zhT[i] && HAN.test(zh[i]) && !PARES.has(zh[i] + '|' + zhT[i])) raros.push(zh[i] + '→' + zhT[i]);
    ok(!raros.length, tag + ': pares simplificado→tradicional que no están en el vocabulario ' + raros.join(' '));
};
const esOk = (es, tag) => {
    ok(typeof es === 'string' && es.trim().length >= 2, tag + ': falta el español');
    ok(!TU.test(es || ''), tag + ': tuteo en «' + es + '»');
};

// 1) forma
const H2 = E.HSK2, H3 = E.HSK3;
ok(H2 && Array.isArray(H2.dialogues) && H2.dialogues.length === 6, 'HSK2: 6 diálogos');
ok(H2 && Array.isArray(H2.readings) && H2.readings.length === 6, 'HSK2: 6 lecturas');
ok(H2 && Array.isArray(H2.orders) && H2.orders.length >= 9 && H2.orders.length <= 20, 'HSK2: de 9 a 20 oraciones para ordenar');
ok(H2 && Array.isArray(H2.clozes) && H2.clozes.length >= 30, 'HSK2: al menos 30 oraciones con hueco (' + (H2 && H2.clozes || []).length + ')');
ok(H3 && Array.isArray(H3.clozes) && H3.clozes.length >= 30, 'HSK3: al menos 30 oraciones con hueco (' + (H3 && H3.clozes || []).length + ')');
ok(H3 && !H3.dialogues && !H3.readings && !H3.orders, 'HSK3: solo clozes (sigue siendo la tanda de lecturas)');
const ids = new Set();
Object.keys(E).forEach((k) => ['dialogues', 'readings', 'orders', 'clozes'].forEach((s) => (E[k][s] || []).forEach((x) => {
    ok(x && x.id && !ids.has(x.id), 'id repetido o vacío ' + (x && x.id));
    ids.add(x && x.id);
})));

// 2) y 5) diálogos, lecturas y órdenes de HSK2
H2.dialogues.forEach((d) => {
    ok(d.lines.length >= 4 && d.lines.length <= 6 && d.lines.every((l) => l.who === 'a' || l.who === 'b'), d.id + ': 4 a 6 líneas de dos voces');
    d.lines.forEach((l, i) => { nivelOk(l.zh, 2, d.id + '.' + i); tradOk(l.zh, l.zhT, d.id + '.' + i); esOk(l.es, d.id + '.' + i); });
    ok(d.q && d.q.opts.length === 3 && new Set(d.q.opts).size === 3, d.id + ': pregunta con 3 opciones distintas');
    esOk(d.q.es, d.id + '.q'); d.q.opts.forEach((o, i) => esOk(o, d.id + '.q' + i));
});
H2.readings.forEach((r) => {
    nivelOk(r.zh, 2, r.id); tradOk(r.zh, r.zhT, r.id); esOk(r.es, r.id);
    ok(r.q && r.q.opts.length === 3 && new Set(r.q.opts).size === 3, r.id + ': pregunta con 3 opciones distintas');
    esOk(r.q.es, r.id + '.q'); r.q.opts.forEach((o, i) => esOk(o, r.id + '.q' + i));
});
const todasOrdenes = [];
Object.keys(E).forEach((k) => (E[k].orders || []).forEach((o) => todasOrdenes.push(o.zh)));
H2.orders.forEach((o) => {
    nivelOk(o.zh, 2, o.id); tradOk(o.zh, o.zhT, o.id); esOk(o.es, o.id);
    ok(o.w.join('') === o.zh && o.wT.join('') === o.zhT && o.w.length === o.wT.length && o.w.length >= 3 && o.w.length <= 9, o.id + ': las fichas arman la oración');
    ok(!/[，、；：「」。！？,.]/.test(o.zh + o.zhT), o.id + ': sin puntuación');
    ok(o.st === 'ok' || o.st === 'pend', o.id + ': st');
    ok(todasOrdenes.filter((z) => z === o.zh).length === 1, o.id + ': oración repetida en el banco');
    ok(![...LINEAS].some((s) => s === o.zh || (s.length >= 4 && s.includes(o.zh))), o.id + ': está en una lección');
});

// 3) clozes
const vistosZh = new Set(), vistosEs = new Set(), tags = {};
[['HSK2', 2], ['HSK3', 3]].forEach(([k, N]) => E[k].clozes.forEach((c) => {
    const tag = c.id;
    ok(c.zh.split('___').length === 2 && c.zhT.split('___').length === 2 && c.zh.indexOf('___') === c.zhT.indexOf('___'), tag + ': un solo hueco, en el mismo lugar en zh y zhT');
    ok(Array.isArray(c.opts) && c.opts.length === 3 && new Set(c.opts.map((o) => o.z)).size === 3, tag + ': 3 opciones distintas');
    c.opts.forEach((o, i) => {
        const v = VOC[o.z], loc = LOCUCIONES[o.z];
        ok(!!(v || loc), tag + ': la opción ' + o.z + ' no está en el vocabulario HSK 1-3');
        if (v) {
            ok(v.n <= N, tag + ': la opción ' + o.z + ' es de HSK ' + v.n + ' (nivel ' + N + ')');
            ok(o.t === v.t && o.p === v.p && o.e === v.e, tag + ': la opción ' + o.z + ' no copia tradicional/pinyin/glosa del vocabulario');
        } else if (loc) {
            ok(o.t === loc.t && o.p === loc.p && Array.from(o.z).every((ch) => CH[N].has(ch)), tag + ': la locución ' + o.z);
        }
        ok(i > 0 || (o.e && o.p), tag + ': la correcta trae pinyin y glosa');
    });
    const full = c.zh.replace('___', c.opts[0].z), fullT = c.zhT.replace('___', c.opts[0].t);
    nivelOk(full, N, tag); tradOk(full, fullT, tag); esOk(c.es, tag);
    ok(!LINEAS.has(sinPunt(full)) && !QUIZ.has(sinPunt(c.zh)), tag + ': copia una línea o un hueco de las lecciones');
    ok(!vistosZh.has(full), tag + ': oración repetida'); vistosZh.add(full);
    ok(!vistosEs.has(c.es), tag + ': traducción repetida'); vistosEs.add(c.es);
    if (c.g) {
        (tags[c.g] = tags[c.g] || []).push(tag);
        const marcas = c.g.split(/\s*(?:…|\/)\s*/).filter(Boolean);
        ok(marcas.every((m) => full.includes(m)), tag + ': marcado ' + c.g + ' pero la oración no lo usa');
    }
}));
// 4) gramática pedida
['正在', '被', '跟…一样', '越来越', '除了', '为了', '一…就'].forEach((g) => {
    const con = Object.keys(tags).filter((t) => t === g || t.startsWith(g)).reduce((a, t) => a.concat(tags[t]), []);
    ok(con.length >= 2, 'gramática ' + g + ': al menos 2 oraciones (' + con.join(',') + ')');
});

// 6) tandas
const delBanco = (ctx, k) => new Set((ctx.EXAM_ITEMS[k] && ctx.EXAM_ITEMS[k].clozes || []).map((c) => c.zh));
function medir(ctx, k, veces) {
    const B = delBanco(ctx, k), r = { mezclas: {}, minBanco: 99, maxBanco: 0, malOk: 0, n20: 0, texto: 0, minCloze: 99 };
    for (let i = 0; i < veces; i++) {
        const S = ctx.ExamDebug.build(k);
        if (S.items.length === 20) r.n20++;
        const t = {};
        S.items.forEach((it) => { t[it.type] = (t[it.type] || 0) + 1; });
        const mix = ['listen', 'dialogue', 'cloze', 'reading', 'order', 'rtext'].map((x) => t[x] || 0).join('/');
        r.mezclas[mix] = (r.mezclas[mix] || 0) + 1;
        if (t.rtext) r.texto++;
        const cz = S.items.filter((it) => it.type === 'cloze');
        r.minCloze = Math.min(r.minCloze, cz.length);
        const nb = cz.filter((it) => B.has(it.zhS)).length;
        r.minBanco = Math.min(r.minBanco, nb - Math.ceil(cz.length / 2)); // ≥ 0 si al menos la mitad sale del banco
        r.maxBanco = Math.max(r.maxBanco, nb);
        if (cz.some((it) => it.opts.filter((o) => o.ok).length !== 1)) r.malOk++;
    }
    return r;
}
const R2 = medir(APP, 'HSK2', 200);
ok(R2.n20 === 200 && Object.keys(R2.mezclas).join() === '5/3/6/3/3/0', 'HSK2: 20 ítems con la mezcla 5/3/6/3/3 ' + JSON.stringify(R2.mezclas));
ok(R2.minBanco >= 0 && R2.malOk === 0, 'HSK2: al menos la mitad de Completar sale del banco y cada hueco tiene una sola correcta ' + JSON.stringify(R2));
const R3 = medir(APP, 'HSK3', 200);
ok(R3.n20 === 200 && R3.texto === 200, 'HSK3: sigue siendo la tanda de lecturas (20 ítems con texto) ' + JSON.stringify(R3.mezclas));
ok(R3.minBanco >= 0 && R3.malOk === 0 && R3.minCloze >= 4, 'HSK3: al menos la mitad de Completar sale del banco ' + JSON.stringify(R3));
const quizHSK1 = new Set();
LECC.filter((l) => !l.exam && l.hsk === 1).forEach((l) => (l.quiz || []).forEach((q) => quizHSK1.add(q.zh)));
let fueraH1 = 0;
for (let i = 0; i < 100; i++) APP.ExamDebug.build('HSK1').items.filter((it) => it.type === 'cloze').forEach((it) => { if (!quizHSK1.has(it.zhS)) fueraH1++; });
ok(fueraH1 === 0, 'HSK1: todos los huecos siguen saliendo de sus lecciones (' + fueraH1 + ' fuera)');

// 7) autoprueba: sin clozes, la medición tiene que dar 0 del banco
const SIN = cargarApp((ctx) => { ctx.__guard = [delBanco(ctx, 'HSK2'), delBanco(ctx, 'HSK3')]; ctx.EXAM_ITEMS.HSK2.clozes = []; ctx.EXAM_ITEMS.HSK3.clozes = []; });
let colados = 0;
for (let i = 0; i < 50; i++) ['HSK2', 'HSK3'].forEach((k, j) => SIN.ExamDebug.build(k).items.forEach((it) => { if (it.type === 'cloze' && SIN.__guard[j].has(it.zhS)) colados++; }));
ok(colados === 0, 'autoprueba: sin el banco no sale ningún hueco del banco (' + colados + ')');
ok(medir(SIN, 'HSK2', 20).minBanco < 0, 'autoprueba: sin el banco la medición «mitad del banco» falla');

console.log((H2.clozes.length + H3.clozes.length) + ' oraciones con hueco · HSK2 ' + H2.dialogues.length + ' diálogos, ' + H2.readings.length + ' lecturas, ' + H2.orders.length + ' para ordenar · comprobaciones ' + n + ' · FALLAS: ' + fails);
process.exit(fails ? 1 : 0);
