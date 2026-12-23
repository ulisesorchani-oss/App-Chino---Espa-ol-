#!/usr/bin/env node
// tools/check-frases.js — valida ✍️ Frases de ejemplo (frases-hsk45.js, módulos Frases-HSK4 y Frases-HSK5). Solo Node; el tradicional, con Python y «pip install opencc».
//   node tools/check-frases.js
// Qué revisa:
//   1) La fuente (tools/frases/fuente-hsk*.json, ver tools/frases/armar.js): ids únicos, una palabra por frase y sin repetir, un hueco [..] en el chino
//      (la palabra) y uno en el español, la palabra en HSK n exacto, la oración sin palabras fuera de HSK 1..n, voseo, ida y vuelta s2tw/tw2s.
//   2) frases-hsk45.js es EXACTAMENTE lo que arma tools/build-frases.js (no se edita a mano).
//   3) Registro en la app: script en index.html (después de data-embedded.js y antes de app.js y module-sheet.js), PRECACHE de sw.js,
//      nombres en app.js (MODULE_LABELS y moduleShort) y la sección «frases» de la hoja de módulos.
// Sin OpenCC queda PARCIAL (no se puede rearmar el tradicional).
'use strict';
const fs = require('fs'), path = require('path');
const { armar, codigo, ROOT } = require('./frases/armar.js');
let n = 0, fallas = 0; const ok = (c, m) => { n++; if (!c) { fallas++; console.log('FAIL ' + m); } };
let r = null;
try { r = armar(); } catch (e) { console.log('PARCIAL: ' + e.message); r = armar({ sinOpenCC: true }); }
r.errores.forEach(e => ok(false, e)); n += r.n - r.errores.length;
Object.keys(r.modulos).forEach(m => ok(r.modulos[m].length >= 100, m + ': al menos 100 frases (hay ' + r.modulos[m].length + ')'));
if (r.conOpenCC) ok(fs.readFileSync(path.join(ROOT, 'frases-hsk45.js'), 'utf8') === codigo(r.modulos), 'frases-hsk45.js coincide con lo que arma tools/build-frases.js (correr: node tools/build-frases.js)');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const idx = rd('index.html'), app = rd('app.js'), sw = rd('sw.js'), ms = rd('module-sheet.js');
const pos = (s) => idx.indexOf('<script src="' + s);
ok(pos('frases-hsk45.js') > 0 && pos('data-embedded.js') < pos('frases-hsk45.js') && pos('frases-hsk45.js') < pos('app.js') && pos('frases-hsk45.js') < pos('module-sheet.js'), 'index.html: data-embedded.js → frases-hsk45.js → app.js y module-sheet.js');
ok(/<script src="frases-hsk45\.js\?v=\d{8}[a-z]"><\/script>/.test(idx), 'index.html: el script lleva ?v=');
ok(/PRECACHE[\s\S]*'\.\/frases-hsk45\.js'/.test(sw), 'sw.js: frases-hsk45.js en el PRECACHE');
ok(/'Frases-HSK4': '/.test(app) && /'Frases-HSK5': '/.test(app) && /Frases-HSK/.test(app.slice(app.indexOf('function moduleShort'), app.indexOf('function moduleStatus'))), 'app.js: MODULE_LABELS y moduleShort conocen los dos módulos');
ok(/id: 'frases'/.test(ms) && /'Frases-HSK4'/.test(ms) && /'Frases-HSK5'/.test(ms), 'module-sheet.js: sección «frases» con los dos módulos');
console.log(Object.keys(r.modulos).map(m => m + ' ' + r.modulos[m].length).join(' · '));
console.log('\ncomprobaciones ' + n + ' · FALLAS: ' + fallas);
process.exit(fallas ? 1 : 0);
