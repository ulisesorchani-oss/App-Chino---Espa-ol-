#!/usr/bin/env node
// tools/build-refranes.js — genera refranes-largas.js (el módulo «谚语 Frases largas» de Aprender → 🧩 Refranes: lector con una ficha
// por frase + práctica de huecos en Repasar) y docs/revision-refranes.md, desde tools/refranes/fuente.json.
// Es el mismo armado que tools/build-chengyu.js (mismo formato de ficha y de práctica), para frases de 5 caracteres o más.
//   node tools/build-refranes.js        → reescribe los dos archivos
//   node tools/build-refranes.js --dry  → solo el resumen
// Solo Node (sin Python): el tradicional va guardado en la fuente (pensado como OpenCC s2tw) y tools/check-refranes.js lo verifica con OpenCC cuando está instalado.
// El pinyin de los ejemplos sale de pinyinFor(texto, 'hsk') (pinyin-familias.js, la convención del lector), nunca escrito a mano,
// salvo las entradas con `ej_py_corr` (ejemplo) o `py_corr` (la frase): correcciones DECLARADAS en la tabla CORRECCIONES (carácter → [lo que da pinyinFor, lo que se muestra]); la hoja las
// marca «corregido a mano». La tabla está VACÍA desde fix/pinyin-particulas (pinyinFor ya da bien 地, 得, 著 y 血); el mecanismo queda para un caso futuro que pinyinFor no resuelva.
// Agrupación: el lector muestra UN BLOQUE POR TEMA (fuente.json → `temas`, en ese orden; cada entrada lleva su `tema` y su `id` explícito). Dentro de cada bloque, el orden de las entradas
// de la fuente. La práctica de Hoy y el quiz salen SIEMPRE en orden de id (no dependen del tema ni del orden de la fuente). Cómo agregar una frase: tools/refranes/README.md.
// La hoja conserva tal cual el bloque «Constancia de revisión» (lo completa Ulises). Sin fechas de reloj: la salida depende solo de las entradas.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const FUENTE = path.join(__dirname, 'refranes', 'fuente.json');
const OUT_JS = path.join(ROOT, 'refranes-largas.js'), OUT_MD = path.join(ROOT, 'docs', 'revision-refranes.md');
const MOD = 'Clasicos-Refranes'; // prefijo «Clasicos-»: el lector y «Leer lección» de Repasar lo tratan como los demás textos del lector
const C0 = '<!-- constancia: se completa a mano; build-refranes.js lo conserva tal cual -->', C1 = '<!-- /constancia -->';
const HAN = /[㐀-鿿豈-﫿]/;
const han = (s) => Array.from(String(s)).filter(c => HAN.test(c));
// correcciones de pinyin admitidas (única forma de apartarse de pinyinFor): carácter → [lo que da pinyinFor, lo que se muestra]. check-refranes.js la usa también.
// VACÍA a propósito: ver arriba. Para declarar una corrección: agregar acá `'carácter': ['lo que da pinyinFor', 'lo que se muestra']`, poner ej_py_corr / py_corr en la fuente y declararla en tools/check-refranes.js.
// En las frases largas pinyinFor se equivoca en algunas lecturas de los clásicos y de los refranes (为 «wéi», 得 «dé», 朝 «zhāo»…): las entradas
// con py_corr / ej_py_corr usan estas correcciones, y solo estas.
const CORRECCIONES = { '为': ['wèi', 'wéi'], '一': ['yī', 'yí'], '掌': ['zhǎng', 'zhang'], '得': ['de', 'dé'], '朝': ['cháo', 'zhāo'], '长': ['cháng', 'zhǎng'], '子': ['zi', 'zǐ'] };
const NIVELES = { 'HSK 7': 7, 'HSK 8': 8, 'HSK 9': 9, 'aprox': 0 }; // 'aprox' = level 0: Hoy no filtra por nivel y las estadísticas ignoran lo que no esté en 1..9
// título del bloque del lector = «emoji 中文 · español» (el chino es nuestro, a revisar; el tradicional va guardado en la fuente: temas[].zhT)
const tituloTema = (t, trad) => t.emoji + ' ' + (trad ? t.zhT : t.zh) + ' · ' + t.es;
const idNum = (id) => parseInt(String(id).slice(7), 10); // refran_NN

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
    const E = (F.entradas || []).map((e) => {
        const id = e.id;   // EXPLÍCITO en la fuente: no depende de la posición
        if (!(e.nivel in NIVELES)) errores.push(e.zh + ': nivel «' + e.nivel + '» no válido');
        const cz = hueco(e.ejemplo_zh, e.zh), ct = hueco(e.ejemplo_zhT, e.zhT), ce = hueco(e.ejemplo_es, e.hueco_es, true);
        if (cz == null) errores.push(e.zh + ': el ejemplo no contiene la frase');
        if (ct == null) errores.push(e.zh + ': el ejemplo en tradicional no contiene la frase en tradicional');
        if (ce == null) errores.push(e.zh + ': hueco_es «' + e.hueco_es + '» no está en ejemplo_es');
        // un token por carácter; solo se admiten las correcciones de CORRECCIONES, y una corrección tiene que corregir algo
        const aplicar = (auto, corr, texto, campo) => {
            const a = auto.split(' '), b = String(corr).split(' '), ch = Array.from(texto);
            if (a.length !== b.length || a.length !== ch.length) { errores.push(e.zh + ': ' + campo + ' no tiene un token por carácter'); return auto; }
            const malos = b.map((t, k) => t !== a[k] && !(CORRECCIONES[ch[k]] && a[k] === CORRECCIONES[ch[k]][0] && t === CORRECCIONES[ch[k]][1]) ? k : -1).filter(k => k >= 0);
            if (malos.length) errores.push(e.zh + ': ' + campo + ' difiere de pinyinFor fuera de las correcciones declaradas (' + (Object.keys(CORRECCIONES).map(c => c + ' ' + CORRECCIONES[c].join('→')).join(', ') || 'ninguna: la tabla está vacía y pinyinFor ya da el pinyin correcto') + '); posiciones ' + malos.join(','));
            if (a.every((t, k) => t === b[k])) errores.push(e.zh + ': ' + campo + ' no corrige nada (igual a pinyinFor)');
            return corr;
        };
        const pyAuto = pyFor(e.ejemplo_zh);
        const pyEj = e.ej_py_corr != null ? aplicar(pyAuto, e.ej_py_corr, e.ejemplo_zh, 'ej_py_corr') : pyAuto;
        const pyShown = e.py_corr != null ? aplicar(e.py, e.py_corr, e.zh, 'py_corr') : e.py; // lo que se muestra de la frase
        return Object.assign({}, e, { id, level: NIVELES[e.nivel] || 0, pyEj, pyAuto, pyShown, corregido: e.ej_py_corr != null, corregidoZh: e.py_corr != null, clozeZh: cz, clozeZhT: ct, clozeEs: ce });
    });
    const temas = F.temas || [];
    if (!temas.length) errores.push('la fuente no tiene la lista `temas`');
    temas.forEach((t, k) => {
        if (t.n !== k + 1) errores.push('temas: el de la posición ' + (k + 1) + ' tiene n = ' + t.n + ' (tienen que ser 1, 2, 3… en orden)');
        ['emoji', 'es', 'zh', 'zhT'].forEach(c => { if (!t[c] || typeof t[c] !== 'string') errores.push('tema ' + t.n + ': falta «' + c + '»'); });
    });
    const ids = new Set();
    E.forEach(e => {
        if (!/^refran_\d\d+$/.test(String(e.id))) errores.push((e.zh || '?') + ': id «' + e.id + '» no válido (refran_NN)');
        if (han(e.zh).length < 5) errores.push(e.zh + ': tiene menos de 5 caracteres (los de 4 van en tools/chengyu)');
        else if (ids.has(e.id)) errores.push(e.id + ' repetido');
        ids.add(e.id);
        if (!temas.some(t => t.n === e.tema)) errores.push(e.zh + ': tema «' + e.tema + '» no está en la lista de temas');
    });
    // el lector: un bloque por tema, en el orden de `temas`; dentro de cada bloque, el orden de la fuente. El índice de línea (flatBase + i) tiene que coincidir con el de la ficha
    const ord = [].concat(...temas.map(t => E.filter(e => e.tema === t.n)));
    // la práctica de Hoy y el quiz: SIEMPRE en orden de id (no depende del tema ni del orden de la fuente)
    const P = E.slice().sort((a, b) => idNum(a.id) - idNum(b.id));
    return { F, E: ord, P, temas, errores, pyFor };
}

function textoJs(d) {
    const { E, P, temas } = d;
    const info = {
        es: 'Frases largas', emoji: '🏮', badge: 'refranes',
        badgeTxt: 'refranes de cinco caracteres o más', badgeCard: 'refranes',
        meta: temas.length + (temas.length === 1 ? ' tema' : ' temas') + ' · ' + E.length + ' frases',
        intro: 'Refranes y frases hechas del chino, de cinco caracteres o más: dichos populares y líneas famosas de los clásicos. Abrí la ficha de cada uno: qué dice al pie de la letra, qué significa, de dónde viene si se sabe y un ejemplo para escuchar. Después practicalos con huecos en Repasar.',
        zh: '谚语', zhT: '諺語', py: 'yànyǔ',
        blocks: temas.map(t => ({ n: tituloTema(t, false), l: E.filter(e => e.tema === t.n).map(e => [e.zh, e.significado]) }))
    };
    const lineT = E.map(e => e.zhT);
    const labelT = temas.map(t => tituloTema(t, true));
    const ficha = E.map(e => ({
        py: e.pyShown, nivel: e.nivel, literal: e.literal, significado: e.significado, origen: e.origen || null, equivalente: e.equivalente || null,
        ej: { zh: e.ejemplo_zh, zhT: e.ejemplo_zhT, py: e.pyEj, es: e.ejemplo_es }, tema: e.tema, revision: e.revision
    }));
    const practica = P.map(e => ({   // en orden de id
        level: e.level, module: MOD,
        spanish_full: e.ejemplo_es, spanish_cloze: e.clozeEs, spanish_answer: e.hueco_es, spanish_alternatives: e.alternativas_es,
        chinese_simp_full: e.ejemplo_zh, chinese_simp_cloze: e.clozeZh, chinese_simp_answer: e.zh,
        chinese_trad_full: e.ejemplo_zhT, chinese_trad_cloze: e.clozeZhT, chinese_trad_answer: e.zhT,
        pinyin: e.pyEj, id: e.id
    }));
    return [
        '/* ============================================================',
        '   refranes-largas.js — 谚语 Frases largas: módulo de Aprender → 🧩 Refranes (lector con una ficha por frase + práctica de huecos en Repasar).',
        '   GENERADO por tools/build-refranes.js desde tools/refranes/fuente.json: NO editar a mano',
        '   (tools/check-refranes.js lo vuelve a calcular y falla si no coincide).',
        '   · Frases de 5 caracteres o más (las de 4 son los chengyu, classics-chengyu.js). Nivel: \'aprox\' (nivel aproximado).',
        '   · Tradicional: escrito siguiendo OpenCC s2tw (tools/check-refranes.js lo verifica con OpenCC). Pinyin: pinyinFor(texto, \'hsk\'), la convención del lector' + (Object.keys(CORRECCIONES).length ? '; salvo las entradas con ej_py_corr / py_corr (correcciones declaradas: ' + Object.keys(CORRECCIONES).map(c => c + ' «' + CORRECCIONES[c][0] + '» → «' + CORRECCIONES[c][1] + '»').join(', ') + ').' : ', sin correcciones manuales (pinyinFor da el pinyin de todas las frases).'),
        '   · Todo el chino, el pinyin y las frases de ejemplo están PENDIENTES de revisión (docs/revision-refranes.md).',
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
    const { E, temas } = d;
    const esc = (s) => String(s == null ? '' : s).replace(/\|/g, '\\|');
    const L = [];
    L.push('# 谚语 Frases largas · hoja de revisión', '');
    L.push('GENERADA por `tools/build-refranes.js` (no editar a mano, salvo el bloque «Constancia de revisión», que se conserva al regenerar).', '');
    L.push('Una fila por entrada. **Todo el chino, el pinyin, las frases de ejemplo y sus traducciones están `pendiente`** de revisión: nada es `revisado` ni `nativo`. Una etiqueta distinta solo se escribe si la constancia de abajo registra quién y cuándo (regla 4 de «Después de editar» en el `README.md`).', '');
    L.push('## Constancia de revisión', '', C0, constancia, C1, '');
    L.push('## Cómo se armó', '');
    L.push('- **Alcance:** refranes y frases hechas de 5 caracteres o más (' + E.length + '), agrupados por **tema**: el lector muestra un bloque por tema, en el orden de la sección «Temas del lector». La lista salió de `docs/refranes-candidatos.md` (Ulises eligió sumar las 47).');
    L.push('- **Orden y ids:** dentro de cada tema, el orden de esta hoja es el del lector. Cada frase tiene un `id` fijo (`refran_NN`, columna `#`, el mismo número que en `docs/refranes-candidatos.md`); la práctica de Repasar y el quiz salen siempre en orden de id.');
    L.push('- **Nivel:** todas `aprox` («nivel aproximado», visible en la ficha): las listas HSK no traen frases de este largo.');
    L.push('- **Tradicional:** OpenCC `s2tw`, de la frase y de su ejemplo (escrito a mano siguiendo s2tw; `tools/check-refranes.js` lo verifica con OpenCC cuando está instalado, como en la batería de GitHub).');
    L.push('- **Pinyin:** `pinyinFor(texto, \'hsk\')` (la convención del lector: una sílaba por carácter, con el cambio de tono de 一 y 不). Donde difiere de la forma de diccionario se anota al lado (columna «Forma de diccionario»). ' + (Object.keys(CORRECCIONES).length ? 'El pinyin de las entradas con `ej_py_corr` / `py_corr` está **corregido a mano** (sección «Pinyin corregido a mano»).' : 'Ningún pinyin está corregido a mano: `pinyinFor` ya lee bien 地 y 得 de partícula, 著 y 血 de 一针见血 (sección «Pinyin corregido a mano»).'));
    L.push('- **Hoy (práctica de huecos):** en chino el hueco es la frase entera dentro del ejemplo; en español, el fragmento de la frase que lo traduce (`hueco_es`), con sus alternativas. El equivalente en español entra como alternativa solo cuando encaja en esa frase.');
    L.push('- **Escrito por nosotros (a revisar):** las frases de ejemplo y su traducción, el «literal» de cada ficha, los títulos de los temas (sección «Temas del lector»), la presentación y los textos de la ficha. `origen` solo está donde se pudo dar con seguridad; lo que hay que confirmar está en la sección «Origen: a confirmar».', '');
    L.push('## Temas del lector', '');
    L.push('Un bloque por tema, en este orden. **El chino de los títulos es nuestro y está `pendiente` de revisión.** El título que ve el alumno es «emoji 中文 · español» (en tradicional con 繁).', '');
    L.push('| Tema | Título en el lector (simp.) | Título (trad.) | Frases, en el orden del lector | Revisión |', '|---|---|---|---|---|');
    temas.forEach(t => L.push('| ' + t.n + ' | ' + esc(tituloTema(t, false)) + ' | ' + esc(tituloTema(t, true)) + ' | ' + E.filter(e => e.tema === t.n).map(e => e.zh).join(' · ') + ' | pendiente |'));
    L.push('');
    temas.forEach(t => {
        const ET = E.filter(e => e.tema === t.n);
        L.push('## Tema ' + t.n + ' · ' + tituloTema(t, false) + ' — las frases', '');
        L.push('| # | Frase (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |', '|---|---|---|---|---|---|---|---|---|---|');
        ET.forEach(e => L.push('| ' + e.id.slice(-2) + ' | ' + e.zh + ' / ' + e.zhT + ' | ' + e.pyShown + (e.corregidoZh ? ' **⚠ corregido a mano** (pinyinFor daba `' + e.py + '`)' : '') + ' | ' + (e.py_diccionario || '=') + ' | ' + (e.nivel === 'aprox' ? 'aprox' : e.nivel) + ' | ' +
            esc(e.literal) + ' | ' + esc(e.significado) + ' | ' + esc(e.origen || (e.origen_nota ? '— (sin origen en la ficha: ver «Origen: a confirmar»)' : '—')) + ' | ' + esc(e.equivalente || '—') + ' | ' + e.revision + ' |'));
        L.push('', '## Tema ' + t.n + ' · ' + tituloTema(t, false) + ' — ejemplos y huecos', '');
        L.push('| # | Ejemplo (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |', '|---|---|---|---|---|---|---|');
        ET.forEach(e => L.push('| ' + e.id.slice(-2) + ' | ' + esc(e.ejemplo_zh) + ' / ' + esc(e.ejemplo_zhT) + ' | ' + esc(e.pyEj) + (e.corregido ? ' **⚠ corregido a mano** (pinyinFor daba `' + esc(e.pyAuto) + '`)' : '') + ' | ' + esc(e.ejemplo_es) + ' | ' + esc(e.hueco_es) + ' | ' + esc(e.alternativas_es.join(' · ')) + ' | ' + e.revision + ' |'));
        L.push('');
    });
    L.push('## Pinyin corregido a mano', '');
    const corr = E.filter(e => e.corregido || e.corregidoZh);
    if (!corr.length) {
        L.push('**Ninguno.** El pinyin de las ' + E.length + ' frases y de sus ejemplos es el que da `pinyinFor` (`pinyin-familias.js`), la convención del lector.');
        L.push('', 'El mecanismo de corrección declarada (`ej_py_corr` / `py_corr` en `tools/refranes/fuente.json` + la tabla `CORRECCIONES` de `tools/build-refranes.js`, hoy **vacía**) queda para un caso que `pinyinFor` no resuelva.');
    } else {
        L.push('`pinyinFor` se equivoca en estas entradas; llevan `ej_py_corr` (frase de ejemplo) o `py_corr` (la frase) en `tools/refranes/fuente.json`, que `build-refranes.js` usa en lugar de `pinyinFor`. Correcciones admitidas (tabla `CORRECCIONES`): ' + Object.keys(CORRECCIONES).map(c => c + ' «' + CORRECCIONES[c][0] + '» → «' + CORRECCIONES[c][1] + '»').join(', ') + '.', '');
        corr.forEach(e => {
            if (e.corregidoZh) L.push('- **' + e.id.slice(-2) + ' · ' + e.zh + '** (la frase): pinyinFor `' + e.py + '` → se muestra `' + e.pyShown + '`.');
            if (e.corregido) L.push('- **' + e.id.slice(-2) + ' · ' + e.zh + '** (el ejemplo) — `' + e.ejemplo_zh + '`: pinyinFor `' + e.pyAuto + '` → se muestra `' + e.pyEj + '`.');
        });
    }
    L.push('', '## Pinyin: dónde el que se muestra difiere de la forma de diccionario', '');
    const dif = E.filter(e => e.py_diccionario);
    dif.forEach(e => L.push('- **' + e.zh + '**: se muestra `' + e.pyShown + '` (' + (e.corregidoZh ? 'lo de `pinyinFor` con la corrección declarada de arriba' : 'lo que da `pinyinFor`') + ', igual que la línea del lector); forma de diccionario `' + e.py_diccionario + '`. Solo cambia el tono de ' + han(e.zh).filter((c, i) => e.pyShown.split(' ')[i] !== e.py_diccionario.split(' ')[i]).join(', ') + ' (cambio de tono, no un error).'));
    if (!dif.length) L.push('- Ninguno.');
    L.push('', '## Origen: a confirmar', '');
    L.push('La ficha muestra `origen` **solo donde se pudo dar con seguridad**; todo sigue `pendiente`. Acá, lo que se citó y lo que hay que confirmar:', '');
    const conO = E.filter(e => e.origen || e.origen_nota);
    conO.forEach(e => L.push('- **' + e.id.slice(-2) + ' · ' + e.zh + '** — ' + (e.origen ? 'ficha: «' + e.origen + '»' : '**sin origen en la ficha**') + (e.origen_nota ? ' · ' + e.origen_nota : ' · (a confirmar)')));
    if (!conO.length) L.push('- Ninguno.');
    L.push('', '## Fuera de este PR', '');
    L.push('- Agregar una frase: una entrada nueva en `tools/refranes/fuente.json` con su `id` (el siguiente) y su `tema`; ver `tools/refranes/README.md`.');
    L.push('- Enlazar las líneas de las Analectas y del Dàodéjīng con su lugar en el lector de Clásicos.');
    L.push('- Los 歇后语 (frases en dos partes con juego de palabras).', '');
    return L.join('\n');
}

function generar() {
    const d = derivar();
    if (d.errores.length) return { d, errores: d.errores };
    const prev = fs.existsSync(OUT_MD) ? fs.readFileSync(OUT_MD, 'utf8') : '';
    return { d, errores: [], js: textoJs(d), md: textoHoja(d, constanciaDe(prev)) };
}
module.exports = { generar, derivar, OUT_JS, OUT_MD, FUENTE, MOD, NIVELES, CORRECCIONES, HAN, han, hueco };

if (require.main === module) {
    const g = generar();
    if (g.errores.length) { g.errores.forEach(e => console.error('✗ ' + e)); process.exit(1); }
    console.log(g.d.E.length + ' frases · ' + g.d.temas.length + ' temas');
    if (process.argv.includes('--dry')) process.exit(0);
    fs.writeFileSync(OUT_JS, g.js); fs.writeFileSync(OUT_MD, g.md);
    console.log('escrito: refranes-largas.js, docs/revision-refranes.md');
}
