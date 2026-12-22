// tests/refranes-largas.test.js — las frases largas (谚语) de Aprender → 🧩 Refranes (v281: refranes-largas.js + classics-reader.js + app.js).
// Los valores esperados salen de tools/refranes/fuente.json (no del archivo generado): lo que se ve tiene que ser lo que dice la fuente.
//   · pestaña 🧩 Refranes: la tarjeta de los chengyu sigue sola en #refranes-list y la de frases largas («谚语», 諺語 con 繁) está en #refranes-largas-list,
//     con «🏮 · Frases largas · refranes · 6 temas · 47 frases»; «🎯 Practicar las frases largas» deja «Elegiste…» en Refranes con sus 47 tarjetas y «▶ Ir a Repasar» lleva a Repasar
//   · lector: 6 bloques (uno por tema, con su título), una ficha por frase, cerradas al abrir; las frases en simplificado o tradicional según la escritura
//   · Repasar: en chino el hueco es la frase entera (con o sin la coma, en simplificado o tradicional); en español, hueco_es y sus alternativas; el módulo no aparece en la lista de Clásicos
//   · sin desborde a 320 px en los 3 temas visuales; sin errores JS
const fs = require('fs'), path = require('path');
const { chromium, LAUNCH, APP_URL } = require('./lib/env');
const K = 'Clasicos-Refranes';
const F = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tools', 'refranes', 'fuente.json'), 'utf8'));
const E = F.entradas;
const TEMAS = F.temas;
(async () => {
    const b = await chromium.launch({ ...LAUNCH });
    let fails = 0, n = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.log('FAIL ' + m); } };
    async function pagina({ th = 'light', sc = '', w = 360 } = {}) {
        const ctx = await b.newContext({ viewport: { width: w, height: 800 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
        await ctx.addInitScript(([th, sc]) => { localStorage.setItem('ac_onboarding_done_v2', '1'); localStorage.setItem('ac_seen_modsheet', '1'); localStorage.setItem('theme', th); if (sc) localStorage.setItem('ac_script_hsk', sc); }, [th, sc]);
        const p = await ctx.newPage(); const errs = [];
        p.on('pageerror', e => errs.push(e.message));
        await p.route(/\/api\/tts/, (route) => route.fulfill({ status: 503, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' }, body: '{"error":"prueba"}' }));
        await p.goto(APP_URL); await p.waitForTimeout(1200);
        await p.evaluate(() => showView('aprender')); await p.click('#tab-refranes'); await p.waitForTimeout(300);
        return { ctx, p, errs };
    }

    ok(E.length === 47 && TEMAS.length === 6, 'la fuente tiene 47 frases en 6 temas');

    // 1) la pestaña y la elección
    for (const [sc, zh] of [['', '谚语'], ['trad', '諺語']]) {
        const { ctx, p, errs } = await pagina({ sc });
        const r = await p.evaluate((K) => {
            const card = (sel) => [...document.querySelectorAll(sel + ' .cr-card')].map(c => ({ mod: c.dataset.mod, vis: c.offsetParent !== null, emoji: c.querySelector('.cr-emoji').textContent, zh: c.querySelector('.cr-zh').textContent, es: c.querySelector('.cr-es').textContent, badge: c.querySelector('.cr-badge').textContent, meta: c.querySelector('.cr-meta').textContent }));
            return { cy: card('#refranes-list'), lg: card('#refranes-largas-list'), cls: [...document.querySelectorAll('#cread-list .cr-card')].map(c => c.dataset.mod), soon: !!document.getElementById('refranes-largas') };
        }, K);
        const tag = sc || 'sin elegir';
        ok(r.cy.length === 1 && r.cy[0].mod === 'Clasicos-Chengyu', tag + ': #refranes-list sigue con la tarjeta de los chengyu sola ' + JSON.stringify(r.cy.map(x => x.mod)));
        const c = r.lg[0];
        ok(r.lg.length === 1 && c.mod === K && c.vis && c.emoji === '🏮' && c.zh === zh && c.es === 'Frases largas' && c.badge === 'refranes' && c.meta === '6 temas · 47 frases', tag + ': tarjeta 🏮 «' + zh + '» · Frases largas · «6 temas · 47 frases» ' + JSON.stringify(c));
        ok(!r.cls.includes(K), tag + ': las frases largas no están en la lista de Clásicos');
        ok(!r.soon, tag + ': ya no está el aviso «Próximamente»');
        if (!sc) {
            await p.click('#panel-refranes .refr-practice[data-module="' + K + '"]'); await p.waitForTimeout(600);
            const st = await p.evaluate(() => ({ mod: state.activeModule, box: !document.getElementById('refranes-choice').classList.contains('hidden'), lbl: document.querySelector('#refranes-choice .choice-label').textContent, view: !document.getElementById('view-aprender').classList.contains('hidden'), n: getFiltered().length }));
            ok(st.mod === K && st.box && /Frases largas/.test(st.lbl) && st.view && st.n === E.length, '«🎯 Practicar las frases largas»: queda «Elegiste: …» en Refranes, sin saltar, con ' + E.length + ' tarjetas ' + JSON.stringify(st));
            await p.click('#refranes-choice .choice-go'); await p.waitForTimeout(500);
            ok(await p.evaluate(() => !document.getElementById('view-hoy').classList.contains('hidden')), '«▶ Ir a Repasar» lleva a Repasar');
            ok(await p.evaluate(() => document.querySelector('#mod-btn .mb-flag').textContent) === '🧩', 'el botón del módulo en Repasar lleva 🧩');
        }
        ok(!errs.length, tag + ': sin errores JS ' + errs.join('/'));
        await ctx.close();
    }

    // 2) Repasar: la práctica de huecos, en español (cn-es) y en chino (es-cn); la puntuación china no cuenta
    const EP = E.slice().sort((a, b) => a.id < b.id ? -1 : 1);
    for (const mode of ['cn-es', 'es-cn']) {
        const { ctx, p, errs } = await pagina();
        await p.evaluate((m) => setMode(m), mode); await p.waitForTimeout(800);
        await p.evaluate((K) => setModule(K), K); await p.waitForTimeout(900);
        const ids = await p.evaluate(() => getFiltered().map(s => s.id));
        ok(JSON.stringify(ids) === JSON.stringify(EP.map(e => e.id)), mode + ': ' + EP.length + ' tarjetas del módulo, en orden de id');
        const resp = (id, txt) => p.evaluate(([id, txt]) => { const f = getFiltered(); state.currentIndex = f.findIndex(s => s.id === id); renderCurrentSentence();
            const shown = document.getElementById('sentence-text').textContent;
            document.getElementById('answer-input').value = txt; checkAnswer(); return { shown, res: state.lastResult }; }, [id, txt]);
        for (const e of EP) {
            if (mode === 'cn-es') {
                let r = await resp(e.id, e.hueco_es);
                ok(r.res === 'correct' && r.shown.includes('___') && !r.shown.toLowerCase().includes(e.hueco_es.toLowerCase()), 'es · ' + e.zh + ': el hueco es «' + e.hueco_es + '» y se acepta (' + r.res + ') · «' + r.shown + '»');
                for (const a of e.alternativas_es) { r = await resp(e.id, a); ok(r.res === 'correct', 'es · ' + e.zh + ': se acepta la alternativa «' + a + '» (' + r.res + ')'); }
            } else {
                let r = await resp(e.id, e.zh);
                ok(r.res === 'correct' && r.shown.includes('___') && !r.shown.includes(e.zh), 'zh · ' + e.zh + ': el hueco es la frase entera y se acepta (' + r.res + ') · «' + r.shown + '»');
                r = await resp(e.id, e.zhT); ok(r.res === 'correct', 'zh · ' + e.zh + ': y en tradicional (' + r.res + ')');
                r = await resp(e.id, e.zh.replace(/[，。；！？、]/g, '')); ok(r.res === 'correct', 'zh · ' + e.zh + ': y sin la coma (' + r.res + ')');
            }
            await resp(e.id, 'xyzzy'); const w = await p.evaluate(() => { document.getElementById('answer-input').value = 'xyzzy'; checkAnswer(); return state.lastResult; });
            ok(w === 'wrong', mode + ' · ' + e.zh + ': una respuesta cualquiera no vale (' + w + ')');
        }
        ok(!errs.length, mode + ': sin errores JS ' + errs.join('/'));
        await ctx.close();
    }

    // 3) el lector, por tema visual, escritura y bloque
    for (const [th, sc, w] of [['light', '', 320], ['dark', 'simp', 320], ['paper', 'trad', 320]]) for (let bi = 0; bi < 6; bi++) {
        const { ctx, p, errs } = await pagina({ th, sc, w });
        const tag = th + '/' + (sc || 'sin elegir') + '/' + w + '/tema ' + (bi + 1);
        const trad = sc === 'trad';
        await p.click('#refranes-largas-list .cr-card[data-mod="' + K + '"]'); await p.waitForTimeout(400);
        if (bi > 0) { await p.click('#cr-chips .cr-chip[data-b="' + bi + '"]'); await p.waitForTimeout(250); }
        const Eb = E.filter(e => e.tema === bi + 1);
        const r = await p.evaluate(() => {
            const body = document.getElementById('cr-body');
            const items = [...body.querySelectorAll('.cr-chengyu')];
            return {
                n: items.length, fichas: body.querySelectorAll('.cr-ficha').length, abiertas: [...body.querySelectorAll('.cr-ficha')].filter(d => d.open).length,
                zh: items.map(i => i.querySelector('.lq-line > .lq-line-zh').textContent),
                chips: [...body.querySelectorAll('.cr-chip')].map(c => c.textContent), prog: document.getElementById('cr-progress-num').textContent,
                titulo: body.querySelector('.lq-story-zh').textContent,
                desb: document.documentElement.scrollWidth > innerWidth + 1
            };
        });
        ok(Eb.length > 0 && r.n === Eb.length && r.fichas === Eb.length && r.abiertas === 0, tag + ': ' + Eb.length + ' frases, una ficha cerrada por frase ' + JSON.stringify([r.n, r.fichas, r.abiertas]));
        ok(JSON.stringify(r.zh) === JSON.stringify(Eb.map(e => trad ? e.zhT : e.zh)), tag + ': las frases en ' + (trad ? 'tradicional' : 'simplificado') + ', en el orden de la fuente');
        ok(r.chips.length === 6 && r.prog === (bi + 1) + '/6', tag + ': 6 bloques, progreso ' + r.prog);
        ok(r.titulo === (trad ? '諺語' : '谚语'), tag + ': cabecera «' + r.titulo + '»');
        await p.evaluate(() => document.querySelectorAll('.cr-ficha').forEach(d => { d.open = true; })); await p.waitForTimeout(150);
        const desb = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
        ok(!r.desb && !desb, tag + ': sin desborde horizontal, con las fichas cerradas y abiertas');
        ok(!errs.length, tag + ': sin errores JS ' + errs.join('/'));
        await ctx.close();
    }

    await b.close();
    console.log('refranes-largas: ' + n + ' comprobaciones · ' + fails + ' fallas');
    process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
