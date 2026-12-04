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

- **Alcance:** solo chengyu de 4 caracteres (30), agrupados por **tema**: el lector muestra un bloque por tema, en el orden de la sección «Temas del lector». Los 谚语 quedan para una etapa posterior.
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
| 1 | 🌿 人生与命运 · La vida y el destino | 🌿 人生與命運 · La vida y el destino | 塞翁失马 · 顺其自然 · 雪上加霜 · 力不从心 · 如愿以偿 | pendiente |
| 2 | 😮 惊讶与情感 · Sorpresas y emociones | 😮 驚訝與情感 · Sorpresas y emociones | 大惊小怪 · 不翼而飞 · 迫不及待 · 依依不舍 | pendiente |
| 3 | 🤔 学习与努力 · Aprender y esforzarse | 🤔 學習與努力 · Aprender y esforzarse | 囫囵吞枣 · 废寝忘食 · 全心全意 · 轻而易举 · 星火燎原 | pendiente |
| 4 | ⚠️ 警示 · Advertencias | ⚠️ 警示 · Advertencias | 缘木求鱼 · 亦步亦趋 · 对牛弹琴 · 小心翼翼 | pendiente |
| 5 | 🗣️ 说话与看法 · Hablar y opinar | 🗣️ 說話與看法 · Hablar y opinar | 胡说八道 · 一针见血 · 不以为然 · 理直气壮 · 一本正经 | pendiente |
| 6 | 👀 描写人与事 · Describir personas y cosas | 👀 描寫人與事 · Describir personas y cosas | 独一无二 · 与众不同 · 彬彬有礼 · 沉鱼落雁 · 乱七八糟 · 成千上万 · 狼吞虎咽 | pendiente |

## Tema 1 · 🌿 人生与命运 · La vida y el destino — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 21 | 塞翁失马 / 塞翁失馬 | sài wēng shī mǎ | = | aprox (no está en HSK 7-9) | el viejo de la frontera pierde un caballo | un revés puede ocultar un beneficio (la frase sigue 焉知非福) | Viene de una historia del Huainanzi (capítulo «Renjian xun»): a un anciano de la frontera se le escapa un caballo, y lo que parece una desgracia termina trayéndole algo bueno. | no hay mal que por bien no venga | pendiente |
| 18 | 顺其自然 / 順其自然 | shùn qí zì rán | = | HSK 9 | seguir su propia naturaleza | no forzar nada y aceptar cómo se dan las cosas | — | — | pendiente |
| 28 | 雪上加霜 / 雪上加霜 | xuě shàng jiā shuāng | = | HSK 9 | escarcha sobre la nieve | agravar una mala situación con un problema más | — | sobre llovido, mojado | pendiente |
| 11 | 力不从心 / 力不從心 | lì bù cóng xīn | = | HSK 8 | la fuerza no sigue al deseo | querer hacer algo y no tener la capacidad para lograrlo | — | — | pendiente |
| 15 | 如愿以偿 / 如願以償 | rú yuàn yǐ cháng | = | HSK 8 | conforme al deseo, quedar compensado | conseguir por fin lo que se anhelaba | — | — | pendiente |

## Tema 1 · 🌿 人生与命运 · La vida y el destino — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 21 | 他丢了工作，却找到了更好的，真是塞翁失马。 / 他丟了工作，卻找到了更好的，真是塞翁失馬。 | tā diū le gōng zuò ， què zhǎo dào le gèng hǎo de ， zhēn shì sài wēng shī mǎ 。 | Perdió el empleo, pero encontró uno mejor: un mal trae un bien. | un mal trae un bien | no hay mal que por bien no venga · a veces el mal trae algo bueno | pendiente |
| 18 | 别担心，一切顺其自然吧。 / 別擔心，一切順其自然吧。 | bié dān xīn ， yí qiè shùn qí zì rán ba 。 | No te preocupes, dejá que todo fluya. | dejá que todo fluya | dejá que todo siga su curso · dejá que las cosas sigan su curso | pendiente |
| 28 | 他刚失恋，又生了病，真是雪上加霜。 / 他剛失戀，又生了病，真是雪上加霜。 | tā gāng shī liàn ， yòu shēng le bìng ， zhēn shì xuě shàng jiā shuāng 。 | Acababa de terminar con su pareja y se enfermó: una desgracia sobre otra. | una desgracia sobre otra | sobre llovido, mojado · para colmo de males | pendiente |
| 11 | 年纪大了，有很多事想做，却力不从心。 / 年紀大了，有很多事想做，卻力不從心。 | nián jì dà le ， yǒu hěn duō shì xiǎng zuò ， què lì bù cóng xīn 。 | Con la edad, hay muchas cosas que uno quiere hacer, pero las fuerzas no alcanzan. | las fuerzas no alcanzan | no le dan las fuerzas · no puede con ello | pendiente |
| 15 | 经过三年努力，他终于如愿以偿，考上了大学。 / 經過三年努力，他終於如願以償，考上了大學。 | jīng guò sān nián nǔ lì ， tā zhōng yú rú yuàn yǐ cháng ， kǎo shàng le dà xué 。 | Tras tres años de esfuerzo, por fin vio cumplido su deseo y entró a la universidad. | vio cumplido su deseo | se le cumplió el deseo · logró lo que quería | pendiente |

## Tema 2 · 😮 惊讶与情感 · Sorpresas y emociones — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 04 | 大惊小怪 / 大驚小怪 | dà jīng xiǎo guài | = | HSK 7 | sobresaltarse mucho, extrañarse por poco | alarmarse o exagerar por algo sin importancia | — | hacer una tormenta en un vaso de agua | pendiente |
| 08 | 不翼而飞 / 不翼而飛 | bú yì ér fēi | bù yì ér fēi | HSK 7 | no tener alas y volar | esfumarse de repente, sin saber cómo | — | se lo tragó la tierra | pendiente |
| 12 | 迫不及待 / 迫不及待 | pò bù jí dài | = | HSK 8 | apremiado, no alcanza a esperar | estar tan ansioso que no se soporta la espera | — | — | pendiente |
| 19 | 依依不舍 / 依依不捨 | yī yī bù shě | = | HSK 9 | apegado, apegado, sin poder soltar | sentir pena al despedirse y querer quedarse | — | — | pendiente |

## Tema 2 · 😮 惊讶与情感 · Sorpresas y emociones — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 04 | 不过是一只小虫，没必要大惊小怪。 / 不過是一隻小蟲，沒必要大驚小怪。 | bú guò shì yì zhī xiǎo chóng ， méi bì yào dà jīng xiǎo guài 。 | Es solo un bichito, no es para tanto. | no es para tanto | no hay que exagerar · es una exageración | pendiente |
| 08 | 我放在桌上的钱包不翼而飞了！ / 我放在桌上的錢包不翼而飛了！ | wǒ fàng zài zhuō shàng de qián bāo bú yì ér fēi le ！ | ¡La billetera que dejé en la mesa desapareció sin dejar rastro! | desapareció sin dejar rastro | se la tragó la tierra · se esfumó | pendiente |
| 12 | 他迫不及待地打开了礼物。 / 他迫不及待地打開了禮物。 | tā pò bù jí dài de dǎ kāi le lǐ wù 。 | No pudo esperar y abrió el regalo enseguida. | no pudo esperar | no aguantó · impaciente | pendiente |
| 19 | 临走时，她依依不舍地望着老同学。 / 臨走時，她依依不捨地望著老同學。 | lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。 | Al irse, miró a sus viejos compañeros sin querer separarse. | sin querer separarse | sin ganas de irse · con pena de despedirse | pendiente |

## Tema 3 · 🤔 学习与努力 · Aprender y esforzarse — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 24 | 囫囵吞枣 / 囫圇吞棗 | hú lún tūn zǎo | = | aprox (no está en HSK 7-9) | tragar el dátil entero | asimilar algo de golpe, sin analizarlo ni comprenderlo | — (sin origen en la ficha: ver «Origen: a confirmar») | — | pendiente |
| 07 | 废寝忘食 / 廢寢忘食 | fèi qǐn wàng shí | = | HSK 7 | dejar el dormir, olvidar el comer | entregarse a algo hasta descuidar el sueño y la comida | — | — | pendiente |
| 14 | 全心全意 / 全心全意 | quán xīn quán yì | = | HSK 8 | todo el corazón, toda la intención | con dedicación completa y sincera | — | — | pendiente |
| 13 | 轻而易举 / 輕而易舉 | qīng ér yì jǔ | = | HSK 8 | ligero y fácil de levantar | que se logra sin esfuerzo | — | pan comido | pendiente |
| 26 | 星火燎原 / 星火燎原 | xīng huǒ liáo yuán | = | aprox (no está en HSK 7-9) | una chispa quema la llanura | un comienzo pequeño que termina volviéndose enorme | La imagen del fuego que se extiende por la llanura viene del Shangshu (capítulo «Pangeng»). | — | pendiente |

## Tema 3 · 🤔 学习与努力 · Aprender y esforzarse — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 24 | 学习不能囫囵吞枣，要弄懂内容。 / 學習不能囫圇吞棗，要弄懂內容。 | xué xí bù néng hú lún tūn zǎo ， yào nòng dǒng nèi róng 。 | Al estudiar no hay que tragar sin masticar: hay que entender el contenido. | tragar sin masticar | aprender sin entender · estudiar de memoria | pendiente |
| 07 | 为了准备考试，他废寝忘食地复习。 / 為了準備考試，他廢寢忘食地複習。 | wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。 | Para preparar el examen, estudia olvidándose de comer y dormir. | olvidándose de comer y dormir | sin comer ni dormir · olvidándose de comer y de dormir | pendiente |
| 14 | 她全心全意地爱着自己的家人。 / 她全心全意地愛著自己的家人。 | tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。 | Ama a su familia de todo corazón. | de todo corazón | con todo su corazón · con entrega total | pendiente |
| 13 | 对她来说，赢得这场比赛轻而易举。 / 對她來說，贏得這場比賽輕而易舉。 | duì tā lái shuō ， yíng dé zhè chǎng bǐ sài qīng ér yì jǔ 。 | Para ella, ganar este partido fue facilísimo. | facilísimo | pan comido · muy fácil | pendiente |
| 26 | 这个小小的环保活动后来星火燎原，传遍了全国。 / 這個小小的環保活動後來星火燎原，傳遍了全國。 | zhè ge xiǎo xiǎo de huán bǎo huó dòng hòu lái xīng huǒ liáo yuán ， chuán biàn le quán guó 。 | Esta pequeña campaña ambiental se fue extendiendo hasta llegar a todo el país. | se fue extendiendo | se propagó · creció como un incendio | pendiente |

## Tema 4 · ⚠️ 警示 · Advertencias — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 23 | 缘木求鱼 / 緣木求魚 | yuán mù qiú yú | = | aprox (no está en HSK 7-9) | trepar a un árbol para buscar peces | intentar lograr algo con un método que no puede funcionar | Viene del Mencio («Liang Hui Wang shang»): Mencio le dice al rey Xuan de Qi que querer conseguir lo que desea con esos medios es como trepar a un árbol para buscar peces. | pedirle peras al olmo | pendiente |
| 27 | 亦步亦趋 / 亦步亦趨 | yì bù yì qū | = | aprox (no está en HSK 7-9) | si él camina, camino; si él trota, troto | seguir a otro paso a paso, sin iniciativa propia | Viene del Zhuangzi («Tian Zifang»): Yan Hui le dice a Confucio: «cuando el maestro camina, yo camino; cuando trota, yo troto». | — | pendiente |
| 22 | 对牛弹琴 / 對牛彈琴 | duì niú tán qín | = | aprox (no está en HSK 7-9) | tocar la cítara ante una vaca | hablarle a quien no puede entender | Viene del Lihuolun, atribuido a Mou Rong: Gongming Yi tocaba una melodía clásica ante una vaca, y la vaca siguió comiendo como si nada. | predicar en el desierto | pendiente |
| 17 | 小心翼翼 / 小心翼翼 | xiǎo xīn yì yì | = | HSK 9 | cuidado, cauteloso y reverente | actuar con extrema cautela y atención | Aparece en el Shijing (Libro de las Odas), en un poema sobre el rey Wen, para decir que era cuidadoso y respetuoso. | con pies de plomo | pendiente |

## Tema 4 · ⚠️ 警示 · Advertencias — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 23 | 不努力就想成功，等于缘木求鱼。 / 不努力就想成功，等於緣木求魚。 | bù nǔ lì jiù xiǎng chéng gōng ， děng yú yuán mù qiú yú 。 | Querer triunfar sin esforzarse es pedirle peras al olmo. | pedirle peras al olmo | buscar por el camino equivocado · buscar peces en un árbol | pendiente |
| 27 | 他做什么都模仿老师，亦步亦趋。 / 他做什麼都模仿老師，亦步亦趨。 | tā zuò shén me dōu mó fǎng lǎo shī ， yì bù yì qū 。 | Imita al maestro en todo, siguiéndole los pasos. | siguiéndole los pasos | copiándolo en todo · sin pensar por sí mismo | pendiente |
| 22 | 跟他说这些话，简直是对牛弹琴。 / 跟他說這些話，簡直是對牛彈琴。 | gēn tā shuō zhè xiē huà ， jiǎn zhí shì duì niú tán qín 。 | Decirle estas cosas es como predicar en el desierto. | predicar en el desierto | hablarle a quien no entiende · hablar para las paredes | pendiente |
| 17 | 她小心翼翼地走在冰上。 / 她小心翼翼地走在冰上。 | tā xiǎo xīn yì yì de zǒu zài bīng shàng 。 | Caminó sobre el hielo con muchísimo cuidado. | con muchísimo cuidado | con pies de plomo · con mucho cuidado | pendiente |

## Tema 5 · 🗣️ 说话与看法 · Hablar y opinar — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 10 | 胡说八道 / 胡說八道 | hú shuō bā dào | = | aprox (no está en HSK 7-9) | hablar al azar, ocho caminos | hablar sin fundamento, soltar tonterías | — | decir pavadas | pendiente |
| 29 | 一针见血 / 一針見血 | yì zhēn jiàn xiě | yī zhēn jiàn xiě | aprox (no está en HSK 7-9) | una aguja y se ve la sangre | decir algo certero que va al fondo de la cuestión | — | dar en el clavo | pendiente |
| 05 | 不以为然 / 不以為然 | bù yǐ wéi rán | = | HSK 7 | no considerarlo correcto | no compartir una opinión y verla con reparo | — | — | pendiente |
| 16 | 理直气壮 / 理直氣壯 | lǐ zhí qì zhuàng | = | HSK 8 | razón recta, ánimo fuerte | hablar con firmeza porque uno se sabe en lo justo | — | — | pendiente |
| 09 | 一本正经 / 一本正經 | yì běn zhèng jīng | yī běn zhèng jīng | aprox (no está en HSK 7-9) | uno, base, recto, formal | con aire muy serio y formal (a veces con ironía) | — | — | pendiente |

## Tema 5 · 🗣️ 说话与看法 · Hablar y opinar — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 10 | 别听他的，他是在胡说八道。 / 別聽他的，他是在胡說八道。 | bié tīng tā de ， tā shì zài hú shuō bā dào 。 | No le hagas caso: está diciendo disparates. | diciendo disparates | diciendo pavadas · diciendo tonterías | pendiente |
| 29 | 他的评论一针见血，大家都沉默了。 / 他的評論一針見血，大家都沉默了。 | tā de píng lùn yì zhēn jiàn xiě ， dà jiā dōu chén mò le 。 | Su comentario dio en el clavo y todos se quedaron callados. | dio en el clavo | fue directo al punto · fue muy certero | pendiente |
| 05 | 听了他的建议，经理不以为然地摇了摇头。 / 聽了他的建議，經理不以為然地搖了搖頭。 | tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。 | Al oír su propuesta, el gerente negó con la cabeza, en desacuerdo. | en desacuerdo | sin darle valor · sin estar de acuerdo · con desaprobación | pendiente |
| 16 | 他理直气壮地说，这不是他的错。 / 他理直氣壯地說，這不是他的錯。 | tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。 | Dijo, muy seguro de tener razón, que no era culpa suya. | muy seguro de tener razón | con la frente en alto · sin dudar · con firmeza | pendiente |
| 09 | 他一本正经地说自己是外星人，大家都笑了。 / 他一本正經地說自己是外星人，大家都笑了。 | tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。 | Dijo con toda seriedad que era un extraterrestre, y todos se rieron. | con toda seriedad | con total seriedad · con cara seria · muy serio | pendiente |

## Tema 6 · 👀 描写人与事 · Describir personas y cosas — los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 01 | 独一无二 / 獨一無二 | dú yī wú èr | = | HSK 7 | uno solo, no hay un segundo | irrepetible: no existe otro igual | — | — | pendiente |
| 20 | 与众不同 / 與眾不同 | yǔ zhòng bù tóng | = | HSK 9 | no igual a la multitud | que se destaca por no parecerse al resto | — | — | pendiente |
| 06 | 彬彬有礼 / 彬彬有禮 | bīn bīn yǒu lǐ | = | HSK 7 | refinado, con cortesía | de trato fino y modales correctos | Viene de una frase de las Analectas (capítulo «Yong Ye») que dice que la persona ideal equilibra lo natural y lo cultivado: «wén zhì bīn bīn». | — | pendiente |
| 25 | 沉鱼落雁 / 沉魚落雁 | chén yú luò yàn | = | aprox (no está en HSK 7-9) | los peces se hunden y los gansos caen | belleza extraordinaria, dicha de una mujer | La imagen está en el Zhuangzi («Qiwulun»), pero allí se usa para decir que la belleza de las personas no lo es para los peces ni para las aves, que huyen. Después pasó a elogiar la belleza de una mujer. | — | pendiente |
| 03 | 乱七八糟 / 亂七八糟 | luàn qī bā zāo | = | HSK 8 | desorden, siete, ocho, echado a perder | en completo desorden, hecho un caos | — | patas para arriba | pendiente |
| 02 | 成千上万 / 成千上萬 | chéng qiān shàng wàn | = | HSK 7 | llegar a miles, subir a decenas de miles | una cantidad enorme, de millares | — | — | pendiente |
| 30 | 狼吞虎咽 / 狼吞虎嚥 | láng tūn hǔ yàn | = | aprox (no está en HSK 7-9) | el lobo traga, el tigre engulle | comer a toda prisa y con ansia | — | comer como un desaforado | pendiente |

## Tema 6 · 👀 描写人与事 · Describir personas y cosas — frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 01 | 这幅画独一无二，世界上只有这一幅。 / 這幅畫獨一無二，世界上只有這一幅。 | zhè fú huà dú yī wú èr ， shì jiè shàng zhǐ yǒu zhè yì fú 。 | Este cuadro es único: en el mundo hay uno solo. | único | sin igual · incomparable | pendiente |
| 20 | 他的想法与众不同，大家都很吃惊。 / 他的想法與眾不同，大家都很吃驚。 | tā de xiǎng fǎ yǔ zhòng bù tóng ， dà jiā dōu hěn chī jīng 。 | Piensa distinto que todos, y eso sorprendió a la gente. | distinto que todos | diferente a todos · distinto a los demás | pendiente |
| 06 | 这个年轻人彬彬有礼，大家都喜欢他。 / 這個年輕人彬彬有禮，大家都喜歡他。 | zhè ge nián qīng rén bīn bīn yǒu lǐ ， dà jiā dōu xǐ huan tā 。 | Este joven es educado y a todos les cae bien. | educado | cortés · amable · de buenos modales | pendiente |
| 25 | 她美得沉鱼落雁，大家都看呆了。 / 她美得沉魚落雁，大家都看呆了。 | tā měi de chén yú luò yàn ， dà jiā dōu kàn dāi le 。 | Era de una belleza deslumbrante y todos se quedaron mirándola. | belleza deslumbrante | belleza arrebatadora · hermosura sin igual | pendiente |
| 03 | 你看，房间里乱七八糟的，快整理一下！ / 你看，房間裡亂七八糟的，快整理一下！ | nǐ kàn ， fáng jiān lǐ luàn qī bā zāo de ， kuài zhěng lǐ yí xià ！ | ¡Mirá cómo está el cuarto, todo revuelto! Ordenalo ya. | todo revuelto | patas para arriba · hecho un desastre · desordenado | pendiente |
| 02 | 每年有成千上万的游客来这里看海。 / 每年有成千上萬的遊客來這裡看海。 | měi nián yǒu chéng qiān shàng wàn de yóu kè lái zhè lǐ kàn hǎi 。 | Todos los años vienen miles y miles de turistas a ver el mar. | miles y miles | miles · millares | pendiente |
| 30 | 他饿坏了，狼吞虎咽地吃了三碗饭。 / 他餓壞了，狼吞虎嚥地吃了三碗飯。 | tā è huài le ， láng tūn hǔ yàn de chī le sān wǎn fàn 。 | Estaba muerto de hambre y se comió tres tazones de arroz como un desaforado. | como un desaforado | con voracidad · como un lobo hambriento | pendiente |

## Pinyin corregido a mano

**Ninguno.** `pinyinFor` (`pinyin-familias.js`) ya da el pinyin correcto de las 30 frases y los 30 chengyu, también donde antes fallaba: 地 adverbial («dì» → «de»), 得 de complemento («dé» → «de», 美得…), 著 sufijo («zhù» → «zhe») y 血 de 一针见血 («xuè» → «xiě»). `tools/check-chengyu.js` y `tests/clasico-chengyu.test.js` fijan los valores esperados LITERALES.

El mecanismo de corrección declarada (`ej_py_corr` / `py_corr` en `tools/chengyu/fuente.json` + la tabla `CORRECCIONES` de `tools/build-chengyu.js`, hoy **vacía**) se conserva para un caso futuro que `pinyinFor` no resuelva; entonces esta sección lista el antes y el después.

## Pinyin: dónde el que se muestra difiere de la forma de diccionario

- **不翼而飞**: se muestra `bú yì ér fēi` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `bù yì ér fēi`. Solo cambia el tono de 不 (cambio de tono, no un error).
- **一针见血**: se muestra `yì zhēn jiàn xiě` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `yī zhēn jiàn xiě`. Solo cambia el tono de 一 (cambio de tono, no un error).
- **一本正经**: se muestra `yì běn zhèng jīng` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `yī běn zhèng jīng`. Solo cambia el tono de 一 (cambio de tono, no un error).

## Origen: a confirmar

La ficha muestra `origen` **solo donde se pudo dar con seguridad**; todo sigue `pendiente`. Acá, lo que se citó y lo que hay que confirmar:

- **21 · 塞翁失马** — ficha: «Viene de una historia del Huainanzi (capítulo «Renjian xun»): a un anciano de la frontera se le escapa un caballo, y lo que parece una desgracia termina trayéndole algo bueno.» · Tu nota: 淮南子. Agregué el capítulo (人间训) y la historia del caballo; a confirmar.
- **24 · 囫囵吞枣** — **sin origen en la ficha** · Tu nota: 白珽《湛渊静语》. No estoy seguro de que la expresión aparezca ahí (también se citan el 碧岩录 y el 朱子语类), por eso la ficha NO trae origen. A confirmar.
- **26 · 星火燎原** — ficha: «La imagen del fuego que se extiende por la llanura viene del Shangshu (capítulo «Pangeng»).» · Tu nota: 尚书·盘庚. La forma de cuatro caracteres es posterior; a confirmar.
- **23 · 缘木求鱼** — ficha: «Viene del Mencio («Liang Hui Wang shang»): Mencio le dice al rey Xuan de Qi que querer conseguir lo que desea con esos medios es como trepar a un árbol para buscar peces.» · Tu nota: 孟子·梁惠王上. Esa línea no está en el Mencio de la app (solo 3 líneas de 梁惠王上); a confirmar.
- **27 · 亦步亦趋** — ficha: «Viene del Zhuangzi («Tian Zifang»): Yan Hui le dice a Confucio: «cuando el maestro camina, yo camino; cuando trota, yo troto».» · Tu nota: 庄子·田子方. Texto de la ficha según tu corrección (Yan Hui le dice a Confucio); a confirmar.
- **22 · 对牛弹琴** — ficha: «Viene del Lihuolun, atribuido a Mou Rong: Gongming Yi tocaba una melodía clásica ante una vaca, y la vaca siguió comiendo como si nada.» · Tu nota: 牟融《理惑论》. Agregué la anécdota de Gongming Yi (公明仪); a confirmar.
- **17 · 小心翼翼** — ficha: «Aparece en el Shijing (Libro de las Odas), en un poema sobre el rey Wen, para decir que era cuidadoso y respetuoso.» · (a confirmar)
- **06 · 彬彬有礼** — ficha: «Viene de una frase de las Analectas (capítulo «Yong Ye») que dice que la persona ideal equilibra lo natural y lo cultivado: «wén zhì bīn bīn».» · (a confirmar)
- **25 · 沉鱼落雁** — ficha: «La imagen está en el Zhuangzi («Qiwulun»), pero allí se usa para decir que la belleza de las personas no lo es para los peces ni para las aves, que huyen. Después pasó a elogiar la belleza de una mujer.» · Tu nota: 庄子·齐物论. Agregué el matiz del texto original; a confirmar.

## Fuera de este PR

- Agregar un chengyu: una entrada nueva en `tools/chengyu/fuente.json` con su `id` (el siguiente) y su `tema`; ver `tools/chengyu/README.md`.
- Enlazar la ficha con el texto original en el lector de Clásicos (p. ej. 缘木求鱼 → Mencio): esa línea no está hoy en `Clasicos-Mengzi`.
- Los 谚语.
- Un quiz «chengyu → significado» en el lector: hoy el quiz es el de los otros clásicos (frase con hueco y 3 chengyu como opciones).
