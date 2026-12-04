/* ============================================================
   classics-chengyu.js — 成语 Chengyu: módulo de Aprender → 📜 Clásicos (lector con una ficha por chengyu + práctica de huecos en Hoy).
   GENERADO por tools/build-chengyu.js desde tools/chengyu/fuente.json: NO editar a mano
   (tools/check-chengyu.js lo vuelve a calcular y falla si no coincide).
   · Solo chengyu de 4 caracteres. El nivel sale de data/hsk7.json, hsk8.json y hsk9.json ('aprox' si no está en esa lista).
   · Tradicional: OpenCC s2tw. Pinyin: pinyinFor(texto, 'hsk'), la convención del lector, sin correcciones manuales (pinyinFor da el pinyin de todas las frases).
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
 "meta": "6 temas · 30 chengyu",
 "intro": "Un chengyu es una expresión fija de cuatro caracteres, con una imagen o una historia detrás. Abrí la ficha de cada uno: qué dice al pie de la letra, qué significa y un ejemplo para escuchar. Después practicalos con huecos en Repasar.",
 "zh": "成语",
 "zhT": "成語",
 "py": "chéngyǔ",
 "blocks": [
  {
   "n": "🌿 人生与命运 · La vida y el destino",
   "l": [
    [
     "塞翁失马",
     "un revés puede ocultar un beneficio (la frase sigue 焉知非福)"
    ],
    [
     "顺其自然",
     "no forzar nada y aceptar cómo se dan las cosas"
    ],
    [
     "雪上加霜",
     "agravar una mala situación con un problema más"
    ],
    [
     "力不从心",
     "querer hacer algo y no tener la capacidad para lograrlo"
    ],
    [
     "如愿以偿",
     "conseguir por fin lo que se anhelaba"
    ]
   ]
  },
  {
   "n": "😮 惊讶与情感 · Sorpresas y emociones",
   "l": [
    [
     "大惊小怪",
     "alarmarse o exagerar por algo sin importancia"
    ],
    [
     "不翼而飞",
     "esfumarse de repente, sin saber cómo"
    ],
    [
     "迫不及待",
     "estar tan ansioso que no se soporta la espera"
    ],
    [
     "依依不舍",
     "sentir pena al despedirse y querer quedarse"
    ]
   ]
  },
  {
   "n": "🤔 学习与努力 · Aprender y esforzarse",
   "l": [
    [
     "囫囵吞枣",
     "asimilar algo de golpe, sin analizarlo ni comprenderlo"
    ],
    [
     "废寝忘食",
     "entregarse a algo hasta descuidar el sueño y la comida"
    ],
    [
     "全心全意",
     "con dedicación completa y sincera"
    ],
    [
     "轻而易举",
     "que se logra sin esfuerzo"
    ],
    [
     "星火燎原",
     "un comienzo pequeño que termina volviéndose enorme"
    ]
   ]
  },
  {
   "n": "⚠️ 警示 · Advertencias",
   "l": [
    [
     "缘木求鱼",
     "intentar lograr algo con un método que no puede funcionar"
    ],
    [
     "亦步亦趋",
     "seguir a otro paso a paso, sin iniciativa propia"
    ],
    [
     "对牛弹琴",
     "hablarle a quien no puede entender"
    ],
    [
     "小心翼翼",
     "actuar con extrema cautela y atención"
    ]
   ]
  },
  {
   "n": "🗣️ 说话与看法 · Hablar y opinar",
   "l": [
    [
     "胡说八道",
     "hablar sin fundamento, soltar tonterías"
    ],
    [
     "一针见血",
     "decir algo certero que va al fondo de la cuestión"
    ],
    [
     "不以为然",
     "no compartir una opinión y verla con reparo"
    ],
    [
     "理直气壮",
     "hablar con firmeza porque uno se sabe en lo justo"
    ],
    [
     "一本正经",
     "con aire muy serio y formal (a veces con ironía)"
    ]
   ]
  },
  {
   "n": "👀 描写人与事 · Describir personas y cosas",
   "l": [
    [
     "独一无二",
     "irrepetible: no existe otro igual"
    ],
    [
     "与众不同",
     "que se destaca por no parecerse al resto"
    ],
    [
     "彬彬有礼",
     "de trato fino y modales correctos"
    ],
    [
     "沉鱼落雁",
     "belleza extraordinaria, dicha de una mujer"
    ],
    [
     "乱七八糟",
     "en completo desorden, hecho un caos"
    ],
    [
     "成千上万",
     "una cantidad enorme, de millares"
    ],
    [
     "狼吞虎咽",
     "comer a toda prisa y con ansia"
    ]
   ]
  }
 ]
};
T.line["Clasicos-Chengyu"] = ["塞翁失馬","順其自然","雪上加霜","力不從心","如願以償","大驚小怪","不翼而飛","迫不及待","依依不捨","囫圇吞棗","廢寢忘食","全心全意","輕而易舉","星火燎原","緣木求魚","亦步亦趨","對牛彈琴","小心翼翼","胡說八道","一針見血","不以為然","理直氣壯","一本正經","獨一無二","與眾不同","彬彬有禮","沉魚落雁","亂七八糟","成千上萬","狼吞虎嚥"];
T.label["Clasicos-Chengyu"] = ["🌿 人生與命運 · La vida y el destino","😮 驚訝與情感 · Sorpresas y emociones","🤔 學習與努力 · Aprender y esforzarse","⚠️ 警示 · Advertencias","🗣️ 說話與看法 · Hablar y opinar","👀 描寫人與事 · Describir personas y cosas"];
window.CLASSIC_FICHA = window.CLASSIC_FICHA || {};
window.CLASSIC_FICHA["Clasicos-Chengyu"] = [
 {
  "py": "sài wēng shī mǎ",
  "nivel": "aprox",
  "literal": "el viejo de la frontera pierde un caballo",
  "significado": "un revés puede ocultar un beneficio (la frase sigue 焉知非福)",
  "origen": "Viene de una historia del Huainanzi (capítulo «Renjian xun»): a un anciano de la frontera se le escapa un caballo, y lo que parece una desgracia termina trayéndole algo bueno.",
  "equivalente": "no hay mal que por bien no venga",
  "ej": {
   "zh": "他丢了工作，却找到了更好的，真是塞翁失马。",
   "zhT": "他丟了工作，卻找到了更好的，真是塞翁失馬。",
   "py": "tā diū le gōng zuò ， què zhǎo dào le gèng hǎo de ， zhēn shì sài wēng shī mǎ 。",
   "es": "Perdió el empleo, pero encontró uno mejor: un mal trae un bien."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "shùn qí zì rán",
  "nivel": "HSK 9",
  "literal": "seguir su propia naturaleza",
  "significado": "no forzar nada y aceptar cómo se dan las cosas",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "别担心，一切顺其自然吧。",
   "zhT": "別擔心，一切順其自然吧。",
   "py": "bié dān xīn ， yí qiè shùn qí zì rán ba 。",
   "es": "No te preocupes, dejá que todo fluya."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "xuě shàng jiā shuāng",
  "nivel": "HSK 9",
  "literal": "escarcha sobre la nieve",
  "significado": "agravar una mala situación con un problema más",
  "origen": null,
  "equivalente": "sobre llovido, mojado",
  "ej": {
   "zh": "他刚失恋，又生了病，真是雪上加霜。",
   "zhT": "他剛失戀，又生了病，真是雪上加霜。",
   "py": "tā gāng shī liàn ， yòu shēng le bìng ， zhēn shì xuě shàng jiā shuāng 。",
   "es": "Acababa de terminar con su pareja y se enfermó: una desgracia sobre otra."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "lì bù cóng xīn",
  "nivel": "HSK 8",
  "literal": "la fuerza no sigue al deseo",
  "significado": "querer hacer algo y no tener la capacidad para lograrlo",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "年纪大了，有很多事想做，却力不从心。",
   "zhT": "年紀大了，有很多事想做，卻力不從心。",
   "py": "nián jì dà le ， yǒu hěn duō shì xiǎng zuò ， què lì bù cóng xīn 。",
   "es": "Con la edad, hay muchas cosas que uno quiere hacer, pero las fuerzas no alcanzan."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "rú yuàn yǐ cháng",
  "nivel": "HSK 8",
  "literal": "conforme al deseo, quedar compensado",
  "significado": "conseguir por fin lo que se anhelaba",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "经过三年努力，他终于如愿以偿，考上了大学。",
   "zhT": "經過三年努力，他終於如願以償，考上了大學。",
   "py": "jīng guò sān nián nǔ lì ， tā zhōng yú rú yuàn yǐ cháng ， kǎo shàng le dà xué 。",
   "es": "Tras tres años de esfuerzo, por fin vio cumplido su deseo y entró a la universidad."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "dà jīng xiǎo guài",
  "nivel": "HSK 7",
  "literal": "sobresaltarse mucho, extrañarse por poco",
  "significado": "alarmarse o exagerar por algo sin importancia",
  "origen": null,
  "equivalente": "hacer una tormenta en un vaso de agua",
  "ej": {
   "zh": "不过是一只小虫，没必要大惊小怪。",
   "zhT": "不過是一隻小蟲，沒必要大驚小怪。",
   "py": "bú guò shì yì zhī xiǎo chóng ， méi bì yào dà jīng xiǎo guài 。",
   "es": "Es solo un bichito, no es para tanto."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "bú yì ér fēi",
  "nivel": "HSK 7",
  "literal": "no tener alas y volar",
  "significado": "esfumarse de repente, sin saber cómo",
  "origen": null,
  "equivalente": "se lo tragó la tierra",
  "ej": {
   "zh": "我放在桌上的钱包不翼而飞了！",
   "zhT": "我放在桌上的錢包不翼而飛了！",
   "py": "wǒ fàng zài zhuō shàng de qián bāo bú yì ér fēi le ！",
   "es": "¡La billetera que dejé en la mesa desapareció sin dejar rastro!"
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "pò bù jí dài",
  "nivel": "HSK 8",
  "literal": "apremiado, no alcanza a esperar",
  "significado": "estar tan ansioso que no se soporta la espera",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他迫不及待地打开了礼物。",
   "zhT": "他迫不及待地打開了禮物。",
   "py": "tā pò bù jí dài de dǎ kāi le lǐ wù 。",
   "es": "No pudo esperar y abrió el regalo enseguida."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "yī yī bù shě",
  "nivel": "HSK 9",
  "literal": "apegado, apegado, sin poder soltar",
  "significado": "sentir pena al despedirse y querer quedarse",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "临走时，她依依不舍地望着老同学。",
   "zhT": "臨走時，她依依不捨地望著老同學。",
   "py": "lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。",
   "es": "Al irse, miró a sus viejos compañeros sin querer separarse."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "hú lún tūn zǎo",
  "nivel": "aprox",
  "literal": "tragar el dátil entero",
  "significado": "asimilar algo de golpe, sin analizarlo ni comprenderlo",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "学习不能囫囵吞枣，要弄懂内容。",
   "zhT": "學習不能囫圇吞棗，要弄懂內容。",
   "py": "xué xí bù néng hú lún tūn zǎo ， yào nòng dǒng nèi róng 。",
   "es": "Al estudiar no hay que tragar sin masticar: hay que entender el contenido."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "fèi qǐn wàng shí",
  "nivel": "HSK 7",
  "literal": "dejar el dormir, olvidar el comer",
  "significado": "entregarse a algo hasta descuidar el sueño y la comida",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "为了准备考试，他废寝忘食地复习。",
   "zhT": "為了準備考試，他廢寢忘食地複習。",
   "py": "wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。",
   "es": "Para preparar el examen, estudia olvidándose de comer y dormir."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "quán xīn quán yì",
  "nivel": "HSK 8",
  "literal": "todo el corazón, toda la intención",
  "significado": "con dedicación completa y sincera",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "她全心全意地爱着自己的家人。",
   "zhT": "她全心全意地愛著自己的家人。",
   "py": "tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。",
   "es": "Ama a su familia de todo corazón."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "qīng ér yì jǔ",
  "nivel": "HSK 8",
  "literal": "ligero y fácil de levantar",
  "significado": "que se logra sin esfuerzo",
  "origen": null,
  "equivalente": "pan comido",
  "ej": {
   "zh": "对她来说，赢得这场比赛轻而易举。",
   "zhT": "對她來說，贏得這場比賽輕而易舉。",
   "py": "duì tā lái shuō ， yíng dé zhè chǎng bǐ sài qīng ér yì jǔ 。",
   "es": "Para ella, ganar este partido fue facilísimo."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "xīng huǒ liáo yuán",
  "nivel": "aprox",
  "literal": "una chispa quema la llanura",
  "significado": "un comienzo pequeño que termina volviéndose enorme",
  "origen": "La imagen del fuego que se extiende por la llanura viene del Shangshu (capítulo «Pangeng»).",
  "equivalente": null,
  "ej": {
   "zh": "这个小小的环保活动后来星火燎原，传遍了全国。",
   "zhT": "這個小小的環保活動後來星火燎原，傳遍了全國。",
   "py": "zhè ge xiǎo xiǎo de huán bǎo huó dòng hòu lái xīng huǒ liáo yuán ， chuán biàn le quán guó 。",
   "es": "Esta pequeña campaña ambiental se fue extendiendo hasta llegar a todo el país."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "yuán mù qiú yú",
  "nivel": "aprox",
  "literal": "trepar a un árbol para buscar peces",
  "significado": "intentar lograr algo con un método que no puede funcionar",
  "origen": "Viene del Mencio («Liang Hui Wang shang»): Mencio le dice al rey Xuan de Qi que querer conseguir lo que desea con esos medios es como trepar a un árbol para buscar peces.",
  "equivalente": "pedirle peras al olmo",
  "ej": {
   "zh": "不努力就想成功，等于缘木求鱼。",
   "zhT": "不努力就想成功，等於緣木求魚。",
   "py": "bù nǔ lì jiù xiǎng chéng gōng ， děng yú yuán mù qiú yú 。",
   "es": "Querer triunfar sin esforzarse es pedirle peras al olmo."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "yì bù yì qū",
  "nivel": "aprox",
  "literal": "si él camina, camino; si él trota, troto",
  "significado": "seguir a otro paso a paso, sin iniciativa propia",
  "origen": "Viene del Zhuangzi («Tian Zifang»): Yan Hui le dice a Confucio: «cuando el maestro camina, yo camino; cuando trota, yo troto».",
  "equivalente": null,
  "ej": {
   "zh": "他做什么都模仿老师，亦步亦趋。",
   "zhT": "他做什麼都模仿老師，亦步亦趨。",
   "py": "tā zuò shén me dōu mó fǎng lǎo shī ， yì bù yì qū 。",
   "es": "Imita al maestro en todo, siguiéndole los pasos."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "duì niú tán qín",
  "nivel": "aprox",
  "literal": "tocar la cítara ante una vaca",
  "significado": "hablarle a quien no puede entender",
  "origen": "Viene del Lihuolun, atribuido a Mou Rong: Gongming Yi tocaba una melodía clásica ante una vaca, y la vaca siguió comiendo como si nada.",
  "equivalente": "predicar en el desierto",
  "ej": {
   "zh": "跟他说这些话，简直是对牛弹琴。",
   "zhT": "跟他說這些話，簡直是對牛彈琴。",
   "py": "gēn tā shuō zhè xiē huà ， jiǎn zhí shì duì niú tán qín 。",
   "es": "Decirle estas cosas es como predicar en el desierto."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "xiǎo xīn yì yì",
  "nivel": "HSK 9",
  "literal": "cuidado, cauteloso y reverente",
  "significado": "actuar con extrema cautela y atención",
  "origen": "Aparece en el Shijing (Libro de las Odas), en un poema sobre el rey Wen, para decir que era cuidadoso y respetuoso.",
  "equivalente": "con pies de plomo",
  "ej": {
   "zh": "她小心翼翼地走在冰上。",
   "zhT": "她小心翼翼地走在冰上。",
   "py": "tā xiǎo xīn yì yì de zǒu zài bīng shàng 。",
   "es": "Caminó sobre el hielo con muchísimo cuidado."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "hú shuō bā dào",
  "nivel": "aprox",
  "literal": "hablar al azar, ocho caminos",
  "significado": "hablar sin fundamento, soltar tonterías",
  "origen": null,
  "equivalente": "decir pavadas",
  "ej": {
   "zh": "别听他的，他是在胡说八道。",
   "zhT": "別聽他的，他是在胡說八道。",
   "py": "bié tīng tā de ， tā shì zài hú shuō bā dào 。",
   "es": "No le hagas caso: está diciendo disparates."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "yì zhēn jiàn xiě",
  "nivel": "aprox",
  "literal": "una aguja y se ve la sangre",
  "significado": "decir algo certero que va al fondo de la cuestión",
  "origen": null,
  "equivalente": "dar en el clavo",
  "ej": {
   "zh": "他的评论一针见血，大家都沉默了。",
   "zhT": "他的評論一針見血，大家都沉默了。",
   "py": "tā de píng lùn yì zhēn jiàn xiě ， dà jiā dōu chén mò le 。",
   "es": "Su comentario dio en el clavo y todos se quedaron callados."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "bù yǐ wéi rán",
  "nivel": "HSK 7",
  "literal": "no considerarlo correcto",
  "significado": "no compartir una opinión y verla con reparo",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "听了他的建议，经理不以为然地摇了摇头。",
   "zhT": "聽了他的建議，經理不以為然地搖了搖頭。",
   "py": "tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。",
   "es": "Al oír su propuesta, el gerente negó con la cabeza, en desacuerdo."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "lǐ zhí qì zhuàng",
  "nivel": "HSK 8",
  "literal": "razón recta, ánimo fuerte",
  "significado": "hablar con firmeza porque uno se sabe en lo justo",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他理直气壮地说，这不是他的错。",
   "zhT": "他理直氣壯地說，這不是他的錯。",
   "py": "tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。",
   "es": "Dijo, muy seguro de tener razón, que no era culpa suya."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "yì běn zhèng jīng",
  "nivel": "aprox",
  "literal": "uno, base, recto, formal",
  "significado": "con aire muy serio y formal (a veces con ironía)",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他一本正经地说自己是外星人，大家都笑了。",
   "zhT": "他一本正經地說自己是外星人，大家都笑了。",
   "py": "tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。",
   "es": "Dijo con toda seriedad que era un extraterrestre, y todos se rieron."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "dú yī wú èr",
  "nivel": "HSK 7",
  "literal": "uno solo, no hay un segundo",
  "significado": "irrepetible: no existe otro igual",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "这幅画独一无二，世界上只有这一幅。",
   "zhT": "這幅畫獨一無二，世界上只有這一幅。",
   "py": "zhè fú huà dú yī wú èr ， shì jiè shàng zhǐ yǒu zhè yì fú 。",
   "es": "Este cuadro es único: en el mundo hay uno solo."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "yǔ zhòng bù tóng",
  "nivel": "HSK 9",
  "literal": "no igual a la multitud",
  "significado": "que se destaca por no parecerse al resto",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他的想法与众不同，大家都很吃惊。",
   "zhT": "他的想法與眾不同，大家都很吃驚。",
   "py": "tā de xiǎng fǎ yǔ zhòng bù tóng ， dà jiā dōu hěn chī jīng 。",
   "es": "Piensa distinto que todos, y eso sorprendió a la gente."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "bīn bīn yǒu lǐ",
  "nivel": "HSK 7",
  "literal": "refinado, con cortesía",
  "significado": "de trato fino y modales correctos",
  "origen": "Viene de una frase de las Analectas (capítulo «Yong Ye») que dice que la persona ideal equilibra lo natural y lo cultivado: «wén zhì bīn bīn».",
  "equivalente": null,
  "ej": {
   "zh": "这个年轻人彬彬有礼，大家都喜欢他。",
   "zhT": "這個年輕人彬彬有禮，大家都喜歡他。",
   "py": "zhè ge nián qīng rén bīn bīn yǒu lǐ ， dà jiā dōu xǐ huan tā 。",
   "es": "Este joven es educado y a todos les cae bien."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "chén yú luò yàn",
  "nivel": "aprox",
  "literal": "los peces se hunden y los gansos caen",
  "significado": "belleza extraordinaria, dicha de una mujer",
  "origen": "La imagen está en el Zhuangzi («Qiwulun»), pero allí se usa para decir que la belleza de las personas no lo es para los peces ni para las aves, que huyen. Después pasó a elogiar la belleza de una mujer.",
  "equivalente": null,
  "ej": {
   "zh": "她美得沉鱼落雁，大家都看呆了。",
   "zhT": "她美得沉魚落雁，大家都看呆了。",
   "py": "tā měi de chén yú luò yàn ， dà jiā dōu kàn dāi le 。",
   "es": "Era de una belleza deslumbrante y todos se quedaron mirándola."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "luàn qī bā zāo",
  "nivel": "HSK 8",
  "literal": "desorden, siete, ocho, echado a perder",
  "significado": "en completo desorden, hecho un caos",
  "origen": null,
  "equivalente": "patas para arriba",
  "ej": {
   "zh": "你看，房间里乱七八糟的，快整理一下！",
   "zhT": "你看，房間裡亂七八糟的，快整理一下！",
   "py": "nǐ kàn ， fáng jiān lǐ luàn qī bā zāo de ， kuài zhěng lǐ yí xià ！",
   "es": "¡Mirá cómo está el cuarto, todo revuelto! Ordenalo ya."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "chéng qiān shàng wàn",
  "nivel": "HSK 7",
  "literal": "llegar a miles, subir a decenas de miles",
  "significado": "una cantidad enorme, de millares",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "每年有成千上万的游客来这里看海。",
   "zhT": "每年有成千上萬的遊客來這裡看海。",
   "py": "měi nián yǒu chéng qiān shàng wàn de yóu kè lái zhè lǐ kàn hǎi 。",
   "es": "Todos los años vienen miles y miles de turistas a ver el mar."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "láng tūn hǔ yàn",
  "nivel": "aprox",
  "literal": "el lobo traga, el tigre engulle",
  "significado": "comer a toda prisa y con ansia",
  "origen": null,
  "equivalente": "comer como un desaforado",
  "ej": {
   "zh": "他饿坏了，狼吞虎咽地吃了三碗饭。",
   "zhT": "他餓壞了，狼吞虎嚥地吃了三碗飯。",
   "py": "tā è huài le ， láng tūn hǔ yàn de chī le sān wǎn fàn 。",
   "es": "Estaba muerto de hambre y se comió tres tazones de arroz como un desaforado."
  },
  "tema": 6,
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
  "spanish_full": "No pudo esperar y abrió el regalo enseguida.",
  "spanish_cloze": "___ y abrió el regalo enseguida.",
  "spanish_answer": "no pudo esperar",
  "spanish_alternatives": [
   "no aguantó",
   "impaciente"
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
  "spanish_full": "Piensa distinto que todos, y eso sorprendió a la gente.",
  "spanish_cloze": "Piensa ___, y eso sorprendió a la gente.",
  "spanish_answer": "distinto que todos",
  "spanish_alternatives": [
   "diferente a todos",
   "distinto a los demás"
  ],
  "chinese_simp_full": "他的想法与众不同，大家都很吃惊。",
  "chinese_simp_cloze": "他的想法___，大家都很吃惊。",
  "chinese_simp_answer": "与众不同",
  "chinese_trad_full": "他的想法與眾不同，大家都很吃驚。",
  "chinese_trad_cloze": "他的想法___，大家都很吃驚。",
  "chinese_trad_answer": "與眾不同",
  "pinyin": "tā de xiǎng fǎ yǔ zhòng bù tóng ， dà jiā dōu hěn chī jīng 。",
  "id": "chengyu_20"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Perdió el empleo, pero encontró uno mejor: un mal trae un bien.",
  "spanish_cloze": "Perdió el empleo, pero encontró uno mejor: ___.",
  "spanish_answer": "un mal trae un bien",
  "spanish_alternatives": [
   "no hay mal que por bien no venga",
   "a veces el mal trae algo bueno"
  ],
  "chinese_simp_full": "他丢了工作，却找到了更好的，真是塞翁失马。",
  "chinese_simp_cloze": "他丢了工作，却找到了更好的，真是___。",
  "chinese_simp_answer": "塞翁失马",
  "chinese_trad_full": "他丟了工作，卻找到了更好的，真是塞翁失馬。",
  "chinese_trad_cloze": "他丟了工作，卻找到了更好的，真是___。",
  "chinese_trad_answer": "塞翁失馬",
  "pinyin": "tā diū le gōng zuò ， què zhǎo dào le gèng hǎo de ， zhēn shì sài wēng shī mǎ 。",
  "id": "chengyu_21"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Decirle estas cosas es como predicar en el desierto.",
  "spanish_cloze": "Decirle estas cosas es como ___.",
  "spanish_answer": "predicar en el desierto",
  "spanish_alternatives": [
   "hablarle a quien no entiende",
   "hablar para las paredes"
  ],
  "chinese_simp_full": "跟他说这些话，简直是对牛弹琴。",
  "chinese_simp_cloze": "跟他说这些话，简直是___。",
  "chinese_simp_answer": "对牛弹琴",
  "chinese_trad_full": "跟他說這些話，簡直是對牛彈琴。",
  "chinese_trad_cloze": "跟他說這些話，簡直是___。",
  "chinese_trad_answer": "對牛彈琴",
  "pinyin": "gēn tā shuō zhè xiē huà ， jiǎn zhí shì duì niú tán qín 。",
  "id": "chengyu_22"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Querer triunfar sin esforzarse es pedirle peras al olmo.",
  "spanish_cloze": "Querer triunfar sin esforzarse es ___.",
  "spanish_answer": "pedirle peras al olmo",
  "spanish_alternatives": [
   "buscar por el camino equivocado",
   "buscar peces en un árbol"
  ],
  "chinese_simp_full": "不努力就想成功，等于缘木求鱼。",
  "chinese_simp_cloze": "不努力就想成功，等于___。",
  "chinese_simp_answer": "缘木求鱼",
  "chinese_trad_full": "不努力就想成功，等於緣木求魚。",
  "chinese_trad_cloze": "不努力就想成功，等於___。",
  "chinese_trad_answer": "緣木求魚",
  "pinyin": "bù nǔ lì jiù xiǎng chéng gōng ， děng yú yuán mù qiú yú 。",
  "id": "chengyu_23"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Al estudiar no hay que tragar sin masticar: hay que entender el contenido.",
  "spanish_cloze": "Al estudiar no hay que ___: hay que entender el contenido.",
  "spanish_answer": "tragar sin masticar",
  "spanish_alternatives": [
   "aprender sin entender",
   "estudiar de memoria"
  ],
  "chinese_simp_full": "学习不能囫囵吞枣，要弄懂内容。",
  "chinese_simp_cloze": "学习不能___，要弄懂内容。",
  "chinese_simp_answer": "囫囵吞枣",
  "chinese_trad_full": "學習不能囫圇吞棗，要弄懂內容。",
  "chinese_trad_cloze": "學習不能___，要弄懂內容。",
  "chinese_trad_answer": "囫圇吞棗",
  "pinyin": "xué xí bù néng hú lún tūn zǎo ， yào nòng dǒng nèi róng 。",
  "id": "chengyu_24"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Era de una belleza deslumbrante y todos se quedaron mirándola.",
  "spanish_cloze": "Era de una ___ y todos se quedaron mirándola.",
  "spanish_answer": "belleza deslumbrante",
  "spanish_alternatives": [
   "belleza arrebatadora",
   "hermosura sin igual"
  ],
  "chinese_simp_full": "她美得沉鱼落雁，大家都看呆了。",
  "chinese_simp_cloze": "她美得___，大家都看呆了。",
  "chinese_simp_answer": "沉鱼落雁",
  "chinese_trad_full": "她美得沉魚落雁，大家都看呆了。",
  "chinese_trad_cloze": "她美得___，大家都看呆了。",
  "chinese_trad_answer": "沉魚落雁",
  "pinyin": "tā měi de chén yú luò yàn ， dà jiā dōu kàn dāi le 。",
  "id": "chengyu_25"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Esta pequeña campaña ambiental se fue extendiendo hasta llegar a todo el país.",
  "spanish_cloze": "Esta pequeña campaña ambiental ___ hasta llegar a todo el país.",
  "spanish_answer": "se fue extendiendo",
  "spanish_alternatives": [
   "se propagó",
   "creció como un incendio"
  ],
  "chinese_simp_full": "这个小小的环保活动后来星火燎原，传遍了全国。",
  "chinese_simp_cloze": "这个小小的环保活动后来___，传遍了全国。",
  "chinese_simp_answer": "星火燎原",
  "chinese_trad_full": "這個小小的環保活動後來星火燎原，傳遍了全國。",
  "chinese_trad_cloze": "這個小小的環保活動後來___，傳遍了全國。",
  "chinese_trad_answer": "星火燎原",
  "pinyin": "zhè ge xiǎo xiǎo de huán bǎo huó dòng hòu lái xīng huǒ liáo yuán ， chuán biàn le quán guó 。",
  "id": "chengyu_26"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Imita al maestro en todo, siguiéndole los pasos.",
  "spanish_cloze": "Imita al maestro en todo, ___.",
  "spanish_answer": "siguiéndole los pasos",
  "spanish_alternatives": [
   "copiándolo en todo",
   "sin pensar por sí mismo"
  ],
  "chinese_simp_full": "他做什么都模仿老师，亦步亦趋。",
  "chinese_simp_cloze": "他做什么都模仿老师，___。",
  "chinese_simp_answer": "亦步亦趋",
  "chinese_trad_full": "他做什麼都模仿老師，亦步亦趨。",
  "chinese_trad_cloze": "他做什麼都模仿老師，___。",
  "chinese_trad_answer": "亦步亦趨",
  "pinyin": "tā zuò shén me dōu mó fǎng lǎo shī ， yì bù yì qū 。",
  "id": "chengyu_27"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Acababa de terminar con su pareja y se enfermó: una desgracia sobre otra.",
  "spanish_cloze": "Acababa de terminar con su pareja y se enfermó: ___.",
  "spanish_answer": "una desgracia sobre otra",
  "spanish_alternatives": [
   "sobre llovido, mojado",
   "para colmo de males"
  ],
  "chinese_simp_full": "他刚失恋，又生了病，真是雪上加霜。",
  "chinese_simp_cloze": "他刚失恋，又生了病，真是___。",
  "chinese_simp_answer": "雪上加霜",
  "chinese_trad_full": "他剛失戀，又生了病，真是雪上加霜。",
  "chinese_trad_cloze": "他剛失戀，又生了病，真是___。",
  "chinese_trad_answer": "雪上加霜",
  "pinyin": "tā gāng shī liàn ， yòu shēng le bìng ， zhēn shì xuě shàng jiā shuāng 。",
  "id": "chengyu_28"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Su comentario dio en el clavo y todos se quedaron callados.",
  "spanish_cloze": "Su comentario ___ y todos se quedaron callados.",
  "spanish_answer": "dio en el clavo",
  "spanish_alternatives": [
   "fue directo al punto",
   "fue muy certero"
  ],
  "chinese_simp_full": "他的评论一针见血，大家都沉默了。",
  "chinese_simp_cloze": "他的评论___，大家都沉默了。",
  "chinese_simp_answer": "一针见血",
  "chinese_trad_full": "他的評論一針見血，大家都沉默了。",
  "chinese_trad_cloze": "他的評論___，大家都沉默了。",
  "chinese_trad_answer": "一針見血",
  "pinyin": "tā de píng lùn yì zhēn jiàn xiě ， dà jiā dōu chén mò le 。",
  "id": "chengyu_29"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Estaba muerto de hambre y se comió tres tazones de arroz como un desaforado.",
  "spanish_cloze": "Estaba muerto de hambre y se comió tres tazones de arroz ___.",
  "spanish_answer": "como un desaforado",
  "spanish_alternatives": [
   "con voracidad",
   "como un lobo hambriento"
  ],
  "chinese_simp_full": "他饿坏了，狼吞虎咽地吃了三碗饭。",
  "chinese_simp_cloze": "他饿坏了，___地吃了三碗饭。",
  "chinese_simp_answer": "狼吞虎咽",
  "chinese_trad_full": "他餓壞了，狼吞虎嚥地吃了三碗飯。",
  "chinese_trad_cloze": "他餓壞了，___地吃了三碗飯。",
  "chinese_trad_answer": "狼吞虎嚥",
  "pinyin": "tā è huài le ， láng tūn hǔ yàn de chī le sān wǎn fàn 。",
  "id": "chengyu_30"
 }
];
})();
