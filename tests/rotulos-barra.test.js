// Rótulos de la barra inferior: Aprender · Repasar (antes Hoy) · Practicar (antes Entrenar) · Ajustes con ⚙️ (antes Yo con 🙂).
// En los DOS modos (es-cn y cn-es: 学习 / 复习 / 练习 / 设置). Se comprueba:
//   · los textos y los íconos de la barra (⚙️ en la 4.ª; los íconos siguen siendo aria-hidden)
//   · los id (nav-aprender, nav-hoy, nav-entrenar, nav-yo), los data-view, aria-controls, role y la clave ac_view_v1 NO cambiaron: solo cambió el texto
//   · el nombre accesible de cada botón es su texto visible (sin aria-label que lo duplique)
//   · los textos derivados: títulos de vista, subtítulo de Ajustes, h2 oculto de Repasar, avisos «Ir a Repasar» / «去“复习”», «Lector (Practicar)», intro de 成语
//   · la guía en sus TRES paquetes (es, zh simplificado, zh tradicional: 設定 y no 設置), y que lo que significa «hoy» (今天) NO se tocó
//   · DESBORDE de la barra (nav, último botón y texto dentro de su celda) con letra agrandada (escalas del 100 al 200 % de 5 en 5) y dos tipografías (la del sistema y una más ancha). CRITERIO ABSOLUTO (decisión de Ulises, 2026-12-01: no se toca la letra ni el relleno de la barra):
//       - a 360 px los rótulos nuevos no rompen hasta el 150 % (tipografía del sistema y más ancha)
//       - a 320 px no rompen hasta el 130 % (en ambas)
//       - los rótulos en chino (2 caracteres) no rompen hasta el 200 %
//       - una comprobación MARCADA «[documenta]» deja escrito el punto de quiebre medido frente al de los rótulos de hoy (Hoy / Entrenar / Yo) y NO falla
//   Los números de la medición salen en el mensaje de cada comprobación. La tipografía real del teléfono y el tamaño de letra de Android NO se prueban acá (docs/prueba-celular.md).
const { chromium, LAUNCH, APP_URL } = require('./lib/env');
let n = 0, fails = 0;
const ok = (c, m) => { n++; console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const sinVs = (s) => String(s).replace(/️/g, '');

const ESPERADO = {
    'es-cn': { etq: ['Aprender', 'Repasar', 'Practicar', 'Ajustes'], viejas: ['Hoy', 'Entrenar', 'Yo'], vistaEntrenar: 'Practicar', vistaYo: 'Ajustes', sub: 'Ajustes, progreso y palabras guardadas.', h2: 'Repasar' },
    'cn-es': { etq: ['学习', '复习', '练习', '设置'], viejas: ['今天', '训练', '我'], vistaEntrenar: '练习', vistaYo: '设置', sub: '设置、进度和已学词语。', h2: '复习' }
};
const IDS = ['nav-aprender', 'nav-hoy', 'nav-entrenar', 'nav-yo'], VISTAS = ['aprender', 'hoy', 'entrenar', 'yo'], ICONOS = ['📚', '🀄', '🎯', '⚙'];

(async () => {
    const b = await chromium.launch(LAUNCH);
    async function abrir(modo, ancho) {
        const ctx = await b.newContext({ viewport: { width: ancho || 360, height: 740 }, serviceWorkers: 'block' });
        await ctx.addInitScript(() => { if (!sessionStorage.getItem('_i')) { sessionStorage.setItem('_i', '1'); localStorage.setItem('ac_onboarding_done_v2', '1'); localStorage.setItem('ac_seen_modsheet', '1'); } });
        const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
        await p.goto(APP_URL, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1200);
        if (modo === 'cn-es') { await p.evaluate(() => setMode('cn-es')); await p.waitForTimeout(700); }
        return { ctx, p, errs };
    }

    // ───────── barra, vistas y avisos, en los dos modos ─────────
    for (const modo of ['es-cn', 'cn-es']) {
        const E = ESPERADO[modo], { ctx, p, errs } = await abrir(modo);
        const r = await p.evaluate(() => {
            const bs = [...document.querySelectorAll('#app-nav .nav-btn')];
            const hint = [...document.querySelectorAll('.aprender-hoy-hint')].map((x) => x.textContent.trim());
            const go = [...document.querySelectorAll('.choice-go')].map((x) => x.textContent.trim());
            const vt = (id) => { const e = document.querySelector('#' + id + ' .view-title'); return e ? e.textContent.trim() : null; };
            const h2 = document.querySelector('#view-hoy h2.sr-only');
            return { n: bs.length, etq: bs.map((x) => x.querySelector('.nav-txt').textContent.trim()), ids: bs.map((x) => x.id), vistas: bs.map((x) => x.dataset.view), ctl: bs.map((x) => x.getAttribute('aria-controls')),
                roles: bs.map((x) => x.getAttribute('role')), ico: bs.map((x) => x.querySelector('.nav-ico').textContent), icoOculto: bs.map((x) => x.querySelector('.nav-ico').getAttribute('aria-hidden')), aria: bs.map((x) => x.hasAttribute('aria-label')),
                hint, go, vEntrenar: vt('view-entrenar'), vYo: vt('view-yo'), sub: (document.querySelector('[data-i18n="viewYoSub"]') || {}).textContent, h2: h2 ? h2.textContent.trim() : null, h2i18n: h2 ? h2.getAttribute('data-i18n') : null,
                barra: document.getElementById('app-nav').innerText.replace(/\s+/g, ' ') };
        });
        ok(r.n === 4 && JSON.stringify(r.etq) === JSON.stringify(E.etq), '[' + modo + '] los 4 rótulos de la barra: ' + E.etq.join(' · ') + ' (hay: ' + r.etq.join(' · ') + ')');
        ok(E.viejas.every((v) => !r.barra.includes(v)), '[' + modo + '] la barra ya no dice ' + E.viejas.join(' / '));
        ok(JSON.stringify(r.ids) === JSON.stringify(IDS) && JSON.stringify(r.vistas) === JSON.stringify(VISTAS) && JSON.stringify(r.ctl) === JSON.stringify(VISTAS.map((v) => 'view-' + v)) && r.roles.every((x) => x === 'tab'),
            '[' + modo + '] id, data-view, aria-controls y role de la barra SIN cambios (' + r.ids.join(',') + ')');
        ok(JSON.stringify(r.ico.map(sinVs)) === JSON.stringify(ICONOS), '[' + modo + '] íconos 📚 🀄 🎯 ⚙️ (la 4.ª ya no es 🙂): ' + r.ico.join(' '));
        ok(r.icoOculto.every((x) => x === 'true') && r.aria.every((x) => x === false), '[' + modo + '] los íconos siguen aria-hidden y ningún botón lleva aria-label (el nombre accesible es el texto visible)');
        for (let i = 0; i < 4; i++) {
            const c = await p.getByRole('tab', { name: E.etq[i], exact: true }).count();
            if (c !== 1) ok(false, '[' + modo + '] nombre accesible «' + E.etq[i] + '»: ' + c + ' botones');
        }
        ok(true, '[' + modo + '] cada botón de la barra tiene como nombre accesible su texto (Playwright getByRole)');
        ok(r.vEntrenar === E.vistaEntrenar && r.vYo === E.vistaYo && r.sub === E.sub, '[' + modo + '] títulos de vista «' + r.vEntrenar + '» / «' + r.vYo + '» y subtítulo de Ajustes «' + r.sub + '»');
        ok(r.h2 === E.h2 && r.h2i18n === 'navHoy', '[' + modo + '] el h2 oculto de la vista Repasar dice «' + r.h2 + '» y sigue el idioma (data-i18n=navHoy)');
        // v279: Diaria pasó a Lecciones (tarjetas 💬 Situación): queda solo el aviso de Clásicos
        const hintOk = modo === 'es-cn' ? r.hint.length === 1 && r.hint.every((t) => t.includes('Ir a Repasar') && !t.includes('Hoy')) : r.hint.length === 1 && r.hint.every((t) => t.includes('再点 ▶ 去“复习”') && !t.includes('今天'));
        ok(hintOk, '[' + modo + '] aviso de Clásicos: ' + JSON.stringify(r.hint));
        // (la caja de elección que no está a la vista conserva el texto fijo de index.html hasta que se elige algo: se repinta entonces con uiT('choiceGo'); por eso se acepta cualquiera de los dos nuevos y ningún texto viejo)
        const NUEVO = ['▶ Ir a Repasar', '▶ 去“复习”'];
        const goOk = r.go.length >= 2 && r.go.every((t) => NUEVO.includes(t)) && r.go.some((t) => t === (modo === 'es-cn' ? NUEVO[0] : NUEVO[1]));
        ok(goOk, '[' + modo + '] botones «▶ Ir a Repasar» / «▶ 去“复习”» (sin «Practicar en Hoy» ni «去“今天”练习»): ' + JSON.stringify(r.go));
        // navegar: cada botón muestra su vista y guarda la MISMA clave de siempre
        for (let i = 0; i < 4; i++) {
            await p.click('#' + IDS[i]); await p.waitForTimeout(150);
            const s = await p.evaluate((v) => ({ vis: !document.getElementById('view-' + v).classList.contains('hidden'), sel: document.querySelector('#nav-' + (v === 'aprender' ? 'aprender' : v === 'hoy' ? 'hoy' : v === 'entrenar' ? 'entrenar' : 'yo')).getAttribute('aria-selected'), guardado: localStorage.getItem('ac_view_v1') }), VISTAS[i]);
            ok(s.vis && s.sel === 'true' && s.guardado === VISTAS[i], '[' + modo + '] tocar «' + E.etq[i] + '» abre view-' + VISTAS[i] + ' y guarda ac_view_v1=' + s.guardado);
        }
        ok(errs.length === 0, '[' + modo + '] sin errores JS ' + errs.join('|'));
        await ctx.close();
    }

    // ───────── textos derivados que viven en otros archivos ─────────
    {
        const { ctx, p } = await abrir('es-cn');
        const t = await p.evaluate(async () => {
            const get = async (f) => (await (await fetch(f, { cache: 'no-store' })).text());
            const ch = await get('classics-chengyu.js'), pl = await get('personal-lessons.js');
            const lp = [...document.querySelectorAll('.lessons-intro')].map((x) => x.textContent).find((x) => x.includes('Lector')) || '';
            const intro = (ch.match(/"intro": "[^\n]*"/) || [''])[0];
            return { chengyu: intro.includes('Después practicalos con huecos en Repasar.') && !intro.includes('huecos en Hoy'), lector: lp, pl: pl.includes('(Practicar) y tocá') && !pl.includes('(Entrenar)') };
        });
        ok(t.chengyu, 'la intro de 成语 (classics-chengyu.js, generado) dice «huecos en Repasar»');
        ok(t.lector.includes('Lector (Practicar)') && t.pl, 'Mis lecturas: «Lector (Practicar)» en la pantalla y en personal-lessons.js: «' + t.lector.slice(0, 60) + '…»');
        await ctx.close();
    }

    // ───────── la guía, en sus tres paquetes ─────────
    {
        const { ctx, p, errs } = await abrir('es-cn');
        const P = await p.evaluate(() => { const k = window.HuayuGuide._pure.packs; const flat = (o) => (typeof o === 'string' ? o : (o && typeof o === 'object') ? Object.values(o).map(flat).join('\n') : ''); return { es: flat(k['es-cn']), hans: flat(k['cn-es']), hant: flat(k['cn-hant']), tabs: k['es-cn'].simple.s3.tabs }; });
        ok(JSON.stringify(P.tabs.map((x) => [x[0].replace(/️/g, ''), x[1]])) === JSON.stringify([['📚', 'Aprender'], ['🀄', 'Repasar'], ['🎯', 'Practicar'], ['⚙', 'Ajustes']]) && !P.es.includes('🙂'),
            'guía es: «Tus cuatro pestañas» = Aprender · Repasar · Practicar · Ajustes (⚙️, sin 🙂): ' + P.tabs.map((x) => x[1]).join(' · '));
        ok(P.tabs[3][2] === 'configuración, tu progreso y esta guía', 'guía es: la descripción de Ajustes («' + P.tabs[3][2] + '»)');
        const sim = { si: ['复习：练一句', '练习和设置', '>设置</span>', '⚙️ <b>设置</b>', '⚙️ 设置 → <b>📖 指南</b>', '<span class="ob-flow-l">复习</span><span class="ob-flow-d">练习句子</span>', '<b>复习</b>开始练习', '在<b>复习</b>里，🔁 <b>智能复习</b>', '<span class="ob-item-title">练习</span>'],
            no: ['<b>今天</b>', '训练', '🙂', '<span class="ob-item-title">我的</span>', '今天：练一句'], hoy: ['今日练习', '今天有几张卡到期', '你的打卡，今天开始', '看看我的复习'] };
        for (const k of sim.si) ok(P.hans.includes(k), 'guía zh simplificado contiene «' + k + '»');
        ok(sim.no.every((k) => !P.hans.includes(k)), 'guía zh simplificado ya no contiene ' + sim.no.join(' · '));
        ok(sim.hoy.every((k) => P.hans.includes(k)), 'guía zh simplificado conserva lo que significa «hoy»/«mi repaso» (今日练习, 今天有几张卡到期…)');
        const trad = { si: ['複習：練一句', '練習和設定', '⚙️ <b>設定</b>', '⚙️ 設定 → <b>📖 指南</b>', '<span class="ob-flow-l">複習</span><span class="ob-flow-d">練習句子</span>', '<b>複習</b>開始練習', '在<b>複習</b>裡，🔁 <b>智慧複習</b>', '<span class="ob-item-title">練習</span>', '<span class="ob-item-title">設定</span>'],
            no: ['<b>今天</b>', '訓練', '🙂', '設置', '<span class="ob-item-title">我的</span>', '今天：練一句'], hoy: ['今日練習', '今天有幾張卡到期', '你的打卡，今天開始', '看看我的複習'] };
        for (const k of trad.si) ok(P.hant.includes(k), 'guía zh tradicional contiene «' + k + '»');
        ok(trad.no.every((k) => !P.hant.includes(k)), 'guía zh tradicional ya no contiene ' + trad.no.join(' · ') + ' (設定, no 設置)');
        ok(trad.hoy.every((k) => P.hant.includes(k)), 'guía zh tradicional conserva lo que significa «hoy»/«mi repaso»');
        ok(errs.length === 0, 'guía: sin errores JS ' + errs.join('|'));
        await ctx.close();
        // la guía real, abierta con el botón manual, recorre los pasos y muestra los nombres nuevos (es, zh simplificado, zh tradicional)
        for (const [modo, hant, esperado, prohibido] of [['es-cn', false, ['Repasar', 'Practicar', 'Ajustes'], ['Entrenar']], ['cn-es', false, ['复习', '练习和设置', '设置'], ['训练', '🙂']], ['cn-es', true, ['複習', '練習和設定', '設定'], ['訓練', '設置', '🙂']]]) {
            const R = await abrir(modo); const q = R.p;
            if (hant) await q.evaluate(() => { try { localStorage.setItem('ac_guide_script_v1', 'hant'); } catch (e) { /* sin storage */ } });
            await q.evaluate(() => window.HuayuGuide.open()); await q.waitForTimeout(500);
            let texto = '';
            for (let i = 0; i < 9; i++) {
                texto += '\n' + await q.evaluate(() => { const e = document.getElementById('ob-body') || document.querySelector('#guide-pop'); return e ? e.innerText : ''; });
                if (esperado.every((k) => texto.includes(k))) break;
                const opt = await q.$('.ob-opt, [data-choice]'); if (opt && i === 1) await opt.click({ timeout: 1500 }).catch(() => { });
                const sig = await q.$('.ob-next'); if (!sig) break;
                await sig.click({ timeout: 1500 }).catch(() => { }); await q.waitForTimeout(250);
            }
            const etq = modo + (hant ? ' tradicional' : (modo === 'cn-es' ? ' simplificado' : ''));
            ok(esperado.every((k) => texto.includes(k)) && prohibido.every((k) => !texto.includes(k)), 'la guía abierta (' + etq + ') muestra ' + esperado.join(' · ') + ' y no ' + prohibido.join(' · '));
            await R.ctx.close();
        }
    }

    // ───────── desborde de la barra con letra agrandada (criterio absoluto) ─────────
    {
        const VIEJAS = ['Aprender', 'Hoy', 'Entrenar', 'Yo'], NUEVAS = ['Aprender', 'Repasar', 'Practicar', 'Ajustes'], ZH = ['学习', '复习', '练习', '设置'];
        const FONTS = { 'del sistema': '', 'más ancha': '.nav-btn{font-family:"DejaVu Sans",Verdana,sans-serif !important}' };
        const HASTA = { 320: 130, 360: 150 }; // escala (%) hasta la que la barra NO debe romper
        for (const ancho of [320, 360]) {
            const { ctx, p } = await abrir('es-cn', ancho);
            await p.evaluate(() => { const st = document.createElement('style'); st.id = '__t'; document.head.appendChild(st); });
            const medir = (etq, css, esc) => p.evaluate(([etq, css, esc]) => {
                document.getElementById('__t').textContent = css + ':root{font-size:' + esc + '% !important}';
                const nav = document.getElementById('app-nav'), bs = [...nav.querySelectorAll('.nav-btn')];
                bs.forEach((x, i) => { x.querySelector('.nav-txt').textContent = etq[i]; });
                const iw = document.documentElement.clientWidth; let texto = -999;
                bs.forEach((x) => { const g = document.createRange(); g.selectNodeContents(x.querySelector('.nav-txt')); const a = g.getBoundingClientRect(), c = x.getBoundingClientRect(); texto = Math.max(texto, a.right - c.right, c.left - a.left); });
                const nv = nav.scrollWidth - nav.clientWidth, ul = Math.round(bs[3].getBoundingClientRect().right - iw);
                return { rompe: nv > 1 || ul > 1 || texto > 1, nav: nv, ultimo: ul, texto: Math.round(texto * 10) / 10 };
            }, [etq, css, esc]);
            const primeroQueRompe = async (etq, css) => { for (let esc = 100; esc <= 200; esc += 5) { if ((await medir(etq, css, esc)).rompe) return esc; } return null; };
            for (const [fn, css] of Object.entries(FONTS)) {
                const nuevo = await primeroQueRompe(NUEVAS, css), hoy = await primeroQueRompe(VIEJAS, css), zh = await primeroQueRompe(ZH, css);
                ok(nuevo === null || nuevo > HASTA[ancho], ancho + ' px · tipografía ' + fn + ': los rótulos nuevos no rompen hasta el ' + HASTA[ancho] + ' % de letra (rompen desde ' + (nuevo === null ? 'nunca ≤200' : nuevo) + ' %)');
                ok(zh === null, ancho + ' px · tipografía ' + fn + ': los rótulos en chino (2 caracteres) no rompen hasta el 200 %' + (zh ? ' (rompen desde ' + zh + ' %)' : ''));
                // DOCUMENTA, NO FALLA: el punto de quiebre medido, frente al de los rótulos de hoy (con letra de accesibilidad muy grande los nuevos se cortan antes; ver docs/pendientes-app.md y el caso de celular «at»)
                ok(true, '[documenta · no falla] ' + ancho + ' px · tipografía ' + fn + ': los rótulos de hoy (Hoy / Entrenar / Yo) rompen desde ' + (hoy === null ? 'nunca ≤200' : hoy) + ' %; los nuevos, desde ' + (nuevo === null ? 'nunca ≤200' : nuevo) + ' %' + (hoy !== null && nuevo !== null ? ' (' + (hoy - nuevo) + ' puntos antes)' : ''));
            }
            await ctx.close();
        }
    }

    await b.close();
    console.log('\n' + n + ' comprobaciones');
    console.log(fails ? '\n' + fails + ' FALLAS' : '\nTODO OK');
    process.exit(fails ? 1 : 0);
})().catch((e) => { console.error('FALLO:', e); process.exit(1); });
