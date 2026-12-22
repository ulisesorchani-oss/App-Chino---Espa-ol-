/* ============================================================
   refranes-largas.js — 谚语 Frases largas: módulo de Aprender → 🧩 Refranes (lector con una ficha por frase + práctica de huecos en Repasar).
   GENERADO por tools/build-refranes.js desde tools/refranes/fuente.json: NO editar a mano
   (tools/check-refranes.js lo vuelve a calcular y falla si no coincide).
   · Frases de 5 caracteres o más (las de 4 son los chengyu, classics-chengyu.js). Nivel: 'aprox' (nivel aproximado).
   · Tradicional: escrito siguiendo OpenCC s2tw (tools/check-refranes.js lo verifica con OpenCC). Pinyin: pinyinFor(texto, 'hsk'), la convención del lector; salvo las entradas con ej_py_corr / py_corr (correcciones declaradas: 为 «wèi» → «wéi», 一 «yī» → «yí», 掌 «zhǎng» → «zhang», 得 «de» → «dé», 朝 «cháo» → «zhāo», 长 «cháng» → «zhǎng», 子 «zi» → «zǐ»).
   · Todo el chino, el pinyin y las frases de ejemplo están PENDIENTES de revisión (docs/revision-refranes.md).
   · Se suma a window.CLASSIC_TEXTS / window.CLASSIC_T (classics.js, cargado antes), agrega window.CLASSIC_FICHA (la lee classics-reader.js)
     y EMBEDDED_MODULE_DATA['Clasicos-Refranes'] (data-embedded.js, cargado antes: la práctica de Hoy sale de ahí, no de data/classics/*.json).
   ============================================================ */
(function () {
"use strict";
var C = window.CLASSIC_TEXTS, T = window.CLASSIC_T;
if (!C || !T) return;
C["Clasicos-Refranes"] = {
 "es": "Frases largas",
 "emoji": "🏮",
 "badge": "refranes",
 "badgeTxt": "refranes de cinco caracteres o más",
 "badgeCard": "refranes",
 "meta": "6 temas · 47 frases",
 "intro": "Refranes y frases hechas del chino, de cinco caracteres o más: dichos populares y líneas famosas de los clásicos. Abrí la ficha de cada uno: qué dice al pie de la letra, qué significa, de dónde viene si se sabe y un ejemplo para escuchar. Después practicalos con huecos en Repasar.",
 "zh": "谚语",
 "zhT": "諺語",
 "py": "yànyǔ",
 "blocks": [
  {
   "n": "💪 努力与坚持 · Esfuerzo y constancia",
   "l": [
    [
     "千里之行，始于足下",
     "todo lo grande empieza con un primer paso"
    ],
    [
     "只要功夫深，铁杵磨成针",
     "la constancia logra lo que parece imposible"
    ],
    [
     "冰冻三尺，非一日之寒",
     "los problemas (y los logros) grandes vienen de mucho tiempo"
    ],
    [
     "世上无难事，只怕有心人",
     "con voluntad se puede todo"
    ],
    [
     "一口吃不成胖子",
     "las cosas se logran de a poco"
    ],
    [
     "少壮不努力，老大徒伤悲",
     "aprovechá la juventud para esforzarte"
    ],
    [
     "不怕慢，就怕站",
     "lo importante es no detenerse"
    ],
    [
     "书山有路勤为径，学海无涯苦作舟",
     "estudiar pide trabajo constante"
    ]
   ]
  },
  {
   "n": "📚 学习与知识 · Aprender y saber",
   "l": [
    [
     "三人行，必有我师",
     "de todos se puede aprender algo"
    ],
    [
     "活到老，学到老",
     "nunca se deja de aprender"
    ],
    [
     "读万卷书，行万里路",
     "se aprende leyendo y también viajando"
    ],
    [
     "知之为知之，不知为不知",
     "ser honesto sobre lo que uno sabe"
    ],
    [
     "学而不思则罔，思而不学则殆",
     "hay que estudiar y también reflexionar"
    ],
    [
     "温故而知新",
     "repasar ayuda a aprender cosas nuevas"
    ],
    [
     "百闻不如一见",
     "verlo con tus propios ojos es mejor que oír hablar de algo"
    ],
    [
     "好记性不如烂笔头",
     "conviene anotar las cosas"
    ]
   ]
  },
  {
   "n": "🤝 人与人 · La gente y los vínculos",
   "l": [
    [
     "己所不欲，勿施于人",
     "trata a los demás como querés que te traten"
    ],
    [
     "远亲不如近邻",
     "quien está cerca puede ayudarte más"
    ],
    [
     "在家靠父母，出门靠朋友",
     "lejos de casa, los amigos son tu familia"
    ],
    [
     "路遥知马力，日久见人心",
     "el tiempo muestra cómo es cada uno"
    ],
    [
     "有朋自远方来，不亦乐乎",
     "la alegría de recibir a un amigo"
    ],
    [
     "君子之交淡如水",
     "la amistad verdadera no necesita interés ni adornos"
    ],
    [
     "一个巴掌拍不响",
     "en una pelea, la culpa suele ser de los dos"
    ],
    [
     "三个臭皮匠，顶个诸葛亮",
     "varias cabezas piensan mejor que una"
    ],
    [
     "人心齐，泰山移",
     "unidos se logra lo imposible"
    ]
   ]
  },
  {
   "n": "🌦️ 生活与命运 · La vida y la suerte",
   "l": [
    [
     "塞翁失马，焉知非福",
     "una desgracia puede traer algo bueno"
    ],
    [
     "天下没有不散的筵席",
     "todo lo bueno se termina alguna vez"
    ],
    [
     "车到山前必有路",
     "las dificultades se resuelven cuando llegan"
    ],
    [
     "船到桥头自然直",
     "no hay que preocuparse antes de tiempo"
    ],
    [
     "种瓜得瓜，种豆得豆",
     "cada uno recibe lo que hace"
    ],
    [
     "好事不出门，坏事传千里",
     "las malas noticias corren rápido"
    ],
    [
     "一年之计在于春",
     "hay que empezar bien para que todo salga bien"
    ],
    [
     "人无远虑，必有近忧",
     "hay que planear a futuro"
    ]
   ]
  },
  {
   "n": "⚠️ 警示 · Advertencias",
   "l": [
    [
     "病从口入，祸从口出",
     "cuidá lo que comés y lo que decís"
    ],
    [
     "一朝被蛇咬，十年怕井绳",
     "después de una mala experiencia, uno desconfía de todo"
    ],
    [
     "不入虎穴，焉得虎子",
     "quien no arriesga no gana"
    ],
    [
     "欲速则不达",
     "la prisa es mala consejera"
    ],
    [
     "当局者迷，旁观者清",
     "desde afuera se ven mejor las cosas"
    ],
    [
     "小不忍则乱大谋",
     "la impaciencia en lo chico echa a perder lo importante"
    ],
    [
     "吃一堑，长一智",
     "de los errores se aprende"
    ]
   ]
  },
  {
   "n": "🗣️ 说与做 · Decir y hacer",
   "l": [
    [
     "说曹操，曹操到",
     "hablando del rey de Roma…"
    ],
    [
     "君子一言，驷马难追",
     "lo prometido se cumple"
    ],
    [
     "眼见为实，耳听为虚",
     "creé en lo que ves más que en lo que te cuentan"
    ],
    [
     "言必信，行必果",
     "ser de palabra y terminar lo que se empieza"
    ],
    [
     "心有余而力不足",
     "querer algo y no poder hacerlo"
    ],
    [
     "情人眼里出西施",
     "el amor hace ver hermoso al otro"
    ],
    [
     "事实胜于雄辩",
     "los hechos pesan más que las palabras"
    ]
   ]
  }
 ]
};
T.line["Clasicos-Refranes"] = ["千里之行，始於足下","只要功夫深，鐵杵磨成針","冰凍三尺，非一日之寒","世上無難事，只怕有心人","一口吃不成胖子","少壯不努力，老大徒傷悲","不怕慢，就怕站","書山有路勤為徑，學海無涯苦作舟","三人行，必有我師","活到老，學到老","讀萬卷書，行萬里路","知之為知之，不知為不知","學而不思則罔，思而不學則殆","溫故而知新","百聞不如一見","好記性不如爛筆頭","己所不欲，勿施於人","遠親不如近鄰","在家靠父母，出門靠朋友","路遙知馬力，日久見人心","有朋自遠方來，不亦樂乎","君子之交淡如水","一個巴掌拍不響","三個臭皮匠，頂個諸葛亮","人心齊，泰山移","塞翁失馬，焉知非福","天下沒有不散的筵席","車到山前必有路","船到橋頭自然直","種瓜得瓜，種豆得豆","好事不出門，壞事傳千里","一年之計在於春","人無遠慮，必有近憂","病從口入，禍從口出","一朝被蛇咬，十年怕井繩","不入虎穴，焉得虎子","欲速則不達","當局者迷，旁觀者清","小不忍則亂大謀","吃一塹，長一智","說曹操，曹操到","君子一言，駟馬難追","眼見為實，耳聽為虛","言必信，行必果","心有餘而力不足","情人眼裡出西施","事實勝於雄辯"];
T.label["Clasicos-Refranes"] = ["💪 努力與堅持 · Esfuerzo y constancia","📚 學習與知識 · Aprender y saber","🤝 人與人 · La gente y los vínculos","🌦️ 生活與命運 · La vida y la suerte","⚠️ 警示 · Advertencias","🗣️ 說與做 · Decir y hacer"];
window.CLASSIC_FICHA = window.CLASSIC_FICHA || {};
window.CLASSIC_FICHA["Clasicos-Refranes"] = [
 {
  "py": "qiān lǐ zhī xíng ， shǐ yú zú xià",
  "nivel": "aprox",
  "literal": "un viaje de mil li empieza bajo los pies",
  "significado": "todo lo grande empieza con un primer paso",
  "origen": "Es una línea del Dàodéjīng (capítulo 64), el libro atribuido a Laozi.",
  "equivalente": null,
  "ej": {
   "zh": "别急，千里之行，始于足下，每天学一点就好。",
   "zhT": "別急，千里之行，始於足下，每天學一點就好。",
   "py": "bié jí ， qiān lǐ zhī xíng ， shǐ yú zú xià ， měi tiān xué yì diǎn jiù hǎo 。",
   "es": "No te apures: todo gran viaje empieza con un paso, y alcanza con aprender un poco cada día."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "zhǐ yào gōng fu shēn ， tiě chǔ mó chéng zhēn",
  "nivel": "aprox",
  "literal": "con suficiente esfuerzo, una barra de hierro se vuelve aguja",
  "significado": "la constancia logra lo que parece imposible",
  "origen": "Se asocia con una leyenda del poeta Li Bai: de chico vio a una anciana que limaba una barra de hierro para hacer una aguja y decidió volver a estudiar.",
  "equivalente": null,
  "ej": {
   "zh": "练书法很难，可是只要功夫深，铁杵磨成针。",
   "zhT": "練書法很難，可是只要功夫深，鐵杵磨成針。",
   "py": "liàn shū fǎ hěn nán ， kě shì zhǐ yào gōng fu shēn ， tiě chǔ mó chéng zhēn 。",
   "es": "La caligrafía es difícil, pero con constancia, el hierro se vuelve aguja."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "bīng dòng sān chǐ ， fēi yí rì zhī hán",
  "nivel": "aprox",
  "literal": "tres pies de hielo no son el frío de un solo día",
  "significado": "los problemas (y los logros) grandes vienen de mucho tiempo",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他们的问题不是今天才有的，冰冻三尺，非一日之寒。",
   "zhT": "他們的問題不是今天才有的，冰凍三尺，非一日之寒。",
   "py": "tā men de wèn tí bú shì jīn tiān cái yǒu de ， bīng dòng sān chǐ ， fēi yí rì zhī hán 。",
   "es": "Sus problemas no empezaron hoy: el hielo grueso no se forma en un día."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "shì shàng wú nán shì ， zhǐ pà yǒu xīn rén",
  "nivel": "aprox",
  "literal": "no hay nada difícil en el mundo para quien pone el corazón",
  "significado": "con voluntad se puede todo",
  "origen": null,
  "equivalente": "querer es poder",
  "ej": {
   "zh": "你一定能学会，世上无难事，只怕有心人。",
   "zhT": "你一定能學會，世上無難事，只怕有心人。",
   "py": "nǐ yí dìng néng xué huì ， shì shàng wú nán shì ， zhǐ pà yǒu xīn rén 。",
   "es": "Seguro que vas a aprender: querer es poder."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "yì kǒu chī bù chéng pàng zi",
  "nivel": "aprox",
  "literal": "de un bocado no se engorda",
  "significado": "las cosas se logran de a poco",
  "origen": null,
  "equivalente": "Roma no se hizo en un día",
  "ej": {
   "zh": "别想一个月就学会汉语，一口吃不成胖子。",
   "zhT": "別想一個月就學會漢語，一口吃不成胖子。",
   "py": "bié xiǎng yí gè yuè jiù xué huì hàn yǔ ， yì kǒu chī bù chéng pàng zi 。",
   "es": "No pretendas aprender chino en un mes: Roma no se hizo en un día."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "shào zhuàng bù nǔ lì ， lǎo dà tú shāng bēi",
  "nivel": "aprox",
  "literal": "si de joven no te esforzás, de viejo solo te lamentás",
  "significado": "aprovechá la juventud para esforzarte",
  "origen": "Es el final del poema «Cháng gē xíng», un yuefu anónimo de la dinastía Han.",
  "equivalente": null,
  "ej": {
   "zh": "爷爷常常提醒我，少壮不努力，老大徒伤悲。",
   "zhT": "爺爺常常提醒我，少壯不努力，老大徒傷悲。",
   "py": "yé ye cháng cháng tí xǐng wǒ ， shào zhuàng bù nǔ lì ， lǎo dà tú shāng bēi 。",
   "es": "Mi abuelo siempre me dice: de joven esforzate, o de viejo te lamentás."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "bú pà màn ， jiù pà zhàn",
  "nivel": "aprox",
  "literal": "no hay que temer ir lento, sino quedarse quieto",
  "significado": "lo importante es no detenerse",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "学汉语不怕慢，就怕站，每天坚持就好。",
   "zhT": "學漢語不怕慢，就怕站，每天堅持就好。",
   "py": "xué hàn yǔ bú pà màn ， jiù pà zhàn ， měi tiān jiān chí jiù hǎo 。",
   "es": "Con el chino, ir lento no importa, lo malo es detenerse: alcanza con seguir todos los días."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "shū shān yǒu lù qín wéi jìng ， xué hǎi wú yá kǔ zuò zhōu",
  "nivel": "aprox",
  "literal": "la montaña de libros tiene un sendero: la diligencia; el mar del estudio no tiene orilla: el esfuerzo es la barca",
  "significado": "estudiar pide trabajo constante",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "老师在黑板上写了一句话：书山有路勤为径，学海无涯苦作舟。",
   "zhT": "老師在黑板上寫了一句話：書山有路勤為徑，學海無涯苦作舟。",
   "py": "lǎo shī zài hēi bǎn shàng xiě le yí jù huà ： shū shān yǒu lù qín wéi jìng ， xué hǎi wú yá kǔ zuò zhōu 。",
   "es": "La maestra escribió en el pizarrón: el estudio se recorre con diligencia y esfuerzo."
  },
  "tema": 1,
  "revision": "pendiente"
 },
 {
  "py": "sān rén xíng ， bì yǒu wǒ shī",
  "nivel": "aprox",
  "literal": "si caminan tres personas, una es mi maestro",
  "significado": "de todos se puede aprender algo",
  "origen": "Viene de las Analectas (7.22), donde Confucio dice «三人行，必有我师焉»: entre tres personas que caminan juntas hay seguro un maestro para mí.",
  "equivalente": null,
  "ej": {
   "zh": "我常常向同学学习，三人行，必有我师。",
   "zhT": "我常常向同學學習，三人行，必有我師。",
   "py": "wǒ cháng cháng xiàng tóng xué xué xí ， sān rén xíng ， bì yǒu wǒ shī 。",
   "es": "Aprendo mucho de mis compañeros: de todos se puede aprender algo."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "huó dào lǎo ， xué dào lǎo",
  "nivel": "aprox",
  "literal": "vivir hasta viejo, aprender hasta viejo",
  "significado": "nunca se deja de aprender",
  "origen": null,
  "equivalente": "nunca es tarde para aprender",
  "ej": {
   "zh": "奶奶七十岁开始学电脑，真是活到老，学到老。",
   "zhT": "奶奶七十歲開始學電腦，真是活到老，學到老。",
   "py": "nǎi nai qī shí suì kāi shǐ xué diàn nǎo ， zhēn shì huó dào lǎo ， xué dào lǎo 。",
   "es": "Mi abuela empezó a aprender computación a los setenta: nunca es tarde para aprender."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "dú wàn juàn shū ， xíng wàn lǐ lù",
  "nivel": "aprox",
  "literal": "leer diez mil libros, recorrer diez mil li",
  "significado": "se aprende leyendo y también viajando",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他喜欢读万卷书，行万里路，去过很多国家。",
   "zhT": "他喜歡讀萬卷書，行萬里路，去過很多國家。",
   "py": "tā xǐ huan dú wàn juàn shū ， xíng wàn lǐ lù ， qù guò hěn duō guó jiā 。",
   "es": "Le gusta leer mucho y viajar mucho, y conoce muchos países."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "zhī zhī wéi zhī zhī ， bù zhī wéi bù zhī",
  "nivel": "aprox",
  "literal": "lo que sabés, decí que lo sabés; lo que no, decí que no",
  "significado": "ser honesto sobre lo que uno sabe",
  "origen": "Es de las Analectas (2.17): Confucio se lo dice a su discípulo Zilu, y la frase sigue «是知也», «eso es saber».",
  "equivalente": null,
  "ej": {
   "zh": "不懂就问，知之为知之，不知为不知。",
   "zhT": "不懂就問，知之為知之，不知為不知。",
   "py": "bù dǒng jiù wèn ， zhī zhī wéi zhī zhī ， bù zhī wéi bù zhī 。",
   "es": "Si no entendés, preguntá: decí lo que sabés y lo que no."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "xué ér bù sī zé wǎng ， sī ér bù xué zé dài",
  "nivel": "aprox",
  "literal": "aprender sin pensar confunde; pensar sin aprender es peligroso",
  "significado": "hay que estudiar y también reflexionar",
  "origen": "Es de las Analectas (2.15).",
  "equivalente": null,
  "ej": {
   "zh": "光背单词不够，学而不思则罔，思而不学则殆。",
   "zhT": "光背單詞不夠，學而不思則罔，思而不學則殆。",
   "py": "guāng bèi dān cí bú gòu ， xué ér bù sī zé wǎng ， sī ér bù xué zé dài 。",
   "es": "Memorizar palabras no alcanza: estudiar y pensar van juntos."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "wēn gù ér zhī xīn",
  "nivel": "aprox",
  "literal": "repasar lo viejo y entender lo nuevo",
  "significado": "repasar ayuda a aprender cosas nuevas",
  "origen": "Es de las Analectas (2.11): «温故而知新，可以为师矣», quien repasa lo viejo y entiende lo nuevo puede ser maestro.",
  "equivalente": null,
  "ej": {
   "zh": "考试前复习一下吧，温故而知新。",
   "zhT": "考試前複習一下吧，溫故而知新。",
   "py": "kǎo shì qián fù xí yí xià ba ， wēn gù ér zhī xīn 。",
   "es": "Repasá antes del examen: repasando lo viejo se entiende lo nuevo."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "bǎi wén bù rú yí jiàn",
  "nivel": "aprox",
  "literal": "oír cien veces no vale lo que ver una vez",
  "significado": "verlo con tus propios ojos es mejor que oír hablar de algo",
  "origen": "Viene del Hànshū (biografía de Zhao Chongguo).",
  "equivalente": "ver para creer",
  "ej": {
   "zh": "长城真漂亮，百闻不如一见！",
   "zhT": "長城真漂亮，百聞不如一見！",
   "py": "cháng chéng zhēn piào liang ， bǎi wén bù rú yí jiàn ！",
   "es": "¡La Gran Muralla es hermosísima! Verlo vale más que oírlo cien veces."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "hǎo jì xìng bù rú làn bǐ tóu",
  "nivel": "aprox",
  "literal": "una buena memoria no vale lo que un lápiz gastado",
  "significado": "conviene anotar las cosas",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "把生词写下来吧，好记性不如烂笔头。",
   "zhT": "把生詞寫下來吧，好記性不如爛筆頭。",
   "py": "bǎ shēng cí xiě xià lái ba ， hǎo jì xìng bù rú làn bǐ tóu 。",
   "es": "Anotá las palabras nuevas: escribir vale más que la mejor memoria."
  },
  "tema": 2,
  "revision": "pendiente"
 },
 {
  "py": "jǐ suǒ bú yù ， wù shī yú rén",
  "nivel": "aprox",
  "literal": "lo que no querés para vos, no se lo hagas a otros",
  "significado": "trata a los demás como querés que te traten",
  "origen": "Es de las Analectas (15.24): Confucio lo da como la regla para toda la vida.",
  "equivalente": "no hagas a los demás lo que no querés que te hagan",
  "ej": {
   "zh": "你不喜欢别人这样对你，就别这样对别人，己所不欲，勿施于人。",
   "zhT": "你不喜歡別人這樣對你，就別這樣對別人，己所不欲，勿施於人。",
   "py": "nǐ bù xǐ huan bié rén zhè yàng duì nǐ ， jiù bié zhè yàng duì bié rén ， jǐ suǒ bú yù ， wù shī yú rén 。",
   "es": "Si no te gusta que te traten así, no trates así a los demás: no hagas lo que no querés que te hagan."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "yuǎn qīn bù rú jìn lín",
  "nivel": "aprox",
  "literal": "un pariente lejano no vale lo que un vecino cercano",
  "significado": "quien está cerca puede ayudarte más",
  "origen": null,
  "equivalente": "más vale un vecino cerca que un pariente lejos",
  "ej": {
   "zh": "我生病的时候，是邻居帮了我，真是远亲不如近邻。",
   "zhT": "我生病的時候，是鄰居幫了我，真是遠親不如近鄰。",
   "py": "wǒ shēng bìng de shí hou ， shì lín jū bāng le wǒ ， zhēn shì yuǎn qīn bù rú jìn lín 。",
   "es": "Cuando me enfermé, me ayudó el vecino: más vale un vecino cerca que un pariente lejos."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "zài jiā kào fù mǔ ， chū mén kào péng you",
  "nivel": "aprox",
  "literal": "en casa te apoyás en tus padres; afuera, en tus amigos",
  "significado": "lejos de casa, los amigos son tu familia",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "在国外生活不容易，在家靠父母，出门靠朋友。",
   "zhT": "在國外生活不容易，在家靠父母，出門靠朋友。",
   "py": "zài guó wài shēng huó bù róng yì ， zài jiā kào fù mǔ ， chū mén kào péng you 。",
   "es": "Vivir en otro país no es fácil: lejos de casa, te apoyás en los amigos."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "lù yáo zhī mǎ lì ， rì jiǔ jiàn rén xīn",
  "nivel": "aprox",
  "literal": "en un camino largo se conoce la fuerza del caballo; con el tiempo, el corazón de la gente",
  "significado": "el tiempo muestra cómo es cada uno",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "认识他三年了，才知道他是好人，路遥知马力，日久见人心。",
   "zhT": "認識他三年了，才知道他是好人，路遙知馬力，日久見人心。",
   "py": "rèn shi tā sān nián le ， cái zhī dào tā shì hǎo rén ， lù yáo zhī mǎ lì ， rì jiǔ jiàn rén xīn 。",
   "es": "Lo conozco hace tres años y recién ahora sé que es buena persona: el tiempo muestra cómo es cada uno."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "yǒu péng zì yuǎn fāng lái ， bú yì lè hū",
  "nivel": "aprox",
  "literal": "tener un amigo que viene de lejos, ¿no es una alegría?",
  "significado": "la alegría de recibir a un amigo",
  "origen": "Es la primera página de las Analectas (1.1).",
  "equivalente": null,
  "ej": {
   "zh": "老同学来看我，有朋自远方来，不亦乐乎！",
   "zhT": "老同學來看我，有朋自遠方來，不亦樂乎！",
   "py": "lǎo tóng xué lái kàn wǒ ， yǒu péng zì yuǎn fāng lái ， bú yì lè hū ！",
   "es": "Me vino a visitar un viejo compañero: ¡qué alegría que venga un amigo de lejos!"
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "jūn zǐ zhī jiāo dàn rú shuǐ",
  "nivel": "aprox",
  "literal": "la amistad entre personas nobles es simple como el agua",
  "significado": "la amistad verdadera no necesita interés ni adornos",
  "origen": "Viene del Zhuangzi (capítulo «Shan mu»), que dice «君子之交淡若水».",
  "equivalente": null,
  "ej": {
   "zh": "我们不常见面，可是感情很好，君子之交淡如水。",
   "zhT": "我們不常見面，可是感情很好，君子之交淡如水。",
   "py": "wǒ men bù cháng jiàn miàn ， kě shì gǎn qíng hěn hǎo ， jūn zǐ zhī jiāo dàn rú shuǐ 。",
   "es": "No nos vemos seguido, pero nos queremos mucho: la amistad verdadera es simple como el agua."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "yí gè bā zhang pāi bù xiǎng",
  "nivel": "aprox",
  "literal": "una sola mano no aplaude",
  "significado": "en una pelea, la culpa suele ser de los dos",
  "origen": null,
  "equivalente": "dos no pelean si uno no quiere",
  "ej": {
   "zh": "你们吵架，两个人都有错，一个巴掌拍不响。",
   "zhT": "你們吵架，兩個人都有錯，一個巴掌拍不響。",
   "py": "nǐ men chǎo jià ， liǎng gè rén dōu yǒu cuò ， yí gè bā zhang pāi bù xiǎng 。",
   "es": "Si se pelearon, los dos tienen la culpa: dos no pelean si uno no quiere."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "sān gè chòu pí jiàng ， dǐng gè zhū gě liàng",
  "nivel": "aprox",
  "literal": "tres zapateros juntos valen un Zhuge Liang",
  "significado": "varias cabezas piensan mejor que una",
  "origen": null,
  "equivalente": "cuatro ojos ven más que dos",
  "ej": {
   "zh": "我们一起想办法吧，三个臭皮匠，顶个诸葛亮。",
   "zhT": "我們一起想辦法吧，三個臭皮匠，頂個諸葛亮。",
   "py": "wǒ men yì qǐ xiǎng bàn fǎ ba ， sān gè chòu pí jiàng ， dǐng gè zhū gě liàng 。",
   "es": "Pensemos juntos una solución: cuatro ojos ven más que dos."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "rén xīn qí ， tài shān yí",
  "nivel": "aprox",
  "literal": "si los corazones están unidos, se mueve el monte Tai",
  "significado": "unidos se logra lo imposible",
  "origen": null,
  "equivalente": "la unión hace la fuerza",
  "ej": {
   "zh": "只要大家一起努力，人心齐，泰山移。",
   "zhT": "只要大家一起努力，人心齊，泰山移。",
   "py": "zhǐ yào dà jiā yì qǐ nǔ lì ， rén xīn qí ， tài shān yí 。",
   "es": "Si todos nos esforzamos juntos, unidos movemos montañas."
  },
  "tema": 3,
  "revision": "pendiente"
 },
 {
  "py": "sài wēng shī mǎ ， yān zhī fēi fú",
  "nivel": "aprox",
  "literal": "el viejo de la frontera perdió su caballo: ¿quién sabe si no es una suerte?",
  "significado": "una desgracia puede traer algo bueno",
  "origen": "Viene de una historia del Huainanzi (capítulo «Renjian xun»): a un anciano de la frontera se le escapa un caballo, y lo que parece una desgracia termina trayéndole algo bueno. El chengyu 塞翁失马 es la primera mitad.",
  "equivalente": "no hay mal que por bien no venga",
  "ej": {
   "zh": "没考上那所大学也没关系，塞翁失马，焉知非福。",
   "zhT": "沒考上那所大學也沒關係，塞翁失馬，焉知非福。",
   "py": "méi kǎo shàng nà suǒ dà xué yě méi guān xi ， sài wēng shī mǎ ， yān zhī fēi fú 。",
   "es": "No pasa nada si no entraste en esa universidad: no hay mal que por bien no venga."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "tiān xià méi yǒu bú sàn de yán xí",
  "nivel": "aprox",
  "literal": "no hay banquete en el mundo que no termine",
  "significado": "todo lo bueno se termina alguna vez",
  "origen": null,
  "equivalente": "todo lo bueno se termina",
  "ej": {
   "zh": "毕业了，大家要分开了，天下没有不散的筵席。",
   "zhT": "畢業了，大家要分開了，天下沒有不散的筵席。",
   "py": "bì yè le ， dà jiā yào fēn kāi le ， tiān xià méi yǒu bú sàn de yán xí 。",
   "es": "Nos recibimos y cada uno se va por su lado: todo lo bueno se termina."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "chē dào shān qián bì yǒu lù",
  "nivel": "aprox",
  "literal": "cuando el carro llega a la montaña, siempre hay un camino",
  "significado": "las dificultades se resuelven cuando llegan",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "别太担心，车到山前必有路。",
   "zhT": "別太擔心，車到山前必有路。",
   "py": "bié tài dān xīn ， chē dào shān qián bì yǒu lù 。",
   "es": "No te preocupes tanto: cuando llegue el momento, va a aparecer la salida."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "chuán dào qiáo tóu zì rán zhí",
  "nivel": "aprox",
  "literal": "cuando el barco llega al puente, se endereza solo",
  "significado": "no hay que preocuparse antes de tiempo",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "问题总会解决的，船到桥头自然直。",
   "zhT": "問題總會解決的，船到橋頭自然直。",
   "py": "wèn tí zǒng huì jiě jué de ， chuán dào qiáo tóu zì rán zhí 。",
   "es": "El problema se va a resolver: las cosas se acomodan solas."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "zhòng guā dé guā ， zhòng dòu dé dòu",
  "nivel": "aprox",
  "literal": "quien siembra melones cosecha melones; quien siembra porotos, porotos",
  "significado": "cada uno recibe lo que hace",
  "origen": null,
  "equivalente": "cada uno cosecha lo que siembra",
  "ej": {
   "zh": "你努力了，就会有好结果，种瓜得瓜，种豆得豆。",
   "zhT": "你努力了，就會有好結果，種瓜得瓜，種豆得豆。",
   "py": "nǐ nǔ lì le ， jiù huì yǒu hǎo jié guǒ ， zhòng guā dé guā ， zhòng dòu dé dòu 。",
   "es": "Si te esforzás, vas a tener buenos resultados: cada uno cosecha lo que siembra."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "hǎo shì bù chū mén ， huài shì chuán qiān lǐ",
  "nivel": "aprox",
  "literal": "lo bueno no sale de la puerta; lo malo viaja mil li",
  "significado": "las malas noticias corren rápido",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "他才迟到了一次，大家就都知道了，好事不出门，坏事传千里。",
   "zhT": "他才遲到了一次，大家就都知道了，好事不出門，壞事傳千里。",
   "py": "tā cái chí dào le yí cì ， dà jiā jiù dōu zhī dào le ， hǎo shì bù chū mén ， huài shì chuán qiān lǐ 。",
   "es": "Llegó tarde una sola vez y ya lo sabe todo el mundo: lo malo corre rápido."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "yì nián zhī jì zài yú chūn",
  "nivel": "aprox",
  "literal": "el plan del año está en la primavera",
  "significado": "hay que empezar bien para que todo salga bien",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "新年开始了，一年之计在于春，我们来做计划吧。",
   "zhT": "新年開始了，一年之計在於春，我們來做計劃吧。",
   "py": "xīn nián kāi shǐ le ， yì nián zhī jì zài yú chūn ， wǒ men lái zuò jì huà ba 。",
   "es": "Empezó el año, y todo se planea al principio: hagamos un plan."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "rén wú yuǎn lǜ ， bì yǒu jìn yōu",
  "nivel": "aprox",
  "literal": "quien no piensa en lo lejano tendrá problemas cercanos",
  "significado": "hay que planear a futuro",
  "origen": "Es de las Analectas (15.12).",
  "equivalente": null,
  "ej": {
   "zh": "存点钱吧，人无远虑，必有近忧。",
   "zhT": "存點錢吧，人無遠慮，必有近憂。",
   "py": "cún diǎn qián ba ， rén wú yuǎn lǜ ， bì yǒu jìn yōu 。",
   "es": "Ahorrá un poco: quien no piensa en el futuro tiene problemas pronto."
  },
  "tema": 4,
  "revision": "pendiente"
 },
 {
  "py": "bìng cóng kǒu rù ， huò cóng kǒu chū",
  "nivel": "aprox",
  "literal": "la enfermedad entra por la boca; la desgracia sale por la boca",
  "significado": "cuidá lo que comés y lo que decís",
  "origen": null,
  "equivalente": "en boca cerrada no entran moscas",
  "ej": {
   "zh": "吃东西要小心，说话也要小心，病从口入，祸从口出。",
   "zhT": "吃東西要小心，說話也要小心，病從口入，禍從口出。",
   "py": "chī dōng xi yào xiǎo xīn ， shuō huà yě yào xiǎo xīn ， bìng cóng kǒu rù ， huò cóng kǒu chū 。",
   "es": "Cuidá lo que comés y lo que decís: la boca trae enfermedades y desgracias."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "yì zhāo bèi shé yǎo ， shí nián pà jǐng shéng",
  "nivel": "aprox",
  "literal": "mordido una vez por una serpiente, diez años con miedo a la soga del pozo",
  "significado": "después de una mala experiencia, uno desconfía de todo",
  "origen": null,
  "equivalente": "gato escaldado del agua fría huye",
  "ej": {
   "zh": "他被骗过一次，现在谁都不相信，一朝被蛇咬，十年怕井绳。",
   "zhT": "他被騙過一次，現在誰都不相信，一朝被蛇咬，十年怕井繩。",
   "py": "tā bèi piàn guò yí cì ， xiàn zài shuí dōu bù xiāng xìn ， yì zhāo bèi shé yǎo ， shí nián pà jǐng shéng 。",
   "es": "Lo estafaron una vez y ahora no confía en nadie: gato escaldado del agua fría huye."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "bú rù hǔ xué ， yān dé hǔ zǐ",
  "nivel": "aprox",
  "literal": "sin entrar en la cueva del tigre, ¿cómo conseguir sus cachorros?",
  "significado": "quien no arriesga no gana",
  "origen": "Viene del Hòu Hànshū (biografía de Ban Chao).",
  "equivalente": "el que no arriesga no gana",
  "ej": {
   "zh": "想成功就要冒险，不入虎穴，焉得虎子。",
   "zhT": "想成功就要冒險，不入虎穴，焉得虎子。",
   "py": "xiǎng chéng gōng jiù yào mào xiǎn ， bú rù hǔ xué ， yān dé hǔ zǐ 。",
   "es": "Para tener éxito hay que arriesgarse: el que no arriesga no gana."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "yù sù zé bù dá",
  "nivel": "aprox",
  "literal": "querer ir rápido hace que no se llegue",
  "significado": "la prisa es mala consejera",
  "origen": "Es de las Analectas (13.17).",
  "equivalente": "vísteme despacio, que tengo prisa",
  "ej": {
   "zh": "慢慢写，别急，欲速则不达。",
   "zhT": "慢慢寫，別急，欲速則不達。",
   "py": "màn màn xiě ， bié jí ， yù sù zé bù dá 。",
   "es": "Escribí despacio, sin apurarte: vísteme despacio, que tengo prisa."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "dāng jú zhě mí ， páng guān zhě qīng",
  "nivel": "aprox",
  "literal": "el que juega se confunde; el que mira ve claro",
  "significado": "desde afuera se ven mejor las cosas",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "你问问朋友的意见吧，当局者迷，旁观者清。",
   "zhT": "你問問朋友的意見吧，當局者迷，旁觀者清。",
   "py": "nǐ wèn wèn péng you de yì jiàn ba ， dāng jú zhě mí ， páng guān zhě qīng 。",
   "es": "Preguntale a un amigo qué opina: desde afuera se ven mejor las cosas."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "xiǎo bù rěn zé luàn dà móu",
  "nivel": "aprox",
  "literal": "no aguantar lo pequeño arruina el gran plan",
  "significado": "la impaciencia en lo chico echa a perder lo importante",
  "origen": "Es de las Analectas (15.27).",
  "equivalente": null,
  "ej": {
   "zh": "先别生气，小不忍则乱大谋。",
   "zhT": "先別生氣，小不忍則亂大謀。",
   "py": "xiān bié shēng qì ， xiǎo bù rěn zé luàn dà móu 。",
   "es": "No te enojes todavía: no aguantar lo pequeño arruina lo importante."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "chī yí qiàn ， zhǎng yí zhì",
  "nivel": "aprox",
  "literal": "caer en una zanja te hace un poco más sabio",
  "significado": "de los errores se aprende",
  "origen": null,
  "equivalente": "de los errores se aprende",
  "ej": {
   "zh": "这次错了没关系，吃一堑，长一智。",
   "zhT": "這次錯了沒關係，吃一塹，長一智。",
   "py": "zhè cì cuò le méi guān xi ， chī yí qiàn ， zhǎng yí zhì 。",
   "es": "No importa que esta vez te hayas equivocado: de los errores se aprende."
  },
  "tema": 5,
  "revision": "pendiente"
 },
 {
  "py": "shuō cáo cāo ， cáo cāo dào",
  "nivel": "aprox",
  "literal": "hablás de Cao Cao y aparece Cao Cao",
  "significado": "hablando del rey de Roma…",
  "origen": null,
  "equivalente": "hablando del rey de Roma, por la puerta asoma",
  "ej": {
   "zh": "我们正在说他，他就来了，真是说曹操，曹操到。",
   "zhT": "我們正在說他，他就來了，真是說曹操，曹操到。",
   "py": "wǒ men zhèng zài shuō tā ， tā jiù lái le ， zhēn shì shuō cáo cāo ， cáo cāo dào 。",
   "es": "Justo estábamos hablando de él y llegó: hablando del rey de Roma, por la puerta asoma."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "jūn zǐ yì yán ， sì mǎ nán zhuī",
  "nivel": "aprox",
  "literal": "la palabra de una persona noble no la alcanzan ni cuatro caballos",
  "significado": "lo prometido se cumple",
  "origen": null,
  "equivalente": "lo prometido es deuda",
  "ej": {
   "zh": "你答应了就要做到，君子一言，驷马难追。",
   "zhT": "你答應了就要做到，君子一言，駟馬難追。",
   "py": "nǐ dā ying le jiù yào zuò dào ， jūn zǐ yì yán ， sì mǎ nán zhuī 。",
   "es": "Si lo prometiste, cumplilo: lo prometido es deuda."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "yǎn jiàn wéi shí ， ěr tīng wéi xū",
  "nivel": "aprox",
  "literal": "lo que ven los ojos es real; lo que oyen los oídos, dudoso",
  "significado": "creé en lo que ves más que en lo que te cuentan",
  "origen": null,
  "equivalente": "ver para creer",
  "ej": {
   "zh": "别相信网上的传言，眼见为实，耳听为虚。",
   "zhT": "別相信網上的傳言，眼見為實，耳聽為虛。",
   "py": "bié xiāng xìn wǎng shàng de chuán yán ， yǎn jiàn wéi shí ， ěr tīng wéi xū 。",
   "es": "No creas los rumores de internet: creé lo que ves, no lo que oís."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "yán bì xìn ， xíng bì guǒ",
  "nivel": "aprox",
  "literal": "lo que se dice, se cumple; lo que se hace, se termina",
  "significado": "ser de palabra y terminar lo que se empieza",
  "origen": "Es de las Analectas (13.20).",
  "equivalente": null,
  "ej": {
   "zh": "他是一个言必信，行必果的人。",
   "zhT": "他是一個言必信，行必果的人。",
   "py": "tā shì yí gè yán bì xìn ， xíng bì guǒ de rén 。",
   "es": "Es una persona que cumple lo que dice y termina lo que empieza."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "xīn yǒu yú ér lì bù zú",
  "nivel": "aprox",
  "literal": "sobran ganas pero falta fuerza",
  "significado": "querer algo y no poder hacerlo",
  "origen": null,
  "equivalente": null,
  "ej": {
   "zh": "我很想帮你，可是心有余而力不足。",
   "zhT": "我很想幫你，可是心有餘而力不足。",
   "py": "wǒ hěn xiǎng bāng nǐ ， kě shì xīn yǒu yú ér lì bù zú 。",
   "es": "Quisiera ayudarte, pero me sobran ganas y me faltan fuerzas."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "qíng rén yǎn lǐ chū xī shī",
  "nivel": "aprox",
  "literal": "en los ojos del enamorado aparece Xi Shi",
  "significado": "el amor hace ver hermoso al otro",
  "origen": null,
  "equivalente": "el amor es ciego",
  "ej": {
   "zh": "他觉得女朋友是世界上最美的人，情人眼里出西施。",
   "zhT": "他覺得女朋友是世界上最美的人，情人眼裡出西施。",
   "py": "tā jué de nǚ péng you shì shì jiè shàng zuì měi de rén ， qíng rén yǎn lǐ chū xī shī 。",
   "es": "Él cree que su novia es la persona más linda del mundo: el amor es ciego."
  },
  "tema": 6,
  "revision": "pendiente"
 },
 {
  "py": "shì shí shèng yú xióng biàn",
  "nivel": "aprox",
  "literal": "los hechos valen más que la elocuencia",
  "significado": "los hechos pesan más que las palabras",
  "origen": null,
  "equivalente": "los hechos hablan por sí solos",
  "ej": {
   "zh": "你不用解释，事实胜于雄辩。",
   "zhT": "你不用解釋，事實勝於雄辯。",
   "py": "nǐ bú yòng jiě shì ， shì shí shèng yú xióng biàn 。",
   "es": "No hace falta que lo expliques: los hechos hablan por sí solos."
  },
  "tema": 6,
  "revision": "pendiente"
 }
];
if (typeof EMBEDDED_MODULE_DATA !== "undefined") EMBEDDED_MODULE_DATA["Clasicos-Refranes"] = [
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "No te apures: todo gran viaje empieza con un paso, y alcanza con aprender un poco cada día.",
  "spanish_cloze": "No te apures: ___, y alcanza con aprender un poco cada día.",
  "spanish_answer": "todo gran viaje empieza con un paso",
  "spanish_alternatives": [
   "un viaje de mil li empieza con un paso",
   "todo empieza con un primer paso"
  ],
  "chinese_simp_full": "别急，千里之行，始于足下，每天学一点就好。",
  "chinese_simp_cloze": "别急，___，每天学一点就好。",
  "chinese_simp_answer": "千里之行，始于足下",
  "chinese_trad_full": "別急，千里之行，始於足下，每天學一點就好。",
  "chinese_trad_cloze": "別急，___，每天學一點就好。",
  "chinese_trad_answer": "千里之行，始於足下",
  "pinyin": "bié jí ， qiān lǐ zhī xíng ， shǐ yú zú xià ， měi tiān xué yì diǎn jiù hǎo 。",
  "id": "refran_01"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "La caligrafía es difícil, pero con constancia, el hierro se vuelve aguja.",
  "spanish_cloze": "La caligrafía es difícil, pero ___.",
  "spanish_answer": "con constancia, el hierro se vuelve aguja",
  "spanish_alternatives": [
   "con esfuerzo todo se logra",
   "la constancia lo logra todo"
  ],
  "chinese_simp_full": "练书法很难，可是只要功夫深，铁杵磨成针。",
  "chinese_simp_cloze": "练书法很难，可是___。",
  "chinese_simp_answer": "只要功夫深，铁杵磨成针",
  "chinese_trad_full": "練書法很難，可是只要功夫深，鐵杵磨成針。",
  "chinese_trad_cloze": "練書法很難，可是___。",
  "chinese_trad_answer": "只要功夫深，鐵杵磨成針",
  "pinyin": "liàn shū fǎ hěn nán ， kě shì zhǐ yào gōng fu shēn ， tiě chǔ mó chéng zhēn 。",
  "id": "refran_02"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Sus problemas no empezaron hoy: el hielo grueso no se forma en un día.",
  "spanish_cloze": "Sus problemas no empezaron hoy: ___.",
  "spanish_answer": "el hielo grueso no se forma en un día",
  "spanish_alternatives": [
   "esto viene de hace mucho",
   "no pasó de un día para el otro"
  ],
  "chinese_simp_full": "他们的问题不是今天才有的，冰冻三尺，非一日之寒。",
  "chinese_simp_cloze": "他们的问题不是今天才有的，___。",
  "chinese_simp_answer": "冰冻三尺，非一日之寒",
  "chinese_trad_full": "他們的問題不是今天才有的，冰凍三尺，非一日之寒。",
  "chinese_trad_cloze": "他們的問題不是今天才有的，___。",
  "chinese_trad_answer": "冰凍三尺，非一日之寒",
  "pinyin": "tā men de wèn tí bú shì jīn tiān cái yǒu de ， bīng dòng sān chǐ ， fēi yí rì zhī hán 。",
  "id": "refran_03"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Seguro que vas a aprender: querer es poder.",
  "spanish_cloze": "Seguro que vas a aprender: ___.",
  "spanish_answer": "querer es poder",
  "spanish_alternatives": [
   "nada es difícil para quien se empeña",
   "con voluntad todo se puede"
  ],
  "chinese_simp_full": "你一定能学会，世上无难事，只怕有心人。",
  "chinese_simp_cloze": "你一定能学会，___。",
  "chinese_simp_answer": "世上无难事，只怕有心人",
  "chinese_trad_full": "你一定能學會，世上無難事，只怕有心人。",
  "chinese_trad_cloze": "你一定能學會，___。",
  "chinese_trad_answer": "世上無難事，只怕有心人",
  "pinyin": "nǐ yí dìng néng xué huì ， shì shàng wú nán shì ， zhǐ pà yǒu xīn rén 。",
  "id": "refran_04"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "No pretendas aprender chino en un mes: Roma no se hizo en un día.",
  "spanish_cloze": "No pretendas aprender chino en un mes: ___.",
  "spanish_answer": "Roma no se hizo en un día",
  "spanish_alternatives": [
   "de un bocado no se engorda",
   "todo lleva su tiempo"
  ],
  "chinese_simp_full": "别想一个月就学会汉语，一口吃不成胖子。",
  "chinese_simp_cloze": "别想一个月就学会汉语，___。",
  "chinese_simp_answer": "一口吃不成胖子",
  "chinese_trad_full": "別想一個月就學會漢語，一口吃不成胖子。",
  "chinese_trad_cloze": "別想一個月就學會漢語，___。",
  "chinese_trad_answer": "一口吃不成胖子",
  "pinyin": "bié xiǎng yí gè yuè jiù xué huì hàn yǔ ， yì kǒu chī bù chéng pàng zi 。",
  "id": "refran_05"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Mi abuelo siempre me dice: de joven esforzate, o de viejo te lamentás.",
  "spanish_cloze": "Mi abuelo siempre me dice: ___.",
  "spanish_answer": "de joven esforzate, o de viejo te lamentás",
  "spanish_alternatives": [
   "hay que aprovechar la juventud"
  ],
  "chinese_simp_full": "爷爷常常提醒我，少壮不努力，老大徒伤悲。",
  "chinese_simp_cloze": "爷爷常常提醒我，___。",
  "chinese_simp_answer": "少壮不努力，老大徒伤悲",
  "chinese_trad_full": "爺爺常常提醒我，少壯不努力，老大徒傷悲。",
  "chinese_trad_cloze": "爺爺常常提醒我，___。",
  "chinese_trad_answer": "少壯不努力，老大徒傷悲",
  "pinyin": "yé ye cháng cháng tí xǐng wǒ ， shào zhuàng bù nǔ lì ， lǎo dà tú shāng bēi 。",
  "id": "refran_06"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Con el chino, ir lento no importa, lo malo es detenerse: alcanza con seguir todos los días.",
  "spanish_cloze": "Con el chino, ___: alcanza con seguir todos los días.",
  "spanish_answer": "ir lento no importa, lo malo es detenerse",
  "spanish_alternatives": [
   "lo importante es no parar"
  ],
  "chinese_simp_full": "学汉语不怕慢，就怕站，每天坚持就好。",
  "chinese_simp_cloze": "学汉语___，每天坚持就好。",
  "chinese_simp_answer": "不怕慢，就怕站",
  "chinese_trad_full": "學漢語不怕慢，就怕站，每天堅持就好。",
  "chinese_trad_cloze": "學漢語___，每天堅持就好。",
  "chinese_trad_answer": "不怕慢，就怕站",
  "pinyin": "xué hàn yǔ bú pà màn ， jiù pà zhàn ， měi tiān jiān chí jiù hǎo 。",
  "id": "refran_07"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "La maestra escribió en el pizarrón: el estudio se recorre con diligencia y esfuerzo.",
  "spanish_cloze": "La maestra escribió en el pizarrón: ___.",
  "spanish_answer": "el estudio se recorre con diligencia y esfuerzo",
  "spanish_alternatives": [
   "estudiar pide esfuerzo constante"
  ],
  "chinese_simp_full": "老师在黑板上写了一句话：书山有路勤为径，学海无涯苦作舟。",
  "chinese_simp_cloze": "老师在黑板上写了一句话：___。",
  "chinese_simp_answer": "书山有路勤为径，学海无涯苦作舟",
  "chinese_trad_full": "老師在黑板上寫了一句話：書山有路勤為徑，學海無涯苦作舟。",
  "chinese_trad_cloze": "老師在黑板上寫了一句話：___。",
  "chinese_trad_answer": "書山有路勤為徑，學海無涯苦作舟",
  "pinyin": "lǎo shī zài hēi bǎn shàng xiě le yí jù huà ： shū shān yǒu lù qín wéi jìng ， xué hǎi wú yá kǔ zuò zhōu 。",
  "id": "refran_08"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Aprendo mucho de mis compañeros: de todos se puede aprender algo.",
  "spanish_cloze": "Aprendo mucho de mis compañeros: ___.",
  "spanish_answer": "de todos se puede aprender algo",
  "spanish_alternatives": [
   "siempre hay alguien de quien aprender"
  ],
  "chinese_simp_full": "我常常向同学学习，三人行，必有我师。",
  "chinese_simp_cloze": "我常常向同学学习，___。",
  "chinese_simp_answer": "三人行，必有我师",
  "chinese_trad_full": "我常常向同學學習，三人行，必有我師。",
  "chinese_trad_cloze": "我常常向同學學習，___。",
  "chinese_trad_answer": "三人行，必有我師",
  "pinyin": "wǒ cháng cháng xiàng tóng xué xué xí ， sān rén xíng ， bì yǒu wǒ shī 。",
  "id": "refran_09"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Mi abuela empezó a aprender computación a los setenta: nunca es tarde para aprender.",
  "spanish_cloze": "Mi abuela empezó a aprender computación a los setenta: ___.",
  "spanish_answer": "nunca es tarde para aprender",
  "spanish_alternatives": [
   "se aprende toda la vida"
  ],
  "chinese_simp_full": "奶奶七十岁开始学电脑，真是活到老，学到老。",
  "chinese_simp_cloze": "奶奶七十岁开始学电脑，真是___。",
  "chinese_simp_answer": "活到老，学到老",
  "chinese_trad_full": "奶奶七十歲開始學電腦，真是活到老，學到老。",
  "chinese_trad_cloze": "奶奶七十歲開始學電腦，真是___。",
  "chinese_trad_answer": "活到老，學到老",
  "pinyin": "nǎi nai qī shí suì kāi shǐ xué diàn nǎo ， zhēn shì huó dào lǎo ， xué dào lǎo 。",
  "id": "refran_10"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Le gusta leer mucho y viajar mucho, y conoce muchos países.",
  "spanish_cloze": "Le gusta ___, y conoce muchos países.",
  "spanish_answer": "leer mucho y viajar mucho",
  "spanish_alternatives": [
   "leer y viajar"
  ],
  "chinese_simp_full": "他喜欢读万卷书，行万里路，去过很多国家。",
  "chinese_simp_cloze": "他喜欢___，去过很多国家。",
  "chinese_simp_answer": "读万卷书，行万里路",
  "chinese_trad_full": "他喜歡讀萬卷書，行萬里路，去過很多國家。",
  "chinese_trad_cloze": "他喜歡___，去過很多國家。",
  "chinese_trad_answer": "讀萬卷書，行萬里路",
  "pinyin": "tā xǐ huan dú wàn juàn shū ， xíng wàn lǐ lù ， qù guò hěn duō guó jiā 。",
  "id": "refran_11"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Si no entendés, preguntá: decí lo que sabés y lo que no.",
  "spanish_cloze": "Si no entendés, preguntá: ___.",
  "spanish_answer": "decí lo que sabés y lo que no",
  "spanish_alternatives": [
   "hay que ser honesto con lo que uno sabe"
  ],
  "chinese_simp_full": "不懂就问，知之为知之，不知为不知。",
  "chinese_simp_cloze": "不懂就问，___。",
  "chinese_simp_answer": "知之为知之，不知为不知",
  "chinese_trad_full": "不懂就問，知之為知之，不知為不知。",
  "chinese_trad_cloze": "不懂就問，___。",
  "chinese_trad_answer": "知之為知之，不知為不知",
  "pinyin": "bù dǒng jiù wèn ， zhī zhī wéi zhī zhī ， bù zhī wéi bù zhī 。",
  "id": "refran_12"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Memorizar palabras no alcanza: estudiar y pensar van juntos.",
  "spanish_cloze": "Memorizar palabras no alcanza: ___.",
  "spanish_answer": "estudiar y pensar van juntos",
  "spanish_alternatives": [
   "hay que estudiar y también reflexionar"
  ],
  "chinese_simp_full": "光背单词不够，学而不思则罔，思而不学则殆。",
  "chinese_simp_cloze": "光背单词不够，___。",
  "chinese_simp_answer": "学而不思则罔，思而不学则殆",
  "chinese_trad_full": "光背單詞不夠，學而不思則罔，思而不學則殆。",
  "chinese_trad_cloze": "光背單詞不夠，___。",
  "chinese_trad_answer": "學而不思則罔，思而不學則殆",
  "pinyin": "guāng bèi dān cí bú gòu ， xué ér bù sī zé wǎng ， sī ér bù xué zé dài 。",
  "id": "refran_13"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Repasá antes del examen: repasando lo viejo se entiende lo nuevo.",
  "spanish_cloze": "Repasá antes del examen: ___.",
  "spanish_answer": "repasando lo viejo se entiende lo nuevo",
  "spanish_alternatives": [
   "repasar ayuda a aprender"
  ],
  "chinese_simp_full": "考试前复习一下吧，温故而知新。",
  "chinese_simp_cloze": "考试前复习一下吧，___。",
  "chinese_simp_answer": "温故而知新",
  "chinese_trad_full": "考試前複習一下吧，溫故而知新。",
  "chinese_trad_cloze": "考試前複習一下吧，___。",
  "chinese_trad_answer": "溫故而知新",
  "pinyin": "kǎo shì qián fù xí yí xià ba ， wēn gù ér zhī xīn 。",
  "id": "refran_14"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "¡La Gran Muralla es hermosísima! Verlo vale más que oírlo cien veces.",
  "spanish_cloze": "¡La Gran Muralla es hermosísima! ___.",
  "spanish_answer": "verlo vale más que oírlo cien veces",
  "spanish_alternatives": [
   "ver para creer"
  ],
  "chinese_simp_full": "长城真漂亮，百闻不如一见！",
  "chinese_simp_cloze": "长城真漂亮，___！",
  "chinese_simp_answer": "百闻不如一见",
  "chinese_trad_full": "長城真漂亮，百聞不如一見！",
  "chinese_trad_cloze": "長城真漂亮，___！",
  "chinese_trad_answer": "百聞不如一見",
  "pinyin": "cháng chéng zhēn piào liang ， bǎi wén bù rú yí jiàn ！",
  "id": "refran_15"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Anotá las palabras nuevas: escribir vale más que la mejor memoria.",
  "spanish_cloze": "Anotá las palabras nuevas: ___.",
  "spanish_answer": "escribir vale más que la mejor memoria",
  "spanish_alternatives": [
   "conviene anotar las cosas"
  ],
  "chinese_simp_full": "把生词写下来吧，好记性不如烂笔头。",
  "chinese_simp_cloze": "把生词写下来吧，___。",
  "chinese_simp_answer": "好记性不如烂笔头",
  "chinese_trad_full": "把生詞寫下來吧，好記性不如爛筆頭。",
  "chinese_trad_cloze": "把生詞寫下來吧，___。",
  "chinese_trad_answer": "好記性不如爛筆頭",
  "pinyin": "bǎ shēng cí xiě xià lái ba ， hǎo jì xìng bù rú làn bǐ tóu 。",
  "id": "refran_16"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Si no te gusta que te traten así, no trates así a los demás: no hagas lo que no querés que te hagan.",
  "spanish_cloze": "Si no te gusta que te traten así, no trates así a los demás: ___.",
  "spanish_answer": "no hagas lo que no querés que te hagan",
  "spanish_alternatives": [
   "no hagas a otros lo que no querés para vos"
  ],
  "chinese_simp_full": "你不喜欢别人这样对你，就别这样对别人，己所不欲，勿施于人。",
  "chinese_simp_cloze": "你不喜欢别人这样对你，就别这样对别人，___。",
  "chinese_simp_answer": "己所不欲，勿施于人",
  "chinese_trad_full": "你不喜歡別人這樣對你，就別這樣對別人，己所不欲，勿施於人。",
  "chinese_trad_cloze": "你不喜歡別人這樣對你，就別這樣對別人，___。",
  "chinese_trad_answer": "己所不欲，勿施於人",
  "pinyin": "nǐ bù xǐ huan bié rén zhè yàng duì nǐ ， jiù bié zhè yàng duì bié rén ， jǐ suǒ bú yù ， wù shī yú rén 。",
  "id": "refran_17"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Cuando me enfermé, me ayudó el vecino: más vale un vecino cerca que un pariente lejos.",
  "spanish_cloze": "Cuando me enfermé, me ayudó el vecino: ___.",
  "spanish_answer": "más vale un vecino cerca que un pariente lejos",
  "spanish_alternatives": [
   "un buen vecino vale más que un pariente lejano"
  ],
  "chinese_simp_full": "我生病的时候，是邻居帮了我，真是远亲不如近邻。",
  "chinese_simp_cloze": "我生病的时候，是邻居帮了我，真是___。",
  "chinese_simp_answer": "远亲不如近邻",
  "chinese_trad_full": "我生病的時候，是鄰居幫了我，真是遠親不如近鄰。",
  "chinese_trad_cloze": "我生病的時候，是鄰居幫了我，真是___。",
  "chinese_trad_answer": "遠親不如近鄰",
  "pinyin": "wǒ shēng bìng de shí hou ， shì lín jū bāng le wǒ ， zhēn shì yuǎn qīn bù rú jìn lín 。",
  "id": "refran_18"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Vivir en otro país no es fácil: lejos de casa, te apoyás en los amigos.",
  "spanish_cloze": "Vivir en otro país no es fácil: ___.",
  "spanish_answer": "lejos de casa, te apoyás en los amigos",
  "spanish_alternatives": [
   "lejos de casa, los amigos son tu familia"
  ],
  "chinese_simp_full": "在国外生活不容易，在家靠父母，出门靠朋友。",
  "chinese_simp_cloze": "在国外生活不容易，___。",
  "chinese_simp_answer": "在家靠父母，出门靠朋友",
  "chinese_trad_full": "在國外生活不容易，在家靠父母，出門靠朋友。",
  "chinese_trad_cloze": "在國外生活不容易，___。",
  "chinese_trad_answer": "在家靠父母，出門靠朋友",
  "pinyin": "zài guó wài shēng huó bù róng yì ， zài jiā kào fù mǔ ， chū mén kào péng you 。",
  "id": "refran_19"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Lo conozco hace tres años y recién ahora sé que es buena persona: el tiempo muestra cómo es cada uno.",
  "spanish_cloze": "Lo conozco hace tres años y recién ahora sé que es buena persona: ___.",
  "spanish_answer": "el tiempo muestra cómo es cada uno",
  "spanish_alternatives": [
   "con el tiempo se conoce a la gente"
  ],
  "chinese_simp_full": "认识他三年了，才知道他是好人，路遥知马力，日久见人心。",
  "chinese_simp_cloze": "认识他三年了，才知道他是好人，___。",
  "chinese_simp_answer": "路遥知马力，日久见人心",
  "chinese_trad_full": "認識他三年了，才知道他是好人，路遙知馬力，日久見人心。",
  "chinese_trad_cloze": "認識他三年了，才知道他是好人，___。",
  "chinese_trad_answer": "路遙知馬力，日久見人心",
  "pinyin": "rèn shi tā sān nián le ， cái zhī dào tā shì hǎo rén ， lù yáo zhī mǎ lì ， rì jiǔ jiàn rén xīn 。",
  "id": "refran_20"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Me vino a visitar un viejo compañero: ¡qué alegría que venga un amigo de lejos!",
  "spanish_cloze": "Me vino a visitar un viejo compañero: ¡___!",
  "spanish_answer": "qué alegría que venga un amigo de lejos",
  "spanish_alternatives": [
   "qué alegría recibir a un amigo"
  ],
  "chinese_simp_full": "老同学来看我，有朋自远方来，不亦乐乎！",
  "chinese_simp_cloze": "老同学来看我，___！",
  "chinese_simp_answer": "有朋自远方来，不亦乐乎",
  "chinese_trad_full": "老同學來看我，有朋自遠方來，不亦樂乎！",
  "chinese_trad_cloze": "老同學來看我，___！",
  "chinese_trad_answer": "有朋自遠方來，不亦樂乎",
  "pinyin": "lǎo tóng xué lái kàn wǒ ， yǒu péng zì yuǎn fāng lái ， bú yì lè hū ！",
  "id": "refran_21"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "No nos vemos seguido, pero nos queremos mucho: la amistad verdadera es simple como el agua.",
  "spanish_cloze": "No nos vemos seguido, pero nos queremos mucho: ___.",
  "spanish_answer": "la amistad verdadera es simple como el agua",
  "spanish_alternatives": [
   "la buena amistad no necesita adornos"
  ],
  "chinese_simp_full": "我们不常见面，可是感情很好，君子之交淡如水。",
  "chinese_simp_cloze": "我们不常见面，可是感情很好，___。",
  "chinese_simp_answer": "君子之交淡如水",
  "chinese_trad_full": "我們不常見面，可是感情很好，君子之交淡如水。",
  "chinese_trad_cloze": "我們不常見面，可是感情很好，___。",
  "chinese_trad_answer": "君子之交淡如水",
  "pinyin": "wǒ men bù cháng jiàn miàn ， kě shì gǎn qíng hěn hǎo ， jūn zǐ zhī jiāo dàn rú shuǐ 。",
  "id": "refran_22"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Si se pelearon, los dos tienen la culpa: dos no pelean si uno no quiere.",
  "spanish_cloze": "Si se pelearon, los dos tienen la culpa: ___.",
  "spanish_answer": "dos no pelean si uno no quiere",
  "spanish_alternatives": [
   "una sola mano no aplaude"
  ],
  "chinese_simp_full": "你们吵架，两个人都有错，一个巴掌拍不响。",
  "chinese_simp_cloze": "你们吵架，两个人都有错，___。",
  "chinese_simp_answer": "一个巴掌拍不响",
  "chinese_trad_full": "你們吵架，兩個人都有錯，一個巴掌拍不響。",
  "chinese_trad_cloze": "你們吵架，兩個人都有錯，___。",
  "chinese_trad_answer": "一個巴掌拍不響",
  "pinyin": "nǐ men chǎo jià ， liǎng gè rén dōu yǒu cuò ， yí gè bā zhang pāi bù xiǎng 。",
  "id": "refran_23"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Pensemos juntos una solución: cuatro ojos ven más que dos.",
  "spanish_cloze": "Pensemos juntos una solución: ___.",
  "spanish_answer": "cuatro ojos ven más que dos",
  "spanish_alternatives": [
   "varias cabezas piensan mejor que una"
  ],
  "chinese_simp_full": "我们一起想办法吧，三个臭皮匠，顶个诸葛亮。",
  "chinese_simp_cloze": "我们一起想办法吧，___。",
  "chinese_simp_answer": "三个臭皮匠，顶个诸葛亮",
  "chinese_trad_full": "我們一起想辦法吧，三個臭皮匠，頂個諸葛亮。",
  "chinese_trad_cloze": "我們一起想辦法吧，___。",
  "chinese_trad_answer": "三個臭皮匠，頂個諸葛亮",
  "pinyin": "wǒ men yì qǐ xiǎng bàn fǎ ba ， sān gè chòu pí jiàng ， dǐng gè zhū gě liàng 。",
  "id": "refran_24"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Si todos nos esforzamos juntos, unidos movemos montañas.",
  "spanish_cloze": "Si todos nos esforzamos juntos, ___.",
  "spanish_answer": "unidos movemos montañas",
  "spanish_alternatives": [
   "la unión hace la fuerza"
  ],
  "chinese_simp_full": "只要大家一起努力，人心齐，泰山移。",
  "chinese_simp_cloze": "只要大家一起努力，___。",
  "chinese_simp_answer": "人心齐，泰山移",
  "chinese_trad_full": "只要大家一起努力，人心齊，泰山移。",
  "chinese_trad_cloze": "只要大家一起努力，___。",
  "chinese_trad_answer": "人心齊，泰山移",
  "pinyin": "zhǐ yào dà jiā yì qǐ nǔ lì ， rén xīn qí ， tài shān yí 。",
  "id": "refran_25"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "No pasa nada si no entraste en esa universidad: no hay mal que por bien no venga.",
  "spanish_cloze": "No pasa nada si no entraste en esa universidad: ___.",
  "spanish_answer": "no hay mal que por bien no venga",
  "spanish_alternatives": [
   "una desgracia puede traer algo bueno"
  ],
  "chinese_simp_full": "没考上那所大学也没关系，塞翁失马，焉知非福。",
  "chinese_simp_cloze": "没考上那所大学也没关系，___。",
  "chinese_simp_answer": "塞翁失马，焉知非福",
  "chinese_trad_full": "沒考上那所大學也沒關係，塞翁失馬，焉知非福。",
  "chinese_trad_cloze": "沒考上那所大學也沒關係，___。",
  "chinese_trad_answer": "塞翁失馬，焉知非福",
  "pinyin": "méi kǎo shàng nà suǒ dà xué yě méi guān xi ， sài wēng shī mǎ ， yān zhī fēi fú 。",
  "id": "refran_26"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Nos recibimos y cada uno se va por su lado: todo lo bueno se termina.",
  "spanish_cloze": "Nos recibimos y cada uno se va por su lado: ___.",
  "spanish_answer": "todo lo bueno se termina",
  "spanish_alternatives": [
   "no hay banquete que no termine"
  ],
  "chinese_simp_full": "毕业了，大家要分开了，天下没有不散的筵席。",
  "chinese_simp_cloze": "毕业了，大家要分开了，___。",
  "chinese_simp_answer": "天下没有不散的筵席",
  "chinese_trad_full": "畢業了，大家要分開了，天下沒有不散的筵席。",
  "chinese_trad_cloze": "畢業了，大家要分開了，___。",
  "chinese_trad_answer": "天下沒有不散的筵席",
  "pinyin": "bì yè le ， dà jiā yào fēn kāi le ， tiān xià méi yǒu bú sàn de yán xí 。",
  "id": "refran_27"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "No te preocupes tanto: cuando llegue el momento, va a aparecer la salida.",
  "spanish_cloze": "No te preocupes tanto: ___.",
  "spanish_answer": "cuando llegue el momento, va a aparecer la salida",
  "spanish_alternatives": [
   "siempre hay una salida"
  ],
  "chinese_simp_full": "别太担心，车到山前必有路。",
  "chinese_simp_cloze": "别太担心，___。",
  "chinese_simp_answer": "车到山前必有路",
  "chinese_trad_full": "別太擔心，車到山前必有路。",
  "chinese_trad_cloze": "別太擔心，___。",
  "chinese_trad_answer": "車到山前必有路",
  "pinyin": "bié tài dān xīn ， chē dào shān qián bì yǒu lù 。",
  "id": "refran_28"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "El problema se va a resolver: las cosas se acomodan solas.",
  "spanish_cloze": "El problema se va a resolver: ___.",
  "spanish_answer": "las cosas se acomodan solas",
  "spanish_alternatives": [
   "todo se arregla a su tiempo"
  ],
  "chinese_simp_full": "问题总会解决的，船到桥头自然直。",
  "chinese_simp_cloze": "问题总会解决的，___。",
  "chinese_simp_answer": "船到桥头自然直",
  "chinese_trad_full": "問題總會解決的，船到橋頭自然直。",
  "chinese_trad_cloze": "問題總會解決的，___。",
  "chinese_trad_answer": "船到橋頭自然直",
  "pinyin": "wèn tí zǒng huì jiě jué de ， chuán dào qiáo tóu zì rán zhí 。",
  "id": "refran_29"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Si te esforzás, vas a tener buenos resultados: cada uno cosecha lo que siembra.",
  "spanish_cloze": "Si te esforzás, vas a tener buenos resultados: ___.",
  "spanish_answer": "cada uno cosecha lo que siembra",
  "spanish_alternatives": [
   "se cosecha lo que se siembra"
  ],
  "chinese_simp_full": "你努力了，就会有好结果，种瓜得瓜，种豆得豆。",
  "chinese_simp_cloze": "你努力了，就会有好结果，___。",
  "chinese_simp_answer": "种瓜得瓜，种豆得豆",
  "chinese_trad_full": "你努力了，就會有好結果，種瓜得瓜，種豆得豆。",
  "chinese_trad_cloze": "你努力了，就會有好結果，___。",
  "chinese_trad_answer": "種瓜得瓜，種豆得豆",
  "pinyin": "nǐ nǔ lì le ， jiù huì yǒu hǎo jié guǒ ， zhòng guā dé guā ， zhòng dòu dé dòu 。",
  "id": "refran_30"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Llegó tarde una sola vez y ya lo sabe todo el mundo: lo malo corre rápido.",
  "spanish_cloze": "Llegó tarde una sola vez y ya lo sabe todo el mundo: ___.",
  "spanish_answer": "lo malo corre rápido",
  "spanish_alternatives": [
   "las malas noticias vuelan"
  ],
  "chinese_simp_full": "他才迟到了一次，大家就都知道了，好事不出门，坏事传千里。",
  "chinese_simp_cloze": "他才迟到了一次，大家就都知道了，___。",
  "chinese_simp_answer": "好事不出门，坏事传千里",
  "chinese_trad_full": "他才遲到了一次，大家就都知道了，好事不出門，壞事傳千里。",
  "chinese_trad_cloze": "他才遲到了一次，大家就都知道了，___。",
  "chinese_trad_answer": "好事不出門，壞事傳千里",
  "pinyin": "tā cái chí dào le yí cì ， dà jiā jiù dōu zhī dào le ， hǎo shì bù chū mén ， huài shì chuán qiān lǐ 。",
  "id": "refran_31"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Empezó el año, y todo se planea al principio: hagamos un plan.",
  "spanish_cloze": "Empezó el año, y ___: hagamos un plan.",
  "spanish_answer": "todo se planea al principio",
  "spanish_alternatives": [
   "hay que empezar bien"
  ],
  "chinese_simp_full": "新年开始了，一年之计在于春，我们来做计划吧。",
  "chinese_simp_cloze": "新年开始了，___，我们来做计划吧。",
  "chinese_simp_answer": "一年之计在于春",
  "chinese_trad_full": "新年開始了，一年之計在於春，我們來做計劃吧。",
  "chinese_trad_cloze": "新年開始了，___，我們來做計劃吧。",
  "chinese_trad_answer": "一年之計在於春",
  "pinyin": "xīn nián kāi shǐ le ， yì nián zhī jì zài yú chūn ， wǒ men lái zuò jì huà ba 。",
  "id": "refran_32"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Ahorrá un poco: quien no piensa en el futuro tiene problemas pronto.",
  "spanish_cloze": "Ahorrá un poco: ___.",
  "spanish_answer": "quien no piensa en el futuro tiene problemas pronto",
  "spanish_alternatives": [
   "hay que planear a futuro"
  ],
  "chinese_simp_full": "存点钱吧，人无远虑，必有近忧。",
  "chinese_simp_cloze": "存点钱吧，___。",
  "chinese_simp_answer": "人无远虑，必有近忧",
  "chinese_trad_full": "存點錢吧，人無遠慮，必有近憂。",
  "chinese_trad_cloze": "存點錢吧，___。",
  "chinese_trad_answer": "人無遠慮，必有近憂",
  "pinyin": "cún diǎn qián ba ， rén wú yuǎn lǜ ， bì yǒu jìn yōu 。",
  "id": "refran_33"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Cuidá lo que comés y lo que decís: la boca trae enfermedades y desgracias.",
  "spanish_cloze": "Cuidá lo que comés y lo que decís: ___.",
  "spanish_answer": "la boca trae enfermedades y desgracias",
  "spanish_alternatives": [
   "en boca cerrada no entran moscas"
  ],
  "chinese_simp_full": "吃东西要小心，说话也要小心，病从口入，祸从口出。",
  "chinese_simp_cloze": "吃东西要小心，说话也要小心，___。",
  "chinese_simp_answer": "病从口入，祸从口出",
  "chinese_trad_full": "吃東西要小心，說話也要小心，病從口入，禍從口出。",
  "chinese_trad_cloze": "吃東西要小心，說話也要小心，___。",
  "chinese_trad_answer": "病從口入，禍從口出",
  "pinyin": "chī dōng xi yào xiǎo xīn ， shuō huà yě yào xiǎo xīn ， bìng cóng kǒu rù ， huò cóng kǒu chū 。",
  "id": "refran_34"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Lo estafaron una vez y ahora no confía en nadie: gato escaldado del agua fría huye.",
  "spanish_cloze": "Lo estafaron una vez y ahora no confía en nadie: ___.",
  "spanish_answer": "gato escaldado del agua fría huye",
  "spanish_alternatives": [
   "después de una mala experiencia, uno desconfía de todo"
  ],
  "chinese_simp_full": "他被骗过一次，现在谁都不相信，一朝被蛇咬，十年怕井绳。",
  "chinese_simp_cloze": "他被骗过一次，现在谁都不相信，___。",
  "chinese_simp_answer": "一朝被蛇咬，十年怕井绳",
  "chinese_trad_full": "他被騙過一次，現在誰都不相信，一朝被蛇咬，十年怕井繩。",
  "chinese_trad_cloze": "他被騙過一次，現在誰都不相信，___。",
  "chinese_trad_answer": "一朝被蛇咬，十年怕井繩",
  "pinyin": "tā bèi piàn guò yí cì ， xiàn zài shuí dōu bù xiāng xìn ， yì zhāo bèi shé yǎo ， shí nián pà jǐng shéng 。",
  "id": "refran_35"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Para tener éxito hay que arriesgarse: el que no arriesga no gana.",
  "spanish_cloze": "Para tener éxito hay que arriesgarse: ___.",
  "spanish_answer": "el que no arriesga no gana",
  "spanish_alternatives": [
   "sin riesgo no hay premio"
  ],
  "chinese_simp_full": "想成功就要冒险，不入虎穴，焉得虎子。",
  "chinese_simp_cloze": "想成功就要冒险，___。",
  "chinese_simp_answer": "不入虎穴，焉得虎子",
  "chinese_trad_full": "想成功就要冒險，不入虎穴，焉得虎子。",
  "chinese_trad_cloze": "想成功就要冒險，___。",
  "chinese_trad_answer": "不入虎穴，焉得虎子",
  "pinyin": "xiǎng chéng gōng jiù yào mào xiǎn ， bú rù hǔ xué ， yān dé hǔ zǐ 。",
  "id": "refran_36"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Escribí despacio, sin apurarte: vísteme despacio, que tengo prisa.",
  "spanish_cloze": "Escribí despacio, sin apurarte: ___.",
  "spanish_answer": "vísteme despacio, que tengo prisa",
  "spanish_alternatives": [
   "la prisa es mala consejera"
  ],
  "chinese_simp_full": "慢慢写，别急，欲速则不达。",
  "chinese_simp_cloze": "慢慢写，别急，___。",
  "chinese_simp_answer": "欲速则不达",
  "chinese_trad_full": "慢慢寫，別急，欲速則不達。",
  "chinese_trad_cloze": "慢慢寫，別急，___。",
  "chinese_trad_answer": "欲速則不達",
  "pinyin": "màn màn xiě ， bié jí ， yù sù zé bù dá 。",
  "id": "refran_37"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Preguntale a un amigo qué opina: desde afuera se ven mejor las cosas.",
  "spanish_cloze": "Preguntale a un amigo qué opina: ___.",
  "spanish_answer": "desde afuera se ven mejor las cosas",
  "spanish_alternatives": [
   "el que mira de afuera ve más claro"
  ],
  "chinese_simp_full": "你问问朋友的意见吧，当局者迷，旁观者清。",
  "chinese_simp_cloze": "你问问朋友的意见吧，___。",
  "chinese_simp_answer": "当局者迷，旁观者清",
  "chinese_trad_full": "你問問朋友的意見吧，當局者迷，旁觀者清。",
  "chinese_trad_cloze": "你問問朋友的意見吧，___。",
  "chinese_trad_answer": "當局者迷，旁觀者清",
  "pinyin": "nǐ wèn wèn péng you de yì jiàn ba ， dāng jú zhě mí ， páng guān zhě qīng 。",
  "id": "refran_38"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "No te enojes todavía: no aguantar lo pequeño arruina lo importante.",
  "spanish_cloze": "No te enojes todavía: ___.",
  "spanish_answer": "no aguantar lo pequeño arruina lo importante",
  "spanish_alternatives": [
   "la impaciencia arruina los planes"
  ],
  "chinese_simp_full": "先别生气，小不忍则乱大谋。",
  "chinese_simp_cloze": "先别生气，___。",
  "chinese_simp_answer": "小不忍则乱大谋",
  "chinese_trad_full": "先別生氣，小不忍則亂大謀。",
  "chinese_trad_cloze": "先別生氣，___。",
  "chinese_trad_answer": "小不忍則亂大謀",
  "pinyin": "xiān bié shēng qì ， xiǎo bù rěn zé luàn dà móu 。",
  "id": "refran_39"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "No importa que esta vez te hayas equivocado: de los errores se aprende.",
  "spanish_cloze": "No importa que esta vez te hayas equivocado: ___.",
  "spanish_answer": "de los errores se aprende",
  "spanish_alternatives": [
   "los errores enseñan"
  ],
  "chinese_simp_full": "这次错了没关系，吃一堑，长一智。",
  "chinese_simp_cloze": "这次错了没关系，___。",
  "chinese_simp_answer": "吃一堑，长一智",
  "chinese_trad_full": "這次錯了沒關係，吃一塹，長一智。",
  "chinese_trad_cloze": "這次錯了沒關係，___。",
  "chinese_trad_answer": "吃一塹，長一智",
  "pinyin": "zhè cì cuò le méi guān xi ， chī yí qiàn ， zhǎng yí zhì 。",
  "id": "refran_40"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Justo estábamos hablando de él y llegó: hablando del rey de Roma, por la puerta asoma.",
  "spanish_cloze": "Justo estábamos hablando de él y llegó: ___.",
  "spanish_answer": "hablando del rey de Roma, por la puerta asoma",
  "spanish_alternatives": [
   "hablando del rey de Roma"
  ],
  "chinese_simp_full": "我们正在说他，他就来了，真是说曹操，曹操到。",
  "chinese_simp_cloze": "我们正在说他，他就来了，真是___。",
  "chinese_simp_answer": "说曹操，曹操到",
  "chinese_trad_full": "我們正在說他，他就來了，真是說曹操，曹操到。",
  "chinese_trad_cloze": "我們正在說他，他就來了，真是___。",
  "chinese_trad_answer": "說曹操，曹操到",
  "pinyin": "wǒ men zhèng zài shuō tā ， tā jiù lái le ， zhēn shì shuō cáo cāo ， cáo cāo dào 。",
  "id": "refran_41"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Si lo prometiste, cumplilo: lo prometido es deuda.",
  "spanish_cloze": "Si lo prometiste, cumplilo: ___.",
  "spanish_answer": "lo prometido es deuda",
  "spanish_alternatives": [
   "la palabra dada se cumple"
  ],
  "chinese_simp_full": "你答应了就要做到，君子一言，驷马难追。",
  "chinese_simp_cloze": "你答应了就要做到，___。",
  "chinese_simp_answer": "君子一言，驷马难追",
  "chinese_trad_full": "你答應了就要做到，君子一言，駟馬難追。",
  "chinese_trad_cloze": "你答應了就要做到，___。",
  "chinese_trad_answer": "君子一言，駟馬難追",
  "pinyin": "nǐ dā ying le jiù yào zuò dào ， jūn zǐ yì yán ， sì mǎ nán zhuī 。",
  "id": "refran_42"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "No creas los rumores de internet: creé lo que ves, no lo que oís.",
  "spanish_cloze": "No creas los rumores de internet: ___.",
  "spanish_answer": "creé lo que ves, no lo que oís",
  "spanish_alternatives": [
   "ver para creer"
  ],
  "chinese_simp_full": "别相信网上的传言，眼见为实，耳听为虚。",
  "chinese_simp_cloze": "别相信网上的传言，___。",
  "chinese_simp_answer": "眼见为实，耳听为虚",
  "chinese_trad_full": "別相信網上的傳言，眼見為實，耳聽為虛。",
  "chinese_trad_cloze": "別相信網上的傳言，___。",
  "chinese_trad_answer": "眼見為實，耳聽為虛",
  "pinyin": "bié xiāng xìn wǎng shàng de chuán yán ， yǎn jiàn wéi shí ， ěr tīng wéi xū 。",
  "id": "refran_43"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Es una persona que cumple lo que dice y termina lo que empieza.",
  "spanish_cloze": "Es una persona que ___.",
  "spanish_answer": "cumple lo que dice y termina lo que empieza",
  "spanish_alternatives": [
   "es de palabra"
  ],
  "chinese_simp_full": "他是一个言必信，行必果的人。",
  "chinese_simp_cloze": "他是一个___的人。",
  "chinese_simp_answer": "言必信，行必果",
  "chinese_trad_full": "他是一個言必信，行必果的人。",
  "chinese_trad_cloze": "他是一個___的人。",
  "chinese_trad_answer": "言必信，行必果",
  "pinyin": "tā shì yí gè yán bì xìn ， xíng bì guǒ de rén 。",
  "id": "refran_44"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Quisiera ayudarte, pero me sobran ganas y me faltan fuerzas.",
  "spanish_cloze": "Quisiera ayudarte, pero ___.",
  "spanish_answer": "me sobran ganas y me faltan fuerzas",
  "spanish_alternatives": [
   "quiero pero no puedo"
  ],
  "chinese_simp_full": "我很想帮你，可是心有余而力不足。",
  "chinese_simp_cloze": "我很想帮你，可是___。",
  "chinese_simp_answer": "心有余而力不足",
  "chinese_trad_full": "我很想幫你，可是心有餘而力不足。",
  "chinese_trad_cloze": "我很想幫你，可是___。",
  "chinese_trad_answer": "心有餘而力不足",
  "pinyin": "wǒ hěn xiǎng bāng nǐ ， kě shì xīn yǒu yú ér lì bù zú 。",
  "id": "refran_45"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "Él cree que su novia es la persona más linda del mundo: el amor es ciego.",
  "spanish_cloze": "Él cree que su novia es la persona más linda del mundo: ___.",
  "spanish_answer": "el amor es ciego",
  "spanish_alternatives": [
   "en los ojos del enamorado aparece Xi Shi"
  ],
  "chinese_simp_full": "他觉得女朋友是世界上最美的人，情人眼里出西施。",
  "chinese_simp_cloze": "他觉得女朋友是世界上最美的人，___。",
  "chinese_simp_answer": "情人眼里出西施",
  "chinese_trad_full": "他覺得女朋友是世界上最美的人，情人眼裡出西施。",
  "chinese_trad_cloze": "他覺得女朋友是世界上最美的人，___。",
  "chinese_trad_answer": "情人眼裡出西施",
  "pinyin": "tā jué de nǚ péng you shì shì jiè shàng zuì měi de rén ， qíng rén yǎn lǐ chū xī shī 。",
  "id": "refran_46"
 },
 {
  "level": 0,
  "module": "Clasicos-Refranes",
  "spanish_full": "No hace falta que lo expliques: los hechos hablan por sí solos.",
  "spanish_cloze": "No hace falta que lo expliques: ___.",
  "spanish_answer": "los hechos hablan por sí solos",
  "spanish_alternatives": [
   "los hechos valen más que las palabras"
  ],
  "chinese_simp_full": "你不用解释，事实胜于雄辩。",
  "chinese_simp_cloze": "你不用解释，___。",
  "chinese_simp_answer": "事实胜于雄辩",
  "chinese_trad_full": "你不用解釋，事實勝於雄辯。",
  "chinese_trad_cloze": "你不用解釋，___。",
  "chinese_trad_answer": "事實勝於雄辯",
  "pinyin": "nǐ bú yòng jiě shì ， shì shí shèng yú xióng biàn 。",
  "id": "refran_47"
 }
];
})();
