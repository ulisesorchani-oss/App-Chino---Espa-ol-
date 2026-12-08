// Mutaciones de pinyin-neutro.test.js: se ROMPE a propósito pinyin-familias.js (en un archivo temporal que pinyin-neutro.test.js sirve con page.route, vía
// PART_MUTADO) y se exige que esa suite se ponga ROJA. Si una mutación pasa en verde, la suite no está mirando esa regla.
//   M0  control: pinyin-familias.js SIN mutar → pinyin-neutro VERDE (si no, las mutaciones no prueban nada)
//   M1  apagar la regla D (子 sufijo)                                   → ROJA (虫子, 饺子, 孩子… quedarían «zǐ»)
//   M2  sacar la guarda «el carácter anterior es chino»                  → ROJA (「子不学」 después de un signo pasaría a «zi»)
//   M3  sacar de la lista la «semilla / pieza» (瓜子 莲子 松子 棋子 精子 卵子 孢子) → ROJA
//   M4  sacar de la lista a la persona culta / maestro / hijo (君子 孔子 弟子 学子 赤子 仙子 诸子 长子…) → ROJA
//   M5  sacar de la lista el 子 científico (电子 原子 分子 知识分子 量子…)  → ROJA
//   M6  sacar de la lista la rama terrestre (甲子 丙子 戊子 庚子 壬子)    → ROJA (六十甲子, 庚子年)
//   M7  sacar 子女 de la lista                                           → ROJA (我的子女 pasaría a «zi»)
//   M8  sacar 子孙 de la lista                                           → ROJA (他们的子孙)
//   M9  sacar 子弹 de la lista                                           → ROJA (这些子弹)
//   M10 sacar 子夜 de la lista                                           → ROJA (的子夜)
//   M11 la lista solo mira palabras que TERMINAN en el 子 (no las que lo contienen) → ROJA (我的子女, 他们的子孙, 这些子弹, 的子夜: el pedido «también las que empiezan con 子»)
//   M12 sacar 老子 de la lista (el caso ambiguo se «corregiría»)         → ROJA (老子 pasaría a «zi»)
//   M13 sacar 知识分子 Y 分子 de la lista (van juntas a propósito: 分子 ya cubre a 知识分子, cada una sola es redundante) → ROJA
//   M14 vaciar la lista cerrada                                          → ROJA (孔子, 君子, 电子…)
//   M15 sacar la entrada de 收拾                                         → ROJA (HSK quedaría «shōu shí»)
//   M16 sacar de la entrada de 收拾 la lectura TOCFL                     → ROJA (TOCFL pasaría a «shōu shi»: la diferencia regional se perdería)
//   M17 sobrecorregir: 拾 → «shi» en cualquier palabra                   → ROJA (拾起, 拾金不昧, 拾取 quedarían «shi»)
// NO se prueba mutación de las otras entradas de la lista (君子, 夫子, 太子…) una por una: las cubren los grupos M3-M6 y M14; sí de las que el pedido nombró aparte (子女, 子孙, 子弹, 子夜, 老子).
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
let n = 0, fails = 0;
const ok = (c, m) => { n++; console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

const ORIG = fs.readFileSync(path.join(ROOT, 'pinyin-familias.js'), 'utf8');
const mutar2 = (pares) => pares.reduce((src, [d, h]) => { const k = src.split(d).length - 1; if (k !== 1) throw new Error('no aplica una sola vez (' + k + '): «' + d.slice(0, 70) + '»'); return src.replace(d, h); }, ORIG);
const mutar = (d, h) => mutar2([[d, h]]);
const REGLA_D = "chars[i] === '子' && arr[i] === 'zǐ' && _PY_HAN.test(chars[i - 1]) && !_pyCubierto(chars, i, _pyZI)";
const MUT = [
    ['M1 apagar la regla D (子 sufijo)', mutar(REGLA_D, 'false && ' + REGLA_D)],
    ['M2 sacar la guarda «el carácter anterior es chino»', mutar(' && _PY_HAN.test(chars[i - 1]) && !_pyCubierto(chars, i, _pyZI)', ' && !_pyCubierto(chars, i, _pyZI)')],
    ['M3 sacar de la lista la «semilla / pieza» (瓜子 莲子 松子 棋子 精子 卵子 孢子)', mutar("'瓜子 莲子 松子 棋子 精子 卵子 孢子 ' +", "'' +")],
    ['M4 sacar de la lista a la persona culta / maestro / hijo', mutar2([
        ["'君子 夫子 孔子 孟子 庄子 荀子 墨子 曾子 老子 孙子兵法 韩非子 列子 晏子 鬼谷子 淮南子 抱朴子 诸子 弟子 学子 才子 士子 孺子 天子 太子 王子 公子 皇子 骄子 游子 赤子 孝子 浪子 仙子 ' +", "'' +"],
        ["'男子 女子 父子 母子 长子 次子 幼子 独子 养子 爱子 亲子 嫡子 庶子 继子 逆子 世子 嗣子 ' +", "'' +"]])],
    ['M5 sacar de la lista el 子 científico (电子 原子 分子 知识分子 量子…)', mutar("'电子 原子 分子 知识分子 量子 粒子 因子 离子 质子 中子 光子 ' +", "'' +")],
    ['M6 sacar de la lista la rama terrestre (甲子 丙子 戊子 庚子 壬子)', mutar("'甲子 丙子 戊子 庚子 壬子 子时 子夜 子午 ' +", "'子时 子夜 子午 ' +")],
    ['M7 sacar 子女 de la lista', mutar("'子女 子孙 子弟 子弹 子宫 子曰 子路 子贡')", "'子孙 子弟 子弹 子宫 子曰 子路 子贡')")],
    ['M8 sacar 子孙 de la lista', mutar("'子女 子孙 子弟 子弹 子宫 子曰 子路 子贡')", "'子女 子弟 子弹 子宫 子曰 子路 子贡')")],
    ['M9 sacar 子弹 de la lista', mutar("'子女 子孙 子弟 子弹 子宫 子曰 子路 子贡')", "'子女 子孙 子弟 子宫 子曰 子路 子贡')")],
    ['M10 sacar 子夜 de la lista', mutar("'甲子 丙子 戊子 庚子 壬子 子时 子夜 子午 ' +", "'甲子 丙子 戊子 庚子 壬子 子时 子午 ' +")],
    ['M11 la lista solo mira las palabras que TERMINAN en el 子', mutar('!_pyCubierto(chars, i, _pyZI)',
        '!Array.from({ length: _pyZI.max }, (_, k) => chars.slice(Math.max(0, i - k - 1), i + 1).join(\'\')).some((w) => _pyZI.set.has(w))')],
    ['M12 sacar 老子 de la lista', mutar("曾子 老子 孙子兵法", "曾子 孙子兵法")],
    ['M13 sacar 知识分子 y 分子 de la lista', mutar("'电子 原子 分子 知识分子 量子 粒子 因子 离子 质子 中子 光子 ' +", "'电子 原子 量子 粒子 因子 离子 质子 中子 光子 ' +")],
    ['M14 vaciar la lista cerrada', mutar('const _pyZI = _pySet(PINYIN_ZI_PALABRAS);', "const _pyZI = _pySet(['__nada__']);")],
    ['M15 sacar la entrada de 收拾', mutar("    ['收拾', 'shōu shi', null, 'shōu shí']\n", "    ['舍不得', 'shě bu de']\n")],
    ['M16 sacar de la entrada de 收拾 la lectura TOCFL', mutar("['收拾', 'shōu shi', null, 'shōu shí']", "['收拾', 'shōu shi']")],
    ['M17 sobrecorregir: 拾 → «shi» en cualquier palabra', mutar('        // D. 子 sufijo → «zi» salvo la lista cerrada', "        for (let i = 0; i < chars.length; i++) if (chars[i] === '拾') arr[i] = 'shi';\n        // D. 子 sufijo → «zi» salvo la lista cerrada")]
];
function correr(src, etiqueta) {
    const f = path.join(os.tmpdir(), 'neutro-' + process.pid + '-' + etiqueta + '.js');
    fs.writeFileSync(f, src);
    const r = spawnSync(process.execPath, [path.join(__dirname, 'pinyin-neutro.test.js')], { env: Object.assign({}, process.env, { PART_MUTADO: f }), encoding: 'utf8', timeout: 240000 });
    try { fs.unlinkSync(f); } catch (e) { /* noop */ }
    const out = (r.stdout || '') + (r.stderr || '');
    return { code: r.status, rojas: out.split('\n').filter((l) => /^FAIL/.test(l)).length, verde: /TODO OK/.test(out) };
}
ok(ORIG.indexOf('PINYIN_ZI_PALABRAS') > 0 && ORIG.indexOf("['收拾', 'shōu shi', null, 'shōu shí']") > 0, 'pinyin-familias.js trae la lista cerrada de 子 y la entrada de 收拾');
let r = correr(ORIG, 'control');
ok(r.code === 0 && r.verde && r.rojas === 0, 'M0 control: con pinyin-familias.js sin mutar pinyin-neutro sale VERDE (' + r.rojas + ' rojas)');
MUT.forEach(([nombre, src], i) => {
    const q = correr(src, 'm' + (i + 1));
    ok(q.code !== 0 && q.rojas > 0, nombre + ': pinyin-neutro se pone ROJA (' + q.rojas + ' comprobaciones rojas)');
});

console.log('\ncomprobaciones ' + n + ' · FAILS ' + fails + (fails ? '' : ' · TODO OK'));
process.exit(fails ? 1 : 0);
