#!/usr/bin/env node
// tools/build-chengyu.js — genera classics-chengyu.js (el módulo «成语 Chengyu» de Aprender → Clásicos: lector con una ficha por
// chengyu + práctica de huecos en Hoy) y docs/revision-chengyu.md, desde tools/chengyu/fuente.json.
//   node tools/build-chengyu.js        → reescribe los dos archivos
//   node tools/build-chengyu.js --dry  → solo el resumen
// Solo Node (sin Python): el tradicional va guardado en la fuente (salió de OpenCC s2tw) y tools/check-chengyu.js lo vuelve a verificar.
// El pinyin de los ejemplos sale de pinyinFor(texto, 'hsk') (pinyin-familias.js, la convención del lector), nunca escrito a mano,
// salvo las entradas con `ej_py_corr` (corrección declarada: hoy solo 地 adverbial, «dì» → «de»; pinyinFor NO se toca): la hoja las marca «corregido a mano».
// La hoja conserva tal cual el bloque «Constancia de revisión» (lo completa Ulises). Sin fechas de reloj: la salida depende solo de las entradas.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const FUENTE = path.join(__dirname, 'chengyu', 'fuente.json');
const OUT_JS = path.join(ROOT, 'classics-chengyu.js'), OUT_MD = path.join(ROOT, 'docs', 'revision-chengyu.md');
const MOD = 'Clasicos-Chengyu';
const C0 = '<!-- constancia: se completa a mano; build-chengyu.js lo conserva tal cual -->', C1 = '<!-- /constancia -->';
const HAN = /[㐀-鿿豈-﫿]/;
const han = (s) => Array.from(String(s)).filter(c => HAN.test(c));
const NIVELES = { 'HSK 7': 7, 'HSK 8': 8, 'HSK 9': 9, 'aprox': 0 }; // 'aprox' = level 0: Hoy no filtra por nivel y las estadísticas ignoran lo que no esté en 1..9
const TANDA_ZH = { 1: ['第一组', '第一組'], 2: ['第二组', '第二組'], 3: ['第三组', '第三組'] }; // rótulo de bloque: chino escrito por nosotros (a revisar)

// pinyinFor tal como lo carga la app (pinyin-familias.js sobre pinyin-pro)
function cargarPinyinFor() {
    const ctx = { window: {}, console };
    ctx.pinyinPro = require(path.join(ROOT, 'pinyin-pro.min.js'));
    ctx.window.pinyinPro = ctx.pinyinPro;
    vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'pinyin-familias.js'), 'utf8'), ctx);
    return (t) => { ctx.__t = t; return vm.runInContext("pinyinFor(__t, 'hsk')", ctx); };
}

// un solo reemplazo (el primero) del fragmento por ___; el español busca sin distinguir mayúsculas, como el relleno de app.js
function hueco(texto, frag, ci) {
    const i = ci ? texto.toLowerCase().indexOf(frag.toLowerCase()) : texto.indexOf(frag);
    return i < 0 ? null : texto.slice(0, i) + '___' + texto.slice(i + frag.length);
}

function derivar() {
    const F = JSON.parse(fs.readFileSync(FUENTE, 'utf8'));
    const pyFor = cargarPinyinFor();
    const errores = [];
    const E = (F.entradas || []).map((e, i) => {
        const id = 'chengyu_' + String(i + 1).padStart(2, '0');
        if (!(e.nivel in NIVELES)) errores.push(e.zh + ': nivel «' + e.nivel + '» no válido');
        const cz = hueco(e.ejemplo_zh, e.zh), ct = hueco(e.ejemplo_zhT, e.zhT), ce = hueco(e.ejemplo_es, e.hueco_es, true);
        if (cz == null) errores.push(e.zh + ': el ejemplo no contiene el chengyu');
        if (ct == null) errores.push(e.zh + ': el ejemplo en tradicional no contiene el chengyu en tradicional');
        if (ce == null) errores.push(e.zh + ': hueco_es «' + e.hueco_es + '» no está en ejemplo_es');
        const pyAuto = pyFor(e.ejemplo_zh);
        let pyEj = pyAuto;
        if (e.ej_py_corr != null) {
            // única corrección permitida: 地 (partícula) «dì» → «de», un token por carácter; cualquier otra diferencia es un error
            const a = pyAuto.split(' '), b = String(e.ej_py_corr).split(' '), ch = Array.from(e.ejemplo_zh);
            if (a.length !== b.length || a.length !== ch.length) errores.push(e.zh + ': ej_py_corr no tiene un token por carácter');
            else {
                const malos = b.map((t, k) => t !== a[k] && !(ch[k] === '地' && a[k] === 'dì' && t === 'de') ? k : -1).filter(k => k >= 0);
                if (malos.length) errores.push(e.zh + ': ej_py_corr difiere de pinyinFor fuera de «地 dì → de» (posiciones ' + malos.join(',') + ')');
                if (a.every((t, k) => t === b[k])) errores.push(e.zh + ': ej_py_corr no corrige nada (igual a pinyinFor)');
                pyEj = e.ej_py_corr;
            }
        }
        return Object.assign({}, e, { id, level: NIVELES[e.nivel] || 0, pyEj, pyAuto, corregido: e.ej_py_corr != null, clozeZh: cz, clozeZhT: ct, clozeEs: ce });
    });
    const tandas = [...new Set(E.map(e => e.tanda))].sort((a, b) => a - b);
    tandas.forEach(t => { if (!TANDA_ZH[t]) errores.push('tanda ' + t + ' sin rótulo'); });
    // las tandas van en orden: el índice de línea del lector (flatBase + i) tiene que coincidir con el de la ficha
    const ord = [].concat(...tandas.map(t => E.filter(e => e.tanda === t)));
    return { F, E: ord, tandas, errores, pyFor };
}

function textoJs(d) {
    const { E, tandas } = d;
    const info = {
        es: 'Chengyu', emoji: '🧩', badge: 'chengyu',
        badgeTxt: 'expresiones de cuatro caracteres', badgeCard: 'chengyu',
        meta: tandas.length + (tandas.length === 1 ? ' tanda' : ' tandas') + ' · ' + E.length + ' chengyu',
        intro: 'Un chengyu es una expresión fija de cuatro caracteres, con una imagen o una historia detrás. Abrí la ficha de cada uno: qué dice al pie de la letra, qué significa y un ejemplo para escuchar. Después practicalos con huecos en Hoy.',
        zh: '成语', zhT: '成語', py: 'chéngyǔ',
        blocks: tandas.map(t => ({ n: TANDA_ZH[t][0] + ' · Tanda ' + t, l: E.filter(e => e.tanda === t).map(e => [e.zh, e.significado]) }))
    };
    const lineT = E.map(e => e.zhT);
    const labelT = tandas.map(t => TANDA_ZH[t][1] + ' · Tanda ' + t);
    const ficha = E.map(e => ({
        py: e.py, nivel: e.nivel, literal: e.literal, significado: e.significado, origen: e.origen || null, equivalente: e.equivalente || null,
        ej: { zh: e.ejemplo_zh, zhT: e.ejemplo_zhT, py: e.pyEj, es: e.ejemplo_es }, tanda: e.tanda, revision: e.revision
    }));
    const practica = E.map(e => ({
        level: e.level, module: MOD,
        spanish_full: e.ejemplo_es, spanish_cloze: e.clozeEs, spanish_answer: e.hueco_es, spanish_alternatives: e.alternativas_es,
        chinese_simp_full: e.ejemplo_zh, chinese_simp_cloze: e.clozeZh, chinese_simp_answer: e.zh,
        chinese_trad_full: e.ejemplo_zhT, chinese_trad_cloze: e.clozeZhT, chinese_trad_answer: e.zhT,
        pinyin: e.pyEj, id: e.id
    }));
    return [
        '/* ============================================================',
        '   classics-chengyu.js — 成语 Chengyu: módulo de Aprender → 📜 Clásicos (lector con una ficha por chengyu + práctica de huecos en Hoy).',
        '   GENERADO por tools/build-chengyu.js desde tools/chengyu/fuente.json: NO editar a mano',
        '   (tools/check-chengyu.js lo vuelve a calcular y falla si no coincide).',
        '   · Solo chengyu de 4 caracteres. El nivel sale de data/hsk7.json, hsk8.json y hsk9.json (\'aprox\' si no está en esa lista).',
        '   · Tradicional: OpenCC s2tw. Pinyin: pinyinFor(texto, \'hsk\'), la convención del lector; salvo las entradas con ej_py_corr (corregidas a mano: 地 adverbial «dì» → «de»).',
        '   · Todo el chino, el pinyin y las frases de ejemplo están PENDIENTES de revisión (docs/revision-chengyu.md).',
        '   · Se suma a window.CLASSIC_TEXTS / window.CLASSIC_T (classics.js, cargado antes), agrega window.CLASSIC_FICHA (la lee classics-reader.js)',
        '     y EMBEDDED_MODULE_DATA[\'' + MOD + '\'] (data-embedded.js, cargado antes: la práctica de Hoy sale de ahí, no de data/classics/*.json).',
        '   ============================================================ */',
        '(function () {',
        '"use strict";',
        'var C = window.CLASSIC_TEXTS, T = window.CLASSIC_T;',
        'if (!C || !T) return;',
        'C[' + JSON.stringify(MOD) + '] = ' + JSON.stringify(info, null, 1) + ';',
        'T.line[' + JSON.stringify(MOD) + '] = ' + JSON.stringify(lineT) + ';',
        'T.label[' + JSON.stringify(MOD) + '] = ' + JSON.stringify(labelT) + ';',
        'window.CLASSIC_FICHA = window.CLASSIC_FICHA || {};',
        'window.CLASSIC_FICHA[' + JSON.stringify(MOD) + '] = ' + JSON.stringify(ficha, null, 1) + ';',
        'if (typeof EMBEDDED_MODULE_DATA !== "undefined") EMBEDDED_MODULE_DATA[' + JSON.stringify(MOD) + '] = ' + JSON.stringify(practica, null, 1) + ';',
        '})();',
        ''
    ].join('\n');
}

function constanciaDe(md) {
    const vacia = '| Fecha | Quién | Qué se revisó | Resultado |\n|---|---|---|---|\n| — | — | — | — |';
    if (!md) return vacia;
    const a = md.indexOf(C0), b = md.indexOf(C1);
    return (a >= 0 && b > a) ? md.slice(a + C0.length, b).replace(/^\n+|\n+$/g, '') : vacia;
}

function textoHoja(d, constancia) {
    const { E, tandas } = d;
    const esc = (s) => String(s == null ? '' : s).replace(/\|/g, '\\|');
    const L = [];
    L.push('# 成语 Chengyu · hoja de revisión', '');
    L.push('GENERADA por `tools/build-chengyu.js` (no editar a mano, salvo el bloque «Constancia de revisión», que se conserva al regenerar).', '');
    L.push('Una fila por entrada. **Todo el chino, el pinyin, las frases de ejemplo y sus traducciones están `pendiente`** de revisión: nada es `revisado` ni `nativo`. Una etiqueta distinta solo se escribe si la constancia de abajo registra quién y cuándo (regla 4 de «Después de editar» en el `README.md`).', '');
    L.push('## Constancia de revisión', '', C0, constancia, C1, '');
    L.push('## Cómo se armó', '');
    L.push('- **Alcance:** solo chengyu de 4 caracteres, en 3 tandas de 10 (lista aprobada). Esta hoja cubre ' + tandas.map(t => 'la tanda ' + t).join(' y ') + '. Los 谚语 quedan para una etapa posterior.');
    L.push('- **Nivel:** sale de `data/hsk7.json`, `hsk8.json` y `hsk9.json` (`HSK 7`, `HSK 8`, `HSK 9`). Si el chengyu no está en esa lista, `aprox` («nivel aproximado», visible en la ficha). El validador no deja que el nivel difiera de esos archivos.');
    L.push('- **Tradicional:** OpenCC `s2tw`, del chengyu y de la frase de ejemplo (el validador lo repite).');
    L.push('- **Pinyin:** `pinyinFor(texto, \'hsk\')` (la convención del lector: una sílaba por carácter, con el cambio de tono de 一 y 不). Donde difiere de la forma de diccionario se anota al lado (columna «Forma de diccionario»). Solo el pinyin de las frases con 地 adverbial está **corregido a mano** (`ej_py_corr`; sección «Pinyin del ejemplo corregido a mano»).');
    L.push('- **Hoy (práctica de huecos):** en chino el hueco es el chengyu entero dentro de la frase de ejemplo; en español, el fragmento de la frase que lo traduce (`hueco_es`), con sus alternativas. El equivalente en español entra como alternativa solo cuando encaja en esa frase.');
    L.push('- **Escrito por nosotros (a revisar):** las frases de ejemplo y su traducción, el «literal» de cada ficha, los rótulos de bloque (' + tandas.map(t => TANDA_ZH[t][0]).join(', ') + '), la presentación y los textos de la ficha. `origen` solo está donde se pudo dar con seguridad.', '');
    tandas.forEach(t => {
        const ET = E.filter(e => e.tanda === t);
        L.push('## Tanda ' + t + ' · los chengyu', '');
        L.push('| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |', '|---|---|---|---|---|---|---|---|---|---|');
        ET.forEach(e => L.push('| ' + e.id.slice(-2) + ' | ' + e.zh + ' / ' + e.zhT + ' | ' + e.py + ' | ' + (e.py_diccionario || '=') + ' | ' + (e.nivel === 'aprox' ? 'aprox (no está en HSK 7-9)' : e.nivel) + ' | ' +
            esc(e.literal) + ' | ' + esc(e.significado) + ' | ' + esc(e.origen || '—') + ' | ' + esc(e.equivalente || '—') + ' | ' + e.revision + ' |'));
        L.push('', '## Tanda ' + t + ' · frases de ejemplo y huecos', '');
        L.push('| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |', '|---|---|---|---|---|---|---|');
        ET.forEach(e => L.push('| ' + e.id.slice(-2) + ' | ' + esc(e.ejemplo_zh) + ' / ' + esc(e.ejemplo_zhT) + ' | ' + esc(e.pyEj) + (e.corregido ? ' **⚠ corregido a mano** (pinyinFor daba `' + esc(e.pyAuto) + '`)' : '') + ' | ' + esc(e.ejemplo_es) + ' | ' + esc(e.hueco_es) + ' | ' + esc(e.alternativas_es.join(' · ')) + ' | ' + e.revision + ' |'));
        L.push('');
    });
    L.push('## Pinyin del ejemplo corregido a mano (地 adverbial)', '');
    L.push('`pinyinFor` lee 地 como «dì» también cuando es la partícula que une un adverbio con el verbo; debe ser «de». **No se corrigió `pinyinFor`** (va aparte; ver `docs/pendientes-app.md`): estas frases llevan `ej_py_corr` en `tools/chengyu/fuente.json`, que `build-chengyu.js` usa en lugar de `pinyinFor` y `check-chengyu.js` limita a «地 dì → de».', '');
    const corr = E.filter(e => e.corregido);
    corr.forEach(e => L.push('- **' + e.id.slice(-2) + ' · ' + e.zh + '** — `' + e.ejemplo_zh + '`: pinyinFor `' + e.pyAuto + '` → se muestra `' + e.pyEj + '`.'));
    if (!corr.length) L.push('- Ninguno.');
    L.push('', '## Pinyin: dónde el que se muestra difiere de la forma de diccionario', '');
    const dif = E.filter(e => e.py_diccionario);
    dif.forEach(e => L.push('- **' + e.zh + '**: se muestra `' + e.py + '` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `' + e.py_diccionario + '`. Solo cambia el tono de ' + han(e.zh).filter((c, i) => e.py.split(' ')[i] !== e.py_diccionario.split(' ')[i]).join(', ') + ' (cambio de tono, no un error).'));
    if (!dif.length) L.push('- Ninguno.');
    L.push('', '## Fuera de este PR', '');
    L.push('- Las tandas que faltan (2 y 3), cada una en su propia rama.');
    L.push('- Los 谚语.');
    L.push('- Un quiz «chengyu → significado» en el lector: hoy el quiz es el de los otros clásicos (frase con hueco y 3 chengyu como opciones).', '');
    return L.join('\n');
}

function generar() {
    const d = derivar();
    if (d.errores.length) return { d, errores: d.errores };
    const prev = fs.existsSync(OUT_MD) ? fs.readFileSync(OUT_MD, 'utf8') : '';
    return { d, errores: [], js: textoJs(d), md: textoHoja(d, constanciaDe(prev)) };
}
module.exports = { generar, derivar, OUT_JS, OUT_MD, FUENTE, MOD, NIVELES, HAN, han, hueco };

if (require.main === module) {
    const g = generar();
    if (g.errores.length) { g.errores.forEach(e => console.error('✗ ' + e)); process.exit(1); }
    console.log(g.d.E.length + ' chengyu · ' + g.d.tandas.length + ' tanda(s)');
    if (process.argv.includes('--dry')) process.exit(0);
    fs.writeFileSync(OUT_JS, g.js); fs.writeFileSync(OUT_MD, g.md);
    console.log('escrito: classics-chengyu.js, docs/revision-chengyu.md');
}
