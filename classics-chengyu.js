/* ============================================================
   classics-chengyu.js — 成语 Chengyu: módulo de Aprender → 📜 Clásicos (lector con una ficha por chengyu + práctica de huecos en Hoy).
   GENERADO por tools/build-chengyu.js desde tools/chengyu/fuente.json: NO editar a mano
   (tools/check-chengyu.js lo vuelve a calcular y falla si no coincide).
   · Solo chengyu de 4 caracteres. El nivel sale de data/hsk7.json, hsk8.json y hsk9.json ('aprox' si no está en esa lista).
   · Tradicional: OpenCC s2tw. Pinyin: pinyinFor(texto, 'hsk'), la convención del lector; salvo las entradas con ej_py_corr (corregidas a mano: 地 adverbial «dì» → «de»).
   · Todo el chino, el pinyin y las frases de ejemplo están PENDIENTES de revisión (docs/revision-chengyu.md).
   · Se suma a window.CLASSIC_TEXTS / window.CLASSIC_T (classics.js, cargado antes), agrega window.CLASSIC_FICHA (la lee classics-reader.js)
     y EMBEDDED_MODULE_DATA['Clasicos-Chengyu'] (data-embedded.js, cargado antes: la práctica de Hoy sale de ahí, no de data/classics/*.json).
   ============================================================ */
(function () {
"use strict";
var C = window.CLASSIC_TEXTS, T = window.CLASSIC_T;
if (!C || !T) return;
C["Clasicos-Chengyu"] = {
 "es": "Chengyu",
 "emoji": "🧩",
 "badge": "chengyu",
 "badgeTxt": "expresiones de cuatro caracteres",
 "badgeCard": "chengyu",
 "meta": "1 tanda · 10 chengyu",
 "intro": "Un chengyu es una expresión fija de cuatro caracteres, con una imagen o una historia detrás. Abrí la ficha de cada uno: qué dice al pie de la letra, qué significa y un ejemplo para escuchar. Después practicalos con huecos en Hoy.",
 "zh": "成语",
 "zhT": "成語",
 "py": "chéngyǔ",
 "blocks": [
  {
   "n": "第一组 · Tanda 1",
   "l": [
    [
     "独一无二",
     "único, sin igual"
    ],
    [
     "成千上万",
     "miles y miles"
    ],
    [
     "乱七八糟",
     "todo revuelto, un desastre"
    ],
    [
     "大惊小怪",
     "asustarse por nada"
    ],
    [
     "不以为然",
     "no estar de acuerdo, no darle valor"
    ],
    [
     "彬彬有礼",
     "educado, cortés"
    ],
    [
     "废寝忘食",
     "olvidarse de comer y dormir por algo"
    ],
    [
     "不翼而飞",
     "desaparecer sin dejar rastro"
    ],
    [
     "一本正经",
     "con toda seriedad (a veces irónico)"
    ],
    [
     "胡说八道",
     "decir disparates"
    ]
   ]
  }
 ]
};
T.line["Clasicos-Chengyu"] = ["獨一無二","成千上萬","亂七八糟","大驚小怪","不以為然","彬彬有禮","廢寢忘食","不翼而飛","一本正經","胡說八道"];
T.label["Clasicos-Chengyu"] = ["第一組 · Tanda 1"];
window.CLASSIC_FICHA = window.CLASSIC_FICHA || {};
window.CLASSIC_FICHA["Clasicos-Chengyu"] = [
 {
  "py": "dú yī wú èr",
  "nivel": "HSK 7",
  "literal": "uno solo, no hay un segundo",
  "significado": "único, sin igual",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "这幅画独一无二，世界上只有这一幅。",
   "zhT": "這幅畫獨一無二，世界上只有這一幅。",
   "py": "zhè fú huà dú yī wú èr ， shì jiè shàng zhǐ yǒu zhè yì fú 。",
   "es": "Este cuadro es único: en el mundo hay uno solo."
  },
  "tanda": 1,
  "revision": "pendiente"
 },
 {
  "py": "chéng qiān shàng wàn",
  "nivel": "HSK 7",
  "literal": "llegar a miles, subir a decenas de miles",
  "significado": "miles y miles",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "每年有成千上万的游客来这里看海。",
   "zhT": "每年有成千上萬的遊客來這裡看海。",
   "py": "měi nián yǒu chéng qiān shàng wàn de yóu kè lái zhè lǐ kàn hǎi 。",
   "es": "Todos los años vienen miles y miles de turistas a ver el mar."
  },
  "tanda": 1,
  "revision": "pendiente"
 },
 {
  "py": "luàn qī bā zāo",
  "nivel": "HSK 8",
  "literal": "desorden, siete, ocho, echado a perder",
  "significado": "todo revuelto, un desastre",
  "origen": null,
  "equivalente": "patas para arriba",
  "ej": {
   "zh": "你看，房间里乱七八糟的，快整理一下！",
   "zhT": "你看，房間裡亂七八糟的，快整理一下！",
   "py": "nǐ kàn ， fáng jiān lǐ luàn qī bā zāo de ， kuài zhěng lǐ yí xià ！",
   "es": "¡Mirá cómo está el cuarto, todo revuelto! Ordenalo ya."
  },
  "tanda": 1,
  "revision": "pendiente"
 },
 {
  "py": "dà jīng xiǎo guài",
  "nivel": "HSK 7",
  "literal": "sobresaltarse mucho, extrañarse por poco",
  "significado": "asustarse por nada",
  "origen": null,
  "equivalente": "hacer una tormenta en un vaso de agua",
  "ej": {
   "zh": "不过是一只小虫，没必要大惊小怪。",
   "zhT": "不過是一隻小蟲，沒必要大驚小怪。",
   "py": "bú guò shì yì zhī xiǎo chóng ， méi bì yào dà jīng xiǎo guài 。",
   "es": "Es solo un bichito, no es para tanto."
  },
  "tanda": 1,
  "revision": "pendiente"
 },
 {
  "py": "bù yǐ wéi rán",
  "nivel": "HSK 7",
  "literal": "no considerarlo correcto",
  "significado": "no estar de acuerdo, no darle valor",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "听了他的建议，经理不以为然地摇了摇头。",
   "zhT": "聽了他的建議，經理不以為然地搖了搖頭。",
   "py": "tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。",
   "es": "Al oír su propuesta, el gerente negó con la cabeza, en desacuerdo."
  },
  "tanda": 1,
  "revision": "pendiente"
 },
 {
  "py": "bīn bīn yǒu lǐ",
  "nivel": "HSK 7",
  "literal": "refinado, con cortesía",
  "significado": "educado, cortés",
  "origen": "Viene de una frase de las Analectas (capítulo «Yong Ye») que dice que la persona ideal equilibra lo natural y lo cultivado: «wén zhì bīn bīn».",
  "equivalente": null,
  "ej": {
   "zh": "这个年轻人彬彬有礼，大家都喜欢他。",
   "zhT": "這個年輕人彬彬有禮，大家都喜歡他。",
   "py": "zhè ge nián qīng rén bīn bīn yǒu lǐ ， dà jiā dōu xǐ huan tā 。",
   "es": "Este joven es educado y a todos les cae bien."
  },
  "tanda": 1,
  "revision": "pendiente"
 },
 {
  "py": "fèi qǐn wàng shí",
  "nivel": "HSK 7",
  "literal": "dejar el dormir, olvidar el comer",
  "significado": "olvidarse de comer y dormir por algo",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "为了准备考试，他废寝忘食地复习。",
   "zhT": "為了準備考試，他廢寢忘食地複習。",
   "py": "wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。",
   "es": "Para preparar el examen, estudia olvidándose de comer y dormir."
  },
  "tanda": 1,
  "revision": "pendiente"
 },
 {
  "py": "bú yì ér fēi",
  "nivel": "HSK 7",
  "literal": "no tener alas y volar",
  "significado": "desaparecer sin dejar rastro",
  "origen": null,
  "equivalente": "se lo tragó la tierra",
  "ej": {
   "zh": "我放在桌上的钱包不翼而飞了！",
   "zhT": "我放在桌上的錢包不翼而飛了！",
   "py": "wǒ fàng zài zhuō shàng de qián bāo bú yì ér fēi le ！",
   "es": "¡La billetera que dejé en la mesa desapareció sin dejar rastro!"
  },
  "tanda": 1,
  "revision": "pendiente"
 },
 {
  "py": "yì běn zhèng jīng",
  "nivel": "aprox",
  "literal": "uno, base, recto, formal",
  "significado": "con toda seriedad (a veces irónico)",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他一本正经地说自己是外星人，大家都笑了。",
   "zhT": "他一本正經地說自己是外星人，大家都笑了。",
   "py": "tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。",
   "es": "Dijo con toda seriedad que era un extraterrestre, y todos se rieron."
  },
  "tanda": 1,
  "revision": "pendiente"
 },
 {
  "py": "hú shuō bā dào",
  "nivel": "aprox",
  "literal": "hablar al azar, ocho caminos",
  "significado": "decir disparates",
  "origen": null,
  "equivalente": "decir pavadas",
  "ej": {
   "zh": "别听他的，他是在胡说八道。",
   "zhT": "別聽他的，他是在胡說八道。",
   "py": "bié tīng tā de ， tā shì zài hú shuō bā dào 。",
   "es": "No le hagas caso: está diciendo disparates."
  },
  "tanda": 1,
  "revision": "pendiente"
 }
];
if (typeof EMBEDDED_MODULE_DATA !== "undefined") EMBEDDED_MODULE_DATA["Clasicos-Chengyu"] = [
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Este cuadro es único: en el mundo hay uno solo.",
  "spanish_cloze": "Este cuadro es ___: en el mundo hay uno solo.",
  "spanish_answer": "único",
  "spanish_alternatives": [
   "sin igual",
   "incomparable"
  ],
  "chinese_simp_full": "这幅画独一无二，世界上只有这一幅。",
  "chinese_simp_cloze": "这幅画___，世界上只有这一幅。",
  "chinese_simp_answer": "独一无二",
  "chinese_trad_full": "這幅畫獨一無二，世界上只有這一幅。",
  "chinese_trad_cloze": "這幅畫___，世界上只有這一幅。",
  "chinese_trad_answer": "獨一無二",
  "pinyin": "zhè fú huà dú yī wú èr ， shì jiè shàng zhǐ yǒu zhè yì fú 。",
  "id": "chengyu_01"
 },
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Todos los años vienen miles y miles de turistas a ver el mar.",
  "spanish_cloze": "Todos los años vienen ___ de turistas a ver el mar.",
  "spanish_answer": "miles y miles",
  "spanish_alternatives": [
   "miles",
   "millares"
  ],
  "chinese_simp_full": "每年有成千上万的游客来这里看海。",
  "chinese_simp_cloze": "每年有___的游客来这里看海。",
  "chinese_simp_answer": "成千上万",
  "chinese_trad_full": "每年有成千上萬的遊客來這裡看海。",
  "chinese_trad_cloze": "每年有___的遊客來這裡看海。",
  "chinese_trad_answer": "成千上萬",
  "pinyin": "měi nián yǒu chéng qiān shàng wàn de yóu kè lái zhè lǐ kàn hǎi 。",
  "id": "chengyu_02"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "¡Mirá cómo está el cuarto, todo revuelto! Ordenalo ya.",
  "spanish_cloze": "¡Mirá cómo está el cuarto, ___! Ordenalo ya.",
  "spanish_answer": "todo revuelto",
  "spanish_alternatives": [
   "patas para arriba",
   "hecho un desastre",
   "desordenado"
  ],
  "chinese_simp_full": "你看，房间里乱七八糟的，快整理一下！",
  "chinese_simp_cloze": "你看，房间里___的，快整理一下！",
  "chinese_simp_answer": "乱七八糟",
  "chinese_trad_full": "你看，房間裡亂七八糟的，快整理一下！",
  "chinese_trad_cloze": "你看，房間裡___的，快整理一下！",
  "chinese_trad_answer": "亂七八糟",
  "pinyin": "nǐ kàn ， fáng jiān lǐ luàn qī bā zāo de ， kuài zhěng lǐ yí xià ！",
  "id": "chengyu_03"
 },
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Es solo un bichito, no es para tanto.",
  "spanish_cloze": "Es solo un bichito, ___.",
  "spanish_answer": "no es para tanto",
  "spanish_alternatives": [
   "hacer una tormenta en un vaso de agua",
   "exagerar"
  ],
  "chinese_simp_full": "不过是一只小虫，没必要大惊小怪。",
  "chinese_simp_cloze": "不过是一只小虫，没必要___。",
  "chinese_simp_answer": "大惊小怪",
  "chinese_trad_full": "不過是一隻小蟲，沒必要大驚小怪。",
  "chinese_trad_cloze": "不過是一隻小蟲，沒必要___。",
  "chinese_trad_answer": "大驚小怪",
  "pinyin": "bú guò shì yì zhī xiǎo chóng ， méi bì yào dà jīng xiǎo guài 。",
  "id": "chengyu_04"
 },
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Al oír su propuesta, el gerente negó con la cabeza, en desacuerdo.",
  "spanish_cloze": "Al oír su propuesta, el gerente negó con la cabeza, ___.",
  "spanish_answer": "en desacuerdo",
  "spanish_alternatives": [
   "sin darle valor",
   "sin estar de acuerdo",
   "con desaprobación"
  ],
  "chinese_simp_full": "听了他的建议，经理不以为然地摇了摇头。",
  "chinese_simp_cloze": "听了他的建议，经理___地摇了摇头。",
  "chinese_simp_answer": "不以为然",
  "chinese_trad_full": "聽了他的建議，經理不以為然地搖了搖頭。",
  "chinese_trad_cloze": "聽了他的建議，經理___地搖了搖頭。",
  "chinese_trad_answer": "不以為然",
  "pinyin": "tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。",
  "id": "chengyu_05"
 },
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Este joven es educado y a todos les cae bien.",
  "spanish_cloze": "Este joven es ___ y a todos les cae bien.",
  "spanish_answer": "educado",
  "spanish_alternatives": [
   "cortés",
   "amable",
   "de buenos modales"
  ],
  "chinese_simp_full": "这个年轻人彬彬有礼，大家都喜欢他。",
  "chinese_simp_cloze": "这个年轻人___，大家都喜欢他。",
  "chinese_simp_answer": "彬彬有礼",
  "chinese_trad_full": "這個年輕人彬彬有禮，大家都喜歡他。",
  "chinese_trad_cloze": "這個年輕人___，大家都喜歡他。",
  "chinese_trad_answer": "彬彬有禮",
  "pinyin": "zhè ge nián qīng rén bīn bīn yǒu lǐ ， dà jiā dōu xǐ huan tā 。",
  "id": "chengyu_06"
 },
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Para preparar el examen, estudia olvidándose de comer y dormir.",
  "spanish_cloze": "Para preparar el examen, estudia ___.",
  "spanish_answer": "olvidándose de comer y dormir",
  "spanish_alternatives": [
   "sin comer ni dormir",
   "olvidándose de comer y de dormir"
  ],
  "chinese_simp_full": "为了准备考试，他废寝忘食地复习。",
  "chinese_simp_cloze": "为了准备考试，他___地复习。",
  "chinese_simp_answer": "废寝忘食",
  "chinese_trad_full": "為了準備考試，他廢寢忘食地複習。",
  "chinese_trad_cloze": "為了準備考試，他___地複習。",
  "chinese_trad_answer": "廢寢忘食",
  "pinyin": "wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。",
  "id": "chengyu_07"
 },
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "¡La billetera que dejé en la mesa desapareció sin dejar rastro!",
  "spanish_cloze": "¡La billetera que dejé en la mesa ___!",
  "spanish_answer": "desapareció sin dejar rastro",
  "spanish_alternatives": [
   "se la tragó la tierra",
   "se esfumó"
  ],
  "chinese_simp_full": "我放在桌上的钱包不翼而飞了！",
  "chinese_simp_cloze": "我放在桌上的钱包___了！",
  "chinese_simp_answer": "不翼而飞",
  "chinese_trad_full": "我放在桌上的錢包不翼而飛了！",
  "chinese_trad_cloze": "我放在桌上的錢包___了！",
  "chinese_trad_answer": "不翼而飛",
  "pinyin": "wǒ fàng zài zhuō shàng de qián bāo bú yì ér fēi le ！",
  "id": "chengyu_08"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Dijo con toda seriedad que era un extraterrestre, y todos se rieron.",
  "spanish_cloze": "Dijo ___ que era un extraterrestre, y todos se rieron.",
  "spanish_answer": "con toda seriedad",
  "spanish_alternatives": [
   "con total seriedad",
   "con cara seria",
   "muy serio"
  ],
  "chinese_simp_full": "他一本正经地说自己是外星人，大家都笑了。",
  "chinese_simp_cloze": "他___地说自己是外星人，大家都笑了。",
  "chinese_simp_answer": "一本正经",
  "chinese_trad_full": "他一本正經地說自己是外星人，大家都笑了。",
  "chinese_trad_cloze": "他___地說自己是外星人，大家都笑了。",
  "chinese_trad_answer": "一本正經",
  "pinyin": "tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。",
  "id": "chengyu_09"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "No le hagas caso: está diciendo disparates.",
  "spanish_cloze": "No le hagas caso: está ___.",
  "spanish_answer": "diciendo disparates",
  "spanish_alternatives": [
   "diciendo pavadas",
   "diciendo tonterías"
  ],
  "chinese_simp_full": "别听他的，他是在胡说八道。",
  "chinese_simp_cloze": "别听他的，他是在___。",
  "chinese_simp_answer": "胡说八道",
  "chinese_trad_full": "別聽他的，他是在胡說八道。",
  "chinese_trad_cloze": "別聽他的，他是在___。",
  "chinese_trad_answer": "胡說八道",
  "pinyin": "bié tīng tā de ， tā shì zài hú shuō bā dào 。",
  "id": "chengyu_10"
 }
];
})();
