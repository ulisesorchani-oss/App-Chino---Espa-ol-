/* ═══════════════════════════════════════════════════════════════════
 * pinyin-familias.js — v9.7x · pinyin por familia (TOCFL / HSK y el resto)
 *
 * Dos capas sobre pinyin-pro:
 *  1. «Errores»: lecturas que pinyin-pro genera mal en CUALQUIER familia
 *     (还书 huán, 包子 y 裙子 con zi neutro, 东西 dōngxi, 客气 kèqi). Se
 *     cargan UNA sola vez, al arrancar, con customPinyin: ese diccionario
 *     es estado global de la librería y vale para toda la app.
 *  2. «Convención»: TOCFL = la lista TOCFL embebida (pinyin-tocfl.js, se
 *     carga solo la primera vez que una pantalla TOCFL la pide); HSK y el
 *     resto = pinyin-pro tal cual (lecturas del continente). Esta capa NO
 *     usa customPinyin: pinyinFor reemplaza en la salida de pinyin-pro las
 *     palabras de la tabla (de izquierda a derecha, la más larga), así una
 *     familia nunca pisa a la otra al cambiar de pantalla.
 *
 * El pinyin se genera desde el simplificado. Para texto que solo existe en
 * tradicional (lo que se pega en el Lector), los caracteres se pasan a
 * simplificado UNO POR UNO, solo para generar el pinyin: el texto que se
 * muestra no cambia. La tabla carácter → carácter se arma con los datos de
 * la propia app la primera vez que hace falta (t2sForPinyin).
 * ═══════════════════════════════════════════════════════════════════ */

// ── capa «errores» (global, una sola vez) ──
const PINYIN_ERRORES = {
    '还书': 'huán shū', '還書': 'huán shū',
    '包子': 'bāo zi',
    '裙子': 'qún zi',
    '东西': 'dōng xi', '東西': 'dōng xi',
    '客气': 'kè qi', '客氣': 'kè qi'
};
try {
    if (typeof pinyinPro !== 'undefined' && pinyinPro.customPinyin) pinyinPro.customPinyin(PINYIN_ERRORES);
} catch (e) { /* sin pinyin-pro: el resto de la app ya degrada a sin pinyin */ }

// ── tabla TOCFL (carga perezosa) ──
const PINYIN_TOCFL_SRC = 'pinyin-tocfl.js?v=20261014a';
let _tocflPyPromise = null;
function ensureTocflPinyin() {
    if (window.PINYIN_TOCFL) return Promise.resolve(true);
    if (_tocflPyPromise) return _tocflPyPromise;
    _tocflPyPromise = new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = PINYIN_TOCFL_SRC;
        s.onload = () => resolve(!!window.PINYIN_TOCFL);
        s.onerror = () => { _tocflPyPromise = null; resolve(false); }; // sin tabla: pinyin-pro tal cual
        document.head.appendChild(s);
    });
    return _tocflPyPromise;
}
let _tocflPyMax = 0;
function tocflPyMax() {
    if (!_tocflPyMax && window.PINYIN_TOCFL) {
        Object.keys(window.PINYIN_TOCFL).forEach(k => { _tocflPyMax = Math.max(_tocflPyMax, Array.from(k).length); });
    }
    return _tocflPyMax;
}

// ── tradicional → simplificado, carácter por carácter, SOLO para el pinyin ──
// Pares alineados de las palabras de la app: vocabulario HSK/TOCFL embebido
// ([simplificado, tradicional]) y entradas de dict-mini con su tradicional.
// Los alias sueltos de dict-mini NO entran: algunos apuntan del tradicional al
// simplificado y otros a otra palabra (這本 → 一本). Quedan afuera: 畫 (画 o 划), los caracteres con más de
// un simplificado posible y los que también se usan como simplificado en la
// propia app (著 de 显著, por ejemplo): así pasar texto ya simplificado no
// cambia nada.
let _t2s = null;
function t2sForPinyin() {
    if (_t2s) return _t2s;
    const cand = new Map();   // tradicional → Set(simplificados)
    const simpChars = new Set();
    let pairs = 0;
    const pair = (simp, trad) => {
        const a = Array.from(String(simp || '')), b = Array.from(String(trad || ''));
        if (!a.length || a.length !== b.length) return;
        pairs++;
        a.forEach((c, i) => {
            simpChars.add(c);
            if (b[i] !== c) {
                if (!cand.has(b[i])) cand.set(b[i], new Set());
                cand.get(b[i]).add(c);
            }
        });
    };
    if (typeof EMBEDDED_MODULE_DATA !== 'undefined') {
        Object.keys(EMBEDDED_MODULE_DATA).forEach(k => {
            const rows = EMBEDDED_MODULE_DATA[k];
            if (Array.isArray(rows)) rows.forEach(r => { if (Array.isArray(r) && r[1]) pair(r[0], r[1]); });
        });
    }
    const raw = (typeof window !== 'undefined' && window.DICT_MINI) || {};
    Object.keys(raw).forEach(k => {
        const v = raw[k];
        if (Array.isArray(v) && v[2]) pair(k, v[2]);        // entrada con su tradicional
    });
    const map = new Map();
    let ambiguous = 0, usedAsSimp = 0;
    cand.forEach((set, t) => {
        if (t === '畫') return;
        if (set.size !== 1) { ambiguous++; return; }
        if (simpChars.has(t)) { usedAsSimp++; return; }
        map.set(t, set.values().next().value);
    });
    _t2s = map;
    t2sForPinyin.stats = { pairs: pairs, chars: map.size, ambiguous: ambiguous, usedAsSimp: usedAsSimp };
    return map;
}
function simpForPinyin(text) {
    const m = t2sForPinyin();
    let out = '';
    for (const c of String(text || '')) out += m.get(c) || c;
    return out;
}

// ── tono de una sílaba con marca (1–4; 5 = neutro) ──
function pinyinToneNum(syl) {
    const s = String(syl || '');
    if (/[āēīōūǖĀĒĪŌŪǕ]/.test(s)) return 1;
    if (/[áéíóúǘÁÉÍÓÚǗ]/.test(s)) return 2;
    if (/[ǎěǐǒǔǚǍĚǏǑǓǙ]/.test(s)) return 3;
    if (/[àèìòùǜÀÈÌÒÙǛ]/.test(s)) return 4;
    return 5;
}

// ── correcciones de lecturas que pinyin-pro lee mal (medido sobre los datos de la app: también en simplificado). SOLO dentro de pinyinFor: no tocan
//    pinyinPro ni a quien lo llama directo (app.js, dict.js, VoiceRecorder…), a diferencia de PINYIN_ERRORES (customPinyin, global). ──
// A. por CARÁCTER, sobre el texto ORIGINAL (tradicional) antes de la conversión: 髮/臟/幹 se funden en 发/脏/干 y se pierde cuál era. No pisa una sílaba que
//    ya sale neutra (頭髮 sigue «tóu fa»), ni toca 發 / 乾 / 髒 / 干. 髮 sigue la convención de cada familia: HSK «fà» (continente), TOCFL «fǎ» (la lista
//    TOCFL dice 头发 «tóu fǎ», 发型 «fǎ xíng»). Límite conocido: en texto informal se escribe 臟 por 髒 («sucio», zāng) y ahí daría «zàng».
const PINYIN_CARACTERES_TRAD = { hsk: { '髮': 'fà', '臟': 'zàng', '幹': 'gàn' }, tocfl: { '髮': 'fǎ', '臟': 'zàng', '幹': 'gàn' } };
// B. por PALABRA, clave en SIMPLIFICADO, aplicada al texto ya convertido (cubre al que escribe en simplificado y al que escribe en tradicional).
//    [palabra, sílabas, «no seguida de», sílabas de TOCFL]: si lo que viene después empieza con alguno de los terceros, la entrada NO se aplica (queda la lectura
//    de pinyin-pro): 不确定为什么 (wèishénme) y 决定为了你留下 (wèile) no son 为 «wéi». Coincidencia más larga, de izquierda a derecha. Se salta si en el texto
//    ORIGINAL hay un 乾 (乾嗎 «¿está seco?» convierte a 干吗, pero 乾 es gān). La familia TOCFL manda después.
//    Fuera a propósito (dudosas, las revisa el docente): 为人 有为 为师 转动 尽可能 处在 (好处在于 / 到处在找 se leen distinto) y 定为: 一定为你 / 决定为你 / 肯定为你
//    son «wèi» (por, para) y 被定为 / 认定为 son «wéi»; con la palabra sola no se distingue, así que 定为 queda como pinyin-pro («wèi»).
const PINYIN_NO_WEI = ['什么', '了'];
const PINYIN_PALABRAS = [
    ['理发', 'lǐ fà', null, 'lǐ fǎ'], ['心脏', 'xīn zàng'], ['肝脏', 'gān zàng'], ['说干就干', 'shuō gàn jiù gàn'], ['干嘛', 'gàn ma'], ['干吗', 'gàn ma'],
    ['变为', 'biàn wéi', PINYIN_NO_WEI], ['列为', 'liè wéi', PINYIN_NO_WEI], ['视为', 'shì wéi', PINYIN_NO_WEI],
    ['尤为', 'yóu wéi', PINYIN_NO_WEI], ['身为', 'shēn wéi', PINYIN_NO_WEI],
    ['还款', 'huán kuǎn'], ['载体', 'zài tǐ'], ['卷入', 'juǎn rù'], ['钻空子', 'zuān kòng zi'],
    // 血 de 一针见血 es «xiě» (habla), no «xuè»; 非得 y 总得 son «děi» («deber»). (我得 + verbo queda afuera: 我得了病 es «dé le»; ver C.)
    ['一针见血', 'yì zhēn jiàn xiě'], ['非得', 'fēi děi'], ['总得', 'zǒng děi'],
    // 受得了 (potencial, del vocabulario): «shòu de liǎo»; la guardia de C (得 + 了 queda como estaba, por 我得了病) la dejaría «dé le»
    ['受得了', 'shòu de liǎo'],
    // V + 不得 / 得出 potencial, neutras en el vocabulario (舍不得 «shěbude», 怪不得, 恨不得, 看得出): las cubren 不得 / 得出 de la lista de «dé» de C (不得入内, 得出结论), así que van por palabra.
    // 不得 suelto sigue «bù dé» (任何人不得入内); otros V + 不得 (看不得, 吃不得) quedan como pinyin-pro, igual que antes.
    ['舍不得', 'shě bu de'], ['怪不得', 'guài bu de'], ['恨不得', 'hèn bu de'], ['看得出', 'kàn de chū'],
    // 收拾: HSK (continente) «shōu shi» con 拾 neutro (el vocabulario HSK5 trae «shōushi»); TOCFL (Taiwán) «shōu shí», como la lista TOCFL B2/B4: es una diferencia REGIONAL
    // real, no un error (por eso no va al docente). 拾 suelto o en otra palabra (拾起, 拾金不昧, 拾取) NO se toca: sigue «shí»; la entrada es solo para la palabra 收拾.
    ['收拾', 'shōu shi', null, 'shōu shí']
];
const _pinyinPalabrasMax = PINYIN_PALABRAS.reduce((m, e) => Math.max(m, Array.from(e[0]).length), 0);
const _pinyinPalabrasMapa = new Map(PINYIN_PALABRAS.map((e) => [e[0], e]));

// C. por CONTEXTO: las partículas 地 (adverbial) y 得 (complemento) y el 著 sufijo. pinyin-pro lee «dì» / «dé» / «zhù» casi siempre; medido sobre los datos de la app
//    (723 cadenas con 地, 得, 著 o 血): 地 («慢慢地走») y 得 («说得对», «美得沉鱼落雁») salen «dì» / «dé» y deben ser «de»; 著 en texto tradicional («拿著», «著急») sale «zhù»
//    y debe ser «zhe» / «zháo» / «zhuó». Como pinyinFor recibe TEXTO LIBRE (Pronunciación libre, textos personales), las reglas son por defecto + EXCEPCIONES explícitas:
//    · 地 → «de» si está entre dos caracteres chinos, NO es parte de una palabra con «dì» (PINYIN_DI_PALABRAS), no sigue a un clasificador de tierra (这块地, 一片地) y no
//      precede a 的 (这块地的价格). 地 al principio o al final de la frase, o suelto como sustantivo, sigue «dì».
//    · 得 → «de» si está entre dos caracteres chinos, NO es parte de una palabra con «dé» (PINYIN_DE_PALABRAS: 不得不, 得到, 取得, 难得, 心得, 得意, 得罪, 得分, 了不得,
//      不得已, 适得其反…) y no va seguido de 了 (我得了病 es «dé le»). 非得 / 总得 son «děi» (tabla B). 我得 + verbo («děi») NO se resuelve: sin saber la clase de palabra
//      no se distingue de un complemento (sale «de», como el 得 de complemento; antes salía «dé»: igual de mal).
//    · 著 → 着 solo para la lectura (el texto que se ve no cambia), salvo las palabras con «zhù» (PINYIN_ZHU_PALABRAS: 著名, 著作, 显著…): pinyin-pro lee 着 «zhe» / «zháo» /
//      «zhuó» según el contexto (拿着, 着急, 着手).
//    Las listas salen del vocabulario HSK/TOCFL de la app (tests/pinyin-particulas.test.js comprueba que cada palabra del vocabulario con «dì» / «dé» / «zhù» siga leyéndose así)
//    más palabras comunes que no están en los datos. Estáticas a propósito: el resultado no depende del orden de carga ni de que el vocabulario esté presente.
//    Quedan como pinyin-pro (sin cambio): 不见得 / 巴不得 / 顾不得 / 落得 (el vocabulario las trae con «dé»; el diccionario las trata como neutras) y 看得到 (no se distingue de 得到).
const PINYIN_DI_PALABRAS = ('产地 余地 内地 原地 发源地 各地 园地 土地 地上 地下 地下室 地下水 地主 地位 地势 地区 地名 地图 地址 地域 地带 地形 地摊 地方 地板 地步 地段 地毯 地点 地狱 地球 ' +
    '地理 地表 地质 地道 地铁 地铁站 地震 地面 场地 基地 境地 墓地 外地 大地 天地 天经地义 天长地久 实地 就地 山地 工地 开天辟地 当地 惊天动地 房地产 暗地里 本地 死心塌地 殖民地 ' +
    '特地 田地 盆地 目的地 空地 绿地 翻天覆地 耕地 胜地 草地 营地 落地 质地 遍地 道地 陆地 随时随地 ' +
    // no están en los datos: tierra y lugares
    '种地 菜地 荒地 平地 低地 高地 谷地 湿地 沙地 林地 旱地 水地 宅地 用地 洼地 坡地 占地 圈地 买地 卖地 租地 拿地 地皮 地雷 地瓜 地沟 地窖 地契 地租 地标 地壳 地核 地心 地利 地头 ' +
    '地宫 地保 地支 地貌 地府 地中海 地里 厚地 福地 生地 死地 绝地 属地 聚居地 根据地 栖息地 避难地 旅游胜地 阵地 领地 故地 之地 出生地 所在地 居住地 ' +
    // idiomas con 天…地
    '地动山摇 天昏地暗 铺天盖地 因地制宜 地大物博 天南地北 天翻地覆 天崩地裂 欢天喜地 地久天长 顶天立地').split(' ');
const PINYIN_DE_PALABRAS = ('不得 不得不 不得了 不得已 不得而知 不见得 值得 取得 只得 哭笑不得 多劳多得 巴不得 得不偿失 得了 得以 得体 得出 得分 得到 得力 得天独厚 得失 得奖 得当 得意 得意扬扬 得手 ' +
    '得益于 得知 得罪 心安理得 心得 怡然自得 所得 获得 落得 赢得 难得 难得一见 顾不得 ' +
    // no están en los datos
    '了不得 适得其反 得病 得宠 得志 得空 得便 得逞 得闲 得名 得益 得人 得法 得济 得救 得胜 洋洋得意 扬扬得意 得意洋洋 得意忘形 志得意满 求之不得 求而不得 不可得 得不到 ' +
    '得而复失 相得益彰 相得 习得 博得 求得 换得 享得 赚得 得寸进尺 得过且过 得心应手 自得其乐 自得 不得人心 不得志 偶得 得鱼忘筌').split(' ');
// Solo palabras donde 著 NO puede ser el sufijo del verbo. Quedan afuera a propósito 著书 / 著有 / 著者 (拿著书, 看著有人, 看著者: contienen la palabra pero 著 es «zhe»);
// 著名 y 著作 se mantienen aunque «帶著名片» o «拿著作業» las contengan (más raro que 著名 / 著作 como palabra).
const PINYIN_ZHU_PALABRAS = ('显著 著名 著作 名著 专著 著称 著述 著录 著书立说 卓著 昭著 巨著 论著 译著 编著 合著 遗著 原著 新著 拙著 大著 ' +
    '著稱 著錄 著書立說 論著 譯著 編著 遺著 專著 顯著').split(' ');
const PINYIN_DI_MEDIDAS = '块片亩座处带';   // clasificadores: 这块地, 一片地, 一亩地 (地 es el sustantivo)
// D. 子 sufijo → NEUTRO («zi»): 桌子, 孩子, 虫子, 鞋子, 饺子, 肚子, 箱子, 日子, 样子, 种子 (zhǒngzi). pinyin-pro lee «zǐ» en muchas de esas palabras. Medido sobre el vocabulario HSK 1-9 (132 palabras
//    terminadas en 子): hoy 85 bien y 47 mal (todas mal por «zǐ»); con la regla, 132 bien. Como pinyinFor recibe TEXTO LIBRE, la regla es «por defecto + lista cerrada de excepciones», NO una tabla de
//    palabras neutras: probado con retención (reglas con el vocabulario HSK 1-6, evaluadas en HSK 7-9, palabras que «no están en los datos»), la tabla no mejora nada y la regla acierta casi todo.
//    · 子 → «zi» si pinyin-pro lo da «zǐ», el carácter anterior es chino y 子 NO es parte de una palabra de PINYIN_ZI_PALABRAS. 子 al principio del texto o después de un signo
//      (子曰, «子不学») queda como pinyin-pro: sin palabra a la izquierda no es sufijo.
//    · Lista cerrada = las palabras donde 子 SÍ es «zǐ»: 子 «semilla / pieza» (瓜子, 莲子, 棋子, 精子…) y 子 de persona culta, maestro o hijo (君子, 孔子, 弟子, 学子, 长子…).
//      La lista cubre TAMBIÉN las palabras que EMPIEZAN con 子 cuando las precede otro carácter: 我的子女, 他们的子孙, 这些子弹, 的子夜 → «zǐ» (se mira cada palabra de la lista que
//      contenga el 子, no solo las que terminan en él; ver _pyCubierto).
//    · Ante la duda NO se corrige (queda como pinyin-pro): 老子 (lǎozi «papá» / Lǎozǐ el filósofo) va en la lista, así que sigue «zǐ». Para el docente: 老子, 小子, 孙子 (ver docs/pendientes-app.md).
//    · Límites conocidos: un 子 sufijo seguido de una palabra de la lista que empieza con 子 queda «zǐ» como hoy (孩子弹钢琴: 子弹); en nombres propios (山田花子) la regla da «zi» aunque el nombre se lea «zǐ»; y las palabras con 子 inicial que no están en la lista (子公司, 子集) detrás de un carácter chino salen «zi».
//    La lista salió del vocabulario HSK/TOCFL de la app y de palabras comunes que no están en los datos. Estática a propósito: el resultado no depende del orden de carga ni de que el vocabulario esté.
const PINYIN_ZI_PALABRAS = (
    // 子 «semilla / pieza / célula»
    '瓜子 莲子 松子 棋子 精子 卵子 孢子 ' +
    // 子 de persona culta, maestro, noble o hijo (君子, 孔子…): «zǐ»
    '君子 夫子 孔子 孟子 庄子 荀子 墨子 曾子 老子 孙子兵法 韩非子 列子 晏子 鬼谷子 淮南子 抱朴子 诸子 弟子 学子 才子 士子 孺子 天子 太子 王子 公子 皇子 骄子 游子 赤子 孝子 浪子 仙子 ' +
    '男子 女子 父子 母子 长子 次子 幼子 独子 养子 爱子 亲子 嫡子 庶子 继子 逆子 世子 嗣子 ' +
    // 子 científico (电子, 原子, 分子…); 知识分子 ya lo cubre 分子 y va igual por claridad
    '电子 原子 分子 知识分子 量子 粒子 因子 离子 质子 中子 光子 ' +
    // 子 como rama terrestre (甲子 y los otros años del ciclo con 子, 子时, 子夜, 子午)
    '甲子 丙子 戊子 庚子 壬子 子时 子夜 子午 ' +
    // palabras que EMPIEZAN con 子 (se miran también cuando las precede otro carácter)
    '子女 子孙 子弟 子弹 子宫 子曰 子路 子贡').split(' ');
const _pySet = (a) => ({ set: new Set(a), max: a.reduce((m, w) => Math.max(m, Array.from(w).length), 0) });
const _pyDI = _pySet(PINYIN_DI_PALABRAS), _pyDE = _pySet(PINYIN_DE_PALABRAS), _pyZHU = _pySet(PINYIN_ZHU_PALABRAS);
const _pyZI = _pySet(PINYIN_ZI_PALABRAS);
// E. Tono NEUTRO por PALABRA (solo HSK; TOCFL sigue su propia lista): 谢谢 «xiè xie», 朋友 «péng you», 名字 «míng zi», 晚上 «wǎn shang», 时候 «shí hou»… pinyin-pro
//    les da tono pleno a la segunda sílaba. Las palabras salen del vocabulario HSK 1-6 de la app: son las que su pinyin oficial difiere de pinyinFor SOLO en el tono neutro.
//    Fila = [palabra, sílabas, «no seguida de» (caracteres), «no precedida de» (caracteres)]. Las dos guardias evitan cruces entre palabras: 多少年 (多 + 少年),
//    马上边 (马上 + 边), 首先生 (首先 + 生), 晚上车 (晚 + 上车), 多多少少, 老婆婆, 意想不到, 故事天明 (孝经: 故 + 事天). Se aplica la más larga primero y SOLO si cada sílaba coincide sin tono con lo que ya había (si pinyin-pro
//    leyó otra cosa, p. ej. 还 «huán», la palabra no se toca).
//    Quedan afuera a propósito: V + 上/下/里 y N + 上 compositivos (关上, 坐下, 车上, 家里), palabras con dos lecturas según el sentido (地方 dìfāng / dìfang, 大人, 爱人,
//    大方, 人家, 买卖, 自在), 了不起 (除了不起床), 打发 (fijado «dǎ fā» en pinyin-correcciones), lo terminado en 子 (lo cubre D), 收拾 (está en B) y HSK 7-9.
const PINYIN_NEUTROS = [
    // HSK 1
    ['北边', 'běi bian'], ['东边', 'dōng bian'], ['南边', 'nán bian'], ['西边', 'xī bian'], ['后边', 'hòu bian'], ['前边', 'qián bian'], ['里边', 'lǐ bian', null, '公'], ['外边', 'wài bian'],
    ['上边', 'shàng bian', null, '马一往向'], ['下边', 'xià bian', null, '马一往向'], ['左边', 'zuǒ bian'], ['右边', 'yòu bian'], ['对不起', 'duì bu qǐ'], ['多少', 'duō shao', '年女爷林数', '多'], ['告诉', 'gào su'],
    ['还是', 'hái shi'], ['没关系', 'méi guān xi'], ['名字', 'míng zi'], ['明白', 'míng bai'], ['朋友', 'péng you'], ['时候', 'shí hou', '选车补诊机审'], ['晚上', 'wǎn shang', '车班学课网台楼山市'],
    ['早上', 'zǎo shang', '车班学课网台楼山市'], ['先生', 'xiān sheng', null, '首原事优领预抢争率祖'], ['谢谢', 'xiè xie'],
    // HSK 2
    ['差不多', 'chà bu duō'], ['故事', 'gù shi', '天地'], ['清楚', 'qīng chu'], ['商量', 'shāng liang'], ['事情', 'shì qing', '况节绪感报', '董理军刑领执'], ['舒服', 'shū fu'], ['太太', 'tài tai'], ['笑话', 'xiào hua'],
    ['星星', 'xīng xing'], ['眼睛', 'yǎn jing'], ['意思', 'yì si'], ['月亮', 'yuè liang'], ['早晨', 'zǎo chen'],
    // HSK 3
    ['本事', 'běn shi', null, '基根日资成样剧书文版原'], ['打听', 'dǎ ting'], ['底下', 'dǐ xia', null, '到彻'], ['工夫', 'gōng fu'], ['功夫', 'gōng fu'], ['姑娘', 'gū niang'], ['困难', 'kùn nan'], ['麻烦', 'má fan'],
    ['生意', 'shēng yi', '外义见识', '发学产出民人卫先后派衍催新再复滋'], ['消息', 'xiāo xi'], ['主意', 'zhǔ yi', '识志义向', '民君自地业公'],
    // HSK 4
    ['窗户', 'chuāng hu'], ['大爷', 'dà ye'], ['对付', 'duì fu'], ['恶心', 'ě xin'], ['护士', 'hù shi'], ['讲究', 'jiǎng jiu'], ['看不起', 'kàn bu qǐ'], ['口袋', 'kǒu dai'], ['来不及', 'lái bu jí'],
    ['老婆', 'lǎo po', '婆'], ['老实', 'lǎo shi'], ['离不开', 'lí bu kāi'], ['粮食', 'liáng shi'], ['脑袋', 'nǎo dai'], ['热闹', 'rè nao'], ['受不了', 'shòu bu liǎo'], ['说不定', 'shuō bu dìng'],
    ['学问', 'xué wen', '题', '数化文科哲医大中小同'], ['运气', 'yùn qi'], ['在乎', 'zài hu'], ['招呼', 'zhāo hu'], ['上个月', 'shàng ge yuè'], ['下个月', 'xià ge yuè'],
    // HSK 5
    ['比方', 'bǐ fang', '法式案向面位程', '对类相无'], ['玻璃', 'bō li'], ['打扮', 'dǎ ban'], ['快活', 'kuài huo'], ['厉害', 'lì hai'], ['脾气', 'pí qi'], ['葡萄', 'pú tao'], ['情形', 'qíng xing'],
    ['忍不住', 'rěn bu zhù'], ['月饼', 'yuè bing'], ['指甲', 'zhǐ jia'],
    // HSK 6
    ['赶不上', 'gǎn bu shàng'], ['官司', 'guān si'], ['欺负', 'qī fu'], ['岁数', 'suì shu'], ['想不到', 'xiǎng bu dào', null, '意'], ['薪水', 'xīn shui']
];
const _pyNeutrosMapa = new Map(PINYIN_NEUTROS.map((e) => [e[0], e]));
const _pyNeutrosMax = PINYIN_NEUTROS.reduce((m, e) => Math.max(m, Array.from(e[0]).length), 0);
const _pySinTono = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
const _PY_HAN = /[㐀-鿿豈-﫿]/;
// ¿el carácter i está dentro de alguna palabra de la lista?
function _pyCubierto(chars, i, L) {
    for (let n = Math.min(L.max, chars.length); n >= 2; n--) {
        for (let a = Math.max(0, i - n + 1); a <= i && a + n <= chars.length; a++) if (L.set.has(chars.slice(a, a + n).join(''))) return true;
    }
    return false;
}
// 著 → 着 (solo para pinyin-pro), salvo las palabras con «zhù»
function _pyZhuAZhe(src) {
    if (src.indexOf('著') === -1) return src;
    const ch = Array.from(src);
    ch.forEach((c, i) => { if (c === '著' && !_pyCubierto(ch, i, _pyZHU)) ch[i] = '着'; });
    return ch.join('');
}

// Sílabas 1:1 con los caracteres de `text` (mismo formato que
// pinyinPro.pinyin(text, {type:'array'})), en la convención de la familia
// de `ref` (lección, id de módulo, 'tocfl' o 'hsk'; ver familyOf en app.js).
function pinyinArrayFor(text, ref) {
    if (typeof pinyinPro === 'undefined') return [];
    const src = _pyZhuAZhe(simpForPinyin(text));   // C: 著 → 着 salvo compuestos con «zhù» (misma cantidad de caracteres)
    let arr;
    try { arr = pinyinPro.pinyin(src, { type: 'array' }); } catch (e) { return []; }
    const fam = (typeof familyOf === 'function') ? familyOf(ref) : 'hsk';
    const T = (fam === 'tocfl') ? window.PINYIN_TOCFL : null;
    const chars = Array.from(src);
    if (arr.length === chars.length) {
        const orig = Array.from(String(text || ''));
        // A. por carácter, sobre el texto original (misma cantidad de caracteres que `src`: la conversión es 1:1)
        if (orig.length === chars.length) {
            const porCar = PINYIN_CARACTERES_TRAD[fam === 'tocfl' ? 'tocfl' : 'hsk'];
            orig.forEach((c, i) => { if (porCar[c] && pinyinToneNum(arr[i]) !== 5) arr[i] = porCar[c]; });
        }
        // B. por palabra (clave simplificada), la más larga primero, de izquierda a derecha, con «no seguida de»
        for (let i = 0; i < chars.length;) {
            let hit = 0;
            for (let L = Math.min(_pinyinPalabrasMax, chars.length - i); L >= 2; L--) {
                const e = _pinyinPalabrasMapa.get(chars.slice(i, i + L).join(''));
                if (!e) continue;
                const sig = chars.slice(i + L, i + L + 3).join('');
                if (e[2] && e[2].some((x) => sig.indexOf(x) === 0)) continue;
                if (orig.length === chars.length && orig.slice(i, i + L).indexOf('乾') !== -1) continue;
                const syl = (fam === 'tocfl' && e[3] ? e[3] : e[1]).split(' ');
                if (syl.length !== L) continue;
                for (let j = 0; j < L; j++) arr[i + j] = syl[j];
                hit = L;
                break;
            }
            i += hit || 1;
        }
        // C. por contexto: 地 adverbial y 得 de complemento → «de» (ver el comentario de PINYIN_DI_PALABRAS)
        for (let i = 1; i < chars.length - 1; i++) {
            const c = chars[i];
            if (c === '地' && arr[i] === 'dì') {
                if (_PY_HAN.test(chars[i - 1]) && _PY_HAN.test(chars[i + 1]) && chars[i + 1] !== '的' && PINYIN_DI_MEDIDAS.indexOf(chars[i - 1]) === -1 && !_pyCubierto(chars, i, _pyDI)) arr[i] = 'de';
            } else if (c === '得' && arr[i] === 'dé') {
                if (_PY_HAN.test(chars[i - 1]) && _PY_HAN.test(chars[i + 1]) && chars[i + 1] !== '了' && !_pyCubierto(chars, i, _pyDE)) arr[i] = 'de';
            }
        }
        // D. 子 sufijo → «zi» salvo la lista cerrada (ver el comentario de PINYIN_ZI_PALABRAS)
        for (let i = 1; i < chars.length; i++) {
            if (chars[i] === '子' && arr[i] === 'zǐ' && _PY_HAN.test(chars[i - 1]) && !_pyCubierto(chars, i, _pyZI)) arr[i] = 'zi';
        }
        // E. tono neutro por palabra (solo HSK; ver el comentario de PINYIN_NEUTROS)
        if (fam !== 'tocfl') {
            for (let i = 0; i < chars.length;) {
                let hit = 0;
                for (let L = Math.min(_pyNeutrosMax, chars.length - i); L >= 2; L--) {
                    const e = _pyNeutrosMapa.get(chars.slice(i, i + L).join(''));
                    if (!e) continue;
                    if (e[2] && i + L < chars.length && e[2].indexOf(chars[i + L]) !== -1) continue;
                    if (e[3] && i > 0 && e[3].indexOf(chars[i - 1]) !== -1) continue;
                    const syl = e[1].split(' ');
                    if (syl.length !== L) continue;
                    let igual = true;
                    for (let j = 0; j < L; j++) if (_pySinTono(arr[i + j]) !== _pySinTono(syl[j])) { igual = false; break; }
                    if (!igual) continue;
                    for (let j = 0; j < L; j++) arr[i + j] = syl[j];
                    hit = L;
                    break;
                }
                i += hit || 1;
            }
        }
    }
    if (T && arr.length === chars.length) {
        const max = tocflPyMax();
        for (let i = 0; i < chars.length;) {
            let hit = 0;
            for (let L = Math.min(max, chars.length - i); L >= 2; L--) {
                const w = chars.slice(i, i + L).join('');
                if (T[w]) {
                    const syl = T[w].split(' ');
                    if (syl.length === L) { for (let j = 0; j < L; j++) arr[i + j] = syl[j]; hit = L; }
                    break;
                }
            }
            i += hit || 1;
        }
    }
    return arr;
}

// Texto de pinyin (como pinyinPro.pinyin(text)): sílabas separadas por espacio;
// el 兒 final de la lista TOCFL ("r") se pega a la sílaba anterior.
function pinyinFor(text, ref) {
    return pinyinArrayFor(text, ref).join(' ').replace(/ r(?= |$)/g, 'r');
}

// Ítems como pinyinPro.pinyin(text, {type:'all'}) — origin = el carácter
// ORIGINAL (tradicional si lo era), pinyin y tono según la familia.
function pinyinItemsFor(text, ref) {
    const chars = Array.from(String(text || ''));
    const arr = pinyinArrayFor(text, ref);
    if (arr.length !== chars.length) return null;
    const han = /[㐀-鿿豈-﫿]/;
    return chars.map((c, i) => {
        const isZh = han.test(c);
        return { origin: c, pinyin: isZh ? arr[i] : c, num: isZh ? pinyinToneNum(arr[i]) : 0, isZh: isZh };
    });
}
