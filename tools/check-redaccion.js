#!/usr/bin/env node
// tools/check-redaccion.js — valida los datos y el registro de ✍️ Redacción (solo Node, sin navegador).
//   node tools/check-redaccion.js
// Qué revisa:
//   1) redaccion-consignas.js (window.REDACCION_LOTES): ids de lote y de consigna únicos y con forma segura (con el id de la
//      consigna se guarda el borrador), campos obligatorios, largo (número, [desde, hasta] o null), minutos razonables,
//      chino donde tiene que haber chino, conectores con sus partes («…» y no «...»), estructura que existe en el lote,
//      revisión en 'pendiente' | 'revisado' | 'nativo', y español en voseo (sin «puedes», «escribe», «elige»…).
//   2) Las funciones puras de redaccion.js (cargado sin DOM: init no encuentra la pantalla y sale): contador de 字,
//      conectores partidos en orden y el rango del largo pedido.
//   3) El registro en la app: los dos scripts en index.html (después de app.js, datos antes que la pantalla) y en el PRECACHE
//      de sw.js, la capa red-pop en nav.js, la tarjeta oculta en «aprendo español» (app.js) y la tarjeta y el popup en index.html.
//   4) Autoprueba: el validador tiene que dar error con 10 mutaciones de los datos (si no, la herramienta está rota).
//   5) 🔗 Conectores (conectores-items.js, window.CONECTORES): grupos, fichas y oraciones con hueco. Cada oración tiene un
//      solo «＿＿», 4 opciones distintas con la correcta adentro, una ficha que existe y, ya completada, uno de los patrones
//      de su ficha (marca); cada ficha tiene al menos una oración y su ejemplo cumple su patrón; ids estables y únicos;
//      voseo en lo que le habla al usuario (uso de la ficha y nota de la oración). La elección de la tanda de redaccion.js (lo fallado primero, después lo nuevo, un ítem por
//      conector), el registro (script antes de redaccion.js, PRECACHE) y una autoprueba con 10 mutaciones.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

let n = 0, fails = 0;
const ok = (c, m) => { n++; if (!c) { fails++; console.log('FAIL ' + m); } };

const HAN = /\p{Script=Han}/u;
const TUTEO = /\b(puedes|tienes|quieres|sabes|eres|escribe|elige|usa|mira|haz|piensa)\b/i;
const REV = ['pendiente', 'revisado', 'nativo'];

function loadData() {
    const sb = { window: {} };
    vm.createContext(sb);
    vm.runInContext(read('redaccion-consignas.js'), sb, { filename: 'redaccion-consignas.js' });
    return sb.window.REDACCION_LOTES;
}

// devuelve la lista de errores (vacía = datos en regla)
function validate(L) {
    const E = [];
    if (!Array.isArray(L) || !L.length) return ['REDACCION_LOTES no es un array con lotes'];
    const loteIds = new Set(), cIds = new Set();
    L.forEach((l, li) => {
        const tag = 'lote ' + (l && l.id || '#' + li);
        if (!l || typeof l !== 'object') { E.push(tag + ': no es un objeto'); return; }
        if (typeof l.id !== 'string' || !/^[a-z0-9-]+$/.test(l.id)) E.push(tag + ': id vacío o con caracteres raros');
        else if (loteIds.has(l.id)) E.push(tag + ': id de lote repetido'); else loteIds.add(l.id);
        if (typeof l.titulo !== 'string' || !l.titulo.trim()) E.push(tag + ': falta el título');
        if (REV.indexOf(l.revision) === -1) E.push(tag + ': revision tiene que ser ' + REV.join(' | '));
        ['titulo', 'sub', 'consejo'].forEach(k => { if (l[k] && TUTEO.test(l[k])) E.push(tag + ': «' + k + '» no está en voseo: ' + l[k]); });
        const estr = Array.isArray(l.estructuras) ? l.estructuras : [];
        const eIds = new Set();
        estr.forEach((e, ei) => {
            const et = tag + ', estructura ' + (e && e.id || '#' + ei);
            if (!e || typeof e.id !== 'string' || !e.id) { E.push(et + ': sin id'); return; }
            if (eIds.has(e.id)) E.push(et + ': id repetido'); eIds.add(e.id);
            if (!HAN.test(e.zh || '')) E.push(et + ': el nombre (zh) no tiene chino');
            if (!Array.isArray(e.pasos) || !e.pasos.length) E.push(et + ': sin pasos');
            else e.pasos.forEach((p, pi) => {
                if (!p || !HAN.test(p.zh || '')) E.push(et + ': el paso ' + (pi + 1) + ' no tiene chino');
                if (p && p.es && TUTEO.test(p.es)) E.push(et + ': el paso ' + (pi + 1) + ' no está en voseo: ' + p.es);
            });
            if (e.es && TUTEO.test(e.es)) E.push(et + ': «es» no está en voseo: ' + e.es);
        });
        if (l.frases != null && (!Array.isArray(l.frases) || l.frases.some(f => typeof f !== 'string' || !HAN.test(f)))) E.push(tag + ': frases tiene que ser una lista de frases en chino');
        if (!Array.isArray(l.consignas) || !l.consignas.length) { E.push(tag + ': sin consignas'); return; }
        l.consignas.forEach((c, ci) => {
            const ct = tag + ', consigna ' + (c && c.id || '#' + (ci + 1));
            if (!c || typeof c !== 'object') { E.push(ct + ': no es un objeto'); return; }
            if (typeof c.id !== 'string' || !/^[a-z0-9-]+$/.test(c.id)) E.push(ct + ': id vacío o con caracteres raros');
            else if (cIds.has(c.id)) E.push(ct + ': id de consigna repetido (en toda la app)'); else cIds.add(c.id);
            if (!HAN.test(c.tipo || '') || !/题$/.test(c.tipo)) E.push(ct + ': tipo tiene que ser el nombre chino del tipo de pregunta (…题)');
            if (typeof c.tipoEs !== 'string' || !c.tipoEs.trim() || HAN.test(c.tipoEs)) E.push(ct + ': falta tipoEs (en español)');
            if (!Number.isInteger(c.min) || c.min < 5 || c.min > 120) E.push(ct + ': min tiene que ser un entero entre 5 y 120');
            const lg = c.largo;
            const lgOk = lg === null || (typeof lg === 'number' && Number.isInteger(lg) && lg >= 50 && lg <= 2000) ||
                (Array.isArray(lg) && lg.length === 2 && lg.every(x => Number.isInteger(x) && x >= 50 && x <= 2000) && lg[0] < lg[1]);
            if (!lgOk) E.push(ct + ': largo tiene que ser null, un entero (50–2000) o [desde, hasta] con desde < hasta');
            if (!HAN.test(c.zh || '')) E.push(ct + ': la consigna (zh) no tiene chino');
            if (c.material != null && !HAN.test(c.material)) E.push(ct + ': material sin chino');
            if (c.partes != null && (!Array.isArray(c.partes) || !c.partes.length || c.partes.some(p => !HAN.test(p || '')))) E.push(ct + ': partes tiene que ser una lista en chino');
            if (c.usa != null) {
                if (!Array.isArray(c.usa) || !c.usa.length) E.push(ct + ': usa tiene que ser una lista');
                else c.usa.forEach(u => {
                    if (typeof u !== 'string' || !HAN.test(u)) E.push(ct + ': conector sin chino: ' + u);
                    else if (/\.\.\./.test(u)) E.push(ct + ': el conector «' + u + '» usa «...»: va «…»');
                    else if (u.split('…').some(p => !p.trim())) E.push(ct + ': el conector «' + u + '» tiene una parte vacía');
                });
            }
            if (c.estructura != null && !eIds.has(c.estructura)) E.push(ct + ': la estructura «' + c.estructura + '» no existe en el lote');
            if (c.tipoEs && TUTEO.test(c.tipoEs)) E.push(ct + ': tipoEs no está en voseo');
        });
    });
    return E;
}

// ── 1) datos ──
const L = loadData();
const errs = validate(L);
errs.forEach(e => ok(false, e));
ok(!errs.length, 'datos de redaccion-consignas.js en regla');
const total = (L || []).reduce((a, l) => a + ((l && l.consignas) || []).length, 0);
ok(total >= 8, 'hay al menos las 8 consignas del lote 1 (' + total + ')');
const l1 = (L || []).find(l => l.id === 'lote-1');
ok(!!l1 && l1.consignas.map(c => c.id).join() === 'r1-01,r1-02,r1-03,r1-04,r1-05,r1-06,r1-07,r1-08', 'lote 1: ids r1-01…r1-08 en orden (con ellos se guardan los borradores: no cambiarlos)');
ok(!!l1 && l1.revision === 'pendiente', 'lote 1: el chino queda pendiente de revisión');

// ── 2) funciones puras de redaccion.js ──
{
    const win = {};
    const doc = { readyState: 'complete', getElementById: () => null, addEventListener() {}, querySelectorAll: () => [] };
    const sb = { window: win, document: doc, localStorage: { getItem: () => null, setItem() {} }, setTimeout, clearTimeout, setInterval, clearInterval, console };
    vm.createContext(sb);
    vm.runInContext(read('redaccion.js'), sb, { filename: 'redaccion.js' });
    const D = win.RedaccionDebug;
    ok(!!D && typeof D.count === 'function', 'redaccion.js expone RedaccionDebug sin DOM');
    if (D) {
        ok(D.count('我爱你。') === 4, 'contador: hanzi y puntuación cuentan uno cada uno');
        ok(D.count(' 我 \n爱\t你 ') === 3, 'contador: los espacios y saltos de línea no cuentan');
        ok(D.count('40分钟') === 4, 'contador: las cifras cuentan una cada una');
        ok(D.count('') === 0 && D.count(null) === 0, 'contador: vacío = 0');
        ok(D.count('𠀀𠀁') === 2, 'contador: un carácter fuera del plano básico cuenta uno (no dos)');
        ok(D.used('不仅…而且', '游戏不仅有趣，而且有用') === true, 'conector partido: las dos partes, en orden');
        ok(D.used('不仅…而且', '而且有趣，不仅有用') === false, 'conector partido: en el orden inverso no cuenta');
        ok(D.used('不仅…而且', '不仅有趣') === false, 'conector partido: una parte sola no cuenta');
        ok(D.used('由于', '由于天气不好') === true && D.used('由于', '因为') === false, 'conector simple');
        ok(D.used('首先…其次…最后', '首先……其次……最后……') === true, 'conector de tres partes');
        const r1 = D.range(200), r2 = D.range([150, 200]);
        ok(r1 && r1.lo === 180 && r1.hi === 220 && r1.txt === '≈200 字', 'largo 200 → 180–220 (≈200 字)');
        ok(r2 && r2.lo === 150 && r2.hi === 200 && r2.txt === '150–200 字', 'largo [150, 200] → 150–200 字');
        ok(D.range(null) === null, 'largo null → sin largo');
        ok(D.key === 'ac_redaccion_v1' && /^ac_/.test(D.key), 'los borradores van en una clave ac_* (viaja con el respaldo)');
    }
}

// ── 3) registro en la app ──
{
    const html = read('index.html'), sw = read('sw.js'), nav = read('nav.js'), app = read('app.js');
    const iApp = html.indexOf('src="app.js'), iData = html.indexOf('src="redaccion-consignas.js'), iUi = html.indexOf('src="redaccion.js');
    ok(iApp > -1 && iData > iApp && iUi > iData, 'index.html carga redaccion-consignas.js y después redaccion.js, los dos después de app.js');
    ok(/src="redaccion-consignas\.js\?v=\d{8}[a-z]"/.test(html) && /src="redaccion\.js\?v=\d{8}[a-z]"/.test(html), 'los dos scripts llevan ?v=AAAAMMDDx');
    const pre = (sw.match(/const PRECACHE = \[([\s\S]*?)\n\];/) || [])[1] || '';
    ok(/'\.\/redaccion-consignas\.js'/.test(pre) && /'\.\/redaccion\.js'/.test(pre), 'los dos están en el PRECACHE de sw.js (andan sin conexión)');
    ok(/\{\s*id:\s*'red-pop',\s*close:\s*'#red-close'\s*\}/.test(nav), "nav.js registra la capa red-pop (Atrás = ✕)");
    const hide = (app.match(/\[([^\]]*'btn-exam-practice'[^\]]*)\]\.forEach\(\(id\) => show\(id, !cnMode\)\)/) || [])[1] || '';
    ok(/'btn-redaccion'/.test(hide), 'app.js oculta la tarjeta en «aprendo español» (cn-es)');
    ok(/id="btn-redaccion"[^>]*class="train-card"[^>]*aria-controls="red-pop"/.test(html), 'index.html: tarjeta #btn-redaccion en Practicar, con aria-controls');
    ok(/id="red-pop" class="lq-pop hidden"/.test(html) && /id="red-close"/.test(html) && /id="red-body"/.test(html), 'index.html: popup #red-pop con ✕ y cuerpo');
    const grid = (html.match(/<div class="train-grid">([\s\S]*?)\n            <\/div>/) || [])[1] || '';
    ok(grid.indexOf('btn-redaccion') > grid.indexOf('btn-exam-practice') && grid.indexOf('btn-exam-practice') > -1, 'la tarjeta va en la grilla de Practicar, después de la práctica tipo examen');
}

// ── 4) autoprueba: cada mutación tiene que dar error ──
{
    const clone = () => JSON.parse(JSON.stringify(L));
    const MUT = [
        ['id de consigna repetido', d => { d[0].consignas[1].id = d[0].consignas[0].id; }],
        ['id de consigna con espacio', d => { d[0].consignas[0].id = 'r1 01'; }],
        ['tipo sin 题', d => { d[0].consignas[0].tipo = '简答'; }],
        ['largo al revés', d => { d[0].consignas[0].largo = [200, 150]; }],
        ['minutos 0', d => { d[0].consignas[0].min = 0; }],
        ['consigna sin chino', d => { d[0].consignas[0].zh = 'Explicá los juegos en clase'; }],
        ['conector con «...»', d => { d[0].consignas[0].usa = ['不仅...而且']; }],
        ['estructura inexistente', d => { d[0].consignas[0].estructura = 'no-existe'; }],
        ['revisión inventada', d => { d[0].revision = 'ok'; }],
        ['español con tuteo', d => { d[0].consejo = 'Escribe una por día.'; }]
    ];
    MUT.forEach(([name, f]) => { const d = clone(); f(d); ok(validate(d).length > 0, 'autoprueba: el validador detecta «' + name + '»'); });
}

// ── 5) 🔗 conectores ──
function loadCon() {
    const sb = { window: {} };
    vm.createContext(sb);
    vm.runInContext(read('conectores-items.js'), sb, { filename: 'conectores-items.js' });
    return sb.window.CONECTORES;
}
// «尽管…但» → cada parte en orden dentro de la oración
const fits = (pat, txt) => {
    let at = 0;
    for (const part of String(pat).split('…').filter(Boolean)) { const i = txt.indexOf(part, at); if (i < 0) return false; at = i + part.length; }
    return true;
};
function validateCon(C) {
    const E = [];
    if (!C || typeof C !== 'object') return ['window.CONECTORES no está'];
    if (REV.indexOf(C.revision) === -1) E.push('revision tiene que ser ' + REV.join(' | '));
    const G = Array.isArray(C.grupos) ? C.grupos : [], F = Array.isArray(C.fichas) ? C.fichas : [], I = Array.isArray(C.items) ? C.items : [];
    if (!G.length || !F.length || !I.length) return E.concat(['faltan grupos, fichas u oraciones']);
    const gIds = new Set(), fIds = new Map(), iIds = new Set(), used = new Set();
    G.forEach((g, gi) => {
        if (!g || typeof g.id !== 'string' || !g.id) { E.push('grupo #' + gi + ': sin id'); return; }
        if (gIds.has(g.id)) E.push('grupo ' + g.id + ': id repetido'); gIds.add(g.id);
        if (!g.es || !HAN.test(g.zh || '')) E.push('grupo ' + g.id + ': falta el nombre en español o en chino');
    });
    F.forEach((f, fi) => {
        const t = 'ficha ' + (f && f.id || '#' + fi);
        if (!f || typeof f.id !== 'string' || !/^[a-z0-9-]+$/.test(f.id)) { E.push(t + ': id vacío o con caracteres raros'); return; }
        if (fIds.has(f.id)) E.push(t + ': id repetido'); fIds.set(f.id, f);
        if (!gIds.has(f.grupo)) E.push(t + ': grupo que no existe (' + f.grupo + ')');
        if (!HAN.test(f.zh || '') || !HAN.test(f.ej || '')) E.push(t + ': el conector o el ejemplo no tienen chino');
        if (/\.\.\./.test(f.zh || '')) E.push(t + ': usa «...» en vez de «…»');
        ['py', 'es', 'uso', 'ejEs'].forEach(k => { if (typeof f[k] !== 'string' || !f[k].trim()) E.push(t + ': falta «' + k + '»'); });
        // voseo solo en lo que le habla al usuario (uso, nota): las traducciones pueden decir «escribe» en tercera persona
        if (f.uso && TUTEO.test(f.uso)) E.push(t + ': «uso» no está en voseo: ' + f.uso);
        if (!Array.isArray(f.marca) || !f.marca.length || f.marca.some(m => typeof m !== 'string' || !HAN.test(m))) E.push(t + ': marca tiene que ser una lista de patrones en chino');
        else if (!f.marca.some(m => fits(m, f.ej || ''))) E.push(t + ': el ejemplo no cumple ningún patrón de marca');
    });
    I.forEach((it, ii) => {
        const t = 'oración ' + (it && it.id || '#' + ii);
        if (!it || typeof it.id !== 'string' || !/^cn-\d{3}$/.test(it.id)) { E.push(t + ': id tiene que ser cn-NNN'); return; }
        if (iIds.has(it.id)) E.push(t + ': id repetido'); iIds.add(it.id);
        const f = fIds.get(it.con);
        if (!f) E.push(t + ': ficha que no existe (' + it.con + ')'); else used.add(it.con);
        const zh = String(it.zh || '');
        if (zh.split('＿＿').length !== 2) E.push(t + ': tiene que tener un solo hueco «＿＿»');
        if (!HAN.test(it.ok || '')) E.push(t + ': falta la respuesta en chino');
        const o = Array.isArray(it.opts) ? it.opts : [];
        if (o.length !== 4 || new Set(o).size !== 4 || o.some(x => typeof x !== 'string' || !HAN.test(x))) E.push(t + ': tiene que tener 4 opciones distintas en chino');
        else if (o.indexOf(it.ok) === -1) E.push(t + ': la respuesta no está entre las opciones');
        if (f && Array.isArray(f.marca) && !f.marca.some(m => fits(m, zh.replace('＿＿', it.ok || '')))) E.push(t + ': completada, no cumple ningún patrón de su ficha');
        ['es', 'nota'].forEach(k => {
            if (typeof it[k] !== 'string' || !it[k].trim()) E.push(t + ': falta «' + k + '»');
            else if (k === 'nota' && TUTEO.test(it[k])) E.push(t + ': «nota» no está en voseo: ' + it[k]);
        });
    });
    F.forEach(f => { if (f && f.id && !used.has(f.id)) E.push('ficha ' + f.id + ': no tiene ninguna oración para practicar'); });
    return E;
}
const CON = loadCon();
{
    const ce = validateCon(CON);
    ce.forEach(e => ok(false, 'conectores: ' + e));
    ok(!ce.length, 'datos de conectores-items.js en regla');
    const I = (CON && CON.items) || [], F = (CON && CON.fichas) || [];
    ok(I.length >= 50 && F.length >= 30, 'conectores: al menos 30 fichas y 50 oraciones (' + F.length + ' / ' + I.length + ')');
    ['jinguan', 'youyu', 'suizhe', 'jiran'].forEach(id => ok(I.some(it => it.con === id), 'conectores: practica ' + id + ' (los que faltaban en la app)'));
    ok(CON && CON.revision === 'pendiente', 'conectores: el chino queda pendiente de revisión');

    // la tanda de redaccion.js
    const win = {};
    const doc = { readyState: 'complete', getElementById: () => null, addEventListener() {}, querySelectorAll: () => [] };
    const sb = { window: win, document: doc, localStorage: { getItem: () => null, setItem() {} }, setTimeout, clearTimeout, setInterval, clearInterval, console };
    vm.createContext(sb);
    vm.runInContext(read('redaccion.js'), sb, { filename: 'redaccion.js' });
    const D = win.RedaccionDebug;
    ok(!!D && typeof D.conPick === 'function', 'redaccion.js expone la elección de la tanda');
    if (D && I.length) {
        let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
        ok(D.conKey === 'ac_conectores_v1' && D.conTanda === 10, 'progreso en ac_conectores_v1 (viaja con el respaldo); tandas de 10');
        const t0 = D.conPick(I, {}, 10, rnd);
        ok(t0.length === 10 && new Set(t0.map(i => i.id)).size === 10, 'tanda: 10 oraciones sin repetir');
        ok(new Set(t0.map(i => i.con)).size === 10, 'tanda: un conector distinto por oración cuando alcanza');
        const d = {}; I.forEach((it, k) => { d[it.id] = { n: 1, e: 0, w: 0, u: 1000 + k }; });
        d[I[40].id] = { n: 2, e: 1, w: 1, u: 9e12 }; d[I[3].id] = { n: 1, e: 1, w: 1, u: 9e12 };
        delete d[I[20].id];
        const t1 = D.conPick(I, d, 10, rnd).map(i => i.id);
        ok(t1.indexOf(I[40].id) > -1 && t1.indexOf(I[3].id) > -1, 'tanda: entran las falladas la última vez aunque sean recientes');
        ok(t1.indexOf(I[20].id) > -1, 'tanda: entra la nunca vista');
        const all = I.map(it => it.id); I.forEach(it => { d[it.id] = { n: 1, e: 0, w: 0, u: 5000 }; }); d[I[0].id].u = 1;
        ok(D.conPick(I, d, 10, rnd).some(i => i.id === all[0]), 'tanda: entre las vistas, primero la más vieja');
        ok(D.conPick(I.slice(0, 3), {}, 10, rnd).length === 3, 'tanda: con menos oraciones que 10, salen todas');
    }

    // registro
    const html = read('index.html'), sw = read('sw.js');
    const iData = html.indexOf('src="conectores-items.js'), iUi = html.indexOf('src="redaccion.js');
    ok(iData > html.indexOf('src="app.js') && iUi > iData, 'index.html carga conectores-items.js antes de redaccion.js');
    ok(/src="conectores-items\.js\?v=\d{8}[a-z]"/.test(html), 'conectores-items.js lleva ?v=AAAAMMDDx');
    const pre = (sw.match(/const PRECACHE = \[([\s\S]*?)\n\];/) || [])[1] || '';
    ok(/'\.\/conectores-items\.js'/.test(pre), 'conectores-items.js está en el PRECACHE de sw.js');

    // autoprueba
    const cc = () => JSON.parse(JSON.stringify(CON));
    const MUTC = [
        ['dos huecos', d => { d.items[0].zh = d.items[0].zh.replace('＿＿', '＿＿，＿＿'); }],
        ['sin hueco', d => { d.items[0].zh = d.items[0].zh.replace('＿＿', d.items[0].ok); }],
        ['respuesta fuera de las opciones', d => { d.items[0].opts = d.items[0].opts.map(o => o === d.items[0].ok ? '因此' + o : o); }],
        ['opción repetida', d => { d.items[0].opts[1] = d.items[0].opts[0]; }],
        ['ficha inexistente', d => { d.items[0].con = 'no-existe'; }],
        ['respuesta que no cumple el patrón', d => { const it = d.items[0]; const alt = it.opts.find(o => o !== it.ok); it.ok = alt; }],
        ['id repetido', d => { d.items[1].id = d.items[0].id; }],
        ['ficha sin oraciones', d => { const id = d.items[0].con; d.items = d.items.filter(i => i.con !== id); }],
        ['nota con tuteo', d => { d.items[0].nota = 'Elige el que marca causa.'; }],
        ['grupo inexistente', d => { d.fichas[0].grupo = 'otro'; }]
    ];
    MUTC.forEach(([name, f]) => { const d = cc(); f(d); ok(validateCon(d).length > 0, 'autoprueba conectores: el validador detecta «' + name + '»'); });
}

console.log(total + ' consignas · comprobaciones ' + n + ' · FALLAS: ' + fails);
process.exit(fails ? 1 : 0);
