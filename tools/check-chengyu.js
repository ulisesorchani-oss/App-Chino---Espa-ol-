#!/usr/bin/env node
// tools/check-chengyu.js — valida el módulo «成语 Chengyu» (tools/chengyu/fuente.json → classics-chengyu.js + docs/revision-chengyu.md). Solo Node.
//   node tools/check-chengyu.js   → una línea por comprobación (✓ / ✗) y «comprobaciones N · FALLAS: k»; código 1 si algo falla
//   · cada zh tiene exactamente 4 caracteres chinos; sin duplicados (chengyu, ejemplos, ids)
//   · el nivel coincide con data/hsk7.json, hsk8.json y hsk9.json (si está en la lista, ese nivel; si no, 'aprox'; ninguno está en HSK 1-6)
//   · el tradicional es OpenCC s2tw del simplificado (chengyu, ejemplo y título de tema); sin OpenCC: «PARCIAL: …», nunca verde
//   · el ejemplo contiene el chengyu (una sola vez y ningún otro chengyu de la lista); hueco_es aparece una sola vez en ejemplo_es
//   · el pinyin guardado es el de pinyinFor(zh, 'hsk'); solo se aparta de él con correcciones DECLARADAS (py_corr / ej_py_corr: 地 dì→de, 血 xuè→xiě); py_diccionario solo difiere en el cambio de tono de 一 / 不
//   · revision: todo 'pendiente' (sin «revisado» ni «nativo»); sin 谚语; voseo; sin países en la interfaz
//   · regenerable: tools/build-chengyu.js da exactamente classics-chengyu.js y la hoja (fuera del bloque de constancia)
//   · cargado como en la app, los 9 clásicos de classics.js y su práctica no cambian; el módulo no suma una ruta muerta a DATA_SOURCES
//   · TEMAS: cada entrada tiene un `tema` que está en la lista fija (6, literal acá), ningún tema queda vacío, ningún chengyu está en dos temas; el reparto, el orden y la tabla chengyu→id son LITERALES (independientes del build)
//   · registro: orden de scripts de index.html, PRECACHE de sw.js, menú, MODULE_LABELS, CLASSICS_MODULES, CLASSICS_INFO
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), cp = require('child_process');
const B = require('./build-chengyu.js');
const ROOT = path.resolve(__dirname, '..');
const rd = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
let n = 0, fallas = 0;
const ok = (c, m) => { n++; if (c) console.log('✓ ' + m); else { fallas++; console.log('✗ ' + m); } };
const MOD = B.MOD, han = B.han;
const sinTono = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '');

const g = B.generar();
ok(!g.errores.length, 'la fuente se deriva sin errores' + (g.errores.length ? ': ' + g.errores.join(' | ') : ''));
if (g.errores.length) { console.log('\ncomprobaciones ' + n + ' · FALLAS: ' + fallas); process.exit(1); }
const E = g.d.E, F = g.d.F;
const js = fs.readFileSync(B.OUT_JS, 'utf8'), md = fs.readFileSync(B.OUT_MD, 'utf8');
ok(g.js === js, 'classics-chengyu.js = lo que genera tools/build-chengyu.js (no se editó a mano)');
ok(g.md === md, 'docs/revision-chengyu.md = lo que genera tools/build-chengyu.js (fuera del bloque de constancia)');
ok(/GENERADO por tools\/build-chengyu\.js[^\n]*NO editar a mano/.test(js), 'el archivo generado lleva el encabezado «GENERADO … NO editar a mano»');

// ── la fuente ──
const malLargo = E.filter(e => han(e.zh).length !== 4 || Array.from(e.zh).length !== 4 || han(e.zhT).length !== 4 || Array.from(e.zhT).length !== 4).map(e => e.zh);
ok(!malLargo.length, 'todos los chengyu tienen exactamente 4 caracteres chinos (simplificado y tradicional)' + (malLargo.length ? ': ' + malLargo.join(' ') : ''));
const dup = (a) => a.filter((x, i) => a.indexOf(x) !== i);
ok(!dup(E.map(e => e.zh)).length && !dup(E.map(e => e.zhT)).length, 'sin chengyu duplicados');
ok(!dup(E.map(e => e.ejemplo_zh)).length && !dup(E.map(e => e.ejemplo_es)).length && !dup(E.map(e => e.id)).length, 'sin ejemplos ni ids duplicados');
ok(E.every(e => e.revision === 'pendiente') && !/"(revisado|nativo)"|revisor/.test(js), 'revision: todo «pendiente» (ningún «revisado» ni «nativo» en los datos)');
ok(/todo el chino[^.]*pendiente|`pendiente`/i.test(md) && md.includes('<!-- constancia') && md.includes('<!-- /constancia -->'), 'la hoja declara todo pendiente y tiene el bloque de constancia');
// ── temas, reparto e ids: TODO LITERAL, independiente del build (así un cambio en fuente.json que no se haya decidido queda en rojo) ──
// la lista fija de temas (la aprobada). El chino de los títulos es nuestro y está pendiente de revisión.
const TEMAS = [
    { n: 1, emoji: '🌿', es: 'La vida y el destino', zh: '人生与命运', zhT: '人生與命運' }, { n: 2, emoji: '😮', es: 'Sorpresas y emociones', zh: '惊讶与情感', zhT: '驚訝與情感' },
    { n: 3, emoji: '🤔', es: 'Aprender y esforzarse', zh: '学习与努力', zhT: '學習與努力' }, { n: 4, emoji: '⚠️', es: 'Advertencias', zh: '警示', zhT: '警示' },
    { n: 5, emoji: '🗣️', es: 'Hablar y opinar', zh: '说话与看法', zhT: '說話與看法' }, { n: 6, emoji: '👀', es: 'Describir personas y cosas', zh: '描写人与事', zhT: '描寫人與事' }
];
// reparto aprobado: tema → [chengyu en el orden del lector con su id]. Los ids 01…30 son los de siempre (el progreso guardado sigue valiendo); 31…60 son la tanda 2 (un chengyu básico al principio de cada tema).
const REPARTO = [
    [['左右为难', 31], ['塞翁失马', 21], ['顺其自然', 18], ['雪上加霜', 28], ['力不从心', 11], ['如愿以偿', 15], ['一帆风顺', 32], ['相依为命', 33], ['化险为夷', 34], ['走投无路', 35]],
    [['一见钟情', 36], ['大惊小怪', 4], ['不翼而飞', 8], ['迫不及待', 12], ['依依不舍', 19], ['目瞪口呆', 37], ['喜出望外', 38], ['哭笑不得', 39], ['恼羞成怒', 40]],
    [['三心二意', 41], ['囫囵吞枣', 24], ['废寝忘食', 7], ['全心全意', 14], ['轻而易举', 13], ['星火燎原', 26], ['持之以恒', 42], ['举一反三', 43], ['精益求精', 44], ['愚公移山', 45]],
    [['自作自受', 46], ['缘木求鱼', 23], ['亦步亦趋', 27], ['对牛弹琴', 22], ['小心翼翼', 17], ['守株待兔', 47], ['刻舟求剑', 48], ['画蛇添足', 49], ['亡羊补牢', 50]],
    [['开门见山', 51], ['胡说八道', 10], ['一针见血', 29], ['不以为然', 5], ['理直气壮', 16], ['一本正经', 9], ['自相矛盾', 52], ['异口同声', 53], ['众所周知', 54], ['滔滔不绝', 55]],
    [['人山人海', 56], ['独一无二', 1], ['与众不同', 20], ['彬彬有礼', 6], ['沉鱼落雁', 25], ['乱七八糟', 3], ['成千上万', 2], ['狼吞虎咽', 30], ['鹤立鸡群', 57], ['津津有味', 58], ['络绎不绝', 59], ['风和日丽', 60]]
];
const N = REPARTO.flat().length;   // total de chengyu = los de la tabla (agregar uno = una línea en REPARTO, con su id y su tema)
const idDe = (num) => 'chengyu_' + String(num).padStart(2, '0');
const tituloLit = (t, trad) => t.emoji + ' ' + (trad ? t.zhT : t.zh) + ' · ' + t.es;
ok(JSON.stringify(F.temas) === JSON.stringify(TEMAS), 'la lista de temas de la fuente es la fija (6, en este orden, con emoji, español, chino simp. y trad.)');
ok(E.every(e => Number.isInteger(e.tema)) && E.every(e => TEMAS.some(t => t.n === e.tema)), 'todas las entradas tienen un `tema` y está en la lista fija' + (E.filter(e => !TEMAS.some(t => t.n === e.tema)).map(e => ' · ' + e.zh + ': «' + e.tema + '»').join('')));
ok(TEMAS.every(t => E.some(e => e.tema === t.n)), 'ningún tema queda vacío: ' + TEMAS.map(t => E.filter(e => e.tema === t.n).length).join('+'));
{ const veces = {}; F.entradas.forEach(e => { (veces[e.zh] = veces[e.zh] || new Set()).add(e.tema); }); const dos = Object.keys(veces).filter(z => veces[z].size > 1 || F.entradas.filter(e => e.zh === z).length > 1);
    ok(!dos.length, 'ningún chengyu está en dos temas (ni repetido en la fuente)' + (dos.length ? ': ' + dos.join(' ') : '')); }
ok(E.length === N && JSON.stringify(TEMAS.map(t => E.filter(e => e.tema === t.n).length)) === JSON.stringify(REPARTO.map(r => r.length)), 'cantidad por tema (la de la tabla literal): ' + REPARTO.map(r => r.length).join(' + ') + ' = ' + N);
ok(JSON.stringify(TEMAS.map(t => E.filter(e => e.tema === t.n).map(e => [e.zh, e.id]))) === JSON.stringify(REPARTO.map(r => r.map(([z, k]) => [z, idDe(k)]))),
    'reparto, orden dentro de cada tema y tabla chengyu → id (' + N + ', literal): los ids ya existentes no cambian con la agrupación');
ok(JSON.stringify(E.map(e => e.id).sort()) === JSON.stringify(Array.from({ length: N }, (_, i) => idDe(i + 1))), 'los ids son exactamente chengyu_01…chengyu_' + N + ', una vez cada uno (sin huecos ni repetidos)');
// OpenCC s2tw convierte «别着» (別著) en «彆著»: en estas frases es un error de chino (別著急 = «no te apures»); se evita escribiendo otra frase
ok(!/彆/.test(JSON.stringify(E.map(e => [e.zhT, e.ejemplo_zhT]))), 'ninguna frase en tradicional contiene «彆» (conversión equivocada de OpenCC para 别着/別)');
ok(!/谚语|諺語/.test(JSON.stringify(F.entradas)) && !/谚语|諺語/.test(js), 'sin 谚语 (quedan para una etapa posterior)');

// ── nivel contra data/hsk7-9.json ──
const lista = {};
[7, 8, 9].forEach(k => JSON.parse(rd('data/hsk' + k + '.json')).forEach(w => { (lista[w.h] = lista[w.h] || []).push({ nivel: 'HSK ' + k, t: w.t || w.h }); }));
const bajos = []; [1, 2, 3, 4, 5, 6].forEach(k => JSON.parse(rd('data/hsk' + k + '.json')).forEach(w => { if (E.some(e => e.zh === w.h)) bajos.push(w.h + ' (HSK ' + k + ')'); }));
ok(!bajos.length, 'ningún chengyu está en HSK 1-6' + (bajos.length ? ': ' + bajos.join(' ') : ''));
const malNivel = E.filter(e => { const l = lista[e.zh]; return l ? (l.length !== 1 || l[0].nivel !== e.nivel || l[0].t !== e.zhT) : e.nivel !== 'aprox'; })
    .map(e => e.zh + ': dice «' + e.nivel + '», data/hsk7-9.json dice «' + (lista[e.zh] ? lista[e.zh].map(x => x.nivel).join('+') : 'no está → aprox') + '»');
ok(!malNivel.length, 'el nivel coincide con data/hsk7-9.json (en la lista: ese nivel y su tradicional; fuera: «aprox»): ' + E.filter(e => e.nivel === 'aprox').length + ' aprox' + (malNivel.length ? ' · ' + malNivel.join(' | ') : ''));
ok(E.every(e => e.level === (B.NIVELES[e.nivel] || 0)), 'level numérico = 7, 8 o 9 según el nivel; 0 para «aprox» (Hoy no filtra por nivel y las estadísticas ignoran lo que no esté en 1..9)');

// ── ejemplo y hueco ──
const cuenta = (t, f) => t.split(f).length - 1;
const malEj = E.filter(e => cuenta(e.ejemplo_zh, e.zh) !== 1 || cuenta(e.ejemplo_zhT, e.zhT) !== 1).map(e => e.zh);
ok(!malEj.length, 'el ejemplo contiene el chengyu una sola vez (simplificado y tradicional)' + (malEj.length ? ': ' + malEj.join(' ') : ''));
const otro = E.filter(e => E.some(o => o !== e && (e.ejemplo_zh.includes(o.zh) || e.ejemplo_zhT.includes(o.zhT)))).map(e => e.zh);
ok(!otro.length, 'el ejemplo no contiene ningún OTRO chengyu de la lista (el «Leer lección» salta a la línea correcta)' + (otro.length ? ': ' + otro.join(' ') : ''));
const malHueco = E.filter(e => cuenta(e.ejemplo_es.toLowerCase(), e.hueco_es.toLowerCase()) !== 1 || !e.hueco_es.trim()).map(e => e.zh + ' («' + e.hueco_es + '»)');
ok(!malHueco.length, 'hueco_es aparece exactamente una vez en ejemplo_es' + (malHueco.length ? ': ' + malHueco.join(' | ') : ''));
const malAlt = E.filter(e => !Array.isArray(e.alternativas_es) || !e.alternativas_es.length || e.alternativas_es.some(a => !String(a).trim() || a.toLowerCase() === e.hueco_es.toLowerCase()) || dup(e.alternativas_es.map(a => a.toLowerCase())).length).map(e => e.zh);
ok(!malAlt.length, 'alternativas_es: al menos una, sin vacías, sin repetir ni igualar a hueco_es' + (malAlt.length ? ': ' + malAlt.join(' ') : ''));
// el equivalente en español entra como alternativa SOLO cuando encaja en la frase (decisión de redacción: no se puede verificar a máquina; la hoja lo muestra para revisarlo)
ok(E.every(e => e.hueco_es.split(/\s+/).length <= 5), 'hueco_es corto (hasta 5 palabras): checkAnswer acepta lo que lo contiene o cubre ≥70 %');

// ── tradicional con OpenCC s2tw ──
const PY = process.env.PYTHON || 'python3';
if (cp.spawnSync(PY, ['-c', 'import opencc'], { encoding: 'utf8' }).status !== 0) {
    console.log('PARCIAL: sin OpenCC (pip install opencc): no se verificó el tradicional con s2tw (chengyu y ejemplos)');
} else {
    const pares = [].concat(...E.map(e => [[e.zh, e.zhT], [e.ejemplo_zh, e.ejemplo_zhT]]), F.temas.map(t => [t.zh, t.zhT]));
    const out = JSON.parse(cp.execFileSync(PY, ['-c', 'import json,sys,opencc\nP=json.load(sys.stdin);c=opencc.OpenCC("s2tw")\njson.dump([c.convert(s) for s,t in P],sys.stdout,ensure_ascii=False)'], { input: JSON.stringify(pares), encoding: 'utf8' }));
    const mal = pares.map(([s, t], i) => out[i] !== t ? s + ' → ' + out[i] + ' (guardado ' + t + ')' : null).filter(Boolean);
    ok(!mal.length, 'el tradicional = OpenCC s2tw del simplificado, en los ' + E.length + ' chengyu, sus ' + E.length + ' ejemplos y los ' + F.temas.length + ' títulos de tema' + (mal.length ? ': ' + mal.join(' | ') : ''));
}

// ── pinyin ──
const malPy = E.filter(e => e.py !== g.d.pyFor(e.zh)).map(e => e.zh + ': guardado «' + e.py + '», pinyinFor «' + g.d.pyFor(e.zh) + '»');
ok(!malPy.length, 'py = pinyinFor(zh, \'hsk\') (la convención del lector), en los ' + E.length + ' chengyu' + (malPy.length ? ': ' + malPy.join(' | ') : ''));
// Desde fix/pinyin-particulas pinyinFor da bien 地 y 得 de partícula, 著 y 血 de 一针见血: la fuente NO lleva correcciones manuales. El mecanismo (ej_py_corr / py_corr + la tabla CORRECCIONES del build)
// se conserva con la tabla VACÍA para un caso futuro que pinyinFor no resuelva: mientras esté vacía, cualquier corrección es un error de build.
ok(E.every(e => e.pyEj === g.d.pyFor(e.ejemplo_zh) && e.pyShown === e.py), 'el pinyin de cada ejemplo = pinyinFor(ejemplo_zh, \'hsk\') y el de cada chengyu = py: sin correcciones manuales');
ok(JSON.stringify(B.CORRECCIONES) === '{}', 'la tabla de correcciones declaradas está VACÍA (literal, independiente del build): pinyinFor ya da bien 地, 得, 著 y 血');
ok(E.every(e => e.ej_py_corr == null && e.py_corr == null), 'ninguna entrada lleva ej_py_corr ni py_corr (con la tabla vacía el build las rechazaría)');
// valores esperados LITERALES de lo que antes se corregía a mano (las 11 frases y el chengyu 一针见血), más la frase de 赢得 («dé», correcto: no se toca)
const GOLD_EJ = {
    '不以为然': 'tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。', '废寝忘食': 'wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。',
    '一本正经': 'tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。', '迫不及待': 'tā pò bù jí dài de dǎ kāi le lǐ wù 。',
    '全心全意': 'tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。', '理直气壮': 'tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。',
    '小心翼翼': 'tā xiǎo xīn yì yì de zǒu zài bīng shàng 。', '依依不舍': 'lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。',
    '沉鱼落雁': 'tā měi de chén yú luò yàn ， dà jiā dōu kàn dāi le 。', '一针见血': 'tā de píng lùn yì zhēn jiàn xiě ， dà jiā dōu chén mò le 。',
    '狼吞虎咽': 'tā è huài le ， láng tūn hǔ yàn de chī le sān wǎn fàn 。',
    '轻而易举': 'duì tā lái shuō ， yíng dé zhè chǎng bǐ sài qīng ér yì jǔ 。'   // 赢得: «dé»
};
const malGold = Object.keys(GOLD_EJ).filter(z => E.find(e => e.zh === z).pyEj !== GOLD_EJ[z]).map(z => z + ': «' + E.find(e => e.zh === z).pyEj + '»');
ok(!malGold.length && Object.keys(GOLD_EJ).length === 12, 'valores literales: las 11 frases que se corregían a mano (地 adverbial ×9, 美得, 一针见血) y la de 赢得 dan el pinyin esperado' + (malGold.length ? ' · MAL: ' + malGold.join(' | ') : ''));
ok(E.find(e => e.zh === '一针见血').pyShown === 'yì zhēn jiàn xiě' && E.find(e => e.zh === '一针见血').py === 'yì zhēn jiàn xiě', 'valor literal: el chengyu 一针见血 se muestra «yì zhēn jiàn xiě» (lo da pinyinFor)');
ok(E.every(e => !/地/.test(e.ejemplo_zh) || /(^| )de( |$)/.test(e.pyEj)) && E.every(e => !/(^| )dì( |$)/.test(e.pyEj)), 'ninguna frase tiene un «dì» suelto: 地 adverbial sale «de»');
{ // la hoja: ninguna fila marcada «corregido a mano» y la sección lo dice
    ok(!md.includes('⚠ corregido a mano') && /\*\*Ninguno\.\*\*/.test(md) && md.includes('## Pinyin corregido a mano'), 'la hoja de revisión no marca ninguna fila «corregido a mano» y su sección dice «Ninguno»');
}
const malDic = E.filter(e => {
    if (!e.py_diccionario) return false;
    const a = e.pyShown.split(' '), b = e.py_diccionario.split(' '), h = han(e.zh);
    return a.length !== 4 || b.length !== 4 || a.some((s, i) => s !== b[i] && !((h[i] === '不' || h[i] === '一') && sinTono(s) === sinTono(b[i])));
}).map(e => e.zh);
ok(!malDic.length, 'py_diccionario solo difiere de lo que se muestra en el cambio de tono de 一 / 不' + (malDic.length ? ': ' + malDic.join(' ') : ''));
const D = (zh) => E.find(e => e.zh === zh);
ok(D('不翼而飞').py === 'bú yì ér fēi' && D('不翼而飞').py_diccionario === 'bù yì ér fēi' && D('一本正经').py === 'yì běn zhèng jīng' && D('一本正经').py_diccionario === 'yī běn zhèng jīng' &&
    md.includes('bù yì ér fēi') && md.includes('yī běn zhèng jīng') && E.filter(e => e.py_diccionario).length === 5 &&
    D('一针见血').pyShown === 'yì zhēn jiàn xiě' && D('一针见血').py_diccionario === 'yī zhēn jiàn xiě' && md.includes('yī zhēn jiàn xiě'),
    'pinyin decidido: se guarda lo de pinyinFor (bú yì ér fēi, yì běn zhèng jīng) y la hoja anota la forma de diccionario (bù yì ér fēi, yī běn zhèng jīng)');

// ── tarjetas de práctica ──
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(rd('classics.js'), ctx);
vm.runInContext(rd('data-embedded.js'), ctx);
const snap = () => JSON.stringify([ctx.window.CLASSIC_TEXTS, ctx.window.CLASSIC_T, vm.runInContext('Object.keys(EMBEDDED_MODULE_DATA).filter(k=>k!=="' + MOD + '").map(k=>[k,EMBEDDED_MODULE_DATA[k]])', ctx)]);
const antes = snap(); const nAntes = Object.keys(ctx.window.CLASSIC_TEXTS).length;
vm.runInContext(js, ctx);
const C = ctx.window.CLASSIC_TEXTS[MOD], TL = ctx.window.CLASSIC_T.line[MOD], TLab = ctx.window.CLASSIC_T.label[MOD], FI = ctx.window.CLASSIC_FICHA && ctx.window.CLASSIC_FICHA[MOD];
const P = vm.runInContext('EMBEDDED_MODULE_DATA["' + MOD + '"]', ctx);
const sinMod = JSON.stringify([ctx.window.CLASSIC_TEXTS, ctx.window.CLASSIC_T, vm.runInContext('Object.keys(EMBEDDED_MODULE_DATA).filter(k=>k!=="' + MOD + '").map(k=>[k,EMBEDDED_MODULE_DATA[k]])', ctx)]);
const sinNuevo = JSON.parse(sinMod); delete sinNuevo[0][MOD]; delete sinNuevo[1].line[MOD]; delete sinNuevo[1].label[MOD];
ok(nAntes === 9 && Object.keys(ctx.window.CLASSIC_TEXTS).length === 10 && JSON.stringify(sinNuevo) === antes, 'cargado después de classics.js y data-embedded.js: los 9 clásicos y su práctica no cambian; se suma uno: ' + MOD);
ok(Object.keys(ctx.window.CLASSIC_FICHA).join() === MOD, 'window.CLASSIC_FICHA solo tiene entrada para ' + MOD + ' (los otros clásicos no dibujan ficha)');
ok(!/Chengyu/i.test(rd('classics.js')) && !/Chengyu/i.test(rd('data-embedded.js')), 'classics.js y data-embedded.js no se tocaron (el módulo entra solo por classics-chengyu.js)');
const nL = C.blocks.reduce((a, b) => a + b.l.length, 0);
ok(C.blocks.length === 6 && nL === E.length && TL.length === E.length && FI.length === E.length && P.length === E.length && TLab.length === C.blocks.length, 'un bloque del lector por tema (' + C.blocks.length + '); ' + E.length + ' líneas, ' + E.length + ' fichas, ' + E.length + ' tarjetas de práctica; rótulos en tradicional');
ok(C.blocks.every((b, i) => b.n === tituloLit(TEMAS[i], false) && TLab[i] === tituloLit(TEMAS[i], true) && b.l.length === REPARTO[i].length && b.l.every((l, j) => l[0] === REPARTO[i][j][0])) && C.meta === '6 temas · ' + N + ' chengyu', 'un bloque por tema, con título «emoji 中文 · español» (y en tradicional) y los chengyu en el orden aprobado: ' + C.blocks.map(b => b.n).join(' | '));
ok(E.every((e, i) => C.blocks.map(b => b.l).flat()[i][0] === e.zh && TL[i] === e.zhT && FI[i].py === e.pyShown && FI[i].nivel === e.nivel && FI[i].ej.zh === e.ejemplo_zh && FI[i].ej.zhT === e.ejemplo_zhT && FI[i].ej.py === e.pyEj && FI[i].revision === 'pendiente'),
    'línea, tradicional y ficha van en el mismo orden (el lector las une por índice)');
const idsOtros = new Set(); vm.runInContext('Object.keys(EMBEDDED_MODULE_DATA).filter(k=>k!=="' + MOD + '")', ctx).forEach(k => { const a = vm.runInContext('EMBEDDED_MODULE_DATA["' + k + '"]', ctx); if (Array.isArray(a)) a.forEach(r => r && r.id && idsOtros.add(r.id)); });
ok(P.every(r => !idsOtros.has(r.id)) && P.every(r => /^chengyu_\d\d$/.test(r.id)), 'ids de práctica «chengyu_NN», sin chocar con los de otros módulos');
// Hoy y el quiz salen en ORDEN DE ID (como en main), no en el del lector: chengyu_01, 02, … 30
ok(JSON.stringify(P.map(r => r.id)) === JSON.stringify(Array.from({ length: N }, (_, i) => idDe(i + 1))) && P.every(r => REPARTO.flat().some(([z, k]) => z === r.chinese_simp_answer && idDe(k) === r.id)), 'la práctica de Hoy y el quiz van en orden de id (01…' + N + ') y cada tarjeta lleva el id de su chengyu (tabla literal)');
const form = P.every((r) => { const e = E.find(x => x.id === r.id);
    return r.module === MOD && r.level === e.level && r.chinese_simp_answer === e.zh && r.chinese_trad_answer === e.zhT && r.spanish_answer === e.hueco_es && JSON.stringify(r.spanish_alternatives) === JSON.stringify(e.alternativas_es) &&
        r.chinese_simp_cloze.split('___').length === 2 && r.chinese_trad_cloze.split('___').length === 2 && r.spanish_cloze.split('___').length === 2 &&
        r.chinese_simp_cloze.replace('___', r.chinese_simp_answer) === r.chinese_simp_full && r.chinese_trad_cloze.replace('___', r.chinese_trad_answer) === r.chinese_trad_full &&
        r.spanish_cloze.replace('___', r.spanish_answer).toLowerCase() === r.spanish_full.toLowerCase() && r.pinyin === e.pyEj; });
ok(form, 'cada tarjeta: el hueco en chino es el chengyu entero (simp. y trad.), en español el hueco_es con sus alternativas; los tres cloze se rellenan y dan la frase completa; level 7/8/0');
// campos comunes a TODAS las tarjetas de los otros clásicos; spanish_alternatives es opcional en ellos (las nuestras siempre la traen)
const base = vm.runInContext('(function(){var b=null;Object.keys(EMBEDDED_MODULE_DATA).filter(function(k){return k.indexOf("Clasicos-")===0&&k!=="' + MOD + '"}).forEach(function(k){EMBEDDED_MODULE_DATA[k].forEach(function(r){var ks=Object.keys(r).filter(function(x){return x!=="spanish_alternatives"});b=b?b.filter(function(x){return ks.indexOf(x)>=0}):ks;});});return b;})()', ctx);
ok(base.length >= 12 && P.every(r => base.every(k => k in r) && Object.keys(r).every(k => base.includes(k) || k === 'spanish_alternatives')), 'las tarjetas tienen los mismos campos que las de los otros clásicos (' + base.length + ' comunes + spanish_alternatives)');

// ── textos visibles ──
const TUTEO = /(?<!\p{L})(tú|tienes|quieres|puedes|toca|mira|elige|abre|practica|ordena|escucha|haz|ven)(?!\p{L})/iu;
ok(!TUTEO.test(C.intro) && /(?<!\p{L})Abrí(?!\p{L})/u.test(C.intro) && !E.some(e => TUTEO.test(e.ejemplo_es)), 'español con voseo (la presentación y las ' + E.length + ' frases de ejemplo: sin tuteo; «Abrí», «Mirá», «Ordenalo»)');
const PAISES = /Argentin|\bEspaña\b|Méxic|Mexic|Chile\b|Colombi|Perú|Uruguay|Rioplat|Taiw|Taiwán|Venezuel|Paraguay|Bolivia|Ecuador|Cuba\b/i;
ok(!PAISES.test(js.slice(js.indexOf('(function'))) && !PAISES.test(rd('classics-reader.js').slice(rd('classics-reader.js').indexOf('function fichaHtml'), rd('classics-reader.js').indexOf('function speedLabel'))), 'la interfaz (presentación, rótulos, equivalentes y la ficha) no nombra países');
const rdr = rd('classics-reader.js');
ok(/'nivel aproximado'/.test(rdr) && /Nivel aproximado · no oficial/.test(rdr) && E.filter(e => e.nivel === 'aprox').length === FI.filter(f => f.nivel === 'aprox').length, 'la ficha muestra «nivel aproximado» cuando nivel = aprox (' + FI.filter(f => f.nivel === 'aprox').length + ' fichas)');
ok(FI.filter(f => f.origen).length >= 1 && FI.every(f => f.origen === null || f.origen.length > 20), 'origen opcional: solo donde se pudo dar (' + E.filter(e => e.origen).map(e => e.zh).join(' ') + ')');
// origen: la ficha lo muestra SOLO donde se pudo dar con seguridad; lo que se duda va a la hoja («Origen: a confirmar»), no a la ficha
const CON_ORIGEN = ['彬彬有礼', '小心翼翼', '塞翁失马', '对牛弹琴', '缘木求鱼', '沉鱼落雁', '星火燎原', '亦步亦趋', '举一反三', '愚公移山', '守株待兔', '刻舟求剑', '画蛇添足', '亡羊补牢', '自相矛盾']; // lista INDEPENDIENTE del build
ok(JSON.stringify(E.filter(e => e.origen).map(e => e.zh).sort()) === JSON.stringify(CON_ORIGEN.slice().sort()) && FI.every((f, i) => (f.origen || null) === (E[i].origen || null)), 'origen en la ficha solo en ' + CON_ORIGEN.length + ' chengyu: ' + CON_ORIGEN.join(' '));
ok(D('囫囵吞枣').origen === null && /白珽/.test(D('囫囵吞枣').origen_nota) && /No estoy seguro/.test(D('囫囵吞枣').origen_nota) && ['雪上加霜', '一针见血', '狼吞虎咽'].every(z => !D(z).origen && !D(z).origen_nota),
    '囫囵吞枣: sin origen en la ficha y con la duda anotada; 雪上加霜, 一针见血 y 狼吞虎咽 no llevan origen ni nota');
{ const sec = md.slice(md.indexOf('## Origen: a confirmar'), md.indexOf('## Fuera de este PR')), lis = sec.split('\n').filter(l => /^- \*\*\d\d · /.test(l));
    ok(sec.length > 50 && lis.length === E.filter(e => e.origen || e.origen_nota).length && /\*\*24 · 囫囵吞枣\*\* — \*\*sin origen en la ficha\*\*/.test(sec) && /白珽/.test(sec) && !lis.some(l => /^- \*\*(28|29|30) · /.test(l)),
        'la hoja tiene «Origen: a confirmar» con una línea por entrada con origen o con duda (' + lis.length + '), y 囫囵吞枣 marcado «sin origen en la ficha»'); }

// ── registro en la app ──
const idx = rd('index.html'), app = rd('app.js'), sw = rd('sw.js');
const pos = (s) => idx.indexOf('<script src="' + s);
ok(pos('classics.js') > 0 && pos('classics.js') < pos('classics-chengyu.js') && pos('data-embedded.js') < pos('classics-chengyu.js') && pos('classics-chengyu.js') < pos('app.js') && pos('classics-chengyu.js') < pos('classics-reader.js'),
    'orden de scripts en index.html: classics.js y data-embedded.js → classics-chengyu.js → app.js y classics-reader.js');
const items = [...idx.matchAll(/class="cat-btn classic-item"[^>]*data-module="([^"]+)"/g)].map(m => m[1]);
// v280: los chengyu salen de Clásicos a 🧩 Refranes (pestaña #tab-refranes, panel #panel-refranes con su lista y «Practicar»)
ok(items.length === 9 && !items.includes(MOD), 'menú #classics-menu: 9 clásicos, sin «成语 Chengyu» (pasó a Refranes; Datong no está en el menú)');
ok(/id="tab-refranes"[^>]*data-tab="refranes"/.test(idx) && /id="panel-refranes"[\s\S]*id="refranes-list"[\s\S]*class="placement-btn refr-practice" data-module="Clasicos-Chengyu"/.test(idx), 'index.html: pestaña 🧩 Refranes con #refranes-list y «Practicar los chengyu» (data-module=Clasicos-Chengyu)');
ok(/'Clasicos-Chengyu': 'Chengyu 成语'/.test(app) && !/CLASSICS_MODULES = \[[^\]]*'Clasicos-Chengyu'/.test(app) && /REFRANES_MODULES = \['Clasicos-Chengyu'[,\]]/.test(app) && /'Clasicos-Chengyu':\s*\{ zh: '成语',\s*zhT: '成語',\s*py: 'chéngyǔ',\s*es: 'Chengyu' \}/.test(app), 'app.js: MODULE_LABELS, REFRANES_MODULES (no CLASSICS_MODULES) y CLASSICS_INFO con zh / zhT / py / es');
ok(!/DATA_SOURCES = \{[\s\S]*?\};/.exec(app)[0].includes('Chengyu'), 'DATA_SOURCES no suma una ruta muerta más: los datos viajan embebidos (EMBEDDED_MODULE_DATA va primero en loadSentences)');
ok(/PRECACHE[\s\S]*'\.\/classics-chengyu\.js'/.test(sw) && /^const VERSION = 'v(\d+)'/m.test(sw) && Number(/^const VERSION = 'v(\d+)'/m.exec(sw)[1]) >= 259, 'sw.js: classics-chengyu.js en el PRECACHE y VERSION ≥ v259');
ok(/<script src="classics-chengyu\.js\?v=\d{8}[a-z]"><\/script>/.test(idx), 'index.html: el script lleva ?v=');

console.log('\ncomprobaciones ' + n + ' · FALLAS: ' + fallas);
process.exit(fallas ? 1 : 0);
