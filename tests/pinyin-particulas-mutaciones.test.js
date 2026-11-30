// Mutaciones de pinyin-particulas.test.js: se ROMPE a propósito pinyin-familias.js (en un archivo temporal que pinyin-particulas.test.js sirve con page.route, vía
// PART_MUTADO) y se exige que esa suite se ponga ROJA. Si una mutación pasa en verde, la suite no está mirando esa regla.
//   M0 control: pinyin-familias.js SIN mutar → pinyin-particulas VERDE (si no, las mutaciones no prueban nada)
//   M1  sacar 不得 y 不得不 de las excepciones de «dé»        → ROJA (我不得不走, 不得入内 pasarían a «de»)
//   M2  sacar 得了 de las excepciones Y la guardia de 了       → ROJA (我得了病 pasaría a «de»). Van juntas a propósito: cada una sola es redundante con la otra
//   M3  sacar la guardia de clasificadores (块, 片, 亩…)        → ROJA (这块地很大 pasaría a «de»)
//   M4  sacar la guardia «地 + 的»                              → ROJA (农民的地的价格 pasaría a «de»)
//   M5  apagar la conversión 著 → 着                            → ROJA (拿著书 quedaría «zhù»)
//   M6  sacar 著名 de las excepciones de «zhù»                  → ROJA (著名 se leería «zhuó»)
//   M7  sacar la entrada de 一针见血 (血 «xiě»)                 → ROJA
//   M8  sacar 地方 de las excepciones de «dì»                   → ROJA (他的地方很好 pasaría a «de»)
//   M9  apagar la regla de 地                                   → ROJA (慢慢地 quedaría «dì»)
//   M10 apagar la regla de 得                                   → ROJA (说得对 quedaría «dé»)
//   M11 sacar 适得其反 de las excepciones de «dé»               → ROJA
//   M12 sacar la entrada de 受得了                              → ROJA (quedaría «shòu dé le»)
//   M13 sacar la entrada de 舍不得                              → ROJA (quedaría «shě bù dé»)
// NO se prueba mutación de las entradas 非得 / 总得 (děi): pinyin-pro ya lee «děi» en esos casos, así que sacarlas no cambia nada medible; son un resguardo.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
let n = 0, fails = 0;
const ok = (c, m) => { n++; console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

const ORIG = fs.readFileSync(path.join(ROOT, 'pinyin-familias.js'), 'utf8');
function mutar(desde, hacia) {
    const k = ORIG.split(desde).length - 1;
    if (k !== 1) throw new Error('la mutación no aplica una sola vez (' + k + '): «' + desde.slice(0, 70) + '»');
    return ORIG.replace(desde, hacia);
}
const mutar2 = (pares) => pares.reduce((src, [d, h]) => { const k = src.split(d).length - 1; if (k !== 1) throw new Error('no aplica una sola vez (' + k + '): «' + d.slice(0, 70) + '»'); return src.replace(d, h); }, ORIG);
const MUT = [
    ['M1 sacar 不得 y 不得不 de las excepciones de «dé»', mutar("('不得 不得不 不得了 不得已", "('不得了 不得已")],
    ['M2 sacar 得了 de las excepciones y la guardia de 了', mutar2([[' 得不偿失 得了 得以', ' 得不偿失 得以'], ["chars[i + 1] !== '了' && ", '']])],
    ['M3 sacar la guardia de clasificadores (这块地)', mutar('PINYIN_DI_MEDIDAS.indexOf(chars[i - 1]) === -1 && ', '')],
    ['M4 sacar la guardia «地 + 的»', mutar("chars[i + 1] !== '的' && ", '')],
    ['M5 apagar la conversión 著 → 着', mutar("if (src.indexOf('著') === -1) return src;", 'return src;')],
    ['M6 sacar 著名 de las excepciones de «zhù»', mutar("('显著 著名 著作", "('显著 著作")],
    ['M7 sacar la entrada de 一针见血 (血 «xiě»)', mutar("['一针见血', 'yì zhēn jiàn xiě'], ", '')],
    ['M8 sacar 地方 de las excepciones de «dì»', mutar('地摊 地方 地板', '地摊 地板')],
    ['M9 apagar la regla de 地', mutar("if (c === '地' && arr[i] === 'dì') {", "if (false && c === '地' && arr[i] === 'dì') {")],
    ['M10 apagar la regla de 得', mutar("} else if (c === '得' && arr[i] === 'dé') {", "} else if (false && c === '得' && arr[i] === 'dé') {")],
    ['M11 sacar 适得其反 de las excepciones de «dé»', mutar("'了不得 适得其反 得病", "'了不得 得病")],
    ['M12 sacar la entrada de 受得了', mutar("['受得了', 'shòu de liǎo'],", '')],
    ['M13 sacar la entrada de 舍不得', mutar("['舍不得', 'shě bu de'], ", '')]
];
function correr(src, etiqueta) {
    const f = path.join(os.tmpdir(), 'part-' + process.pid + '-' + etiqueta + '.js');
    fs.writeFileSync(f, src);
    const r = spawnSync(process.execPath, [path.join(__dirname, 'pinyin-particulas.test.js')], { env: Object.assign({}, process.env, { PART_MUTADO: f }), encoding: 'utf8', timeout: 240000 });
    try { fs.unlinkSync(f); } catch (e) { /* noop */ }
    const out = (r.stdout || '') + (r.stderr || '');
    return { code: r.status, rojas: out.split('\n').filter((l) => /^FAIL/.test(l)).length, verde: /TODO OK/.test(out) };
}
ok(ORIG.indexOf('PINYIN_DI_PALABRAS') > 0 && ORIG.indexOf('PINYIN_DE_PALABRAS') > 0 && ORIG.indexOf('PINYIN_ZHU_PALABRAS') > 0, 'pinyin-familias.js trae las tres listas de excepciones de la capa C');
let r = correr(ORIG, 'control');
ok(r.code === 0 && r.verde && r.rojas === 0, 'M0 control: con pinyin-familias.js sin mutar pinyin-particulas sale VERDE (' + r.rojas + ' rojas)');
MUT.forEach(([nombre, src], i) => {
    const q = correr(src, 'm' + (i + 1));
    ok(q.code !== 0 && q.rojas > 0, nombre + ': pinyin-particulas se pone ROJA (' + q.rojas + ' comprobaciones rojas)');
});

console.log('\ncomprobaciones ' + n + ' · FAILS ' + fails + (fails ? '' : ' · TODO OK'));
process.exit(fails ? 1 : 0);
