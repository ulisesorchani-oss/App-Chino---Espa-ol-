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

- **Alcance:** solo chengyu de 4 caracteres, en 3 tandas de 10 (lista aprobada). Esta hoja cubre la tanda 1 y la tanda 2 y la tanda 3. Los 谚语 quedan para una etapa posterior.
- **Nivel:** sale de `data/hsk7.json`, `hsk8.json` y `hsk9.json` (`HSK 7`, `HSK 8`, `HSK 9`). Si el chengyu no está en esa lista, `aprox` («nivel aproximado», visible en la ficha). El validador no deja que el nivel difiera de esos archivos.
- **Tradicional:** OpenCC `s2tw`, del chengyu y de la frase de ejemplo (el validador lo repite).
- **Pinyin:** `pinyinFor(texto, 'hsk')` (la convención del lector: una sílaba por carácter, con el cambio de tono de 一 y 不). Donde difiere de la forma de diccionario se anota al lado (columna «Forma de diccionario»). Solo el pinyin de las frases con 地 adverbial, con 得 de complemento (美得) y con 血 (一针见血) está **corregido a mano** (`ej_py_corr` / `py_corr`; sección «Pinyin corregido a mano»).
- **Hoy (práctica de huecos):** en chino el hueco es el chengyu entero dentro de la frase de ejemplo; en español, el fragmento de la frase que lo traduce (`hueco_es`), con sus alternativas. El equivalente en español entra como alternativa solo cuando encaja en esa frase.
- **Escrito por nosotros (a revisar):** las frases de ejemplo y su traducción, el «literal» de cada ficha, los rótulos de bloque (第一组, 第二组, 第三组), la presentación y los textos de la ficha. `origen` solo está donde se pudo dar con seguridad; lo que hay que confirmar está en la sección «Origen: a confirmar».

## Tanda 1 · los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 01 | 独一无二 / 獨一無二 | dú yī wú èr | = | HSK 7 | uno solo, no hay un segundo | único, sin igual | — | — | pendiente |
| 02 | 成千上万 / 成千上萬 | chéng qiān shàng wàn | = | HSK 7 | llegar a miles, subir a decenas de miles | miles y miles | — | — | pendiente |
| 03 | 乱七八糟 / 亂七八糟 | luàn qī bā zāo | = | HSK 8 | desorden, siete, ocho, echado a perder | todo revuelto, un desastre | — | patas para arriba | pendiente |
| 04 | 大惊小怪 / 大驚小怪 | dà jīng xiǎo guài | = | HSK 7 | sobresaltarse mucho, extrañarse por poco | asustarse por nada | — | hacer una tormenta en un vaso de agua | pendiente |
| 05 | 不以为然 / 不以為然 | bù yǐ wéi rán | = | HSK 7 | no considerarlo correcto | no estar de acuerdo, no darle valor | — | — | pendiente |
| 06 | 彬彬有礼 / 彬彬有禮 | bīn bīn yǒu lǐ | = | HSK 7 | refinado, con cortesía | educado, cortés | Viene de una frase de las Analectas (capítulo «Yong Ye») que dice que la persona ideal equilibra lo natural y lo cultivado: «wén zhì bīn bīn». | — | pendiente |
| 07 | 废寝忘食 / 廢寢忘食 | fèi qǐn wàng shí | = | HSK 7 | dejar el dormir, olvidar el comer | olvidarse de comer y dormir por algo | — | — | pendiente |
| 08 | 不翼而飞 / 不翼而飛 | bú yì ér fēi | bù yì ér fēi | HSK 7 | no tener alas y volar | desaparecer sin dejar rastro | — | se lo tragó la tierra | pendiente |
| 09 | 一本正经 / 一本正經 | yì běn zhèng jīng | yī běn zhèng jīng | aprox (no está en HSK 7-9) | uno, base, recto, formal | con toda seriedad (a veces irónico) | — | — | pendiente |
| 10 | 胡说八道 / 胡說八道 | hú shuō bā dào | = | aprox (no está en HSK 7-9) | hablar al azar, ocho caminos | decir disparates | — | decir pavadas | pendiente |

## Tanda 1 · frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 01 | 这幅画独一无二，世界上只有这一幅。 / 這幅畫獨一無二，世界上只有這一幅。 | zhè fú huà dú yī wú èr ， shì jiè shàng zhǐ yǒu zhè yì fú 。 | Este cuadro es único: en el mundo hay uno solo. | único | sin igual · incomparable | pendiente |
| 02 | 每年有成千上万的游客来这里看海。 / 每年有成千上萬的遊客來這裡看海。 | měi nián yǒu chéng qiān shàng wàn de yóu kè lái zhè lǐ kàn hǎi 。 | Todos los años vienen miles y miles de turistas a ver el mar. | miles y miles | miles · millares | pendiente |
| 03 | 你看，房间里乱七八糟的，快整理一下！ / 你看，房間裡亂七八糟的，快整理一下！ | nǐ kàn ， fáng jiān lǐ luàn qī bā zāo de ， kuài zhěng lǐ yí xià ！ | ¡Mirá cómo está el cuarto, todo revuelto! Ordenalo ya. | todo revuelto | patas para arriba · hecho un desastre · desordenado | pendiente |
| 04 | 不过是一只小虫，没必要大惊小怪。 / 不過是一隻小蟲，沒必要大驚小怪。 | bú guò shì yì zhī xiǎo chóng ， méi bì yào dà jīng xiǎo guài 。 | Es solo un bichito, no es para tanto. | no es para tanto | no hay que exagerar · es una exageración | pendiente |
| 05 | 听了他的建议，经理不以为然地摇了摇头。 / 聽了他的建議，經理不以為然地搖了搖頭。 | tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。 **⚠ corregido a mano** (pinyinFor daba `tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán dì yáo le yáo tóu 。`) | Al oír su propuesta, el gerente negó con la cabeza, en desacuerdo. | en desacuerdo | sin darle valor · sin estar de acuerdo · con desaprobación | pendiente |
| 06 | 这个年轻人彬彬有礼，大家都喜欢他。 / 這個年輕人彬彬有禮，大家都喜歡他。 | zhè ge nián qīng rén bīn bīn yǒu lǐ ， dà jiā dōu xǐ huan tā 。 | Este joven es educado y a todos les cae bien. | educado | cortés · amable · de buenos modales | pendiente |
| 07 | 为了准备考试，他废寝忘食地复习。 / 為了準備考試，他廢寢忘食地複習。 | wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。 **⚠ corregido a mano** (pinyinFor daba `wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí dì fù xí 。`) | Para preparar el examen, estudia olvidándose de comer y dormir. | olvidándose de comer y dormir | sin comer ni dormir · olvidándose de comer y de dormir | pendiente |
| 08 | 我放在桌上的钱包不翼而飞了！ / 我放在桌上的錢包不翼而飛了！ | wǒ fàng zài zhuō shàng de qián bāo bú yì ér fēi le ！ | ¡La billetera que dejé en la mesa desapareció sin dejar rastro! | desapareció sin dejar rastro | se la tragó la tierra · se esfumó | pendiente |
| 09 | 他一本正经地说自己是外星人，大家都笑了。 / 他一本正經地說自己是外星人，大家都笑了。 | tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。 **⚠ corregido a mano** (pinyinFor daba `tā yì běn zhèng jīng dì shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。`) | Dijo con toda seriedad que era un extraterrestre, y todos se rieron. | con toda seriedad | con total seriedad · con cara seria · muy serio | pendiente |
| 10 | 别听他的，他是在胡说八道。 / 別聽他的，他是在胡說八道。 | bié tīng tā de ， tā shì zài hú shuō bā dào 。 | No le hagas caso: está diciendo disparates. | diciendo disparates | diciendo pavadas · diciendo tonterías | pendiente |

## Tanda 2 · los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 11 | 力不从心 / 力不從心 | lì bù cóng xīn | = | HSK 8 | la fuerza no sigue al deseo | las fuerzas no alcanzan para lo que uno quiere | — | — | pendiente |
| 12 | 迫不及待 / 迫不及待 | pò bù jí dài | = | HSK 8 | apremiado, no alcanza a esperar | no poder esperar | — | — | pendiente |
| 13 | 轻而易举 / 輕而易舉 | qīng ér yì jǔ | = | HSK 8 | ligero y fácil de levantar | facilísimo | — | pan comido | pendiente |
| 14 | 全心全意 / 全心全意 | quán xīn quán yì | = | HSK 8 | todo el corazón, toda la intención | de todo corazón | — | — | pendiente |
| 15 | 如愿以偿 / 如願以償 | rú yuàn yǐ cháng | = | HSK 8 | conforme al deseo, quedar compensado | ver cumplido un deseo | — | — | pendiente |
| 16 | 理直气壮 / 理直氣壯 | lǐ zhí qì zhuàng | = | HSK 8 | razón recta, ánimo fuerte | con la seguridad de quien tiene razón | — | — | pendiente |
| 17 | 小心翼翼 / 小心翼翼 | xiǎo xīn yì yì | = | HSK 9 | cuidado, cauteloso y reverente | con muchísimo cuidado | Aparece en el Shijing (Libro de las Odas), en un poema sobre el rey Wen, para decir que era cuidadoso y respetuoso. | con pies de plomo | pendiente |
| 18 | 顺其自然 / 順其自然 | shùn qí zì rán | = | HSK 9 | seguir su propia naturaleza | dejar que las cosas sigan su curso | — | — | pendiente |
| 19 | 依依不舍 / 依依不捨 | yī yī bù shě | = | HSK 9 | apegado, apegado, sin poder soltar | no querer separarse | — | — | pendiente |
| 20 | 与众不同 / 與眾不同 | yǔ zhòng bù tóng | = | HSK 9 | no igual a la multitud | distinto a los demás | — | — | pendiente |

## Tanda 2 · frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 11 | 年纪大了，有很多事想做，却力不从心。 / 年紀大了，有很多事想做，卻力不從心。 | nián jì dà le ， yǒu hěn duō shì xiǎng zuò ， què lì bù cóng xīn 。 | Con la edad, hay muchas cosas que uno quiere hacer, pero las fuerzas no alcanzan. | las fuerzas no alcanzan | no le dan las fuerzas · no puede con ello | pendiente |
| 12 | 他迫不及待地打开了礼物。 / 他迫不及待地打開了禮物。 | tā pò bù jí dài de dǎ kāi le lǐ wù 。 **⚠ corregido a mano** (pinyinFor daba `tā pò bù jí dài dì dǎ kāi le lǐ wù 。`) | No pudo esperar y abrió el regalo enseguida. | no pudo esperar | no aguantó · impaciente | pendiente |
| 13 | 对她来说，赢得这场比赛轻而易举。 / 對她來說，贏得這場比賽輕而易舉。 | duì tā lái shuō ， yíng dé zhè chǎng bǐ sài qīng ér yì jǔ 。 | Para ella, ganar este partido fue facilísimo. | facilísimo | pan comido · muy fácil | pendiente |
| 14 | 她全心全意地爱着自己的家人。 / 她全心全意地愛著自己的家人。 | tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。 **⚠ corregido a mano** (pinyinFor daba `tā quán xīn quán yì dì ài zhe zì jǐ de jiā rén 。`) | Ama a su familia de todo corazón. | de todo corazón | con todo su corazón · con entrega total | pendiente |
| 15 | 经过三年努力，他终于如愿以偿，考上了大学。 / 經過三年努力，他終於如願以償，考上了大學。 | jīng guò sān nián nǔ lì ， tā zhōng yú rú yuàn yǐ cháng ， kǎo shàng le dà xué 。 | Tras tres años de esfuerzo, por fin vio cumplido su deseo y entró a la universidad. | vio cumplido su deseo | se le cumplió el deseo · logró lo que quería | pendiente |
| 16 | 他理直气壮地说，这不是他的错。 / 他理直氣壯地說，這不是他的錯。 | tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。 **⚠ corregido a mano** (pinyinFor daba `tā lǐ zhí qì zhuàng dì shuō ， zhè bú shì tā de cuò 。`) | Dijo, muy seguro de tener razón, que no era culpa suya. | muy seguro de tener razón | con la frente en alto · sin dudar · con firmeza | pendiente |
| 17 | 她小心翼翼地走在冰上。 / 她小心翼翼地走在冰上。 | tā xiǎo xīn yì yì de zǒu zài bīng shàng 。 **⚠ corregido a mano** (pinyinFor daba `tā xiǎo xīn yì yì dì zǒu zài bīng shàng 。`) | Caminó sobre el hielo con muchísimo cuidado. | con muchísimo cuidado | con pies de plomo · con mucho cuidado | pendiente |
| 18 | 别担心，一切顺其自然吧。 / 別擔心，一切順其自然吧。 | bié dān xīn ， yí qiè shùn qí zì rán ba 。 | No te preocupes, dejá que todo fluya. | dejá que todo fluya | dejá que todo siga su curso · dejá que las cosas sigan su curso | pendiente |
| 19 | 临走时，她依依不舍地望着老同学。 / 臨走時，她依依不捨地望著老同學。 | lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。 **⚠ corregido a mano** (pinyinFor daba `lín zǒu shí ， tā yī yī bù shě dì wàng zhe lǎo tóng xué 。`) | Al irse, miró a sus viejos compañeros sin querer separarse. | sin querer separarse | sin ganas de irse · con pena de despedirse | pendiente |
| 20 | 他的想法与众不同，大家都很吃惊。 / 他的想法與眾不同，大家都很吃驚。 | tā de xiǎng fǎ yǔ zhòng bù tóng ， dà jiā dōu hěn chī jīng 。 | Piensa distinto que todos, y eso sorprendió a la gente. | distinto que todos | diferente a todos · distinto a los demás | pendiente |

## Tanda 3 · los chengyu

| # | Chengyu (simp. / trad.) | Pinyin (el que se muestra) | Forma de diccionario | Nivel | Literal | Significado | Origen | Equivalente | Revisión |
|---|---|---|---|---|---|---|---|---|---|
| 21 | 塞翁失马 / 塞翁失馬 | sài wēng shī mǎ | = | aprox (no está en HSK 7-9) | el viejo de la frontera pierde un caballo | una desgracia puede traer algo bueno (la frase sigue 焉知非福) | Viene de una historia del Huainanzi (capítulo «Renjian xun»): a un anciano de la frontera se le escapa un caballo, y lo que parece una desgracia termina trayéndole algo bueno. | no hay mal que por bien no venga | pendiente |
| 22 | 对牛弹琴 / 對牛彈琴 | duì niú tán qín | = | aprox (no está en HSK 7-9) | tocar la cítara ante una vaca | hablarle a quien no puede entender | Viene del Lihuolun, atribuido a Mou Rong: Gongming Yi tocaba una melodía clásica ante una vaca, y la vaca siguió comiendo como si nada. | predicar en el desierto | pendiente |
| 23 | 缘木求鱼 / 緣木求魚 | yuán mù qiú yú | = | aprox (no está en HSK 7-9) | trepar a un árbol para buscar peces | buscar algo por el camino equivocado | Viene del Mencio («Liang Hui Wang shang»): Mencio le dice al rey Xuan de Qi que querer conseguir lo que desea con esos medios es como trepar a un árbol para buscar peces. | pedirle peras al olmo | pendiente |
| 24 | 囫囵吞枣 / 囫圇吞棗 | hú lún tūn zǎo | = | aprox (no está en HSK 7-9) | tragar el dátil entero | tragar sin masticar: aprender sin entender | — (sin origen en la ficha: ver «Origen: a confirmar») | — | pendiente |
| 25 | 沉鱼落雁 / 沉魚落雁 | chén yú luò yàn | = | aprox (no está en HSK 7-9) | los peces se hunden y los gansos caen | belleza deslumbrante (de una mujer) | La imagen está en el Zhuangzi («Qiwulun»), pero allí se usa para decir que la belleza de las personas no lo es para los peces ni para las aves, que huyen. Después pasó a elogiar la belleza de una mujer. | — | pendiente |
| 26 | 星火燎原 / 星火燎原 | xīng huǒ liáo yuán | = | aprox (no está en HSK 7-9) | una chispa quema la llanura | de una chispa nace un gran incendio | La imagen del fuego que se extiende por la llanura viene del Shangshu (capítulo «Pangeng»). | — | pendiente |
| 27 | 亦步亦趋 / 亦步亦趨 | yì bù yì qū | = | aprox (no está en HSK 7-9) | si él camina, camino; si él trota, troto | copiar a alguien en todo | Viene del Zhuangzi («Tian Zifang»): Yan Hui le dice a Confucio: "cuando el maestro camina, yo camino; cuando trota, yo troto". | — | pendiente |
| 28 | 雪上加霜 / 雪上加霜 | xuě shàng jiā shuāng | = | HSK 9 | escarcha sobre la nieve | una desgracia sobre otra | — | sobre llovido, mojado | pendiente |
| 29 | 一针见血 / 一針見血 | yì zhēn jiàn xiě **⚠ corregido a mano** (pinyinFor daba `yì zhēn jiàn xuè`) | yī zhēn jiàn xiě | aprox (no está en HSK 7-9) | una aguja y se ve la sangre | ir directo al punto | — | dar en el clavo | pendiente |
| 30 | 狼吞虎咽 / 狼吞虎嚥 | láng tūn hǔ yàn | = | aprox (no está en HSK 7-9) | el lobo traga, el tigre engulle | comer con voracidad | — | comer como un desaforado | pendiente |

## Tanda 3 · frases de ejemplo y huecos

| # | Frase (simp. / trad.) | Pinyin (pinyinFor) | Traducción | Hueco en español | Alternativas | Revisión |
|---|---|---|---|---|---|---|
| 21 | 他丢了工作，却找到了更好的，真是塞翁失马。 / 他丟了工作，卻找到了更好的，真是塞翁失馬。 | tā diū le gōng zuò ， què zhǎo dào le gèng hǎo de ， zhēn shì sài wēng shī mǎ 。 | Perdió el empleo, pero encontró uno mejor: un mal trae un bien. | un mal trae un bien | no hay mal que por bien no venga · a veces el mal trae algo bueno | pendiente |
| 22 | 跟他说这些话，简直是对牛弹琴。 / 跟他說這些話，簡直是對牛彈琴。 | gēn tā shuō zhè xiē huà ， jiǎn zhí shì duì niú tán qín 。 | Decirle estas cosas es como predicar en el desierto. | predicar en el desierto | hablarle a quien no entiende · hablar para las paredes | pendiente |
| 23 | 不努力就想成功，等于缘木求鱼。 / 不努力就想成功，等於緣木求魚。 | bù nǔ lì jiù xiǎng chéng gōng ， děng yú yuán mù qiú yú 。 | Querer triunfar sin esforzarse es pedirle peras al olmo. | pedirle peras al olmo | buscar por el camino equivocado · buscar peces en un árbol | pendiente |
| 24 | 学习不能囫囵吞枣，要弄懂内容。 / 學習不能囫圇吞棗，要弄懂內容。 | xué xí bù néng hú lún tūn zǎo ， yào nòng dǒng nèi róng 。 | Al estudiar no hay que tragar sin masticar: hay que entender el contenido. | tragar sin masticar | aprender sin entender · estudiar de memoria | pendiente |
| 25 | 她美得沉鱼落雁，大家都看呆了。 / 她美得沉魚落雁，大家都看呆了。 | tā měi de chén yú luò yàn ， dà jiā dōu kàn dāi le 。 **⚠ corregido a mano** (pinyinFor daba `tā měi dé chén yú luò yàn ， dà jiā dōu kàn dāi le 。`) | Era de una belleza deslumbrante y todos se quedaron mirándola. | belleza deslumbrante | belleza arrebatadora · hermosura sin igual | pendiente |
| 26 | 这个小小的环保活动后来星火燎原，传遍了全国。 / 這個小小的環保活動後來星火燎原，傳遍了全國。 | zhè ge xiǎo xiǎo de huán bǎo huó dòng hòu lái xīng huǒ liáo yuán ， chuán biàn le quán guó 。 | Esta pequeña campaña ambiental se fue extendiendo hasta llegar a todo el país. | se fue extendiendo | se propagó · creció como un incendio | pendiente |
| 27 | 他做什么都模仿老师，亦步亦趋。 / 他做什麼都模仿老師，亦步亦趨。 | tā zuò shén me dōu mó fǎng lǎo shī ， yì bù yì qū 。 | Imita al maestro en todo, siguiéndole los pasos. | siguiéndole los pasos | copiándolo en todo · sin pensar por sí mismo | pendiente |
| 28 | 他刚失恋，又生了病，真是雪上加霜。 / 他剛失戀，又生了病，真是雪上加霜。 | tā gāng shī liàn ， yòu shēng le bìng ， zhēn shì xuě shàng jiā shuāng 。 | Acababa de terminar con su pareja y se enfermó: una desgracia sobre otra. | una desgracia sobre otra | sobre llovido, mojado · para colmo de males | pendiente |
| 29 | 他的评论一针见血，大家都沉默了。 / 他的評論一針見血，大家都沉默了。 | tā de píng lùn yì zhēn jiàn xiě ， dà jiā dōu chén mò le 。 **⚠ corregido a mano** (pinyinFor daba `tā de píng lùn yì zhēn jiàn xuè ， dà jiā dōu chén mò le 。`) | Su comentario dio en el clavo y todos se quedaron callados. | dio en el clavo | fue directo al punto · fue muy certero | pendiente |
| 30 | 他饿坏了，狼吞虎咽地吃了三碗饭。 / 他餓壞了，狼吞虎嚥地吃了三碗飯。 | tā è huài le ， láng tūn hǔ yàn de chī le sān wǎn fàn 。 **⚠ corregido a mano** (pinyinFor daba `tā è huài le ， láng tūn hǔ yàn dì chī le sān wǎn fàn 。`) | Estaba muerto de hambre y se comió tres tazones de arroz como un desaforado. | como un desaforado | con voracidad · como un lobo hambriento | pendiente |

## Pinyin corregido a mano (地 adverbial, 得 de complemento y 血)

`pinyinFor` lee 地 como «dì» también cuando es la partícula que une un adverbio con el verbo (debe ser «de») 得 como «dé» también cuando es el complemento de grado (美得…: debe ser «de»; en 赢得 «dé» es correcto y no se toca) y 血 como «xuè» también en 一针见血 (debe ser «xiě»). **No se corrigió `pinyinFor`** (va aparte; ver `docs/pendientes-app.md`): estas entradas llevan `ej_py_corr` (frase de ejemplo) o `py_corr` (el chengyu) en `tools/chengyu/fuente.json`, que `build-chengyu.js` usa en lugar de `pinyinFor`; `check-chengyu.js` solo admite «地 dì → de» y «血 xuè → xiě» y «得 dé → de».

- **05 · 不以为然** (la frase) — `听了他的建议，经理不以为然地摇了摇头。`: pinyinFor `tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán dì yáo le yáo tóu 。` → se muestra `tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。`.
- **07 · 废寝忘食** (la frase) — `为了准备考试，他废寝忘食地复习。`: pinyinFor `wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí dì fù xí 。` → se muestra `wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。`.
- **09 · 一本正经** (la frase) — `他一本正经地说自己是外星人，大家都笑了。`: pinyinFor `tā yì běn zhèng jīng dì shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。` → se muestra `tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。`.
- **12 · 迫不及待** (la frase) — `他迫不及待地打开了礼物。`: pinyinFor `tā pò bù jí dài dì dǎ kāi le lǐ wù 。` → se muestra `tā pò bù jí dài de dǎ kāi le lǐ wù 。`.
- **14 · 全心全意** (la frase) — `她全心全意地爱着自己的家人。`: pinyinFor `tā quán xīn quán yì dì ài zhe zì jǐ de jiā rén 。` → se muestra `tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。`.
- **16 · 理直气壮** (la frase) — `他理直气壮地说，这不是他的错。`: pinyinFor `tā lǐ zhí qì zhuàng dì shuō ， zhè bú shì tā de cuò 。` → se muestra `tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。`.
- **17 · 小心翼翼** (la frase) — `她小心翼翼地走在冰上。`: pinyinFor `tā xiǎo xīn yì yì dì zǒu zài bīng shàng 。` → se muestra `tā xiǎo xīn yì yì de zǒu zài bīng shàng 。`.
- **19 · 依依不舍** (la frase) — `临走时，她依依不舍地望着老同学。`: pinyinFor `lín zǒu shí ， tā yī yī bù shě dì wàng zhe lǎo tóng xué 。` → se muestra `lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。`.
- **25 · 沉鱼落雁** (la frase) — `她美得沉鱼落雁，大家都看呆了。`: pinyinFor `tā měi dé chén yú luò yàn ， dà jiā dōu kàn dāi le 。` → se muestra `tā měi de chén yú luò yàn ， dà jiā dōu kàn dāi le 。`.
- **29 · 一针见血** (el chengyu): pinyinFor `yì zhēn jiàn xuè` → se muestra `yì zhēn jiàn xiě`.
- **29 · 一针见血** (la frase) — `他的评论一针见血，大家都沉默了。`: pinyinFor `tā de píng lùn yì zhēn jiàn xuè ， dà jiā dōu chén mò le 。` → se muestra `tā de píng lùn yì zhēn jiàn xiě ， dà jiā dōu chén mò le 。`.
- **30 · 狼吞虎咽** (la frase) — `他饿坏了，狼吞虎咽地吃了三碗饭。`: pinyinFor `tā è huài le ， láng tūn hǔ yàn dì chī le sān wǎn fàn 。` → se muestra `tā è huài le ， láng tūn hǔ yàn de chī le sān wǎn fàn 。`.

## Pinyin: dónde el que se muestra difiere de la forma de diccionario

- **不翼而飞**: se muestra `bú yì ér fēi` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `bù yì ér fēi`. Solo cambia el tono de 不 (cambio de tono, no un error).
- **一本正经**: se muestra `yì běn zhèng jīng` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `yī běn zhèng jīng`. Solo cambia el tono de 一 (cambio de tono, no un error).
- **一针见血**: se muestra `yì zhēn jiàn xiě` (lo de `pinyinFor` con la corrección declarada de arriba, igual que la línea del lector); forma de diccionario `yī zhēn jiàn xiě`. Solo cambia el tono de 一 (cambio de tono, no un error).

## Origen: a confirmar

La ficha muestra `origen` **solo donde se pudo dar con seguridad**; todo sigue `pendiente`. Acá, lo que se citó y lo que hay que confirmar:

- **06 · 彬彬有礼** — ficha: «Viene de una frase de las Analectas (capítulo «Yong Ye») que dice que la persona ideal equilibra lo natural y lo cultivado: «wén zhì bīn bīn».» · (a confirmar)
- **17 · 小心翼翼** — ficha: «Aparece en el Shijing (Libro de las Odas), en un poema sobre el rey Wen, para decir que era cuidadoso y respetuoso.» · (a confirmar)
- **21 · 塞翁失马** — ficha: «Viene de una historia del Huainanzi (capítulo «Renjian xun»): a un anciano de la frontera se le escapa un caballo, y lo que parece una desgracia termina trayéndole algo bueno.» · Tu nota: 淮南子. Agregué el capítulo (人间训) y la historia del caballo; a confirmar.
- **22 · 对牛弹琴** — ficha: «Viene del Lihuolun, atribuido a Mou Rong: Gongming Yi tocaba una melodía clásica ante una vaca, y la vaca siguió comiendo como si nada.» · Tu nota: 牟融《理惑论》. Agregué la anécdota de Gongming Yi (公明仪); a confirmar.
- **23 · 缘木求鱼** — ficha: «Viene del Mencio («Liang Hui Wang shang»): Mencio le dice al rey Xuan de Qi que querer conseguir lo que desea con esos medios es como trepar a un árbol para buscar peces.» · Tu nota: 孟子·梁惠王上. Esa línea no está en el Mencio de la app (solo 3 líneas de 梁惠王上); a confirmar.
- **24 · 囫囵吞枣** — **sin origen en la ficha** · Tu nota: 白珽《湛渊静语》. No estoy seguro de que la expresión aparezca ahí (también se citan el 碧岩录 y el 朱子语类), por eso la ficha NO trae origen. A confirmar.
- **25 · 沉鱼落雁** — ficha: «La imagen está en el Zhuangzi («Qiwulun»), pero allí se usa para decir que la belleza de las personas no lo es para los peces ni para las aves, que huyen. Después pasó a elogiar la belleza de una mujer.» · Tu nota: 庄子·齐物论. Agregué el matiz del texto original; a confirmar.
- **26 · 星火燎原** — ficha: «La imagen del fuego que se extiende por la llanura viene del Shangshu (capítulo «Pangeng»).» · Tu nota: 尚书·盘庚. La forma de cuatro caracteres es posterior; a confirmar.
- **27 · 亦步亦趋** — ficha: «Viene del Zhuangzi («Tian Zifang»): Yan Hui le dice a Confucio: "cuando el maestro camina, yo camino; cuando trota, yo troto".» · Tu nota: 庄子·田子方. Texto de la ficha según tu corrección (Yan Hui le dice a Confucio); a confirmar.

## Fuera de este PR

- Con la tanda 3 la lista aprobada (30 chengyu) queda completa.
- Enlazar la ficha con el texto original en el lector de Clásicos (p. ej. 缘木求鱼 → Mencio): esa línea no está hoy en `Clasicos-Mengzi`.
- Los 谚语.
- Un quiz «chengyu → significado» en el lector: hoy el quiz es el de los otros clásicos (frase con hueco y 3 chengyu como opciones).
