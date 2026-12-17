# Pendientes de la app · encontrados por las pruebas

Escrito a mano. Cosas de la **app** (y, al final, de las pruebas y del CI) que una prueba dejó a la vista y que todavía no se corrigen:
las ve Ulises antes de tocar código de la app.

**Índice rápido de lo consolidado el 2026-11-23** (secciones al final del archivo): [Para el docente (pinyin)](#para-el-docente-pinyin-lista-de-preguntas) · [Observaciones de Gemini en #166](#observaciones-de-gemini-en-166-muestra-de-voz-y-su-veredicto) · [`lector-oro`](#lector-oro-intermitencia-qué-se-hizo-y-qué-queda) · [Observaciones visuales](#observaciones-visuales-sin-investigar) · [Diferido](#diferido-nada-de-esto-está-aprobado-todavía).

## Video de la guía: DESACTUALIZADO (nombres de las pestañas) — `tools/video-guia`

- **Qué pasó:** el cambio de rótulos de la barra inferior (`chore/rotulos-barra`: **Hoy → Repasar**, **Entrenar → Practicar**, **Yo → Ajustes** con ⚙️; Aprender no cambia) dejó desactualizado el video de la guía de 90 segundos. **No se regraba** (decisión de Ulises, 2026-12-01): el video sigue mostrando la barra y diciendo los nombres viejos.
- **Dónde quedaron los nombres viejos:**
  - La locución y el guion: `tools/video-guia/guion.md` (escenas «Hoy», «Entrenar» y «Yo»: «Esta es tu tarjeta de hoy…», «En Entrenar practicás…», «En Yo mirás tu racha…») y `tools/video-guia/escenas.js` (`nombre` y `locucion` de las escenas `hoy`, `entrenar` y `yo`).
  - Las imágenes del video (la barra con «Hoy», «Entrenar», 🙂 «Yo»).
- **Qué no se rompe:** las escenas navegan por `id` (`tap: '#nav-aprender'`, `#nav-yo`, …), que **no cambiaron**; el generador sigue corriendo.
- **Si algún día se regraba:** cambiar el guion y `escenas.js` a Repasar / Practicar / Ajustes (⚙️), y revisar que la locución siga cabiendo en el tiempo de cada escena (los nombres nuevos son más largos). Hasta entonces, no publicar el video como si describiera la app actual.

## Barra inferior: con letra muy grande los rótulos nuevos se cortan antes que los de «Hoy / Entrenar / Yo»

- **Qué pasó:** al renombrar las pestañas (Repasar, Practicar, Ajustes), las cuatro etiquetas son largas: la suma de sus anchos pasa de ~147 a ~206 px (a 100 % de letra, tipografía del sistema de Chromium). `.nav-btn` ya tiene **padding 0** (cada columna mide 80 px a 320 px), así que no hay relleno que recuperar.
- **Medido el 2026-12-01** (Chromium de Playwright; la barra se considera rota si su ancho de scroll pasa del visible, si el último botón se sale de la pantalla o si un texto se sale de su celda; escalas de a 5 % del tamaño de letra de la raíz):

  | Ancho · tipografía | Hoy rompe desde | Nuevos rompen desde |
  |---|---|---|
  | 320 px · del sistema | 200 % | **160 %** |
  | 320 px · más ancha (DejaVu Sans) | 180 % | **135 %** |
  | 360 px · del sistema | 225 % | **180 %** |
  | 360 px · más ancha | 200 % | **155 %** |

  En chino (2 caracteres) la barra no rompe hasta el 200 % en ninguno de los cuatro casos.
- **Decisión de Ulises (2026-12-01):** **no se toca el tamaño de letra ni el relleno** de la barra. Se prueba un criterio **absoluto** (`tests/rotulos-barra.test.js`): a 360 px los rótulos no rompen hasta el 150 % (las dos tipografías) y a 320 px, hasta el 130 %. El punto de quiebre medido queda **documentado** en una comprobación marcada que no falla.
- **Qué se probó para recuperar la paridad, sin aplicarlo:** letra de la barra a .72rem recupera 10–15 puntos (no alcanza); espaciado −0.03em, menos; columnas por contenido, nada. La paridad exigiría bajar la letra de 12,5 px a ~9,6–9,9 px a 320 px.
- **No verificado:** la tipografía real del teléfono y el tamaño de letra de Android. Con letra de accesibilidad grande (Android 14 permite hasta 200 %) la barra puede cortarse antes que antes del cambio. Caso de celular `at` de `docs/prueba-celular.md` para registrar el punto de quiebre real.
- **Si molesta en un teléfono real:** las salidas medidas son bajar la letra de la barra (~9,6–9,9 px para igualar a hoy), o dejar que la barra se desplace en horizontal cuando no quepa (no se midió).

## Practicar (antes «Entrenar»): el subtítulo de «Planillas de escritura» desborda a 320 px con una fuente del sistema más ancha que Inter

- **Dónde:** vista Practicar (antes «Entrenar»), bloque «✍️ Planillas de escritura 写字» (`#writer-banner`, `index.html`): el subtítulo
  `<span class="reader-lang">hojas A4 para imprimir, con orden de trazos</span>`. `.reader-lang` lleva
  `white-space: nowrap` (`style.css`), así que la frase no puede partirse.
- **Cuánto (medido el 2026-11-19, 320 × 740, Chromium de Playwright 1.63.0):** la cabecera mide 243 px de ancho.
  - Con **Inter**: el subtítulo ocupa 269 px, más ancho que su cabecera, pero termina en x = 309 px, dentro de la
    pantalla. No hay desborde. En el contenedor de desarrollo la app sale en Inter por una regla local de fontconfig
    (`/etc/fonts/conf.d/56-prefer-inter.conf`, que no viene de ningún paquete) que manda «Segoe UI», system-ui y
    sans-serif a Inter.
  - Con **DejaVu Sans** (lo que resulta sin esa regla, aun con `fonts-inter` instalado): ocupa 316 px, termina en
    x = 356,2 px y la página desborda **36,2 px** (`scrollWidth` 356 en una pantalla de 320). A 360 px no desborda con
    ninguna de las dos.
  - Roboto (la de Android) no estaba instalada: sin medir.
- **Cómo apareció:** la primera corrida de la batería en GitHub Actions (PR #144) dio roja `practica-hsk4` a 320 px.
  La comprobación junta «HSK 4 dice lecturas» con «la página no desborda», por eso el mensaje nombra a HSK 4; la fila de
  HSK 4 no desborda. Reproducido en el contenedor forzando DejaVu Sans con fontconfig (y también quitando solo la regla
  local): las mismas 8 fallas. La fuente que usó la máquina de GitHub en esa corrida no quedó registrada (desde la
  corrida 2 el workflow la imprime antes y después de instalar las fuentes).
- **Mientras tanto:** el workflow instala `fonts-inter` y la misma regla (`tests/lib/fontconfig/56-prefer-inter.conf`),
  y falla si «Segoe UI», system-ui o sans-serif no resuelven a Inter. Eso hace reproducible la CI; **no** arregla la
  app en dispositivos con una fuente más ancha.
- **Estado:** pendiente. No se corrigió.

## Reintentos del aviso del modo sin conexión (`sw-aviso.js`)

- **Dónde:** `reintentar()` (la guarda `reintentando`, líneas 46, 134, 135 y 145 en el estado de #151) y el listener del evento `online` (línea 160).
- **Qué falta:**
  - Tope de 3 reintentos por sesión en el evento `online`. No cuentan el botón «Reintentar» ni el reintento al abrir.
  - `finally` en `reintentar()` para soltar la guarda, y un tiempo máximo (`AbortController`) en el `fetch`. Hoy un pedido colgado deja el botón en «Descargando…» y los `online` siguientes no hacen nada hasta que ese pedido termine o se recargue la página.
- **Cómo se encontró:** lectura del código. No se midió.
- **Prueba a agregar:** una en `tests/sw-aviso-version.test.js` con 5 eventos `online` seguidos y otra con un pedido colgado.
- **Estado:** corregido en `fix/reintentos-online` (tope de 3 en `online`, `finally` y tiempo máximo de 15 s por pedido; pruebas S y T).

## Cabeceras `Cache-Control` del service worker

- **Qué falta:** verificar las cabeceras `Cache-Control` de `sw.js` y de los archivos del PRECACHE en producción. El `install` no usa `cache: 'reload'`. Si Vercel sirve con `max-age` largo, reforzar la instalación.
- **Cómo se encontró:** en el laboratorio (Chromium, todo servido con `max-age=31536000, immutable`) el cartel de versión nueva apareció, pero tras «Actualizar» la pestaña siguió con el `nav.js` viejo. Qué manda Vercel de verdad no se pudo verificar desde el contenedor.
- **Cómo verificarlo:** `curl -sI https://<dominio>/sw.js` o DevTools → Network (`cache-control`, `age`, `etag`).
- **Estado:** pendiente, sin verificar.

## Dominio de producción

- Revisar GitHub Pages y cuál es el dominio de producción: `app.js:256` menciona `github.io ↔ vercel.app`, y el dominio de Vercel que aparece en el código es la URL de la API de voz.

## Diaria: la URL del audio del servidor no se libera al cortarlo (`daily-stories.js`)

- **Dónde:** `dsPlayLine` crea `URL.createObjectURL(...)` para el audio del servidor y la libera **solo** en `audio.onended`. `dsStop()` (cerrar la escena, ✕, Escape, «Practicar», Atrás, o tocar otro 🔊) pausa `dsPlayer` y lo suelta, pero **no hace `URL.revokeObjectURL`**: un audio cortado antes de terminar deja su blob en memoria hasta cerrar la pestaña.
- **Cómo se encontró:** lectura del código al arreglar el bloque 3 de `fix/un-solo-audio` (A11/A12). **No se midió.**
- **Magnitud esperada:** una frase corta de TTS por cada corte (decenas de KB); no es un problema de uso normal, pero se acumula si se cortan muchas líneas seguidas.
- **Qué falta:** guardar la URL junto a `dsPlayer` y revocarla en `dsStop()` (con cuidado de no revocarla dos veces: `onended` también lo hace). Prueba: una suite que cuente `createObjectURL` / `revokeObjectURL` con un 🔊 cortado.
- **Estado:** pendiente. No se corrigió en el bloque 3 (el pedido era el audio, no la memoria).

## «Escuchar todo» (lecciones TOCFL): resaltado de la línea activa con rayas verticales oscuras

- **Qué se vio (observación visual, sin investigar):** en «Escuchar todo» de lecciones TOCFL con texto largo, el resaltado de la línea activa (`.lq-line.is-playing`, `lessons-listen.js`) se ve con **rayas verticales oscuras** y un **bloque suelto al inicio del segundo renglón** (el texto largo se parte en dos líneas).
- **Dónde se vio:** celular (Android, Brave), en la prueba de los casos h–l (modo avión, con la voz del sistema). **No** se probó en otro navegador ni con la voz del servidor.
- **Cómo se encontró:** a ojo, mientras se probaba el audio en el celular (aviso del usuario).
- **Qué falta:** una Fase 1 de **solo lectura** (reproducir en el navegador con un texto largo y 320/360 px, ver el CSS de `.lq-line.is-playing` y el marcado de la línea), antes de cambiar nada.
- **Estado:** pendiente, sin investigar. No se tocó.

## Diaria: el 🔊 del renglón anterior queda en ⏳ deshabilitado al tocar otro

- **Dónde:** `dsPlayLine`: el botón pasa a «⏳» y `disabled` y solo vuelve en `audio.onended` / `u.onend` (con la guarda `myTok === dsTok`). Al tocar OTRO renglón, `dsStop()` sube el token y corta el audio/la voz del anterior: su restauración no corre (un audio pausado no dispara `ended`; la voz cancelada dispara su evento ya con el token nuevo).
- **Medido** (Chromium, con voz del sistema simulada que avisa `onerror` en el turno siguiente, y con el audio del servidor simulado): después de tocar el renglón 0 y luego el 1, el botón del renglón 0 queda «⏳» y deshabilitado, **igual en `main` (`ed2d19e`) que con el bloque 3**. No lo causa ni lo arregla el bloque 3. En el celular puede variar según cuándo dispare el motor el evento de la voz cancelada (**sin verificar** en un dispositivo real).
- **Qué falta:** restaurar el botón anterior al cortarlo (guardar `{btn, texto}` junto al audio/la voz en curso y devolverlo en `dsStop()`), con su prueba.
- **Estado:** pendiente. No se corrigió.

## Pinyin de «Pronunciación libre»: lecturas que siguen mal y pinyin por palabra

- **Hecho en `fix/pinyin-libre`:** las burbujas usan `pinyinFor(texto, 'hsk')` (como el Lector); 什麼, 還是, 長大, 銀行, 睡覺, 覺得, 音樂… salen bien.
- **Sin arreglar (mismo mecanismo que el Lector y las lecciones, medido en el navegador):**
  - Polifonías que dependen de la oración: 他長得很高 sale «cháng dé» (es «zhǎng de»), 一行人 «yì xíng rén» (es «yì háng rén»), 得去 «dé qù» (es «děi qù»).
  - ~~El tono de la sílaba neutra: 還是 sale «hái shì» (los diccionarios escriben «háishi»).~~ Corregido en `feat/pinyin-tono-neutro`: sale «hái shi».
  - Texto con letras latinas dentro de la transcripción: sale letra por letra, y `pinyinFor` pega una «r» suelta a la letra anterior (la regla del 兒: `/ r(?= |$)/`), así que «world» sale «w or l d» (antes «w o r l d»).
- **Pinyin agrupado por palabra** («shénme», «dōngxi», «háishi»): **no** se hizo. Las tarjetas lo muestran desde los datos de vocabulario por palabra (con `háishi` en HSK y `háishì` en TOCFL), pero ningún mecanismo de oraciones de la app agrupa; el espacio entre sílabas es la convención de la app. Sería una función nueva (segmentar por palabra y consultar los datos), no un arreglo.
- **Estado:** pendiente, sin investigar más.
- **Regresiones medidas en #162 (43 de 7 816 formas tradicionales; 578 mejoran):** tratadas en `fix/pinyin-correcciones` (abajo). El detalle original queda como historia:  `pinyinFor` pasa cada carácter a simplificado y varios tradicionales distintos caen en un simplificado polífono, así que algunas palabras que pinyin-pro leía bien en tradicional ahora salen mal, **igual que en el Lector** (es el mismo mecanismo): 為 como «wèi» en 變為, 列為, 視為, 定為, 尤為, 為人, 身為, 有為, 為師, 孝為先 (es «wéi»); 臟 en 心臟, 肝臟 (es «zàng», sale «zāng»); 髮 en 理髮, 千鈞一髮 (es «fà»); 幹 en 幹嘛, 說幹就幹 (es «gàn»); 載體, 轉動, 處在, 盡可能, 還款 («huán kuǎn»); y varios caracteres sueltos (調, 應, 夾, 桿, 鋪, 鑽, 縫, 捲, 擰, 嗆, 囂, 蔭). Arreglo posible: sumarlas a `PINYIN_ERRORES` (`pinyin-familias.js`), pero eso cambia el pinyin de toda la app, no solo de free-talk: **PR aparte, con tu OK**.

## Pinyin: lo que `fix/pinyin-correcciones` NO corrige (para el docente)

- **Dudosas, fuera de la tabla (decide el docente):**
  - **盡可能:** ~~los datos de HSK5 dicen «jìn kěnéng»~~ **Resuelto (dic 2026):** los datos de HSK5 pasan a «jǐn kěnéng», como pinyin-pro.
  - **處在:** «chǔ zài» como en 處在困境, pero 好處在於 y 到處在找 se leen distinto; una entrada por palabra rompería esas frases. Quedan como pinyin-pro.
  - **為人 / 有為 / 為師:** «wéi» en 為人 (conducta), 有為, 為師; pero 為人民 es «wèi rénmín» (una entrada 為人 necesitaría la exclusión «民»).
  - **轉動:** existen «zhuǎndòng» y «zhuàndòng» con sentidos distintos; los datos dicen «zhuǎn», pinyin-pro «zhuàn».
  - **定為** (sacada de la tabla por decisión del usuario): «wèi» (por, para) en 一定為你 / 決定為你 / 肯定為你 (他一定為你高興 = «tā yí dìng wèi nǐ gāo xìng») y «wéi» (como) en 被定為國家公園, 被認定為英雄, 設定為預設, 確定為目標. Con la palabra sola no se distingue y una guarda por prefijo (一 / 決 / 肯 / 確) también tapaba 確定為目標. **Queda como pinyin-pro («wèi» siempre): los «wéi» siguen mal** (fijado en la suite como límite conocido, junto con las frases en «wèi», que siguen bien). **Para el docente:** ¿hay una regla simple para distinguirlas (qué sigue a 為: sustantivo/pronombre vs. «国家公园», «英雄»)? Sin eso no se agrega.
- **Grupos C y D de las 43** (sílaba neutra y caracteres sueltos polífonos): no se tocan; los sueltos no se arreglan con un diccionario por carácter.
- **Límite aceptado de la regla por carácter:** 臟 se lee siempre «zàng» (órganos); en texto informal se escribe 臟 por 髒 («sucio», zāng) y ahí da «zàng» (fijado en la suite: 很臟). Para quien escribe en simplificado la regla por carácter no actúa (发, 脏 y 干 son polífonos): por eso las 6 palabras del grupo A también van por palabra.
- **Otros 为 con pronombre a la derecha** (改變為你而來, 終身為你服務, 電視為你直播: «wèi») salen hoy «wéi» con las claves 变为 / 身为: **riesgo conocido, medido**, aceptado por ser raros; pero **視為你的朋友** es «wéi» (correcto) y no se puede proteger con un pronombre. Revisar con el docente.
- **TOCFL: 髮 = «fǎ»; HSK: 髮 = «fà». PENDIENTE DE CONFIRMAR CON EL DOCENTE.** «fǎ» sigue la lista TOCFL (头发 «tóu fǎ», 发型 «fǎ xíng») y el estándar de Taiwán; «fà» es el del continente. Esto cambia 理髮, 千鈞一髮 y 銀髮族 (hoy «fà») a «fǎ» en la familia TOCFL. Si el docente prefiere «fà» también en TOCFL: sacar la entrada `'髮': 'fǎ'` de `PINYIN_CARACTERES_TRAD.tocfl` y el «lǐ fǎ» de 理发 (los dos tienen mutación en `tests/pinyin-correcciones.test.js`).
- **乾嗎** («¿está seco?») no se corrige a «gàn ma» (la guarda de 乾 lo salta); queda como pinyin-pro («gàn má», que también está mal: debería ser «gān ma»).
- **Con 了 y 什么 después de una entrada con 为** se deja la lectura de pinyin-pro: «變為了現實» (biànwéi le) sale «biàn wèi le».
- **Sin mutación propia:** la regla «coincidencia más larga primero» (no hay claves que se contengan entre sí hoy).

## Pinyin: 地, 得, 著 y 血 — CORREGIDOS en `fix/pinyin-particulas` (lo medido, cómo y los límites)

- **Qué se corrigió** (todo dentro de `pinyinFor`, capa «C» de `pinyin-familias.js`; `pinyinPro` y sus otros llamadores no cambian): 地 adverbial «dì» → «de» (慢慢地); 得 de complemento «dé» → «de» (说得对, 美得沉鱼落雁, 看得见); 著 en tradicional «zhù» → «zhe» / «zháo» / «zhuó» (拿著, 著急, 著手); 血 de 一针见血 «xuè» → «xiě»; 非得 y 总得 «děi»; y las neutras 舍不得 / 怪不得 / 恨不得 / 看得出 / 受得了.
- **Cómo:** «por defecto + excepciones», porque `pinyinFor` recibe texto libre. Las listas son **estáticas** (no dependen del orden de carga ni de que el vocabulario esté): 148 palabras con «dì» (77 del vocabulario + 71 comunes que no están en los datos); 83 con «dé» (40 del vocabulario + 43 comunes: 不得不, 得到, 取得, 难得, 心得, 得意, 得罪, 得分, 了不得, 不得已, 适得其反…); y 30 con «zhù» (5 del vocabulario + 25, con variantes tradicionales: 著名, 著作, 显著, 巨著…). `tests/pinyin-particulas.test.js` comprueba contra el vocabulario HSK/TOCFL que cada palabra siga leyéndose así.
- **Medido el 2026-11-30 sobre 28 145 cadenas de chino de la app** (antes = `pinyinFor` de `main`, después = el nuevo): 200 cambian. 得 «dé» → «de»: 103 · 著 «zhù» → «zhe»: 60, → «zháo»: 12, → «zhuó»: 9 · 地 «dì» → «de»: 28 · 血: 0 (一针见血 solo está en el módulo 成语). Cambios en OTROS caracteres (colaterales, todos intencionales y correctos): 舍不得 «shè bù» → «shě bu», 怪不得 / 恨不得 «bù» → «bu» (neutro), 受得了 «le» → «liǎo», y el 不 de 睡不著 / 用不著 pasa de «bú» a «bù» porque 著 dejó de ser de 4.º tono.
- **Qué NO cambia (con prueba):** 地 como sustantivo (这块地, 一片地, 地 al final de la frase, 土地, 地方, 当地, 地铁, 天长地久), 得 con «dé» (不得不, 得到, 取得, 难得, 心得, 得意, 得罪, 得分, 了不得, 不得已, 适得其反, 获得, 赢得, 值得, 任何人不得入内) y 我得了病 («dé le»), 著 en 著名 / 著作 / 顯著 / 巨著, 血 suelto y 流血.
- **Límites conocidos (sin resolver; van a «Para el docente (pinyin)»):**
  - **«děi» con sujeto** (我得 + verbo): 我星期一得交作业 (`data-embedded.js:648`), 人们过河得绕很远的路 (`lessons.js:4378`), 我得一天吃三次这个药 (`data-embedded.js:630`, y `data/sentences.json`, staging). Antes salían «dé», ahora «de»: **los dos mal** (deben ser «děi»); sin saber la clase de palabra no se distingue de un complemento.
  - **V + 得到 / 得出 / 得了 potenciales** (看得到, 做得到, 吃得了): siguen «dé» (como antes); 受得了 y 看得出, que están en el vocabulario, van por palabra.
  - **著 «zháo» de 睡不著 / 用不著** sale «zhe» (pinyin-pro lo lee así también en simplificado); mejora respecto de «zhù», pero no es «zháo».
  - **«帶著名片» / «拿著作業»** contienen 著名 / 著作 y se leen «zhù» (debe ser «zhe»): más raro que 著名 / 著作 como palabra.
- **Datos del vocabulario que contradicen al diccionario (se dejaron como estaban):** 不见得, 巴不得, 顾不得 y 落得 figuran con «dé» en el vocabulario HSK; el diccionario las trata como neutras. 值得 es «zhídé» en HSK y «zhíde» en TOCFL.
- **成语:** ya no lleva correcciones manuales (`ej_py_corr` / `py_corr`); `pinyinFor` da las 12 lecturas y el diff de **datos** de `classics-chengyu.js` quedó vacío. El mecanismo de corrección declarada se conserva con la tabla `CORRECCIONES` **vacía** (`tools/build-chengyu.js`).
- **Estado:** corregido. El tono neutro de 子 / 拾 quedó **corregido** en `fix/pinyin-neutro` (sección de abajo). Sigue **pendiente** lo de los colores de tono y el lector de Clásicos, que usan `pinyinPro` directo (sección siguiente).

## Colores de tono de Repasar: usan `pinyinPro` directo, no `pinyinFor` (127 de 670 oraciones cambiarían) — rama aparte

- **Dónde:** `app.js`, dos lugares: `renderWordHanzi` (~2123, tarjetas de palabra) y `renderSentenceText` (~2160, oraciones), con los colores de tono activados (apagados por defecto, `showToneColors`): `pinyinPro.pinyin(texto, { type: 'all' })`, no `pinyinItemsFor`.
- **Qué pasa:** el color sale del tono que da pinyin-pro SOLO: sin las correcciones de `pinyinFor` y, en tradicional, sin la conversión a simplificado.
- **Medido el 2026-11-30:** de las 670 oraciones distintas de Repasar (`chinese_simp_full` y `chinese_trad_full` de `data-embedded.js`), el color de tono cambiaría en **127** (19 %) con `pinyinItemsFor`, en 149 de 5 401 caracteres. Casi todo es texto tradicional leído por pinyin-pro: 嗎 «má» → «ma» (37), 們 «mén» → «men» (20), 於 «wū» → «yú» (14), 個 «gè» → «ge» (13), 為 «wéi» → «wèi» (10), 間 «jiàn» → «jiān» (8), 麼 «mó» → «me» (6), 幾 «jī» → «jǐ» (5), 應 «yīng» → «yìng» (4)… y algunas por la convención TOCFL (行李 «xíngli» → «xíng lǐ», 便宜 «piányi» → «pián yí»). Con esta rama, además, 地 / 得 / 著 de partícula se pintarían bien.
- **Qué falta:** que ambos lugares usen `pinyinItemsFor(texto, 'hsk' | 'tocfl')` (con `pinyinPro` de respaldo cuando devuelve `null`); es un cambio visible de Repasar, con su prueba. **Va en una rama aparte**: decidido al planear `fix/pinyin-particulas`.
- **Mismo patrón en el lector de Clásicos:** `classics-reader.js` (`pyLine`, línea 71) arma el pinyin con `pinyinPro.pinyin(zh)` directo, no con `pinyinFor` (cuando la línea no trae su pinyin guardado, `fi.py`). Por eso las correcciones de `pinyinFor` (地 / 得 / 著, 子 neutro, 收拾…) **no llegan al lector de Clásicos**, igual que a los colores de tono de Repasar / Hoy (`app.js`, mismos dos lugares). **Va en la misma rama aparte**: pasar los tres a `pinyinFor` / `pinyinItemsFor`, con su prueba. Ojo con los clásicos: en 论语 / 孟子 / 大学 el 子 de 子曰 y 君子 es «zǐ» (la lista cerrada de `fix/pinyin-neutro` lo respeta; falta comprobarlo con el texto completo del lector).
- **Estado:** pendiente.

## Pinyin: 子 sufijo y 收拾 — CORREGIDOS en `fix/pinyin-neutro` (lo medido, cómo y los límites)

- **Qué se corrigió** (todo dentro de `pinyinFor`, capa «D» y una entrada de la tabla por palabra en `pinyin-familias.js`; `pinyinPro` y sus otros llamadores no cambian): 子 sufijo «zǐ» → «zi» (虫子, 小伙子, 饺子, 肚子, 鞋子, 箱子, 勺子, 袖子…) y 收拾 «shōu shí» → «shōu shi» **solo en la familia HSK** (en TOCFL queda «shōu shí»: es una diferencia **regional** real —continente / Taiwán—, no una duda, y **no va al docente**).
- **Cómo:** regla «子 → zi si pinyin-pro lo da «zǐ», lo precede un carácter chino y NO es parte de una palabra de la lista cerrada `PINYIN_ZI_PALABRAS`» (no una tabla de palabras neutras: `pinyinFor` recibe texto libre). Probado con retención (reglas con el vocabulario HSK 1-6, evaluadas en HSK 7-9): la tabla acierta 36 de 68 (igual que hoy: no mejora nada con palabras nuevas) y la regla 64 de 68 (cero neutras mal; las 4 que fallaban —瓜子, 莲子, 棋子, 知识分子— están ahora en la lista). Con todo el vocabulario HSK 1-9 en -子 (132 palabras): hoy 85 bien y 47 mal; con la regla, 132 bien (`tests/pinyin-neutro.test.js` lo comprueba contra el vocabulario).
- **La lista cerrada de «zǐ»** (con el motivo en el código): 子 «semilla / pieza» (瓜子 莲子 松子 棋子 精子 卵子 孢子), 子 de persona culta, maestro, noble o hijo (君子 孔子 孟子 庄子 弟子 学子 赤子 仙子 诸子 长子…), 子 científico (电子 原子 分子 知识分子 量子…), 子 como rama terrestre (甲子 庚子 子时 子夜…) y las palabras que **empiezan** con 子 cuando las precede otro carácter (我的子女, 他们的子孙, 这些子弹, 的子夜: la lista se mira por palabra que *contenga* el 子, no solo por las que terminan en él).
- **Medido el 2026-12-08 sobre los textos que se dibujan con `pinyinFor`** (lecciones, lecturas, Diaria, práctica tipo examen; textos únicos por contenedor): 子 ya neutro 64 simp / 44 trad (no cambian), **«zǐ» → «zi»: 17 simp / 15 trad**, queda «zǐ» (correcto) 12 simp / 11 trad (君子 de las citas clásicas, 孟子, 子 de 子不学, 电子邮件 / 电子书). Cambian: Diaria (鞋子, 饺子), lecciones (箱子 `lessons.js:4018`, 儿子 `lessons-extra.js:944`; niños: 肚子 ×3 `lessons-ninos.js:1046,1392`), lecturas (孩子, 肚子, 饺子 ×8 en 过年包饺子 `readings-examen.js:1085`), Niños sonidos (橙子, 椰子). Práctica tipo examen: nada. **Cambios en otros caracteres: 0.** 拾: 0 ocurrencias en esos textos (solo está en el vocabulario).
- **Qué NO cambia (con prueba):** 孔子, 君子, 孟子, 子女, 子孙, 子弹, 电子, 原子, 瓜子, 莲子, 棋子, 弟子, 学子, 甲子, 庚子, 子时, 知识分子, 子 después de un signo (子不学) y 子 al principio del texto; 老子 sigue «zǐ» (ver «Para el docente»); 小子, 孙子 y 儿子 ya salían neutros; 拾起, 拾金不昧, 拾取, 拾荒者 y 拾 suelto siguen «shí».
- **Límites conocidos (sin resolver):**
  - **Un 子 sufijo seguido de una palabra de la lista que empieza con 子 queda «zǐ»** (como antes): 孩子弹钢琴 («hái zǐ dàn…», debe ser «hái zi tán»).
  - **Palabras con 子 inicial que no están en la lista** (子公司, 子集, 子类, 子系统, 子目录): precedidas por un carácter chino salen «zi» (debe ser «zǐ»). Se pueden agregar si el docente las quiere.
  - **Nombres propios** (山田花子, 名子…): 子 sufijo sale «zi» (el nombre se lee «zǐ» en chino). No se distingue de 孩子 sin saber la clase de palabra.
  - **Los clásicos:** `classics-reader.js` y los colores de tono no pasan por `pinyinFor` (ver la sección de arriba); el texto clásico pegado en el Lector sí.
- **Otros neutros con la misma causa — rama futura, NO en esta** (solo medido, el 2026-12-08, comparando `pinyinFor` con el pinyin de diccionario de las 10 942 palabras HSK 1-9): 304 palabras difieren **solo** en el tono neutro (otras 328 difieren por otros motivos, r final, sandhi…, fuera de alcance). Por carácter que debería ser neutro y sale marcado: 子 44 (lo de esta rama) · 不 27 (对不起, 差不多, 看不起) · 上 16 (车上, 地上, 晚上) · 边 12 (北边, 里边) · 下 9 (坐下, 放下) · 候 6 (时候) · 气 6 (运气, 脾气) · 友 5 (朋友) · 里 4 · 意 4 · 实 4 · 道 4 · 头 4 (罐头, 上头) · 方 3 · 人 3 · 事 3 · 情 3 · 思 3 · 夫 3 · 活 3 · 司 3 … Los demás tienen 2 o menos. 石头, 木头, 么, 们 y 东西 ya salen bien. Sirve de punto de partida para esa rama (medir por texto dibujado antes de proponer una regla).
- **Estado:** corregido (`tests/pinyin-neutro.test.js` + 17 mutaciones en `tests/pinyin-neutro-mutaciones.test.js`).
- **Hecho en `feat/pinyin-tono-neutro` (capa E de `pinyinArrayFor`, solo HSK):** tabla `PINYIN_NEUTROS` con 89 palabras del vocabulario HSK 1-6 cuyo pinyin oficial difiere de `pinyinFor` **solo** en el neutro (谢谢, 朋友, 名字, 晚上, 时候, 多少, 对不起, 差不多, 意思, 清楚, 舒服, 麻烦, 消息, 葡萄…). Se aplica la más larga primero y solo si cada sílaba coincide sin tono con lo que ya había; guardas «no seguida de» / «no precedida de» (多少年, 多多少少, 马上边, 首先生, 晚上车, 老婆婆, 意想不到, 故事天明). De las 145 palabras HSK 1-6 con esta diferencia quedan bien 116. Afuera a propósito (29): V + 上/下/里 y N + 上 compositivos (车上, 地上, 关上, 网上, 身上, 家里, 坐下, 放下, 留下, 见过, 穿上, 手里, 眼里, 停下, 岸上, 剩下, 事实上, 表面上), dos lecturas según el sentido (地方, 大人, 爱人, 大方, 人家, 买卖, 自在, 熟悉, 费用), 了不起 (除了不起床) y 打发 (fijado «dǎ fā» en pinyin-correcciones). HSK 7-9 queda para el docente. Medido sobre 27 583 cadenas de chino de la app: cambian 710, todas de tono en una palabra de la tabla. Los colores de tono (pinyinPro directo) siguen sin pasar por acá.

## (Historial) Pinyin: `pinyinFor` marca tono pleno donde el diccionario pone neutro (子 en 虫子 y 小伙子, 拾 en 收拾) — 子 / 拾 CORREGIDOS en `fix/pinyin-neutro`; 地, 得, 著 y 血 en `fix/pinyin-particulas` (ver arriba). Lo de abajo es lo medido ANTES de corregir

- **Dónde:** `pinyinFor` / `pinyinArrayFor` (`pinyin-familias.js`), que parte de `pinyinPro.pinyin(texto, { type: 'array' })`. pinyin-pro lee la sílaba final de estas palabras con tono pleno; en la familia TOCFL hay además una tabla por palabra (`window.PINYIN_TOCFL`, `pinyin-tocfl.js`) que las corrige solo si la palabra está en ella.
- **Qué sale (medido el 2026-11-30 con pinyin-pro, `pinyin-familias.js`, `familyOf` de `app.js` y `pinyin-tocfl.js` cargados; `pinyinPro.pinyin` solo da lo mismo que la familia «HSK y el resto»):**

| Palabra | Diccionario (datos de la app) | `pinyinFor` familia HSK | `pinyinFor` familia TOCFL |
|---|---|---|---|
| 虫子 / 蟲子 | chóngzi | chóng **zǐ** | chóng zi (la tabla, `pinyin-tocfl.js:54`) |
| 小伙子 | xiǎohuǒzi | xiǎo huǒ **zǐ** | xiǎo huǒ zi (la tabla, `pinyin-tocfl.js:278`) |
| 收拾 | shōushi (HSK 5) · shōushí (TOCFL B2) | shōu **shí** | shōu **shí** (no está en la tabla) |

- **Dónde aparecen estas palabras en los datos actuales (grep, solo lectura):**
  - `data-embedded.js`, tarjetas de vocabulario con su **propio** pinyin (con tono neutro, bien): HSK4 línea 634 (虫子 *chóngzi*, 小伙子 *xiǎohuǒzi*); HSK5 línea 635 (收拾 *shōushi*); TOCFL-B3 línea 643 (虫子 *chóngzi*); TOCFL-B4 línea 644 (收拾 *shōushí*, con tono pleno en el dato); TOCFL-C línea 645 (小伙子 *xiǎohuǒzi*).
  - `data/hsk4.json` (虫子, 小伙子) y `data/hsk5.json` (收拾): lo mismo, de donde sale lo anterior.
  - `pinyin-tocfl.js`: 虫子 y 小伙子 (líneas 54 y 278). `pinyin-pro.min.js` trae solo 不可收拾 («bù kě shōu shi»), no 收拾 suelto.
  - **Ningún texto que se dibuje con `pinyinFor`** (lecciones, lecturas, clásicos, Diaria, práctica tipo examen) contiene hoy estas palabras: el defecto **no se ve en pantalla hoy**. Se vio al redactar las frases de ejemplo de 成语 (虫子, 小伙子 y 收拾 salían con tono pleno); se cambiaron por 小虫, 年轻人 y 整理 en `feat/chengyu` en vez de tocar `pinyinFor`.
  - Aparecería en lo que el alumno escribe o pega y se lee con `pinyinFor` («Pronunciación libre», textos personales del Lector).
- **Alcance real: sin medir.** Es un patrón (sufijo 子 y otras sílabas neutras que pinyin-pro no marca), no solo estas tres palabras. Para medirlo: comparar `pinyinFor(palabra)` con el pinyin de cada tarjeta HSK/TOCFL de `data-embedded.js` (que sí trae el neutro) y listar las diferencias solo de tono.
- **Mismo defecto, otro carácter: 地 como partícula adverbial sale «dì» y debe ser «de»** (慢慢地, 勇敢地, 不以为然地). `pinyinFor` y pinyin-pro dan «dì» siempre, también en la familia TOCFL (`PINYIN_TOCFL` no tiene una regla para 地). Medido el 2026-11-30 con `pinyinFor`.
  - **Dónde aparece en los datos actuales** (búsqueda por heurística, no semántica: tramos de chino con 地 entre otros caracteres, quitando ~150 compuestos como 地方, 土地, 当地, y mirando solo dónde `pinyinFor` da «dì»). 20 contextos distintos con 地 partícula (las variantes simplificado/tradicional cuentan una vez):
    - `data-embedded.js`: línea 647 (老师慢慢地讲解课…).
    - `lessons.js`: líneas 2693 (很高兴地出发), 3121 (轻轻地拍了拍), 3136 (很小心地说), 4003 (慢慢地读了), 4018 (小心地把信收…).
    - `lessons-extra.js`: líneas 312 (一分一分地过去), 851 (慢慢地品尝), 1434 (意犹未尽地交流着).
    - `lessons-dele.js`: líneas 422 (自由地生活), 584 (一只羊…地来 y 一根线…地纺: dos), 813 (自然地邀请).
    - `readings-tocfl.js`: línea 502 (不好意思地笑一笑).
    - `data/exams/hsk4.json` (líneas 441, 531) y `data/exams/hsk5.json` (líneas 171, 366, 576, 801): son **staging**, la app no los lee (todo viaja embebido; `data/README.md`).
  - **No cuentan (en estos «dì» es correcto):** 天长地久 y 天经地义 (`data-embedded.js`), 翻天覆地 (`hsk5.json`), 於地 (`classics-datong.js`) y 分地之利 / 因地之利 (`classics.js`).
  - **Cobertura:** es un piso, no un total: no mira textos que el alumno escribe o pega, ni 地 al inicio de un tramo, y puede mezclar algún sustantivo que no estaba en la lista de compuestos.
  - **Dónde se ve en pantalla** (`pinyinFor` en vivo): el Lector (`reader.js`, `pinyinItemsFor`), las lecciones (`lessons-graduated.js`), la práctica tipo examen (`exam-practice.js`) y «Pronunciación libre» (`free-talk.js`). **Aparte, sin pasar por `pinyinFor`:** los colores de tono de Repasar (`app.js` ~2160, `pinyinPro.pinyin(displayText, { type: 'all' })`, apagados por defecto) pintan 地 con el color del 4.º tono en lugar del neutro.
  - **(Historial) En 成语 estaba resuelto a mano** con `ej_py_corr` / `py_corr`; **ya no**: `pinyinFor` lo da bien desde `fix/pinyin-particulas`.
  - **Para arreglarlo (rama aparte):** una regla en `pinyin-familias.js` para 地 tras adverbio/adjetivo y delante de un verbo (o una tabla por palabra, como `PINYIN_TOCFL`), y que los colores de tono de Repasar usen `pinyinItemsFor` en vez de `pinyinPro` directo. Con su prueba en `tests/pinyin-correcciones.test.js`. Cuando esté, `ej_py_corr` deja de hacer falta (el validador avisa si «no corrige nada»).
- **Mismo defecto, tercer carácter: 血 en 一针见血 sale «xuè» y debe ser «xiě»** (lo confirmó el pedido de la tanda 3). `pinyinFor` y pinyin-pro dan «xuè» siempre: `血` suelto, 流血, 吐血 y `一针见血` (`yì zhēn jiàn xuè`, medido el 2026-11-30). 血 tiene dos lecturas, «xuè» (lengua escrita) y «xiě» (habla); cuál va depende de la palabra y **no medí qué otras palabras de la app pedirían «xiě»**.
  - **Dónde aparece en los datos actuales:** 一针见血 solo está en `tools/chengyu/fuente.json` (tanda 3, `chengyu_29`); no figura en `data-embedded.js`, `lessons*.js`, `readings*.js` ni en `data/*.json`.
  - **(Historial) En 成语 estaba resuelto a mano** (`py_corr` / `ej_py_corr`); **ya no**: `pinyinFor` da «xiě».
  - **Aparte, sin pasar por `pinyinFor`:** los colores de tono de Repasar pintan 血 con el color del 4.º tono (el de «xuè»); «xiě» es 3.º.
  - **Para arreglarlo (rama aparte, junto con 地):** una tabla por palabra o regla en `pinyin-familias.js` (一针见血, 吐血…) y que los colores de tono usen `pinyinItemsFor`. Cuando esté, `py_corr` y `ej_py_corr` dejan de hacer falta (el validador avisa si «no corrige nada»).
- **Mismo defecto, cuarto carácter: 得 como complemento (V/A + 得 + grado) sale «dé» y debe ser «de»** (她美得沉鱼落雁 → «měi dé», no «měi de»). Es **mucho más común que los otros**: pinyin-pro y `pinyinFor` leen «dé» en casi todo 得 de complemento, también con línea completa (medido el 2026-11-30: 你说得对 → «nǐ shuō dé duì», 他跑得很快 → «tā pǎo dé hěn kuài», 我们玩得很开心 → «wán dé hěn kāi xīn»). 觉得 y 记得 salen bien («jué de», «jì de») con línea completa.
  - **Qué NO es el defecto (no se toca):** «dé» es correcto en 赢得, 获得, 取得, 值得, 不得已, 不得了, 心安理得, 怡然自得, 哭笑不得, 只得 y en el 得 clásico (得道, 心不可得). En las 30 frases de 成语 solo hay dos 得: 赢得 (frase 13, bien) y 美得 (frase 25, la corregida); los 11 的 salen todos «de» (ninguno mal).
  - **Dónde aparece en los datos actuales** (búsqueda por patrón, no semántica: carácter + 得 + adverbio, adjetivo o negación, sin los compuestos de arriba; **35 contextos distintos** con simplificado y tradicional contados una vez, con algo de sobreconteo cuando una misma frase se repite): `data-embedded.js` 3 (líneas 646 «说得不好» y 648 «睡得很少»); `lessons.js` 3 (1467, 1775, 3151); `lessons-extra.js` 3 (314, 485, 753); `lessons-dele.js` 5 (148, 159, 259, 271 y una más); `lessons-ninos.js` 4 (467, 1837, 4929, 5638); `readings-pilot.js` 7 (577, 619, 945, 948…); `readings-tocfl.js` 7 (365, 370, 497…); `readings-examen.js` 2 (1096, 1713); `daily-stories.js` 1 (109). Es un piso: **no cuenta** los potenciales de tono neutro (看得见, 来得及, 用得着, 受得了, 合得来) ni los de «děi» (deber).
  - **Otro 得 mal que apareció al medir:** 得 como «děi» (deber) también sale «dé»: 我得走了 → «wǒ dé zǒu le» (debe ser «wǒ děi zǒu le»). **No medí cuántos hay.**
  - **Dónde se ve en pantalla:** donde se calcula en vivo (Lector, lecciones, práctica tipo examen, «Pronunciación libre»); **no verifiqué cuáles de las líneas de arriba muestran el pinyin calculado y cuáles uno guardado**. Aparte, los colores de tono de Repasar (`pinyinPro` directo) pintan ese 得 con el color del 2.º tono en lugar del neutro.
  - **Para arreglarlo (rama aparte, junto con 地, 血 y 著):** una regla de contexto en `pinyin-familias.js` (得 detrás de verbo o adjetivo y delante de un complemento → «de»; potenciales → «de»; 得 + verbo con sentido de «deber» → «děi»), con una lista de excepciones para los compuestos de «dé», y su prueba en `tests/pinyin-correcciones.test.js`. Es el más grande de los cuatro: conviene medir antes con las líneas de las lecciones.
- **`pinyinFor` sobre texto TRADICIONAL: 著 sale «zhù» donde debe ser «zhe»** (爱着 / 望着 → 愛著 / 望著). Medido el 2026-11-30 en la página real con las 30 frases de ejemplo de 成语 (simplificado → tradicional): solo difieren 2, las dos por 着/著 («zhe» → «zhù»): 她全心全意地爱着自己的家人 (`chengyu_14`) y 临走时，她依依不舍地望着老同学 (`chengyu_19`).
  - **Por qué:** `pinyinFor` pasa cada carácter a simplificado solo para el pinyin (`simpForPinyin`), con los pares de las palabras de la app; 著 no está mapeado a 着, así que pinyin-pro lo lee como «zhù».
  - **Alcance:** afecta a todo lo que llama a `pinyinFor` con texto tradicional (el Lector y las lecciones con 繁, la práctica tipo examen y «Pronunciación libre», que transcribe en tradicional). **No medí cuántas palabras más** hay con este problema; el hallazgo sale de solo 30 frases.
  - **En 成语 no se ve en pantalla:** la ficha y Repasar muestran el pinyin **guardado** (calculado desde el simplificado, «zhe» en las dos escrituras). Solo la prueba de Playwright lo notó, porque comparaba contra `pinyinFor` en vivo sobre el texto que se ve; ahora compara contra el simplificado.
  - **Para arreglarlo (rama aparte, con lo de 地 y 血):** una regla por palabra o por contexto en `pinyin-familias.js` (著 como sufijo de verbo → «zhe»), cuidando que 著名 y 著作 sigan en «zhù», con su prueba en `tests/pinyin-correcciones.test.js`.
- **(Resuelto) 收拾:** «shōushi» en HSK 5 y «shōushí» en TOCFL B2 (`data-embedded.js:635` y `:644`) es una diferencia regional, no un error: `pinyinFor` da «shōu shi» en HSK y «shōu shí» en TOCFL.
- **Estado:** 子 / 拾 (tono neutro): **corregidos** en `fix/pinyin-neutro`. 地, 得, 著 y 血: **corregidos** en `fix/pinyin-particulas` (ver las secciones de arriba).

## Para el docente (pinyin): lista de preguntas

Los puntos 1-6 salen de `fix/pinyin-correcciones` (#164), el 7-12 de `fix/pinyin-particulas` y el 13-16 de `fix/pinyin-neutro`; el detalle y los ejemplos están arriba, en «Pinyin: lo que `fix/pinyin-correcciones` NO corrige». Ninguna de estas palabras está en la tabla (leen como pinyin-pro) salvo la nota de 髮:

1. **為人 / 有為 / 為師:** ¿«wéi» (conducta, «ser maestro»)? Ojo: 為人民 es «wèi rénmín»; una entrada 為人 necesitaría una exclusión («民»).
2. **轉動:** ¿«zhuǎndòng» o «zhuàndòng»? Los datos dicen «zhuǎn»; pinyin-pro dice «zhuàn».
3. **盡可能:** resuelto (dic 2026): los datos de HSK5 pasan a «jǐn kěnéng», como pinyin-pro.
4. **處在:** «chǔ zài» en 處在困境, pero 好處在於 y 到處在找 se leen distinto (¿se puede decidir por contexto?).
5. **定為:** «wèi» (por, para) en 一定為你 / 決定為你 / 肯定為你, y «wéi» (como) en 被定為國家公園, 被認定為英雄, 設定為預設. Con la palabra sola no se distingue; hoy sale «wèi» siempre y los «wéi» siguen mal. ¿Hay una regla simple (qué sigue a 為)?
6. **髮 en TOCFL: «fǎ» frente a «fà».** Hoy TOCFL usa «fǎ» (lista TOCFL y estándar de Taiwán) y HSK «fà»; cambia 理髮, 千鈞一髮 y 銀髮族 en TOCFL. Si el docente prefiere «fà» también en TOCFL, hay que sacar `'髮': 'fǎ'` de `PINYIN_CARACTERES_TRAD.tocfl` y el «lǐ fǎ» de 理发 (los dos tienen mutación en `tests/pinyin-correcciones.test.js`).
7. **«děi» con sujeto (`fix/pinyin-particulas`):** 我星期一得交作业 (`data-embedded.js:648`), 人们过河得绕很远的路 (`lessons.js:4378`) y 我得一天吃三次这个药 (`data-embedded.js:630`) deben ser «děi» (deber); hoy salen «de» (antes «dé»: igual de mal). ¿Alguna regla simple para el docente (sujeto + 得 + verbo)? Sin saber la clase de palabra no se distingue de 说得对.
8. **不见得 / 巴不得 / 顾不得 / 落得:** el vocabulario HSK las trae con «dé» («bùjiàndé», «bābudé»); el diccionario las trata como neutras («bùjiànde», «bābude», «gùbude», «luòde»). Se dejaron como estaban. ¿Cuál es la lectura que quieren los alumnos?
9. **值得:** «zhídé» en HSK, «zhíde» (neutro) en TOCFL. Hoy la familia HSK da «dé» y la TOCFL «de».
10. **V + 得到 / 得出 / 得了 potenciales** (看得到, 做得到, 吃得了): quedan «dé» porque se confunden con 得到 / 得出 («obtener», «concluir»). ¿Se puede decidir por contexto?
11. **著 «zháo» de 睡不著 / 用不著:** salen «zhe»; pinyin-pro los lee así también en simplificado. ¿Los quieren «zháo»?
12. **«帶著名片» / «拿著作業»** se leen «zhù» por contener 著名 / 著作. ¿Aceptable, o conviene sacar 著作 / 著名 de la lista y vivir con «著名 = zhe» donde 著 es sufijo?
13. **老子 (`fix/pinyin-neutro`):** «lǎozi» (papá; «yo» en tono fanfarrón) o «Lǎozǐ» (el filósofo). Con la palabra sola no se distingue: hoy sale «lǎo zǐ» (como pinyin-pro; está en la lista cerrada para que la regla no lo toque) y en TOCFL «lǎo zi» (lo trae la tabla TOCFL). ¿Cuál quieren? ¿Hay un contexto que lo decida (老子说, 我老子)?
14. **小子:** «xiǎozi» (muchacho; ya sale así). ¿Algún caso de «zǐ» (nombres propios, 小子 como título) que convenga tratar aparte?
15. **孙子:** «sūnzi» (nieto; ya sale así) frente a «Sūnzǐ» (el estratega, 孙子兵法). Sale «sūn zi» siempre: la lista cerrada trae 孙子兵法 pero solo evita que la regla lo toque, y pinyin-pro ya lo lee neutro. ¿Quieren una entrada que lo fuerce a «sūn zǐ»?
16. **Entradas de la lista cerrada de «zǐ» que agregó Claude** (no están en el vocabulario ni en el pedido; revisar el chino): 韩非子 列子 晏子 鬼谷子 淮南子 抱朴子 · 皇子 骄子 长子 次子 幼子 独子 养子 爱子 亲子 嫡子 庶子 继子 逆子 世子 嗣子 · 光子 · 丙子 戊子 壬子 (los otros años del ciclo con 子, junto a 甲子 y 庚子). Si alguna es neutra hay que sacarla de `PINYIN_ZI_PALABRAS`; si falta alguna con «zǐ», agregarla (子公司, 子集, 子类, 子系统, 子目录 empiezan con 子 y hoy salen «zi» detrás de un carácter chino).

## Observaciones de Gemini en #166 (muestra de voz) y su veredicto

La revisión informativa de Gemini en #166 dejó dos observaciones menores (no bloqueantes):

1. **«`READER_REPRO` sin guarda: posible `ReferenceError` si se invoca antes de que cargue el lector» → falsa alarma.** Verificado (solo lectura, sobre `main` con #166 y medido en el navegador):
   - `audio-tts.js` y `reader.js` son `<script>` comunes, sin `defer` (líneas 921 y 933 de `index.html`); `reader.js` carga después, pero `cortarParaMuestra` solo corre al tocar un botón.
   - `cortarParaMuestra` mira `typeof stopReader === 'function' && typeof READER_REPRO !== 'undefined'` **antes** de usar la variable (la misma condición que Clásicos, lecciones y examen).
   - Medido: sesión nueva sin abrir el Lector, Ajustes, tres toques en 🇨🇳/🇦🇷 (zh, es, zh): **sin errores JS** con el servidor sano, con el servidor caído y con `state-machine.js` bloqueado. Con `reader.js` bloqueado y llamando a `playVoiceSample` directo: sin errores de ese código y la muestra habló con la voz del sistema.
   - Nota: con `reader.js` bloqueado el botón no responde porque `app.js` falla al cargar (`readCurrentLesson is not defined`); pasa igual en `main` y es un caso artificial.
2. **«El `speechSynthesis.cancel()` global de `speakVoiceSampleSystem` puede cortar la voz de otros componentes» → diseño aprobado.** Se conserva a propósito: los navegadores encolan `speak()` y sin el cancel la muestra esperaría detrás de la otra voz; es el mismo criterio de `srsSpeak`. Sin cambios. Queda sin verificar el timing con motores de voz reales.

## `lector-oro`: intermitencia, qué se hizo y qué queda

**La suite** (`tests/lector-oro.test.js`): 17 escenarios que comparan la traza completa de eventos, en orden exacto, contra `tests/data/lector-oro.json` (con el `<audio>` real, TTS simulado por `page.route` y voz del sistema simulada). El oro se grabó con el código **anterior** a las máquinas de estado y prueba que la formalización da la misma traza: **no se puede regrabar desde `main`**; cualquier cambio debe dejar el oro idéntico (`git diff --exit-code -- tests/data/lector-oro.json`) y `tests/lector-mutaciones.test.js` en rojo.

**Frecuencia (lo que se pudo mostrar; muestras chicas):**
- CI, hasta el 2026-11-22 (antes de #167): 1 falla de `lector-oro` en unas 28 corridas completas de la batería (en #160; es un mínimo: la API solo muestra el último intento). Firma: `[sin-maquina · sano]`, evento 21, el oro espera `audio.ended` y salió `audio.playing`.
- Local sobre `main` (4 núcleos): 0 de 3 en serie; 1 de 16 con 8 en paralelo (firma distinta, abajo). El hardware de CI no se conoce.

**Mecanismos:**
- **(a) Carrera entre un `delay` fijo y la respuesta simulada de `/api/tts`** (medido). **Hecho en #167:** `R2-pausa-sin-voz` dispara con `resp L0 503` en vez de «⏳ + 20 ms»; con una latencia inyectada de 150 ms el disparador viejo falla (evento 7) y el nuevo pasa; oro idéntico, `lector-mutaciones` en rojo, 0 de 16 rojas en paralelo después (1 de 16 antes).
  - **Queda (misma carrera, sin tocar; esperan el OK):** `R2-pausa-en-carga-con-voz` (20 ms tras el 2.º ⏳; propuesta `{ when: 'resp L1 503', n: 1, do: 'pausa' }`) y `R2-pausa-voz-ignora-pausa-y-sigue` (100 ms tras `voz.end L1`; propuesta `when: 'resp L2 503'`).
  - **Se propone dejarlos** los de 30 y 50 ms (`pausa-en-voz-del-sistema`, `pausa-voz-ignora-pausa` y el de 30 del otro): compiten, según el análisis (**no medido**), con los temporizadores de 15/90 ms de la voz simulada de la propia página.
- **(b) La firma de CI: no reproducida (no refutada).** 240 corridas de `sano` (con y sin `state-machine.js`) con 8 procesos y 4 quemadores de CPU, registrando `waiting`/`stalled`/`suspend`/…: ningún `audio.playing` repetido. Sin cambios en la instrumentación. Si algún día se confirma un `playing` repetido por buffering, la dedupe debe dejar visible un doble `play()` real (quedaría un `audio.play` repetido).
- **(c) Hallazgo nuevo (sin tocar):** 5 de esas 240 corridas (2 %) difirieron del oro porque un `cancel` se movió respecto de `resp L0/L1 200`. Ese `cancel` viene de `lessons-dele.js` (`applyMode` → `stopSpeak`, también desde un `MutationObserver`). Ver «Diferido».

**Riesgo latente, sin evidencia de falla:** los `sleep(1300)` tras `goto` y `sleep(300)` al final (se podrían cambiar por esperas de condición); no se tocaron.

## Observaciones visuales (sin investigar)

- **«Escuchar todo» en TOCFL con texto largo** que se parte en dos renglones: el resaltado de la línea activa se ve con rayas verticales oscuras y un bloque suelto al inicio del segundo renglón. Detalle y lo que falta (Fase 1 de solo lectura): ver «“Escuchar todo” (lecciones TOCFL)…», arriba. Visto en el celular (Android, Brave); no probado en otro navegador.
- **Fuente monoespaciada en el título de la tarjeta, en Windows** (reportado por el usuario). **A confirmar en Chrome y en Edge** (qué pantalla y qué título exactos, y con qué fuente se dibuja). **Sin investigar.** Dato de lectura (no la causa): un `grep` de `monospace`/`Consolas`/`Courier` en todos los `*.css`, `*.js` y `*.html` del repo (sin `tests/`) solo da `diag-voz.html` (una página de diagnóstico) y la librería `jspdf`; ni `style.css` ni el CSS inyectado desde JS lo declaran. Antes de cambiar nada: Fase 1 de solo lectura con captura en Windows.

## Clásicos: el quiz del lector (`cqOptions`) saca siempre los mismos distractores

- **Dónde:** `classics-reader.js`, `cqOptions(items, idx)`. Ordena los candidatos por la diferencia de largo con la respuesta correcta (`Math.abs(largo − largo)`) y se queda con los 2 primeros que no repiten.
- **Qué pasa:** cuando todas las respuestas miden lo mismo (los 10 chengyu de 成语 miden 4 caracteres), el orden por largo queda **estable** y los 2 distractores son siempre los **primeros ítems del módulo** (los dos primeros que no sean la correcta), pregunta tras pregunta y partida tras partida. Con los otros 9 clásicos pasa en menor grado (varios ítems comparten largo). Se encontró leyendo el código al planear 成语; **no se midió** con partidas repetidas.
- **Qué falta:** elegir los distractores de entre los candidatos de largo parecido **al azar** (por ejemplo, de los 8 más cercanos, como hace `listenOptions` en `app.js`), sin tocar la mezcla de posiciones (Fisher-Yates) que ya hay.
- **Prueba a agregar:** una en `tools/test-classics-cq.js` (o una nueva) que juegue el quiz varias veces y compruebe que los distractores no son siempre los mismos, y que la correcta nunca queda repetida entre las opciones.
- **Estado:** pendiente. **Va en su propia rama, después de `feat/chengyu`**; no entra en ese PR.

## Lector de Clásicos: el pie se sale 5 px a 320 px de ancho

- **Dónde:** `classics-reader.js` (`renderBlock`), pie `.lq-story-foot`: los botones 🇪🇸, 🔤, ⚡, ✨ y 🎯 en fila.
- **Cuánto (medido el 2026-11-30, 320 × 800, Chromium de Playwright):** el botón «✨ Karaoke» (`#cr-kara`) va de x = 244 a x = **325**, 5 px fuera de la pantalla. Es igual en 大學, 论语, 心经 y 成语 (mismos números). La página **no** se desplaza (`scrollWidth` = 320): el borde del botón queda recortado, no hay scroll horizontal. A 360 px entra.
- **Cómo se encontró:** al escribir `tests/clasico-chengyu.test.js`, cuyo chequeo «sin desborde» marcó ese botón. La prueba nueva mira solo la página y las líneas con su ficha (el área de este módulo); el pie queda fuera a propósito, por no ser de este PR.
- **Qué falta:** que el pie pase a dos filas (o que los botones se achiquen) por debajo de ~330 px; `style.css`, sin tocar el lector.
- **Estado:** pendiente. No se corrigió.

## Staging: `data/exams/hsk2.json` tiene «彆著急» (debería ser «別著急»)

- **Dónde:** `data/exams/hsk2.json`, línea 249, `chinese_trad_full`: «彆著急，還有半個小時才開車呢，我們先喝杯咖啡吧。». Es el **único** «彆著急» de todo el repo (búsqueda el 2026-11-30).
- **Qué está mal:** «彆» es «incómodo, torpe» (彆扭); «don't» es «別». Es el mismo defecto que encontramos al armar la tanda 2 de 成语: OpenCC `s2tw` convierte «别着» en «彆著» (se lo trata como el verbo «prender, sujetar»). **No verifiqué** que este archivo salga de OpenCC; es una sospecha por el parecido.
- **La app no lo lee:** `HSK2` viaja embebido (`EMBEDDED_MODULE_DATA['HSK2']` en `data-embedded.js`; `DATA_SOURCES` solo lo usaría como respaldo si faltara) y `data/README.md` declara esa carpeta «staging histórico». Por eso no se ve en pantalla.
- **Qué falta:** corregir la línea 249 a «別著急…» (y revisar si otros textos tradicionales de staging tienen conversiones de OpenCC por frase). Sin urgencia.
- **Estado:** pendiente. No se corrigió.

## Oraciones HSK 2 y 3 (v274): el chino no tuvo revisión nativa — `exam-items.js`

- **Qué hay**: HSK 2 tiene banco escrito propio (6 diálogos, 6 lecturas, 12 para ordenar, 41 oraciones para completar) y HSK 3 suma 32 oraciones
  para completar que se mezclan con las de sus lecciones. Cubren 正在, 被, 跟…一样, 越来越, 除了, 为了 y 一…就.
- **De dónde salen**: se partió de las oraciones de `data/exams/hsk1-3.json` que la app nunca cargaba; las que usaban palabras de HSK 4 o más
  se reescribieron o se dejaron afuera, y se corrigieron las que sonaban forzadas. Ese archivo sigue igual (staging, sin uso).
- **Lo que mide `tools/check-oraciones-hsk.js`**: vocabulario del nivel, tradicional, opciones, gramática, voseo y el reparto de las tandas.
  **No mide** si una oración suena natural: eso pide una pasada de un hablante nativo o del docente.

## Práctica tipo examen HSK 4 y 5 (v277): el chino no tuvo revisión nativa — `exam-items.js`

- **Qué hay**: HSK 4 y HSK 5 tienen banco escrito propio (por nivel: 12 diálogos, 10 lecturas cortas, 15 oraciones para ordenar y 31 para
  completar, con 4 opciones como el examen). La tanda los mezcla con el texto largo del nivel (3 escuchar + 3 diálogos + 2 lecturas cortas
  + 3 ordenar + completar + las preguntas del texto = 20). En HSK 5 la pregunta y las opciones de diálogos y lecturas van en chino, con
  «Ver en español». Temas de escuela, estudio y vida cotidiana.
- **De dónde salen**: escritas para la app (no copian exámenes reales). Todo carácter está en el vocabulario HSK 1-4 / 1-5 de la app; el
  tradicional se pasó con opencc (cn→tw) y se cotejó con el vocabulario. Las oraciones para ordenar aceptan el orden original y las variantes
  que figuran en `alt`, cada una pensada a mano; puede faltar alguna variante natural.
- **Lo que mide `tools/check-oraciones-hsk.js`** (y `tests/ordenar-banco.test.js` para las permutaciones): vocabulario del nivel, tradicional,
  opciones, voseo y el reparto de las tandas. **No mide** si una oración suena natural ni si un orden no listado también es correcto: eso
  pide una pasada de un hablante nativo o del docente.

## Diferido (nada de esto está aprobado todavía)

Cada punto empieza con una Fase 1 de solo lectura y el OK del usuario antes de implementar.

1. **`speechSynthesis.cancel()` global de `lessons-dele.js` (mecanismo (c) de `lector-oro`).** `applyMode` → `stopSpeak` (líneas ~1061 y ~1661, llamado desde `injectPanel` y desde un `MutationObserver`). **Hipótesis (no medida):** fuera del modo cn-es esa ruta hace un cancel global ante mutaciones del DOM; con el Lector hablando con la voz del sistema es el tipo de cancel global que el bloque 5 midió haciendo avanzar al Lector. No se identificó qué mutación lo dispara; además queda grabado en el oro de `lector-oro`.
2. **`stopAllAudio()`** (diseño de una función única que cada fuente llame al arrancar). Es el hueco que dejan los bloques «un solo audio a la vez»: otro módulo que arranca **mientras suena la muestra de voz** (~2 s) no la corta; la **Diaria (A11)** sigue superponiéndose con ella; y hay **8 `Audio` sin corte externo** (A04, A07, A09, A11, A13, A15, A20, A23; ver `docs/matriz-de-audio.md`). La muestra que llega **tarde** (servidor lento) corta al Lector que arrancó **después** (medido en #166; antes se superponían): decisión pendiente de si debe ganar el Lector.
3. **Retoques del workflow de Gemini** (el detalle y las pruebas están en `docs/prueba-gemini-revision.md`, sección «Pendientes del workflow»; el punto de la cuota 429 se agregó ahí en este PR): aviso «probable timeout del paso» cuando `ERROR_GEMINI` venga vacío y el paso llegue a su timeout; `tools.exclude` está deprecado pero **no quitarlo** sin una prueba de que `tools.core` solo ya deniega `run_shell_command`; el detalle del error se recorta a 1500 bytes y los avisos de arranque del CLI lo pueden tapar; y un fallo por cuota (429) trae `ERROR_GEMINI` no vacío, distinto de un timeout.
4. **Atenuado visual de ▶ mientras se graba** (Pronunciación libre, #165): hoy solo `aria-disabled="true"`, sin ninguna señal visual (no hay CSS para `[aria-disabled]`); sería un cambio en `style.css` con bump de `sw.js`.
5. **`lector-oro`:** aplicar las dos propuestas pendientes de arriba (cuando el usuario escriba «seguí con lector-oro»).
