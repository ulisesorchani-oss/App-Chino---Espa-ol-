#!/usr/bin/env node
// tools/check-tono-neutro.js — valida la capa E de pinyinFor (PINYIN_NEUTROS en pinyin-familias.js: tono neutro por palabra, solo HSK). Solo Node, sin navegador.
//   node tools/check-tono-neutro.js
// Qué revisa:
//   1) La tabla: palabras únicas, una sílaba por carácter, al menos una sílaba neutra, y la misma sílaba SIN TONO que pinyin-pro (la capa solo cambia tonos).
//   2) La fuente: cada palabra que está en el vocabulario HSK 1-6 de la app (data-embedded.js) tiene exactamente el pinyin oficial de esa lista.
//   3) pinyinFor(palabra, 'hsk') da la lectura de la tabla, sola y dentro de una oración; en la familia TOCFL la capa NO se aplica.
//   4) Las guardas «no seguida de» / «no precedida de» y lo que queda afuera a propósito (地方, 车上, 了不起, 打发…) siguen como antes.
//   5) Autoprueba: con la capa apagada (tabla vacía), las comprobaciones 3 tienen que fallar (si no, la herramienta está rota).
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
let n = 0, fails = 0;
const ok = (c, m) => { n++; if (!c) { fails++; console.log('FAIL ' + m); } };
const sinTono = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
const NEUTRO = /^[a-zü]+$/;

function cargar(sinCapa) {
    const ctx = { window: {}, console };
    ctx.pinyinPro = require(path.join(ROOT, 'pinyin-pro.min.js'));
    ctx.window.pinyinPro = ctx.pinyinPro;
    ctx.familyOf = (r) => (r === 'tocfl' ? 'tocfl' : 'hsk');
    vm.createContext(ctx);
    let src = fs.readFileSync(path.join(ROOT, 'pinyin-familias.js'), 'utf8');
    if (sinCapa) src = src.replace(/const _pyNeutrosMapa = new Map\(PINYIN_NEUTROS/, 'const _pyNeutrosMapa = new Map([].concat([])');
    vm.runInContext(src + '\n;this.__T = PINYIN_NEUTROS;', ctx);
    return { T: ctx.__T, py: (t, ref) => { ctx.__t = t; ctx.__r = ref; return vm.runInContext('pinyinFor(__t, __r)', ctx); }, pp: (t) => ctx.pinyinPro.pinyin(t, { type: 'array' }) };
}
const A = cargar(false), T = A.T;

// 1) la tabla
ok(Array.isArray(T) && T.length >= 80, 'la tabla PINYIN_NEUTROS existe (' + (T ? T.length : 0) + ' palabras)');
ok(new Set(T.map((e) => e[0])).size === T.length, 'palabras únicas en la tabla');
for (const e of T) {
    const ch = Array.from(e[0]), syl = e[1].split(' '), pp = A.pp(e[0]);
    ok(syl.length === ch.length, e[0] + ': una sílaba por carácter («' + e[1] + '»)');
    ok(syl.some((s) => NEUTRO.test(s)), e[0] + ': tiene al menos una sílaba neutra («' + e[1] + '»)');
    ok(syl.every((s, i) => sinTono(s) === sinTono(pp[i])), e[0] + ': misma sílaba sin tono que pinyin-pro («' + e[1] + '» / «' + pp.join(' ') + '»)');
    ok(e.slice(2).every((g) => g == null || (typeof g === 'string' && g.length > 0)), e[0] + ': guardas como cadena de caracteres o null');
}

// 2) la fuente: el pinyin oficial del vocabulario HSK 1-6 de la app
const ctxD = { window: {}, console };
vm.createContext(ctxD);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data-embedded.js'), 'utf8') + '\n;this.__E = EMBEDDED_MODULE_DATA;', ctxD);
const oficial = new Map();
for (let lv = 1; lv <= 6; lv++) {
    const raw = ctxD.__E['HSK' + lv];
    const lista = typeof raw === 'string' ? JSON.parse(raw) : raw;
    (lista || []).forEach((t) => { if (Array.isArray(t) && !oficial.has(t[0])) oficial.set(t[0], [lv, t[2]]); });
}
let enFuente = 0;
for (const e of T) {
    const o = oficial.get(e[0]);
    if (!o) continue;
    enFuente++;
    ok(sinTono(o[1]).replace(/\s+/g, '') === sinTono(e[1]).replace(/\s+/g, '') && o[1].replace(/\s+/g, '').toLowerCase() === e[1].replace(/\s+/g, ''), e[0] + ': igual al pinyin oficial de HSK ' + o[0] + ' («' + o[1] + '» / tabla «' + e[1] + '»)');
}
console.log('en la fuente: ' + enFuente);
ok(enFuente >= 80, 'casi todas las palabras de la tabla están en el vocabulario HSK 1-6 de la app (' + enFuente + ' de ' + T.length + ')');

// 3) pinyinFor
function capa(F) {
    let malos = [];
    for (const e of F.T.length ? F.T : T) {
        if (F.py(e[0], 'hsk') !== e[1]) malos.push(e[0]);
        if (F.py('我说' + e[0] + '。', 'hsk') !== 'wǒ shuō ' + e[1] + ' 。') malos.push('我说' + e[0]);
    }
    return malos;
}
const malos = capa(A);
ok(malos.length === 0, 'pinyinFor(palabra, \'hsk\') da la lectura de la tabla, sola y en una oración (' + (2 * T.length) + ' casos; mal: ' + malos.slice(0, 8).join(' ') + ')');
const tocflMal = T.filter((e) => A.py(e[0], 'tocfl') !== A.pp(e[0]).join(' ')).map((e) => e[0]);
ok(tocflMal.length === 0, 'en la familia TOCFL la capa no se aplica (sin su lista queda como pinyin-pro; distintas: ' + tocflMal.slice(0, 8).join(' ') + ')');

// 4) guardas y fuera de la tabla
const CASOS = [
    ['这个多少钱？', 'zhè ge duō shao qián ？'], ['我们还是朋友', 'wǒ men hái shi péng you'], ['谢谢你', 'xiè xie nǐ'], ['我叫什么名字', 'wǒ jiào shén me míng zi'],
    ['小时候', 'xiǎo shí hou'], ['对不起，没关系', 'duì bu qǐ ， méi guān xi'], ['下个月见', 'xià ge yuè jiàn'],
    // guardas
    ['多多少少', 'duō duō shǎo shǎo'], ['老婆婆', 'lǎo pó po'], ['意想不到', 'yì xiǎng bú dào'], ['父孝，故事天明', 'fù xiào ， gù shì tiān míng'],
    ['马上边走', 'mǎ shàng biān zǒu'], ['首先生活', 'shǒu xiān shēng huó'], ['晚上车很多', 'wǎn shàng chē hěn duō']
];
for (const [t, esp] of CASOS) { const g = A.py(t, 'hsk'); ok(g === esp, t + ' → «' + g + '» (esperado «' + esp + '»)'); }
const AFUERA = ['多少年', '地方', '车上', '关上', '家里', '坐下', '大人', '爱人', '了不起', '打发', '人家'];
for (const t of AFUERA) ok(A.py(t, 'hsk') === cargar(true).py(t, 'hsk'), t + ' queda como sin la capa (' + A.py(t, 'hsk') + ')');

// 5) autoprueba: sin la capa, la comprobación 3 tiene que fallar
const B = cargar(true);
const sinCapa = T.filter((e) => B.py(e[0], 'hsk') !== e[1]).length;
ok(sinCapa >= T.length - 3, 'autoprueba: con la tabla vacía pinyinFor ya no da la lectura de la tabla (' + sinCapa + ' de ' + T.length + ' cambian)');

console.log(T.length + ' palabras · comprobaciones ' + n + ' · FALLAS: ' + fails);
process.exit(fails ? 1 : 0);
