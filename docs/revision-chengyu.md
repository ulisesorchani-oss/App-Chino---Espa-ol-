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

- **Alcance:** solo chengyu de 4 caracteres, en 3 tandas de 10 (lista aprobada). Esta hoja cubre la tanda 1 y la tanda 2. Los 谚语 quedan para una etapa posterior.
- **Nivel:** sale de `data/hsk7.json`, `hsk8.json` y `hsk9.json` (`HSK 7`, `HSK 8`, `HSK 9`). Si el chengyu no está en esa lista, `aprox` («nivel aproximado», visible en la ficha). El validador no deja que el nivel difiera de esos archivos.
- **Tradicional:** OpenCC `s2tw`, del chengyu y de la frase de ejemplo (el validador lo repite).
- **Pinyin:** `pinyinFor(texto, 'hsk')` (la convención del lector: una sílaba por carácter, con el cambio de tono de 一 y 不). Donde difiere de la forma de diccionario se anota al lado (columna «Forma de diccionario»). Solo el pinyin de las frases con 地 adverbial está **corregido a mano** (`ej_py_corr`; sección «Pinyin del ejemplo corregido a mano»).
- **Hoy (práctica de huecos):** en chino el hueco es el chengyu entero dentro de la frase de ejemplo; en español, el fragmento de la frase que lo traduce (`hueco_es`), con sus alternativas. El equivalente en español entra como alternativa solo cuando encaja en esa frase.
- **Escrito por nosotros (a revisar):** las frases de ejemplo y su traducción, el «literal» de cada ficha, los rótulos de bloque (第一组, 第二组), la presentación y los textos de la ficha. `origen` solo está donde se pudo dar con seguridad.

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
| 12 | 他迫不及待地打开了礼物。 / 他迫不及待地打開了禮物。 | tā pò bù jí dài de dǎ kāi le lǐ wù 。 **⚠ corregido a mano** (pinyinFor daba `tā pò bù jí dài dì dǎ kāi le lǐ wù 。`) | Abrió el regalo sin poder esperar. | sin poder esperar | impaciente · sin aguantar la espera | pendiente |
| 13 | 对她来说，赢得这场比赛轻而易举。 / 對她來說，贏得這場比賽輕而易舉。 | duì tā lái shuō ， yíng dé zhè chǎng bǐ sài qīng ér yì jǔ 。 | Para ella, ganar este partido fue facilísimo. | facilísimo | pan comido · muy fácil | pendiente |
| 14 | 她全心全意地爱着自己的家人。 / 她全心全意地愛著自己的家人。 | tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。 **⚠ corregido a mano** (pinyinFor daba `tā quán xīn quán yì dì ài zhe zì jǐ de jiā rén 。`) | Ama a su familia de todo corazón. | de todo corazón | con todo su corazón · con entrega total | pendiente |
| 15 | 经过三年努力，他终于如愿以偿，考上了大学。 / 經過三年努力，他終於如願以償，考上了大學。 | jīng guò sān nián nǔ lì ， tā zhōng yú rú yuàn yǐ cháng ， kǎo shàng le dà xué 。 | Tras tres años de esfuerzo, por fin vio cumplido su deseo y entró a la universidad. | vio cumplido su deseo | se le cumplió el deseo · logró lo que quería | pendiente |
| 16 | 他理直气壮地说，这不是他的错。 / 他理直氣壯地說，這不是他的錯。 | tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。 **⚠ corregido a mano** (pinyinFor daba `tā lǐ zhí qì zhuàng dì shuō ， zhè bú shì tā de cuò 。`) | Dijo, muy seguro de tener razón, que no era culpa suya. | muy seguro de tener razón | con la frente en alto · sin dudar · con firmeza | pendiente |
| 17 | 她小心翼翼地走在冰上。 / 她小心翼翼地走在冰上。 | tā xiǎo xīn yì yì de zǒu zài bīng shàng 。 **⚠ corregido a mano** (pinyinFor daba `tā xiǎo xīn yì yì dì zǒu zài bīng shàng 。`) | Caminó sobre el hielo con muchísimo cuidado. | con muchísimo cuidado | con pies de plomo · con mucho cuidado | pendiente |
| 18 | 别担心，一切顺其自然吧。 / 別擔心，一切順其自然吧。 | bié dān xīn ， yí qiè shùn qí zì rán ba 。 | No te preocupes, dejá que todo fluya. | dejá que todo fluya | dejá que todo siga su curso · dejá que las cosas sigan su curso | pendiente |
| 19 | 临走时，她依依不舍地望着老同学。 / 臨走時，她依依不捨地望著老同學。 | lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。 **⚠ corregido a mano** (pinyinFor daba `lín zǒu shí ， tā yī yī bù shě dì wàng zhe lǎo tóng xué 。`) | Al irse, miró a sus viejos compañeros sin querer separarse. | sin querer separarse | sin ganas de irse · con pena de despedirse | pendiente |
| 20 | 他的想法与众不同，大家都很吃惊。 / 他的想法與眾不同，大家都很吃驚。 | tā de xiǎng fǎ yǔ zhòng bù tóng ， dà jiā dōu hěn chī jīng 。 | Su idea es distinta a las demás y todos se sorprendieron. | distinta a las demás | diferente de las otras · poco común | pendiente |

## Pinyin del ejemplo corregido a mano (地 adverbial)

`pinyinFor` lee 地 como «dì» también cuando es la partícula que une un adverbio con el verbo; debe ser «de». **No se corrigió `pinyinFor`** (va aparte; ver `docs/pendientes-app.md`): estas frases llevan `ej_py_corr` en `tools/chengyu/fuente.json`, que `build-chengyu.js` usa en lugar de `pinyinFor` y `check-chengyu.js` limita a «地 dì → de».

- **05 · 不以为然** — `听了他的建议，经理不以为然地摇了摇头。`: pinyinFor `tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán dì yáo le yáo tóu 。` → se muestra `tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。`.
- **07 · 废寝忘食** — `为了准备考试，他废寝忘食地复习。`: pinyinFor `wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí dì fù xí 。` → se muestra `wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。`.
- **09 · 一本正经** — `他一本正经地说自己是外星人，大家都笑了。`: pinyinFor `tā yì běn zhèng jīng dì shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。` → se muestra `tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。`.
- **12 · 迫不及待** — `他迫不及待地打开了礼物。`: pinyinFor `tā pò bù jí dài dì dǎ kāi le lǐ wù 。` → se muestra `tā pò bù jí dài de dǎ kāi le lǐ wù 。`.
- **14 · 全心全意** — `她全心全意地爱着自己的家人。`: pinyinFor `tā quán xīn quán yì dì ài zhe zì jǐ de jiā rén 。` → se muestra `tā quán xīn quán yì de ài zhe zì jǐ de jiā rén 。`.
- **16 · 理直气壮** — `他理直气壮地说，这不是他的错。`: pinyinFor `tā lǐ zhí qì zhuàng dì shuō ， zhè bú shì tā de cuò 。` → se muestra `tā lǐ zhí qì zhuàng de shuō ， zhè bú shì tā de cuò 。`.
- **17 · 小心翼翼** — `她小心翼翼地走在冰上。`: pinyinFor `tā xiǎo xīn yì yì dì zǒu zài bīng shàng 。` → se muestra `tā xiǎo xīn yì yì de zǒu zài bīng shàng 。`.
- **19 · 依依不舍** — `临走时，她依依不舍地望着老同学。`: pinyinFor `lín zǒu shí ， tā yī yī bù shě dì wàng zhe lǎo tóng xué 。` → se muestra `lín zǒu shí ， tā yī yī bù shě de wàng zhe lǎo tóng xué 。`.

## Pinyin: dónde el que se muestra difiere de la forma de diccionario

- **不翼而飞**: se muestra `bú yì ér fēi` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `bù yì ér fēi`. Solo cambia el tono de 不 (cambio de tono, no un error).
- **一本正经**: se muestra `yì běn zhèng jīng` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `yī běn zhèng jīng`. Solo cambia el tono de 一 (cambio de tono, no un error).

## Fuera de este PR

- Las tandas que faltan (2 y 3), cada una en su propia rama.
- Los 谚语.
- Un quiz «chengyu → significado» en el lector: hoy el quiz es el de los otros clásicos (frase con hueco y 3 chengyu como opciones).
