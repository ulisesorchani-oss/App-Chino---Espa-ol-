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
 "meta": "2 tandas · 20 chengyu",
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
  },
  {
   "n": "第二组 · Tanda 2",
   "l": [
    [
     "力不从心",
     "las fuerzas no alcanzan para lo que uno quiere"
    ],
    [
     "迫不及待",
     "no poder esperar"
    ],
    [
     "轻而易举",
     "facilísimo"
    ],
    [
     "全心全意",
     "de todo corazón"
    ],
    [
     "如愿以偿",
     "ver cumplido un deseo"
    ],
    [
     "理直气壮",
     "con la seguridad de quien tiene razón"
    ],
    [
     "小心翼翼",
     "con muchísimo cuidado"
    ],
    [
     "顺其自然",
     "dejar que las cosas sigan su curso"
    ],
    [
     "依依不舍",
     "no querer separarse"
    ],
    [
     "与众不同",
     "distinto a los demás"
    ]
   ]
  }
 ]
};
T.line["Clasicos-Chengyu"] = ["獨一無二","成千上萬","亂七八糟","大驚小怪","不以為然","彬彬有禮","廢寢忘食","不翼而飛","一本正經","胡說八道","力不從心","迫不及待","輕而易舉","全心全意","如願以償","理直氣壯","小心翼翼","順其自然","依依不捨","與眾不同"];
T.label["Clasicos-Chengyu"] = ["第一組 · Tanda 1","第二組 · Tanda 2"];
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
 },
 {
  "py": "lì bù cóng xīn",
  "nivel": "HSK 8",
  "literal": "la fuerza no sigue al deseo",
  "significado": "las fuerzas no alcanzan para lo que uno quiere",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "年纪大了，有很多事想做，却力不从心。",
   "zhT": "年紀大了，有很多事想做，卻力不從心。",
   "py": "nián jì dà le ， yǒu hěn duō shì xiǎng zuò ， què lì bù cóng xīn 。",
   "es": "Con la edad, hay muchas cosas que uno quiere hacer, pero las fuerzas no alcanzan."
  },
  "tanda": 2,
  "revision": "pendiente"
 },
 {
  "py": "pò bù jí dài",
  "nivel": "HSK 8",
  "literal": "apremiado, no alcanza a esperar",
  "significado": "no poder esperar",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他迫不及待地打开了礼物。",
   "zhT": "他迫不及待地打開了禮物。",
   "py": "tā pò bù jí dài de dǎ kāi le lǐ wù 。",
   "es": "Abrió el regalo sin poder esperar."
  },
  "tanda": 2,
  "revision": "pendiente"
 },
 {
  "py": "qīng ér yì jǔ",
  "nivel": "HSK 8",
  "literal": "ligero y fácil de levantar",
  "significado": "facilísimo",
  "origen": null,
  "equivalente": "pan comido",
  "ej": {
   "zh": "对她来说，赢得这场比赛轻而易举。",
   "zhT": "對她來說，贏得這場比賽輕而易舉。",
   "py": "duì tā lái shuō ， yíng dé zhè chǎng bǐ sài qīng ér yì jǔ 。",
   "es": "Para ella, ganar este partido fue facilísimo."
  },
  "tanda": 2,
  "revision": "pendiente"
 },
 {
  "py": "quán xīn quán yì",
  "nivel": "HSK 8",
  "literal": "todo el corazón, toda la intención",
  "significado": "de todo corazón",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "她全心全意地爱着自己的家人。",
   "zhT": "她全心全意地愛著自己的家人。",
   "py": "tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。",
   "es": "Ama a su familia de todo corazón."
  },
  "tanda": 2,
  "revision": "pendiente"
 },
 {
  "py": "rú yuàn yǐ cháng",
  "nivel": "HSK 8",
  "literal": "conforme al deseo, quedar compensado",
  "significado": "ver cumplido un deseo",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "经过三年努力，他终于如愿以偿，考上了大学。",
   "zhT": "經過三年努力，他終於如願以償，考上了大學。",
   "py": "jīng guò sān nián nǔ lì ， tā zhōng yú rú yuàn yǐ cháng ， kǎo shàng le dà xué 。",
   "es": "Tras tres años de esfuerzo, por fin vio cumplido su deseo y entró a la universidad."
  },
  "tanda": 2,
  "revision": "pendiente"
 },
 {
  "py": "lǐ zhí qì zhuàng",
  "nivel": "HSK 8",
  "literal": "razón recta, ánimo fuerte",
  "significado": "con la seguridad de quien tiene razón",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他理直气壮地说，这不是他的错。",
   "zhT": "他理直氣壯地說，這不是他的錯。",
   "py": "tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。",
   "es": "Dijo, muy seguro de tener razón, que no era culpa suya."
  },
  "tanda": 2,
  "revision": "pendiente"
 },
 {
  "py": "xiǎo xīn yì yì",
  "nivel": "HSK 9",
  "literal": "cuidado, cauteloso y reverente",
  "significado": "con muchísimo cuidado",
  "origen": "Aparece en el Shijing (Libro de las Odas), en un poema sobre el rey Wen, para decir que era cuidadoso y respetuoso.",
  "equivalente": "con pies de plomo",
  "ej": {
   "zh": "她小心翼翼地走在冰上。",
   "zhT": "她小心翼翼地走在冰上。",
   "py": "tā xiǎo xīn yì yì de zǒu zài bīng shàng 。",
   "es": "Caminó sobre el hielo con muchísimo cuidado."
  },
  "tanda": 2,
  "revision": "pendiente"
 },
 {
  "py": "shùn qí zì rán",
  "nivel": "HSK 9",
  "literal": "seguir su propia naturaleza",
  "significado": "dejar que las cosas sigan su curso",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "别担心，一切顺其自然吧。",
   "zhT": "別擔心，一切順其自然吧。",
   "py": "bié dān xīn ， yí qiè shùn qí zì rán ba 。",
   "es": "No te preocupes, dejá que todo fluya."
  },
  "tanda": 2,
  "revision": "pendiente"
 },
 {
  "py": "yī yī bù shě",
  "nivel": "HSK 9",
  "literal": "apegado, apegado, sin poder soltar",
  "significado": "no querer separarse",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "临走时，她依依不舍地望着老同学。",
   "zhT": "臨走時，她依依不捨地望著老同學。",
   "py": "lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。",
   "es": "Al irse, miró a sus viejos compañeros sin querer separarse."
  },
  "tanda": 2,
  "revision": "pendiente"
 },
 {
  "py": "yǔ zhòng bù tóng",
  "nivel": "HSK 9",
  "literal": "no igual a la multitud",
  "significado": "distinto a los demás",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他的想法与众不同，大家都很吃惊。",
   "zhT": "他的想法與眾不同，大家都很吃驚。",
   "py": "tā de xiǎng fǎ yǔ zhòng bù tóng ， dà jiā dōu hěn chī jīng 。",
   "es": "Su idea es distinta a las demás y todos se sorprendieron."
  },
  "tanda": 2,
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
   "no hay que exagerar",
   "es una exageración"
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
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Con la edad, hay muchas cosas que uno quiere hacer, pero las fuerzas no alcanzan.",
  "spanish_cloze": "Con la edad, hay muchas cosas que uno quiere hacer, pero ___.",
  "spanish_answer": "las fuerzas no alcanzan",
  "spanish_alternatives": [
   "no le dan las fuerzas",
   "no puede con ello"
  ],
  "chinese_simp_full": "年纪大了，有很多事想做，却力不从心。",
  "chinese_simp_cloze": "年纪大了，有很多事想做，却___。",
  "chinese_simp_answer": "力不从心",
  "chinese_trad_full": "年紀大了，有很多事想做，卻力不從心。",
  "chinese_trad_cloze": "年紀大了，有很多事想做，卻___。",
  "chinese_trad_answer": "力不從心",
  "pinyin": "nián jì dà le ， yǒu hěn duō shì xiǎng zuò ， què lì bù cóng xīn 。",
  "id": "chengyu_11"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Abrió el regalo sin poder esperar.",
  "spanish_cloze": "Abrió el regalo ___.",
  "spanish_answer": "sin poder esperar",
  "spanish_alternatives": [
   "impaciente",
   "sin aguantar la espera"
  ],
  "chinese_simp_full": "他迫不及待地打开了礼物。",
  "chinese_simp_cloze": "他___地打开了礼物。",
  "chinese_simp_answer": "迫不及待",
  "chinese_trad_full": "他迫不及待地打開了禮物。",
  "chinese_trad_cloze": "他___地打開了禮物。",
  "chinese_trad_answer": "迫不及待",
  "pinyin": "tā pò bù jí dài de dǎ kāi le lǐ wù 。",
  "id": "chengyu_12"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Para ella, ganar este partido fue facilísimo.",
  "spanish_cloze": "Para ella, ganar este partido fue ___.",
  "spanish_answer": "facilísimo",
  "spanish_alternatives": [
   "pan comido",
   "muy fácil"
  ],
  "chinese_simp_full": "对她来说，赢得这场比赛轻而易举。",
  "chinese_simp_cloze": "对她来说，赢得这场比赛___。",
  "chinese_simp_answer": "轻而易举",
  "chinese_trad_full": "對她來說，贏得這場比賽輕而易舉。",
  "chinese_trad_cloze": "對她來說，贏得這場比賽___。",
  "chinese_trad_answer": "輕而易舉",
  "pinyin": "duì tā lái shuō ， yíng dé zhè chǎng bǐ sài qīng ér yì jǔ 。",
  "id": "chengyu_13"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Ama a su familia de todo corazón.",
  "spanish_cloze": "Ama a su familia ___.",
  "spanish_answer": "de todo corazón",
  "spanish_alternatives": [
   "con todo su corazón",
   "con entrega total"
  ],
  "chinese_simp_full": "她全心全意地爱着自己的家人。",
  "chinese_simp_cloze": "她___地爱着自己的家人。",
  "chinese_simp_answer": "全心全意",
  "chinese_trad_full": "她全心全意地愛著自己的家人。",
  "chinese_trad_cloze": "她___地愛著自己的家人。",
  "chinese_trad_answer": "全心全意",
  "pinyin": "tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。",
  "id": "chengyu_14"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Tras tres años de esfuerzo, por fin vio cumplido su deseo y entró a la universidad.",
  "spanish_cloze": "Tras tres años de esfuerzo, por fin ___ y entró a la universidad.",
  "spanish_answer": "vio cumplido su deseo",
  "spanish_alternatives": [
   "se le cumplió el deseo",
   "logró lo que quería"
  ],
  "chinese_simp_full": "经过三年努力，他终于如愿以偿，考上了大学。",
  "chinese_simp_cloze": "经过三年努力，他终于___，考上了大学。",
  "chinese_simp_answer": "如愿以偿",
  "chinese_trad_full": "經過三年努力，他終於如願以償，考上了大學。",
  "chinese_trad_cloze": "經過三年努力，他終於___，考上了大學。",
  "chinese_trad_answer": "如願以償",
  "pinyin": "jīng guò sān nián nǔ lì ， tā zhōng yú rú yuàn yǐ cháng ， kǎo shàng le dà xué 。",
  "id": "chengyu_15"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Dijo, muy seguro de tener razón, que no era culpa suya.",
  "spanish_cloze": "Dijo, ___, que no era culpa suya.",
  "spanish_answer": "muy seguro de tener razón",
  "spanish_alternatives": [
   "con la frente en alto",
   "sin dudar",
   "con firmeza"
  ],
  "chinese_simp_full": "他理直气壮地说，这不是他的错。",
  "chinese_simp_cloze": "他___地说，这不是他的错。",
  "chinese_simp_answer": "理直气壮",
  "chinese_trad_full": "他理直氣壯地說，這不是他的錯。",
  "chinese_trad_cloze": "他___地說，這不是他的錯。",
  "chinese_trad_answer": "理直氣壯",
  "pinyin": "tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。",
  "id": "chengyu_16"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Caminó sobre el hielo con muchísimo cuidado.",
  "spanish_cloze": "Caminó sobre el hielo ___.",
  "spanish_answer": "con muchísimo cuidado",
  "spanish_alternatives": [
   "con pies de plomo",
   "con mucho cuidado"
  ],
  "chinese_simp_full": "她小心翼翼地走在冰上。",
  "chinese_simp_cloze": "她___地走在冰上。",
  "chinese_simp_answer": "小心翼翼",
  "chinese_trad_full": "她小心翼翼地走在冰上。",
  "chinese_trad_cloze": "她___地走在冰上。",
  "chinese_trad_answer": "小心翼翼",
  "pinyin": "tā xiǎo xīn yì yì de zǒu zài bīng shàng 。",
  "id": "chengyu_17"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "No te preocupes, dejá que todo fluya.",
  "spanish_cloze": "No te preocupes, ___.",
  "spanish_answer": "dejá que todo fluya",
  "spanish_alternatives": [
   "dejá que todo siga su curso",
   "dejá que las cosas sigan su curso"
  ],
  "chinese_simp_full": "别担心，一切顺其自然吧。",
  "chinese_simp_cloze": "别担心，一切___吧。",
  "chinese_simp_answer": "顺其自然",
  "chinese_trad_full": "別擔心，一切順其自然吧。",
  "chinese_trad_cloze": "別擔心，一切___吧。",
  "chinese_trad_answer": "順其自然",
  "pinyin": "bié dān xīn ， yí qiè shùn qí zì rán ba 。",
  "id": "chengyu_18"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Al irse, miró a sus viejos compañeros sin querer separarse.",
  "spanish_cloze": "Al irse, miró a sus viejos compañeros ___.",
  "spanish_answer": "sin querer separarse",
  "spanish_alternatives": [
   "sin ganas de irse",
   "con pena de despedirse"
  ],
  "chinese_simp_full": "临走时，她依依不舍地望着老同学。",
  "chinese_simp_cloze": "临走时，她___地望着老同学。",
  "chinese_simp_answer": "依依不舍",
  "chinese_trad_full": "臨走時，她依依不捨地望著老同學。",
  "chinese_trad_cloze": "臨走時，她___地望著老同學。",
  "chinese_trad_answer": "依依不捨",
  "pinyin": "lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。",
  "id": "chengyu_19"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Su idea es distinta a las demás y todos se sorprendieron.",
  "spanish_cloze": "Su idea es ___ y todos se sorprendieron.",
  "spanish_answer": "distinta a las demás",
  "spanish_alternatives": [
   "diferente de las otras",
   "poco común"
  ],
  "chinese_simp_full": "他的想法与众不同，大家都很吃惊。",
  "chinese_simp_cloze": "他的想法___，大家都很吃惊。",
  "chinese_simp_answer": "与众不同",
  "chinese_trad_full": "他的想法與眾不同，大家都很吃驚。",
  "chinese_trad_cloze": "他的想法___，大家都很吃驚。",
  "chinese_trad_answer": "與眾不同",
  "pinyin": "tā de xiǎng fǎ yǔ zhòng bù tóng ， dà jiā dōu hěn chī jīng 。",
  "id": "chengyu_20"
 }
];
})();
