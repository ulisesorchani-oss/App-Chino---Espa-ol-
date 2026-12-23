# Lecturas tipo examen · HSK 4 · hoja de revisión

GENERADA por `tools/build-readings-examen.js` (no editar a mano). Nivel aproximado, no oficial. Los textos son originales, escritos para la app. `revision`: `pendiente` (sin revisar) · `revisado` (lo revisó el autor de la app) · `nativo` (lo confirmó una profesora o un hablante; exige `revisor`).

**Lista de referencia: HSK 3.0 (GF0025-2021)**, tal como está embebida en la app (`EMBEDDED_MODULE_DATA`): HSK 1–4 acumulado = 3166 palabras (HSK 1 = 497 · 1–2 = 1244 · 1–3 = 2193 · 1–9 = 10944). El encabezado de `data-embedded.js` avisa que HSK 4–9 no se re-verificó contra el original, así que «no está» significa «no está en la lista de la app».

**Regla de nivel (por palabras):** una palabra está dentro si figura en HSK 1..n (simplificado o tradicional, con erhua 儿 y partes fijas de patrones como …分之…) o se arma con palabras de la lista; si la lista la pone en un nivel más alto (毛笔 = HSK 5) está fuera aunque sus caracteres sean conocidos. Los nombres propios no cuentan. `*` = fuera de nivel. Detalle en `tools/lecturas-examen/nivel.js`.

| Tipo | Cobertura mínima | Tope de palabras fuera de nivel |
|---|---|---|
| `examen` | 90 % | 5 |
| `estudio` | 80 % | sin tope (entra solo como estudio, no en la práctica de examen) |

## Verificación contra las listas embebidas

| Tradicional | Simplificado | Nivel en la lista | Significado en la lista | ¿Dentro de HSK 4? |
|---|---|---|---|---|
| 悄悄 | 悄悄 | HSK 5 | Silenciosamente | **no** * |
| 擦 | 擦 | HSK 4 | Frotar | sí |
| 郊區 | 郊区 | HSK 5 | Suburbios | **no** * |
| 視頻 | 视频 | HSK 5 | Video | **no** * |
| 春聯 | 春联 | **no está** | — | **no** * |
| 毛筆 | 毛笔 | HSK 5 | Pincel chino | **no** * |
| 氣氛 | 气氛 | HSK 6 | Ambiente | **no** * |
| 現成 | 现成 | HSK 9 | Ya hecho; listo para usar | **no** * |
| 橫批 | 横批 | **no está** | — | **no** * |
| 婚禮 | 婚礼 | HSK 4 | Boda | sí |
| 晚點 | 晚点 | HSK 4 | Retrasado (transporte) | sí |
| 堵車 | 堵车 | HSK 4 | Tráfico | sí |
| 座位 | 座位 | HSK 2 | Asiento | sí |
| 省 | 省 | HSK 2 | Provincia | sí |

Nota: la lista registra 省 solo como «provincia» (HSK 2); el sentido «ahorrar» del texto 4 comparte la entrada pero no está registrado como tal. Decisión de la revisión: 省 va sin *.

---

## 1. 🚄 错过的火车 / 錯過的火車 — El tren que se fue

`rx-h4-tren` · narración · HSK 4 · tipo: `examen` · revision: revisado

### Tabla de control

| Control | Resultado |
|---|---|
| Largo | 146 hanzi (rango HSK 4: 120–200) |
| Nivel por palabras (HSK 3.0 (GF0025-2021), HSK 1–4) | 97.0 % (mínimo 90 %) · 99 palabras |
| Palabras fuera de nivel en el texto | 口气* (HSK 8) · 擦汗* (no está) · 悄悄* (HSK 5) — 3 de 5 permitidas |
| Chino | revisado por el docente; sin confirmación de hablante nativo |
| Nombres propios (no cuentan) | 小林 · 上海 |
| Coincidencias con palabra de nivel más alto, revisadas (cuentan como dentro) | — |
| Declaradas fuera de nivel a mano (el cálculo las da como dentro; cuentan como fuera) | — |
| Glosario | 11 palabras, 3 con * |
| Frase buscada 1 | «他一边擦汗，一边悄悄找座位» → sin coincidencia exacta (resultados sin relación) |
| Frase buscada 2 | «到火车站的时候，火车已经开走了» → sin coincidencia exacta (solo páginas generales sobre perder un tren) |

### Texto

| 简体 | 繁體 (s2tw) | Español |
|---|---|---|
| 小林要去上海参加朋友的婚礼。早上六点他就出门了，可是路上堵车，到火车站的时候，火车已经开走了。 | 小林要去上海參加朋友的婚禮。早上六點他就出門了，可是路上堵車，到火車站的時候，火車已經開走了。 | Xiao Lin va a Shanghái a la boda de un amigo. Salió de casa a las seis de la mañana, pero había mucho tránsito en el camino y, cuando llegó a la estación, el tren ya se había ido. |
| 他很着急，马上给朋友打电话。朋友笑着说：“别担心，婚礼下午才开始，你坐下一班车吧。” | 他很著急，馬上給朋友打電話。朋友笑著說：“別擔心，婚禮下午才開始，你坐下一班車吧。” | Muy nervioso, llamó enseguida a su amigo. El amigo le dijo, riendo: «No te preocupes, la boda empieza recién por la tarde; tomá el próximo tren». |
| 他松了一口气，在车站旁边的小饭馆吃了一碗面。没想到下一班车也晚点了一个小时。他到的时候，婚礼已经开始了，他一边擦汗，一边悄悄找座位，可是大家还是都看见了他。 | 他鬆了一口氣，在車站旁邊的小飯館吃了一碗麵。沒想到下一班車也晚點了一個小時。他到的時候，婚禮已經開始了，他一邊擦汗，一邊悄悄找座位，可是大家還是都看見了他。 | Suspiró aliviado y comió un tazón de fideos en un restaurante chico cerca de la estación. Pero, para sorpresa suya, el siguiente tren también se retrasó una hora. Cuando llegó, la boda ya había empezado; mientras se secaba el sudor buscaba su asiento sin hacer ruido, pero igual todos lo vieron. |

### Comprensión (✅ = correcta)

1. **¿Por qué Xiao Lin perdió el primer tren?** _(detalle)_
   - A) ✅ Había mucho tránsito en el camino. — El texto dice que salió a las seis, pero «路上堵车» (había mucho tránsito en el camino).
   - B) Salió de su casa demasiado tarde. — Salió temprano, a las seis de la mañana.
   - C) Se equivocó de estación. — Llegó a la estación correcta; el tren ya había salido.
   - D) Su amigo lo llamó por teléfono. — La llamada ocurre después de perder el tren, no antes.

2. **¿Qué pasó al final?** _(idea)_
   - A) ✅ Llegó cuando la boda ya había empezado. — Último párrafo: «他到的时候，婚礼已经开始了».
   - B) Llegó a la boda antes que los invitados. — El segundo tren también se retrasó, así que llegó tarde.
   - C) Se volvió a su casa sin ir a la boda. — Sí fue a la boda: buscó asiento y todos lo vieron.
   - D) Esperó a su amigo en la estación. — Quien lo esperaba era la boda; no hay nadie en la estación.

_(En pantalla el orden de las opciones se baraja; acá la correcta va primera.)_

### Banco de palabras

| # | Frase con hueco | Respuesta |
|---|---|---|
| 1 | 路上＿＿，到火车站的时候，火车已经开走了 | **堵车** |
| 2 | 他很＿＿，马上给朋友打电话 | **着急** |
| 3 | 在车站旁边的小饭馆吃了一＿＿面 | **碗** |
| 4 | 没想到下一班车也＿＿了一个小时 | **晚点** |
| 5 | 他到的时候，婚礼已经＿＿了 | **开始** |
| 6 | 他一边＿＿汗，一边悄悄找座位 | **擦** |

Palabras del banco: 堵车 · 着急 · 碗 · 晚点 · 开始 · 擦 · 护照 · 机场 (sobrantes: 护照 · 机场)

### Palabras parecidas

1. 别＿＿，婚礼下午才开始，你坐下一班车吧。  →  ✅ 担心 · ❌ 关心 · ❌ 小心
   - 担心 es «preocuparse»; 关心 es «interesarse por alguien, cuidar de él» y 小心 es «tener cuidado». Solo 担心 encaja con «别… (no te preocupes)».

### Glosario (* = fuera de nivel)

| 简体 | 繁體 | Categoría | Español | Nivel en la lista |
|---|---|---|---|---|
| 参加 | 參加 | verbo | asistir, participar en | HSK 2 |
| 婚礼 | 婚禮 | sustantivo | la boda | HSK 4 |
| 堵车 | 堵車 | verbo | haber mucho tránsito | HSK 4 |
| 着急 | 著急 | adjetivo | estar impaciente, nervioso | HSK 4 |
| 晚点 | 晚點 | verbo | retrasarse (un transporte) | HSK 4 |
| 松了一口气* | 鬆了一口氣* | expresión | suspirar aliviado | no está |
| 没想到 | 沒想到 | expresión | no imaginaba que; para sorpresa suya | HSK 4 |
| 一边…一边… | 一邊…一邊… | estructura | mientras…, a la vez que… | no está (se arma con palabras del nivel) |
| 擦汗* | 擦汗* | expresión | secarse el sudor | no está |
| 悄悄* | 悄悄* | adverbio | en silencio, sin hacer ruido | HSK 5 |
| 座位 | 座位 | sustantivo | el asiento | HSK 2 |

### Capa 2 (opcional)

- Nota: **他一边擦汗，一边找座位。** — 一边…一边… une dos acciones simultáneas: «mientras se secaba el sudor, buscaba asiento».
- Colocación: **参加婚礼** (參加婚禮) — asistir a una boda
- Colocación: **松了一口气** (鬆了一口氣) — suspirar aliviado

---

## 2. 📱 你每天用多长时间手机？ / 你每天用多長時間手機？ — ¿Cuánto tiempo usás el celular por día?

`rx-h4-encuesta` · expositivo · HSK 4 · tipo: `examen` · revision: revisado

### Tabla de control

| Control | Resultado |
|---|---|
| Largo | 146 hanzi (rango HSK 4: 120–200) |
| Nivel por palabras (HSK 3.0 (GF0025-2021), HSK 1–4) | 98.0 % (mínimo 90 %) · 102 palabras |
| Palabras fuera de nivel en el texto | 聊天* (no está) · 视频* (HSK 5) — 2 de 5 permitidas |
| Chino | revisado por el docente; sin confirmación de hablante nativo |
| Nombres propios (no cuentan) | — |
| Coincidencias con palabra de nivel más alto, revisadas (cuentan como dentro) | — |
| Declaradas fuera de nivel a mano (el cálculo las da como dentro; cuentan como fuera) | — |
| Glosario | 11 palabras, 2 con * |
| Frase buscada 1 | «百分之四十的学生每天用手机超过五个小时» → sin coincidencia exacta (solo encuestas reales con otras cifras) |
| Frase buscada 2 | «睡觉前一个小时把手机放在别的房间里» → sin coincidencia exacta (consejos generales de sueño, otra redacción) |

### Texto

| 简体 | 繁體 (s2tw) | Español |
|---|---|---|
| 一所大学最近调查了三百名学生，问他们每天用多长时间手机。 | 一所大學最近調查了三百名學生，問他們每天用多長時間手機。 | Una universidad encuestó hace poco a trescientos estudiantes y les preguntó cuánto tiempo usan el celular por día. |
| 结果发现，百分之四十的学生每天用手机超过五个小时，百分之三十五的学生用三到五个小时，其他学生用得比较少。大部分同学用手机聊天、看视频和查资料。 | 結果發現，百分之四十的學生每天用手機超過五個小時，百分之三十五的學生用三到五個小時，其他學生用得比較少。大部分同學用手機聊天、看視頻和查資料。 | El resultado: el 40 % de los estudiantes usa el celular más de cinco horas por día, el 35 % lo usa de tres a cinco horas y los demás lo usan relativamente poco. La mayoría usa el celular para chatear, ver videos y buscar información. |
| 调查还发现，晚上十一点以后还在玩手机的学生，第二天上课时更容易觉得累。老师建议大家睡觉前一个小时把手机放在别的房间里。 | 調查還發現，晚上十一點以後還在玩手機的學生，第二天上課時更容易覺得累。老師建議大家睡覺前一個小時把手機放在別的房間裡。 | La encuesta también mostró que los estudiantes que siguen pegados al celular después de las once de la noche se sienten más cansados en clase al día siguiente. El docente recomienda dejar el celular en otra habitación una hora antes de dormir. |

### Comprensión (✅ = correcta)

1. **¿Qué porcentaje de los estudiantes usa el celular más de cinco horas por día?** _(detalle)_
   - A) ✅ El 40 % — Segundo párrafo: «百分之四十的学生每天用手机超过五个小时».
   - B) El 35 % — El 35 % es el grupo que lo usa de tres a cinco horas.
   - C) El 25 % — El 25 % no aparece en el texto; es lo que queda para «los demás» si se suman los otros dos grupos.
   - D) El 75 % — El 75 % sería la suma de los dos primeros grupos (más de tres horas), no solo el de más de cinco.

2. **¿Qué recomienda el docente?** _(idea)_
   - A) ✅ Dejar el celular en otra habitación antes de dormir. — Última oración: «老师建议大家睡觉前一个小时把手机放在别的房间里» (recomienda dejar el celular en otra habitación una hora antes de dormir).
   - B) Usar el celular solo para estudiar. — El texto no habla de limitar el celular a los estudios; solo menciona para qué lo usan.
   - C) Apagar el celular durante las clases. — No se menciona nada sobre las clases, sino sobre la noche antes de dormir.
   - D) Comprarse un celular nuevo. — Ninguna parte del texto sugiere comprar un celular.

_(En pantalla el orden de las opciones se baraja; acá la correcta va primera.)_

### Banco de palabras

| # | Frase con hueco | Respuesta |
|---|---|---|
| 1 | 一所大学最近＿＿了三百名学生 | **调查** |
| 2 | 百分之四十的学生每天用手机＿＿五个小时 | **超过** |
| 3 | 其他学生用得＿＿少 | **比较** |
| 4 | 大部分同学用手机聊天、看视频和＿＿资料 | **查** |
| 5 | 第二天上课时更容易觉得＿＿ | **累** |
| 6 | 老师＿＿大家睡觉前一个小时把手机放在别的房间里 | **建议** |

Palabras del banco: 调查 · 超过 · 比较 · 查 · 累 · 建议 · 比赛 · 照片 (sobrantes: 比赛 · 照片)

### Palabras parecidas

1. 百分之四十的学生每天用手机＿＿五个小时。  →  ✅ 超过 · ❌ 经过 · ❌ 通过
   - 超过 = «pasar de, superar» (una cantidad). 经过 = «pasar por, atravesar» y 通过 = «pasar a través de; por medio de»: no sirven para comparar con una cifra.
2. 老师建议大家睡觉前一个小时把手机放在＿＿房间里。  →  ✅ 别的 · ✅ 其他 · ❌ 另外
   - 别的 y 其他 significan «otro/otros» y ambos funcionan aquí. 另外 es «además, por otra parte» y no se pone delante de «房间».

### Glosario (* = fuera de nivel)

| 简体 | 繁體 | Categoría | Español | Nivel en la lista |
|---|---|---|---|---|
| 调查 | 調查 | verbo / sustantivo | encuestar; la encuesta | HSK 3 |
| 超过 | 超過 | verbo | superar, pasar de | HSK 2 |
| 百分之 | 百分之 | estructura | por ciento (百分之四十 = 40 %) | no está (se arma con palabras del nivel) |
| 其他 | 其他 | pronombre | los demás, otros | HSK 2 |
| 比较 | 比較 | adverbio | relativamente, bastante | HSK 3 |
| 大部分 | 大部分 | sustantivo | la mayor parte | HSK 2 |
| 聊天* | 聊天* | verbo | charlar, chatear | no está |
| 查资料 | 查資料 | expresión | buscar información | no está (se arma con palabras del nivel) |
| 容易 | 容易 | adjetivo | fácil; propenso a | HSK 3 |
| 建议 | 建議 | verbo | recomendar, sugerir | HSK 3 |
| 视频* | 視頻* | sustantivo | el video | HSK 5 |

### Capa 2 (opcional)

- Nota: **百分之四十** — Los porcentajes se dicen 百分之 + número: 百分之四十 = 40 %.
- Colocación: **做调查** (做調查) — hacer una encuesta
- Colocación: **查资料** (查資料) — buscar información

---

## 3. 🧧 贴春联 / 貼春聯 — Pegar los pareados de Año Nuevo Chino

`rx-h4-chunlian` · cultural · HSK 4 · tipo: `estudio` (fuera de la práctica de examen) · revision: revisado

### Tabla de control

| Control | Resultado |
|---|---|
| Largo | 157 hanzi (rango HSK 4: 120–200) |
| Nivel por palabras (HSK 3.0 (GF0025-2021), HSK 1–4) | 89.7 % (mínimo 80 %) · 117 palabras |
| Palabras fuera de nivel en el texto | 春联* (no está) · 相配* (no está) · 横* (HSK 6) · 毛笔* (HSK 5) · 现成* (HSK 9) · 气氛* (HSK 6) — 6 (sin tope) |
| Chino | revisado por el docente; sin confirmación de hablante nativo |
| Nombres propios (no cuentan) | — |
| Coincidencias con palabra de nivel más alto, revisadas (cuentan como dentro) | 都会 |
| Declaradas fuera de nivel a mano (el cálculo las da como dentro; cuentan como fuera) | — |
| Glosario | 11 palabras, 9 con * |
| Frase buscada 1 | «上联贴在右边，下联贴在左边，门上面还会贴一张短短的横批» → sin coincidencia exacta; la costumbre (上联 a la derecha de quien mira la puerta) sí coincide con las fuentes, que también aclaran que hoy hay variantes → se agregó «按传统习惯» |
| Frase buscada 2 | «屋子里就有了过年的气氛» → sin coincidencia exacta |

### Texto

| 简体 | 繁體 (s2tw) | Español |
|---|---|---|
| 春节前，中国的家家户户都会在门口贴红色的春联。春联是两句字数相同、意思相配的话，写在红纸上，左右各一句。 | 春節前，中國的家家戶戶都會在門口貼紅色的春聯。春聯是兩句字數相同、意思相配的話，寫在紅紙上，左右各一句。 | Antes del Año Nuevo Chino (la Fiesta de la Primavera), todas las casas de China pegan en la puerta pareados rojos. Son dos frases con el mismo número de caracteres y de sentido complementario, escritas en papel rojo, una a cada lado. |
| 按传统习惯，站在门外看，上联贴在右边，下联贴在左边，门上面还会贴一张短短的横批。春联里常常有“平安”“幸福”“健康”这样的好词，人们希望新的一年一切顺利。 | 按傳統習慣，站在門外看，上聯貼在右邊，下聯貼在左邊，門上面還會貼一張短短的橫批。春聯裡常常有“平安”“幸福”“健康”這樣的好詞，人們希望新的一年一切順利。 | Según la costumbre tradicional, mirando la puerta desde afuera, el primer verso (上联) se pega a la derecha y el segundo (下联) a la izquierda; arriba de la puerta se suele pegar además una tira corta, el 横批. Los pareados llevan a menudo palabras auspiciosas como «paz», «felicidad» y «salud»: la gente desea que todo salga bien en el año nuevo. |
| 有的家庭自己用毛笔写春联，有的去市场买现成的。不管是写的还是买的，贴上春联以后，屋子里就有了过年的气氛。 | 有的家庭自己用毛筆寫春聯，有的去市場買現成的。不管是寫的還是買的，貼上春聯以後，屋子裡就有了過年的氣氛。 | Algunas familias escriben los pareados con pincel; otras los compran ya hechos en el mercado. Sean escritos o comprados, una vez pegados ya se respira el clima de Año Nuevo. |

### Comprensión (✅ = correcta)

1. **Según el texto, mirando la puerta desde afuera, ¿dónde se pega el primer verso (上联)?** _(detalle)_
   - A) ✅ A la derecha de la puerta. — Segundo párrafo: «上联贴在右边».
   - B) A la izquierda de la puerta. — A la izquierda va el segundo verso (下联).
   - C) Encima de la puerta. — Encima de la puerta se pega la tira corta, el 横批.
   - D) Dentro de la casa. — El texto habla de la puerta de entrada, no del interior.

2. **Todas las familias escriben ellas mismas los pareados con pincel.** _(vf)_
   - ✅ Falso — Falso: «有的家庭自己用毛笔写…，有的去市场买现成的». Algunas los escriben y otras los compran.

_(En pantalla el orden de las opciones se baraja; acá la correcta va primera.)_

### Banco de palabras

| # | Frase con hueco | Respuesta |
|---|---|---|
| 1 | 上联贴在＿＿边 | **右** |
| 2 | 门上面还会贴一张短短的＿＿ | **横批** |
| 3 | 人们希望新的一年一切＿＿ | **顺利** |
| 4 | 有的家庭自己用毛笔＿＿春联 | **写** |
| 5 | 有的去市场买＿＿的 | **现成** |
| 6 | 屋子里就有了过年的＿＿ | **气氛** |

Palabras del banco: 右 · 横批 · 顺利 · 写 · 现成 · 气氛 · 头发 · 医院 (sobrantes: 头发 · 医院)

### Palabras parecidas

1. 人们＿＿新的一年一切顺利。  →  ✅ 希望 · ❌ 愿望 · ❌ 失望
   - 希望 es el verbo «esperar, desear que». 愿望 es el sustantivo «deseo» (no lleva complemento así) y 失望 significa «decepcionarse».

### Glosario (* = fuera de nivel)

| 简体 | 繁體 | Categoría | Español | Nivel en la lista |
|---|---|---|---|---|
| 春联* | 春聯* | sustantivo | pareado de Año Nuevo Chino | no está |
| 家家户户* | 家家戶戶* | expresión | todas las familias, cada casa | HSK 8 |
| 相配* | 相配* | verbo | combinar, hacer juego | no está |
| 上联* | 上聯* | sustantivo | primer verso del pareado | no está |
| 下联* | 下聯* | sustantivo | segundo verso del pareado | no está |
| 横批* | 橫批* | sustantivo | tira horizontal sobre la puerta | no está |
| 平安 | 平安 | adjetivo | en paz, a salvo | HSK 2 |
| 顺利 | 順利 | adjetivo | sin contratiempos | HSK 2 |
| 毛笔* | 毛筆* | sustantivo | pincel de escritura | HSK 5 |
| 现成* | 現成* | adjetivo | ya hecho, listo para usar | HSK 9 |
| 气氛* | 氣氛* | sustantivo | el clima, la atmósfera | HSK 6 |

### Capa 2 (opcional)

- Nota: **家家户户** — Duplicación de 家 y 户: «cada casa, todas las familias». Sirve para decir «todo el mundo».
- Colocación: **贴春联** (貼春聯) — pegar los pareados de Año Nuevo Chino
- Colocación: **过年的气氛** (過年的氣氛) — el clima de Año Nuevo

---

## 4. 🏠 找房子 / 找房子 — Buscar casa

`rx-h4-casa` · cotidiano · HSK 4 · tipo: `examen` · revision: revisado

### Tabla de control

| Control | Resultado |
|---|---|
| Largo | 122 hanzi (rango HSK 4: 120–200) |
| Nivel por palabras (HSK 3.0 (GF0025-2021), HSK 1–4) | 98.9 % (mínimo 90 %) · 90 palabras |
| Palabras fuera de nivel en el texto | 郊区* (HSK 5) — 1 de 5 permitidas |
| Chino | revisado por el docente; sin confirmación de hablante nativo |
| Nombres propios (no cuentan) | — |
| Coincidencias con palabra de nivel más alto, revisadas (cuentan como dentro) | 不算 |
| Declaradas fuera de nivel a mano (el cálculo las da como dentro; cuentan como fuera) | — |
| Glosario | 10 palabras, 1 con * |
| Frase buscada 1 | «第二个在郊区，房间大一些» → sin coincidencia exacta (solo una oración de diccionario con otra redacción) |
| Frase buscada 2 | «可以在地铁上看书，时间也不算浪费» → sin coincidencia exacta (solo notas sobre leer en el metro) |

### Texto

| 简体 | 繁體 (s2tw) | Español |
|---|---|---|
| 我下个月要搬家，所以最近一直在找房子。上周末我看了两个地方。 | 我下個月要搬家，所以最近一直在找房子。上週末我看了兩個地方。 | El mes que viene me mudo, así que últimamente estoy buscando casa. El fin de semana pasado fui a ver dos lugares. |
| 第一个离公司很近，走路只要十分钟，不过房间有点儿小，一个月一千八。第二个在郊区，房间大一些，一个月只要一千二，可是坐地铁要一个小时。 | 第一個離公司很近，走路只要十分鐘，不過房間有點兒小，一個月一千八。第二個在郊區，房間大一些，一個月只要一千二，可是坐地鐵要一個小時。 | El primero queda muy cerca de la oficina, a solo diez minutos a pie, pero la habitación es un poco chica y cuesta 1.800 por mes. El segundo está en las afueras, la habitación es algo más grande y cuesta solo 1.200 por mes, pero en subte se tarda una hora. |
| 我想了很久，最后选了第二个，因为我想省点儿钱，而且可以在地铁上看书，时间也不算浪费。 | 我想了很久，最後選了第二個，因為我想省點兒錢，而且可以在地鐵上看書，時間也不算浪費。 | Lo pensé mucho y al final elegí el segundo, porque quiero ahorrar un poco y, además, puedo leer en el subte, así que el tiempo tampoco se desperdicia. |

### Comprensión (✅ = correcta)

1. **¿Cuánto cuesta por mes el lugar que queda cerca de la oficina?** _(detalle)_
   - A) ✅ 1.800 — Segundo párrafo: «第一个离公司很近…一个月一千八».
   - B) 1.200 — 1.200 es el precio del segundo lugar, el de las afueras.
   - C) 2.000 — 2.000 no aparece en el texto.
   - D) 1.000 — 1.000 no aparece en el texto.

2. **¿Por qué elige el segundo lugar?** _(idea)_
   - A) ✅ Quiere ahorrar y puede leer en el viaje. — Último párrafo: «我想省点儿钱，而且可以在地铁上看书».
   - B) Le queda más cerca de la oficina. — La oficina queda cerca del primero; el segundo queda a una hora en subte.
   - C) La habitación es más pequeña. — La habitación pequeña es del primer lugar, y no es una ventaja.
   - D) Allí vive un amigo suyo. — El texto no menciona a ningún amigo.

_(En pantalla el orden de las opciones se baraja; acá la correcta va primera.)_

### Banco de palabras

| # | Frase con hueco | Respuesta |
|---|---|---|
| 1 | 我下个月要＿＿，所以最近一直在找房子 | **搬家** |
| 2 | 第一个离公司很＿＿ | **近** |
| 3 | 走路只要十分钟，不过房间有点儿＿＿ | **小** |
| 4 | 第二个在＿＿，房间大一些 | **郊区** |
| 5 | 我想了很久，最后＿＿了第二个 | **选** |
| 6 | 因为我想＿＿点儿钱 | **省** |

Palabras del banco: 搬家 · 近 · 小 · 郊区 · 选 · 省 · 热闹 · 周围 (sobrantes: 热闹 · 周围)

### Palabras parecidas

1. 因为我想＿＿点儿钱。  →  ✅ 省 · ❌ 花 · ❌ 浪费
   - 省 = «ahorrar». 花 = «gastar» y 浪费 = «desperdiciar»: ambas van en contra de «因为我想… (porque quiero…)», que da la razón de elegir lo más barato.

### Glosario (* = fuera de nivel)

| 简体 | 繁體 | Categoría | Español | Nivel en la lista |
|---|---|---|---|---|
| 搬家 | 搬家 | verbo | mudarse | HSK 3 |
| 一直 | 一直 | adverbio | todo el tiempo, sin parar | HSK 2 |
| 郊区* | 郊區* | sustantivo | las afueras | HSK 5 |
| 地铁 | 地鐵 | sustantivo | el subte, el metro | HSK 2 |
| 不过 | 不過 | conjunción | pero, sin embargo | HSK 2 |
| 房间 | 房間 | sustantivo | la habitación | HSK 1 |
| 省 | 省 | verbo | ahorrar | HSK 2 |
| 而且 | 而且 | conjunción | además, y también | HSK 2 |
| 浪费 | 浪費 | verbo | desperdiciar | HSK 3 |
| 算 | 算 | verbo | contar como, considerarse | HSK 2 |

### Capa 2 (opcional)

- Nota: **房间有点儿小 / 房间大一些** — 有点儿 + adjetivo expresa un matiz poco deseado («un poco chico»). Adjetivo + 一些 compara: «algo más grande».
- Colocación: **搬家** (搬家) — mudarse
- Colocación: **省钱** (省錢) — ahorrar dinero

---

## 5. 🥟 过年包饺子 / 過年包餃子 — Armar dumplings en Año Nuevo

`rx-h4-jiaozi` · cultural · HSK 4 · tipo: `examen` · revision: revisado

### Tabla de control

| Control | Resultado |
|---|---|
| Largo | 164 hanzi (rango HSK 4: 120–200) |
| Nivel por palabras (HSK 3.0 (GF0025-2021), HSK 1–4) | 97.3 % (mínimo 90 %) · 110 palabras |
| Palabras fuera de nivel en el texto | 大年三十* (no está) · 鞭炮* (HSK 7) · 团圆* (HSK 9) — 3 de 5 permitidas |
| Chino | revisado por el docente; sin confirmación de hablante nativo |
| Nombres propios (no cuentan) | — |
| Coincidencias con palabra de nivel más alto, revisadas (cuentan como dentro) | — |
| Declaradas fuera de nivel a mano (el cálculo las da como dentro; cuentan como fuera) | 大年三十 |
| Glosario | 12 palabras, 3 con * |
| Frase buscada 1 | «全家人一起包饺子，这是我们家好多年的传统» → sin coincidencia exacta (solo relatos y notas sobre la costumbre de 包饺子 en Año Nuevo, con otra redacción) |
| Frase buscada 2 | «外面特别热闹，家人团圆，互相说着祝福的话» → sin coincidencia exacta (solo páginas generales sobre 团圆 y felicitaciones de Año Nuevo) |

### Texto

| 简体 | 繁體 (s2tw) | Español |
|---|---|---|
| 春节是中国最热闹的节日。在我们家，大年三十的晚上，全家人一起包饺子，这是我们家好多年的传统。 | 春節是中國最熱鬧的節日。在我們家，大年三十的晚上，全家人一起包餃子，這是我們家好多年的傳統。 | El Año Nuevo Chino (la Fiesta de la Primavera) es la fiesta más animada de China. En mi casa, la noche de la víspera de Año Nuevo, toda la familia se junta a armar dumplings: es una tradición de hace muchísimos años. |
| 奶奶准备好面和菜，爸爸妈妈负责包，我和妹妹也来帮忙。我们包得不太好看，但是大家都很开心。奶奶还会在其中一个饺子里放一块糖，谁吃到了，新的一年就会很顺利。 | 奶奶準備好麵和菜，爸爸媽媽負責包，我和妹妹也來幫忙。我們包得不太好看，但是大家都很開心。奶奶還會在其中一個餃子裡放一塊糖，誰吃到了，新的一年就會很順利。 | Mi abuela prepara la masa y las verduras, mis papás se encargan de armarlos y mi hermanita y yo damos una mano. No nos quedan muy lindos, pero la pasamos bárbaro. Mi abuela además pone un caramelo en uno de los dumplings: al que le toca, le va a ir bien todo el año. |
| 吃完饺子，我们一边看电视，一边等着十二点放鞭炮。那时候，外面特别热闹，家人团圆，互相说着祝福的话。我觉得，这就是春节最好的样子。 | 吃完餃子，我們一邊看電視，一邊等著十二點放鞭炮。那時候，外面特別熱鬧，家人團圓，互相說著祝福的話。我覺得，這就是春節最好的樣子。 | Después de comer, miramos tele mientras esperamos las doce para tirar petardos. A esa hora afuera hay muchísimo bullicio; la familia está reunida y nos deseamos lo mejor. Para mí, así es el Año Nuevo en su mejor versión. |

### Comprensión (✅ = correcta)

1. **¿Quiénes se encargan de armar los dumplings?** _(detalle)_
   - A) ✅ Los papás. — Segundo párrafo: «爸爸妈妈负责包» (los papás se encargan de armarlos).
   - B) La abuela. — La abuela prepara la masa y las verduras, pero no los arma.
   - C) Los chicos solos. — Los chicos solo dan una mano («也来帮忙»).
   - D) Los vecinos. — Los vecinos no aparecen en el texto.

2. **¿Qué quiere decir el narrador en la última oración?** _(idea)_
   - A) ✅ Que esa escena —la familia junta, el bullicio, los buenos deseos— es lo mejor del Año Nuevo. — Última oración: «我觉得，这就是春节最好的样子» («esto» es la escena de las líneas anteriores: la familia junta, el bullicio y los buenos deseos).
   - B) Que lo único que importa son los petardos. — Los petardos son solo una parte de la noche: el narrador no dice que sean lo único que importa, valora la escena completa.
   - C) Que prefiere comer afuera esa noche. — Todo ocurre en su casa; nunca habla de salir a comer.
   - D) Que los dumplings le quedan perfectos. — Dice que no les quedan muy lindos.

_(En pantalla el orden de las opciones se baraja; acá la correcta va primera.)_

### Banco de palabras

| # | Frase con hueco | Respuesta |
|---|---|---|
| 1 | 春节是中国最热闹的＿＿ | **节日** |
| 2 | 全家人一起＿＿饺子 | **包** |
| 3 | 奶奶＿＿好面和菜 | **准备** |
| 4 | 爸爸妈妈＿＿包 | **负责** |
| 5 | 但是大家都很＿＿ | **开心** |
| 6 | 那时候，外面特别＿＿ | **热闹** |

Palabras del banco: 节日 · 包 · 准备 · 负责 · 开心 · 热闹 · 节目 · 礼物 (sobrantes: 节目 · 礼物)

**Por qué ningún sobrante encaja en un hueco:**

- **节目**
  - Hueco 1 (春节是中国最热闹的＿＿): gramaticalmente entra, pero diría que el Año Nuevo es «el programa más animado»; 节目 es un programa de tele o un número artístico, no una fiesta (eso es 节日).
  - Hueco 2 (全家人一起＿＿饺子): ahí va un verbo; 节目 es sustantivo.
  - Hueco 3 (奶奶＿＿好面和菜): ahí va un verbo; 节目 es sustantivo.
  - Hueco 4 (爸爸妈妈＿＿包): ahí va un verbo; 节目 es sustantivo.
  - Hueco 5 (但是大家都很＿＿): después de 很 va un adjetivo o un verbo de estado; 节目 es sustantivo.
  - Hueco 6 (那时候，外面特别＿＿): «特别节目» existe («programa especial»), pero la oración quedaría sin predicado («afuera, programa especial») y no diría cómo estaba el lugar.
- **礼物**
  - Hueco 1: un regalo no es una fiesta ni algo «animado»; no designa un día festivo.
  - Hueco 2: ahí va un verbo; 礼物 es sustantivo.
  - Hueco 3: ahí va un verbo; 礼物 es sustantivo.
  - Hueco 4: ahí va un verbo; 礼物 es sustantivo.
  - Hueco 5: después de 很 va un adjetivo o un verbo de estado; 礼物 es sustantivo.
  - Hueco 6: después de 特别 hace falta un adjetivo; «外面特别礼物» no tiene sentido.

### Palabras parecidas

1. _(oración nueva, no está en el texto)_ 在中国，过年吃饺子是很多家庭的＿＿。  →  ✅ 习惯 · ✅ 传统 · ❌ 风格
   - 习惯 es «costumbre, hábito» y 传统 es «tradición»: las dos sirven para algo que muchas familias hacen cada año. 风格 es «estilo» (de una obra o de una persona) y no se dice de lo que hace una familia en una fiesta.

### Glosario (* = fuera de nivel)

| 简体 | 繁體 | Categoría | Español | Nivel en la lista |
|---|---|---|---|---|
| 顺利 | 順利 | adjetivo | sin contratiempos, que sale bien | HSK 2 |
| 热闹 | 熱鬧 | adjetivo | animado, con mucho bullicio | HSK 4 |
| 大年三十* | 大年三十* | expresión | la víspera de Año Nuevo Chino (último día del año lunar) | no está |
| 包 | 包 | verbo | envolver, armar (un dumpling) | HSK 1 |
| 饺子 | 餃子 | sustantivo | dumpling; empanadilla china | HSK 2 |
| 传统 | 傳統 | sustantivo | la tradición | HSK 4 |
| 准备 | 準備 | verbo | preparar | HSK 1 |
| 负责 | 負責 | verbo | encargarse de | HSK 3 |
| 一边…一边… | 一邊…一邊… | estructura | mientras…, a la vez que… | no está (se arma con palabras del nivel) |
| 鞭炮* | 鞭炮* | sustantivo | petardo | HSK 7 |
| 团圆* | 團圓* | verbo | reunirse la familia | HSK 9 |
| 祝福 | 祝福 | sustantivo / verbo | buenos deseos; desear lo mejor | HSK 4 |

### Capa 2 (opcional)

- Nota: **谁吃到了，新的一年就会很顺利。** — 谁…就…: acá 谁 no pregunta «¿quién?»; significa «el que…, ese…».
- Colocación: **包饺子** (包餃子) — armar dumplings (envolverlos)
- Colocación: **放鞭炮** (放鞭炮) — tirar petardos

---

## 6. 🎓 申请奖学金 / 申請獎學金 — La beca

`rx-h4-beca` · narración · HSK 4 · tipo: `examen` · revision: pendiente

### Tabla de control

| Control | Resultado |
|---|---|
| Largo | 173 hanzi (rango HSK 4: 120–200) |
| Nivel por palabras (HSK 3.0 (GF0025-2021), HSK 1–4) | 100.0 % (mínimo 90 %) · 112 palabras |
| Palabras fuera de nivel en el texto | ninguna — 0 de 5 permitidas |
| Chino | pendiente de revisión |
| Nombres propios (no cuentan) | 小王 |
| Coincidencias con palabra de nivel más alto, revisadas (cuentan como dentro) | — |
| Declaradas fuera de nivel a mano (el cálculo las da como dentro; cuentan como fuera) | — |
| Glosario | 12 palabras, 0 con * |

### Texto

| 简体 | 繁體 (s2tw) | Español |
|---|---|---|
| 小王是大学二年级的学生。上个月，学校发了通知，说成绩优秀的学生可以申请奖学金。他的成绩不错，可是他觉得自己不一定能拿到，所以一直没有报名。 | 小王是大學二年級的學生。上個月，學校發了通知，說成績優秀的學生可以申請獎學金。他的成績不錯，可是他覺得自己不一定能拿到，所以一直沒有報名。 | Xiao Wang está en segundo año de la universidad. El mes pasado, la universidad publicó un aviso: los alumnos con notas sobresalientes podían postularse para una beca. Sus notas eran buenas, pero pensaba que no necesariamente la iba a conseguir, así que no se anotaba. |
| 他的老师知道以后，对他说：“机会不是等来的。你平时那么努力，为什么不试一试呢？”小王听了老师的话，第二天就交了申请表。 | 他的老師知道以後，對他說：“機會不是等來的。你平時那麼努力，為什麼不試一試呢？”小王聽了老師的話，第二天就交了申請表。 | Cuando su profesor se enteró, le dijo: «Las oportunidades no llegan solas esperando. Vos siempre te esforzás tanto, ¿por qué no probás?». Xiao Wang le hizo caso y al día siguiente entregó el formulario. |
| 两个星期以后，他收到了学校的通知书。打开一看，他激动得说不出话来：他真的拿到了奖学金！他马上给妈妈打电话，妈妈笑着说：“你看，不试怎么知道呢？” | 兩個星期以後，他收到了學校的通知書。打開一看，他激動得說不出話來：他真的拿到了獎學金！他馬上給媽媽打電話，媽媽笑著說：“你看，不試怎麼知道呢？” | Dos semanas después, recibió una carta de la universidad. La abrió y, de la emoción, no le salían las palabras: ¡de verdad había conseguido la beca! Enseguida llamó a su mamá, que le dijo riendo: «¿Viste? Si no probás, ¿cómo vas a saber?». |

### Comprensión (✅ = correcta)

1. **¿Por qué Xiao Wang no se anotaba al principio?** _(detalle)_
   - A) ✅ Creía que no iba a conseguir la beca. — El texto dice: «他觉得自己不一定能拿到，所以一直没有报名» (pensaba que no necesariamente la iba a conseguir, así que no se anotaba).
   - B) Sus notas no alcanzaban para postularse. — El texto dice lo contrario: «他的成绩不错» (sus notas eran buenas).
   - C) No sabía que la universidad daba becas. — Sí lo sabía: la universidad había publicado un aviso.
   - D) Su mamá no quería que se postulara. — La mamá aparece recién al final y se alegra por él; no se opone.

2. **¿Qué idea transmite la historia?** _(idea)_
   - A) ✅ Hay que intentarlo aunque uno no esté seguro. — El profesor dice «机会不是等来的» y la mamá, al final, «不试怎么知道呢».
   - B) Las becas son solo para los mejores de la clase. — El texto no compara a Xiao Wang con los demás: dice que podían postularse los alumnos con buenas notas.
   - C) Conviene esperar a que el profesor lo anote a uno. — Es lo contrario: el profesor le dice que las oportunidades no llegan esperando.
   - D) Es mejor no contarle a la familia hasta tener el resultado. — Llama a su mamá enseguida, y ella ya sabía que se había postulado.

_(En pantalla el orden de las opciones se baraja; acá la correcta va primera.)_

### Banco de palabras

| # | Frase con hueco | Respuesta |
|---|---|---|
| 1 | 说成绩＿＿的学生可以申请奖学金 | **优秀** |
| 2 | 所以一直没有＿＿ | **报名** |
| 3 | 你平时那么＿＿ | **努力** |
| 4 | 第二天就交了＿＿ | **申请表** |
| 5 | 他收到了学校的＿＿ | **通知书** |
| 6 | 他＿＿得说不出话来 | **激动** |

Palabras del banco: 优秀 · 报名 · 努力 · 申请表 · 通知书 · 激动 · 失望 · 毕业 (sobrantes: 失望 · 毕业)

### Palabras parecidas

1. 成绩＿＿的学生可以申请奖学金。  →  ✅ 优秀 · ❌ 优点 · ❌ 优美
   - 优秀 es un adjetivo para personas y resultados («sobresaliente»); 优点 es un sustantivo («una virtud, un punto fuerte») y 优美 se usa para la belleza (un paisaje, una música). Solo 优秀 califica las notas.
2. 两个星期以后，他＿＿了学校的通知书。  →  ✅ 收到 · ❌ 受到 · ❌ 接受
   - 收到 es «recibir» algo que llega (una carta, un mensaje); 受到 va con cosas abstractas (受到欢迎, 受到影响) y 接受 es «aceptar» algo que se ofrece. Una carta se 收到.

### Glosario (* = fuera de nivel)

| 简体 | 繁體 | Categoría | Español | Nivel en la lista |
|---|---|---|---|---|
| 通知 | 通知 | sustantivo | el aviso | HSK 2 |
| 优秀 | 優秀 | adjetivo | sobresaliente, excelente | HSK 4 |
| 申请 | 申請 | verbo | postularse, solicitar | HSK 4 |
| 奖学金 | 獎學金 | sustantivo | la beca | HSK 4 |
| 不一定 | 不一定 | expresión | no necesariamente | HSK 2 |
| 报名 | 報名 | verbo | anotarse, inscribirse | HSK 2 |
| 机会 | 機會 | sustantivo | la oportunidad | HSK 2 |
| 平时 | 平時 | sustantivo | normalmente, en general | HSK 2 |
| 申请表 | 申請表 | sustantivo | el formulario de solicitud | no está (se arma con palabras del nivel) |
| 通知书 | 通知書 | sustantivo | la carta de notificación | HSK 4 |
| 激动 | 激動 | adjetivo | emocionado | HSK 4 |
| 说不出话来 | 說不出話來 | expresión | no poder hablar (de la emoción) | no está (se arma con palabras del nivel) |

### Capa 2 (opcional)

- Nota: **他激动得说不出话来。** — Adjetivo + 得 + resultado: el 得 dice hasta qué punto: «estaba tan emocionado que no le salían las palabras».
- Colocación: **申请奖学金** (申請獎學金) — postularse para una beca
- Colocación: **交申请表** (交申請表) — entregar el formulario

---

## 7. 📝 错题本 / 錯題本 — El cuaderno de errores

`rx-h4-errores` · cotidiano · HSK 4 · tipo: `examen` · revision: pendiente

### Tabla de control

| Control | Resultado |
|---|---|
| Largo | 153 hanzi (rango HSK 4: 120–200) |
| Nivel por palabras (HSK 3.0 (GF0025-2021), HSK 1–4) | 98.1 % (mínimo 90 %) · 104 palabras |
| Palabras fuera de nivel en el texto | 聪明* (HSK 5) · 明明* (HSK 5) — 2 de 5 permitidas |
| Chino | pendiente de revisión |
| Nombres propios (no cuentan) | 小明 · 张老师 |
| Coincidencias con palabra de nivel más alto, revisadas (cuentan como dentro) | — |
| Declaradas fuera de nivel a mano (el cálculo las da como dentro; cuentan como fuera) | — |
| Glosario | 12 palabras, 2 con * |

### Texto

| 简体 | 繁體 (s2tw) | Español |
|---|---|---|
| 小明很聪明，可是做题的时候常常很粗心。上次数学考试，他明明会做，却把好几个答案写错了，只考了七十分。 | 小明很聰明，可是做題的時候常常很粗心。上次數學考試，他明明會做，卻把好幾個答案寫錯了，只考了七十分。 | Xiao Ming es muy inteligente, pero cuando resuelve ejercicios suele ser descuidado. En el último examen de matemática, aunque sabía resolverlo, escribió mal varias respuestas y solo sacó setenta puntos. |
| 张老师没有批评他，而是给了他一个小本子，让他把每次写错的题抄在本子上，再写清楚错在哪里，怎么改正。 | 張老師沒有批評他，而是給了他一個小本子，讓他把每次寫錯的題抄在本子上，再寫清楚錯在哪裡，怎麼改正。 | El maestro Zhang no lo retó, sino que le dio un cuadernito y le pidió que copiara en él cada ejercicio que hacía mal, y que escribiera con claridad dónde estaba el error y cómo corregirlo. |
| 一开始，小明觉得这样太麻烦了。可是一个学期下来，本子上的错题越来越少。期末考试的时候，他考了九十五分。张老师在全班同学面前表扬了他，小明高兴极了。 | 一開始，小明覺得這樣太麻煩了。可是一個學期下來，本子上的錯題越來越少。期末考試的時候，他考了九十五分。張老師在全班同學面前表揚了他，小明高興極了。 | Al principio, a Xiao Ming le pareció demasiado engorroso. Pero, a lo largo del cuatrimestre, cada vez había menos errores en el cuaderno. En el examen final sacó noventa y cinco. El maestro Zhang lo felicitó delante de todo el grado y Xiao Ming se puso contentísimo. |

### Comprensión (✅ = correcta)

1. **¿Qué hizo el maestro Zhang después del examen de matemática?** _(detalle)_
   - A) ✅ Le dio un cuaderno para anotar sus errores. — El texto dice: «张老师没有批评他，而是给了他一个小本子».
   - B) Lo retó delante de todos sus compañeros. — Es lo contrario: «没有批评他» (no lo retó). Delante de todos lo felicita al final.
   - C) Le pidió que repitiera el examen de matemática. — El texto no habla de repetir el examen: le pide copiar los ejercicios que hizo mal.
   - D) Llamó a sus padres para contarles la nota. — Los padres no aparecen en el texto.

2. **¿Por qué mejoró la nota de Xiao Ming?** _(inferencia)_
   - A) ✅ Porque anotaba y corregía sus errores. — Copiaba cada error y escribía «错在哪里，怎么改正»; por eso «本子上的错题越来越少».
   - B) Porque el maestro le tomó exámenes más fáciles. — El texto no dice que los exámenes cambiaran.
   - C) Porque estudió más horas que sus compañeros. — El texto no habla de cuántas horas estudiaba.
   - D) Porque copiaba las respuestas de otro alumno. — Copiaba sus propios ejercicios en el cuaderno, no respuestas de otros.

_(En pantalla el orden de las opciones se baraja; acá la correcta va primera.)_

### Banco de palabras

| # | Frase con hueco | Respuesta |
|---|---|---|
| 1 | 做题的时候常常很＿＿ | **粗心** |
| 2 | 却把好几个＿＿写错了 | **答案** |
| 3 | 张老师没有＿＿他 | **批评** |
| 4 | 让他把每次写错的题＿＿在本子上 | **抄** |
| 5 | 怎么＿＿ | **改正** |
| 6 | 张老师在全班同学面前＿＿了他 | **表扬** |

Palabras del banco: 粗心 · 答案 · 批评 · 抄 · 改正 · 表扬 · 认真 · 帮助 (sobrantes: 认真 · 帮助)

### Palabras parecidas

1. 张老师没有批评他，＿＿给了他一个小本子。  →  ✅ 而是 · ❌ 或者 · ❌ 还是
   - 没有…而是… es «no…, sino…»: niega una cosa y dice la que sí pasó. 或者 es «o» en afirmaciones y 还是 es «o» en preguntas; ninguna de las dos corrige lo anterior.
2. 他明明会做，＿＿把好几个答案写错了。  →  ✅ 却 · ❌ 就 · ❌ 才
   - 明明…却… marca algo que va contra lo esperado: «sabía hacerlo y, sin embargo, se equivocó». 就 y 才 hablan de tiempo o de condición, no de contraste.

### Glosario (* = fuera de nivel)

| 简体 | 繁體 | Categoría | Español | Nivel en la lista |
|---|---|---|---|---|
| 聪明* | 聰明* | adjetivo | inteligente | HSK 5 |
| 粗心 | 粗心 | adjetivo | descuidado, distraído | HSK 4 |
| 明明* | 明明* | adverbio | a todas luces, aunque claramente | HSK 5 |
| 却 | 卻 | adverbio | sin embargo | HSK 4 |
| 答案 | 答案 | sustantivo | la respuesta | HSK 4 |
| 批评 | 批評 | verbo | criticar, retar | HSK 3 |
| 没有…而是… | 沒有…而是… | estructura | no…, sino… | no está (se arma con palabras del nivel) |
| 本子 | 本子 | sustantivo | el cuaderno | HSK 1 |
| 抄 | 抄 | verbo | copiar (a mano) | HSK 4 |
| 改正 | 改正 | verbo | corregir | HSK 4 |
| 期末考试 | 期末考試 | sustantivo | el examen final | no está (se arma con palabras del nivel) |
| 表扬 | 表揚 | verbo | elogiar, felicitar en público | HSK 4 |

### Capa 2 (opcional)

- Nota: **他明明会做，却把好几个答案写错了。** — 明明…却…: «aunque claramente…, igual…». Sirve para mostrar una contradicción.
- Colocación: **写错答案** (寫錯答案) — escribir mal una respuesta
- Colocación: **改正错误** (改正錯誤) — corregir un error

---

## 8. 🎤 第一次演讲 / 第一次演講 — El primer discurso

`rx-h4-discurso` · narración · HSK 4 · tipo: `examen` · revision: pendiente

### Tabla de control

| Control | Resultado |
|---|---|
| Largo | 175 hanzi (rango HSK 4: 120–200) |
| Nivel por palabras (HSK 3.0 (GF0025-2021), HSK 1–4) | 98.3 % (mínimo 90 %) · 115 palabras |
| Palabras fuera de nivel en el texto | 上台* (HSK 6) · 抖* (HSK 7) — 2 de 5 permitidas |
| Chino | pendiente de revisión |
| Nombres propios (no cuentan) | 李老师 · 安娜 |
| Coincidencias con palabra de nivel más alto, revisadas (cuentan como dentro) | 都会 |
| Declaradas fuera de nivel a mano (el cálculo las da como dentro; cuentan como fuera) | — |
| Glosario | 12 palabras, 2 con * |

### Texto

| 简体 | 繁體 (s2tw) | Español |
|---|---|---|
| 学校要举行汉语演讲比赛，李老师希望安娜参加。安娜的汉语说得很好，可是她一站在大家面前就紧张，所以开始的时候不想报名。 | 學校要舉行漢語演講比賽，李老師希望安娜參加。安娜的漢語說得很好，可是她一站在大家面前就緊張，所以開始的時候不想報名。 | La escuela iba a organizar un concurso de oratoria en chino y la maestra Li quería que Ana participara. Ana hablaba muy bien chino, pero en cuanto se paraba frente a todos se ponía nerviosa, así que al principio no quería anotarse. |
| 李老师对她说：“紧张是很正常的，每个人都会紧张。你多练习几次，就会有自信了。”于是，安娜每天晚上都对着镜子练习，还请朋友听她讲，给她提意见。 | 李老師對她說：“緊張是很正常的，每個人都會緊張。你多練習幾次，就會有自信了。”於是，安娜每天晚上都對著鏡子練習，還請朋友聽她講，給她提意見。 | La maestra Li le dijo: «Ponerse nerviosa es muy normal; a todo el mundo le pasa. Si practicás varias veces, vas a tener confianza». Entonces Ana practicaba todas las noches frente al espejo y además les pedía a sus amigos que la escucharan y le dieran sugerencias. |
| 比赛那天，安娜上台的时候，手还是有点儿抖。可是她看到李老师在下面对她笑，就慢慢地放松了。最后，她获得了第二名。她说，这次比赛让她有了很大的勇气。 | 比賽那天，安娜上臺的時候，手還是有點兒抖。可是她看到李老師在下面對她笑，就慢慢地放鬆了。最後，她獲得了第二名。她說，這次比賽讓她有了很大的勇氣。 | El día del concurso, cuando Ana subió al escenario, igual le temblaban un poco las manos. Pero vio que la maestra Li le sonreía desde abajo y se fue relajando. Al final, salió segunda. Dice que el concurso le dio mucho coraje. |

### Comprensión (✅ = correcta)

1. **¿Por qué Ana al principio no quería anotarse?** _(detalle)_
   - A) ✅ Se ponía nerviosa delante de la gente. — El texto dice: «她一站在大家面前就紧张，所以开始的时候不想报名».
   - B) Su chino todavía no era bastante bueno. — El texto dice que «安娜的汉语说得很好».
   - C) No tenía tiempo para practicar. — Practicaba todas las noches: tiempo tenía.
   - D) La maestra Li no quería que participara. — Es al revés: «李老师希望安娜参加».

2. **¿Qué la ayudó a relajarse el día del concurso?** _(detalle)_
   - A) ✅ Ver que la maestra Li le sonreía. — El texto dice: «她看到李老师在下面对她笑，就慢慢地放松了».
   - B) Saber que iba a ganar un premio. — No sabía el resultado: el premio llega al final.
   - C) Leer el discurso en un papel. — El texto no dice que leyera de un papel.
   - D) Que una amiga subiera con ella al escenario. — Las amigas la escuchaban cuando practicaba, no en el concurso.

_(En pantalla el orden de las opciones se baraja; acá la correcta va primera.)_

### Banco de palabras

| # | Frase con hueco | Respuesta |
|---|---|---|
| 1 | 学校要＿＿汉语演讲比赛 | **举行** |
| 2 | 紧张是很＿＿的 | **正常** |
| 3 | 就会有＿＿了 | **自信** |
| 4 | 安娜每天晚上都对着＿＿练习 | **镜子** |
| 5 | 就慢慢地＿＿了 | **放松** |
| 6 | 这次比赛让她有了很大的＿＿ | **勇气** |

Palabras del banco: 举行 · 正常 · 自信 · 镜子 · 放松 · 勇气 · 奇怪 · 照片 (sobrantes: 奇怪 · 照片)

### Palabras parecidas

1. 你多练习几次，就会有＿＿了。  →  ✅ 自信 · ❌ 相信 · ✅ 信心
   - 自信 y 信心 son sustantivos («confianza», «seguridad en uno mismo») y van bien después de 有. 相信 es un verbo («creer») y no puede ser el objeto de 有.
2. 安娜上台的时候，手＿＿有点儿抖。  →  ✅ 还是 · ❌ 或者 · ❌ 还有
   - 还是 acá es «igual, todavía (a pesar de todo lo que practicó)». 或者 es «o» y 还有 es «además, también hay»: ninguno tiene ese sentido.

### Glosario (* = fuera de nivel)

| 简体 | 繁體 | Categoría | Español | Nivel en la lista |
|---|---|---|---|---|
| 举行 | 舉行 | verbo | organizar, realizar (un acto) | HSK 2 |
| 演讲 | 演講 | sustantivo | el discurso, la oratoria | HSK 4 |
| 一…就… | 一…就… | estructura | en cuanto…, enseguida… | no está (se arma con palabras del nivel) |
| 紧张 | 緊張 | adjetivo | nervioso | HSK 3 |
| 自信 | 自信 | sustantivo | la confianza en uno mismo | HSK 4 |
| 于是 | 於是 | conector | entonces, así que | HSK 4 |
| 镜子 | 鏡子 | sustantivo | el espejo | HSK 4 |
| 提意见 | 提意見 | expresión | dar sugerencias, opinar | no está (se arma con palabras del nivel) |
| 上台* | 上臺* | verbo | subir al escenario | HSK 6 |
| 抖* | 抖* | verbo | temblar | HSK 7 |
| 放松 | 放鬆 | verbo | relajarse | HSK 4 |
| 勇气 | 勇氣 | sustantivo | el coraje, el valor | HSK 4 |

### Capa 2 (opcional)

- Nota: **她一站在大家面前就紧张。** — 一…就…: «en cuanto pasa una cosa, pasa la otra». Acá: apenas se para frente a todos, se pone nerviosa.
- Colocación: **举行比赛** (舉行比賽) — organizar un concurso
- Colocación: **提意见** (提意見) — dar sugerencias

---

## 9. 📢 暑假汉语培训班通知 / 暑假漢語培訓班通知 — Aviso: curso de chino en las vacaciones de verano

`rx-h4-curso` · aviso · HSK 4 · tipo: `examen` · revision: pendiente

### Tabla de control

| Control | Resultado |
|---|---|
| Largo | 183 hanzi (rango HSK 4: 120–200) |
| Nivel por palabras (HSK 3.0 (GF0025-2021), HSK 1–4) | 99.2 % (mínimo 90 %) · 124 palabras |
| Palabras fuera de nivel en el texto | 将* (HSK 5) — 1 de 5 permitidas |
| Chino | pendiente de revisión |
| Nombres propios (no cuentan) | 王老师 |
| Coincidencias con palabra de nivel más alto, revisadas (cuentan como dentro) | — |
| Declaradas fuera de nivel a mano (el cálculo las da como dentro; cuentan como fuera) | — |
| Glosario | 11 palabras, 1 con * |

### Texto

| 简体 | 繁體 (s2tw) | Español |
|---|---|---|
| 各位同学：为了帮助大家提高汉语水平，学校今年暑假将开一个汉语培训班。 | 各位同學：為了幫助大家提高漢語水平，學校今年暑假將開一個漢語培訓班。 | Estimados alumnos: para ayudarlos a mejorar su nivel de chino, este verano la escuela va a abrir un curso de chino. |
| 培训班从七月十日开始，到八月五日结束，一共四个星期。每周一到周五上午上课，每天三个学时。上课地点在教学楼三层。 | 培訓班從七月十日開始，到八月五日結束，一共四個星期。每週一到週五上午上課，每天三個學時。上課地點在教學樓三層。 | El curso empieza el 10 de julio y termina el 5 de agosto: son cuatro semanas en total. Hay clases de lunes a viernes por la mañana, tres horas de clase por día. Las clases son en el tercer piso del edificio de aulas. |
| 培训班分为初级和中级两个班。报名前，请先参加一个简单的测试，老师会根据测试的结果安排班级。 | 培訓班分為初級和中級兩個班。報名前，請先參加一個簡單的測試，老師會根據測試的結果安排班級。 | El curso se divide en dos grupos: nivel inicial y nivel intermedio. Antes de anotarse, hagan primero una prueba sencilla; los profesores van a asignar el grupo según el resultado. |
| 想参加的同学，请在六月二十日以前到学院报名。每个班最多二十人，人满了就不能再报名了。如果有问题，可以给王老师打电话。 | 想參加的同學，請在六月二十日以前到學院報名。每個班最多二十人，人滿了就不能再報名了。如果有問題，可以給王老師打電話。 | Quienes quieran participar, anótense en la facultad antes del 20 de junio. Cada grupo tiene como máximo veinte personas; cuando un grupo se llena, ya no se puede anotar nadie más. Si tienen preguntas, pueden llamar al profesor Wang. |
| 国际教育学院　六月一日 | 國際教育學院　六月一日 | Facultad de Educación Internacional, 1 de junio |

### Comprensión (✅ = correcta)

1. **¿Qué tienen que hacer los alumnos antes de anotarse?** _(detalle)_
   - A) ✅ Hacer una prueba sencilla. — El aviso dice: «报名前，请先参加一个简单的测试».
   - B) Llamar por teléfono al profesor Wang. — Llamar al profesor Wang es solo para quien tenga preguntas.
   - C) Elegir entre el nivel inicial y el intermedio. — No eligen ellos: «老师会根据测试的结果安排班级».
   - D) Ir a la oficina antes del 1 de junio. — El 1 de junio es la fecha del aviso; la inscripción es hasta el 20 de junio.

2. **Un alumno quiere anotarse el 25 de junio. ¿Qué pasa?** _(inferencia)_
   - A) ✅ Ya pasó la fecha para anotarse. — El aviso dice: «请在六月二十日以前到学院报名»; el 25 de junio ya es tarde.
   - B) Puede anotarse si todavía hay lugar en el grupo. — El cupo importa antes del 20 de junio; después ya no se puede anotar.
   - C) Tiene que anotarse por teléfono con el profesor. — La inscripción es en la facultad; el teléfono es para preguntas.
   - D) Puede anotarse directamente el primer día de clase. — El aviso no ofrece anotarse el día de clase.

_(En pantalla el orden de las opciones se baraja; acá la correcta va primera.)_

### Banco de palabras

| # | Frase con hueco | Respuesta |
|---|---|---|
| 1 | 为了帮助大家＿＿汉语水平 | **提高** |
| 2 | 到八月五日＿＿ | **结束** |
| 3 | 每天三个＿＿ | **学时** |
| 4 | 培训班＿＿初级和中级两个班 | **分为** |
| 5 | 老师会根据测试的结果＿＿班级 | **安排** |
| 6 | 请在六月二十日以前到＿＿报名 | **学院** |

Palabras del banco: 提高 · 结束 · 学时 · 分为 · 安排 · 学院 · 降低 · 教室 (sobrantes: 降低 · 教室)

### Palabras parecidas

1. 老师会＿＿测试的结果安排班级。  →  ✅ 根据 · ✅ 按照 · ❌ 依靠
   - 根据 y 按照 significan «según, de acuerdo con» y los dos van bien con 结果. 依靠 es «depender de, apoyarse en» (una persona, una ayuda) y no sirve para decir con qué criterio se decide.
2. 学校今年暑假＿＿开一个汉语培训班。  →  ✅ 将 · ❌ 刚 · ❌ 曾经
   - 将 anuncia algo futuro, en estilo formal, como en un aviso. 刚 es «recién» y 曾经 es «alguna vez (en el pasado)»: los dos hablan del pasado.

### Glosario (* = fuera de nivel)

| 简体 | 繁體 | Categoría | Español | Nivel en la lista |
|---|---|---|---|---|
| 各位 | 各位 | expresión | estimados, todos ustedes (en avisos) | HSK 3 |
| 暑假 | 暑假 | sustantivo | las vacaciones de verano | HSK 4 |
| 将* | 將* | adverbio | (formal) va a | HSK 5 |
| 培训班 | 培訓班 | sustantivo | el curso (de capacitación) | HSK 4 |
| 学时 | 學時 | sustantivo | la hora de clase | HSK 4 |
| 教学楼 | 教學樓 | sustantivo | el edificio de aulas | HSK 1 |
| 分为 | 分為 | verbo | dividirse en | HSK 4 |
| 初级 | 初級 | adjetivo | inicial (nivel) | HSK 3 |
| 中级 | 中級 | adjetivo | intermedio (nivel) | HSK 2 |
| 测试 | 測試 | sustantivo | la prueba | HSK 4 |
| 班级 | 班級 | sustantivo | el grupo, la clase | HSK 3 |

### Capa 2 (opcional)

- Nota: **培训班分为初级和中级两个班。** — 分为…: «se divide en…». Es típico de avisos y textos formales.
- Colocación: **提高水平** (提高水平) — mejorar el nivel
- Colocación: **安排班级** (安排班級) — asignar el grupo

---
