#!/usr/bin/env node
// tools/build-frases.js — genera frases-hsk45.js (✍️ Frases de ejemplo de HSK 4 y 5) desde tools/frases/fuente-hsk4.json y fuente-hsk5.json.
//   node tools/build-frases.js        → reescribe frases-hsk45.js
//   node tools/build-frases.js --dry  → solo el resumen
// Necesita Python con «pip install opencc» (el tradicional). El armado está en tools/frases/armar.js; tools/check-frases.js lo valida.
'use strict';
const fs = require('fs'), path = require('path');
const { armar, codigo, ROOT } = require('./frases/armar.js');
const r = armar();
if (r.errores.length) { r.errores.forEach(e => console.log('✗ ' + e)); console.log(r.errores.length + ' error(es): no escribo nada'); process.exit(1); }
Object.keys(r.modulos).forEach(m => console.log(m + ': ' + r.modulos[m].length + ' frases'));
if (process.argv.includes('--dry')) process.exit(0);
fs.writeFileSync(path.join(ROOT, 'frases-hsk45.js'), codigo(r.modulos));
console.log('escrito frases-hsk45.js');
