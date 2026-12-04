#!/usr/bin/env node
// tools/check-mapa-suites.js — el mapa de la CI selectiva (tests/mapa-suites.json) tiene que estar completo y al día. Solo Node. Está en el grupo base de la CI.
//   · TODA suite de «node tests/run-all.js --list» está declarada en el mapa (en `base` o en alguna área): si no, daría rojo (una suite sin declarar no correría nunca en un PR)
//   · el mapa no nombra suites que no existen; sin duplicados; `solo-version` apunta a un área que existe
//   · cada patrón del mapa coincide con algún archivo del repo (sin reglas muertas tras renombrar o borrar un archivo)
//   · tests/duraciones.json: solo nombres de suites que existen (una suite nueva sin duración usa 60 s: no es un error, se avisa)
//   · informa (no falla) cuántos archivos del repo no los conoce ninguna regla: tocar uno de esos dispara la batería completa
'use strict';
const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const { validarMapa, decidir, menciones } = require('./seleccionar-suites.js');
const { leerDuraciones } = require('../tests/lib/reparto.js');
const RAIZ = path.resolve(__dirname, '..');

function revisar({ mapa, catalogo, rastreados, duraciones }) {
    const nombres = catalogo.map(s => s.name);
    const errores = validarMapa(mapa, nombres, rastreados);
    for (const k of Object.keys(duraciones)) if (!nombres.includes(k)) errores.push('tests/duraciones.json nombra la suite «' + k + '», que no existe');
    const sinDuracion = nombres.filter(n => !(n in duraciones));
    return { errores, sinDuracion };
}
module.exports = { revisar };

if (require.main === module) {
    let n = 0, fallas = 0;
    const ok = (c, m) => { n++; if (c) console.log('✓ ' + m); else { fallas++; console.log('✗ ' + m); } };
    const mapa = JSON.parse(fs.readFileSync(path.join(RAIZ, 'tests', 'mapa-suites.json'), 'utf8'));
    const catalogo = require('../tests/run-all.js').catalogo().map(s => ({ name: s.name, file: s.file }));
    const rastreados = cp.execFileSync('git', ['ls-files'], { cwd: RAIZ, encoding: 'utf8' }).trim().split('\n');
    const duraciones = leerDuraciones();
    const r = revisar({ mapa, catalogo, rastreados, duraciones });
    ok(catalogo.length > 0 && (mapa.base || []).length > 0, 'el mapa y el catálogo de suites se leen (' + catalogo.length + ' suites, ' + mapa.base.length + ' en el grupo base, ' + mapa.areas.length + ' áreas)');
    // cada comprobación del validador se muestra por separado para que el rojo diga qué falta
    const por = (re) => r.errores.filter(e => re.test(e));
    ok(!por(/no está declarada/).length, 'toda suite está declarada en el mapa (base o área)' + por(/no está declarada/).map(e => '\n    ' + e).join(''));
    ok(!por(/no existe/).length, 'el mapa y duraciones.json no nombran suites que no existen' + por(/no existe/).map(e => '\n    ' + e).join(''));
    ok(!por(/repite/).length, 'sin suites repetidas en `base` ni en una misma área' + por(/repite/).map(e => '\n    ' + e).join(''));
    ok(!por(/no coincide con ningún archivo/).length, 'cada patrón del mapa coincide con algún archivo del repo' + por(/no coincide con ningún archivo/).map(e => '\n    ' + e).join(''));
    ok(!por(/solo-version/).length, '«solo-version» apunta a un área que existe');
    ok(r.errores.length === por(/no está declarada|no existe|repite|no coincide con ningún archivo|solo-version/).length, 'no hay otro tipo de error en el mapa');
    const tree = menciones(catalogo, rastreados, f => fs.readFileSync(path.join(RAIZ, f), 'utf8'));
    const desconocidos = rastreados.filter(f => !/\.(mp3|png|jpg|svg|ico)$/.test(f) && decidir({ archivos: [{ f }], mapa, catalogo, menciones: tree }).archivos[0].tipo === 'desconocido');
    console.log('INFO: ' + desconocidos.length + ' archivo(s) del repo que ninguna regla conoce (tocarlos dispara la completa)' + (desconocidos.length ? ': ' + desconocidos.slice(0, 12).join(' ') : ''));
    if (r.sinDuracion.length) console.log('INFO: sin duración en tests/duraciones.json (usan 60 s en el reparto): ' + r.sinDuracion.join(', '));
    console.log('\ncomprobaciones ' + n + ' · FALLAS: ' + fallas);
    process.exit(fallas ? 1 : 0);
}
