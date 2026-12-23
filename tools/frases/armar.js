// tools/frases/armar.js — arma los módulos «✍️ Frases de ejemplo» (Frases-HSK4, Frases-HSK5) desde tools/frases/fuente-hsk*.json.
// Lo usan tools/build-frases.js (escribe frases-hsk45.js) y tools/check-frases.js (lo vuelve a armar, valida y compara): una sola implementación.
//   · Tradicional: OpenCC s2tw con las correcciones de tools/lecturas-examen/config.json (tools/lecturas-examen/opencc-s2tw.py; pip install opencc).
//     La palabra del hueco se corta de la oración COMPLETA convertida (s2tw conserva el largo carácter a carácter), como en las lecturas.
//   · Pinyin: pinyinFor(texto, 'hsk') de pinyin-familias.js (la convención del lector: una sílaba por carácter), con mayúscula inicial y la puntuación latina.
//   · Nivel: tools/lecturas-examen/nivel.js sobre las listas embebidas (data-embedded.js): la palabra está EXACTAMENTE en HSK n y la oración no tiene
//     ninguna palabra fuera de HSK 1..n. El segmentador es el de dict.js en Node (Intl.Segmenter de Node), sin navegador.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..');
const NIVELES = [4, 5];
const ERHUA = '点哪这那会块边些玩事'; // 儿 detrás de estos caracteres es el sufijo erhua (no 儿 «hijo»: 女儿, 儿童)
const PUNT = { '，': ', ', '。': '.', '？': '?', '！': '!', '：': ': ', '；': '; ', '、': ', ', '“': '"', '”': '"', '「': '"', '」': '"', '（': ' (', '）': ') ', '…': '…' };

function contexto() {
    const ctx = { console, Intl, localStorage: { getItem() { return null; }, setItem() {} }, navigator: { language: 'es' } }; ctx.window = ctx; ctx.self = ctx;
    ctx.document = { addEventListener() {}, getElementById() { return null; }, querySelector() { return null; }, querySelectorAll() { return []; }, createElement() { return { style: {}, setAttribute() {}, appendChild() {} }; }, head: { appendChild() {} }, documentElement: {} };
    vm.createContext(ctx);
    for (const f of ['text-utils.js', 'dict-mini.js', 'data-embedded.js', 'dict.js'])
        vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8') + (f === 'data-embedded.js' ? ';this.EMBEDDED_MODULE_DATA=EMBEDDED_MODULE_DATA;' : ''), ctx, { filename: f });
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'tools', 'lecturas-examen', 'nivel.js'), 'utf8'), ctx);
    ctx.pinyinPro = require(path.join(ROOT, 'pinyin-pro.min.js')); ctx.window.pinyinPro = ctx.pinyinPro;
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'pinyin-familias.js'), 'utf8'), ctx);
    return ctx;
}

function pinyinOracion(ctx, zh) {
    ctx.__t = zh; const sil = vm.runInContext("pinyinArrayFor(__t, 'hsk')", ctx), ch = Array.from(zh);
    let out = '';
    ch.forEach((c, i) => { if (PUNT[c] !== undefined) out = out.replace(/ $/, '') + PUNT[c];
        else if (c === '儿' && ERHUA.includes(ch[i - 1])) out += 'r'; // erhua (点儿, 哪儿…): la r va pegada a la sílaba anterior, como en pinyinFor
        else if (/[㐀-鿿]/.test(c)) out += (out && !/[ "(]$/.test(out) ? ' ' : '') + sil[i]; else out += c; });
    out = out.replace(/\s+/g, ' ').trim();
    return out.charAt(0).toUpperCase() + out.slice(1);
}

// → { modulos: { 'Frases-HSK4': [...], 'Frases-HSK5': [...] }, errores: [], n }
function armar(opts) {
    const ctx = contexto(), LN = ctx.LecNivel, errores = [], E = (m) => errores.push(m);
    const fuentes = NIVELES.map(nv => ({ nv, src: JSON.parse(fs.readFileSync(path.join(__dirname, 'fuente-hsk' + nv + '.json'), 'utf8')).frases }));
    const todas = []; fuentes.forEach(f => f.src.forEach(e => todas.push(e.zh.replace(/[[\]]/g, ''))));
    let oc = null;
    try { oc = JSON.parse(cp.execFileSync('python3', [path.join(ROOT, 'tools', 'lecturas-examen', 'opencc-s2tw.py')], { input: JSON.stringify(todas), encoding: 'utf8' })); }
    catch (e) { if (!(opts && opts.sinOpenCC)) throw new Error('no pude correr OpenCC (pip install opencc): ' + String(e.message || e).split('\n')[0]); }
    const modulos = {}; let k = 0, n = 0; const ids = new Set(), palabras = new Set();
    fuentes.forEach(({ nv, src }) => {
        const mod = 'Frases-HSK' + nv;
        modulos[mod] = src.map(e => {
            const full = todas[k], T = oc ? oc.t[k] : null, back = oc ? oc.back[k] : null; k++;
            const w = 'fr' + nv + ' ' + e.id + ' «' + e.palabra + '»';
            n++; if (!/^fr\d_\d{3}$/.test(e.id) || ids.has(e.id)) E(w + ': id vacío, mal formado o repetido'); ids.add(e.id);
            n++; if (palabras.has(e.palabra)) E(w + ': palabra repetida'); palabras.add(e.palabra);
            const mz = e.zh.match(/\[([^\]]+)\]/g) || [], me = e.es.match(/\[([^\]]+)\]/g) || [];
            n++; if (mz.length !== 1 || mz[0] !== '[' + e.palabra + ']') E(w + ': el chino debe tener UN hueco [' + e.palabra + ']');
            n++; if (me.length !== 1) E(w + ': el español debe tener UN hueco [..]');
            n++; if (LN.nivelExacto(e.palabra) !== nv) E(w + ': la palabra está en HSK ' + LN.nivelExacto(e.palabra) + ', no en HSK ' + nv);
            const fuera = LN.analizar([full], nv, {}).fuera; n++; if (fuera.length) E(w + ': fuera de HSK 1-' + nv + ': ' + fuera.join(' '));
            n++; if (/\b(tú|tienes|puedes|eres|quieres|sabes|haz|ven|di)\b/i.test(e.es)) E(w + ': el español va con voseo');
            n++; if (!Array.isArray(e.alternativas)) E(w + ': alternativas debe ser una lista');
            const i = Array.from(e.zh.slice(0, e.zh.indexOf('['))).length, len = Array.from(e.palabra).length;
            let tFull = full, tAns = e.palabra, tCloze = full.replace(e.palabra, '___');
            if (oc) { const ta = Array.from(T);
                n++; if (ta.length !== Array.from(full).length) { E(w + ': s2tw cambió el largo'); }
                n++; if (back !== full) E(w + ': la ida y vuelta tw2s no vuelve al simplificado (' + back + ')');
                tFull = T; tAns = ta.slice(i, i + len).join(''); tCloze = ta.slice(0, i).join('') + '___' + ta.slice(i + len).join(''); }
            const esAns = me.length ? me[0].slice(1, -1) : '';
            const o = { id: e.id, level: nv, module: mod,
                spanish_full: e.es.replace(/[[\]]/g, ''), spanish_cloze: e.es.replace(/\[[^\]]+\]/, '___'), spanish_answer: esAns,
                chinese_simp_full: full, chinese_simp_cloze: e.zh.replace(/\[[^\]]+\]/, '___'), chinese_simp_answer: e.palabra,
                chinese_trad_full: tFull, chinese_trad_cloze: tCloze, chinese_trad_answer: tAns,
                pinyin: pinyinOracion(ctx, full) };
            if (e.alternativas && e.alternativas.length) o.spanish_alternatives = e.alternativas.slice();
            return o;
        });
    });
    return { modulos, errores, n, conOpenCC: !!oc };
}

function codigo(modulos) {
    const cab = ['/* ============================================================',
        '   frases-hsk45.js — ✍️ Frases de ejemplo: una oración con hueco por palabra de HSK 4 y de HSK 5 (módulos Frases-HSK4 y Frases-HSK5).',
        '   GENERADO por tools/build-frases.js desde tools/frases/fuente-hsk4.json y fuente-hsk5.json: NO editar a mano',
        '   (tools/check-frases.js lo vuelve a armar y falla si no coincide).',
        '   · Mismo formato que las oraciones de Situaciones (EMBEDDED_MODULE_DATA.todas): la práctica de Repasar las muestra con su hueco.',
        '   · Tradicional: OpenCC s2tw. Pinyin: pinyinFor(texto, \'hsk\'). Nivel: la palabra está en HSK n y la oración no sale de HSK 1..n.',
        '   · Redacción propia. Todo el chino está PENDIENTE de revisión nativa.',
        '   · Se suma a EMBEDDED_MODULE_DATA (data-embedded.js, cargado antes).',
        '   ============================================================ */'].join('\n');
    return cab + '\n(function () {\n"use strict";\nif (typeof EMBEDDED_MODULE_DATA === "undefined") return;\n' +
        Object.keys(modulos).map(m => 'EMBEDDED_MODULE_DATA[' + JSON.stringify(m) + '] = ' + JSON.stringify(modulos[m], null, 1) + ';').join('\n') + '\n})();\n';
}

module.exports = { armar, codigo, ROOT, NIVELES };
