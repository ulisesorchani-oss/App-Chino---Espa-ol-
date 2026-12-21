# 成语 Chengyu · hoja de revisión

GENERADA por `tools/build-chengyu.js` (no editar a mano, salvo el bloque «Constancia de revisión», que se conserva al regenerar).

Una fila por entrada. **Todo el chino, el pinyin, las frases de ejemplo y sus traducciones están `pendiente`** de revisión: nada es `revisado` ni `nativo`. Una etiqueta distinta solo se escribe si la constancia de abajo registra quién y cuándo (regla 4 de «Después de editar» en el `README.md`).

## Constancia de revisión

<!-- constancia: se completa a mano; build-chengyu.js lo conserva tal cual -->
| Fecha | Quién | Qué se revisó | Resultado |
|---|---|---|---|
| — | — | — | — |
<!-- /constancia -->

## Cómo se armó

- **Alcance:** solo chengyu de 4 caracteres (60), agrupados por **tema**: el lector muestra un bloque por tema, en el orden de la sección «Temas del lector». Los 谚语 quedan para una etapa posterior.
- **Orden y ids:** dentro de cada tema, el orden de esta hoja es el del lector. Cada chengyu tiene un `id` fijo (`chengyu_NN`, columna `#`) que **no cambia con el tema**; la práctica de Hoy y el quiz salen siempre en orden de id.
- **Nivel:** sale de `data/hsk7.json`, `hsk8.json` y `hsk9.json` (`HSK 7`, `HSK 8`, `HSK 9`). Si el chengyu no está en esa lista, `aprox` («nivel aproximado», visible en la ficha). El validador no deja que el nivel difiera de esos archivos.
- **Tradicional:** OpenCC `s2tw`, del chengyu y de la frase de ejemplo (el validador lo repite).
- **Pinyin:** `pinyinFor(texto, 'hsk')` (la convención del lector: una sílaba por carácter, con el cambio de tono de 一 y 不). Donde difiere de la forma de diccionario se anota al lado (columna «Forma de diccionario»). Ningún pinyin está corregido a mano: `pinyinFor` ya lee bien 地 y 得 de partícula, 著 y 血 de 一针见血 (sección «Pinyin corregido a mano»).
- **Hoy (práctica de huecos):** en chino el hueco es el chengyu entero dentro de la frase de ejemplo; en español, el fragmento de la frase que lo traduce (`hueco_es`), con sus alternativas. El equivalente en español entra como alternativa solo cuando encaja en esa frase.
- **Escrito por nosotros (a revisar):** las frases de ejemplo y su traducción, el «literal» de cada ficha, los títulos de los temas (sección «Temas del lector»), la presentación y los textos de la ficha. `origen` solo está donde se pudo dar con seguridad; lo que hay que confirmar está en la sección «Origen: a confirmar».

## Temas del lector

Un bloque por tema, en este orden. **El chino de los títulos es nuestro y está `pendiente` de revisión.** El título que ve el alumno es «emoji 中文 · español» (en tradicional con 繁).

| Tema | Título en el lector (simp.) | Título (trad.) | Chengyu, en el orden del lector | Revisión |
|---|---|---|---|---|
| 1 | 🌿 人生与命运 · La vida y el destino | 🌿 人生與命運 · La vida y el destino | 左右为难 · 塞翁失马 · 顺其自然 · 雪上加霜 · 力不从心 · 如愿以偿 · 一帆风顺 · 相依为命 · 化险为夷 · 走投无路 | pendiente |
| 2 | 😮 惊讶与情感 · Sorpresas y emociones | 😮 驚訝與情感 · Sorpresas y emociones | 一见钟情 · 大惊小怪 · 不翼而飞 · 迫不及待 · 依依不舍 · 目瞪口呆 · 喜出望外 · 哭笑不得 · 恼羞成怒 | pendiente |
| 3 | 🤔 学习与努力 · Aprender y esforzarse | 🤔 學習與努力 · Aprender y esforzarse | 三心二意 · 囫囵吞枣 · 废寝忘食 · 全心全意 · 轻而易举 · 星火燎原 · 持之以恒 · 举一反三 · 精益求精 · 愚公移山 | pendiente |
| 4 | ⚠️ 警示 · Advertencias | ⚠️ 警示 · Advertencias | 自作自受 · 缘木求鱼 · 亦步亦趋 · 对牛弹琴 · 小心翼翼 · 守株待兔 · 刻舟求剑 · 画蛇添足 · 亡羊补牢 | pendiente |
| 5 | 🗣️ 说话与看法 · Hablar y opinar | 🗣️ 說話與看法 · Hablar y opinar | 开门见山 · 胡说八道 · 一针见血 · 不以为然 · 理直气壮 · 一本正经 · 自相矛盾 · 异口同声 · 众所周知 · 滔滔不绝 | pendiente |
| 6 | 👀 描写人与事 · Describir personas y cosas | 👀 描寫人與事 · Describir personas y cosas | 人山人海 · 独一无二 · 与众不同 · 彬彬有礼 · 沉鱼落雁 · 乱七八糟 · 成千上万 · 狼吞虎咽 · 鹤立鸡群 · 津津有味 · 络绎不绝 · 风和日丽 | pendiente |

## Tema 1 · 🌿 人生与命运 · La vida y el destino — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 31 | 左右为难 / 左右為難 | zuǒ yòu wéi nán | = | aprox (no está en HSK 7-9) | difícil por la izquierda y difícil por la derecha | estar en un dilema, sin poder elegir sin perder algo | — | estar entre la espada y la pared | pendiente |
| 21 | 塞翁失马 / 塞翁失馬 | sài wēng shī mǎ | = | aprox (no está en HSK 7-9) | el viejo de la frontera pierde un caballo | un revés puede ocultar un beneficio (la frase sigue 焉知非福) | Viene de una historia del Huainanzi (capítulo «Renjian xun»): a un anciano de la frontera se le escapa un caballo, y lo que parece una desgracia termina trayéndole algo bueno. | no hay mal que por bien no venga | pendiente |
| 18 | 顺其自然 / 順其自然 | shùn qí zì rán | = | HSK 9 | seguir su propia naturaleza | no forzar nada y aceptar cómo se dan las cosas | — | — | pendiente |
| 28 | 雪上加霜 / 雪上加霜 | xuě shàng jiā shuāng | = | HSK 9 | escarcha sobre la nieve | agravar una mala situación con un problema más | — | sobre llovido, mojado | pendiente |
| 11 | 力不从心 / 力不從心 | lì bù cóng xīn | = | HSK 8 | la fuerza no sigue al deseo | querer hacer algo y no tener la capacidad para lograrlo | — | — | pendiente |
| 15 | 如愿以偿 / 如願以償 | rú yuàn yǐ cháng | = | HSK 8 | conforme al deseo, quedar compensado | conseguir por fin lo que se anhelaba | — | — | pendiente |
| 32 | 一帆风顺 / 一帆風順 | yì fān fēng shùn | yī fān fēng shùn | HSK 9 | una vela y viento favorable | que todo marche sin tropiezos | — | viento en popa | pendiente |
| 33 | 相依为命 / 相依為命 | xiāng yī wéi mìng | = | HSK 9 | depender el uno del otro para vivir | vivir dos personas apoyándose del todo una en la otra | — | — | pendiente |
| 34 | 化险为夷 / 化險為夷 | huà xiǎn wéi yí | = | HSK 7 | convertir el peligro en terreno llano | salir bien de una situación peligrosa | — | — | pendiente |
| 35 | 走投无路 / 走投無路 | zǒu tóu wú lù | = | HSK 9 | caminar y no tener camino | quedarse sin salida y sin ninguna opción | — | estar contra las cuerdas | pendiente |

## Tema 1 · 🌿 人生与命运 · La vida y el destino — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 31 | 两份工作都很好，他不知道选哪一份，真是左右为难。 / 兩份工作都很好，他不知道選哪一份，真是左右為難。 | liǎng fèn gōng zuò dōu hěn hǎo ， tā bù zhī dào xuǎn nǎ yí fèn ， zhēn shì zuǒ yòu wéi nán 。 | Los dos empleos eran buenos y no sabía cuál elegir: estaba en un dilema. | estaba en un dilema | estaba entre la espada y la pared · no sabía qué hacer | pendiente |
| 21 | 他丢了工作，却找到了更好的，真是塞翁失马。 / 他丟了工作，卻找到了更好的，真是塞翁失馬。 | tā diū le gōng zuò ， què zhǎo dào le gèng hǎo de ， zhēn shì sài wēng shī mǎ 。 | Perdió el empleo, pero encontró uno mejor: un mal trae un bien. | un mal trae un bien | no hay mal que por bien no venga · a veces el mal trae algo bueno | pendiente |
| 18 | 别担心，一切顺其自然吧。 / 別擔心，一切順其自然吧。 | bié dān xīn ， yí qiè shùn qí zì rán ba 。 | No te preocupes, dejá que todo fluya. | dejá que todo fluya | dejá que todo siga su curso · dejá que las cosas sigan su curso | pendiente |
| 28 | 他刚失恋，又生了病，真是雪上加霜。 / 他剛失戀，又生了病，真是雪上加霜。 | tā gāng shī liàn ， yòu shēng le bìng ， zhēn shì xuě shàng jiā shuāng 。 | Acababa de terminar con su pareja y se enfermó: una desgracia sobre otra. | una desgracia sobre otra | sobre llovido, mojado · para colmo de males | pendiente |
| 11 | 年纪大了，有很多事想做，却力不从心。 / 年紀大了，有很多事想做，卻力不從心。 | nián jì dà le ， yǒu hěn duō shì xiǎng zuò ， què lì bù cóng xīn 。 | Con la edad, hay muchas cosas que uno quiere hacer, pero las fuerzas no alcanzan. | las fuerzas no alcanzan | no le dan las fuerzas · no puede con ello | pendiente |
| 15 | 经过三年努力，他终于如愿以偿，考上了大学。 / 經過三年努力，他終於如願以償，考上了大學。 | jīng guò sān nián nǔ lì ， tā zhōng yú rú yuàn yǐ cháng ， kǎo shàng le dà xué 。 | Tras tres años de esfuerzo, por fin vio cumplido su deseo y entró a la universidad. | vio cumplido su deseo | se le cumplió el deseo · logró lo que quería | pendiente |
| 32 | 祝你们的新生意一帆风顺！ / 祝你們的新生意一帆風順！ | zhù nǐ men de xīn shēng yì yì fān fēng shùn ！ | ¡Que el nuevo negocio les vaya viento en popa! | viento en popa | sin ningún tropiezo · sobre ruedas | pendiente |
| 33 | 奶奶和孙子相依为命，生活很不容易。 / 奶奶和孫子相依為命，生活很不容易。 | nǎi nai hé sūn zi xiāng yī wéi mìng ， shēng huó hěn bù róng yì 。 | La abuela y su nieto dependen el uno del otro, y la vida no es fácil. | dependen el uno del otro | se tienen solo el uno al otro · viven el uno para el otro | pendiente |
| 34 | 他们遇到了危险，但最后化险为夷。 / 他們遇到了危險，但最後化險為夷。 | tā men yù dào le wēi xiǎn ， dàn zuì hòu huà xiǎn wéi yí 。 | Se vieron en peligro, pero al final salieron airosos. | salieron airosos | salieron bien parados · lo superaron sin daño | pendiente |
| 35 | 公司破产后，他走投无路，只好回老家。 / 公司破產後，他走投無路，只好回老家。 | gōng sī pò chǎn hòu ， tā zǒu tóu wú lù ， zhǐ hǎo huí lǎo jiā 。 | Tras la quiebra de la empresa, se quedó sin salida y tuvo que volver a su pueblo. | se quedó sin salida | no tenía adónde ir · quedó contra las cuerdas | pendiente |

## Tema 2 · 😮 惊讶与情感 · Sorpresas y emociones — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 36 | 一见钟情 / 一見鍾情 | yí jiàn zhōng qíng | yī jiàn zhōng qíng | aprox (no está en HSK 7-9) | verse una vez y enamorarse | enamorarse de alguien nada más verlo | — | amor a primera vista | pendiente |
| 04 | 大惊小怪 / 大驚小怪 | dà jīng xiǎo guài | = | HSK 7 | sobresaltarse mucho, extrañarse por poco | alarmarse o exagerar por algo sin importancia | — | hacer una tormenta en un vaso de agua | pendiente |
| 08 | 不翼而飞 / 不翼而飛 | bú yì ér fēi | bù yì ér fēi | HSK 7 | no tener alas y volar | esfumarse de repente, sin saber cómo | — | se lo tragó la tierra | pendiente |
| 12 | 迫不及待 / 迫不及待 | pò bù jí dài | = | HSK 8 | apremiado, no alcanza a esperar | estar tan ansioso que no se soporta la espera | — | — | pendiente |
| 19 | 依依不舍 / 依依不捨 | yī yī bù shě | = | HSK 9 | apegado, apegado, sin poder soltar | sentir pena al despedirse y querer quedarse | — | — | pendiente |
| 37 | 目瞪口呆 / 目瞪口呆 | mù dèng kǒu dāi | = | HSK 8 | ojos fijos y boca abierta | quedarse pasmado de asombro | — | quedarse con la boca abierta | pendiente |
| 38 | 喜出望外 / 喜出望外 | xǐ chū wàng wài | = | HSK 9 | la alegría sale más allá de lo esperado | alegrarse al recibir algo mejor de lo que se esperaba | — | — | pendiente |
| 39 | 哭笑不得 / 哭笑不得 | kū xiào bù dé | = | HSK 8 | no poder ni llorar ni reír | no saber si reír o llorar ante algo absurdo | — | no saber si reír o llorar | pendiente |
| 40 | 恼羞成怒 / 惱羞成怒 | nǎo xiū chéng nù | = | HSK 8 | la vergüenza se vuelve rabia | enfurecerse de pura vergüenza al ser descubierto en una falta | — | — | pendiente |

## Tema 2 · 😮 惊讶与情感 · Sorpresas y emociones — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 36 | 他们在朋友的婚礼上一见钟情。 / 他們在朋友的婚禮上一見鍾情。 | tā men zài péng you de hūn lǐ shàng yí jiàn zhōng qíng 。 | Se enamoraron a primera vista en la boda de un amigo. | se enamoraron a primera vista | fue amor a primera vista · se enamoraron nada más verse | pendiente |
| 04 | 不过是一只小虫，没必要大惊小怪。 / 不過是一隻小蟲，沒必要大驚小怪。 | bú guò shì yì zhī xiǎo chóng ， méi bì yào dà jīng xiǎo guài 。 | Es solo un bichito, no es para tanto. | no es para tanto | no hay que exagerar · es una exageración | pendiente |
| 08 | 我放在桌上的钱包不翼而飞了！ / 我放在桌上的錢包不翼而飛了！ | wǒ fàng zài zhuō shàng de qián bāo bú yì ér fēi le ！ | ¡La billetera que dejé en la mesa desapareció sin dejar rastro! | desapareció sin dejar rastro | se la tragó la tierra · se esfumó | pendiente |
| 12 | 他迫不及待地打开了礼物。 / 他迫不及待地打開了禮物。 | tā pò bù jí dài de dǎ kāi le lǐ wù 。 | No pudo esperar y abrió el regalo enseguida. | no pudo esperar | no aguantó · impaciente | pendiente |
| 19 | 临走时，她依依不舍地望着老同学。 / 臨走時，她依依不捨地望著老同學。 | lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。 | Al irse, miró a sus viejos compañeros sin querer separarse. | sin querer separarse | sin ganas de irse · con pena de despedirse | pendiente |
| 37 | 看到那么多礼物，孩子们都目瞪口呆。 / 看到那麼多禮物，孩子們都目瞪口呆。 | kàn dào nà me duō lǐ wù ， hái zi men dōu mù dèng kǒu dāi 。 | Al ver tantos regalos, los niños se quedaron con la boca abierta. | con la boca abierta | pasmados · boquiabiertos | pendiente |
| 38 | 收到录取通知书，她喜出望外。 / 收到錄取通知書，她喜出望外。 | shōu dào lù qǔ tōng zhī shū ， tā xǐ chū wàng wài 。 | Al recibir la carta de admisión, se llevó una alegría inesperada. | una alegría inesperada | una alegría desbordante · una sorpresa enorme y feliz | pendiente |
| 39 | 妹妹把盐当成糖放进了咖啡里，大家都哭笑不得。 / 妹妹把鹽當成糖放進了咖啡裡，大家都哭笑不得。 | mèi mei bǎ yán dàng chéng táng fàng jìn le kā fēi lǐ ， dà jiā dōu kū xiào bù dé 。 | La hermana menor puso sal en el café creyendo que era azúcar, y nadie sabía si reír o llorar. | si reír o llorar | si había que reír o llorar · si reírse o llorar | pendiente |
| 40 | 被大家发现了错误，他恼羞成怒，大声吵了起来。 / 被大家發現了錯誤，他惱羞成怒，大聲吵了起來。 | bèi dà jiā fā xiàn le cuò wù ， tā nǎo xiū chéng nù ， dà shēng chǎo le qǐ lái 。 | Cuando todos notaron su error, se enfureció de pura vergüenza y empezó a gritar. | se enfureció de pura vergüenza | se enojó por la vergüenza · montó en cólera de vergüenza | pendiente |

## Tema 3 · 🤔 学习与努力 · Aprender y esforzarse — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 41 | 三心二意 / 三心二意 | sān xīn èr yì | = | aprox (no está en HSK 7-9) | tres corazones y dos ideas | no tener la mente puesta en una sola cosa; ser indeciso o poco constante | — | — | pendiente |
| 24 | 囫囵吞枣 / 囫圇吞棗 | hú lún tūn zǎo | = | aprox (no está en HSK 7-9) | tragar el dátil entero | asimilar algo de golpe, sin analizarlo ni comprenderlo | — (sin origen en la ficha: ver «Origen: a confirmar») | — | pendiente |
| 07 | 废寝忘食 / 廢寢忘食 | fèi qǐn wàng shí | = | HSK 7 | dejar el dormir, olvidar el comer | entregarse a algo hasta descuidar el sueño y la comida | — | — | pendiente |
| 14 | 全心全意 / 全心全意 | quán xīn quán yì | = | HSK 8 | todo el corazón, toda la intención | con dedicación completa y sincera | — | — | pendiente |
| 13 | 轻而易举 / 輕而易舉 | qīng ér yì jǔ | = | HSK 8 | ligero y fácil de levantar | que se logra sin esfuerzo | — | pan comido | pendiente |
| 26 | 星火燎原 / 星火燎原 | xīng huǒ liáo yuán | = | aprox (no está en HSK 7-9) | una chispa quema la llanura | un comienzo pequeño que termina volviéndose enorme | La imagen del fuego que se extiende por la llanura viene del Shangshu (capítulo «Pangeng»). | — | pendiente |
| 42 | 持之以恒 / 持之以恆 | chí zhī yǐ héng | = | HSK 7 | sostenerlo con constancia | perseverar con constancia hasta lograrlo | — | — | pendiente |
| 43 | 举一反三 / 舉一反三 | jǔ yī fǎn sān | = | HSK 8 | levantar una y volver con tres | deducir varias cosas a partir de una sola | Viene de los Analectas (Lunyu, capítulo «Shu er»): Confucio dice que, si al mostrarle una esquina el alumno no deduce las otras tres, no repite la lección. | a partir de una cosa, entender muchas | pendiente |
| 44 | 精益求精 / 精益求精 | jīng yì qiú jīng | = | HSK 8 | lo bueno, buscar lo mejor | esforzarse por perfeccionar lo que ya está bien | — | — | pendiente |
| 45 | 愚公移山 / 愚公移山 | yú gōng yí shān | = | HSK 9 | el viejo necio mueve la montaña | con perseverancia se logra lo que parece imposible | Viene del Liezi (capítulo «Tang wen»): un anciano quiere allanar dos montañas que le tapan la casa y dice que sus hijos y nietos seguirán la tarea; conmovidos por su constancia, los dioses terminan por mover las montañas. | — | pendiente |

## Tema 3 · 🤔 学习与努力 · Aprender y esforzarse — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 41 | 他做事三心二意，所以什么都做不好。 / 他做事三心二意，所以什麼都做不好。 | tā zuò shì sān xīn èr yì ， suǒ yǐ shén me dōu zuò bù hǎo 。 | Trabaja sin poner el corazón en nada, y por eso nada le sale bien. | sin poner el corazón | con la cabeza en otra parte · con poca convicción | pendiente |
| 24 | 学习不能囫囵吞枣，要弄懂内容。 / 學習不能囫圇吞棗，要弄懂內容。 | xué xí bù néng hú lún tūn zǎo ， yào nòng dǒng nèi róng 。 | Al estudiar no hay que tragar sin masticar: hay que entender el contenido. | tragar sin masticar | aprender sin entender · estudiar de memoria | pendiente |
| 07 | 为了准备考试，他废寝忘食地复习。 / 為了準備考試，他廢寢忘食地複習。 | wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。 | Para preparar el examen, estudia olvidándose de comer y dormir. | olvidándose de comer y dormir | sin comer ni dormir · olvidándose de comer y de dormir | pendiente |
| 14 | 她全心全意地爱着自己的家人。 / 她全心全意地愛著自己的家人。 | tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。 | Ama a su familia de todo corazón. | de todo corazón | con todo su corazón · con entrega total | pendiente |
| 13 | 对她来说，赢得这场比赛轻而易举。 / 對她來說，贏得這場比賽輕而易舉。 | duì tā lái shuō ， yíng dé zhè chǎng bǐ sài qīng ér yì jǔ 。 | Para ella, ganar este partido fue facilísimo. | facilísimo | pan comido · muy fácil | pendiente |
| 26 | 这个小小的环保活动后来星火燎原，传遍了全国。 / 這個小小的環保活動後來星火燎原，傳遍了全國。 | zhè ge xiǎo xiǎo de huán bǎo huó dòng hòu lái xīng huǒ liáo yuán ， chuán biàn le quán guó 。 | Esta pequeña campaña ambiental se fue extendiendo hasta llegar a todo el país. | se fue extendiendo | se propagó · creció como un incendio | pendiente |
| 42 | 学外语只要持之以恒，一定会进步。 / 學外語只要持之以恆，一定會進步。 | xué wài yǔ zhǐ yào chí zhī yǐ héng ， yí dìng huì jìn bù 。 | Para aprender un idioma solo hay que ser constante: seguro vas a mejorar. | ser constante | perseverar · insistir con constancia | pendiente |
| 43 | 这位老师教得好，学生们都能举一反三。 / 這位老師教得好，學生們都能舉一反三。 | zhè wèi lǎo shī jiào de hǎo ， xué shēng men dōu néng jǔ yī fǎn sān 。 | La profesora enseña tan bien que los alumnos deducen mucho a partir de un ejemplo. | a partir de un ejemplo | generalizan a partir de un caso · pasan de un ejemplo a muchos | pendiente |
| 44 | 这位师傅的木工活已经很好了，可他还是精益求精。 / 這位師傅的木工活已經很好了，可他還是精益求精。 | zhè wèi shī fu de mù gōng huó yǐ jīng hěn hǎo le ， kě tā hái shi jīng yì qiú jīng 。 | El carpintero ya trabajaba muy bien, pero aun así seguía buscando la perfección. | seguía buscando la perfección | seguía perfeccionándose · buscaba mejorar aún más | pendiente |
| 45 | 他每天跑步，像愚公移山一样，慢慢地瘦了二十斤。 / 他每天跑步，像愚公移山一樣，慢慢地瘦了二十斤。 | tā měi tiān pǎo bù ， xiàng yú gōng yí shān yí yàng ， màn màn de shòu le èr shí jīn 。 | Corre todos los días como quien mueve montañas y, de a poco, bajó diez kilos. | como quien mueve montañas | con la tenacidad de quien mueve montañas · con perseverancia infinita | pendiente |

## Tema 4 · ⚠️ 警示 · Advertencias — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 46 | 自作自受 / 自作自受 | zì zuò zì shòu | = | aprox (no está en HSK 7-9) | uno lo hace, uno lo sufre | sufrir uno mismo las consecuencias de lo que hizo | — | quien siembra vientos recoge tempestades | pendiente |
| 23 | 缘木求鱼 / 緣木求魚 | yuán mù qiú yú | = | aprox (no está en HSK 7-9) | trepar a un árbol para buscar peces | intentar lograr algo con un método que no puede funcionar | Viene del Mencio («Liang Hui Wang shang»): Mencio le dice al rey Xuan de Qi que querer conseguir lo que desea con esos medios es como trepar a un árbol para buscar peces. | pedirle peras al olmo | pendiente |
| 27 | 亦步亦趋 / 亦步亦趨 | yì bù yì qū | = | aprox (no está en HSK 7-9) | si él camina, camino; si él trota, troto | seguir a otro paso a paso, sin iniciativa propia | Viene del Zhuangzi («Tian Zifang»): Yan Hui le dice a Confucio: «cuando el maestro camina, yo camino; cuando trota, yo troto». | — | pendiente |
| 22 | 对牛弹琴 / 對牛彈琴 | duì niú tán qín | = | aprox (no está en HSK 7-9) | tocar la cítara ante una vaca | hablarle a quien no puede entender | Viene del Lihuolun, atribuido a Mou Rong: Gongming Yi tocaba una melodía clásica ante una vaca, y la vaca siguió comiendo como si nada. | predicar en el desierto | pendiente |
| 17 | 小心翼翼 / 小心翼翼 | xiǎo xīn yì yì | = | HSK 9 | cuidado, cauteloso y reverente | actuar con extrema cautela y atención | Aparece en el Shijing (Libro de las Odas), en un poema sobre el rey Wen, para decir que era cuidadoso y respetuoso. | con pies de plomo | pendiente |
| 47 | 守株待兔 / 守株待兔 | shǒu zhū dài tù | = | HSK 9 | guardar el tocón esperando una liebre | esperar a que la suerte se repita en vez de esforzarse | Viene del Hanfeizi (capítulo «Wudu»): un labrador ve cómo una liebre choca contra un tocón y muere; deja el arado y se queda junto al tocón esperando otra, y todo el reino se ríe de él. | esperar sentado a que caiga del cielo | pendiente |
| 48 | 刻舟求剑 / 刻舟求劍 | kè zhōu qiú jiàn | = | HSK 8 | marcar el barco para buscar la espada | aferrarse a lo que ya cambió y actuar con rigidez | Viene del Lüshi chunqiu (capítulo «Cha jin»): a un hombre se le cae la espada al río desde la barca, hace una marca en el borde y, cuando la barca llega, se zambulle donde está la marca: la barca avanzó, la espada no. | — | pendiente |
| 49 | 画蛇添足 / 畫蛇添足 | huà shé tiān zú | = | HSK 7 | dibujar la serpiente y añadirle patas | echar a perder algo por agregarle de más | Viene de un relato de los Zhanguo ce (Registro de los Reinos Combatientes): en una apuesta para ver quién dibujaba antes una serpiente, el primero en terminar le pintó patas por sobrarle tiempo y perdió el premio. | pasarse de rosca | pendiente |
| 50 | 亡羊补牢 / 亡羊補牢 | wáng yáng bǔ láo | = | HSK 9 | perdida la oveja, arreglar el corral | tomar medidas aunque sea tarde para evitar males mayores | Viene de los Zhanguo ce (Registro de los Reinos Combatientes): un consejero le dice al rey de Chu que, aunque ya se hayan perdido ovejas, todavía no es tarde para arreglar el corral. | más vale tarde que nunca | pendiente |

## Tema 4 · ⚠️ 警示 · Advertencias — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 46 | 他总是熬夜，现在生病了，真是自作自受。 / 他總是熬夜，現在生病了，真是自作自受。 | tā zǒng shì áo yè ， xiàn zài shēng bìng le ， zhēn shì zì zuò zì shòu 。 | Siempre se acuesta tarde y ahora está enfermo: se lo buscó. | se lo buscó | lo tiene bien merecido · quien siembra vientos recoge tempestades | pendiente |
| 23 | 不努力就想成功，等于缘木求鱼。 / 不努力就想成功，等於緣木求魚。 | bù nǔ lì jiù xiǎng chéng gōng ， děng yú yuán mù qiú yú 。 | Querer triunfar sin esforzarse es pedirle peras al olmo. | pedirle peras al olmo | buscar por el camino equivocado · buscar peces en un árbol | pendiente |
| 27 | 他做什么都模仿老师，亦步亦趋。 / 他做什麼都模仿老師，亦步亦趨。 | tā zuò shén me dōu mó fǎng lǎo shī ， yì bù yì qū 。 | Imita al maestro en todo, siguiéndole los pasos. | siguiéndole los pasos | copiándolo en todo · sin pensar por sí mismo | pendiente |
| 22 | 跟他说这些话，简直是对牛弹琴。 / 跟他說這些話，簡直是對牛彈琴。 | gēn tā shuō zhè xiē huà ， jiǎn zhí shì duì niú tán qín 。 | Decirle estas cosas es como predicar en el desierto. | predicar en el desierto | hablarle a quien no entiende · hablar para las paredes | pendiente |
| 17 | 她小心翼翼地走在冰上。 / 她小心翼翼地走在冰上。 | tā xiǎo xīn yì yì de zǒu zài bīng shàng 。 | Caminó sobre el hielo con muchísimo cuidado. | con muchísimo cuidado | con pies de plomo · con mucho cuidado | pendiente |
| 47 | 不去找工作，只在家里等机会，那就是守株待兔。 / 不去找工作，只在家裡等機會，那就是守株待兔。 | bú qù zhǎo gōng zuò ， zhī zài jiā lǐ děng jī huì ， nà jiù shì shǒu zhū dài tù 。 | No buscar trabajo y quedarse en casa es esperar la suerte sentado. | esperar la suerte sentado | esperar un golpe de suerte · esperar a que la suerte caiga del cielo | pendiente |
| 48 | 世界变化这么快，还用老办法，就是刻舟求剑。 / 世界變化這麼快，還用老辦法，就是刻舟求劍。 | shì jiè biàn huà zhè me kuài ， hái yòng lǎo bàn fǎ ， jiù shì kè zhōu qiú jiàn 。 | Con un mundo que cambia tan rápido, seguir con los métodos viejos es aferrarse a lo pasado. | aferrarse a lo pasado | empeñarse en lo que ya cambió · no ver que todo cambió | pendiente |
| 49 | 这篇文章已经很好了，再加一段就是画蛇添足。 / 這篇文章已經很好了，再加一段就是畫蛇添足。 | zhè piān wén zhāng yǐ jīng hěn hǎo le ， zài jiā yí duàn jiù shì huà shé tiān zú 。 | El artículo ya está muy bien: ponerle un párrafo más sería pasarse de rosca. | pasarse de rosca | añadir de más · echarlo a perder por agregar | pendiente |
| 50 | 出了事故以后，公司马上检查所有机器，这是亡羊补牢。 / 出了事故以後，公司馬上檢查所有機器，這是亡羊補牢。 | chū liǎo shì gù yǐ hòu ， gōng sī mǎ shàng jiǎn chá suǒ yǒu jī qì ， zhè shì wáng yáng bǔ láo 。 | Después del accidente, la empresa revisó enseguida todas las máquinas: más vale tarde que nunca. | más vale tarde que nunca | tomar medidas aunque sea tarde · reparar el corral tras perder la oveja | pendiente |

## Tema 5 · 🗣️ 说话与看法 · Hablar y opinar — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 51 | 开门见山 / 開門見山 | kāi mén jiàn shān | = | aprox (no está en HSK 7-9) | abrir la puerta y ver la montaña | ir directo al grano, sin rodeos | — | ir al grano | pendiente |
| 10 | 胡说八道 / 胡說八道 | hú shuō bā dào | = | aprox (no está en HSK 7-9) | hablar al azar, ocho caminos | hablar sin fundamento, soltar tonterías | — | decir pavadas | pendiente |
| 29 | 一针见血 / 一針見血 | yì zhēn jiàn xiě | yī zhēn jiàn xiě | aprox (no está en HSK 7-9) | una aguja y se ve la sangre | decir algo certero que va al fondo de la cuestión | — | dar en el clavo | pendiente |
| 05 | 不以为然 / 不以為然 | bù yǐ wéi rán | = | HSK 7 | no considerarlo correcto | no compartir una opinión y verla con reparo | — | — | pendiente |
| 16 | 理直气壮 / 理直氣壯 | lǐ zhí qì zhuàng | = | HSK 8 | razón recta, ánimo fuerte | hablar con firmeza porque uno se sabe en lo justo | — | — | pendiente |
| 09 | 一本正经 / 一本正經 | yì běn zhèng jīng | yī běn zhèng jīng | aprox (no está en HSK 7-9) | uno, base, recto, formal | con aire muy serio y formal (a veces con ironía) | — | — | pendiente |
| 52 | 自相矛盾 / 自相矛盾 | zì xiāng máo dùn | = | HSK 9 | la lanza y el escudo se contradicen | decir o hacer cosas que se contradicen entre sí | Viene del Hanfeizi (capítulo «Nanshi»): un vendedor de lanzas y escudos alaba su escudo como imposible de perforar y su lanza como capaz de perforarlo todo; alguien le pregunta qué pasaría con su lanza contra su escudo, y no puede responder. | — | pendiente |
| 53 | 异口同声 / 異口同聲 | yì kǒu tóng shēng | = | HSK 9 | bocas distintas, una misma voz | decir todos lo mismo al mismo tiempo | — | — | pendiente |
| 54 | 众所周知 / 眾所周知 | zhòng suǒ zhōu zhī | = | HSK 9 | lo que todos saben | como es de conocimiento general | — | como todo el mundo sabe | pendiente |
| 55 | 滔滔不绝 / 滔滔不絕 | tāo tāo bù jué | = | HSK 9 | como las olas, sin cortarse | hablar sin parar y con fluidez | — | — | pendiente |

## Tema 5 · 🗣️ 说话与看法 · Hablar y opinar — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 51 | 我开门见山，直接说：这个方案我不同意。 / 我開門見山，直接說：這個方案我不同意。 | wǒ kāi mén jiàn shān ， zhí jiē shuō ： zhè ge fāng àn wǒ bù tóng yì 。 | Voy a ir directo al grano: no estoy de acuerdo con este plan. | ir directo al grano | ir al grano · hablar sin rodeos | pendiente |
| 10 | 别听他的，他是在胡说八道。 / 別聽他的，他是在胡說八道。 | bié tīng tā de ， tā shì zài hú shuō bā dào 。 | No le hagas caso: está diciendo disparates. | diciendo disparates | diciendo pavadas · diciendo tonterías | pendiente |
| 29 | 他的评论一针见血，大家都沉默了。 / 他的評論一針見血，大家都沉默了。 | tā de píng lùn yì zhēn jiàn xiě ， dà jiā dōu chén mò le 。 | Su comentario dio en el clavo y todos se quedaron callados. | dio en el clavo | fue directo al punto · fue muy certero | pendiente |
| 05 | 听了他的建议，经理不以为然地摇了摇头。 / 聽了他的建議，經理不以為然地搖了搖頭。 | tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。 | Al oír su propuesta, el gerente negó con la cabeza, en desacuerdo. | en desacuerdo | sin darle valor · sin estar de acuerdo · con desaprobación | pendiente |
| 16 | 他理直气壮地说，这不是他的错。 / 他理直氣壯地說，這不是他的錯。 | tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。 | Dijo, muy seguro de tener razón, que no era culpa suya. | muy seguro de tener razón | con la frente en alto · sin dudar · con firmeza | pendiente |
| 09 | 他一本正经地说自己是外星人，大家都笑了。 / 他一本正經地說自己是外星人，大家都笑了。 | tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。 | Dijo con toda seriedad que era un extraterrestre, y todos se rieron. | con toda seriedad | con total seriedad · con cara seria · muy serio | pendiente |
| 52 | 他一会儿说要去，一会儿说不去，说话自相矛盾。 / 他一會兒說要去，一會兒說不去，說話自相矛盾。 | tā yí huì er shuō yào qù ， yí huì er shuō bú qù ， shuō huà zì xiāng máo dùn 。 | Dice que va y enseguida que no va: se contradice a sí mismo. | se contradice a sí mismo | es contradictorio · se contradice | pendiente |
| 53 | 老师问谁想去公园，学生们异口同声地说想去。 / 老師問誰想去公園，學生們異口同聲地說想去。 | lǎo shī wèn shuí xiǎng qù gōng yuán ， xué shēng men yì kǒu tóng shēng de shuō xiǎng qù 。 | La maestra preguntó quién quería ir al parque y los alumnos respondieron a coro que sí. | a coro | todos a la vez · al unísono | pendiente |
| 54 | 众所周知，多喝水对身体好。 / 眾所周知，多喝水對身體好。 | zhòng suǒ zhōu zhī ， duō hē shuǐ duì shēn tǐ hǎo 。 | Como todo el mundo sabe, beber mucha agua es bueno para la salud. | Como todo el mundo sabe | Como es sabido · Como se sabe | pendiente |
| 55 | 一说起足球，他就滔滔不绝。 / 一說起足球，他就滔滔不絕。 | yì shuō qǐ zú qiú ， tā jiù tāo tāo bù jué 。 | En cuanto se habla de fútbol, él no para de hablar. | no para de hablar | habla sin parar · habla sin cesar | pendiente |

## Tema 6 · 👀 描写人与事 · Describir personas y cosas — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 56 | 人山人海 / 人山人海 | rén shān rén hǎi | = | aprox (no está en HSK 7-9) | montañas de gente, mares de gente | una multitud enorme | — | un mar de gente | pendiente |
| 01 | 独一无二 / 獨一無二 | dú yī wú èr | = | HSK 7 | uno solo, no hay un segundo | irrepetible: no existe otro igual | — | — | pendiente |
| 20 | 与众不同 / 與眾不同 | yǔ zhòng bù tóng | = | HSK 9 | no igual a la multitud | que se destaca por no parecerse al resto | — | — | pendiente |
| 06 | 彬彬有礼 / 彬彬有禮 | bīn bīn yǒu lǐ | = | HSK 7 | refinado, con cortesía | de trato fino y modales correctos | Viene de una frase de las Analectas (capítulo «Yong Ye») que dice que la persona ideal equilibra lo natural y lo cultivado: «wén zhì bīn bīn». | — | pendiente |
| 25 | 沉鱼落雁 / 沉魚落雁 | chén yú luò yàn | = | aprox (no está en HSK 7-9) | los peces se hunden y los gansos caen | belleza extraordinaria, dicha de una mujer | La imagen está en el Zhuangzi («Qiwulun»), pero allí se usa para decir que la belleza de las personas no lo es para los peces ni para las aves, que huyen. Después pasó a elogiar la belleza de una mujer. | — | pendiente |
| 03 | 乱七八糟 / 亂七八糟 | luàn qī bā zāo | = | HSK 8 | desorden, siete, ocho, echado a perder | en completo desorden, hecho un caos | — | patas para arriba | pendiente |
| 02 | 成千上万 / 成千上萬 | chéng qiān shàng wàn | = | HSK 7 | llegar a miles, subir a decenas de miles | una cantidad enorme, de millares | — | — | pendiente |
| 30 | 狼吞虎咽 / 狼吞虎嚥 | láng tūn hǔ yàn | = | aprox (no está en HSK 7-9) | el lobo traga, el tigre engulle | comer a toda prisa y con ansia | — | comer como un desaforado | pendiente |
| 57 | 鹤立鸡群 / 鶴立雞群 | hè lì jī qún | = | HSK 7 | una grulla entre las gallinas | destacar claramente entre los demás | — | destacar entre la multitud | pendiente |
| 58 | 津津有味 / 津津有味 | jīn jīn yǒu wèi | = | HSK 8 | con sabor y con gusto | hacer algo con mucho gusto e interés | — | — | pendiente |
| 59 | 络绎不绝 / 絡繹不絕 | luò yì bù jué | = | HSK 8 | uno tras otro, sin cortarse | gente que llega sin parar, uno detrás de otro | — | — | pendiente |
| 60 | 风和日丽 / 風和日麗 | fēng hé rì lì | = | HSK 7 | viento suave y sol brillante | un día de tiempo agradable, soleado y templado | — | — | pendiente |

## Tema 6 · 👀 描写人与事 · Describir personas y cosas — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 56 | 节日那天，广场上人山人海。 / 節日那天，廣場上人山人海。 | jié rì nà tiān ， guǎng chǎng shàng rén shān rén hǎi 。 | En la plaza, el día de la fiesta, había un mar de gente. | un mar de gente | una multitud enorme · muchísima gente | pendiente |
| 01 | 这幅画独一无二，世界上只有这一幅。 / 這幅畫獨一無二，世界上只有這一幅。 | zhè fú huà dú yī wú èr ， shì jiè shàng zhǐ yǒu zhè yì fú 。 | Este cuadro es único: en el mundo hay uno solo. | único | sin igual · incomparable | pendiente |
| 20 | 他的想法与众不同，大家都很吃惊。 / 他的想法與眾不同，大家都很吃驚。 | tā de xiǎng fǎ yǔ zhòng bù tóng ， dà jiā dōu hěn chī jīng 。 | Piensa distinto que todos, y eso sorprendió a la gente. | distinto que todos | diferente a todos · distinto a los demás | pendiente |
| 06 | 这个年轻人彬彬有礼，大家都喜欢他。 / 這個年輕人彬彬有禮，大家都喜歡他。 | zhè ge nián qīng rén bīn bīn yǒu lǐ ， dà jiā dōu xǐ huan tā 。 | Este joven es educado y a todos les cae bien. | educado | cortés · amable · de buenos modales | pendiente |
| 25 | 她美得沉鱼落雁，大家都看呆了。 / 她美得沉魚落雁，大家都看呆了。 | tā měi de chén yú luò yàn ， dà jiā dōu kàn dāi le 。 | Era de una belleza deslumbrante y todos se quedaron mirándola. | belleza deslumbrante | belleza arrebatadora · hermosura sin igual | pendiente |
| 03 | 你看，房间里乱七八糟的，快整理一下！ / 你看，房間裡亂七八糟的，快整理一下！ | nǐ kàn ， fáng jiān lǐ luàn qī bā zāo de ， kuài zhěng lǐ yí xià ！ | ¡Mirá cómo está el cuarto, todo revuelto! Ordenalo ya. | todo revuelto | patas para arriba · hecho un desastre · desordenado | pendiente |
| 02 | 每年有成千上万的游客来这里看海。 / 每年有成千上萬的遊客來這裡看海。 | měi nián yǒu chéng qiān shàng wàn de yóu kè lái zhè lǐ kàn hǎi 。 | Todos los años vienen miles y miles de turistas a ver el mar. | miles y miles | miles · millares | pendiente |
| 30 | 他饿坏了，狼吞虎咽地吃了三碗饭。 / 他餓壞了，狼吞虎嚥地吃了三碗飯。 | tā è huài le ， láng tūn hǔ yàn de chī le sān wǎn fàn 。 | Estaba muerto de hambre y se comió tres tazones de arroz como un desaforado. | como un desaforado | con voracidad · como un lobo hambriento | pendiente |
| 57 | 他个子很高，站在孩子们中间，真是鹤立鸡群。 / 他個子很高，站在孩子們中間，真是鶴立雞群。 | tā gè zi hěn gāo ， zhàn zài hái zi men zhōng jiān ， zhēn shì hè lì jī qún 。 | Es tan alto que, entre los niños, destaca sobre todos. | destaca sobre todos | sobresale · se hace notar entre todos | pendiente |
| 58 | 她吃得津津有味，一碗饭很快就没了。 / 她吃得津津有味，一碗飯很快就沒了。 | tā chī de jīn jīn yǒu wèi ， yì wǎn fàn hěn kuài jiù méi le 。 | Comía con muchísimo gusto, y el plato de arroz se acabó enseguida. | con muchísimo gusto | con mucho gusto · disfrutando cada bocado | pendiente |
| 59 | 节日期间，来参观的游客络绎不绝。 / 節日期間，來參觀的遊客絡繹不絕。 | jié rì qī jiān ， lái cān guān de yóu kè luò yì bù jué 。 | Durante la fiesta, los turistas llegaban uno tras otro, sin parar. | uno tras otro | en un flujo constante · sin interrupción | pendiente |
| 60 | 今天风和日丽，我们去公园野餐吧。 / 今天風和日麗，我們去公園野餐吧。 | jīn tiān fēng hé rì lì ， wǒ men qù gōng yuán yě cān ba 。 | Hoy hace un día espléndido: vamos a hacer un picnic al parque. | un día espléndido | un día soleado y agradable · buen tiempo | pendiente |

## Pinyin corregido a mano

**Ninguno.** `pinyinFor` (`pinyin-familias.js`) ya da el pinyin correcto de las 60 frases y los 60 chengyu, también donde antes fallaba: 地 adverbial («dì» → «de»), 得 de complemento («dé» → «de», 美得…), 著 sufijo («zhù» → «zhe») y 血 de 一针见血 («xuè» → «xiě»). `tools/check-chengyu.js` y `tests/clasico-chengyu.test.js` fijan los valores esperados LITERALES.

El mecanismo de corrección declarada (`ej_py_corr` / `py_corr` en `tools/chengyu/fuente.json` + la tabla `CORRECCIONES` de `tools/build-chengyu.js`, hoy **vacía**) se conserva para un caso futuro que `pinyinFor` no resuelva; entonces esta sección lista el antes y el después.

## Pinyin: dónde el que se muestra difiere de la forma de diccionario

- **一帆风顺**: se muestra `yì fān fēng shùn` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `yī fān fēng shùn`. Solo cambia el tono de 一 (cambio de tono, no un error).
- **一见钟情**: se muestra `yí jiàn zhōng qíng` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `yī jiàn zhōng qíng`. Solo cambia el tono de 一 (cambio de tono, no un error).
- **不翼而飞**: se muestra `bú yì ér fēi` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `bù yì ér fēi`. Solo cambia el tono de 不 (cambio de tono, no un error).
- **一针见血**: se muestra `yì zhēn jiàn xiě` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `yī zhēn jiàn xiě`. Solo cambia el tono de 一 (cambio de tono, no un error).
- **一本正经**: se muestra `yì běn zhèng jīng` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `yī běn zhèng jīng`. Solo cambia el tono de 一 (cambio de tono, no un error).

## Origen: a confirmar

La ficha muestra `origen` **solo donde se pudo dar con seguridad**; todo sigue `pendiente`. Acá, lo que se citó y lo que hay que confirmar:

- **21 · 塞翁失马** — ficha: «Viene de una historia del Huainanzi (capítulo «Renjian xun»): a un anciano de la frontera se le escapa un caballo, y lo que parece una desgracia termina trayéndole algo bueno.» · Tu nota: 淮南子. Agregué el capítulo (人间训) y la historia del caballo; a confirmar.
- **24 · 囫囵吞枣** — **sin origen en la ficha** · Tu nota: 白珽《湛渊静语》. No estoy seguro de que la expresión aparezca ahí (también se citan el 碧岩录 y el 朱子语类), por eso la ficha NO trae origen. A confirmar.
- **26 · 星火燎原** — ficha: «La imagen del fuego que se extiende por la llanura viene del Shangshu (capítulo «Pangeng»).» · Tu nota: 尚书·盘庚. La forma de cuatro caracteres es posterior; a confirmar.
- **43 · 举一反三** — ficha: «Viene de los Analectas (Lunyu, capítulo «Shu er»): Confucio dice que, si al mostrarle una esquina el alumno no deduce las otras tres, no repite la lección.» · Capítulo «Shu er» del Lunyu: de memoria, a confirmar contra la edición original.
- **45 · 愚公移山** — ficha: «Viene del Liezi (capítulo «Tang wen»): un anciano quiere allanar dos montañas que le tapan la casa y dice que sus hijos y nietos seguirán la tarea; conmovidos por su constancia, los dioses terminan por mover las montañas.» · Capítulo «Tang wen» del Liezi: de memoria, a confirmar contra la edición original.
- **23 · 缘木求鱼** — ficha: «Viene del Mencio («Liang Hui Wang shang»): Mencio le dice al rey Xuan de Qi que querer conseguir lo que desea con esos medios es como trepar a un árbol para buscar peces.» · Tu nota: 孟子·梁惠王上. Esa línea no está en el Mencio de la app (solo 3 líneas de 梁惠王上); a confirmar.
- **27 · 亦步亦趋** — ficha: «Viene del Zhuangzi («Tian Zifang»): Yan Hui le dice a Confucio: «cuando el maestro camina, yo camino; cuando trota, yo troto».» · Tu nota: 庄子·田子方. Texto de la ficha según tu corrección (Yan Hui le dice a Confucio); a confirmar.
- **22 · 对牛弹琴** — ficha: «Viene del Lihuolun, atribuido a Mou Rong: Gongming Yi tocaba una melodía clásica ante una vaca, y la vaca siguió comiendo como si nada.» · Tu nota: 牟融《理惑论》. Agregué la anécdota de Gongming Yi (公明仪); a confirmar.
- **17 · 小心翼翼** — ficha: «Aparece en el Shijing (Libro de las Odas), en un poema sobre el rey Wen, para decir que era cuidadoso y respetuoso.» · (a confirmar)
- **47 · 守株待兔** — ficha: «Viene del Hanfeizi (capítulo «Wudu»): un labrador ve cómo una liebre choca contra un tocón y muere; deja el arado y se queda junto al tocón esperando otra, y todo el reino se ríe de él.» · (a confirmar)
- **48 · 刻舟求剑** — ficha: «Viene del Lüshi chunqiu (capítulo «Cha jin»): a un hombre se le cae la espada al río desde la barca, hace una marca en el borde y, cuando la barca llega, se zambulle donde está la marca: la barca avanzó, la espada no.» · (a confirmar)
- **49 · 画蛇添足** — ficha: «Viene de un relato de los Zhanguo ce (Registro de los Reinos Combatientes): en una apuesta para ver quién dibujaba antes una serpiente, el primero en terminar le pintó patas por sobrarle tiempo y perdió el premio.» · Solo vi el título en el índice del libro; el relato y el capítulo (Qi ce) son de memoria: a confirmar contra la obra original.
- **50 · 亡羊补牢** — ficha: «Viene de los Zhanguo ce (Registro de los Reinos Combatientes): un consejero le dice al rey de Chu que, aunque ya se hayan perdido ovejas, todavía no es tarde para arreglar el corral.» · Solo vi el título en el índice del libro; el capítulo (Chu ce) y la cita son de memoria: a confirmar contra la obra original.
- **52 · 自相矛盾** — ficha: «Viene del Hanfeizi (capítulo «Nanshi»): un vendedor de lanzas y escudos alaba su escudo como imposible de perforar y su lanza como capaz de perforarlo todo; alguien le pregunta qué pasaría con su lanza contra su escudo, y no puede responder.» · (a confirmar)
- **06 · 彬彬有礼** — ficha: «Viene de una frase de las Analectas (capítulo «Yong Ye») que dice que la persona ideal equilibra lo natural y lo cultivado: «wén zhì bīn bīn».» · (a confirmar)
- **25 · 沉鱼落雁** — ficha: «La imagen está en el Zhuangzi («Qiwulun»), pero allí se usa para decir que la belleza de las personas no lo es para los peces ni para las aves, que huyen. Después pasó a elogiar la belleza de una mujer.» · Tu nota: 庄子·齐物论. Agregué el matiz del texto original; a confirmar.

## Fuera de este PR

- Agregar un chengyu: una entrada nueva en `tools/chengyu/fuente.json` con su `id` (el siguiente) y su `tema`; ver `tools/chengyu/README.md`.
- Enlazar la ficha con el texto original en el lector de Clásicos (p. ej. 缘木求鱼 → Mencio): esa línea no está hoy en `Clasicos-Mengzi`.
- Los 谚语.
- Un quiz «chengyu → significado» en el lector: hoy el quiz es el de los otros clásicos (frase con hueco y 3 chengyu como opciones).
