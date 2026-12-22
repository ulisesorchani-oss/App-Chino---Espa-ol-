#!/usr/bin/env node
// tools/check-refranes.js — valida el módulo «谚语 Frases largas» de 🧩 Refranes (tools/refranes/fuente.json → refranes-largas.js + docs/revision-refranes.md). Solo Node (OpenCC opcional).
//   node tools/check-refranes.js   → una línea por comprobación (✓ / ✗) y «comprobaciones N · FALLAS: k»; código 1 si algo falla
//   · regenerable: tools/build-refranes.js da exactamente refranes-largas.js y la hoja (fuera del bloque de constancia)
//   · ids refran_01… consecutivos; cada frase tiene 5 caracteres chinos o más; sin duplicados, ni con los chengyu
//   · simplificado y tradicional del mismo largo; el ejemplo contiene la frase (en las dos escrituras); hueco_es está una sola vez en ejemplo_es
//   · el tradicional es OpenCC s2tw del simplificado (frase, ejemplo y título de tema); sin OpenCC: «PARCIAL: …», nunca verde
//   · revision: todo 'pendiente'; nivel 'aprox'
//   · registro: orden de scripts de index.html, PRECACHE de sw.js, REFRANES_MODULES / CLASSICS_INFO / MODULE_LABELS de app.js, lista y botón en #panel-refranes
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const B = require('./build-refranes.js');
const ROOT = path.resolve(__dirname, '..');
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0, fallas = 0;
const ok = (c, m) => { n++; if (c) console.log('✓ ' + m); else { fallas++; console.log('✗ ' + m); } };
const MOD = B.MOD, han = B.han;

const g = B.generar();
ok(!g.errores.length, 'la fuente se deriva sin errores' + (g.errores.length ? ': ' + g.errores.join(' | ') : ''));
if (g.errores.length) { console.log('\ncomprobaciones ' + n + ' · FALLAS: ' + fallas); process.exit(1); }
const E = g.d.E, P = g.d.P, F = g.d.F;
ok(g.js === fs.readFileSync(B.OUT_JS, 'utf8'), 'refranes-largas.js = lo que genera tools/build-refranes.js (no se editó a mano)');
ok(g.md === fs.readFileSync(B.OUT_MD, 'utf8'), 'docs/revision-refranes.md = lo que genera tools/build-refranes.js (fuera del bloque de constancia)');

// ── la fuente ──
ok(E.length === 47, '47 frases (' + E.length + ')');
ok(P.every((e, i) => e.id === 'refran_' + String(i + 1).padStart(2, '0')), 'ids refran_01 a refran_' + String(P.length).padStart(2, '0') + ', consecutivos');
ok(E.every(e => han(e.zh).length >= 5), 'cada frase tiene 5 caracteres chinos o más');
ok(new Set(E.map(e => e.zh)).size === E.length && new Set(E.map(e => e.ejemplo_zh)).size === E.length, 'sin frases ni ejemplos repetidos');
const CY = JSON.parse(rd('tools/chengyu/fuente.json')).entradas.map(e => e.zh);
ok(!E.some(e => CY.includes(e.zh)), 'ninguna frase es uno de los chengyu');
ok(E.every(e => Array.from(e.zh).length === Array.from(e.zhT).length && Array.from(e.ejemplo_zh).length === Array.from(e.ejemplo_zhT).length), 'simplificado y tradicional del mismo largo (frase y ejemplo)');
ok(E.every(e => e.ejemplo_zh.split(e.zh).length === 2 && e.ejemplo_zhT.split(e.zhT).length === 2), 'el ejemplo contiene la frase una sola vez, en las dos escrituras');
ok(E.every(e => e.ejemplo_es.toLowerCase().split(e.hueco_es.toLowerCase()).length === 2), 'hueco_es aparece una sola vez en ejemplo_es');
ok(E.every(e => e.hueco_es.split(/\s+/).length <= 9), 'hueco_es de hasta 9 palabras (refranes en español como «no hay mal que por bien no venga» entran enteros)');
ok(E.every(e => Array.isArray(e.alternativas_es) && e.alternativas_es.length >= 1 && !e.alternativas_es.includes(e.hueco_es)), 'cada frase trae alternativas en español, distintas del hueco');
ok(E.every(e => e.revision === 'pendiente' && e.nivel === 'aprox'), 'todo «pendiente» de revisión y con nivel «aprox»');
ok(F.temas.length === 6 && F.temas.every(t => E.some(e => e.tema === t.n)), '6 temas, ninguno vacío');
ok(!/彆/.test(JSON.stringify(E.map(e => [e.zhT, e.ejemplo_zhT]))), 'ninguna frase en tradicional contiene «彆» (OpenCC convierte mal 别着)');

// ── tradicional con OpenCC s2tw ──
const PY = process.env.PYTHON || 'python3';
if (cp.spawnSync(PY, ['-c', 'import opencc'], { encoding: 'utf8' }).status !== 0) {
    console.log('PARCIAL: sin OpenCC (pip install opencc): no se verificó el tradicional con s2tw (frases y ejemplos)');
} else {
    const pares = [].concat(E.map(e => [e.zh, e.zhT]), E.map(e => [e.ejemplo_zh, e.ejemplo_zhT]), F.temas.map(t => [t.zh, t.zhT]));
    const out = JSON.parse(cp.execFileSync(PY, ['-c', 'import json,sys,opencc\nP=json.load(sys.stdin);c=opencc.OpenCC("s2tw")\njson.dump([c.convert(s) for s,t in P],sys.stdout,ensure_ascii=False)'], { input: JSON.stringify(pares), encoding: 'utf8' }));
    const mal = pares.map((p, i) => out[i] === p[1] ? null : p[0] + ' → s2tw «' + out[i] + '» ≠ «' + p[1] + '»').filter(Boolean);
    ok(!mal.length, 'el tradicional = OpenCC s2tw del simplificado, en las ' + E.length + ' frases, sus ejemplos y los ' + F.temas.length + ' títulos de tema' + (mal.length ? ': ' + mal.join(' | ') : ''));
}

// ── registro en la app ──
const idx = rd('index.html'), app = rd('app.js'), sw = rd('sw.js');
const pos = (s) => idx.indexOf('<script src="' + s);
ok(pos('refranes-largas.js') > 0 && pos('classics-chengyu.js') < pos('refranes-largas.js') && pos('refranes-largas.js') < pos('app.js') && pos('refranes-largas.js') < pos('classics-reader.js'),
    'orden de scripts en index.html: classics-chengyu.js → refranes-largas.js → app.js y classics-reader.js');
ok(/<script src="refranes-largas\.js\?v=\d{8}[a-z]"><\/script>/.test(idx), 'index.html: el script lleva ?v=');
ok(/PRECACHE[\s\S]*'\.\/refranes-largas\.js'/.test(sw), 'sw.js: refranes-largas.js en el PRECACHE');
ok(/REFRANES_MODULES = \[[^\]]*'Clasicos-Refranes'[^\]]*\]/.test(app) && /'Clasicos-Refranes':\s*\{ zh: '谚语',\s*zhT: '諺語',\s*py: 'yànyǔ',\s*es: 'Frases largas' \}/.test(app) && /'Clasicos-Refranes': '/.test(app),
    'app.js: REFRANES_MODULES, CLASSICS_INFO y MODULE_LABELS con el módulo');
ok(!/CLASSICS_MODULES = \[[^\]]*'Clasicos-Refranes'/.test(app), 'app.js: no está en CLASSICS_MODULES (es de Refranes, no de Clásicos)');
ok(/id="panel-refranes"[\s\S]*id="refranes-largas-list"[\s\S]*class="placement-btn refr-practice" data-module="Clasicos-Refranes"/.test(idx), 'index.html: #panel-refranes con #refranes-largas-list y «Practicar las frases largas»');

console.log('\ncomprobaciones ' + n + ' · FALLAS: ' + fallas);
process.exit(fallas ? 1 : 0);
