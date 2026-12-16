// tests/redaccion.test.js — ✍️ Redacción (Practicar): redaccion.js + redaccion-consignas.js
//   a) la tarjeta en Practicar (es-cn), oculta en cn-es; abre el popup con las 8 consignas del lote 1
//   b) consigna con material (r1-03): consigna, largo, minutos, conectores que se marcan ✓ al usarlos, contador de 字
//   c) borrador: se guarda solo (ac_redaccion_v1), vuelve al reabrir y la lista lo muestra
//   d) reloj: ▶ / ⏸, pasado el tiempo sigue en «+m:ss» y avisa; el tiempo usado se guarda; ↺ lo reinicia
//   e) «Marcar como hecha», «Borrar» (con confirmación) y «Copiar para corregir» (consigna + texto)
//   f) guía de estructuras y frases; Escape y Atrás cierran; sin desborde horizontal a 320 px en los tres temas
//   g) 🔗 Conectores (conectores-items.js): botón en la lista, menú, tanda de 10 con hueco y 4 opciones (acierto y error,
//      hueco completado, oración entera con traducción, progreso en ac_conectores_v1), resultado con lo fallado, la
//      fallada sale en la tanda siguiente, ficha por grupos, Atrás vuelve paso a paso, sin desborde a 320 px
const { chromium, LAUNCH, APP_URL, shots } = require('./lib/env');
const OUT = shots('redaccion');
(async () => {
    const b = await chromium.launch({ ...LAUNCH });
    let fails = 0, n = 0;
    const ok = (c, m) => { n++; if (!c) { fails++; console.log('FAIL ' + m); } };
    async function page(w, th, opts) {
        const ctx = await b.newContext({ viewport: { width: w, height: 760 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
        await ctx.addInitScript((th) => {
            if (sessionStorage.getItem('_i')) return;
            sessionStorage.setItem('_i', '1');
            localStorage.setItem('ac_onboarding_done_v2', '1'); localStorage.setItem('ac_seen_modsheet', '1');
            localStorage.setItem('theme', th); localStorage.setItem('ac_view_v1', 'entrenar');
        }, th);
        const p = await ctx.newPage();
        if (opts && opts.clock) await p.clock.install();
        const errs = []; p.on('pageerror', e => errs.push(e.message));
        p.on('dialog', d => d.accept());
        await p.goto(APP_URL); await p.waitForTimeout(1300);
        return { ctx, p, errs };
    }
    const overflow = (p) => p.evaluate(() => {
        const pop = document.getElementById('red-body');
        const cut = [...pop.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > innerWidth + 0.5 && e.offsetParent !== null).map(e => (e.id || e.className) + ':' + e.textContent.slice(0, 20));
        return { pop: pop.scrollWidth > pop.clientWidth + 1, cut: cut.slice(0, 5) };
    });

    // ===== a–e en 360 px, claro
    {
        const { ctx, p, errs } = await page(360, 'light');
        const card = await p.evaluate(() => {
            const c = document.getElementById('btn-redaccion');
            return { vis: !!c && c.offsetParent !== null, inGrid: !!c && !!c.closest('.train-grid'), title: c && c.querySelector('.tc-title').textContent, aria: c && [c.getAttribute('aria-haspopup'), c.getAttribute('aria-controls')] };
        });
        ok(card.vis && card.inGrid && card.title === 'Redacción' && JSON.stringify(card.aria) === '["dialog","red-pop"]', 'a · tarjeta Redacción visible en Practicar ' + JSON.stringify(card));
        await p.click('#btn-redaccion'); await p.waitForTimeout(250);
        const L = await p.evaluate(() => ({
            open: !document.getElementById('red-pop').classList.contains('hidden'),
            items: [...document.querySelectorAll('#red-body .red-item')].map(x => x.dataset.id),
            num: document.getElementById('red-num').textContent,
            segs: document.querySelectorAll('#red-seg .lq-seg').length,
            focus: document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.id : null,
            overflow: document.body.style.overflow
        }));
        ok(L.open && L.items.join() === 'r1-01,r1-02,r1-03,r1-04,r1-05,r1-06,r1-07,r1-08', 'a · el popup lista las 8 consignas del lote 1 ' + JSON.stringify(L.items));
        ok(L.num === '0/8' && L.segs === 8 && L.focus === 'r1-01' && L.overflow === 'hidden', 'a · cabecera 0/8, 8 segmentos, foco en la primera, fondo sin scroll ' + JSON.stringify(L));

        // b) consigna con material
        await p.click('.red-item[data-id="r1-03"]'); await p.waitForTimeout(200);
        const I = await p.evaluate(() => ({
            st: RedaccionDebug.state(), num: document.getElementById('red-num').textContent,
            mat: (document.querySelector('#red-body .red-material') || {}).textContent || '',
            zh: document.querySelector('#red-body .red-zh').textContent,
            meta: document.querySelector('#red-body .red-meta').textContent,
            cons: [...document.querySelectorAll('#red-body .red-con')].map(x => x.textContent),
            clock: document.getElementById('red-clock').textContent,
            count: document.getElementById('red-count').textContent
        }));
        ok(I.st.view === 'item' && I.st.id === 'r1-03' && I.num === '3/8', 'b · abre la consigna 3 ' + JSON.stringify(I.st));
        ok(/马丁/.test(I.mat) && /三条教学建议/.test(I.zh) && /≈300 字/.test(I.meta) && /25 min/.test(I.meta), 'b · material, consigna, largo y minutos ' + JSON.stringify([I.mat.slice(0, 12), I.meta]));
        ok(I.cons.join('|') === '之所以…是因为|既然…就|从而' && I.clock === '25:00' && /^0 字 · meta ≈300 字$/.test(I.count), 'b · conectores, reloj 25:00 y contador en 0 ' + JSON.stringify([I.cons, I.clock, I.count]));
        const texto = '马丁之所以上课不说中文，是因为他怕说错。';
        await p.fill('#red-text', texto); await p.waitForTimeout(600);
        const C = await p.evaluate(() => ({
            count: document.getElementById('red-count').textContent, cls: document.getElementById('red-count').className,
            on: [...document.querySelectorAll('#red-body .red-con')].map(x => x.classList.contains('on')),
            db: JSON.parse(localStorage.getItem('ac_redaccion_v1') || '{}')
        }));
        ok(/^20 字 · meta ≈300 字 · te faltan unos 250$/.test(C.count) && /short/.test(C.cls), 'b · contador en vivo contra el largo ' + C.count);
        ok(JSON.stringify(C.on) === '[true,false,false]', 'b · el conector usado se marca ✓ ' + JSON.stringify(C.on));
        ok(C.db.v === 1 && C.db.d && C.db.d['r1-03'] && C.db.d['r1-03'].t === texto, 'c · el borrador se guarda solo en ac_redaccion_v1');

        // c) vuelve a la lista y reabre
        await p.click('#red-back'); await p.waitForTimeout(200);
        const st3 = await p.evaluate(() => ({ txt: document.querySelector('.red-item[data-id="r1-03"] .red-st').textContent, focus: document.activeElement.dataset.id, seg: document.querySelectorAll('#red-seg .lq-seg.red-draft').length }));
        ok(st3.txt === 'Borrador · 20 字' && st3.focus === 'r1-03' && st3.seg === 1, 'c · la lista muestra el borrador y vuelve el foco a la consigna ' + JSON.stringify(st3));
        await p.click('.red-item[data-id="r1-03"]'); await p.waitForTimeout(200);
        ok(await p.inputValue('#red-text') === texto, 'c · el texto vuelve al reabrir la consigna');

        // e) hecha, copiar
        await p.click('#red-done'); await p.waitForTimeout(100);
        const D = await p.evaluate(() => ({ b: document.getElementById('red-done').textContent, pr: document.getElementById('red-done').getAttribute('aria-pressed'), ok: JSON.parse(localStorage.getItem('ac_redaccion_v1')).d['r1-03'].ok, seg: document.querySelectorAll('#red-seg .lq-seg.ok').length }));
        ok(D.ok === true && D.pr === 'true' && /Desmarcar/.test(D.b) && D.seg === 1, 'e · marcar como hecha ' + JSON.stringify(D));
        const cp = await p.evaluate(() => RedaccionDebug.copy());
        ok(/^【材料分析题】300字左右，25分钟/.test(cp) && /材料：二年级学生马丁/.test(cp) && /题目：请分析原因/.test(cp) && /要求使用：之所以…是因为、既然…就、从而/.test(cp) && /我的回答（20字，用时0:00）：\n马丁之所以/.test(cp), 'e · «Copiar para corregir» arma la consigna y el texto ' + JSON.stringify(cp.slice(0, 80)));
        await p.click('#red-back'); await p.waitForTimeout(150);
        const H = await p.evaluate(() => ({ num: document.getElementById('red-num').textContent, st: document.querySelector('.red-item[data-id="r1-03"] .red-st').textContent }));
        ok(H.num === '1/8' && H.st === '✅ Hecha', 'e · la lista cuenta 1/8 hechas ' + JSON.stringify(H));
        // borrar (el diálogo se acepta)
        await p.click('.red-item[data-id="r1-03"]'); await p.waitForTimeout(150);
        await p.click('#red-del'); await p.waitForTimeout(200);
        const X = await p.evaluate(() => ({ val: document.getElementById('red-text').value, db: (JSON.parse(localStorage.getItem('ac_redaccion_v1') || '{}').d || {})['r1-03'] || null }));
        ok(X.val === '' && X.db === null, 'e · «Borrar» deja la consigna vacía y sin borrador ' + JSON.stringify(X));
        await p.waitForTimeout(600);
        ok(((JSON.parse(await p.evaluate(() => localStorage.getItem('ac_redaccion_v1') || '{}')).d || {})['r1-03']) === undefined, 'e · el borrado no revive con un guardado tardío');

        // f) guía, Escape, Atrás
        await p.click('#red-back'); await p.click('#red-guia'); await p.waitForTimeout(150);
        const G = await p.evaluate(() => ({ e: document.querySelectorAll('#red-body .red-estr-box').length, f: document.querySelectorAll('#red-body .red-frase').length, txt: document.getElementById('red-body').textContent }));
        ok(G.e === 2 && G.f === 12 && /教学目标/.test(G.txt) && /综上所述/.test(G.txt), 'f · guía con 2 estructuras y 12 frases ' + JSON.stringify([G.e, G.f]));
        await p.keyboard.press('Escape'); await p.waitForTimeout(200);
        const E = await p.evaluate(() => ({ closed: document.getElementById('red-pop').classList.contains('hidden'), focus: document.activeElement && document.activeElement.id, overflow: document.body.style.overflow }));
        ok(E.closed && E.focus === 'btn-redaccion' && E.overflow === '', 'f · Escape cierra y devuelve el foco a la tarjeta ' + JSON.stringify(E));
        await p.click('#btn-redaccion'); await p.waitForTimeout(400);
        await p.goBack().catch(() => {}); await p.waitForTimeout(500);
        ok(await p.evaluate(() => document.getElementById('red-pop').classList.contains('hidden') && true), 'f · Atrás cierra el popup');
        ok(p.url().includes('index.html'), 'f · Atrás no sale de la app ' + p.url());
        ok(errs.length === 0, 'a–f sin errores de la página ' + errs);
        await ctx.close();
    }

    // ===== d) reloj con el tiempo simulado
    {
        const { ctx, p, errs } = await page(360, 'light', { clock: true });
        await p.evaluate(() => { RedaccionDebug.open(); RedaccionDebug.item('r1-01'); });
        await p.click('#red-tgo'); await p.clock.runFor(1000);
        ok(await p.evaluate(() => RedaccionDebug.state().running && document.getElementById('red-tgo').textContent === '⏸ Pausa'), 'd · ▶ arranca el reloj');
        await p.clock.runFor(16 * 60 * 1000); await p.waitForTimeout(50);
        const R = await p.evaluate(() => ({ c: document.getElementById('red-clock').textContent, over: document.getElementById('red-clock').classList.contains('over'), msg: document.getElementById('red-tmsg').textContent }));
        ok(/^\+1:0\d$/.test(R.c) && R.over && /Se terminó el tiempo/.test(R.msg), 'd · pasado el tiempo sigue en «+m:ss» y avisa ' + JSON.stringify(R));
        await p.click('#red-tgo');
        const P = await p.evaluate(() => ({ st: RedaccionDebug.state(), go: document.getElementById('red-tgo').textContent, db: JSON.parse(localStorage.getItem('ac_redaccion_v1') || '{}') }));
        ok(!P.st.running && P.go === '▶ Seguir' && P.db.d && P.db.d['r1-01'] && P.db.d['r1-01'].s >= 960, 'd · ⏸ pausa y guarda el tiempo usado ' + JSON.stringify(P.db));
        await p.click('#red-treset');
        const Z = await p.evaluate(() => ({ c: document.getElementById('red-clock').textContent, go: document.getElementById('red-tgo').textContent, db: (JSON.parse(localStorage.getItem('ac_redaccion_v1') || '{}').d || {})['r1-01'] || null }));
        ok(Z.c === '15:00' && Z.go === '▶ Empezar' && Z.db === null, 'd · ↺ vuelve a 15:00 ' + JSON.stringify(Z));
        ok(errs.length === 0, 'd sin errores ' + errs);
        await ctx.close();
    }

    // ===== 320 px en los tres temas: lista y consigna larga sin desborde
    for (const th of ['light', 'dark', 'paper']) {
        const { ctx, p, errs } = await page(320, th);
        await p.click('#btn-redaccion'); await p.waitForTimeout(250);
        let o = await overflow(p);
        ok(!o.pop && !o.cut.length, '320/' + th + ' lista sin desborde ' + JSON.stringify(o));
        await p.screenshot({ path: OUT + 'lista-320-' + th + '.png' });
        for (const id of ['r1-05', 'r1-07']) {
            await p.evaluate((id) => RedaccionDebug.item(id), id); await p.waitForTimeout(150);
            o = await overflow(p);
            ok(!o.pop && !o.cut.length, '320/' + th + ' consigna ' + id + ' sin desborde ' + JSON.stringify(o));
        }
        await p.screenshot({ path: OUT + 'consigna-320-' + th + '.png' });
        ok(errs.length === 0, '320/' + th + ' sin errores ' + errs);
        await ctx.close();
    }

    // ===== g) 🔗 conectores, 360 px claro y 320 px en los tres temas
    {
        const { ctx, p, errs } = await page(360, 'light');
        await p.click('#btn-redaccion'); await p.waitForTimeout(250);
        ok(await p.evaluate(() => !!document.getElementById('red-conectores')), 'g · la lista ofrece 🔗 Conectores');
        await p.click('#red-conectores'); await p.waitForTimeout(150);
        const M = await p.evaluate(() => ({
            v: RedaccionDebug.conState().view, go: !!document.getElementById('red-cgo'), fi: !!document.getElementById('red-cficha'),
            stats: document.getElementById('red-cstats').textContent, focus: document.activeElement && document.activeElement.id
        }));
        ok(M.v === 'con' && M.go && M.fi && /0\/\d+ oraciones/.test(M.stats) && M.focus === 'red-cgo', 'g · menú de conectores ' + JSON.stringify(M));
        await p.click('#red-cgo'); await p.waitForTimeout(150);
        const Q0 = await p.evaluate(() => ({
            st: RedaccionDebug.conState(), num: document.getElementById('red-num').textContent,
            segs: document.querySelectorAll('#red-seg .lq-seg').length, opts: document.querySelectorAll('#red-body .red-copt').length,
            blank: document.getElementById('red-cblank').textContent
        }));
        ok(Q0.st.view === 'cq' && Q0.st.ids.length === 10 && Q0.num === '1/10' && Q0.segs === 10 && Q0.opts === 4 && Q0.blank === '？', 'g · tanda de 10, la primera con 4 opciones ' + JSON.stringify(Q0));
        // primera: la correcta; segunda: una equivocada
        const right = await p.evaluate(() => { const id = RedaccionDebug.conState().ids[0]; return CONECTORES.items.find(i => i.id === id).ok; });
        await p.click('#red-body .red-copt[data-o="' + right + '"]'); await p.waitForTimeout(120);
        const A1 = await p.evaluate(() => ({
            st: RedaccionDebug.conState(), blank: document.getElementById('red-cblank').className + '|' + document.getElementById('red-cblank').textContent,
            ok: document.querySelectorAll('#red-body .red-copt.is-right').length, dis: [...document.querySelectorAll('#red-body .red-copt')].every(b => b.disabled),
            fb: document.getElementById('red-cfb').textContent, next: document.activeElement && document.activeElement.id,
            db: JSON.parse(localStorage.getItem('ac_conectores_v1') || 'null')
        }));
        ok(A1.st.res[0] === 1 && /fill-ok/.test(A1.blank) && A1.blank.endsWith('|' + right) && A1.ok === 1 && A1.dis && /Correcto/.test(A1.fb) && A1.next === 'red-cnext', 'g · acierto: hueco completado, opciones bloqueadas, foco en Siguiente ' + JSON.stringify(A1).slice(0, 300));
        ok(A1.db && A1.db.d && A1.db.d[A1.st.ids[0]] && A1.db.d[A1.st.ids[0]].n === 1 && A1.db.d[A1.st.ids[0]].w === 0, 'g · el acierto queda en ac_conectores_v1');
        await p.click('#red-cnext'); await p.waitForTimeout(120);
        const wrongId = await p.evaluate(() => RedaccionDebug.conState().ids[1]);
        const wrong = await p.evaluate((id) => { const it = CONECTORES.items.find(i => i.id === id); return it.opts.find(o => o !== it.ok); }, wrongId);
        await p.click('#red-body .red-copt[data-o="' + wrong + '"]'); await p.waitForTimeout(120);
        const A2 = await p.evaluate(() => ({
            st: RedaccionDebug.conState(), bad: document.querySelectorAll('#red-body .red-copt.is-wrong').length, right: document.querySelectorAll('#red-body .red-copt.is-right').length,
            fbad: document.getElementById('red-cblank').classList.contains('fill-bad'), es: (document.querySelector('#red-cfb .es') || {}).textContent || '',
            num: document.getElementById('red-num').textContent, segs: [...document.querySelectorAll('#red-seg .lq-seg')].slice(0, 2).map(x => x.className)
        }));
        ok(A2.st.res[1] === 0 && A2.bad === 1 && A2.right === 1 && A2.fbad && A2.es.length > 5 && A2.num === '2/10', 'g · error: marca la elegida y la correcta, muestra la traducción ' + JSON.stringify(A2));
        ok(/ok/.test(A2.segs[0]) && /bad/.test(A2.segs[1]), 'g · los segmentos muestran acierto y error ' + JSON.stringify(A2.segs));
        // el resto (3.ª a 10.ª), contestadas con la correcta; el último «Siguiente» es «Ver resultado»
        for (let k = 2; k < 10; k++) {
            await p.click('#red-cnext'); await p.waitForTimeout(60);
            await p.evaluate(() => { const s = RedaccionDebug.conState(); const it = CONECTORES.items.find(i => i.id === s.ids[s.idx]); RedaccionDebug.conAnswer(it.ok); });
        }
        ok(await p.evaluate(() => /resultado/.test(document.getElementById('red-cnext').textContent)), 'g · en la última, el botón dice «Ver resultado»');
        await p.click('#red-cnext'); await p.waitForTimeout(100);
        const R = await p.evaluate(() => ({
            v: RedaccionDebug.conState().view, num: document.getElementById('red-num').textContent,
            score: document.getElementById('red-cscore').textContent, wrong: document.querySelectorAll('#red-body .red-cwrong li').length
        }));
        ok(R.v === 'cres' && R.num === '9/10' && R.score === '9/10' && R.wrong === 1, 'g · resultado 9/10 con la fallada para repasar ' + JSON.stringify(R));
        await p.screenshot({ path: OUT + 'conectores-resultado-360.png' });
        await p.click('#red-cgo'); await p.waitForTimeout(120);
        ok(await p.evaluate((id) => RedaccionDebug.conState().ids.indexOf(id) > -1, wrongId), 'g · la fallada vuelve en la tanda siguiente');
        // Atrás de a un paso: tanda → menú → lista
        await p.click('#red-cback'); await p.waitForTimeout(100);
        const back1 = await p.evaluate(() => ({ v: RedaccionDebug.conState().view, rep: (document.querySelector('#red-cstats .red-crep') || {}).textContent || '' }));
        ok(back1.v === 'con' && /1 para repasar/.test(back1.rep), 'g · ‹ Conectores vuelve al menú, que cuenta 1 para repasar ' + JSON.stringify(back1));
        await p.click('#red-cficha'); await p.waitForTimeout(120);
        const F = await p.evaluate(() => ({ n: CONECTORES.fichas.length, v: RedaccionDebug.conState().view, boxes: document.querySelectorAll('#red-body .red-ficha').length, secs: document.querySelectorAll('#red-body h3.ex-sec').length }));
        ok(F.v === 'cficha' && F.boxes === F.n && F.secs >= 8, 'g · la ficha muestra todos los conectores por grupo ' + JSON.stringify(F));
        await p.click('#red-cback'); await p.waitForTimeout(100);
        ok(await p.evaluate(() => RedaccionDebug.conState().view === 'con' && document.activeElement && document.activeElement.id === 'red-cficha'), 'g · desde la ficha vuelve al menú con foco en la ficha');
        await p.click('#red-back'); await p.waitForTimeout(100);
        ok(await p.evaluate(() => RedaccionDebug.conState().view === 'list' && document.activeElement && document.activeElement.id === 'red-conectores'), 'g · ‹ Consignas vuelve a la lista con foco en Conectores');
        await p.keyboard.press('Escape'); await p.waitForTimeout(150);
        ok(await p.evaluate(() => document.getElementById('red-pop').classList.contains('hidden')), 'g · Escape cierra');
        ok(errs.length === 0, 'g · sin errores ' + errs);
        await ctx.close();
    }
    for (const th of ['light', 'dark', 'paper']) {
        const { ctx, p, errs } = await page(320, th);
        await p.click('#btn-redaccion'); await p.waitForTimeout(250);
        await p.evaluate(() => RedaccionDebug.con()); await p.waitForTimeout(100);
        let o = await overflow(p);
        ok(!o.pop && !o.cut.length, '320/' + th + ' menú de conectores sin desborde ' + JSON.stringify(o));
        await p.evaluate(() => { RedaccionDebug.conGo(); const s = RedaccionDebug.conState(); const it = CONECTORES.items.find(i => i.id === s.ids[0]); RedaccionDebug.conAnswer(it.opts.find(x => x !== it.ok)); });
        await p.waitForTimeout(120);
        o = await overflow(p);
        ok(!o.pop && !o.cut.length, '320/' + th + ' oración respondida sin desborde ' + JSON.stringify(o));
        await p.screenshot({ path: OUT + 'conectores-320-' + th + '.png' });
        await p.evaluate(() => RedaccionDebug.conFicha()); await p.waitForTimeout(100);
        o = await overflow(p);
        ok(!o.pop && !o.cut.length, '320/' + th + ' ficha sin desborde ' + JSON.stringify(o));
        ok(errs.length === 0, '320/' + th + ' conectores sin errores ' + errs);
        await ctx.close();
    }

    // ===== aprendo español: la tarjeta no se ofrece
    {
        const { ctx, p, errs } = await page(360, 'light');
        await p.evaluate(() => setMode('cn-es')); await p.waitForTimeout(800);
        ok(await p.evaluate(() => document.getElementById('btn-redaccion').offsetParent === null), 'cn-es · la tarjeta Redacción está oculta');
        await p.evaluate(() => setMode('es-cn')); await p.waitForTimeout(700);
        ok(await p.evaluate(() => document.getElementById('btn-redaccion').offsetParent !== null), 'es-cn · al volver, la tarjeta reaparece');
        ok(errs.length === 0, 'cn-es sin errores ' + errs);
        await ctx.close();
    }

    console.log(`comprobaciones ${n} · FAILS ${fails}`);
    await b.close();
})();
