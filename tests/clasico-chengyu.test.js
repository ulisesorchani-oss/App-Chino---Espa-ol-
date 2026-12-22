// tests/clasico-chengyu.test.js — el módulo «成语 Chengyu» de Aprender → 🧩 Refranes (v280; antes en Clásicos) (classics-chengyu.js + classics-reader.js + app.js).
// Los valores esperados salen de tools/chengyu/fuente.json (no del archivo generado): lo que se ve tiene que ser lo que dice la fuente.
//   · pestaña 🧩 Refranes: tarjeta «成语 Chengyu» (成語 con 繁); «🎯 Practicar los chengyu» deja «Elegiste…» y «▶ Ir a Repasar» lleva a sus 60 tarjetas (6 temas);
//     el menú de Clásicos queda con los 9 de antes
//   · lista de Clásicos: 10 tarjetas sin Chengyu, con su rótulo de siempre; la tarjeta 🧩 está en #refranes-list
//   · lector: un bloque por TEMA (6: 10+9+10+9+10+12 líneas), título «emoji 中文 · español», una ficha por chengyu (cerrada al abrir): nivel o «nivel aproximado», literal, significado,
//     origen y equivalente solo si hay, y un ejemplo con 🔊; pinyin ON/OFF con el pinyin GUARDADO (el de pinyinFor); 简/繁
//   · los otros clásicos no dibujan ninguna ficha (regresión de 大學)
//   · Hoy: en español el hueco es hueco_es (y sus alternativas); en chino, el chengyu entero (simplificado o tradicional); level 7/8/0
//   · «Leer lección» (CR_open con la oración) salta a la línea del chengyu; el quiz del lector usa los 60 chengyu como opciones
//   · sin desborde a 320/360 px en los 3 temas visuales (y la navegación entre bloques, con los 6 títulos, a 320 px); sin errores JS
const fs = require('fs'), path = require('path');
const { chromium, LAUNCH, APP_URL } = require('./lib/env');
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'GET,POST,OPTIONS' };
const K = 'Clasicos-Chengyu';
const E = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'tools', 'chengyu', 'fuente.json'), 'utf8')).entradas;   // en el orden del lector (tema, y dentro de cada tema el aprobado)
const EP = E.slice().sort((a, b) => a.id < b.id ? -1 : 1);   // en orden de id: es el orden de la práctica de Hoy y del quiz (igual que en main)
// LITERALES, independientes de la fuente y del build (lo aprobado): títulos de bloque, reparto por tema y cantidad de frases con valor literal de pinyin (GOLD)
const TIT = [['🌿 人生与命运 · La vida y el destino', '🌿 人生與命運 · La vida y el destino'], ['😮 惊讶与情感 · Sorpresas y emociones', '😮 驚訝與情感 · Sorpresas y emociones'],
    ['🤔 学习与努力 · Aprender y esforzarse', '🤔 學習與努力 · Aprender y esforzarse'], ['⚠️ 警示 · Advertencias', '⚠️ 警示 · Advertencias'],
    ['🗣️ 说话与看法 · Hablar y opinar', '🗣️ 說話與看法 · Hablar y opinar'], ['👀 描写人与事 · Describir personas y cosas', '👀 描寫人與事 · Describir personas y cosas']];
const REP = ['左右为难 塞翁失马 顺其自然 雪上加霜 力不从心 如愿以偿 一帆风顺 相依为命 化险为夷 走投无路', '一见钟情 大惊小怪 不翼而飞 迫不及待 依依不舍 目瞪口呆 喜出望外 哭笑不得 恼羞成怒',
    '三心二意 囫囵吞枣 废寝忘食 全心全意 轻而易举 星火燎原 持之以恒 举一反三 精益求精 愚公移山', '自作自受 缘木求鱼 亦步亦趋 对牛弹琴 小心翼翼 守株待兔 刻舟求剑 画蛇添足 亡羊补牢',
    '开门见山 胡说八道 一针见血 不以为然 理直气壮 一本正经 自相矛盾 异口同声 众所周知 滔滔不绝', '人山人海 独一无二 与众不同 彬彬有礼 沉鱼落雁 乱七八糟 成千上万 狼吞虎咽 鹤立鸡群 津津有味 络绎不绝 风和日丽'].map(t => t.split(' '));
const N_GOLD = [0, 2, 3, 1, 4, 2];
const N = REP.flat().length;   // total (agregar un chengyu = su zh en REP, en su tema y en su lugar)
const APROX = E.filter(e => e.nivel === 'aprox').map(e => e.zh);
// Valores esperados LITERALES del pinyin de las frases que 成语 corregía a mano antes de fix/pinyin-particulas (地 adverbial → «de», 美得 → «de», 一针见血 → «xiě») y de la de 赢得
// («dé», correcto: no se toca). Ya no hay correcciones en la fuente: los da pinyinFor SOLA.
const GOLD = {
    '不以为然': 'tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。', '废寝忘食': 'wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。',
    '一本正经': 'tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。', '迫不及待': 'tā pò bù jí dài de dǎ kāi le lǐ wù 。',
    '全心全意': 'tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。', '理直气壮': 'tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。',
    '小心翼翼': 'tā xiǎo xīn yì yì de zǒu zài bīng shàng 。', '依依不舍': 'lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。',
    '沉鱼落雁': 'tā měi de chén yú luò yàn ， dà jiā dōu kàn dāi le 。', '一针见血': 'tā de píng lùn yì zhēn jiàn xiě ， dà jiā dōu chén mò le 。',
    '狼吞虎咽': 'tā è huài le ， láng tūn hǔ yàn de chī le sān wǎn fàn 。', '轻而易举': 'duì tā lái shuō ， yíng dé zhè chǎng bǐ sài qīng ér yì jǔ 。'
};
(async () => {
    const b = await chromium.launch({ ...LAUNCH });
    let fails = 0, n = 0; const ok = (c, m) => { n++; if (!c) { fails++; console.log('FAIL ' + m); } };
    async function pagina({ th = 'light', sc = '', w = 360, mode = '' } = {}) {
        const ctx = await b.newContext({ viewport: { width: w, height: 800 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
        await ctx.addInitScript(([th, sc]) => { localStorage.setItem('ac_onboarding_done_v2', '1'); localStorage.setItem('ac_seen_modsheet', '1'); localStorage.setItem('theme', th); if (sc) localStorage.setItem('ac_script_hsk', sc); }, [th, sc]);
        const p = await ctx.newPage(); const errs = [], tts = [];
        p.on('pageerror', e => errs.push(e.message));
        await p.route(/\/api\/tts/, (route) => {
            const req = route.request();
            if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS });
            let text = new URL(req.url()).searchParams.get('text') || '';
            try { text = JSON.parse(req.postData() || '{}').text || text; } catch (e) { /* GET */ }
            tts.push(text);
            return route.fulfill({ status: 503, headers: Object.assign({ 'content-type': 'application/json', 'cache-control': 'no-store' }, CORS), body: '{"error":"prueba"}' });
        });
        await p.goto(APP_URL); await p.waitForTimeout(1200);
        if (mode) { await p.evaluate((m) => setMode(m), mode); await p.waitForTimeout(800); }
        return { ctx, p, errs, tts };
    }
    async function abrirLector(p, mod = K) {
        await p.evaluate(() => showView('aprender')); await p.click(mod === K ? '#tab-refranes' : '#tab-classics'); await p.waitForTimeout(250);
        await p.click((mod === K ? '#refranes-list' : '#cread-list') + ' .cr-card[data-mod="' + mod + '"]'); await p.waitForTimeout(350);
    }

    // 1) pestaña 🧩 Refranes y elección (v280); el menú de Clásicos queda con los 9 de antes
    for (const [sc, zh] of [['', '成语'], ['trad', '成語']]) {
        const { ctx, p, errs } = await pagina({ sc });
        await p.evaluate(() => showView('aprender')); await p.click('#tab-refranes'); await p.waitForTimeout(250);
        const m = await p.evaluate(() => [...document.querySelectorAll('#classics-menu .classic-item')].map(i => i.dataset.module));
        ok(m.length === 9 && !m.includes(K) && m[0] === 'Clasicos-Daxue' && m[8] === 'Clasicos-Jingangjing', 'menú de Clásicos (' + (sc || 'sin elegir') + '): los 9 de antes, sin Chengyu');
        const c = await p.evaluate((K) => { const e = document.querySelector('#refranes-list .cr-card[data-mod="' + K + '"]'); return e ? { vis: e.offsetParent !== null, zh: e.querySelector('.cr-zh').textContent, n: document.querySelectorAll('#refranes-list .cr-card').length } : null; }, K);
        ok(c && c.vis && c.zh === zh && c.n === 1, 'Refranes (' + (sc || 'sin elegir') + '): una tarjeta «' + zh + '» a la vista ' + JSON.stringify(c));
        if (!sc) {
            await p.click('#panel-refranes .refr-practice[data-module="' + K + '"]'); await p.waitForTimeout(600);
            const st = await p.evaluate(() => ({ mod: state.activeModule, box: !document.getElementById('refranes-choice').classList.contains('hidden'), lbl: document.querySelector('#refranes-choice .choice-label').textContent, cls: !document.getElementById('classics-choice').classList.contains('hidden'), view: !document.getElementById('view-aprender').classList.contains('hidden'), n: getFiltered().length }));
            ok(st.mod === K && st.box && /Chengyu/.test(st.lbl) && !st.cls && st.view && st.n === E.length, '«🎯 Practicar los chengyu»: queda «Elegiste: …Chengyu…» en Refranes, sin saltar, con ' + E.length + ' tarjetas ' + JSON.stringify(st));
            await p.click('#refranes-choice .choice-go'); await p.waitForTimeout(500);
            ok(await p.evaluate(() => !document.getElementById('view-hoy').classList.contains('hidden')), '«▶ Ir a Repasar» lleva a Repasar (view-hoy)');
            ok(await p.evaluate(() => document.querySelector('#mod-btn .mb-flag').textContent) === '🧩', 'el botón del módulo en Repasar lleva 🧩');
        }
        ok(!errs.length, 'Refranes sin errores JS ' + errs.join('/'));
        await ctx.close();
    }

    // 2) lista de Clásicos
    {
        const { ctx, p, errs } = await pagina();
        await p.evaluate(() => showView('aprender')); await p.click('#tab-classics'); await p.waitForTimeout(250);
        const cards = await p.evaluate(() => [...document.querySelectorAll('#cread-list .cr-card')].map(c => ({ mod: c.dataset.mod, emoji: c.querySelector('.cr-emoji').textContent, zh: c.querySelector('.cr-zh').textContent, badge: c.querySelector('.cr-badge').textContent, es: c.querySelector('.cr-es').textContent, meta: c.querySelector('.cr-meta').textContent })));
        const rc = await p.evaluate(() => [...document.querySelectorAll('#refranes-list .cr-card')].map(c => ({ mod: c.dataset.mod, emoji: c.querySelector('.cr-emoji').textContent, zh: c.querySelector('.cr-zh').textContent, badge: c.querySelector('.cr-badge').textContent, es: c.querySelector('.cr-es').textContent, meta: c.querySelector('.cr-meta').textContent })));
        ok(cards.length === 10 && !cards.some(x => x.mod === K), 'lista de Clásicos: 10 tarjetas, sin Chengyu (v280: pasó a Refranes)');
        const c = rc[0];
        ok(rc.length === 1 && c.mod === K && c.emoji === '🧩' && c.zh === '成语' && c.es === 'Chengyu' && c.badge === 'chengyu' && c.meta === '6 temas · ' + N + ' chengyu', 'tarjeta de la lista: 🧩 成语 Chengyu · chengyu · «6 temas · ' + N + ' chengyu» ' + JSON.stringify(c));
        const otras = cards.filter(x => x.mod !== K);
        ok(otras.length === 10 && otras.every(x => /^\d+ bloques · \d+ líneas$/.test(x.meta) && (x.badge === '✓ completo' || x.badge === 'selección')), 'las otras 10 tarjetas conservan su rótulo («N bloques · M líneas», «✓ completo» / «selección»)');
        ok(!errs.length, 'lista sin errores JS ' + errs.join('/'));
        await ctx.close();
    }

    // 3) el lector, por escritura, tema y ancho
    const leer = (p) => p.evaluate(() => {
        const body = document.getElementById('cr-body');
        const items = [...body.querySelectorAll('.cr-chengyu')];
        return {
            n: items.length, fichas: body.querySelectorAll('.cr-ficha').length, abiertas: [...body.querySelectorAll('.cr-ficha')].filter(d => d.open).length,
            zh: items.map(i => i.querySelector('.lq-line > .lq-line-zh').textContent), es: items.map(i => i.querySelector('.lq-line > .lq-line-es').textContent), esOculto: items.map(i => i.querySelector('.lq-line > .lq-line-es').classList.contains('hidden')), ejPyOculto: items.map(i => i.querySelector('.cr-ej .lq-line-py').classList.contains('hidden')),
            py: items.map(i => i.querySelector('.lq-line > .lq-line-py').textContent), pyHidden: items.map(i => i.querySelector('.lq-line > .lq-line-py').classList.contains('hidden')),
            resumen: items.map(i => i.querySelector('summary').textContent),
            filas: items.map(i => [...i.querySelectorAll('.cr-ficha-row')].map(r => r.textContent)),
            aprox: items.map(i => { const a = i.querySelector('.cr-ficha-aprox'); return a ? a.textContent : null; }),
            ej: items.map(i => { const e = i.querySelector('.cr-ej'); return { zh: e.querySelector('.lq-line-zh').textContent, say: e.querySelector('.lq-line-say').dataset.zh, py: e.querySelector('.lq-line-py').textContent, dpy: e.querySelector('.lq-line-py').dataset.py, es: e.querySelector('.lq-line-es').textContent }; }),
            titulo: body.querySelector('.lq-story-zh').textContent, es0: body.querySelector('.lq-story-es').textContent, intro: (body.querySelector('.cr-intro') || {}).textContent,
            chips: [...body.querySelectorAll('.cr-chip')].map(c => c.textContent), prog: document.getElementById('cr-progress-num').textContent,
            kara: !!document.getElementById('cr-kara'), pract: !!document.getElementById('cr-practice'), zyBtn: !!document.getElementById('cr-zy'),
            nivelCab: !!body.querySelector('.cr-nivel'), fuente: !!body.querySelector('.cr-fuente'),
            desb: document.documentElement.scrollWidth > innerWidth + 1,
            fuera: [...body.querySelectorAll('.cr-chengyu *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 0.5; }).map(e => e.className).slice(0, 3)
        };
    });
    for (const [th, sc, w] of [['light', '', 320], ['dark', 'simp', 320], ['paper', 'trad', 360], ['light', 'simp', 360]]) for (const bi of [0, 1, 2, 3, 4, 5]) {
        const { ctx, p, errs, tts } = await pagina({ th, sc, w });
        const tag = th + '/' + (sc || 'sin elegir') + '/' + w + '/tema ' + (bi + 1);
        const trad = sc === 'trad';
        const Eb = E.filter(e => e.tema === bi + 1); // los chengyu de este bloque (tema = bi + 1)
        ok(JSON.stringify(Eb.map(e => e.zh)) === JSON.stringify(REP[bi]), 'tema ' + (bi + 1) + ': la fuente tiene el reparto aprobado, en orden (' + REP[bi].join(' ') + ')');
        await abrirLector(p);
        if (bi > 0) { await p.click('#cr-chips .cr-chip[data-b="' + bi + '"]'); await p.waitForTimeout(250); }
        let r = await leer(p);
        ok(r.n === REP[bi].length && r.fichas === REP[bi].length && r.abiertas === 0, tag + ' ' + REP[bi].length + ' chengyu, ' + REP[bi].length + ' fichas, todas cerradas al abrir (el bloque del tema ' + (bi + 1) + ')');
        ok(JSON.stringify(r.zh) === JSON.stringify(Eb.map(e => trad ? e.zhT : e.zh)), tag + ' los chengyu en ' + (trad ? 'tradicional' : 'simplificado') + ', en el orden de la fuente');
        ok(r.titulo === (trad ? '成語' : '成语') && r.es0 === 'Chengyu · expresiones de cuatro caracteres', tag + ' cabecera: «' + r.titulo + '» · «' + r.es0 + '»');
        ok(JSON.stringify(r.chips) === JSON.stringify(TIT.map(t => t[trad ? 1 : 0])) && r.prog === (bi + 1) + '/6', tag + ' un bloque por tema, con título «emoji 中文 · español»: ' + r.chips.join(' | ') + ' · progreso ' + r.prog);
        ok(/^Un chengyu es una expresión fija/.test(r.intro) && /Abrí la ficha/.test(r.intro), tag + ' presentación con voseo');
        ok(r.pract && r.kara && !r.zyBtn && !r.nivelCab && !r.fuente, tag + ' con «Practicar» y karaoke; sin zhuyin, sin «Nivel:» de cabecera ni «Fuente:»');
        ok(JSON.stringify(r.es) === JSON.stringify(Eb.map(e => e.significado)) && r.esOculto.every(Boolean), tag + ' el significado está en la línea, oculto hasta tocar 🇪🇸');
        ok(r.pyHidden.every(Boolean) && r.ejPyOculto.every(Boolean), tag + ' pinyin oculto al abrir (línea y ejemplo)');
        // resumen de cada ficha: nivel o «nivel aproximado»
        ok(JSON.stringify(r.resumen) === JSON.stringify(Eb.map(e => 'Ficha · ' + (e.nivel === 'aprox' ? 'nivel aproximado' : e.nivel))), tag + ' resumen de la ficha: «Ficha · HSK n» o «Ficha · nivel aproximado» ' + JSON.stringify(r.resumen.slice(-3)));
        // se abren todas y se lee el contenido
        await p.evaluate(() => document.querySelectorAll('.cr-ficha').forEach(d => { d.open = true; })); await p.waitForTimeout(150);
        r = await leer(p);
        const esperadoFilas = Eb.map(e => ['Literal: ' + e.literal, 'Significa: ' + e.significado].concat(e.origen ? ['Origen: ' + e.origen] : [], e.equivalente ? ['Equivalente en español: ' + e.equivalente] : []));
        ok(JSON.stringify(r.filas) === JSON.stringify(esperadoFilas), tag + ' filas de la ficha = la fuente (literal, significado; origen y equivalente solo donde hay) ' + (JSON.stringify(r.filas) === JSON.stringify(esperadoFilas) ? '' : JSON.stringify(r.filas[0])));
        ok(JSON.stringify(r.aprox) === JSON.stringify(Eb.map(e => e.nivel === 'aprox' ? 'Nivel aproximado · no oficial' : null)) && r.aprox.filter(Boolean).length === Eb.filter(e => e.nivel === 'aprox').length, tag + ' «Nivel aproximado · no oficial» solo en ' + (Eb.filter(e => e.nivel === 'aprox').map(e => e.zh).join(' y ') || 'ninguna de este bloque'));
        ok(JSON.stringify(r.ej.map(x => x.zh)) === JSON.stringify(Eb.map(e => trad ? e.ejemplo_zhT : e.ejemplo_zh)) && JSON.stringify(r.ej.map(x => x.say)) === JSON.stringify(Eb.map(e => trad ? e.ejemplo_zhT : e.ejemplo_zh)), tag + ' el ejemplo y su 🔊 en ' + (trad ? 'tradicional' : 'simplificado'));
        ok(r.ej.every((x, i) => x.es === Eb[i].ejemplo_es), tag + ' traducción del ejemplo = la de la fuente');
        ok(!r.desb && !r.fuera.length, tag + ' sin desborde horizontal (página y las 10 líneas con su ficha abierta; el pie del lector, aparte) ' + JSON.stringify(r.fuera));
        // pinyin ON: el guardado, el mismo que pinyinFor, también en el ejemplo
        await p.click('#cr-py'); await p.waitForTimeout(150); r = await leer(p);
        // pinyinFor en vivo sobre el SIMPLIFICADO (de ahí sale el pinyin guardado, igual en las dos escrituras). No sobre el texto que se ve: con 繁,
        // pinyinFor lee 著 como «zhù» en 愛著 / 望著 (debe ser «zhe»; límite de pinyinFor anotado en docs/pendientes-app.md, no un error de los datos).
        const gen = await p.evaluate((L) => L.map(([z, ej]) => ({ l: pinyinFor(z, 'hsk'), e: pinyinFor(ej, 'hsk') })), Eb.map(e => [e.zh, e.ejemplo_zh]));
        // Sin correcciones manuales: lo que se ve en la línea y en el ejemplo es EXACTAMENTE lo que da pinyinFor en vivo
        ok(JSON.stringify(r.py) === JSON.stringify(Eb.map(e => e.py)) && Eb.every((e, i) => r.py[i] === gen[i].l), tag + ' Pinyin ON: la línea de cada chengyu = pinyinFor en vivo (' + r.py[0] + ' …)');
        ok(r.ej.every((x, i) => x.py === gen[i].e && x.py === x.dpy), tag + ' Pinyin ON: el ejemplo trae su pinyin guardado = pinyinFor en vivo (sin correcciones manuales)');
        // valores LITERALES de lo que antes se corregía a mano; 赢得 (轻而易举) sigue «dé»
        const iG = Eb.map((e, i) => GOLD[e.zh] !== undefined ? i : -1).filter(i => i >= 0);
        ok(iG.length === N_GOLD[bi] && iG.every(k => r.ej[k].py === GOLD[Eb[k].zh]), tag + ' ' + iG.length + ' frases con valor literal (' + iG.map(k => Eb[k].zh).join(' ') + '): 地 adverbial «de», 美得 «de», 一针见血 «xiě», 赢得 «dé»');
        const k1 = Eb.findIndex(e => e.zh === '一针见血');
        if (k1 >= 0) ok(r.py[k1] === 'yì zhēn jiàn xiě', tag + ' el chengyu 一针见血 se muestra «yì zhēn jiàn xiě» (lo da pinyinFor)');
        ok(r.ej.every((x) => !/(^| )(dì|xuè)( |$)/.test(x.py)), tag + ' ninguna frase muestra «dì» ni «xuè» sueltos');
        { const kb = Eb.findIndex(e => e.zh === '不翼而飞'), kj = Eb.findIndex(e => e.zh === '一本正经');
          if (kb >= 0) ok(r.py[kb] === 'bú yì ér fēi', tag + ' 不翼而飞 = bú yì ér fēi (decidido: igual que la línea del lector; la forma de diccionario va en la hoja)');
          if (kj >= 0) ok(r.py[kj] === 'yì běn zhèng jīng', tag + ' 一本正经 = yì běn zhèng jīng'); }
        await p.click('#cr-py'); await p.waitForTimeout(100); r = await leer(p);
        ok(r.pyHidden.every(Boolean) && r.ejPyOculto.every(Boolean), tag + ' Pinyin OFF oculta el de la línea y el del ejemplo');
        // 🇪🇸 ON muestra el significado de la línea
        await p.click('#cr-es'); await p.waitForTimeout(100); r = await leer(p);
        ok(JSON.stringify(r.es) === JSON.stringify(Eb.map(e => e.significado)) && r.ej.every((x, i) => x.es === Eb[i].ejemplo_es), tag + ' 🇪🇸 ON: significado de cada línea y traducción de cada ejemplo');
        // la navegación entre bloques con el título largo del tema (el más largo: «👀 描写人与事 · Describir personas y cosas», 39 caracteres): sin desborde a 320 px, ni el título cortado ni los botones fuera de pantalla
        const nav = await p.evaluate(() => { const nv = document.querySelector('#cr-body .cr-nav'), num = nv.querySelector('.cr-nav-num'), pv = nv.querySelector('#cr-prev'), nx = nv.querySelector('#cr-next'), rr = (e) => e.getBoundingClientRect();
            const L = (e) => { const x = rr(e); return { l: x.left, r: x.right }; };
            return { num: num.textContent, enVista: [nv, num, pv, nx].every(e => rr(e).left >= -0.5 && rr(e).right <= innerWidth + 0.5), cortado: num.scrollWidth > num.clientWidth + 1, h: Math.round(rr(num).height), solapa: rr(pv).right > rr(num).left + 0.5 || rr(num).right > rr(nx).left + 0.5, pv: L(pv), nx: L(nx), desb: document.documentElement.scrollWidth > innerWidth + 1 }; });
        ok(nav.num === TIT[bi][trad ? 1 : 0] && nav.enVista && !nav.cortado && !nav.solapa && !nav.desb, tag + ' navegación: «' + nav.num + '» dentro de la pantalla, sin cortar ni pisar los botones (alto ' + nav.h + 'px) ' + (nav.enVista && !nav.cortado && !nav.solapa ? '' : JSON.stringify(nav)));
        if (th === 'light' && w === 320) {
            await p.click('.cr-chengyu >> nth=0 >> .cr-ej .lq-line-say'); await p.waitForTimeout(600);
            ok(tts.includes(Eb[0].ejemplo_zh), tag + ' 🔊 del ejemplo pide el audio de la frase ' + JSON.stringify(tts.slice(-1)));
            await p.click('.cr-chengyu >> nth=2 >> .lq-line > .lq-line-say'); await p.waitForTimeout(600);
            ok(tts.includes(Eb[2].zh), tag + ' 🔊 de la línea pide el audio del chengyu ' + JSON.stringify(tts.slice(-1)));
        }
        if (trad && th === 'paper') {
            await p.evaluate(() => setCharType('simp')); await p.waitForTimeout(250); r = await leer(p);
            ok(JSON.stringify(r.zh) === JSON.stringify(Eb.map(e => e.zh)) && JSON.stringify(r.ej.map(x => x.zh)) === JSON.stringify(Eb.map(e => e.ejemplo_zh)), tag + ' tras 简 (re-dibujado): simplificado en la línea y el ejemplo');
        }
        ok(!errs.length, tag + ' sin errores JS ' + errs.join('/'));
        await ctx.close();
    }

    // 4) regresión: los otros clásicos no dibujan ficha ni cambian de rótulo
    {
        const { ctx, p, errs } = await pagina();
        await abrirLector(p, 'Clasicos-Daxue');
        const r = await p.evaluate(() => { const body = document.getElementById('cr-body'); return { fichas: body.querySelectorAll('.cr-ficha, .cr-chengyu').length, lch: body.querySelectorAll('.lq-ch').length, es0: body.querySelector('.lq-story-es').textContent,
            kara: !!document.getElementById('cr-kara'), pract: !!document.getElementById('cr-practice'), py0: body.querySelector('.lq-line-py').dataset.py };
        });
        ok(r.fichas === 0 && r.lch > 0 && r.kara && r.pract && /· (texto completo|selección de capítulos)$/.test(r.es0) && r.py0 === undefined, '大學: sin fichas; caracteres tocables, karaoke, práctica y su rótulo de siempre («' + r.es0 + '»)');
        await p.click('#cr-py'); await p.waitForTimeout(150);
        const gen = await p.evaluate(() => { const l = document.querySelector('#cr-body .lq-line'); return [l.querySelector('.lq-line-py').textContent, pinyinPro.pinyin(l.querySelector('.lq-line-say').dataset.zh)]; });
        ok(gen[0] === gen[1], '大學: pinyin generado como siempre');
        ok(!errs.length, '大學 sin errores JS ' + errs.join('/'));
        await ctx.close();
    }

    // 5) Hoy: la práctica de huecos, en español (cn-es) y en chino (es-cn)
    {
        const { ctx, p, errs } = await pagina({ mode: 'cn-es' });
        await p.evaluate(() => setModule('Clasicos-Chengyu')); await p.waitForTimeout(900);
        const base = await p.evaluate(() => ({ n: getFiltered().length, mods: [...new Set(getFiltered().map(s => s.module))], levels: EMBEDDED_MODULE_DATA['Clasicos-Chengyu'].map(s => s.level), ids: EMBEDDED_MODULE_DATA['Clasicos-Chengyu'].map(s => s.id) }));
        ok(JSON.stringify(base.ids) === JSON.stringify(Array.from({ length: N }, (_, i) => 'chengyu_' + String(i + 1).padStart(2, '0'))), 'Hoy: la práctica va en orden de id, chengyu_01…60 (igual que en main), no en el del lector');
        ok(base.n === E.length && base.mods.join() === K, 'Hoy: ' + E.length + ' tarjetas del módulo (los datos embebidos; sin data/classics/*.json)');
        ok(JSON.stringify(base.levels) === JSON.stringify(EP.map(e => ({ 'HSK 7': 7, 'HSK 8': 8, 'HSK 9': 9, aprox: 0 })[e.nivel])) && base.levels.filter(x => x === 0).length === APROX.length, 'level 7/8/9 según la fuente y 0 para los «aprox»: ' + base.levels.join(','));
        const resp = (id, txt) => p.evaluate(([id, txt]) => { const f = getFiltered(); state.currentIndex = f.findIndex(s => s.id === id); renderCurrentSentence();
            const shown = document.getElementById('sentence-text').textContent;
            document.getElementById('answer-input').value = txt; checkAnswer(); return { shown, res: state.lastResult }; }, [id, txt]);
        for (let i = 0; i < E.length; i++) {
            const e = EP[i], id = base.ids[i];
            if (e.id !== id) { ok(false, 'es · orden de id: la tarjeta ' + i + ' es ' + id + ' y la fuente dice ' + e.id); continue; }
            let r = await resp(id, e.hueco_es);
            ok(r.res === 'correct' && r.shown.includes('___') && !r.shown.toLowerCase().includes(e.hueco_es.toLowerCase()), 'es · ' + e.zh + ': el hueco es «' + e.hueco_es + '» y se acepta (' + r.res + ') · «' + r.shown + '»');
            for (const a of e.alternativas_es) { r = await resp(id, a); ok(r.res === 'correct', 'es · ' + e.zh + ': se acepta la alternativa «' + a + '» (' + r.res + ')'); }
            await resp(id, 'xyzzy'); r = await p.evaluate(() => { document.getElementById('answer-input').value = 'xyzzy'; checkAnswer(); return state.lastResult; });
            ok(r === 'wrong', 'es · ' + e.zh + ': una respuesta cualquiera no vale (' + r + ')');
        }
        ok(!errs.length, 'Hoy (español) sin errores JS ' + errs.join('/'));
        await ctx.close();
    }
    {
        const { ctx, p, errs } = await pagina({ mode: 'es-cn' });
        await p.evaluate(() => setModule('Clasicos-Chengyu')); await p.waitForTimeout(900);
        const ids = await p.evaluate(() => EMBEDDED_MODULE_DATA['Clasicos-Chengyu'].map(s => s.id));
        const resp = (id, txt) => p.evaluate(([id, txt]) => { const f = getFiltered(); state.currentIndex = f.findIndex(s => s.id === id); renderCurrentSentence();
            const shown = document.getElementById('sentence-text').textContent;
            document.getElementById('answer-input').value = txt; checkAnswer(); return { shown, res: state.lastResult }; }, [id, txt]);
        for (let i = 0; i < E.length; i++) {
            const e = EP[i];
            if (e.id !== ids[i]) { ok(false, 'zh · orden de id: la tarjeta ' + i + ' es ' + ids[i] + ' y la fuente dice ' + e.id); continue; }
            let r = await resp(ids[i], e.zh);
            ok(r.res === 'correct' && r.shown.includes('___') && !r.shown.includes(e.zh), 'zh · ' + e.zh + ': el hueco es el chengyu entero y se acepta en simplificado (' + r.res + ') · «' + r.shown + '»');
            r = await resp(ids[i], e.zhT); ok(r.res === 'correct', 'zh · ' + e.zh + ': y en tradicional «' + e.zhT + '» (' + r.res + ')');
            // el pinyin de la tarjeta (#pinyin-display) es el guardado: el literal de GOLD («de» y no «dì»)
            const pd = await p.evaluate((id) => { state.showPinyin = true; const f = getFiltered(); state.currentIndex = f.findIndex(s => s.id === id); renderCurrentSentence();
                const el = document.getElementById('pinyin-display'); return { txt: el.textContent, oculto: el.classList.contains('hidden'), stored: f[state.currentIndex].pinyin }; }, ids[i]);
            ok(!pd.oculto && pd.txt === pd.stored && !/(^| )(dì|xuè)( |$)/.test(pd.txt) && (GOLD[e.zh] === undefined || pd.txt === GOLD[e.zh]), 'zh · ' + e.zh + ': #pinyin-display = el pinyin guardado' + (GOLD[e.zh] !== undefined ? ' (= el valor literal, sin «dì» ni «xuè»)' : ''));
        }
        ok(!errs.length, 'Hoy (chino) sin errores JS ' + errs.join('/'));
        await ctx.close();
    }

    // 6) «Leer lección» (CR_open con la oración practicada) y el quiz del lector
    {
        const { ctx, p, errs } = await pagina();
        let bien = 0, detalle = [];
        for (let i = 0; i < E.length; i++) {
            const r = await p.evaluate((i) => { const row = EMBEDDED_MODULE_DATA['Clasicos-Chengyu'][i]; CR_open('Clasicos-Chengyu', row);
                const hit = document.querySelector('#cr-hit'); return { flash: CR_DEBUG.flash, zh: hit ? hit.querySelector('.lq-line-zh').textContent : null }; }, i);
            if (r.flash && r.zh === EP[i].zh) bien++; else detalle.push(EP[i].zh + '→' + r.zh);
        }
        ok(bien === E.length, '«Leer lección» desde la oración practicada salta a la línea de su chengyu (' + bien + '/' + E.length + ') ' + detalle.join(' '));
        await p.evaluate(() => document.getElementById('cr-close').click()); await abrirLector(p);
        await p.click('#cr-practice'); await p.waitForTimeout(300);
        let q = await p.evaluate(() => CR_DEBUG.quiz);
        ok(q.active && q.items === E.length, 'quiz del lector: ' + E.length + ' preguntas (una por chengyu)');
        const propios = new Set(E.map(e => e.zh)); let buenas = 0, fb = 0;
        for (let i = 0; i < E.length; i++) {
            const v = await p.evaluate(() => ({ opts: [...document.querySelectorAll('#cq-opts .lq-opt-zh')].map(x => x.textContent), zh: document.getElementById('cq-zh').textContent, idx: CR_DEBUG.quiz.idx }));
            if (v.opts.length === 3 && new Set(v.opts).size === 3 && v.opts.every(o => propios.has(o)) && v.opts.includes(EP[v.idx].zh) && v.zh.includes('？') && !v.zh.includes(EP[v.idx].zh) && v.idx === i) buenas++;
            await p.evaluate(() => document.querySelector('#cq-opts .lq-opt').click()); await p.waitForTimeout(60);
            if (await p.evaluate((s) => document.getElementById('cq-feedback').textContent.includes(s), EP[i].hueco_es)) fb++;
            await p.evaluate(() => document.getElementById('cq-next').click()); await p.waitForTimeout(80);
        }
        ok(buenas === E.length, 'quiz: cada pregunta muestra la frase con el hueco y 3 chengyu distintos de este módulo, con el correcto entre ellos (' + buenas + '/' + E.length + ')');
        ok(fb === E.length, 'quiz: al responder, la tarjeta de corrección muestra el significado del chengyu (' + fb + '/' + E.length + ')');
        ok(!errs.length, '«Leer lección» y quiz sin errores JS ' + errs.join('/'));
        await ctx.close();
    }
    await b.close();
    console.log('comprobaciones ' + n + ' · FAILS ' + fails);
    process.exit(fails ? 1 : 0);
})();
