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
 "meta": "6 temas · 60 chengyu",
 "intro": "Un chengyu es una expresión fija de cuatro caracteres, con una imagen o una historia detrás. Abrí la ficha de cada uno: qué dice al pie de la letra, qué significa y un ejemplo para escuchar. Después practicalos con huecos en Repasar.",
 "zh": "成语",
 "zhT": "成語",
 "py": "chéngyǔ",
 "blocks": [
  {
   "n": "🌿 人生与命运 · La vida y el destino",
   "l": [
    [
     "左右为难",
     "estar en un dilema, sin poder elegir sin perder algo"
    ],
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
    ],
    [
     "一帆风顺",
     "que todo marche sin tropiezos"
    ],
    [
     "相依为命",
     "vivir dos personas apoyándose del todo una en la otra"
    ],
    [
     "化险为夷",
     "salir bien de una situación peligrosa"
    ],
    [
     "走投无路",
     "quedarse sin salida y sin ninguna opción"
    ]
   ]
  },
  {
   "n": "😮 惊讶与情感 · Sorpresas y emociones",
   "l": [
    [
     "一见钟情",
     "enamorarse de alguien nada más verlo"
    ],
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
    ],
    [
     "目瞪口呆",
     "quedarse pasmado de asombro"
    ],
    [
     "喜出望外",
     "alegrarse al recibir algo mejor de lo que se esperaba"
    ],
    [
     "哭笑不得",
     "no saber si reír o llorar ante algo absurdo"
    ],
    [
     "恼羞成怒",
     "enfurecerse de pura vergüenza al ser descubierto en una falta"
    ]
   ]
  },
  {
   "n": "🤔 学习与努力 · Aprender y esforzarse",
   "l": [
    [
     "三心二意",
     "no tener la mente puesta en una sola cosa; ser indeciso o poco constante"
    ],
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
    ],
    [
     "持之以恒",
     "perseverar con constancia hasta lograrlo"
    ],
    [
     "举一反三",
     "deducir varias cosas a partir de una sola"
    ],
    [
     "精益求精",
     "esforzarse por perfeccionar lo que ya está bien"
    ],
    [
     "愚公移山",
     "con perseverancia se logra lo que parece imposible"
    ]
   ]
  },
  {
   "n": "⚠️ 警示 · Advertencias",
   "l": [
    [
     "自作自受",
     "sufrir uno mismo las consecuencias de lo que hizo"
    ],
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
    ],
    [
     "守株待兔",
     "esperar a que la suerte se repita en vez de esforzarse"
    ],
    [
     "刻舟求剑",
     "aferrarse a lo que ya cambió y actuar con rigidez"
    ],
    [
     "画蛇添足",
     "echar a perder algo por agregarle de más"
    ],
    [
     "亡羊补牢",
     "tomar medidas aunque sea tarde para evitar males mayores"
    ]
   ]
  },
  {
   "n": "🗣️ 说话与看法 · Hablar y opinar",
   "l": [
    [
     "开门见山",
     "ir directo al grano, sin rodeos"
    ],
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
    ],
    [
     "自相矛盾",
     "decir o hacer cosas que se contradicen entre sí"
    ],
    [
     "异口同声",
     "decir todos lo mismo al mismo tiempo"
    ],
    [
     "众所周知",
     "como es de conocimiento general"
    ],
    [
     "滔滔不绝",
     "hablar sin parar y con fluidez"
    ]
   ]
  },
  {
   "n": "👀 描写人与事 · Describir personas y cosas",
   "l": [
    [
     "人山人海",
     "una multitud enorme"
    ],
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
    ],
    [
     "鹤立鸡群",
     "destacar claramente entre los demás"
    ],
    [
     "津津有味",
     "hacer algo con mucho gusto e interés"
    ],
    [
     "络绎不绝",
     "gente que llega sin parar, uno detrás de otro"
    ],
    [
     "风和日丽",
     "un día de tiempo agradable, soleado y templado"
    ]
   ]
  }
 ]
};
T.line["Clasicos-Chengyu"] = ["左右為難","塞翁失馬","順其自然","雪上加霜","力不從心","如願以償","一帆風順","相依為命","化險為夷","走投無路","一見鍾情","大驚小怪","不翼而飛","迫不及待","依依不捨","目瞪口呆","喜出望外","哭笑不得","惱羞成怒","三心二意","囫圇吞棗","廢寢忘食","全心全意","輕而易舉","星火燎原","持之以恆","舉一反三","精益求精","愚公移山","自作自受","緣木求魚","亦步亦趨","對牛彈琴","小心翼翼","守株待兔","刻舟求劍","畫蛇添足","亡羊補牢","開門見山","胡說八道","一針見血","不以為然","理直氣壯","一本正經","自相矛盾","異口同聲","眾所周知","滔滔不絕","人山人海","獨一無二","與眾不同","彬彬有禮","沉魚落雁","亂七八糟","成千上萬","狼吞虎嚥","鶴立雞群","津津有味","絡繹不絕","風和日麗"];
T.label["Clasicos-Chengyu"] = ["🌿 人生與命運 · La vida y el destino","😮 驚訝與情感 · Sorpresas y emociones","🤔 學習與努力 · Aprender y esforzarse","⚠️ 警示 · Advertencias","🗣️ 說話與看法 · Hablar y opinar","👀 描寫人與事 · Describir personas y cosas"];
window.CLASSIC_FICHA = window.CLASSIC_FICHA || {};
window.CLASSIC_FICHA["Clasicos-Chengyu"] = [
 {
  "py": "zuǒ yòu wéi nán",
  "nivel": "aprox",
  "literal": "difícil por la izquierda y difícil por la derecha",
  "significado": "estar en un dilema, sin poder elegir sin perder algo",
  "origen": null,
  "equivalente": "estar entre la espada y la pared",
  "ej": {
   "zh": "两份工作都很好，他不知道选哪一份，真是左右为难。",
   "zhT": "兩份工作都很好，他不知道選哪一份，真是左右為難。",
   "py": "liǎng fèn gōng zuò dōu hěn hǎo ， tā bù zhī dào xuǎn nǎ yí fèn ， zhēn shì zuǒ yòu wéi nán 。",
   "es": "Los dos empleos eran buenos y no sabía cuál elegir: estaba en un dilema."
  },
  "tema": 1,
  "revision": "pendiente"
 },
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
  "py": "yì fān fēng shùn",
  "nivel": "HSK 9",
  "literal": "una vela y viento favorable",
  "significado": "que todo marche sin tropiezos",
  "origen": null,
  "equivalente": "viento en popa",
  "ej": {
   "zh": "祝你们的新生意一帆风顺！",
   "zhT": "祝你們的新生意一帆風順！",
   "py": "zhù nǐ men de xīn shēng yì yì fān fēng shùn ！",
   "es": "¡Que el nuevo negocio les vaya viento en popa!"
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "xiāng yī wéi mìng",
  "nivel": "HSK 9",
  "literal": "depender el uno del otro para vivir",
  "significado": "vivir dos personas apoyándose del todo una en la otra",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "奶奶和孙子相依为命，生活很不容易。",
   "zhT": "奶奶和孫子相依為命，生活很不容易。",
   "py": "nǎi nai hé sūn zi xiāng yī wéi mìng ， shēng huó hěn bù róng yì 。",
   "es": "La abuela y su nieto dependen el uno del otro, y la vida no es fácil."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "huà xiǎn wéi yí",
  "nivel": "HSK 7",
  "literal": "convertir el peligro en terreno llano",
  "significado": "salir bien de una situación peligrosa",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他们遇到了危险，但最后化险为夷。",
   "zhT": "他們遇到了危險，但最後化險為夷。",
   "py": "tā men yù dào le wēi xiǎn ， dàn zuì hòu huà xiǎn wéi yí 。",
   "es": "Se vieron en peligro, pero al final salieron airosos."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "zǒu tóu wú lù",
  "nivel": "HSK 9",
  "literal": "caminar y no tener camino",
  "significado": "quedarse sin salida y sin ninguna opción",
  "origen": null,
  "equivalente": "estar contra las cuerdas",
  "ej": {
   "zh": "公司破产后，他走投无路，只好回老家。",
   "zhT": "公司破產後，他走投無路，只好回老家。",
   "py": "gōng sī pò chǎn hòu ， tā zǒu tóu wú lù ， zhǐ hǎo huí lǎo jiā 。",
   "es": "Tras la quiebra de la empresa, se quedó sin salida y tuvo que volver a su pueblo."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "yí jiàn zhōng qíng",
  "nivel": "aprox",
  "literal": "verse una vez y enamorarse",
  "significado": "enamorarse de alguien nada más verlo",
  "origen": null,
  "equivalente": "amor a primera vista",
  "ej": {
   "zh": "他们在朋友的婚礼上一见钟情。",
   "zhT": "他們在朋友的婚禮上一見鍾情。",
   "py": "tā men zài péng you de hūn lǐ shàng yí jiàn zhōng qíng 。",
   "es": "Se enamoraron a primera vista en la boda de un amigo."
  },
  "tema": 2,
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
  "py": "mù dèng kǒu dāi",
  "nivel": "HSK 8",
  "literal": "ojos fijos y boca abierta",
  "significado": "quedarse pasmado de asombro",
  "origen": null,
  "equivalente": "quedarse con la boca abierta",
  "ej": {
   "zh": "看到那么多礼物，孩子们都目瞪口呆。",
   "zhT": "看到那麼多禮物，孩子們都目瞪口呆。",
   "py": "kàn dào nà me duō lǐ wù ， hái zi men dōu mù dèng kǒu dāi 。",
   "es": "Al ver tantos regalos, los niños se quedaron con la boca abierta."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "xǐ chū wàng wài",
  "nivel": "HSK 9",
  "literal": "la alegría sale más allá de lo esperado",
  "significado": "alegrarse al recibir algo mejor de lo que se esperaba",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "收到录取通知书，她喜出望外。",
   "zhT": "收到錄取通知書，她喜出望外。",
   "py": "shōu dào lù qǔ tōng zhī shū ， tā xǐ chū wàng wài 。",
   "es": "Al recibir la carta de admisión, se llevó una alegría inesperada."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "kū xiào bù dé",
  "nivel": "HSK 8",
  "literal": "no poder ni llorar ni reír",
  "significado": "no saber si reír o llorar ante algo absurdo",
  "origen": null,
  "equivalente": "no saber si reír o llorar",
  "ej": {
   "zh": "妹妹把盐当成糖放进了咖啡里，大家都哭笑不得。",
   "zhT": "妹妹把鹽當成糖放進了咖啡裡，大家都哭笑不得。",
   "py": "mèi mei bǎ yán dàng chéng táng fàng jìn le kā fēi lǐ ， dà jiā dōu kū xiào bù dé 。",
   "es": "La hermana menor puso sal en el café creyendo que era azúcar, y nadie sabía si reír o llorar."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "nǎo xiū chéng nù",
  "nivel": "HSK 8",
  "literal": "la vergüenza se vuelve rabia",
  "significado": "enfurecerse de pura vergüenza al ser descubierto en una falta",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "被大家发现了错误，他恼羞成怒，大声吵了起来。",
   "zhT": "被大家發現了錯誤，他惱羞成怒，大聲吵了起來。",
   "py": "bèi dà jiā fā xiàn le cuò wù ， tā nǎo xiū chéng nù ， dà shēng chǎo le qǐ lái 。",
   "es": "Cuando todos notaron su error, se enfureció de pura vergüenza y empezó a gritar."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "sān xīn èr yì",
  "nivel": "aprox",
  "literal": "tres corazones y dos ideas",
  "significado": "no tener la mente puesta en una sola cosa; ser indeciso o poco constante",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他做事三心二意，所以什么都做不好。",
   "zhT": "他做事三心二意，所以什麼都做不好。",
   "py": "tā zuò shì sān xīn èr yì ， suǒ yǐ shén me dōu zuò bù hǎo 。",
   "es": "Trabaja sin poner el corazón en nada, y por eso nada le sale bien."
  },
  "tema": 3,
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
  "py": "chí zhī yǐ héng",
  "nivel": "HSK 7",
  "literal": "sostenerlo con constancia",
  "significado": "perseverar con constancia hasta lograrlo",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "学外语只要持之以恒，一定会进步。",
   "zhT": "學外語只要持之以恆，一定會進步。",
   "py": "xué wài yǔ zhǐ yào chí zhī yǐ héng ， yí dìng huì jìn bù 。",
   "es": "Para aprender un idioma solo hay que ser constante: seguro vas a mejorar."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "jǔ yī fǎn sān",
  "nivel": "HSK 8",
  "literal": "levantar una y volver con tres",
  "significado": "deducir varias cosas a partir de una sola",
  "origen": "Viene de los Analectas (Lunyu, capítulo «Shu er»): Confucio dice que, si al mostrarle una esquina el alumno no deduce las otras tres, no repite la lección.",
  "equivalente": "a partir de una cosa, entender muchas",
  "ej": {
   "zh": "这位老师教得好，学生们都能举一反三。",
   "zhT": "這位老師教得好，學生們都能舉一反三。",
   "py": "zhè wèi lǎo shī jiào de hǎo ， xué shēng men dōu néng jǔ yī fǎn sān 。",
   "es": "La profesora enseña tan bien que los alumnos deducen mucho a partir de un ejemplo."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "jīng yì qiú jīng",
  "nivel": "HSK 8",
  "literal": "lo bueno, buscar lo mejor",
  "significado": "esforzarse por perfeccionar lo que ya está bien",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "这位师傅的木工活已经很好了，可他还是精益求精。",
   "zhT": "這位師傅的木工活已經很好了，可他還是精益求精。",
   "py": "zhè wèi shī fu de mù gōng huó yǐ jīng hěn hǎo le ， kě tā hái shi jīng yì qiú jīng 。",
   "es": "El carpintero ya trabajaba muy bien, pero aun así seguía buscando la perfección."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "yú gōng yí shān",
  "nivel": "HSK 9",
  "literal": "el viejo necio mueve la montaña",
  "significado": "con perseverancia se logra lo que parece imposible",
  "origen": "Viene del Liezi (capítulo «Tang wen»): un anciano quiere allanar dos montañas que le tapan la casa y dice que sus hijos y nietos seguirán la tarea; conmovidos por su constancia, los dioses terminan por mover las montañas.",
  "equivalente": null,
  "ej": {
   "zh": "他每天跑步，像愚公移山一样，慢慢地瘦了二十斤。",
   "zhT": "他每天跑步，像愚公移山一樣，慢慢地瘦了二十斤。",
   "py": "tā měi tiān pǎo bù ， xiàng yú gōng yí shān yí yàng ， màn màn de shòu le èr shí jīn 。",
   "es": "Corre todos los días como quien mueve montañas y, de a poco, bajó diez kilos."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "zì zuò zì shòu",
  "nivel": "aprox",
  "literal": "uno lo hace, uno lo sufre",
  "significado": "sufrir uno mismo las consecuencias de lo que hizo",
  "origen": null,
  "equivalente": "quien siembra vientos recoge tempestades",
  "ej": {
   "zh": "他总是熬夜，现在生病了，真是自作自受。",
   "zhT": "他總是熬夜，現在生病了，真是自作自受。",
   "py": "tā zǒng shì áo yè ， xiàn zài shēng bìng le ， zhēn shì zì zuò zì shòu 。",
   "es": "Siempre se acuesta tarde y ahora está enfermo: se lo buscó."
  },
  "tema": 4,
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
  "py": "shǒu zhū dài tù",
  "nivel": "HSK 9",
  "literal": "guardar el tocón esperando una liebre",
  "significado": "esperar a que la suerte se repita en vez de esforzarse",
  "origen": "Viene del Hanfeizi (capítulo «Wudu»): un labrador ve cómo una liebre choca contra un tocón y muere; deja el arado y se queda junto al tocón esperando otra, y todo el reino se ríe de él.",
  "equivalente": "esperar sentado a que caiga del cielo",
  "ej": {
   "zh": "不去找工作，只在家里等机会，那就是守株待兔。",
   "zhT": "不去找工作，只在家裡等機會，那就是守株待兔。",
   "py": "bú qù zhǎo gōng zuò ， zhī zài jiā lǐ děng jī huì ， nà jiù shì shǒu zhū dài tù 。",
   "es": "No buscar trabajo y quedarse en casa es esperar la suerte sentado."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "kè zhōu qiú jiàn",
  "nivel": "HSK 8",
  "literal": "marcar el barco para buscar la espada",
  "significado": "aferrarse a lo que ya cambió y actuar con rigidez",
  "origen": "Viene del Lüshi chunqiu (capítulo «Cha jin»): a un hombre se le cae la espada al río desde la barca, hace una marca en el borde y, cuando la barca llega, se zambulle donde está la marca: la barca avanzó, la espada no.",
  "equivalente": null,
  "ej": {
   "zh": "世界变化这么快，还用老办法，就是刻舟求剑。",
   "zhT": "世界變化這麼快，還用老辦法，就是刻舟求劍。",
   "py": "shì jiè biàn huà zhè me kuài ， hái yòng lǎo bàn fǎ ， jiù shì kè zhōu qiú jiàn 。",
   "es": "Con un mundo que cambia tan rápido, seguir con los métodos viejos es aferrarse a lo pasado."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "huà shé tiān zú",
  "nivel": "HSK 7",
  "literal": "dibujar la serpiente y añadirle patas",
  "significado": "echar a perder algo por agregarle de más",
  "origen": "Viene de un relato de los Zhanguo ce (Registro de los Reinos Combatientes): en una apuesta para ver quién dibujaba antes una serpiente, el primero en terminar le pintó patas por sobrarle tiempo y perdió el premio.",
  "equivalente": "pasarse de rosca",
  "ej": {
   "zh": "这篇文章已经很好了，再加一段就是画蛇添足。",
   "zhT": "這篇文章已經很好了，再加一段就是畫蛇添足。",
   "py": "zhè piān wén zhāng yǐ jīng hěn hǎo le ， zài jiā yí duàn jiù shì huà shé tiān zú 。",
   "es": "El artículo ya está muy bien: ponerle un párrafo más sería pasarse de rosca."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "wáng yáng bǔ láo",
  "nivel": "HSK 9",
  "literal": "perdida la oveja, arreglar el corral",
  "significado": "tomar medidas aunque sea tarde para evitar males mayores",
  "origen": "Viene de los Zhanguo ce (Registro de los Reinos Combatientes): un consejero le dice al rey de Chu que, aunque ya se hayan perdido ovejas, todavía no es tarde para arreglar el corral.",
  "equivalente": "más vale tarde que nunca",
  "ej": {
   "zh": "出了事故以后，公司马上检查所有机器，这是亡羊补牢。",
   "zhT": "出了事故以後，公司馬上檢查所有機器，這是亡羊補牢。",
   "py": "chū liǎo shì gù yǐ hòu ， gōng sī mǎ shàng jiǎn chá suǒ yǒu jī qì ， zhè shì wáng yáng bǔ láo 。",
   "es": "Después del accidente, la empresa revisó enseguida todas las máquinas: más vale tarde que nunca."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "kāi mén jiàn shān",
  "nivel": "aprox",
  "literal": "abrir la puerta y ver la montaña",
  "significado": "ir directo al grano, sin rodeos",
  "origen": null,
  "equivalente": "ir al grano",
  "ej": {
   "zh": "我开门见山，直接说：这个方案我不同意。",
   "zhT": "我開門見山，直接說：這個方案我不同意。",
   "py": "wǒ kāi mén jiàn shān ， zhí jiē shuō ： zhè ge fāng àn wǒ bù tóng yì 。",
   "es": "Voy a ir directo al grano: no estoy de acuerdo con este plan."
  },
  "tema": 5,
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
  "py": "zì xiāng máo dùn",
  "nivel": "HSK 9",
  "literal": "la lanza y el escudo se contradicen",
  "significado": "decir o hacer cosas que se contradicen entre sí",
  "origen": "Viene del Hanfeizi (capítulo «Nanshi»): un vendedor de lanzas y escudos alaba su escudo como imposible de perforar y su lanza como capaz de perforarlo todo; alguien le pregunta qué pasaría con su lanza contra su escudo, y no puede responder.",
  "equivalente": null,
  "ej": {
   "zh": "他一会儿说要去，一会儿说不去，说话自相矛盾。",
   "zhT": "他一會兒說要去，一會兒說不去，說話自相矛盾。",
   "py": "tā yí huì er shuō yào qù ， yí huì er shuō bú qù ， shuō huà zì xiāng máo dùn 。",
   "es": "Dice que va y enseguida que no va: se contradice a sí mismo."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "yì kǒu tóng shēng",
  "nivel": "HSK 9",
  "literal": "bocas distintas, una misma voz",
  "significado": "decir todos lo mismo al mismo tiempo",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "老师问谁想去公园，学生们异口同声地说想去。",
   "zhT": "老師問誰想去公園，學生們異口同聲地說想去。",
   "py": "lǎo shī wèn shuí xiǎng qù gōng yuán ， xué shēng men yì kǒu tóng shēng de shuō xiǎng qù 。",
   "es": "La maestra preguntó quién quería ir al parque y los alumnos respondieron a coro que sí."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "zhòng suǒ zhōu zhī",
  "nivel": "HSK 9",
  "literal": "lo que todos saben",
  "significado": "como es de conocimiento general",
  "origen": null,
  "equivalente": "como todo el mundo sabe",
  "ej": {
   "zh": "众所周知，多喝水对身体好。",
   "zhT": "眾所周知，多喝水對身體好。",
   "py": "zhòng suǒ zhōu zhī ， duō hē shuǐ duì shēn tǐ hǎo 。",
   "es": "Como todo el mundo sabe, beber mucha agua es bueno para la salud."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "tāo tāo bù jué",
  "nivel": "HSK 9",
  "literal": "como las olas, sin cortarse",
  "significado": "hablar sin parar y con fluidez",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "一说起足球，他就滔滔不绝。",
   "zhT": "一說起足球，他就滔滔不絕。",
   "py": "yì shuō qǐ zú qiú ， tā jiù tāo tāo bù jué 。",
   "es": "En cuanto se habla de fútbol, él no para de hablar."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "rén shān rén hǎi",
  "nivel": "aprox",
  "literal": "montañas de gente, mares de gente",
  "significado": "una multitud enorme",
  "origen": null,
  "equivalente": "un mar de gente",
  "ej": {
   "zh": "节日那天，广场上人山人海。",
   "zhT": "節日那天，廣場上人山人海。",
   "py": "jié rì nà tiān ， guǎng chǎng shàng rén shān rén hǎi 。",
   "es": "En la plaza, el día de la fiesta, había un mar de gente."
  },
  "tema": 6,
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
 },
 {
  "py": "hè lì jī qún",
  "nivel": "HSK 7",
  "literal": "una grulla entre las gallinas",
  "significado": "destacar claramente entre los demás",
  "origen": null,
  "equivalente": "destacar entre la multitud",
  "ej": {
   "zh": "他个子很高，站在孩子们中间，真是鹤立鸡群。",
   "zhT": "他個子很高，站在孩子們中間，真是鶴立雞群。",
   "py": "tā gè zi hěn gāo ， zhàn zài hái zi men zhōng jiān ， zhēn shì hè lì jī qún 。",
   "es": "Es tan alto que, entre los niños, destaca sobre todos."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "jīn jīn yǒu wèi",
  "nivel": "HSK 8",
  "literal": "con sabor y con gusto",
  "significado": "hacer algo con mucho gusto e interés",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "她吃得津津有味，一碗饭很快就没了。",
   "zhT": "她吃得津津有味，一碗飯很快就沒了。",
   "py": "tā chī de jīn jīn yǒu wèi ， yì wǎn fàn hěn kuài jiù méi le 。",
   "es": "Comía con muchísimo gusto, y el plato de arroz se acabó enseguida."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "luò yì bù jué",
  "nivel": "HSK 8",
  "literal": "uno tras otro, sin cortarse",
  "significado": "gente que llega sin parar, uno detrás de otro",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "节日期间，来参观的游客络绎不绝。",
   "zhT": "節日期間，來參觀的遊客絡繹不絕。",
   "py": "jié rì qī jiān ， lái cān guān de yóu kè luò yì bù jué 。",
   "es": "Durante la fiesta, los turistas llegaban uno tras otro, sin parar."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "fēng hé rì lì",
  "nivel": "HSK 7",
  "literal": "viento suave y sol brillante",
  "significado": "un día de tiempo agradable, soleado y templado",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "今天风和日丽，我们去公园野餐吧。",
   "zhT": "今天風和日麗，我們去公園野餐吧。",
   "py": "jīn tiān fēng hé rì lì ， wǒ men qù gōng yuán yě cān ba 。",
   "es": "Hoy hace un día espléndido: vamos a hacer un picnic al parque."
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
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Los dos empleos eran buenos y no sabía cuál elegir: estaba en un dilema.",
  "spanish_cloze": "Los dos empleos eran buenos y no sabía cuál elegir: ___.",
  "spanish_answer": "estaba en un dilema",
  "spanish_alternatives": [
   "estaba entre la espada y la pared",
   "no sabía qué hacer"
  ],
  "chinese_simp_full": "两份工作都很好，他不知道选哪一份，真是左右为难。",
  "chinese_simp_cloze": "两份工作都很好，他不知道选哪一份，真是___。",
  "chinese_simp_answer": "左右为难",
  "chinese_trad_full": "兩份工作都很好，他不知道選哪一份，真是左右為難。",
  "chinese_trad_cloze": "兩份工作都很好，他不知道選哪一份，真是___。",
  "chinese_trad_answer": "左右為難",
  "pinyin": "liǎng fèn gōng zuò dōu hěn hǎo ， tā bù zhī dào xuǎn nǎ yí fèn ， zhēn shì zuǒ yòu wéi nán 。",
  "id": "chengyu_31"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "¡Que el nuevo negocio les vaya viento en popa!",
  "spanish_cloze": "¡Que el nuevo negocio les vaya ___!",
  "spanish_answer": "viento en popa",
  "spanish_alternatives": [
   "sin ningún tropiezo",
   "sobre ruedas"
  ],
  "chinese_simp_full": "祝你们的新生意一帆风顺！",
  "chinese_simp_cloze": "祝你们的新生意___！",
  "chinese_simp_answer": "一帆风顺",
  "chinese_trad_full": "祝你們的新生意一帆風順！",
  "chinese_trad_cloze": "祝你們的新生意___！",
  "chinese_trad_answer": "一帆風順",
  "pinyin": "zhù nǐ men de xīn shēng yì yì fān fēng shùn ！",
  "id": "chengyu_32"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "La abuela y su nieto dependen el uno del otro, y la vida no es fácil.",
  "spanish_cloze": "La abuela y su nieto ___, y la vida no es fácil.",
  "spanish_answer": "dependen el uno del otro",
  "spanish_alternatives": [
   "se tienen solo el uno al otro",
   "viven el uno para el otro"
  ],
  "chinese_simp_full": "奶奶和孙子相依为命，生活很不容易。",
  "chinese_simp_cloze": "奶奶和孙子___，生活很不容易。",
  "chinese_simp_answer": "相依为命",
  "chinese_trad_full": "奶奶和孫子相依為命，生活很不容易。",
  "chinese_trad_cloze": "奶奶和孫子___，生活很不容易。",
  "chinese_trad_answer": "相依為命",
  "pinyin": "nǎi nai hé sūn zi xiāng yī wéi mìng ， shēng huó hěn bù róng yì 。",
  "id": "chengyu_33"
 },
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Se vieron en peligro, pero al final salieron airosos.",
  "spanish_cloze": "Se vieron en peligro, pero al final ___.",
  "spanish_answer": "salieron airosos",
  "spanish_alternatives": [
   "salieron bien parados",
   "lo superaron sin daño"
  ],
  "chinese_simp_full": "他们遇到了危险，但最后化险为夷。",
  "chinese_simp_cloze": "他们遇到了危险，但最后___。",
  "chinese_simp_answer": "化险为夷",
  "chinese_trad_full": "他們遇到了危險，但最後化險為夷。",
  "chinese_trad_cloze": "他們遇到了危險，但最後___。",
  "chinese_trad_answer": "化險為夷",
  "pinyin": "tā men yù dào le wēi xiǎn ， dàn zuì hòu huà xiǎn wéi yí 。",
  "id": "chengyu_34"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Tras la quiebra de la empresa, se quedó sin salida y tuvo que volver a su pueblo.",
  "spanish_cloze": "Tras la quiebra de la empresa, ___ y tuvo que volver a su pueblo.",
  "spanish_answer": "se quedó sin salida",
  "spanish_alternatives": [
   "no tenía adónde ir",
   "quedó contra las cuerdas"
  ],
  "chinese_simp_full": "公司破产后，他走投无路，只好回老家。",
  "chinese_simp_cloze": "公司破产后，他___，只好回老家。",
  "chinese_simp_answer": "走投无路",
  "chinese_trad_full": "公司破產後，他走投無路，只好回老家。",
  "chinese_trad_cloze": "公司破產後，他___，只好回老家。",
  "chinese_trad_answer": "走投無路",
  "pinyin": "gōng sī pò chǎn hòu ， tā zǒu tóu wú lù ， zhǐ hǎo huí lǎo jiā 。",
  "id": "chengyu_35"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Se enamoraron a primera vista en la boda de un amigo.",
  "spanish_cloze": "___ en la boda de un amigo.",
  "spanish_answer": "se enamoraron a primera vista",
  "spanish_alternatives": [
   "fue amor a primera vista",
   "se enamoraron nada más verse"
  ],
  "chinese_simp_full": "他们在朋友的婚礼上一见钟情。",
  "chinese_simp_cloze": "他们在朋友的婚礼上___。",
  "chinese_simp_answer": "一见钟情",
  "chinese_trad_full": "他們在朋友的婚禮上一見鍾情。",
  "chinese_trad_cloze": "他們在朋友的婚禮上___。",
  "chinese_trad_answer": "一見鍾情",
  "pinyin": "tā men zài péng you de hūn lǐ shàng yí jiàn zhōng qíng 。",
  "id": "chengyu_36"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Al ver tantos regalos, los niños se quedaron con la boca abierta.",
  "spanish_cloze": "Al ver tantos regalos, los niños se quedaron ___.",
  "spanish_answer": "con la boca abierta",
  "spanish_alternatives": [
   "pasmados",
   "boquiabiertos"
  ],
  "chinese_simp_full": "看到那么多礼物，孩子们都目瞪口呆。",
  "chinese_simp_cloze": "看到那么多礼物，孩子们都___。",
  "chinese_simp_answer": "目瞪口呆",
  "chinese_trad_full": "看到那麼多禮物，孩子們都目瞪口呆。",
  "chinese_trad_cloze": "看到那麼多禮物，孩子們都___。",
  "chinese_trad_answer": "目瞪口呆",
  "pinyin": "kàn dào nà me duō lǐ wù ， hái zi men dōu mù dèng kǒu dāi 。",
  "id": "chengyu_37"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Al recibir la carta de admisión, se llevó una alegría inesperada.",
  "spanish_cloze": "Al recibir la carta de admisión, se llevó ___.",
  "spanish_answer": "una alegría inesperada",
  "spanish_alternatives": [
   "una alegría desbordante",
   "una sorpresa enorme y feliz"
  ],
  "chinese_simp_full": "收到录取通知书，她喜出望外。",
  "chinese_simp_cloze": "收到录取通知书，她___。",
  "chinese_simp_answer": "喜出望外",
  "chinese_trad_full": "收到錄取通知書，她喜出望外。",
  "chinese_trad_cloze": "收到錄取通知書，她___。",
  "chinese_trad_answer": "喜出望外",
  "pinyin": "shōu dào lù qǔ tōng zhī shū ， tā xǐ chū wàng wài 。",
  "id": "chengyu_38"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "La hermana menor puso sal en el café creyendo que era azúcar, y nadie sabía si reír o llorar.",
  "spanish_cloze": "La hermana menor puso sal en el café creyendo que era azúcar, y nadie sabía ___.",
  "spanish_answer": "si reír o llorar",
  "spanish_alternatives": [
   "si había que reír o llorar",
   "si reírse o llorar"
  ],
  "chinese_simp_full": "妹妹把盐当成糖放进了咖啡里，大家都哭笑不得。",
  "chinese_simp_cloze": "妹妹把盐当成糖放进了咖啡里，大家都___。",
  "chinese_simp_answer": "哭笑不得",
  "chinese_trad_full": "妹妹把鹽當成糖放進了咖啡裡，大家都哭笑不得。",
  "chinese_trad_cloze": "妹妹把鹽當成糖放進了咖啡裡，大家都___。",
  "chinese_trad_answer": "哭笑不得",
  "pinyin": "mèi mei bǎ yán dàng chéng táng fàng jìn le kā fēi lǐ ， dà jiā dōu kū xiào bù dé 。",
  "id": "chengyu_39"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Cuando todos notaron su error, se enfureció de pura vergüenza y empezó a gritar.",
  "spanish_cloze": "Cuando todos notaron su error, ___ y empezó a gritar.",
  "spanish_answer": "se enfureció de pura vergüenza",
  "spanish_alternatives": [
   "se enojó por la vergüenza",
   "montó en cólera de vergüenza"
  ],
  "chinese_simp_full": "被大家发现了错误，他恼羞成怒，大声吵了起来。",
  "chinese_simp_cloze": "被大家发现了错误，他___，大声吵了起来。",
  "chinese_simp_answer": "恼羞成怒",
  "chinese_trad_full": "被大家發現了錯誤，他惱羞成怒，大聲吵了起來。",
  "chinese_trad_cloze": "被大家發現了錯誤，他___，大聲吵了起來。",
  "chinese_trad_answer": "惱羞成怒",
  "pinyin": "bèi dà jiā fā xiàn le cuò wù ， tā nǎo xiū chéng nù ， dà shēng chǎo le qǐ lái 。",
  "id": "chengyu_40"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Trabaja sin poner el corazón en nada, y por eso nada le sale bien.",
  "spanish_cloze": "Trabaja ___ en nada, y por eso nada le sale bien.",
  "spanish_answer": "sin poner el corazón",
  "spanish_alternatives": [
   "con la cabeza en otra parte",
   "con poca convicción"
  ],
  "chinese_simp_full": "他做事三心二意，所以什么都做不好。",
  "chinese_simp_cloze": "他做事___，所以什么都做不好。",
  "chinese_simp_answer": "三心二意",
  "chinese_trad_full": "他做事三心二意，所以什麼都做不好。",
  "chinese_trad_cloze": "他做事___，所以什麼都做不好。",
  "chinese_trad_answer": "三心二意",
  "pinyin": "tā zuò shì sān xīn èr yì ， suǒ yǐ shén me dōu zuò bù hǎo 。",
  "id": "chengyu_41"
 },
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Para aprender un idioma solo hay que ser constante: seguro vas a mejorar.",
  "spanish_cloze": "Para aprender un idioma solo hay que ___: seguro vas a mejorar.",
  "spanish_answer": "ser constante",
  "spanish_alternatives": [
   "perseverar",
   "insistir con constancia"
  ],
  "chinese_simp_full": "学外语只要持之以恒，一定会进步。",
  "chinese_simp_cloze": "学外语只要___，一定会进步。",
  "chinese_simp_answer": "持之以恒",
  "chinese_trad_full": "學外語只要持之以恆，一定會進步。",
  "chinese_trad_cloze": "學外語只要___，一定會進步。",
  "chinese_trad_answer": "持之以恆",
  "pinyin": "xué wài yǔ zhǐ yào chí zhī yǐ héng ， yí dìng huì jìn bù 。",
  "id": "chengyu_42"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "La profesora enseña tan bien que los alumnos deducen mucho a partir de un ejemplo.",
  "spanish_cloze": "La profesora enseña tan bien que los alumnos deducen mucho ___.",
  "spanish_answer": "a partir de un ejemplo",
  "spanish_alternatives": [
   "generalizan a partir de un caso",
   "pasan de un ejemplo a muchos"
  ],
  "chinese_simp_full": "这位老师教得好，学生们都能举一反三。",
  "chinese_simp_cloze": "这位老师教得好，学生们都能___。",
  "chinese_simp_answer": "举一反三",
  "chinese_trad_full": "這位老師教得好，學生們都能舉一反三。",
  "chinese_trad_cloze": "這位老師教得好，學生們都能___。",
  "chinese_trad_answer": "舉一反三",
  "pinyin": "zhè wèi lǎo shī jiào de hǎo ， xué shēng men dōu néng jǔ yī fǎn sān 。",
  "id": "chengyu_43"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "El carpintero ya trabajaba muy bien, pero aun así seguía buscando la perfección.",
  "spanish_cloze": "El carpintero ya trabajaba muy bien, pero aun así ___.",
  "spanish_answer": "seguía buscando la perfección",
  "spanish_alternatives": [
   "seguía perfeccionándose",
   "buscaba mejorar aún más"
  ],
  "chinese_simp_full": "这位师傅的木工活已经很好了，可他还是精益求精。",
  "chinese_simp_cloze": "这位师傅的木工活已经很好了，可他还是___。",
  "chinese_simp_answer": "精益求精",
  "chinese_trad_full": "這位師傅的木工活已經很好了，可他還是精益求精。",
  "chinese_trad_cloze": "這位師傅的木工活已經很好了，可他還是___。",
  "chinese_trad_answer": "精益求精",
  "pinyin": "zhè wèi shī fu de mù gōng huó yǐ jīng hěn hǎo le ， kě tā hái shi jīng yì qiú jīng 。",
  "id": "chengyu_44"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Corre todos los días como quien mueve montañas y, de a poco, bajó diez kilos.",
  "spanish_cloze": "Corre todos los días ___ y, de a poco, bajó diez kilos.",
  "spanish_answer": "como quien mueve montañas",
  "spanish_alternatives": [
   "con la tenacidad de quien mueve montañas",
   "con perseverancia infinita"
  ],
  "chinese_simp_full": "他每天跑步，像愚公移山一样，慢慢地瘦了二十斤。",
  "chinese_simp_cloze": "他每天跑步，像___一样，慢慢地瘦了二十斤。",
  "chinese_simp_answer": "愚公移山",
  "chinese_trad_full": "他每天跑步，像愚公移山一樣，慢慢地瘦了二十斤。",
  "chinese_trad_cloze": "他每天跑步，像___一樣，慢慢地瘦了二十斤。",
  "chinese_trad_answer": "愚公移山",
  "pinyin": "tā měi tiān pǎo bù ， xiàng yú gōng yí shān yí yàng ， màn màn de shòu le èr shí jīn 。",
  "id": "chengyu_45"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Siempre se acuesta tarde y ahora está enfermo: se lo buscó.",
  "spanish_cloze": "Siempre se acuesta tarde y ahora está enfermo: ___.",
  "spanish_answer": "se lo buscó",
  "spanish_alternatives": [
   "lo tiene bien merecido",
   "quien siembra vientos recoge tempestades"
  ],
  "chinese_simp_full": "他总是熬夜，现在生病了，真是自作自受。",
  "chinese_simp_cloze": "他总是熬夜，现在生病了，真是___。",
  "chinese_simp_answer": "自作自受",
  "chinese_trad_full": "他總是熬夜，現在生病了，真是自作自受。",
  "chinese_trad_cloze": "他總是熬夜，現在生病了，真是___。",
  "chinese_trad_answer": "自作自受",
  "pinyin": "tā zǒng shì áo yè ， xiàn zài shēng bìng le ， zhēn shì zì zuò zì shòu 。",
  "id": "chengyu_46"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "No buscar trabajo y quedarse en casa es esperar la suerte sentado.",
  "spanish_cloze": "No buscar trabajo y quedarse en casa es ___.",
  "spanish_answer": "esperar la suerte sentado",
  "spanish_alternatives": [
   "esperar un golpe de suerte",
   "esperar a que la suerte caiga del cielo"
  ],
  "chinese_simp_full": "不去找工作，只在家里等机会，那就是守株待兔。",
  "chinese_simp_cloze": "不去找工作，只在家里等机会，那就是___。",
  "chinese_simp_answer": "守株待兔",
  "chinese_trad_full": "不去找工作，只在家裡等機會，那就是守株待兔。",
  "chinese_trad_cloze": "不去找工作，只在家裡等機會，那就是___。",
  "chinese_trad_answer": "守株待兔",
  "pinyin": "bú qù zhǎo gōng zuò ， zhī zài jiā lǐ děng jī huì ， nà jiù shì shǒu zhū dài tù 。",
  "id": "chengyu_47"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Con un mundo que cambia tan rápido, seguir con los métodos viejos es aferrarse a lo pasado.",
  "spanish_cloze": "Con un mundo que cambia tan rápido, seguir con los métodos viejos es ___.",
  "spanish_answer": "aferrarse a lo pasado",
  "spanish_alternatives": [
   "empeñarse en lo que ya cambió",
   "no ver que todo cambió"
  ],
  "chinese_simp_full": "世界变化这么快，还用老办法，就是刻舟求剑。",
  "chinese_simp_cloze": "世界变化这么快，还用老办法，就是___。",
  "chinese_simp_answer": "刻舟求剑",
  "chinese_trad_full": "世界變化這麼快，還用老辦法，就是刻舟求劍。",
  "chinese_trad_cloze": "世界變化這麼快，還用老辦法，就是___。",
  "chinese_trad_answer": "刻舟求劍",
  "pinyin": "shì jiè biàn huà zhè me kuài ， hái yòng lǎo bàn fǎ ， jiù shì kè zhōu qiú jiàn 。",
  "id": "chengyu_48"
 },
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "El artículo ya está muy bien: ponerle un párrafo más sería pasarse de rosca.",
  "spanish_cloze": "El artículo ya está muy bien: ponerle un párrafo más sería ___.",
  "spanish_answer": "pasarse de rosca",
  "spanish_alternatives": [
   "añadir de más",
   "echarlo a perder por agregar"
  ],
  "chinese_simp_full": "这篇文章已经很好了，再加一段就是画蛇添足。",
  "chinese_simp_cloze": "这篇文章已经很好了，再加一段就是___。",
  "chinese_simp_answer": "画蛇添足",
  "chinese_trad_full": "這篇文章已經很好了，再加一段就是畫蛇添足。",
  "chinese_trad_cloze": "這篇文章已經很好了，再加一段就是___。",
  "chinese_trad_answer": "畫蛇添足",
  "pinyin": "zhè piān wén zhāng yǐ jīng hěn hǎo le ， zài jiā yí duàn jiù shì huà shé tiān zú 。",
  "id": "chengyu_49"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Después del accidente, la empresa revisó enseguida todas las máquinas: más vale tarde que nunca.",
  "spanish_cloze": "Después del accidente, la empresa revisó enseguida todas las máquinas: ___.",
  "spanish_answer": "más vale tarde que nunca",
  "spanish_alternatives": [
   "tomar medidas aunque sea tarde",
   "reparar el corral tras perder la oveja"
  ],
  "chinese_simp_full": "出了事故以后，公司马上检查所有机器，这是亡羊补牢。",
  "chinese_simp_cloze": "出了事故以后，公司马上检查所有机器，这是___。",
  "chinese_simp_answer": "亡羊补牢",
  "chinese_trad_full": "出了事故以後，公司馬上檢查所有機器，這是亡羊補牢。",
  "chinese_trad_cloze": "出了事故以後，公司馬上檢查所有機器，這是___。",
  "chinese_trad_answer": "亡羊補牢",
  "pinyin": "chū liǎo shì gù yǐ hòu ， gōng sī mǎ shàng jiǎn chá suǒ yǒu jī qì ， zhè shì wáng yáng bǔ láo 。",
  "id": "chengyu_50"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Voy a ir directo al grano: no estoy de acuerdo con este plan.",
  "spanish_cloze": "Voy a ___: no estoy de acuerdo con este plan.",
  "spanish_answer": "ir directo al grano",
  "spanish_alternatives": [
   "ir al grano",
   "hablar sin rodeos"
  ],
  "chinese_simp_full": "我开门见山，直接说：这个方案我不同意。",
  "chinese_simp_cloze": "我___，直接说：这个方案我不同意。",
  "chinese_simp_answer": "开门见山",
  "chinese_trad_full": "我開門見山，直接說：這個方案我不同意。",
  "chinese_trad_cloze": "我___，直接說：這個方案我不同意。",
  "chinese_trad_answer": "開門見山",
  "pinyin": "wǒ kāi mén jiàn shān ， zhí jiē shuō ： zhè ge fāng àn wǒ bù tóng yì 。",
  "id": "chengyu_51"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Dice que va y enseguida que no va: se contradice a sí mismo.",
  "spanish_cloze": "Dice que va y enseguida que no va: ___.",
  "spanish_answer": "se contradice a sí mismo",
  "spanish_alternatives": [
   "es contradictorio",
   "se contradice"
  ],
  "chinese_simp_full": "他一会儿说要去，一会儿说不去，说话自相矛盾。",
  "chinese_simp_cloze": "他一会儿说要去，一会儿说不去，说话___。",
  "chinese_simp_answer": "自相矛盾",
  "chinese_trad_full": "他一會兒說要去，一會兒說不去，說話自相矛盾。",
  "chinese_trad_cloze": "他一會兒說要去，一會兒說不去，說話___。",
  "chinese_trad_answer": "自相矛盾",
  "pinyin": "tā yí huì er shuō yào qù ， yí huì er shuō bú qù ， shuō huà zì xiāng máo dùn 。",
  "id": "chengyu_52"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "La maestra preguntó quién quería ir al parque y los alumnos respondieron a coro que sí.",
  "spanish_cloze": "La maestra preguntó quién quería ir al parque y los alumnos respondieron ___ que sí.",
  "spanish_answer": "a coro",
  "spanish_alternatives": [
   "todos a la vez",
   "al unísono"
  ],
  "chinese_simp_full": "老师问谁想去公园，学生们异口同声地说想去。",
  "chinese_simp_cloze": "老师问谁想去公园，学生们___地说想去。",
  "chinese_simp_answer": "异口同声",
  "chinese_trad_full": "老師問誰想去公園，學生們異口同聲地說想去。",
  "chinese_trad_cloze": "老師問誰想去公園，學生們___地說想去。",
  "chinese_trad_answer": "異口同聲",
  "pinyin": "lǎo shī wèn shuí xiǎng qù gōng yuán ， xué shēng men yì kǒu tóng shēng de shuō xiǎng qù 。",
  "id": "chengyu_53"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Como todo el mundo sabe, beber mucha agua es bueno para la salud.",
  "spanish_cloze": "___, beber mucha agua es bueno para la salud.",
  "spanish_answer": "Como todo el mundo sabe",
  "spanish_alternatives": [
   "Como es sabido",
   "Como se sabe"
  ],
  "chinese_simp_full": "众所周知，多喝水对身体好。",
  "chinese_simp_cloze": "___，多喝水对身体好。",
  "chinese_simp_answer": "众所周知",
  "chinese_trad_full": "眾所周知，多喝水對身體好。",
  "chinese_trad_cloze": "___，多喝水對身體好。",
  "chinese_trad_answer": "眾所周知",
  "pinyin": "zhòng suǒ zhōu zhī ， duō hē shuǐ duì shēn tǐ hǎo 。",
  "id": "chengyu_54"
 },
 {
  "level": 9,
  "module": "Clasicos-Chengyu",
  "spanish_full": "En cuanto se habla de fútbol, él no para de hablar.",
  "spanish_cloze": "En cuanto se habla de fútbol, él ___.",
  "spanish_answer": "no para de hablar",
  "spanish_alternatives": [
   "habla sin parar",
   "habla sin cesar"
  ],
  "chinese_simp_full": "一说起足球，他就滔滔不绝。",
  "chinese_simp_cloze": "一说起足球，他就___。",
  "chinese_simp_answer": "滔滔不绝",
  "chinese_trad_full": "一說起足球，他就滔滔不絕。",
  "chinese_trad_cloze": "一說起足球，他就___。",
  "chinese_trad_answer": "滔滔不絕",
  "pinyin": "yì shuō qǐ zú qiú ， tā jiù tāo tāo bù jué 。",
  "id": "chengyu_55"
 },
 {
  "level": 0,
  "module": "Clasicos-Chengyu",
  "spanish_full": "En la plaza, el día de la fiesta, había un mar de gente.",
  "spanish_cloze": "En la plaza, el día de la fiesta, había ___.",
  "spanish_answer": "un mar de gente",
  "spanish_alternatives": [
   "una multitud enorme",
   "muchísima gente"
  ],
  "chinese_simp_full": "节日那天，广场上人山人海。",
  "chinese_simp_cloze": "节日那天，广场上___。",
  "chinese_simp_answer": "人山人海",
  "chinese_trad_full": "節日那天，廣場上人山人海。",
  "chinese_trad_cloze": "節日那天，廣場上___。",
  "chinese_trad_answer": "人山人海",
  "pinyin": "jié rì nà tiān ， guǎng chǎng shàng rén shān rén hǎi 。",
  "id": "chengyu_56"
 },
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Es tan alto que, entre los niños, destaca sobre todos.",
  "spanish_cloze": "Es tan alto que, entre los niños, ___.",
  "spanish_answer": "destaca sobre todos",
  "spanish_alternatives": [
   "sobresale",
   "se hace notar entre todos"
  ],
  "chinese_simp_full": "他个子很高，站在孩子们中间，真是鹤立鸡群。",
  "chinese_simp_cloze": "他个子很高，站在孩子们中间，真是___。",
  "chinese_simp_answer": "鹤立鸡群",
  "chinese_trad_full": "他個子很高，站在孩子們中間，真是鶴立雞群。",
  "chinese_trad_cloze": "他個子很高，站在孩子們中間，真是___。",
  "chinese_trad_answer": "鶴立雞群",
  "pinyin": "tā gè zi hěn gāo ， zhàn zài hái zi men zhōng jiān ， zhēn shì hè lì jī qún 。",
  "id": "chengyu_57"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Comía con muchísimo gusto, y el plato de arroz se acabó enseguida.",
  "spanish_cloze": "Comía ___, y el plato de arroz se acabó enseguida.",
  "spanish_answer": "con muchísimo gusto",
  "spanish_alternatives": [
   "con mucho gusto",
   "disfrutando cada bocado"
  ],
  "chinese_simp_full": "她吃得津津有味，一碗饭很快就没了。",
  "chinese_simp_cloze": "她吃得___，一碗饭很快就没了。",
  "chinese_simp_answer": "津津有味",
  "chinese_trad_full": "她吃得津津有味，一碗飯很快就沒了。",
  "chinese_trad_cloze": "她吃得___，一碗飯很快就沒了。",
  "chinese_trad_answer": "津津有味",
  "pinyin": "tā chī de jīn jīn yǒu wèi ， yì wǎn fàn hěn kuài jiù méi le 。",
  "id": "chengyu_58"
 },
 {
  "level": 8,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Durante la fiesta, los turistas llegaban uno tras otro, sin parar.",
  "spanish_cloze": "Durante la fiesta, los turistas llegaban ___, sin parar.",
  "spanish_answer": "uno tras otro",
  "spanish_alternatives": [
   "en un flujo constante",
   "sin interrupción"
  ],
  "chinese_simp_full": "节日期间，来参观的游客络绎不绝。",
  "chinese_simp_cloze": "节日期间，来参观的游客___。",
  "chinese_simp_answer": "络绎不绝",
  "chinese_trad_full": "節日期間，來參觀的遊客絡繹不絕。",
  "chinese_trad_cloze": "節日期間，來參觀的遊客___。",
  "chinese_trad_answer": "絡繹不絕",
  "pinyin": "jié rì qī jiān ， lái cān guān de yóu kè luò yì bù jué 。",
  "id": "chengyu_59"
 },
 {
  "level": 7,
  "module": "Clasicos-Chengyu",
  "spanish_full": "Hoy hace un día espléndido: vamos a hacer un picnic al parque.",
  "spanish_cloze": "Hoy hace ___: vamos a hacer un picnic al parque.",
  "spanish_answer": "un día espléndido",
  "spanish_alternatives": [
   "un día soleado y agradable",
   "buen tiempo"
  ],
  "chinese_simp_full": "今天风和日丽，我们去公园野餐吧。",
  "chinese_simp_cloze": "今天___，我们去公园野餐吧。",
  "chinese_simp_answer": "风和日丽",
  "chinese_trad_full": "今天風和日麗，我們去公園野餐吧。",
  "chinese_trad_cloze": "今天___，我們去公園野餐吧。",
  "chinese_trad_answer": "風和日麗",
  "pinyin": "jīn tiān fēng hé rì lì ， wǒ men qù gōng yuán yě cān ba 。",
  "id": "chengyu_60"
 }
];
})();
