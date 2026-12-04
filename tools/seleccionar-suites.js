#!/usr/bin/env node
// tools/seleccionar-suites.js — elige qué suites corre la CI de un PR (CI selectiva). Solo Node (usa git para leer el diff).
//
//   node tools/seleccionar-suites.js --base <ref> --head <ref>     suites afectadas por lo que cambió entre <base> y <head> (diff de tres puntos: lo que trae el PR)
//   node tools/seleccionar-suites.js --completa --motivo "texto"    batería completa (push a main, nocturna, a pedido, etiqueta «bateria-completa»)
//   node tools/seleccionar-suites.js --archivos a.js,b.css          sin git: elige para esa lista de archivos (diagnóstico; «solo versión» no se puede detectar)
//   node tools/seleccionar-suites.js --historial 40                 qué habría hecho con los últimos 40 PRs mergeados a la rama actual (primer padre): cuáles dispararon la completa y por qué archivo
//                                                                   (y en cuántos un archivo fue el ÚNICO que la disparó: así se mide si style.css o audio-tts.js pueden pasar a un nivel intermedio)
//   Opciones: --json salida.json · --resumen resumen.md · --github-output (escribe modo= y matriz= en $GITHUB_OUTPUT) · --mapa otro.json · --catalogo-json lista.json (solo pruebas)
//
// Cómo decide (el mapa es tests/mapa-suites.json; la explicación completa está en tests/README.md):
//   · COMPLETA si cambia un archivo del núcleo (lista `completa` del mapa: app.js, index.html, style.css…, el workflow, tests/run-all.js, tests/lib/**, este selector y el mapa)
//     o un archivo que NINGUNA regla conoce («archivo desconocido»: ante la duda, todo).
//   · «Solo versión»: un diff de sw.js que toca únicamente la línea `const VERSION =`, o de index.html que toca únicamente el valor de `?v=`, NO dispara la completa: corre el área
//     «service worker» (el resto del PR decide lo demás).
//   · SELECTIVA en los demás casos: el grupo `base` + las suites del área de cada archivo + las que MENCIONAN ese archivo en su código (se detecta solo) + la suite cuyo propio archivo cambió.
//   · Las suites elegidas se reparten en 1 a 4 partes por duración (tests/lib/reparto.js, tests/duraciones.json), unas 6 min de suites por parte.
'use strict';
const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const { repartir, leerDuraciones, duracionDe } = require('../tests/lib/reparto.js');

// SELECTOR_RAIZ solo lo usa la prueba del selector (apunta a un repo de juguete); en la CI es la raíz de este repo
const RAIZ = process.env.SELECTOR_RAIZ ? path.resolve(process.env.SELECTOR_RAIZ) : path.resolve(__dirname, '..');
const OBJETIVO_PARTE_S = 360;   // ~6 min de suites por parte
const MAX_PARTES = 4;

// ── patrones ──
// `*` no cruza «/», `**` sí. Un patrón con carpeta intermedia como «**/x» exige al menos una carpeta: para los archivos de la raíz se declara también el patrón sin carpeta (p. ej. «*.md» y «**/*.md»).
function globARegex(g) {
    const s = g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '\u0000').replace(/\*/g, '[^/]*').replace(/\u0000/g, '.*');
    return new RegExp('^' + s + '$');
}
const coincide = (f, patrones) => (patrones || []).some(g => globARegex(g).test(f));

// ── «solo versión» ──
// Líneas cambiadas (+/−) de un diff unificado, sin las cabeceras de archivo
function lineasCambiadas(diff) {
    return String(diff || '').split('\n').filter(l => /^[+-]/.test(l) && !/^(\+\+\+|---)( |$)/.test(l));
}
// sw.js: todas las líneas cambiadas son `const VERSION = '…'` (esa línea lleva también el comentario largo del cambio).
// index.html: el − y el + son iguales salvo el valor de `?v=`, y toda línea cambiada tiene `?v=`.
function soloVersion(archivo, diff) {
    const ch = lineasCambiadas(diff);
    if (!ch.length) return false;
    if (archivo === 'sw.js') return ch.every(l => /^[+-]const VERSION = '/.test(l));
    if (archivo === 'index.html') {
        const norm = l => l.slice(1).replace(/\?v=[^"'\s>]*/g, '?v=');
        const menos = ch.filter(l => l[0] === '-').map(norm), mas = ch.filter(l => l[0] === '+').map(norm);
        return ch.every(l => /\?v=/.test(l)) && menos.length === mas.length && menos.every((l, i) => l === mas[i]);
    }
    return false;
}

// ── menciones: qué archivos nombra cada suite en su código ──
// Devuelve { 'ruta/del/archivo': Set(nombres de suite) }. Una suite no se menciona a sí misma ni a otras suites de tests/ (los comentarios que dicen «como tests/x.test.js» no son una dependencia),
// y las suites de navegador (tests/) no cuentan sus citas a docs/ (son comentarios): los chequeos de tools/ sí leen sus hojas de revisión.
const TOKEN = /[\w./-]+\.(?:js|json|css|html|py|md|txt|webmanifest|conf|yml)\b/g;
function menciones(catalogo, rastreados, leer) {
    const set = new Set(rastreados), porBase = {};
    rastreados.forEach(f => { (porBase[path.basename(f)] = porBase[path.basename(f)] || []).push(f); });
    const out = {};
    for (const s of catalogo) {
        let txt = '';
        try { txt = leer(s.file); } catch (e) { continue; }
        for (const m of txt.matchAll(TOKEN)) {
            const tok = m[0].replace(/^\.\//, '');
            const destinos = set.has(tok) ? [tok] : (porBase[path.basename(tok)] || []).filter(f => !/^tests\//.test(f) || /^tests\/data\//.test(f));
            for (const f of destinos) {
                if (f === s.file || /^tests\/[^/]+\.test\.js$/.test(f)) continue;
                if (/^docs\//.test(f) && /^tests\//.test(s.file)) continue;   // los comentarios de las suites de navegador citan docs/ (no los leen); los chequeos de tools/ sí leen sus hojas
                (out[f] = out[f] || new Set()).add(s.name);
            }
        }
    }
    return out;
}

// ── el mapa tiene que estar completo (lo usa tools/check-mapa-suites.js) ──
function validarMapa(mapa, nombres, rastreados) {
    const errores = [];
    const todos = new Set(nombres), base = new Set(mapa.base || []);
    const declaradas = new Set(base);
    (mapa.areas || []).forEach(a => (a.suites || []).forEach(s => declaradas.add(s)));
    ((mapa['solo-completa'] || {}).suites || []).forEach(s => declaradas.add(s));
    for (const s of nombres) if (!declaradas.has(s)) errores.push('la suite «' + s + '» no está declarada en tests/mapa-suites.json (ni en `base` ni en ninguna área): no correría nunca en un PR');
    const refs = [...(mapa.base || []), ...[].concat(...(mapa.areas || []).map(a => a.suites || [])), ...((mapa['solo-completa'] || {}).suites || [])];
    for (const s of new Set(refs)) if (!todos.has(s)) errores.push('el mapa nombra la suite «' + s + '», que no existe (¿renombrada o borrada?)');
    const dup = (a) => a.filter((x, i) => a.indexOf(x) !== i);
    // `solo-completa`: cada suite lleva escrito por qué no tiene área, y no puede figurar también donde sí corre en un PR
    const sc = mapa['solo-completa'] || {}, motivos = sc.motivos || {};
    const corrienEnPr = new Set(base);
    (mapa.areas || []).forEach(a => (a.suites || []).forEach(x => corrienEnPr.add(x)));
    for (const x of sc.suites || []) {
        if (typeof motivos[x] !== 'string' || motivos[x].trim().length < 40) errores.push('la suite «' + x + '» está en `solo-completa` sin motivo escrito (falta `motivos[\"' + x + '\"]`, de al menos una frase): decí de qué archivos depende y por qué ninguno es de un área');
        if (corrienEnPr.has(x)) errores.push('la suite «' + x + '» está en `solo-completa` y también en la base o en un área: sacala de `solo-completa`');
    }
    for (const x of Object.keys(motivos)) if (!(sc.suites || []).includes(x)) errores.push('`solo-completa.motivos` tiene «' + x + '», que no está en `solo-completa.suites`');
    if (dup(mapa.base || []).length) errores.push('`base` repite: ' + [...new Set(dup(mapa.base))].join(', '));
    (mapa.areas || []).forEach(a => { if (dup(a.suites || []).length) errores.push('el área «' + a.n + '» repite: ' + [...new Set(dup(a.suites))].join(', ')); });
    const patrones = [].concat(mapa.completa || [], mapa['sin-suites'] || [], ...(mapa.areas || []).map(a => a.archivos || []), (mapa['solo-version'] || {}).archivos || []);
    for (const p of new Set(patrones)) if (!rastreados.some(f => globARegex(p).test(f))) errores.push('el patrón «' + p + '» del mapa no coincide con ningún archivo del repo (¿archivo renombrado o borrado?)');
    const sv = mapa['solo-version'];
    if (sv && !(mapa.areas || []).some(a => a.n === sv.area)) errores.push('«solo-version» apunta al área «' + sv.area + '», que no existe');
    return errores;
}

// ── la decisión ──
// opciones: { archivos: [{ f, soloVersion }], mapa, catalogo: [{ name, file }], menciones, duraciones, completa: motivo|null }
function decidir(op) {
    const { mapa, catalogo } = op;
    const duraciones = op.duraciones || {};
    const nombres = catalogo.map(s => s.name);
    const dePropio = {}; catalogo.forEach(s => { dePropio[s.file] = s.name; });
    const archivos = [];
    const porArea = (n) => ((mapa.areas || []).find(a => a.n === n) || { suites: [] }).suites;
    for (const { f, soloVersion: sv } of op.archivos) {
        const r = { f, tipo: '', suites: new Set(), razones: [] };
        const svm = mapa['solo-version'];
        if (sv && svm && svm.archivos.includes(f)) {
            r.tipo = 'solo-version';
            porArea(svm.area).forEach(s => r.suites.add(s));
            r.razones.push('solo cambió la versión → área «' + svm.area + '»');
        } else if (coincide(f, mapa.completa)) {
            r.tipo = 'completa'; r.razones.push('archivo del núcleo');
        } else {
            let conocido = false;
            for (const a of mapa.areas || []) if (coincide(f, a.archivos)) { conocido = true; a.suites.forEach(s => r.suites.add(s)); r.razones.push('área «' + a.n + '»'); }
            if (op.menciones && op.menciones[f]) { conocido = true; op.menciones[f].forEach(s => r.suites.add(s)); r.razones.push('lo menciona el código de ' + [...op.menciones[f]].join(', ')); }
            if (dePropio[f]) { conocido = true; r.suites.add(dePropio[f]); r.razones.push('es el archivo de la suite'); }
            else if (/^tests\/[^/]+\.test\.js$/.test(f) || /^tools\/(check|test)-[^/]+\.js$/.test(f)) { conocido = true; r.razones.push('suite que ya no existe'); }
            if (coincide(f, mapa['sin-suites'])) { conocido = true; if (!r.suites.size) r.razones.push('sin suites propias (solo el grupo base)'); }
            r.tipo = conocido ? 'suites' : 'desconocido';
            if (!conocido) r.razones.push('ninguna regla del mapa lo conoce');
        }
        archivos.push(r);
    }
    const decisivos = archivos.filter(a => a.tipo === 'completa' || a.tipo === 'desconocido');
    let modo = 'selectiva', motivo = '';
    if (op.completa) { modo = 'completa'; motivo = op.completa; }
    else if (decisivos.length) { modo = 'completa'; motivo = 'cambió ' + decisivos.map(a => a.f + (a.tipo === 'desconocido' ? ' (archivo desconocido)' : '')).join(', '); }
    let elegidas;
    if (modo === 'completa') elegidas = nombres.slice();
    else {
        const s = new Set(mapa.base || []);
        archivos.forEach(a => a.suites.forEach(x => s.add(x)));
        elegidas = nombres.filter(n => s.has(n));          // solo las que existen, en el orden del catálogo
    }
    const total = elegidas.reduce((a, n) => a + duracionDe(n, duraciones), 0);
    const n = modo === 'completa' ? MAX_PARTES : Math.max(1, Math.min(MAX_PARTES, Math.ceil(total / OBJETIVO_PARTE_S)));
    const partes = repartir(elegidas, n, duraciones).filter(p => p.suites.length);
    const matriz = partes.map((p, i) => ({ parte: i + 1, de: partes.length, suites: p.suites.join(',') }));
    return {
        modo, motivo, archivos: archivos.map(a => ({ f: a.f, tipo: a.tipo, suites: [...a.suites].sort(), razones: a.razones })),
        suites: elegidas, partes: partes.map((p, i) => ({ parte: i + 1, suites: p.suites, segundos: p.segundos })), matriz,
        segundos_suites: total, segundos_parte_mas_larga: Math.max(0, ...partes.map(p => p.segundos)), base: (mapa.base || []).slice()
    };
}

// ── resumen para la página de la corrida ──
function resumenMd(r, titulo) {
    const L = [];
    const mmss = (s) => Math.floor(s / 60) + ' min ' + String(Math.round(s % 60)).padStart(2, '0') + ' s';
    L.push('### ' + (titulo || 'Selección de suites') + ' · modo: **' + r.modo.toUpperCase() + '**', '');
    L.push(r.modo === 'completa' ? '**Por qué la completa:** ' + r.motivo : '**Selectiva:** el grupo base (' + r.base.length + ' suites) más las que dependen de lo que cambió.', '');
    if (r.archivos.length) {
        L.push('| Archivo | Qué decide | Suites que dispara |', '|---|---|---|');
        for (const a of r.archivos) {
            const que = { completa: '🔴 **completa** (' + a.razones.join(', ') + ')', desconocido: '🔴 **completa** (archivo desconocido)', 'solo-version': a.razones.join(', '), suites: a.razones.join('; ') }[a.tipo];
            L.push('| `' + a.f + '` | ' + que + ' | ' + (a.suites.length ? a.suites.join(', ') : '—') + ' |');
        }
        L.push('');
    } else L.push('_Sin archivos cambiados._', '');
    L.push('**Suites elegidas (' + r.suites.length + '), en ' + r.partes.length + ' parte(s) · ≈' + mmss(r.segundos_parte_mas_larga) + ' la parte más larga:**', '');
    L.push('<details><summary>Ver la lista por parte</summary>', '');
    r.partes.forEach(p => L.push('- **Parte ' + p.parte + ' de ' + r.partes.length + '** (≈' + mmss(p.segundos) + '): ' + p.suites.join(', ')));
    L.push('', '</details>', '');
    L.push('Para forzar la batería completa en este PR: etiqueta `bateria-completa`. Más en tests/README.md.');
    return L.join('\n') + '\n';
}

// ── git ──
const git = (args) => cp.execFileSync('git', args, { cwd: RAIZ, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
function archivosDelRango(rango) {
    const out = git(['diff', '--no-renames', '--name-status', rango]).trim();
    const arch = out ? out.split('\n').map(l => l.split('\t')[1]) : [];
    return arch.map(f => {
        let sv = false;
        if (f === 'sw.js' || f === 'index.html') sv = soloVersion(f, git(['diff', '--unified=0', '--no-renames', rango, '--', f]));
        return { f, soloVersion: sv };
    });
}

function contexto(opMapa, opCatalogo) {
    const mapa = JSON.parse(fs.readFileSync(opMapa || path.join(RAIZ, 'tests', 'mapa-suites.json'), 'utf8'));
    const catalogo = opCatalogo ? JSON.parse(fs.readFileSync(opCatalogo, 'utf8')) : require('../tests/run-all.js').catalogo().map(s => ({ name: s.name, file: s.file }));
    const rastreados = git(['ls-files']).trim().split('\n');
    return { mapa, catalogo, rastreados, menciones: menciones(catalogo, rastreados, f => fs.readFileSync(path.join(RAIZ, f), 'utf8')), duraciones: leerDuraciones() };
}

module.exports = { globARegex, coincide, soloVersion, lineasCambiadas, menciones, validarMapa, decidir, resumenMd, OBJETIVO_PARTE_S, MAX_PARTES };

if (require.main === module) {
    const args = process.argv.slice(2);
    const val = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
    const ctx = contexto(val('--mapa'), val('--catalogo-json'));

    if (val('--historial')) {
        const n = parseInt(val('--historial'), 10);
        const merges = git(['log', '--first-parent', '--merges', '-n', String(n), '--format=%H%x09%P%x09%s']).trim().split('\n').filter(Boolean).map(l => l.split('\t'));
        let completas = 0, omitidos = 0; const porArchivo = {}, soloPor = {}, filas = [];
        for (const [h, padres, asunto] of merges) {
            const [p1, p2] = padres.split(' ');
            if (!p2) continue;
            const num = (/#(\d+)/.exec(asunto) || [])[1] || h.slice(0, 7);
            let r;
            try { r = decidir({ archivos: archivosDelRango(p1 + '...' + p2), mapa: ctx.mapa, catalogo: ctx.catalogo, menciones: ctx.menciones, duraciones: ctx.duraciones }); }
            catch (e) { filas.push('#' + num + ' (se omite: la rama no tiene base común con main, p. ej. historias unidas)'); omitidos++; continue; }
            if (r.modo === 'completa') {
                completas++;
                const dec = r.archivos.filter(a => a.tipo === 'completa' || a.tipo === 'desconocido');
                dec.forEach(a => { porArchivo[a.f] = (porArchivo[a.f] || 0) + 1; });
                if (dec.length === 1) soloPor[dec[0].f] = (soloPor[dec[0].f] || 0) + 1;   // la completa fue SOLO por este archivo: el candidato a pasar a un nivel intermedio
            }
            filas.push('#' + num + ' ' + r.modo.padEnd(9) + ' ' + (r.modo === 'completa' ? r.motivo : r.suites.length + ' suites · ≈' + Math.round(r.segundos_parte_mas_larga / 60 * 10) / 10 + ' min la parte más larga'));
        }
        console.log(filas.join('\n'));
        console.log('\n' + completas + ' de ' + (filas.length - omitidos) + ' PRs habrían corrido la batería completa. Archivos que más la dispararon:');
        Object.entries(porArchivo).sort((a, b) => b[1] - a[1]).forEach(([f, c]) => console.log('  ' + String(c).padStart(3) + '  ' + f + (soloPor[f] ? '   (en ' + soloPor[f] + ' fue el ÚNICO archivo que la disparó)' : '')));
        process.exit(0);
    }

    let archivos, completa = null;
    if (args.includes('--completa')) { completa = val('--motivo') || 'pedida a mano'; archivos = []; }
    else if (val('--archivos')) archivos = val('--archivos').split(',').filter(Boolean).map(f => ({ f, soloVersion: false }));
    else if (val('--base')) archivos = archivosDelRango(val('--base') + '...' + (val('--head') || 'HEAD'));
    else { console.error('Uso: --base <ref> [--head <ref>] | --completa [--motivo txt] | --archivos a,b | --historial N'); process.exit(2); }
    if (completa && val('--base')) archivos = archivosDelRango(val('--base') + '...' + (val('--head') || 'HEAD'));   // la completa también muestra qué cambió
    const r = decidir({ archivos, mapa: ctx.mapa, catalogo: ctx.catalogo, menciones: ctx.menciones, duraciones: ctx.duraciones, completa });
    const md = resumenMd(r);
    if (val('--json')) fs.writeFileSync(val('--json'), JSON.stringify(r, null, 1) + '\n');
    if (val('--resumen')) fs.writeFileSync(val('--resumen'), md);
    if (args.includes('--github-output') && process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'modo=' + r.modo + '\nmatriz=' + JSON.stringify(r.matriz) + '\n');
    if (!val('--json') && !val('--resumen')) process.stdout.write(md);
    else console.log('modo: ' + r.modo + (r.motivo ? ' (' + r.motivo + ')' : '') + ' · ' + r.suites.length + ' suites en ' + r.partes.length + ' parte(s)');
}
