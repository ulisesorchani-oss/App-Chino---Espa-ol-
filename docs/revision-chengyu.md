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

- **Alcance:** solo chengyu de 4 caracteres, en 3 tandas de 10 (lista aprobada). Esta hoja cubre la tanda 1. Los 谚语 quedan para una etapa posterior.
- **Nivel:** sale de `data/hsk7.json`, `hsk8.json` y `hsk9.json` (`HSK 7`, `HSK 8`, `HSK 9`). Si el chengyu no está en esa lista, `aprox` («nivel aproximado», visible en la ficha). El validador no deja que el nivel difiera de esos archivos.
- **Tradicional:** OpenCC `s2tw`, del chengyu y de la frase de ejemplo (el validador lo repite).
- **Pinyin:** `pinyinFor(texto, 'hsk')` (la convención del lector: una sílaba por carácter, con el cambio de tono de 一 y 不). Donde difiere de la forma de diccionario se anota al lado (columna «Forma de diccionario»). Solo el pinyin de las frases con 地 adverbial está **corregido a mano** (`ej_py_corr`; sección «Pinyin del ejemplo corregido a mano»).
- **Hoy (práctica de huecos):** en chino el hueco es el chengyu entero dentro de la frase de ejemplo; en español, el fragmento de la frase que lo traduce (`hueco_es`), con sus alternativas. El equivalente en español entra como alternativa solo cuando encaja en esa frase.
- **Escrito por nosotros (a revisar):** las frases de ejemplo y su traducción, el «literal» de cada ficha, los rótulos de bloque (第一组), la presentación y los textos de la ficha. `origen` solo está donde se pudo dar con seguridad.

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
| 04 | 不过是一只小虫，没必要大惊小怪。 / 不過是一隻小蟲，沒必要大驚小怪。 | bú guò shì yì zhī xiǎo chóng ， méi bì yào dà jīng xiǎo guài 。 | Es solo un bichito, no es para tanto. | no es para tanto | hacer una tormenta en un vaso de agua · exagerar | pendiente |
| 05 | 听了他的建议，经理不以为然地摇了摇头。 / 聽了他的建議，經理不以為然地搖了搖頭。 | tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。 **⚠ corregido a mano** (pinyinFor daba `tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán dì yáo le yáo tóu 。`) | Al oír su propuesta, el gerente negó con la cabeza, en desacuerdo. | en desacuerdo | sin darle valor · sin estar de acuerdo · con desaprobación | pendiente |
| 06 | 这个年轻人彬彬有礼，大家都喜欢他。 / 這個年輕人彬彬有禮，大家都喜歡他。 | zhè ge nián qīng rén bīn bīn yǒu lǐ ， dà jiā dōu xǐ huan tā 。 | Este joven es educado y a todos les cae bien. | educado | cortés · amable · de buenos modales | pendiente |
| 07 | 为了准备考试，他废寝忘食地复习。 / 為了準備考試，他廢寢忘食地複習。 | wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。 **⚠ corregido a mano** (pinyinFor daba `wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí dì fù xí 。`) | Para preparar el examen, estudia olvidándose de comer y dormir. | olvidándose de comer y dormir | sin comer ni dormir · olvidándose de comer y de dormir | pendiente |
| 08 | 我放在桌上的钱包不翼而飞了！ / 我放在桌上的錢包不翼而飛了！ | wǒ fàng zài zhuō shàng de qián bāo bú yì ér fēi le ！ | ¡La billetera que dejé en la mesa desapareció sin dejar rastro! | desapareció sin dejar rastro | se la tragó la tierra · se esfumó | pendiente |
| 09 | 他一本正经地说自己是外星人，大家都笑了。 / 他一本正經地說自己是外星人，大家都笑了。 | tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。 **⚠ corregido a mano** (pinyinFor daba `tā yì běn zhèng jīng dì shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。`) | Dijo con toda seriedad que era un extraterrestre, y todos se rieron. | con toda seriedad | con total seriedad · con cara seria · muy serio | pendiente |
| 10 | 别听他的，他是在胡说八道。 / 別聽他的，他是在胡說八道。 | bié tīng tā de ， tā shì zài hú shuō bā dào 。 | No le hagas caso: está diciendo disparates. | diciendo disparates | diciendo pavadas · diciendo tonterías | pendiente |

## Pinyin del ejemplo corregido a mano (地 adverbial)

`pinyinFor` lee 地 como «dì» también cuando es la partícula que une un adverbio con el verbo; debe ser «de». **No se corrigió `pinyinFor`** (va aparte; ver `docs/pendientes-app.md`): estas frases llevan `ej_py_corr` en `tools/chengyu/fuente.json`, que `build-chengyu.js` usa en lugar de `pinyinFor` y `check-chengyu.js` limita a «地 dì → de».

- **05 · 不以为然** — `听了他的建议，经理不以为然地摇了摇头。`: pinyinFor `tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán dì yáo le yáo tóu 。` → se muestra `tīng le tā de jiàn yì ， jīng lǐ bù yǐ wéi rán de yáo le yáo tóu 。`.
- **07 · 废寝忘食** — `为了准备考试，他废寝忘食地复习。`: pinyinFor `wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí dì fù xí 。` → se muestra `wèi le zhǔn bèi kǎo shì ， tā fèi qǐn wàng shí de fù xí 。`.
- **09 · 一本正经** — `他一本正经地说自己是外星人，大家都笑了。`: pinyinFor `tā yì běn zhèng jīng dì shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。` → se muestra `tā yì běn zhèng jīng de shuō zì jǐ shì wài xīng rén ， dà jiā dōu xiào le 。`.

## Pinyin: dónde el que se muestra difiere de la forma de diccionario

- **不翼而飞**: se muestra `bú yì ér fēi` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `bù yì ér fēi`. Solo cambia el tono de 不 (cambio de tono, no un error).
- **一本正经**: se muestra `yì běn zhèng jīng` (lo que da `pinyinFor`, igual que la línea del lector); forma de diccionario `yī běn zhèng jīng`. Solo cambia el tono de 一 (cambio de tono, no un error).

## Fuera de este PR

- Las tandas que faltan (2 y 3), cada una en su propia rama.
- Los 谚语.
- Un quiz «chengyu → significado» en el lector: hoy el quiz es el de los otros clásicos (frase con hueco y 3 chengyu como opciones).
