// Créditos y avisos de terceros: THIRD-PARTY-NOTICES.md + la línea de créditos de Ajustes.
// ESTÁTICO (sin navegador):
//   · el archivo existe, empieza con BOM UTF-8 (sin él, Chromium decodifica mal un .md servido sin charset: se vería «Ã³» por «ó»)
//   · el texto MIT de nar-ran es EXACTAMENTE el que proporcionó quien mantiene el repo (con «Copyright (c) 2026 nar-ran (Nikol)»)
//   · cada cita del archivo existe LITERAL en su fuente: data/MANIFIESTO.json, la cabecera de dict-mini.js, y las cabeceras de las librerías
//   · los conteos de bloques de licencia de jspdf.umd.min.js (28 / 16 / 8 / 4) se recalculan del archivo y coinciden con lo escrito
//   · todo *.min.js de la raíz está nombrado en el archivo (si se suma una librería sin avisarlo, falla)
//   · './THIRD-PARTY-NOTICES.md' está en el PRECACHE de sw.js
//   · el rótulo (es y zh) existe en los DOS diccionarios de app.js con el texto acordado
// NAVEGADOR (es-cn y cn-es · 360 y 320 px · claro, oscuro y papel):
//   · #app-credits dentro de #app-footer dentro de #view-yo; texto y enlace exactos; el enlace apunta al archivo (mismo origen, rel noopener)
//   · pedir el archivo da 200 y empieza con BOM; servido como text/markdown SIN charset, Chromium lo muestra con los acentos intactos
//   · sin desborde horizontal a 320 px; contraste del texto ≥ 4,5 medido de los píxeles reales (fondo = mediana del relleno izquierdo)
//   · sin errores de JS
// MUTACIÓN: MUT=<nombre> sirve el archivo roto (static: lo lee roto; navegador: page.route) y la suite DEBE ponerse roja. Nombres en MUTANTES.
// NO se prueba acá: cómo sirve el .md el hosting real (tipo y charset), el comportamiento del enlace dentro de la TWA instalada, ni que las licencias se CUMPLAN.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
let n = 0, fails = 0;
const ok = (c, m) => { n++; console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

const MIT = `MIT License

Copyright (c) 2026 nar-ran (Nikol)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

const LINEA = {
    'es-cn': { linea: 'Créditos: glosas de HSK 1–3 de nar-ran/hsk-vocab-es (MIT) y diccionario basado en CC-CEDICT (CC-BY-SA 4.0).', enlace: 'Avisos de terceros' },
    'cn-es': { linea: '致谢：HSK 1–3 的西班牙语释义来自 nar-ran/hsk-vocab-es（MIT）；词典基于 CC-CEDICT（CC-BY-SA 4.0）。', enlace: '第三方声明' }
};

// ── mutantes: { archivo: [función sobre el contenido (Buffer) → Buffer] } ──
const t = (fn) => (b) => Buffer.from(fn(b.toString('utf8')), 'utf8');
const MUTANTES = {
    'sin-linea': ['index.html', t((s) => s.replace(/<p class="app-credits"[\s\S]*?<\/p>/, ''))],
    'sin-enlace': ['index.html', t((s) => s.replace('href="THIRD-PARTY-NOTICES.md"', 'href="#"'))],
    'sin-zh': ['app.js', t((s) => s.replace("creditsLink: '第三方声明',", ''))],
    'zh-cambiado': ['app.js', t((s) => s.replace('致谢：', '鸣谢：'))],
    'sin-precache': ['sw.js', t((s) => s.replace(/\s*'\.\/THIRD-PARTY-NOTICES\.md',[^\n]*/, ''))],
    'copyright': ['THIRD-PARTY-NOTICES.md', t((s) => s.replace('Copyright (c) 2026 nar-ran (Nikol)', 'Copyright (c) 2026 nar-ran'))],
    'sin-bom': ['THIRD-PARTY-NOTICES.md', (b) => (b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf ? b.subarray(3) : b)],
    'conteo-jspdf': ['THIRD-PARTY-NOTICES.md', t((s) => s.replace('28 bloques', '27 bloques'))],
    'cita-inventada': ['THIRD-PARTY-NOTICES.md', t((s) => s.replace('Released under MIT License', 'Released under the MIT License'))],
    'contraste-claro': ['style.css', t((s) => s.replace('color: #ffffff; /* tema claro', 'color: #c4b5fd; /* tema claro'))],
    'contraste-oscuro': ['style.css', t((s) => s.replace('body.dark-mode .app-credits { color: #cbd5e1; }', 'body.dark-mode .app-credits { color: #475569; }'))],
    'contraste-papel': ['style.css', t((s) => s.replace('body.paper-mode .app-credits { color: #5a4a30; }', 'body.paper-mode .app-credits { color: #a8977a; }'))]
};
const MUT = process.env.MUT || '';
if (MUT && !MUTANTES[MUT]) { console.error('MUT desconocido: ' + MUT + ' (' + Object.keys(MUTANTES).join(', ') + ')'); process.exit(2); }
const leerBuf = (f) => { let b = fs.readFileSync(path.join(ROOT, f)); if (MUT && MUTANTES[MUT][0] === f) b = MUTANTES[MUT][1](b); return b; };
const leer = (f) => leerBuf(f).toString('utf8');
if (MUT) console.log('[MUTANTE ' + MUT + ' sobre ' + MUTANTES[MUT][0] + ']');

// ───────── estático ─────────
const buf = leerBuf('THIRD-PARTY-NOTICES.md');
const av = buf.toString('utf8').replace(/^﻿/, '');
ok(buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf, 'THIRD-PARTY-NOTICES.md empieza con BOM UTF-8 (para que el navegador lo decodifique bien aunque el hosting no mande charset)');
ok(/^# Avisos de terceros/.test(av) && /No es asesoramiento legal ni afirma que se cumplan/.test(av), 'el archivo dice que NO es asesoramiento legal ni afirma cumplimiento');

// nar-ran / MIT
const bloques = Array.from(av.matchAll(/```text\n([\s\S]*?)\n```/g)).map((m) => m[1]);
ok(bloques.includes(MIT), 'el texto MIT de nar-ran es el proporcionado, palabra por palabra (21 líneas)');
ok(MIT.includes('Copyright (c) 2026 nar-ran (Nikol)') && av.includes('Copyright (c) 2026 nar-ran (Nikol)'), 'el titular «Copyright (c) 2026 nar-ran (Nikol)» está en el archivo');
ok(av.includes('https://github.com/nar-ran/hsk-vocab-es'), 'enlace al proyecto nar-ran/hsk-vocab-es');
const man = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/MANIFIESTO.json'), 'utf8'));
for (const q of ['traducciones ES: HSK1-3 vía nar-ran/hsk-vocab-es (MIT)', 'hanzi/pinyin: HSK1-3 confirmado contra GF0025-2021 vía nar-ran/hsk-vocab-es', 'con unas 70 glosas y alternativas corregidas a mano (dic 2026; ver PR de glosas HSK 1–3)']) {
    ok(String(man.licencias).includes(q) && av.includes(q), 'cita del manifiesto, literal en la fuente y en el archivo: «' + q + '»');
}
ok(!/elkmovie|ivankra/i.test(av), 'no se nombran fuentes que el manifiesto no atribuye (elkmovie / ivankra)');

// CC-CEDICT
const dm = fs.readFileSync(path.join(ROOT, 'dict-mini.js'), 'utf8').split('\n').slice(2, 7).map((l) => l.replace(/^ \* ?/, ''));
ok(dm.length === 5 && dm[0].startsWith('DATOS bajo licencia CC-BY-SA 4.0'), 'cabecera de dict-mini.js: sigue declarando CC-BY-SA 4.0 (líneas 3–7)');
ok(av.includes(dm.join('\n')), 'la cabecera de dict-mini.js (líneas 3–7) está transcrita literal en el archivo');
ok(/Licencia declarada:\*\* CC-BY-SA 4\.0/.test(av) && av.includes('https://creativecommons.org/licenses/by-sa/4.0/') && av.includes('mdbg.net/chinese/dictionary?page=cedict'), 'CC-CEDICT: licencia declarada, enlace a la licencia y fuente citada');

// librerías
const cab = (f, n) => fs.readFileSync(path.join(ROOT, f), 'utf8').slice(0, n);
const citas = {
    'html2canvas.min.js': ['html2canvas 1.4.1', 'Copyright (c) 2022 Niklas von Hertzen', 'Released under MIT License', 'Copyright (c) Microsoft Corporation.', 'Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted.'],
    'jspdf.umd.min.js': ['jsPDF - PDF Document creation from JavaScript', 'Version 2.5.2', 'Copyright (c) 2010-2021 James Hall <james@parall.ax>, https://github.com/MrRio/jsPDF', 'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction'],
    'hanzi-writer.min.js': ['Hanzi Writer v3.5.0', 'https://chanind.github.io/hanzi-writer']
};
for (const [f, qs] of Object.entries(citas)) {
    const src = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\s*\n\s*\*?\s*/g, ' ');
    for (const q of qs) ok(src.includes(q) && av.includes(q), f + ': cita literal en la fuente y en el archivo: «' + q.slice(0, 60) + (q.length > 60 ? '…' : '') + '»');
}
ok(!/licen[cs]e|copyright|\bMIT\b|\(c\)/i.test(cab('hanzi-writer.min.js', 600)) && /La cabecera no declara licencia ni titular/.test(av), 'hanzi-writer: su cabecera no declara licencia y el archivo lo dice');
ok(!/^\s*\/\*/.test(cab('pinyin-pro.min.js', 200)) && /Sin comentario de cabecera/.test(av), 'pinyin-pro: sin comentario de cabecera y el archivo lo dice');
{
    const s = fs.readFileSync(path.join(ROOT, 'jspdf.umd.min.js'), 'utf8'); const re = /\/\*[\s\S]*?\*\//g; let m; const bl = [];
    while ((m = re.exec(s))) { if (/licen[cs]e|copyright|permission|released|\(c\)|\bMIT\b|BSD/i.test(m[0])) bl.push(m[0]); }
    const mit = bl.filter((b) => /\bMIT\b/.test(b)).length, perm = bl.filter((b) => !/\bMIT\b/.test(b) && /Permission is hereby granted/.test(b)).length, otros = bl.length - mit - perm;
    ok(bl.length === 28 && mit === 16 && perm === 8 && otros === 4, 'jsPDF: bloques de licencia recalculados del archivo: ' + bl.length + ' / ' + mit + ' MIT / ' + perm + ' sin nombrar / ' + otros + ' distintos (esperado 28/16/8/4)');
    ok(av.includes('28 bloques de licencia') && av.includes('16 dicen «MIT», 8 reproducen el texto de permiso sin nombrar la licencia y 4 son distintos'), 'el archivo escribe esos mismos conteos');
    const flat = s.replace(/\s*\n\s*\*?\s*/g, ' ');
    for (const q of ['Use it if you like it', 'Joseph Myers does not specify a particular license for his work.', 'FPDF is released under a permissive license: there is no usage restriction.', 'Copyright (c) 2008, Adobe Systems Incorporated', 'Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met']) {
        ok(flat.includes(q) && av.includes(q), 'jsPDF, bloque distinto: cita literal en la fuente y en el archivo: «' + q.slice(0, 60) + '»');
    }
}
const minjs = fs.readdirSync(ROOT).filter((f) => /\.min\.js$/.test(f));
ok(minjs.length >= 4 && minjs.every((f) => av.includes('`' + f + '`')), 'cada *.min.js de la raíz está nombrado en el archivo (' + minjs.join(', ') + ')');

// sw.js, app.js, index.html
const sw = leer('sw.js');
const pre = (sw.match(/const PRECACHE = \[([\s\S]*?)\];/) || [])[1] || '';
ok(/'\.\/THIRD-PARTY-NOTICES\.md'/.test(pre), "'./THIRD-PARTY-NOTICES.md' está en el PRECACHE de sw.js (abre sin conexión)");
ok(fs.existsSync(path.join(ROOT, 'THIRD-PARTY-NOTICES.md')), 'el archivo existe en el repo');
const app = leer('app.js');
for (const [modo, E] of Object.entries(LINEA)) {
    const k = (nom) => Array.from(app.matchAll(new RegExp(nom + ": '([^']*)'", 'g'))).map((m) => m[1]);
    ok(k('creditsLine').includes(E.linea) && k('creditsLink').includes(E.enlace), '[' + modo + '] app.js: creditsLine y creditsLink con el texto acordado');
}
ok(Array.from(app.matchAll(/creditsLine:/g)).length === 2 && Array.from(app.matchAll(/creditsLink:/g)).length === 2, 'app.js: cada clave aparece una vez por diccionario (2 en total)');
const html = leer('index.html');
ok(/<a href="THIRD-PARTY-NOTICES\.md"[^>]*data-i18n="creditsLink"/.test(html) && /id="app-credits"/.test(html), 'index.html: la línea #app-credits y su enlace a THIRD-PARTY-NOTICES.md');

// ───────── navegador ─────────
const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

(async () => {
    const { chromium, LAUNCH, APP_URL, BASE } = require('./lib/env');
    const b = await chromium.launch(LAUNCH);
    async function abrir(modo, ancho, tema) {
        const ctx = await b.newContext({ viewport: { width: ancho, height: 740 }, serviceWorkers: 'block' });
        await ctx.addInitScript((th) => { if (!sessionStorage.getItem('_i')) { sessionStorage.setItem('_i', '1'); localStorage.setItem('ac_onboarding_done_v2', '1'); localStorage.setItem('ac_seen_modsheet', '1'); localStorage.setItem('ac_view_v1', 'yo'); localStorage.setItem('theme', th); } }, tema);
        if (MUT) {
            const [f] = MUTANTES[MUT];
            await ctx.route((u) => new URL(u).pathname === '/' + f, (r) => r.fulfill({ status: 200, contentType: { html: 'text/html; charset=utf-8', js: 'application/javascript; charset=utf-8', css: 'text/css; charset=utf-8' }[f.split('.').pop()] || 'application/octet-stream', body: leerBuf(f) }));
        }
        const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
        await p.goto(APP_URL, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1200);
        if (modo === 'cn-es') { await p.evaluate(() => setMode('cn-es')); await p.waitForTimeout(700); }
        return { ctx, p, errs };
    }

    for (const modo of ['es-cn', 'cn-es']) {
        const E = LINEA[modo];
        for (const ancho of [360, 320]) {
            const { ctx, p, errs } = await abrir(modo, ancho, 'light');
            const r = await p.evaluate(() => {
                const c = document.getElementById('app-credits'), a = c && c.querySelector('a');
                if (!c) return { existe: false };
                const href = a ? a.href : null;
                return { existe: true, dentro: !!c.closest('#app-footer') && !!c.closest('#view-yo'), texto: c.textContent.replace(/\s+/g, ' ').trim(), enlace: a ? a.textContent.trim() : null, href, rel: a ? a.getAttribute('rel') : null, target: a ? a.getAttribute('target') : null,
                    desborde: document.documentElement.scrollWidth - document.documentElement.clientWidth, cDesborde: c.scrollWidth - c.clientWidth, derecha: Math.round(c.getBoundingClientRect().right), ancho: document.documentElement.clientWidth };
            });
            ok(r.existe && r.dentro, '[' + modo + ' ' + ancho + ' px] #app-credits existe, dentro de #app-footer en la vista Ajustes');
            ok(r.existe && r.texto === E.linea + ' ' + E.enlace, '[' + modo + ' ' + ancho + ' px] texto exacto: «' + (r.texto || '') + '»');
            ok(r.existe && r.enlace === E.enlace, '[' + modo + ' ' + ancho + ' px] el enlace dice «' + E.enlace + '»');
            ok(r.existe && r.href === BASE + '/THIRD-PARTY-NOTICES.md' && r.target === '_blank' && /noopener/.test(r.rel || ''), '[' + modo + ' ' + ancho + ' px] el enlace va al archivo del mismo origen (' + r.href + '), en pestaña nueva y rel=noopener');
            ok(r.existe && r.desborde <= 0 && r.cDesborde <= 0 && r.derecha <= r.ancho, '[' + modo + ' ' + ancho + ' px] sin desborde horizontal (página ' + r.desborde + ', línea ' + r.cDesborde + ', borde derecho ' + r.derecha + '/' + r.ancho + ')');
            if (ancho === 360) {
                const f = await p.evaluate(async () => { const x = await fetch('THIRD-PARTY-NOTICES.md'); const ab = new Uint8Array(await x.arrayBuffer()); return { s: x.status, bom: ab[0] === 0xef && ab[1] === 0xbb && ab[2] === 0xbf, txt: new TextDecoder('utf-8').decode(ab) }; });
                ok(f.s === 200 && f.bom, '[' + modo + '] pedir THIRD-PARTY-NOTICES.md da 200 y empieza con BOM');
                ok(f.txt.includes('Diccionario offline: CC-CEDICT') && f.txt.includes('Selección de entradas y pinyin') && !f.txt.includes('Ã'), '[' + modo + '] los bytes son UTF-8 válido y el texto trae «ó» / «é» (no prueba cómo lo sirve el hosting: eso lo cubre la comprobación de abajo)');
                // RENDER REAL: se sirve como text/markdown SIN charset (el peor caso: el hosting no lo declara) y se lee lo que Chromium muestra
                const p2 = await ctx.newPage();
                await p2.route((u) => new URL(u).pathname === '/THIRD-PARTY-NOTICES.md', (r) => r.fulfill({ status: 200, contentType: 'text/markdown', body: leerBuf('THIRD-PARTY-NOTICES.md') }));
                await p2.goto(BASE + '/THIRD-PARTY-NOTICES.md', { waitUntil: 'domcontentloaded' });
                const vis = await p2.evaluate(() => document.body.innerText);
                ok(vis.includes('Selección de entradas y pinyin') && vis.includes('Diccionario offline') && !vis.includes('Ã'), '[' + modo + '] Chromium lo muestra bien servido como text/markdown sin charset (acentos intactos, sin «Ã³»)');
                await p2.close();
            }
            ok(errs.length === 0, '[' + modo + ' ' + ancho + ' px] sin errores de JS ' + (errs[0] || ''));
            await ctx.close();
        }
    }

    // contraste medido de los píxeles reales, en los 3 temas y en los 2 anchos
    for (const tema of ['light', 'dark', 'paper']) {
        for (const ancho of [360, 320]) {
            const { ctx, p } = await abrir('es-cn', ancho, tema);
            await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(400);
            const col = await p.evaluate(() => getComputedStyle(document.querySelector('#app-credits')).color.match(/\d+/g).slice(0, 3).map(Number));
            const shot = await (await p.$('#app-credits')).screenshot();
            const bg = await p.evaluate(async (b64) => {
                const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
                const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
                const d = x.getImageData(0, 0, c.width, c.height).data; const px = [];
                for (let y = 0; y < c.height; y++) for (let xx = 0; xx < 4; xx++) { const i = (y * c.width + xx) * 4; px.push([d[i], d[i + 1], d[i + 2]]); }
                const med = (k) => px.map((q) => q[k]).sort((m, n) => m - n)[Math.floor(px.length / 2)];
                return [med(0), med(1), med(2)];
            }, shot.toString('base64'));
            const c = cr(col, bg);
            ok(c >= 4.5, '[tema ' + tema + ' ' + ancho + ' px] contraste del texto ' + c.toFixed(2) + ':1 (≥ 4,5) · texto rgb(' + col + ') sobre fondo rgb(' + bg + ')');
            await ctx.close();
        }
    }

    await b.close();
    console.log('\n' + n + ' comprobaciones');
    console.log(fails ? '\n' + fails + ' FALLAS' : '\nTODO OK');
    process.exit(fails ? 1 : 0);
})().catch((e) => { console.error('FALLO:', e); process.exit(1); });
