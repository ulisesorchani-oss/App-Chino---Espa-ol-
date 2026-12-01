// tests/pinyin-particulas.test.js — capa C de pinyinFor (pinyin-familias.js): las partículas 地 y 得, el sufijo 著 y 一针见血 (血 «xiě»).
// pinyin-pro lee 地 «dì», 得 «dé» y 著 «zhù» casi siempre. Medido sobre los datos de la app: «慢慢地走» y «说得对» salen «dì» / «dé» (deben ser «de»), y en tradicional
// «拿著» / «著急» salen «zhù» (deben ser «zhe» / «zháo»). Como pinyinFor recibe TEXTO LIBRE («Pronunciación libre», textos personales), la regla es «por defecto + excepciones»:
// lo que se prueba acá es tanto lo que cambia como lo que NO debe cambiar.
//   a. 地 adverbial → «de» (simplificado y tradicional)
//   b. 地 como sustantivo sigue «dì»: 这块地, 一片地, 地 al final de la frase, 地 suelto, 土地 / 地方 / 当地 / 地铁, 天长地久
//   c. 得 de complemento → «de» (说得对, 美得沉鱼落雁, 高兴得跳了起来, 看得见, 受得了)
//   d. 得 con «dé» NO cambia: 不得不, 得到, 取得, 难得, 心得, 得意, 得罪, 得分, 了不得, 不得已, 适得其反, 获得, 赢得, 值得… y 我得了病 («dé le»: 得 + 了 se deja como estaba)
//   e. 非得 / 总得 son «děi» (我得 + verbo queda afuera, ver docs/pendientes-app.md «Para el docente (pinyin)»)
//   f. 著 en tradicional: «zhe» (拿著, 笑著), «zháo» (睡著, 著急), «zhuó» (著手); «zhù» en 著名, 著作, 顯著, 巨著
//   g. 一针见血 → «xiě» (血 suelto y 流血 siguen «xuè»)
//   h. las 12 lecturas que 成语 corregía a mano: ahora las da pinyinFor SOLA, con el valor esperado LITERAL acá; y 赢得 (frase 13) sigue «dé»
//   i. contra el vocabulario HSK/TOCFL de la app: cada palabra con «dì» / «dé» / «zhù» sigue leyéndose así dentro de una frase, y las de 得 neutro siguen «de»
//   j. la familia TOCFL y pinyinItemsFor (la alineación 1:1 del Lector) no se rompen
// PART_MUTADO=<archivo>: sirve ese archivo en lugar de pinyin-familias.js (lo usa pinyin-particulas-mutaciones.test.js para probar que esta suite se pone roja).
// Se MIDE en el navegador (Chromium) llamando a pinyinFor / pinyinItemsFor. No toca app.js, el SRS ni checkAnswer.
const fs = require('fs');
const { chromium, LAUNCH, APP_URL } = require('./lib/env');
let n = 0, fails = 0;
const ok = (c, m) => { n++; console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

// [texto, carácter, ocurrencia (0 = la primera), lectura esperada del carácter]
const A_DI_DE = [
  ['他慢慢地走了', '地', 0, 'de'], ['她高兴地笑了', '地', 0, 'de'], ['她高興地笑了', '地', 0, 'de'], ['一分一分地过去', '地', 0, 'de'], ['一分一分地過去', '地', 0, 'de'],
  ['自然地邀请他', '地', 0, 'de'], ['自然地邀請他', '地', 0, 'de'], ['一只羊一只羊地来', '地', 0, 'de'], ['一隻羊一隻羊地來', '地', 0, 'de'],
  ['他一本正经地说', '地', 0, 'de'], ['他一本正經地說', '地', 0, 'de'], ['她全心全意地爱着家人', '地', 0, 'de'], ['她全心全意地愛著家人', '地', 0, 'de'],
  ['意犹未尽地交流着', '地', 0, 'de'], ['意猶未盡地交流著', '地', 0, 'de'], ['他饿坏了，狼吞虎咽地吃了三碗饭', '地', 0, 'de'], ['他餓壞了，狼吞虎嚥地吃了三碗飯', '地', 0, 'de']
];
const B_DI_DI = [
  ['这块地很大', '地', 0, 'dì'], ['這塊地很大', '地', 0, 'dì'], ['一片地', '地', 0, 'dì'], ['一亩地很肥', '地', 0, 'dì'], ['他在种地。', '地', 0, 'dì'], ['这是我们的地', '地', 0, 'dì'],
  ['这块地，很大', '地', 0, 'dì'], ['农民的地的价格', '地', 0, 'dì'], ['地', '地', 0, 'dì'], ['土地', '地', 0, 'dì'], ['这里的土地很肥', '地', 0, 'dì'], ['地方', '地', 0, 'dì'],
  ['他的地方很好', '地', 0, 'dì'], ['当地人很热情', '地', 0, 'dì'], ['當地人很熱情', '地', 0, 'dì'], ['天长地久', '地', 0, 'dì'], ['他坐在地上', '地', 0, 'dì'], ['地铁很方便', '地', 0, 'dì'],
  ['這片地裡種著菜', '地', 0, 'dì'], ['他在这块地。', '地', 0, 'dì']
];
const C_DE_DE = [
  ['你说得对', '得', 0, 'de'], ['你說得對', '得', 0, 'de'], ['他跑得很快', '得', 0, 'de'], ['她美得沉鱼落雁', '得', 0, 'de'], ['她美得沉魚落雁', '得', 0, 'de'],
  ['高兴得跳了起来', '得', 0, 'de'], ['高興得跳了起來', '得', 0, 'de'], ['累得不得了', '得', 0, 'de'], ['看得见', '得', 0, 'de'], ['看得見', '得', 0, 'de'], ['用得着', '得', 0, 'de'],
  ['睡得太少会影响', '得', 0, 'de'], ['这点苦我受得了', '得', 0, 'de'], ['你学得很快', '得', 0, 'de'], ['他说得不好', '得', 0, 'de'],
  ['我舍不得', '得', 0, 'de'], ['怪不得他走了', '得', 0, 'de'], ['我恨不得马上走', '得', 0, 'de'], ['我看得出来', '得', 0, 'de']
];
const D_DE_DE_NO = [   // 得 con «dé»: NO cambia (los 11 de la lista del pedido, más los del vocabulario y otros comunes)
  ['我不得不走', '得', 0, 'dé'], ['你得到了', '得', 0, 'dé'], ['他取得了成功', '得', 0, 'dé'], ['很难得', '得', 0, 'dé'], ['很難得', '得', 0, 'dé'], ['他的心得', '得', 0, 'dé'],
  ['她很得意', '得', 0, 'dé'], ['他得罪了我', '得', 0, 'dé'], ['他得分了', '得', 0, 'dé'], ['这太了不得了', '得', 0, 'dé'], ['他不得已走了', '得', 0, 'dé'], ['适得其反', '得', 0, 'dé'],
  ['事情适得其反', '得', 0, 'dé'], ['事情適得其反', '得', 0, 'dé'], ['我得了病', '得', 0, 'dé'], ['累得不得了', '得', 1, 'dé'], ['他获得了第一名', '得', 0, 'dé'], ['他獲得了第一名', '得', 0, 'dé'],
  ['他赢得了比赛', '得', 0, 'dé'], ['他贏得了比賽', '得', 0, 'dé'], ['这很值得', '得', 0, 'dé'], ['他只得走', '得', 0, 'dé'], ['他得以离开', '得', 0, 'dé'], ['我得知了', '得', 0, 'dé'],
  ['他得出结论', '得', 0, 'dé'], ['他不得而知', '得', 0, 'dé'], ['心安理得', '得', 0, 'dé'], ['哭笑不得', '得', 0, 'dé'], ['多劳多得', '得', 0, 'dé'], ['难得一见', '得', 0, 'dé'],
  ['他得病了', '得', 0, 'dé'], ['他得了冠军', '得', 0, 'dé'],
  ['任何人不得入内', '得', 0, 'dé'], ['游客不得进入', '得', 0, 'dé'], ['不得入内', '得', 0, 'dé'], ['禁止吸烟，不得入内', '得', 0, 'dé']   // 不得 prohibitivo: «bù dé»
];
const E_DEI = [['你非得去', '得', 0, 'děi'], ['他总得吃饭', '得', 0, 'děi'], ['我非得走', '得', 0, 'děi'], ['你們總得吃飯', '得', 0, 'děi'], ['他非得要去', '得', 0, 'děi']];
const F_ZHE = [
  ['拿著书', '著', 0, 'zhe'], ['拿著書', '著', 0, 'zhe'], ['拿着书', '着', 0, 'zhe'], ['他睡著了', '著', 0, 'zháo'], ['很著急', '著', 0, 'zháo'], ['著手做', '著', 0, 'zhuó'], ['笑著說', '著', 0, 'zhe'],
  ['她笑著说', '著', 0, 'zhe'], ['著名的人', '著', 0, 'zhù'], ['这部著作', '著', 0, 'zhù'], ['顯著的變化', '著', 0, 'zhù'], ['他的巨著', '著', 0, 'zhù'], ['卓著的成绩', '著', 0, 'zhù']
];
const G_XIE = [['一针见血', '血', 0, 'xiě'], ['一針見血', '血', 0, 'xiě'], ['他的评论一针见血', '血', 0, 'xiě'], ['流血', '血', 0, 'xuè'], ['血', '血', 0, 'xuè'], ['他吐血了', '血', 0, 'xuè']];
// h. valores LITERALES (los de las 12 correcciones manuales que tenía 成语): [frase, pinyin completo]
const H_GOLDEN = [
  ['听了他的建议，经理不以为然地摇了摇头。', 'tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。'],
  ['为了准备考试，他废寝忘食地复习。', 'wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。'],
  ['他一本正经地说自己是外星人，大家都笑了。', 'tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。'],
  ['他迫不及待地打开了礼物。', 'tā pò bù jí dài de dǎ kāi le lǐ wù 。'],
  ['她全心全意地爱着自己的家人。', 'tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。'],
  ['他理直气壮地说，这不是他的错。', 'tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。'],
  ['她小心翼翼地走在冰上。', 'tā xiǎo xīn yì yì de zǒu zài bīng shàng 。'],
  ['临走时，她依依不舍地望着老同学。', 'lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。'],
  ['她美得沉鱼落雁，大家都看呆了。', 'tā měi de chén yú luò yàn ， dà jiā dōu kàn dāi le 。'],
  ['他的评论一针见血，大家都沉默了。', 'tā de píng lùn yì zhēn jiàn xiě ， dà jiā dōu chén mò le 。'],
  ['他饿坏了，狼吞虎咽地吃了三碗饭。', 'tā è huài le ， láng tūn hǔ yàn de chī le sān wǎn fàn 。'],
  ['一针见血', 'yì zhēn jiàn xiě'],
  // 赢得 (dé, correcto) NO se toca; ni los «de» que ya salían bien
  ['对她来说，赢得这场比赛轻而易举。', 'duì tā lái shuō ， yíng dé zhè chǎng bǐ sài qīng ér yì jǔ 。']
];

(async () => {
  const b = await chromium.launch({ ...LAUNCH });
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: 'block' });
  await ctx.addInitScript(() => { localStorage.setItem('ac_onboarding_done_v2', '1'); localStorage.setItem('ac_seen_modsheet', '1'); });
  if (process.env.PART_MUTADO) await ctx.route(/pinyin-familias\.js/, (r) => r.fulfill({ status: 200, contentType: 'application/javascript', body: fs.readFileSync(process.env.PART_MUTADO, 'utf8') }));
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(APP_URL); await p.waitForTimeout(1500);
  const lect = (casos, fam) => p.evaluate(([cs, fam]) => cs.map(([t, c, k]) => { const ch = Array.from(t); let idx = -1, cnt = 0; for (let i = 0; i < ch.length; i++) if (ch[i] === c) { if (cnt === k) { idx = i; break; } cnt++; }
    return idx < 0 ? null : pinyinFor(t, fam || 'hsk').split(' ')[idx]; }), [casos, fam]);
  const correr = async (nombre, casos, fam) => {
    const r = await lect(casos, fam); let mal = [];
    casos.forEach(([t, c, k, e], i) => { if (e !== null && r[i] !== e) mal.push(t + ' [' + c + '] ' + r[i] + ' (esperado ' + e + ')'); });
    ok(mal.length === 0, nombre + ': ' + casos.length + ' casos' + (mal.length ? ' · MAL: ' + mal.join(' | ') : ''));
    return r;
  };
  await correr('a. 地 adverbial → «de» (simplificado y tradicional)', A_DI_DE);
  await correr('b. 地 como sustantivo sigue «dì» (这块地, 一片地, 地 al final, 土地, 地方, 当地, 天长地久, 地上, 地铁)', B_DI_DI);
  await correr('c. 得 de complemento → «de»', C_DE_DE);
  await correr('d. 得 con «dé» NO cambia (不得不, 得到, 取得, 难得, 心得, 得意, 得罪, 得分, 了不得, 不得已, 适得其反, 我得了病…)', D_DE_DE_NO);
  await correr('e. 非得 / 总得 son «děi»', E_DEI);
  await correr('f. 著: «zhe» / «zháo» / «zhuó» como sufijo o verbo, «zhù» en 著名 / 著作 / 顯著 / 巨著', F_ZHE);
  await correr('g. 一针见血 → «xiě»; 血 suelto y 流血 siguen «xuè»', G_XIE);
  // los casos puntuales del pedido, por separado para que el mensaje los nombre
  const r1 = await lect([['我不得不走', '得', 0], ['我得了病', '得', 0], ['这块地很大', '地', 0], ['一片地', '地', 0], ['他在种地。', '地', 0]]);
  ok(r1[0] === 'dé' && r1[1] === 'dé', 'd. caso negativo pedido: 不得不 → «bù dé bù» y 我得了病 → «wǒ dé le bìng» (得 + 了 se deja como estaba) (' + r1.slice(0, 2).join(' | ') + ')');
  ok(r1[2] === 'dì' && r1[3] === 'dì' && r1[4] === 'dì', 'b. caso pedido: 地 sustantivo sigue «dì» en 这块地很大, 一片地 y 地 al final de la frase (' + r1.slice(2).join(' | ') + ')');

  // h. goldens literales
  const gold = await p.evaluate((hs) => hs.map(([t]) => pinyinFor(t, 'hsk')), H_GOLDEN);
  const malG = []; H_GOLDEN.forEach(([t, e], i) => { if (gold[i] !== e) malG.push(t + ' → «' + gold[i] + '» (esperado «' + e + '»)'); });
  ok(malG.length === 0, 'h. las ' + H_GOLDEN.length + ' lecturas que 成语 corregía a mano las da pinyinFor SOLA (valor literal; 赢得 sigue «dé»)' + (malG.length ? ' · MAL: ' + malG.join(' | ') : ''));

  // i. contra el vocabulario HSK/TOCFL
  const voc = await p.evaluate(() => {
    const V = Object.keys(EMBEDDED_MODULE_DATA).filter((k) => /^(HSK|TOCFL-)/.test(k)).flatMap((k) => EMBEDDED_MODULE_DATA[k]).filter(Array.isArray);
    const N = (x) => String(x || '').normalize('NFC'), mal = [], malN = []; let nDi = 0, nDe = 0, nZhu = 0, nNeu = 0;
    const palabrasDe = new Set(V.filter((r) => r[0].includes('得') && /dé/.test(N(r[2]))).map((r) => r[0]));
    const lee = (w, c) => { const t = '他的' + w + '很好', ch = Array.from(t), a = pinyinFor(t, 'hsk').split(' '); return ch.map((x, i) => (x === c ? a[i] : null)).filter((x) => x !== null); };
    // lectura de pinyin-pro SOLA (lo que había antes de la capa C): una palabra del vocabulario con «dé» no puede pasar a «de» (落得 ya sale «de» hoy: queda igual)
    const leeBase = (w, c) => { const t = '他的' + w + '很好', ch = Array.from(t), a = pinyinPro.pinyin(simpForPinyin(t), { type: 'array' }); return ch.map((x, i) => (x === c ? a[i] : null)).filter((x) => x !== null); };
    for (const r of V) {
      const w = r[0], pn = N(r[2]); if (Array.from(w).length < 2) continue;
      if (w.includes('地') && /dì/.test(pn)) { nDi++; lee(w, '地').forEach((x) => { if (x !== 'dì') mal.push(w + ' 地→' + x); }); }
      if (w.includes('得') && /dé/.test(pn)) { nDe++; const L = lee(w, '得'), B = leeBase(w, '得'); L.forEach((x, k) => { if (x !== B[k]) mal.push(w + ' 得: pinyin-pro «' + B[k] + '» → «' + x + '»'); }); }
      if (w.includes('著') && /zhù/.test(pn)) { nZhu++; lee(w, '著').forEach((x) => { if (x !== 'zhù') mal.push(w + ' 著→' + x); }); }
      // 得 neutro en el vocabulario (觉得, 记得, 看得见…): sigue «de» (salvo las que el vocabulario también trae con «dé»)
      if (w.includes('得') && !/dé|děi/.test(pn) && !palabrasDe.has(w)) { nNeu++; lee(w, '得').forEach((x) => { if (x !== 'de') malN.push(w + ' 得→' + x); }); }
    }
    return { nDi, nDe, nZhu, nNeu, mal, malN };
  });
  ok(voc.nDi > 60 && voc.nDe > 30 && voc.nZhu >= 5 && voc.mal.length === 0, 'i. vocabulario: ' + voc.nDi + ' palabras con «dì», ' + voc.nDe + ' con «dé» (sin cambio respecto de pinyin-pro) y ' + voc.nZhu + ' con «zhù» siguen leyéndose así dentro de una frase' + (voc.mal.length ? ' · MAL: ' + voc.mal.join(' | ') : ''));
  ok(voc.nNeu > 20 && voc.malN.length === 0, 'i. vocabulario: ' + voc.nNeu + ' palabras con 得 neutro (觉得, 记得, 看得见, 舍不得…) siguen «de»' + (voc.malN.length ? ' · MAL: ' + voc.malN.join(' | ') : ''));

  // j. TOCFL y alineación 1:1
  const t = await p.evaluate(() => ({ tocfl: pinyinFor('他跑得很快，慢慢地走', 'tocfl'), items: (() => { const x = pinyinItemsFor('她拿著書，笑著說。', 'hsk'), ch = Array.from('她拿著書，笑著說。'); return x && x.length === ch.length ? x.map((i) => i.origin + ':' + i.pinyin).join(' ') : null; })() }));
  ok(/pǎo de hěn kuài/.test(t.tocfl) && /màn màn de zǒu/.test(t.tocfl), 'j. la familia TOCFL también da «de» (' + t.tocfl + ')');
  ok(t.items !== null && /著:zhe/.test(t.items) && /她:tā/.test(t.items), 'j. pinyinItemsFor conserva el 1:1 y el carácter original (著), con «zhe» (' + t.items + ')');

  // límites conocidos (informativos, sin contar): 我得 + verbo («děi») NO se resuelve
  const lim = await p.evaluate(() => ['我星期一得交作业', '人们过河得绕很远', '我们得走了'].map((x) => x + ' → ' + pinyinFor(x, 'hsk')));
  console.log('INFO límite conocido (sin resolver; debería ser «děi»; va a «Para el docente (pinyin)»): ' + lim.join(' · '));

  ok(errs.length === 0, 'sin errores JS ' + errs.slice(0, 3).join(' | '));
  await b.close();
  console.log('comprobaciones ' + n + ' · FAILS ' + fails + (fails ? '' : ' · TODO OK'));
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
