// tests/pinyin-neutro.test.js — capa D de pinyinFor (pinyin-familias.js): 子 sufijo → tono NEUTRO («zi») y 收拾 («shōu shi» en HSK, «shōu shí» en TOCFL).
// pinyin-pro lee «zǐ» en muchas palabras con 子 sufijo (虫子, 饺子, 肚子, 鞋子, 箱子, 勺子…). Medido sobre el vocabulario HSK 1-9 (132 palabras en -子): hoy 85 bien y 47 mal.
// Como pinyinFor recibe TEXTO LIBRE («Pronunciación libre», textos personales), la regla es «子 → zi salvo la lista cerrada de «zǐ»» (PINYIN_ZI_PALABRAS), no una tabla de palabras.
// Lo que se prueba es tanto lo que cambia como lo que NO debe cambiar:
//   a. 子 sufijo → «zi» (simplificado y tradicional), también en palabras que NO están en los datos (勺子, 袖子, 领子…: se comprueba que no estén)
//   b. 子 «zǐ» NO cambia: 孔子, 君子, 子女, 电子, 瓜子 / 莲子 / 棋子 / 精子 / 卵子, 弟子 / 学子 / 赤子 / 仙子 / 诸子, 甲子 / 庚子 / 子时, 知识分子, y 子 después de un signo (。子不学)
//   c. palabras que EMPIEZAN con 子 y las precede otro carácter: 我的子女, 他们的子孙, 这些子弹, 的子夜 → «zǐ» (la lista se mira por palabra que CONTENGA el 子, no solo por las que terminan en él)
//   d. ante la duda no se corrige: 老子 sigue «zǐ» (papá / el filósofo: «Para el docente (pinyin)»); 小子, 孙子 y 儿子 ya salían neutros y siguen así
//   e. 收拾: «shōu shi» en HSK, «shōu shí» en TOCFL (diferencia regional); 拾起, 拾金不昧 y 拾取 siguen «shí»
//   f. contra el vocabulario HSK de la app: cada palabra en -子 se lee como el vocabulario (neutra o «zǐ»), y las lecturas de las frases que cambian, con el valor esperado LITERAL
//   g. la familia TOCFL y pinyinItemsFor (la alineación 1:1 del Lector) no se rompen
// PART_MUTADO=<archivo>: sirve ese archivo en lugar de pinyin-familias.js (lo usa pinyin-neutro-mutaciones.test.js para probar que esta suite se pone roja).
// Se MIDE en el navegador (Chromium) llamando a pinyinFor / pinyinItemsFor. No toca app.js, el SRS ni checkAnswer.
const fs = require('fs');
const { chromium, LAUNCH, APP_URL } = require('./lib/env');
let n = 0, fails = 0;
const ok = (c, m) => { n++; console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

// [texto, carácter, ocurrencia (0 = la primera), lectura esperada del carácter]
const A_ZI = [
  ['桌子', '子', 0, 'zi'], ['这张桌子很大', '子', 0, 'zi'], ['虫子', '子', 0, 'zi'], ['蟲子', '子', 0, 'zi'], ['墙上有一只虫子', '子', 0, 'zi'], ['小伙子', '子', 0, 'zi'], ['小夥子', '子', 0, 'zi'],
  ['鞋子', '子', 0, 'zi'], ['這雙鞋子太貴了', '子', 0, 'zi'], ['饺子', '子', 0, 'zi'], ['餃子', '子', 0, 'zi'], ['我们包饺子', '子', 0, 'zi'], ['我們包餃子', '子', 0, 'zi'],
  ['肚子', '子', 0, 'zi'], ['我肚子疼', '子', 0, 'zi'], ['箱子', '子', 0, 'zi'], ['放回箱子里', '子', 0, 'zi'], ['孩子', '子', 0, 'zi'], ['他有两个孩子', '子', 0, 'zi'], ['他有兩個孩子', '子', 0, 'zi'],
  ['孩子们跑过桥', '子', 0, 'zi'], ['孩子們跑過橋', '子', 0, 'zi'], ['日子', '子', 0, 'zi'], ['样子', '子', 0, 'zi'], ['樣子', '子', 0, 'zi'], ['种子', '子', 0, 'zi'], ['種子', '子', 0, 'zi'],
  ['橙子', '子', 0, 'zi'], ['椰子', '子', 0, 'zi'], ['妻子', '子', 0, 'zi'], ['例子', '子', 0, 'zi'], ['裤子', '子', 0, 'zi'], ['輪子', '子', 0, 'zi'],
  ['孩子和饺子', '子', 1, 'zi'], ['鞋子和裤子', '子', 1, 'zi'],                      // dos 子 en la misma frase: cada uno por separado
  ['我的孩子', '子', 0, 'zi'], ['他们的孩子', '子', 0, 'zi']                           // 的 antes de la palabra: el carácter anterior a 子 sigue siendo 孩
];
// palabras que NO están en los datos de la app (se comprueba abajo, en el navegador): el caso que importa de una regla frente a una tabla
const FUERA_DE_DATOS = ['勺子', '袖子', '领子', '扣子', '谱子', '傻子', '鞭子', '瞎子', '轿子'];
const B_ZI3 = [   // 子 con «zǐ»: NO cambia
  ['孔子', '子', 0, 'zǐ'], ['孔子说', '子', 0, 'zǐ'], ['孟子', '子', 0, 'zǐ'], ['庄子', '子', 0, 'zǐ'], ['荀子', '子', 0, 'zǐ'], ['墨子', '子', 0, 'zǐ'], ['韩非子', '子', 0, 'zǐ'],
  ['君子', '子', 0, 'zǐ'], ['君子和而不同', '子', 0, 'zǐ'], ['谦谦君子', '子', 0, 'zǐ'], ['夫子', '子', 0, 'zǐ'], ['天子', '子', 0, 'zǐ'], ['太子', '子', 0, 'zǐ'], ['王子', '子', 0, 'zǐ'], ['公子', '子', 0, 'zǐ'],
  ['才子', '子', 0, 'zǐ'], ['游子', '子', 0, 'zǐ'], ['孝子', '子', 0, 'zǐ'], ['男子', '子', 0, 'zǐ'], ['女子', '子', 0, 'zǐ'], ['父子', '子', 0, 'zǐ'], ['母子', '子', 0, 'zǐ'], ['长子', '子', 0, 'zǐ'],
  ['电子', '子', 0, 'zǐ'], ['电子邮件', '子', 0, 'zǐ'], ['電子郵件', '子', 0, 'zǐ'], ['原子', '子', 0, 'zǐ'], ['分子', '子', 0, 'zǐ'], ['量子', '子', 0, 'zǐ'], ['粒子', '子', 0, 'zǐ'], ['离子', '子', 0, 'zǐ'], ['质子', '子', 0, 'zǐ'],
  ['知识分子', '子', 0, 'zǐ'], ['知識分子', '子', 0, 'zǐ'],
  // 子 «semilla / pieza» (pedido): 瓜子 莲子 棋子 精子 卵子 松子
  ['瓜子', '子', 0, 'zǐ'], ['莲子', '子', 0, 'zǐ'], ['蓮子', '子', 0, 'zǐ'], ['棋子', '子', 0, 'zǐ'], ['精子', '子', 0, 'zǐ'], ['卵子', '子', 0, 'zǐ'], ['松子', '子', 0, 'zǐ'], ['她爱吃瓜子', '子', 0, 'zǐ'],
  // 子 de persona culta (pedido): 弟子 学子 赤子 仙子 诸子
  ['弟子', '子', 0, 'zǐ'], ['他的弟子很多', '子', 0, 'zǐ'], ['学子', '子', 0, 'zǐ'], ['學子', '子', 0, 'zǐ'], ['赤子', '子', 0, 'zǐ'], ['赤子之心', '子', 0, 'zǐ'], ['仙子', '子', 0, 'zǐ'], ['诸子', '子', 0, 'zǐ'], ['諸子百家', '子', 0, 'zǐ'],
  // 子 como rama terrestre (pedido): 甲子 庚子 子时
  ['甲子', '子', 0, 'zǐ'], ['六十甲子', '子', 0, 'zǐ'], ['庚子', '子', 0, 'zǐ'], ['庚子年', '子', 0, 'zǐ'], ['午夜的子时', '子', 0, 'zǐ'], ['子时', '子', 0, 'zǐ'],
  // 子 sin carácter chino a la izquierda: queda como pinyin-pro (子曰 al principio; después de un signo no es sufijo)
  ['子曰：学而时习之', '子', 0, 'zǐ'], ['孔子说：「子不学，非也。」', '子', 1, 'zǐ'], ['他说。子不学，非也。', '子', 0, 'zǐ'], ['子', '子', 0, 'zǐ']
];
const C_INICIAL = [   // palabras que EMPIEZAN con 子 y las precede otro carácter (pedido): «zǐ»; cada una con su mutación
  ['我的子女', '子', 0, 'zǐ'], ['我們的子女', '子', 0, 'zǐ'], ['他们的子孙', '子', 0, 'zǐ'], ['他們的子孫', '子', 0, 'zǐ'], ['这些子弹', '子', 0, 'zǐ'], ['這些子彈', '子', 0, 'zǐ'], ['的子夜', '子', 0, 'zǐ'],
  ['午夜的子夜', '子', 0, 'zǐ'], ['他们的子弟', '子', 0, 'zǐ'], ['她的子宫', '子', 0, 'zǐ'], ['子女', '子', 0, 'zǐ'], ['子孙', '子', 0, 'zǐ']
];
const D_DOCENTE = [   // ante la duda no se corrige
  ['老子', '子', 0, 'zǐ'], ['我老子说', '子', 0, 'zǐ'], ['老子说：道可道', '子', 0, 'zǐ'],     // 老子: «lǎozi» papá o «Lǎozǐ» el filósofo → queda como pinyin-pro
  ['小子', '子', 0, 'zi'], ['这小子很聪明', '子', 0, 'zi'], ['孙子', '子', 0, 'zi'], ['他的孙子', '子', 0, 'zi'], ['儿子', '子', 0, 'zi'], ['我的儿子', '子', 0, 'zi'], ['兒子', '子', 0, 'zi']   // ya salían neutros; 儿子 siempre «érzi»
];
// e. 收拾 y 拾: [texto, carácter, ocurrencia, esperado HSK, esperado TOCFL]
const E_SHI = [
  ['收拾', '拾', 0, 'shi', 'shí'], ['收拾东西', '拾', 0, 'shi', 'shí'], ['收拾東西', '拾', 0, 'shi', 'shí'], ['他在收拾房间', '拾', 0, 'shi', 'shí'], ['妈妈收拾好了', '拾', 0, 'shi', 'shí'],
  ['拾起', '拾', 0, 'shí', 'shí'], ['他拾起一本书', '拾', 0, 'shí', 'shí'], ['拾金不昧', '拾', 0, 'shí', 'shí'], ['拾金不昧的人', '拾', 0, 'shí', 'shí'], ['拾取', '拾', 0, 'shí', 'shí'], ['拾', '拾', 0, 'shí', 'shí'],
  ['拾荒者', '拾', 0, 'shí', 'shí'], ['拾级而上', '拾', 0, 'shí', 'shí']
];
// f. valores LITERALES (frases de la app cuyas lecturas cambian): [frase, pinyin completo en HSK]
const F_GOLDEN = [
  ['这家饺子店很有名。', 'zhè jiā jiǎo zi diàn hěn yǒu míng 。'],
  ['這家餃子店很有名。', 'zhè jiā jiǎo zi diàn hěn yǒu míng 。'],
  ['小林小心地把信收好，放回箱子里。', 'xiǎo lín xiǎo xīn de bǎ xìn shōu hǎo ， fàng huí xiāng zi lǐ 。'],
  ['孩子们跑过桥去上学，只要二十分钟。', 'hái zi men pǎo guò qiáo qù shàng xué ， zhǐ yào èr shí fēn zhōng 。'],
  ['他有两个孩子', 'tā yǒu liǎng gè hái zi'],
  ['這雙鞋子太貴了，可以便宜一點嗎？', 'zhè shuāng xié zi tài guì le ， kě yǐ pián yi yì diǎn ma ？'],
  ['我肚子疼', 'wǒ dù zi téng'],
  ['奶奶包饺子，我来收拾桌子。', 'nǎi nai bāo jiǎo zi ， wǒ lái shōu shi zhuō zi 。'],
  ['他拾起一本书，把东西收拾好。', 'tā shí qǐ yì běn shū ， bǎ dōng xi shōu shi hǎo 。'],
  // lo que NO cambia
  ['孔子说：「君子和而不同」。', 'kǒng zǐ shuō ： 「 jūn zǐ hé ér bù tóng 」 。'],
  ['这些子弹和那些棋子。', 'zhè xiē zǐ dàn hé nà xiē qí zǐ 。'],
  ['我的子女和他们的子孙。', 'wǒ de zǐ nǚ hé tā men de zǐ sūn 。']
];

(async () => {
  const b = await chromium.launch({ ...LAUNCH });
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { localStorage.setItem('ac_onboarding_done_v2', '1'); localStorage.setItem('ac_seen_modsheet', '1'); });
  if (process.env.PART_MUTADO) await ctx.route(/pinyin-familias\.js/, (r) => r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(process.env.PART_MUTADO, 'utf8') }));
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(APP_URL); await p.waitForTimeout(1500);
  // TOCFL necesita su tabla cargada (carga perezosa)
  await p.evaluate(() => ensureTocflPinyin());
  const lect = (casos, fam) => p.evaluate(([cs, fam]) => cs.map(([t, c, k]) => { const ch = Array.from(t); let idx = -1, cnt = 0; for (let i = 0; i < ch.length; i++) if (ch[i] === c) { if (cnt === k) { idx = i; break; } cnt++; }
    return idx < 0 ? null : pinyinFor(t, fam || 'hsk').split(' ')[idx]; }), [casos, fam]);
  const correr = async (nombre, casos, fam) => {
    const r = await lect(casos, fam); let mal = [];
    casos.forEach(([t, c, k, e], i) => { if (e !== null && r[i] !== e) mal.push(t + ' [' + c + '] ' + r[i] + ' (esperado ' + e + ')'); });
    ok(mal.length === 0, nombre + ': ' + casos.length + ' casos' + (mal.length ? ' · MAL: ' + mal.join(' | ') : ''));
    return r;
  };
  await correr('a. 子 sufijo → «zi» (simplificado y tradicional: 桌子, 虫子, 小伙子, 鞋子, 饺子, 肚子, 箱子, 孩子, 日子, 样子, 种子…)', A_ZI);
  // a. palabras que no están en los datos
  const fuera = await p.evaluate((ws) => {
    const V = new Set(); Object.keys(EMBEDDED_MODULE_DATA).forEach((k) => EMBEDDED_MODULE_DATA[k].forEach((r) => { if (Array.isArray(r)) { V.add(r[0]); if (r[1]) V.add(r[1]); } }));
    const raw = window.DICT_MINI || {}; Object.keys(raw).forEach((k) => V.add(k));
    return { enDatos: ws.filter((w) => V.has(w)), res: ws.map((w) => pinyinFor('他的' + w + '很好', 'hsk').split(' ').slice(2, 2 + Array.from(w).length).join(' ')) };
  }, FUERA_DE_DATOS);
  ok(fuera.enDatos.length === 0, 'a. las ' + FUERA_DE_DATOS.length + ' palabras de la prueba «fuera de los datos» NO están en el vocabulario ni en dict-mini' + (fuera.enDatos.length ? ': están ' + fuera.enDatos.join(', ') : ''));
  ok(fuera.res.every((s) => /zi$/.test(s)), 'a. palabras fuera de los datos (la regla las cubre; una tabla no): ' + FUERA_DE_DATOS.map((w, i) => w + ' → ' + fuera.res[i]).join(' · '));
  await correr('b. 子 «zǐ» NO cambia (孔子, 君子, 电子, 瓜子 / 莲子 / 棋子, 弟子 / 学子, 甲子 / 庚子 / 子时, 知识分子; 子 sin carácter chino a la izquierda)', B_ZI3);
  await correr('c. palabras que EMPIEZAN con 子 y las precede otro carácter (我的子女, 他们的子孙, 这些子弹, 的子夜) → «zǐ»', C_INICIAL);
  await correr('d. ante la duda no se corrige: 老子 sigue «zǐ»; 小子, 孙子 y 儿子 siguen neutros', D_DOCENTE);
  // los casos puntuales del pedido, por separado para que el mensaje los nombre
  const r1 = await lect([['我的子女', '子', 0], ['他们的子孙', '子', 0], ['这些子弹', '子', 0], ['的子夜', '子', 0]]);
  ok(r1.every((x) => x === 'zǐ'), 'c. caso pedido: 我的子女, 他们的子孙, 这些子弹 y 的子夜 → «zǐ» (' + r1.join(' | ') + ')');

  // e. 收拾 / 拾
  for (const [fam, i4, nombre] of [['hsk', 3, 'HSK («shōu shi»)'], ['tocfl', 4, 'TOCFL («shōu shí»)']]) {
    const casos = E_SHI.map(([t, c, k, h, tf]) => [t, c, k, fam === 'hsk' ? h : tf]);
    await correr('e. 收拾 en ' + nombre + '; 拾起, 拾金不昧, 拾取, 拾荒者 y 拾 suelto siguen «shí»', casos, fam);
  }
  const s = await p.evaluate(() => ({ h: pinyinFor('收拾', 'hsk'), t: pinyinFor('收拾', 'tocfl'), hi: pinyinItemsFor('收拾东西', 'hsk').map((x) => x.pinyin).join(' ') }));
  ok(s.h === 'shōu shi' && s.t === 'shōu shí' && s.hi === 'shōu shi dōng xi', 'e. 收拾: HSK «' + s.h + '», TOCFL «' + s.t + '» (diferencia regional, no va al docente); pinyinItemsFor «' + s.hi + '»');

  // f. goldens literales
  const gold = await p.evaluate((hs) => hs.map(([t]) => pinyinFor(t, 'hsk')), F_GOLDEN);
  const malG = []; F_GOLDEN.forEach(([t, e], i) => { if (gold[i] !== e) malG.push(t + ' → «' + gold[i] + '» (esperado «' + e + '»)'); });
  ok(malG.length === 0, 'f. las ' + F_GOLDEN.length + ' frases de la app (las que cambian y las que no) con su pinyin LITERAL' + (malG.length ? ' · MAL: ' + malG.join(' | ') : ''));

  // f. contra el vocabulario HSK: cada palabra terminada en 子 se lee como el vocabulario
  const voc = await p.evaluate(() => {
    const V = Object.keys(EMBEDDED_MODULE_DATA).filter((k) => /^HSK/.test(k)).flatMap((k) => EMBEDDED_MODULE_DATA[k]).filter(Array.isArray);
    const N = (x) => String(x || '').normalize('NFC').replace(/[ '’\-·]/g, '').toLowerCase();
    const mal = []; let nNeu = 0, nZi3 = 0; const vistas = new Set();
    for (const r of V) {
      const w = r[0], pn = N(r[2]);
      if (!/子$/.test(w) || Array.from(w).length < 2 || vistas.has(w + pn)) continue; vistas.add(w + pn);
      const ref = /zi$/.test(pn) ? 'zi' : (/zǐ$/.test(pn) ? 'zǐ' : null); if (!ref) continue;
      const t = '他的' + w + '很好', a = pinyinFor(t, 'hsk').split(' '), ult = a[1 + Array.from(w).length];
      if (ref === 'zi') nNeu++; else nZi3++;
      if (ult !== ref) mal.push(w + ' ' + ult + ' (vocabulario «' + ref + '»)');
    }
    return { nNeu, nZi3, mal };
  });
  ok(voc.nNeu > 60 && voc.nZi3 >= 3 && voc.mal.length === 0, 'f. vocabulario HSK: ' + voc.nNeu + ' palabras en -子 con «zi» y ' + voc.nZi3 + ' con «zǐ» se leen como el vocabulario dentro de una frase' + (voc.mal.length ? ' · MAL: ' + voc.mal.join(' | ') : ''));

  // g. TOCFL y alineación 1:1
  const t = await p.evaluate(() => ({ tocfl: pinyinFor('这个孩子有一只虫子', 'tocfl'), hsk: pinyinFor('这个孩子有一只虫子', 'hsk'), items: (() => { const x = pinyinItemsFor('他的孩子拿著瓜子。', 'hsk'), ch = Array.from('他的孩子拿著瓜子。'); return x && x.length === ch.length ? x.map((y) => y.origin + ':' + y.pinyin).join(' ') : null; })() }));
  ok(/hái zi/.test(t.tocfl) && /chóng zi/.test(t.tocfl) && t.tocfl === t.hsk, 'g. la familia TOCFL también da «zi» (' + t.tocfl + ')');
  ok(t.items !== null && /孩:hái/.test(t.items) && /子:zi/.test(t.items) && /子:zǐ/.test(t.items), 'g. pinyinItemsFor conserva el 1:1 y el carácter original, con «zi» en 孩子 y «zǐ» en 瓜子 (' + t.items + ')');

  // límites conocidos (informativos, sin contar)
  const lim = await p.evaluate(() => ['孩子弹钢琴', '山田花子', '我姓李，名子'].map((x) => x + ' → ' + pinyinFor(x, 'hsk')));
  console.log('INFO límites conocidos (sin resolver; van a docs/pendientes-app.md): ' + lim.join(' · '));

  ok(errs.length === 0, 'sin errores JS ' + errs.slice(0, 3).join(' | '));
  await b.close();
  console.log('comprobaciones ' + n + ' · FAILS ' + fails + (fails ? '' : ' · TODO OK'));
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
