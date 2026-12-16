#!/usr/bin/env node
// tools/test-seleccionar-suites.js — prueba del selector de la CI (tools/seleccionar-suites.js) y de tests/lib/reparto.js. Solo Node + git; sin red, sin navegador. Está en el grupo base de la CI.
//   A. «Solo versión»: diffs LITERALES de sw.js e index.html (solo `const VERSION =` / solo `?v=`) no disparan la completa; cualquier otro cambio sí (index.html) o va al área (sw.js)
//   B. Casos de diff → suites esperadas, con un mapa y un catálogo de juguete: área, mención, archivo propio, núcleo, archivo desconocido → completa, workflow/run-all/tests/lib/mapa/selector → completa
//   C. «Suite sin mapa → rojo»: validarMapa rechaza una suite sin declarar, un nombre que no existe y un patrón muerto
//   D. Reparto por duración: cada suite en UNA parte, determinista, parejo
//   E. De punta a punta: un repo de juguete con git real y el selector por línea de comandos (--base/--head), incluido un PR que solo sube la versión
//   F. Contra el mapa REAL: casos con la forma de PRs verdaderos (chengyu, solo versión, núcleo) y las propiedades que tiene que cumplir el mapa
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const S = require('./seleccionar-suites.js');
const R = require('../tests/lib/reparto.js');
const RAIZ = path.resolve(__dirname, '..');
let n = 0, fallas = 0;
const ok = (c, m) => { n++; if (c) console.log('✓ ' + m); else { fallas++; console.log('✗ ' + m); } };
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sorted = (a) => a.slice().sort();

// ── A. «solo versión» (diffs literales) ──
const SW_SOLO = "--- a/sw.js\n+++ b/sw.js\n@@ -447 +447 @@\n-const VERSION = 'v267'; // — Chengyu: las glosas…\n+const VERSION = 'v268'; // — Chengyu: agrupados por tema… v267: — Chengyu: las glosas…\n";
const SW_PRECACHE = SW_SOLO + "@@ -20,0 +21 @@\n+  './THIRD-PARTY-NOTICES.md',  // avisos de terceros\n";
const IDX_SOLO = "--- a/index.html\n+++ b/index.html\n@@ -926 +926 @@\n-    <script src=\"classics-chengyu.js?v=20261203b\"></script>\n+    <script src=\"classics-chengyu.js?v=20261204a\"></script>\n";
const IDX_VARIAS = "--- a/index.html\n+++ b/index.html\n@@ -10,2 +10,2 @@\n-    <script src=\"app.js?v=20261130a\"></script>\n-    <link rel=\"stylesheet\" href=\"style.css?v=20261130a\">\n+    <script src=\"app.js?v=20261204a\"></script>\n+    <link rel=\"stylesheet\" href=\"style.css?v=20261204a\">\n";
const IDX_MENU = IDX_SOLO + "@@ -300,0 +301 @@\n+                            <li role=\"none\"><button type=\"button\" class=\"cat-btn classic-item\" data-module=\"X\">X</button></li>\n";
const IDX_OTRO_SRC = "--- a/index.html\n+++ b/index.html\n@@ -926 +926 @@\n-    <script src=\"classics-chengyu.js?v=20261203b\"></script>\n+    <script src=\"classics-otro.js?v=20261204a\"></script>\n";
const IDX_NUEVO_SCRIPT = "--- a/index.html\n+++ b/index.html\n@@ -926,0 +927 @@\n+    <script src=\"nuevo.js?v=20261204a\"></script>\n";
ok(S.soloVersion('sw.js', SW_SOLO) === true, 'sw.js: un diff que solo cambia la línea `const VERSION =` es «solo versión»');
ok(S.soloVersion('sw.js', SW_PRECACHE) === false, 'sw.js: VERSION + una línea del PRECACHE NO es «solo versión»');
ok(S.soloVersion('index.html', IDX_SOLO) === true, 'index.html: solo cambia el valor de `?v=` de un script → «solo versión»');
ok(S.soloVersion('index.html', IDX_VARIAS) === true, 'index.html: varios `?v=` (script y hoja de estilos) en el mismo diff → «solo versión»');
ok(S.soloVersion('index.html', IDX_MENU) === false, 'index.html: `?v=` + una línea nueva del menú NO es «solo versión»');
ok(S.soloVersion('index.html', IDX_OTRO_SRC) === false, 'index.html: si además del `?v=` cambia el src (otro archivo), NO es «solo versión»');
ok(S.soloVersion('index.html', IDX_NUEVO_SCRIPT) === false, 'index.html: un <script> nuevo (aunque traiga ?v=) NO es «solo versión»');
ok(S.soloVersion('sw.js', '') === false && S.soloVersion('index.html', '') === false, 'un diff vacío no es «solo versión»');
ok(S.soloVersion('app.js', "-const VERSION = 'v1';\n+const VERSION = 'v2';\n") === false, 'solo sw.js e index.html pueden ser «solo versión» (en app.js nunca)');

// ── B. casos de diff → suites esperadas (mapa y catálogo de juguete) ──
const MAPA = {
    base: ['chequeo-rapido', 'chequeo-mapa'],
    completa: ['app.js', 'index.html', 'style.css', 'data/*.json', '.github/workflows/bateria.yml', 'tests/run-all.js', 'tests/lib/**', 'tools/seleccionar-suites.js', 'tests/mapa-suites.json'],
    'solo-version': { archivos: ['sw.js', 'index.html'], area: 'service worker' },
    'solo-completa': { suites: ['solo-nucleo'], motivos: { 'solo-nucleo': 'Solo prueba app.js y style.css (núcleo); ningún módulo de área interviene. Revisado a mano.' } },
    areas: [
        { n: 'service worker', archivos: ['sw.js'], suites: ['sw-aviso'] },
        { n: 'modulo a', archivos: ['modulo-a.js', 'tools/a/**'], suites: ['suite-a', 'suite-compartida'] },
        { n: 'modulo b', archivos: ['modulo-b.js'], suites: ['suite-b', 'suite-compartida'] }
    ],
    'sin-suites': ['docs/**', '*.md', '**/*.md']
};
const CATALOGO = ['chequeo-rapido', 'chequeo-mapa', 'sw-aviso', 'suite-a', 'suite-b', 'suite-compartida', 'suite-mencion', 'solo-nucleo', 'otra-suite'].map(x => ({ name: x, file: 'tests/' + x + '.test.js' }));
const RASTREADOS = ['app.js', 'index.html', 'style.css', 'sw.js', 'modulo-a.js', 'modulo-b.js', 'utilidad.js', 'docs/nota.md', 'README.md', 'tools/a/x.js', 'tests/lib/y.js', 'tests/mapa-suites.json', 'data/hsk1.json', '.github/workflows/bateria.yml', 'tests/run-all.js', 'tools/seleccionar-suites.js'].concat(CATALOGO.map(s => s.file));
const MENC = { 'utilidad.js': new Set(['suite-mencion']) };
const DUR = { 'chequeo-rapido': 1, 'chequeo-mapa': 1, 'sw-aviso': 100, 'suite-a': 60, 'suite-b': 60, 'suite-compartida': 30, 'suite-mencion': 30, 'solo-nucleo': 200, 'otra-suite': 10 };
const dec = (archivos, extra) => S.decidir(Object.assign({ archivos: archivos.map(f => typeof f === 'string' ? { f } : f), mapa: MAPA, catalogo: CATALOGO, menciones: MENC, duraciones: DUR }, extra || {}));
const base = sorted(MAPA.base);

let r = dec([]);
ok(r.modo === 'selectiva' && igual(sorted(r.suites), base), 'sin archivos cambiados: selectiva, solo el grupo base');
r = dec(['docs/nota.md', 'README.md']);
ok(r.modo === 'selectiva' && igual(sorted(r.suites), base), 'solo docs y README: selectiva, solo el grupo base');
r = dec(['modulo-a.js']);
ok(r.modo === 'selectiva' && igual(sorted(r.suites), sorted(base.concat(['suite-a', 'suite-compartida']))), 'un archivo de un área: el grupo base + las suites del área (y no las de otra área)');
r = dec(['modulo-a.js', 'modulo-b.js']);
ok(r.modo === 'selectiva' && igual(sorted(r.suites), sorted(base.concat(['suite-a', 'suite-b', 'suite-compartida']))), 'dos áreas: la unión, sin repetir la compartida');
r = dec(['utilidad.js']);
ok(r.modo === 'selectiva' && r.suites.includes('suite-mencion') && !r.suites.includes('suite-a'), 'un archivo que una suite menciona en su código: esa suite corre (sin estar en el mapa)');
r = dec(['tests/otra-suite.test.js']);
ok(r.modo === 'selectiva' && r.suites.includes('otra-suite') && r.archivos[0].tipo === 'suites', 'el archivo de una suite que cambió: esa suite corre sola');
r = dec(['tools/a/x.js']);
ok(r.modo === 'selectiva' && r.suites.includes('suite-a'), 'un patrón con carpeta (tools/a/**) alcanza a los archivos de adentro');
r = dec(['tests/vieja.test.js']);
ok(r.modo === 'selectiva' && igual(sorted(r.suites), base), 'una suite borrada (su archivo ya no está en el catálogo): no dispara la completa');
// núcleo
for (const f of ['app.js', 'style.css', 'data/hsk1.json', '.github/workflows/bateria.yml', 'tests/run-all.js', 'tests/lib/cualquiera.js', 'tools/seleccionar-suites.js', 'tests/mapa-suites.json']) {
    r = dec([f]);
    ok(r.modo === 'completa' && r.suites.length === CATALOGO.length && r.motivo.includes(f), 'completa si cambia ' + f + ' (núcleo, workflow, run-all, tests/lib, selector o mapa)');
}
// desconocidos
r = dec(['archivo-nuevo-que-nadie-conoce.js']);
ok(r.modo === 'completa' && r.archivos[0].tipo === 'desconocido' && /desconocido/.test(r.motivo), 'ARCHIVO DESCONOCIDO → batería completa (y el motivo lo dice)');
r = dec(['modulo-a.js', 'carpeta-nueva/algo.txt']);
ok(r.modo === 'completa', 'un archivo desconocido junto a uno conocido → completa igual (ante la duda, todo)');
// solo versión
r = dec([{ f: 'sw.js', soloVersion: true }, { f: 'index.html', soloVersion: true }]);
ok(r.modo === 'selectiva' && igual(sorted(r.suites), sorted(base.concat(['sw-aviso']))), 'SOLO VERSIÓN (sw.js e index.html): NO es completa; corre el grupo base + el área «service worker»');
r = dec([{ f: 'sw.js', soloVersion: true }, { f: 'index.html', soloVersion: true }, 'modulo-b.js']);
ok(r.modo === 'selectiva' && r.suites.includes('suite-b') && r.suites.includes('sw-aviso'), 'solo versión + un archivo de área: las dos cosas, y sigue siendo selectiva');
r = dec([{ f: 'index.html', soloVersion: false }]);
ok(r.modo === 'completa', 'index.html con un cambio que NO es solo de versión → completa');
r = dec([{ f: 'sw.js', soloVersion: false }]);
ok(r.modo === 'selectiva' && r.suites.includes('sw-aviso') && !r.suites.includes('solo-nucleo'), 'sw.js con un cambio sustantivo → el área «service worker», no la completa');
// forzada
r = dec(['docs/nota.md'], { completa: 'etiqueta bateria-completa' });
ok(r.modo === 'completa' && r.suites.length === CATALOGO.length && /etiqueta/.test(r.motivo), 'completa forzada (etiqueta, push a main, nocturna, a pedido): todas las suites, con su motivo');
ok(r.partes.length === 4 && sorted([].concat(...r.partes.map(p => p.suites))).join() === sorted(CATALOGO.map(s => s.name)).join(), 'la completa va en 4 partes y cada suite cae en una sola');
// partes de la selectiva: ~6 min de suites por parte
r = dec(['modulo-a.js', 'modulo-b.js']);
ok(r.partes.length === 1 && r.matriz.length === 1 && r.matriz[0].de === 1 && r.matriz[0].suites.split(',').length === r.suites.length, 'una selección corta (<6 min de suites) va en UNA parte, y la matriz de la CI la describe');
const GRANDE = Object.assign({}, DUR, { 'suite-a': 400, 'suite-b': 400, 'sw-aviso': 400 });
r = S.decidir({ archivos: [{ f: 'modulo-a.js' }, { f: 'modulo-b.js' }, { f: 'sw.js' }], mapa: MAPA, catalogo: CATALOGO, menciones: MENC, duraciones: GRANDE });
ok(r.partes.length >= 2 && r.partes.length <= 4 && r.segundos_parte_mas_larga <= Math.ceil(r.segundos_suites / r.partes.length) + 400, 'una selección larga se parte en 2 a 4 partes');
// resumen
const md = S.resumenMd(dec(['app.js', 'modulo-a.js']));
ok(/modo: \*\*COMPLETA\*\*/.test(md) && md.includes('`app.js`') && md.includes('archivo del núcleo') && md.includes('bateria-completa'), 'el resumen dice el modo, el archivo que decidió y cómo pedir la completa');
const md2 = S.resumenMd(dec(['modulo-a.js']));
ok(/modo: \*\*SELECTIVA\*\*/.test(md2) && md2.includes('`modulo-a.js`') && md2.includes('área «modulo a»') && md2.includes('suite-a'), 'el resumen de una selectiva lista los archivos, su área y las suites elegidas');

// ── C. suite sin mapa → rojo ──
const NOMBRES = CATALOGO.map(s => s.name);
const mapaOk = Object.assign({}, MAPA, { areas: MAPA.areas.concat([{ n: 'resto', archivos: ['utilidad.js'], suites: ['suite-mencion', 'otra-suite'] }]) });
ok(S.validarMapa(mapaOk, NOMBRES, RASTREADOS).length === 0, 'un mapa completo no da errores');
let e = S.validarMapa(MAPA, NOMBRES, RASTREADOS);
ok(e.some(x => /«suite-mencion»[^.]*no está declarada/.test(x)) && e.some(x => /«otra-suite»[^.]*no está declarada/.test(x)), 'SUITE SIN MAPA → ROJO: una suite que no está en `base` ni en un área da error (no puede quedar sin correr nunca)');
e = S.validarMapa(mapaOk, NOMBRES.concat(['suite-recien-agregada']), RASTREADOS);
ok(e.length === 1 && /suite-recien-agregada/.test(e[0]), 'agregar una suite al catálogo sin tocar el mapa da exactamente ese error');
e = S.validarMapa(Object.assign({}, mapaOk, { base: mapaOk.base.concat(['suite-fantasma']) }), NOMBRES, RASTREADOS);
ok(e.some(x => /«suite-fantasma»[^.]*no existe/.test(x)), 'el mapa nombra una suite que no existe (borrada o renombrada) → error');
e = S.validarMapa(Object.assign({}, mapaOk, { 'sin-suites': ['docs/**', 'carpeta-que-ya-no-existe/**'] }), NOMBRES, RASTREADOS);
ok(e.some(x => /carpeta-que-ya-no-existe/.test(x) && /ningún archivo/.test(x)), 'un patrón que no coincide con ningún archivo → error (sin reglas muertas)');
e = S.validarMapa(Object.assign({}, mapaOk, { 'solo-version': { archivos: ['sw.js'], area: 'no existe' } }), NOMBRES, RASTREADOS);
ok(e.some(x => /solo-version/.test(x)), '«solo-version» apuntando a un área inexistente → error');
e = S.validarMapa(Object.assign({}, mapaOk, { base: mapaOk.base.concat([mapaOk.base[0]]) }), NOMBRES, RASTREADOS);
ok(e.some(x => /repite/.test(x)), 'una suite repetida en `base` → error');
// `solo-completa` exige motivo escrito y no puede repetirse donde sí corre en un PR
const sinMotivo = (motivos) => Object.assign({}, mapaOk, { 'solo-completa': { suites: ['solo-nucleo'], motivos } });
e = S.validarMapa(sinMotivo({}), NOMBRES, RASTREADOS);
ok(e.length === 1 && /«solo-nucleo»/.test(e[0]) && /sin motivo escrito/.test(e[0]), 'SOLO-COMPLETA SIN MOTIVO → ROJO: una suite en `solo-completa` sin `motivos` da error');
e = S.validarMapa(Object.assign({}, mapaOk, { 'solo-completa': { suites: ['solo-nucleo'] } }), NOMBRES, RASTREADOS);
ok(e.some(x => /sin motivo escrito/.test(x)), 'SOLO-COMPLETA sin la clave `motivos` → error (no es un opcional)');
e = S.validarMapa(sinMotivo({ 'solo-nucleo': 'x' }), NOMBRES, RASTREADOS);
ok(e.some(x => /sin motivo escrito/.test(x)), 'un motivo de relleno («x») no vale: hace falta al menos una frase');
e = S.validarMapa(sinMotivo({ 'solo-nucleo': MAPA['solo-completa'].motivos['solo-nucleo'], 'suite-a': 'Un motivo para una suite que no está en solo-completa, que sobra.' }), NOMBRES, RASTREADOS);
ok(e.some(x => /«suite-a»/.test(x) && /no está en `solo-completa.suites`/.test(x)), 'un motivo de una suite que no está en `solo-completa` → error (el mapa no acumula notas huérfanas)');
e = S.validarMapa(Object.assign({}, mapaOk, { 'solo-completa': { suites: ['solo-nucleo', 'suite-a'], motivos: { 'solo-nucleo': MAPA['solo-completa'].motivos['solo-nucleo'], 'suite-a': 'Texto suficientemente largo para pasar el mínimo de una frase.' } } }), NOMBRES, RASTREADOS);
ok(e.some(x => /«suite-a»/.test(x) && /también en la base o en un área/.test(x)), 'una suite en `solo-completa` que además está en un área → error (el motivo sería falso)');

// ── D. reparto por duración ──
const dur = { a: 100, b: 90, c: 80, d: 70, e: 60, f: 50, g: 1 };
const nombres = Object.keys(dur);
const p2 = R.repartir(nombres, 3, dur);
ok(sorted([].concat(...p2.map(p => p.suites))).join() === sorted(nombres).join() && p2.reduce((a, p) => a + p.suites.length, 0) === nombres.length, 'repartir: cada suite cae en UNA parte (ninguna repetida ni perdida)');
ok(igual(R.repartir(nombres, 3, dur), R.repartir(nombres.slice().reverse(), 3, dur)), 'repartir es determinista: el orden de entrada no cambia el reparto (las partes de la CI lo calculan por separado)');
const cargas = p2.map(p => p.segundos), total = Object.values(dur).reduce((a, x) => a + x, 0);
ok(Math.max(...cargas) - Math.min(...cargas) <= 100 && Math.max(...cargas) <= total / 3 + 100, 'repartir: las partes quedan parejas (' + cargas.join(' / ') + ' s de ' + total + ' s)');
ok(R.repartir(['x', 'y'], 4, {}).filter(p => p.suites.length).length === 2 && R.duracionDe('x', {}) === R.DURACION_POR_DEFECTO, 'más partes que suites: sobran partes vacías; una suite sin duración usa el valor por defecto');

// ── E. de punta a punta: repo de juguete con git real ──
{
    const T = fs.mkdtempSync(path.join(os.tmpdir(), 'sel-')), SAL = fs.mkdtempSync(path.join(os.tmpdir(), 'sel-out-'));   // las salidas van FUERA del repo de juguete
    const sh = (...a) => cp.execFileSync('git', a, { cwd: T, encoding: 'utf8', env: Object.assign({}, process.env, { GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' }) });
    const w = (f, t) => { fs.mkdirSync(path.dirname(path.join(T, f)), { recursive: true }); fs.writeFileSync(path.join(T, f), t); };
    sh('init', '-q', '-b', 'main');
    w('sw.js', "const VERSION = 'v1'; // uno\nconst PRECACHE = [];\n");
    w('index.html', '<script src="app.js?v=1"></script>\n<p>hola</p>\n');
    w('app.js', 'x\n'); w('style.css', 'x\n'); w('modulo-a.js', 'a\n'); w('modulo-b.js', 'b\n'); w('utilidad.js', 'u\n'); w('docs/nota.md', 'n\n');
    CATALOGO.forEach(s => w(s.file, s.name === 'suite-mencion' ? "require('../utilidad.js');\n" : '// ' + s.name + '\n'));
    w('mapa.json', JSON.stringify(mapaOk)); w('catalogo.json', JSON.stringify(CATALOGO));
    sh('add', '-A'); sh('commit', '-q', '-m', 'base');
    const base0 = sh('rev-parse', 'HEAD').trim();
    const correr = (...a) => { const out = path.join(SAL, 'out.json'); cp.execFileSync(process.execPath, [path.join(__dirname, 'seleccionar-suites.js'), '--mapa', path.join(T, 'mapa.json'), '--catalogo-json', path.join(T, 'catalogo.json'), '--json', out].concat(a), { env: Object.assign({}, process.env, { SELECTOR_RAIZ: T }), encoding: 'utf8' }); return JSON.parse(fs.readFileSync(out, 'utf8')); };
    // 1) un PR que solo sube la versión (como los de chengyu): sw.js e index.html cambian SOLO en la versión
    w('sw.js', "const VERSION = 'v2'; // dos\nconst PRECACHE = [];\n");
    w('index.html', '<script src="app.js?v=2"></script>\n<p>hola</p>\n');
    sh('commit', '-aqm', 'solo versión');
    let j = correr('--base', base0, '--head', 'HEAD');
    ok(j.modo === 'selectiva' && j.archivos.every(a => a.tipo === 'solo-version') && j.suites.includes('sw-aviso') && !j.suites.includes('solo-nucleo'), 'E1 git real: un PR que solo sube VERSION y ?v= → selectiva (grupo base + «service worker»), NO la completa');
    // 2) además toca un archivo de módulo
    w('modulo-a.js', 'a2\n'); sh('commit', '-aqm', 'módulo');
    j = correr('--base', base0, '--head', 'HEAD');
    ok(j.modo === 'selectiva' && j.suites.includes('suite-a') && j.suites.includes('sw-aviso'), 'E2 git real: versión + modulo-a.js → selectiva con las suites del área y las del service worker');
    // 3) index.html con un cambio de verdad → completa
    w('index.html', '<script src="app.js?v=3"></script>\n<p>hola mundo</p>\n'); sh('commit', '-aqm', 'index sustantivo');
    j = correr('--base', base0, '--head', 'HEAD');
    ok(j.modo === 'completa' && /index\.html/.test(j.motivo), 'E3 git real: index.html con un cambio que no es de versión → completa');
    // 4) archivo desconocido en un PR nuevo
    const base1 = sh('rev-parse', 'HEAD').trim();
    w('cosa-nueva.txt', 'z\n'); sh('add', '-A'); sh('commit', '-qm', 'desconocido');
    j = correr('--base', base1, '--head', 'HEAD');
    ok(j.modo === 'completa' && j.archivos[0].tipo === 'desconocido', 'E4 git real: un archivo nuevo que ningún patrón conoce → completa');
    // 5) docs → solo base; el diff es de tres puntos (lo que trae la rama, no lo que avanzó main)
    sh('checkout', '-q', '-b', 'rama', base1); w('docs/nota.md', 'n2\n'); sh('commit', '-aqm', 'docs');
    sh('checkout', '-q', 'main'); w('modulo-b.js', 'b2\n'); sh('commit', '-aqm', 'main avanzó');
    j = correr('--base', 'main', '--head', 'rama');
    ok(j.modo === 'selectiva' && j.archivos.length === 1 && j.archivos[0].f === 'docs/nota.md' && igual(sorted(j.suites), sorted(MAPA.base)), 'E5 git real: el diff es de tres puntos (solo lo de la rama: docs/nota.md, no lo que avanzó main) → solo el grupo base');
    // 6) la salida para GitHub Actions
    const go = path.join(SAL, 'gh-output.txt');
    cp.execFileSync(process.execPath, [path.join(__dirname, 'seleccionar-suites.js'), '--mapa', path.join(T, 'mapa.json'), '--catalogo-json', path.join(T, 'catalogo.json'), '--completa', '--motivo', 'prueba', '--github-output', '--json', path.join(SAL, 'o.json')], { env: Object.assign({}, process.env, { SELECTOR_RAIZ: T, GITHUB_OUTPUT: go }), encoding: 'utf8' });
    const sal = fs.readFileSync(go, 'utf8');
    const matriz = JSON.parse(/^matriz=(.*)$/m.exec(sal)[1]);
    ok(/^modo=completa$/m.test(sal) && matriz.length === 4 && matriz.every((m, i) => m.parte === i + 1 && m.de === 4 && m.suites.length > 0), 'E6 la salida para Actions trae modo=completa y la matriz de 4 partes con sus suites');
    fs.rmSync(T, { recursive: true, force: true }); fs.rmSync(SAL, { recursive: true, force: true });
}

// ── F. contra el mapa REAL ──
{
    const mapa = JSON.parse(fs.readFileSync(path.join(RAIZ, 'tests', 'mapa-suites.json'), 'utf8'));
    const catalogo = require('../tests/run-all.js').catalogo().map(s => ({ name: s.name, file: s.file }));
    const rastreados = cp.execFileSync('git', ['ls-files'], { cwd: RAIZ, encoding: 'utf8' }).trim().split('\n');
    const menc = S.menciones(catalogo, rastreados, f => fs.readFileSync(path.join(RAIZ, f), 'utf8'));
    const duraciones = R.leerDuraciones();
    const d = (archivos) => S.decidir({ archivos: archivos.map(f => typeof f === 'string' ? { f } : f), mapa, catalogo, menciones: menc, duraciones });
    // forma de #181 / #182: datos de chengyu + solo versión
    let x = d(['classics-chengyu.js', 'docs/revision-chengyu.md', 'tools/build-chengyu.js', 'tools/check-chengyu.js', 'tools/chengyu/fuente.json', 'tests/clasico-chengyu.test.js', 'README.md', { f: 'sw.js', soloVersion: true }, { f: 'index.html', soloVersion: true }]);
    ok(x.modo === 'selectiva' && ['clasico-chengyu', 'clasico-datong', 'tools/check-chengyu', 'tools/test-classics-cq', 'hoja-modulos', 'rotulos-barra', 'sw-aviso-version', 'tts-service-worker'].every(s => x.suites.includes(s)) && !x.suites.includes('lector-oro'),
        'F1 un PR como #181/#182 (chengyu + solo versión): selectiva, con sus suites (incluida clasico-datong y sw-aviso-version) y sin las del lector');
    ok(x.partes.length <= 2 && x.segundos_parte_mas_larga < 360, 'F2 ese PR cabe en 1-2 partes de menos de 6 min de suites (' + x.partes.length + ' parte(s), ' + Math.round(x.segundos_parte_mas_larga) + ' s la más larga)');
    // el grupo base completo en TODA selectiva
    ok(mapa.base.every(s => x.suites.includes(s)), 'F3 todas las suites del grupo base corren en una selectiva');
    // sw-aviso-version ya no está en el grupo base: sale por el área «service worker» (también con solo versión)
    ok(!mapa.base.includes('sw-aviso-version') && mapa.areas.find(a => a.n === 'service worker').suites.includes('sw-aviso-version'), 'F4 sw-aviso-version vive en el área «service worker», no en el grupo base');
    x = d(['docs/pendientes-app.md', 'README.md']);
    ok(x.modo === 'selectiva' && igual(sorted(x.suites), sorted(mapa.base)), 'F5 un PR solo de docs: selectiva con el grupo base y nada más');
    x = d([{ f: 'sw.js', soloVersion: true }]);
    ok(x.modo === 'selectiva' && x.suites.includes('sw-aviso-version') && x.suites.length === mapa.base.length + mapa.areas.find(a => a.n === 'service worker').suites.filter(z => !mapa.base.includes(z)).length, 'F6 un PR que solo sube la versión: la base + el área «service worker»');
    for (const f of ['app.js', 'style.css', 'audio-tts.js', 'srs.js', 'stats.js', 'pinyin-familias.js', 'nav.js', 'state-machine.js', 'data-embedded.js', 'tests/run-all.js', 'tests/run-paralelo.js', '.github/workflows/bateria.yml', 'tools/seleccionar-suites.js', 'tests/mapa-suites.json', 'tests/lib/env.js']) {
        x = d([f]);
        ok(x.modo === 'completa' && x.suites.length === catalogo.length, 'F7 ' + f + ' → batería completa (núcleo / infraestructura de la CI)');
    }
    x = d([{ f: 'index.html', soloVersion: false }]);
    ok(x.modo === 'completa', 'F8 index.html con cambio de verdad → completa');
    x = d(['una-carpeta-nueva/archivo.js']);
    ok(x.modo === 'completa' && x.archivos[0].tipo === 'desconocido', 'F9 un archivo que el mapa real no conoce → completa');
    // cada suite del catálogo es alcanzable: la dispara algún archivo, está en la base, o declarada en solo-completa
    // «alcanzable» = la base, o una selectiva que sale de tocar un archivo AJENO a la suite (su propio archivo no cuenta: siempre la dispara).
    // Un archivo del núcleo da «completa» (todas las suites): no es una forma de que la suite corra en un PR, así que no entra.
    const archivoDe = {}; catalogo.forEach(s => { archivoDe[s.name] = s.file; });
    const alcanzables = new Set(mapa.base);
    rastreados.forEach(f => { const r = d([f]); if (r.modo === 'selectiva') r.suites.forEach(s => { if (archivoDe[s] !== f) alcanzables.add(s); }); });
    const sc = new Set(mapa['solo-completa'].suites);
    const huerfanas = catalogo.map(s => s.name).filter(s => !alcanzables.has(s) && !sc.has(s));
    ok(!huerfanas.length, 'F10 toda suite corre en algún PR (base, o la dispara un archivo que no es el suyo) o está declarada «solo-completa» con motivo' + (huerfanas.length ? ': ' + huerfanas.join(', ') : ''));
    const malDeclaradas = [...sc].filter(s => alcanzables.has(s));
    ok(!malDeclaradas.length && sc.size === mapa['solo-completa'].suites.length, 'F11 ninguna suite de `solo-completa` es alcanzable por un PR (si lo fuera, el motivo sería falso)' + (malDeclaradas.length ? ': ' + malDeclaradas.join(', ') : ''));
    ok([...sc].every(s => String((mapa['solo-completa'].motivos || {})[s] || '').trim().length >= 40), 'F13 cada suite de `solo-completa` tiene su motivo escrito (' + [...sc].length + ' suites)');
    // las suites «-mutaciones» corren al editar la suite hermana que lanzan como subproceso
    for (const [sib, mut] of [['pinyin-particulas', 'pinyin-particulas-mutaciones'], ['pinyin-neutro', 'pinyin-neutro-mutaciones'], ['escuchar-todo-oro', 'escuchar-todo-mutaciones'], ['lector-oro', 'lector-mutaciones'], ['velocidad-05', 'velocidad-05-mutaciones']]) {
        x = d(['tests/' + sib + '.test.js']);
        ok(x.modo === 'selectiva' && x.suites.includes(sib) && x.suites.includes(mut), 'F14 editar tests/' + sib + '.test.js corre también ' + mut);
    }
    // la propia suite de una tool nueva queda corriendo en un PR que solo la toca
    x = d(['tools/check-mapa-suites.js']);
    ok(x.modo === 'selectiva' && x.suites.includes('tools/check-mapa-suites'), 'F12 tocar tools/check-mapa-suites.js corre esa suite');
}

console.log('\ncomprobaciones ' + n + ' · FALLAS: ' + fallas);
process.exit(fallas ? 1 : 0);
