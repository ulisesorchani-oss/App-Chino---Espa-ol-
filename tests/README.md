# Pruebas automáticas

Todo lo que se usó para probar la app a mano-con-navegador vive acá (`tests/`) y en `tools/`
(`tools/test-*.js` y `tools/check-*.js`, que se quedan donde estaban). **Nada de esto se publica con la web:**
está en `.vercelignore`.

## Correr todo

```
node tests/run-all.js
```

Corre las 77 suites de `tests/` y las 17 de `tools/`, una por una, y al final muestra una tabla:

```
SUITE                 COMPROBACIONES  RESULTADO
ajustes-velocidad     69              🟢 VERDE
…
90 suites · 8990 comprobaciones · 87 verdes · 2 parciales · 1 omitidas · 0 rojas
```

**Sin falsos verdes.** Una suite es verde solo si terminó con código 0, informó su cantidad de
comprobaciones (mayor que 0), no imprimió ningún `FAIL`/`FALLAS`/excepción, mostró su marca de «todo bien»
y no declaró que salteó algo. Cada resultado es uno de estos:

| Resultado | Cuándo |
|---|---|
| 🟢 VERDE | corrió completa y todo pasó |
| 🟡 PARCIAL | corrió y pasó, pero salteó una parte (la suite imprime `PARCIAL: motivo`; también `SKIP_CONTRAST=1` en `test-dele-layout`). El motivo va en la tabla |
| 🟡 OMITIDA | no se pudo correr (p. ej. falta `pip install opencc` para `check-readings`) o la suite imprimió `OMITIDA: motivo` |
| 🔴 ROJO | falló, *timeout* (900 s por suite; `TIMEOUT_S=300` lo cambia), se cayó, o no informó comprobaciones |

Una parcial u omitida **nunca** se muestra como verde. Código de salida: `0` = todo verde, `1` = hay alguna roja,
`3` = sin rojas pero con parciales u omitidas (`--permitir-parciales` lo convierte en 0, para un CI que sabe que
no tiene OpenCC, por ejemplo). Tarda bastante: la suma de los tiempos por suite de una corrida completa dio 62,7 minutos
(contenedor de desarrollo, 4 núcleos); en GitHub se reparte en 4 partes (ver abajo).
En las `check-*` de `tools/`, «comprobaciones» es la cantidad de elementos revisados (scripts, lecciones, lecturas).

Opciones:

```
node tests/run-all.js ninos hsk   # solo las suites cuyo nombre contiene «ninos» o «hsk»
node tests/run-all.js --list [filtro]   # lista las suites (o las que coinciden) y lo que necesita cada una
```

Una suite conocida como rota o desactualizada **no se esconde**: se corre igual y se marca en la tabla con el
motivo (`NOTAS` al principio de `run-all.js`).

## En GitHub: CI selectiva

`.github/workflows/bateria.yml` corre la batería con `--permitir-parciales`. Es **informativa**: no es un chequeo obligatorio para mergear.
Un PR **no corre las ~90 suites**: corre las que dependen de lo que cambió. La completa corre cuando hace falta.

| Cuándo | Qué corre |
|---|---|
| **PR** | el grupo base + las suites afectadas por los archivos que cambiaron (1 a 4 partes, ~6 min de suites por parte) |
| PR que cambia el **núcleo**, un archivo **desconocido**, el workflow, `run-all.js` o `tests/lib` | la batería **completa** |
| PR con la etiqueta **`bateria-completa`** | la batería **completa** (en cada push del PR mientras la tenga) |
| **Push a main** (cada merge) | la completa |
| **Una vez por noche** (06:17 UTC) | la completa |
| **A pedido** (Actions → «Batería de pruebas» → *Run workflow*) | la completa |

Cada corrida deja en su resumen el **modo**, los **archivos que decidieron** (con su efecto) y las **suites elegidas** por parte.
Si la completa da rojo en un push a main, en la nocturna o a pedido, el último trabajo abre un issue con la etiqueta `ci-rojo`
(o comenta en el que ya está abierto) con las suites rojas, el commit y el enlace a la corrida. No se cierra solo: lo cerrás
cuando se arregle. (La etiqueta `ci-rojo` la crea el propio trabajo. La etiqueta `bateria-completa` hay que crearla una vez en
*Issues → Labels* para poder ponerla en un PR.)

### Cómo se elige (`tools/seleccionar-suites.js` + `tests/mapa-suites.json`)

El selector compara la rama contra la base del PR (diff de tres puntos: solo lo que trae la rama) y decide archivo por archivo:

1. **Núcleo → completa.** Los archivos de la lista `completa` del mapa (`app.js`, `index.html`, `style.css`, `nav.js`, `config.js`, `text-utils.js`,
   `state-machine.js`, `srs.js`, `stats.js`, `audio-tts.js`, `pinyin-familias.js`, `data-embedded.js`, diccionarios y librerías, `data/*.json`,
   `manifest.json`, `requirements.txt`) y la infraestructura de la propia CI (el workflow, `tests/run-all.js`, `tests/run-paralelo.js`, `tests/lib/**`,
   el selector y el mapa).
2. **Archivo desconocido → completa.** Un archivo que ninguna regla conoce (ni área, ni mención, ni «sin suites propias») dispara todo: ante la duda, todo.
3. **«Solo versión».** Un diff de `sw.js` que toca únicamente la línea `const VERSION =`, o de `index.html` que toca únicamente el valor de `?v=`,
   **no** dispara la completa (casi todos los PRs suben la versión): corre el área «service worker» (`sw-aviso-version`, `tts-service-worker`…).
   `index.html` con cualquier otro cambio (un `<script>` nuevo, un texto) sí dispara la completa. `sw.js` con un cambio sustantivo (p. ej. el `PRECACHE`)
   va al área «service worker», no a la completa.
4. **Lo demás → selectiva**: el **grupo base** (`base` del mapa: 25 suites rápidas, ~2,4 min en serie: `check-undef`, los `check-*` de datos, `vercelignore`,
   `creditos-avisos`, `pinyin-particulas`, `onboarding`, `rotulos-barra`, el chequeo del mapa y la prueba del selector…) más, por cada archivo:
   - las suites de su **área** en el mapa (p. ej. `classics-chengyu.js` → `clasico-chengyu`, `clasico-datong`, `check-chengyu`, `hoja-modulos`…);
   - las suites que **mencionan el archivo en su código** (se detecta solo, sin mantenimiento: `tests/data/lector-oro.json` dispara `lector-oro`);
   - **la suite cuyo propio archivo cambió** (`tests/x.test.js`, `tools/check-x.js`).
   Los PRs solo de docs corren únicamente el grupo base.

Para ver qué haría con tu rama: `node tools/seleccionar-suites.js --base origin/main --head HEAD` (muestra el mismo resumen que la CI). Para correr
a mano exactamente lo que correría la CI: `node tests/run-all.js --suites=a,b,c` (nombres **exactos**; falla si uno no existe).

### Pedir la batería completa
- En un PR: etiqueta **`bateria-completa`** (corre en cada push mientras la tenga).
- Sin PR: *Actions → Batería de pruebas → Run workflow*, o `gh workflow run bateria.yml --ref <rama>`.
- En local: `node tests/run-paralelo.js` (ver más abajo).

### Agregar una suite nueva: declararla en el mapa
Toda suite de `node tests/run-all.js --list` tiene que figurar en `tests/mapa-suites.json`: en `base` (corre siempre), en un área (corre cuando cambian
los archivos de esa área) o en `solo-completa` (solo en la completa). **Si no la declarás,
`tools/check-mapa-suites` da rojo** (está en el grupo base, así que lo ve cualquier PR): una suite sin declarar no correría nunca en un PR.

**`solo-completa` no es un cajón para lo que cuesta ubicar.** Solo vale para una suite cuyo código depende únicamente de archivos del núcleo, y
cada una lleva escrito en `motivos` de qué depende y por qué ninguno es de un área (sin motivo, o con la suite también en la base o en un área,
`check-mapa-suites` da rojo). Cómo decidirlo: mirá qué **ejercita** la suite, no solo qué archivos nombra (casi ninguna suite de navegador nombra
un módulo: abre la app y toca botones). Si abre una lección (`lessons-graduated.js`), el Lector (`reader.js`), un popup de un módulo, el
onboarding, etc., va a esa área; si una suite depende de varias áreas, va a todas. El chequeo automático solo ve lo que el mapa dice, no lo que
la suite hace: esa lectura es manual. Una suite que lanza a otra como subproceso (las `-mutaciones`) se declara en un área cuyo `archivos` sea la
suite hermana.
El mismo chequeo falla si el mapa nombra una suite que ya no existe o un patrón que ya no coincide con ningún archivo.
Las de `tools/` además se registran a mano en el array `TOOLS` de `run-all.js` (las de `tests/*.test.js` se descubren solas).

### Cuando la completa encuentra un acople que el mapa no tenía
Si la completa (push a main o nocturna) da rojo en una suite que la selección de ese PR no había corrido, **el mapa no conocía ese acople**:
en el PR que lo arregla, **agregá esa suite al área del archivo que la rompió** en `tests/mapa-suites.json` (y a `tools/test-seleccionar-suites.js` un caso
si querés dejarlo fijo). Así el mismo acople no vuelve a esperar a la completa.

### Medir si algo del núcleo puede pasar a un nivel intermedio (revisión a las 3-4 semanas)
`style.css` y `audio-tts.js` están en el núcleo por prudencia. Para ver qué PRs dispararon la completa y por qué archivo:

```
node tools/seleccionar-suites.js --historial 40
```

Muestra, por cada uno de los últimos 40 PRs mergeados, si habría sido selectiva o completa y **qué archivo la disparó**, y al final cuántas veces cada
archivo la disparó y en cuántas fue **el único** (esos son los que costaría poco pasar a un nivel intermedio: una lista de áreas en vez de la completa).
Mirá también las corridas reales: el resumen de cada una dice el modo y los archivos que decidieron. Pasar un archivo a nivel intermedio es editar
`tests/mapa-suites.json` (sacarlo de `completa` y listarlo en un área); si después la completa encuentra acoples nuevos, se corrige como arriba.

### Reparto por duración y `tests/duraciones.json`
`--shard=i/n` (y el selector) reparten las suites por **duración**, con la más larga primero (`tests/lib/reparto.js`): determinista, así las partes que corren
en máquinas distintas calculan el mismo reparto, y parejo (las 4 partes de la completa quedan en ~18 min contra 14-22 con el reparto por turnos).
Las duraciones son las **medianas de las corridas de CI** de 24 corridas (segundos); una suite sin dato usa 60 s. Para refrescarlas: la completa nocturna sube un
artefacto `duraciones-parte-N` por parte; juntalos y reemplazá `tests/duraciones.json` (`node tests/run-all.js --guardar-duraciones=archivo.json` también lo escribe
para una corrida local, pero en local los tiempos son otros).

### Cachés
En todos los modos se cachean los paquetes de **apt** (.deb y listas, renovados por semana), los navegadores de **Playwright**, **npm** y **pip**
(claves con las versiones fijadas del workflow). Un caché que falla no rompe la corrida. El tiempo de preparación se ve en los pasos de cada trabajo.

## Las 4 partes a la vez, en local

```
node tests/run-paralelo.js            # PARTES=2 para 2 partes; las opciones de run-all pasan tal cual
```

Corre `run-all.js --shard=i/4` (reparto por duración) cuatro veces a la vez, cada una con su `SHOTS_DIR/parte-i`, y une las tablas. No chocan:
servidores en puertos libres, contextos de navegador nuevos (almacenamiento vacío) y temporales con el pid. Medido el
2026-11-19 en el contenedor (4 núcleos, con la guarda): **18,9 min reales contra ~60 en serie**, con el mismo resultado
en las 60 suites (estado y comprobaciones). La batería espera más de lo que calcula, por eso se solapa bien.

## Correr una sola suite

Las de `tools/` levantan su propio servidor y se corren directo:

```
node tools/test-lecturas-ui.js
```

Las de `tests/*.test.js` necesitan la app servida por HTTP y la variable `BASE_URL`:

```
python3 -m http.server 8960            # en la raíz del repo, en otra terminal
BASE_URL=http://localhost:8960 node tests/ninos-sonidos.test.js
```

(o simplemente `node tests/run-all.js ninos-sonidos`, que levanta el servidor solo).

## Qué necesita cada una

| Grupo | Servidor local | Playwright + Chromium | Red | Otros |
|---|---|---|---|---|
| `tests/*.test.js` (73, de navegador: todas menos `api-tts` y `zhuyin-conversor`, que no abren navegador) | sí (`BASE_URL`; `run-all` lo levanta) | sí | **no** (el audio y las llamadas a `/api/tts` se simulan) | — |
| `tests/api-tts.test.js` | no | no | **no** (edge-tts va simulado) | Python 3 + `fastapi`; sin eso figura 🟡 OMITIDA |
| `tools/test-*.js` (5) | lo levantan ellas | sí | no | — |
| `tools/check-keywords.js` | no | no | no | solo Node (lee `lessons.js`, `lessons-tocfl.js` y `lessons-extra.js`; falla si una lección no tiene keywords) |
| `tools/check-tono-neutro.js` | no | no | no | solo Node (carga `pinyin-familias.js` sobre `pinyin-pro.min.js` y lee `data-embedded.js`; valida la tabla de tono neutro de `pinyinFor` contra el pinyin oficial HSK 1-6, sus guardas y que en TOCFL no se aplique; autoprueba con la tabla vacía) |
| `tools/check-oraciones-hsk.js` | no | no | no | solo Node (carga `data-embedded.js`, las lecciones, `exam-items.js` y `exam-practice.js` en un vm; el banco escrito de HSK 2 y las oraciones para completar de HSK 2 y 3: forma, ids únicos, chino dentro del vocabulario acumulado del nivel, tradicional según los pares del vocabulario, un hueco por oración, 3 opciones del nivel con su pinyin y traducción, nada copiado de las lecciones, gramática nueva —正在, 被, 跟…一样, 越来越, 除了, 为了, 一…就— con al menos 2 oraciones cada una, voseo, y el reparto de las tandas de examen; autoprueba sin los clozes) |
| `tools/check-familia.js` | no | no | no | solo Node (regenera `lessons-familia.js` y `docs/revision-familia.md` y exige que coincidan; la ida y vuelta s2tw necesita `pip install opencc`, sin eso queda PARCIAL) |
| `tools/check-datong.js` | no | no | no | solo Node (regenera `classics-datong.js` y `docs/revision-datong.md`; compara el zhuyin y la traducción con la transcripción del PDF; el simplificado se verifica con `pip install opencc`, sin eso queda PARCIAL) |
| `tools/check-chengyu.js` | no | no | no | solo Node (regenera `classics-chengyu.js` y `docs/revision-chengyu.md`; temas: cada entrada con `tema` de la lista fija, ninguno vacío, ninguno repetido, reparto y tabla chengyu→id literales; 4 caracteres, nivel contra `data/hsk7-9.json`, ejemplo con el chengyu, pinyin = `pinyinFor`, todo `pendiente`, voseo, registro en `index.html`/`sw.js`/`app.js`; el tradicional s2tw se verifica con `pip install opencc`, sin eso queda PARCIAL) |
| `tools/check-refranes.js` | no | no | no | solo Node (regenera `refranes-largas.js` y `docs/revision-refranes.md`; 47 entradas con ids seguidos, 5 caracteres o más, sin repetir ni pisar un chengyu, simplificado y tradicional del mismo largo, ejemplo con la frase una vez, hueco español de 9 palabras como mucho, todo `pendiente` y `aprox`, 6 temas, registro en `index.html`/`sw.js`/`app.js`; el tradicional s2tw se verifica con `pip install opencc`, sin eso queda PARCIAL) |
| `tools/check-frases.js` | no | no | no | solo Node (rearma `frases-hsk45.js` desde `tools/frases/fuente-hsk4.json` y `fuente-hsk5.json` con `tools/frases/armar.js` y exige que coincida; una frase por palabra, la palabra en HSK n exacto y la oración dentro de HSK 1..n, un hueco en chino y en español, voseo, ida y vuelta s2tw; registro en `index.html`, `sw.js`, `app.js` y la hoja de módulos). El tradicional necesita Python con `pip install opencc`: sin OpenCC queda PARCIAL |
| `tools/check-mapa-suites.js` | no | no | no | solo Node + git (el mapa de la CI selectiva: toda suite de `--list` declarada en `tests/mapa-suites.json`, sin nombres inexistentes ni patrones muertos; **rojo si una suite no está declarada**) |
| `tools/test-seleccionar-suites.js` | no | no | no | solo Node + git (el selector de la CI: «solo versión», casos de diff → suites esperadas, archivo desconocido → completa, suite sin mapa → rojo, reparto por duración, repo de juguete con git real y casos con la forma de PRs verdaderos) |
| `tools/check-ninos.js` | no | no | no | solo Node |
| `tools/check-maquinas.js` | no | no | no | solo Node: máquinas de estado (`state-machine.js` + las tablas de `lessons-listen.js` —«Escuchar todo»—, `reader.js` —el Lector— y `podcast.js` —el Podcast—): sin asignaciones directas a `L.state`/`L.waiting`/`L.tripped` ni a `readerPlayState`/`readerActiveEngine`/`pState`, cada `go()` (y cada `stopAll()` en «Escuchar todo») con su fila/corte declarado, cada fila emitida, y `docs/maquinas-de-estado.md` (de `tools/gen-maquinas.js`) al día |
| `tools/check-audio-matriz.js` | no | no | no | solo Node: `docs/matriz-de-audio.md` al día con el código (26 fuentes `new Audio` / `speechSynthesis.speak`, sus cortes `stopGlobalAudio` / `stopReader`) + la regla de «corte externo» fila por fila + autoprueba con 19 mutaciones que tienen que dar rojo (cada una por la regla que prueba) |
| `tools/check-undef.js` | no | no | no | ESLint (`npx`) |
| `tools/check-redaccion.js` | no | no | no | solo Node: consignas de Redacción (`redaccion-consignas.js`: ids únicos, tipo 题, minutos, largo, chino, conectores con «…», estructura existente, voseo), funciones puras de `redaccion.js` (conteo de 字, rango, conectores) y registro en `index.html`/`sw.js`/`nav.js`/`app.js`; 🔗 conectores (`conectores-items.js`: un hueco, 4 opciones con la correcta, ficha existente, patrón de la ficha, cada ficha con oraciones), la tanda de `redaccion.js` (lo fallado y lo nuevo primero, un ítem por conector); autoprueba con mutaciones que tienen que dar rojo |
| `tools/check-readings.js` | lo levanta | sí | no | Python con `pip install opencc` (opcional `OPENCC_PYTHONPATH`) |
| `tools/medir-tts.js` | — | — | **sí** (llama al API real) | no es una suite: mide, no verifica; `run-all` no la corre |

- **Playwright**: `npm i -D playwright` (o global) y un Chromium. Se busca como `playwright` y, si no, en
  `/opt/node22/lib/node_modules/playwright`. Chromium: variable `CHROMIUM`, o `PLAYWRIGHT_BROWSERS_PATH`
  (por defecto `/opt/pw-browsers`), o el que trae Playwright.
- **Salidas** (capturas, `meas.json`, `rows.json`): van a `SHOTS_DIR` (por defecto `<tmp>/ac-tests/<suite>/`).
  Nada se escribe dentro del repo.
- **Puertos**: ninguna suite fija un puerto; todas usan `BASE_URL`.
- `selector-nivel-botones` compara además los estilos contra otra copia de la app si le pasás
  `BASE_URL_REF=http://localhost:8961` (p. ej. `main` en otro puerto); sin eso, esa comparación se omite y la
  suite figura como 🟡 PARCIAL.

## Qué cubre cada suite de `tests/`

| Suite | Cubre |
|---|---|
| `aviso-voz-falso` | aviso rojo de voz del Lector con un servidor simulado: servidor sano → sin aviso y suena la voz del servidor; 503 (o sin conexión) y luego 200 → sin aviso y suena la voz del servidor; dos fallos (o sin conexión dos veces) → aviso y voz del sistema; 429 y 429 y «200 sin audio» → voz del sistema sin aviso (como siempre); 502 y luego 429 → aviso; con dos trozos, el aviso espera a que el 2.º caiga a la voz del sistema; guardia: `playAudio` de Hoy con 503 sigue avisando |
| `ajustes-velocidad` | chip de velocidad del audio en Repasar, Ajustes y lecciones (es/zh × 3 temas) |
| `aprender-simple` | pantalla Aprender simplificada: nivel, abrir/cerrar con ✕ y con Atrás |
| `diaria-practicar` | Diaria → «Practicar frases», botón de escena y contraste |
| `escuchar-todo-oro` | «Escuchar todo»: **prueba de oro por ORDEN de eventos** (no por tiempos; `tests/data/escuchar-todo-oro.json`, grabado con el código anterior a las máquinas de estado y regrabable con `GOLDEN_RECORD=1`): 17 escenarios (sano, pausa en la espera, circuito, cada corte, velocidad, R5…); en modo estricto ninguna transición sin declarar; con `state-machine.js` bloqueado (`page.route` abort) suena igual y la traza es la misma |
| `escuchar-todo-mutaciones` | rompe `lessons-listen.js` a propósito (sacar una fila de la tabla, asignación directa `L.state = …`, saltear el corte «ventana») y exige que fallen el chequeo estático y el oro; sin modo estricto (producción) la fila sacada se aplica igual y queda en `AC_SM_LOG` |
| `entrenar`, `entrenar-grilla` | pantalla Practicar, antes «Entrenar» (secciones, Exámenes, Lecturas de estudio) y su grilla de 6 tarjetas a 320/360 px |
| `rotulos-barra` | rótulos de la barra inferior en los dos modos (es-cn: Aprender · Repasar · Practicar · Ajustes ⚙️; cn-es: 学习 · 复习 · 练习 · 设置) con los id, `data-view`, `aria-controls` y la clave `ac_view_v1` SIN cambios, íconos `aria-hidden` y nombre accesible = texto visible (sin `aria-label`); títulos de vista, subtítulo de Ajustes, h2 oculto de Repasar, avisos «Ir a Repasar» / «去“复习”», «Lector (Practicar)» e intro de 成语; la guía en sus tres paquetes (es, zh simplificado, zh tradicional con 設定) conservando lo que significa «hoy»; y el DESBORDE de la barra con letra del 100 al 200 % y dos tipografías, con criterio ABSOLUTO (a 320 px no rompe hasta el 130 %, a 360 px hasta el 150 %; en chino hasta el 200 %) y una comprobación marcada «[documenta]» que escribe el punto de quiebre medido frente al de los rótulos de hoy sin fallar. La tipografía real del teléfono y el tamaño de letra de Android NO se prueban acá |
| `creditos-avisos` | `THIRD-PARTY-NOTICES.md` y la línea de créditos de Ajustes. **Estático:** el archivo empieza con BOM UTF-8; el texto MIT de nar-ran es el proporcionado, palabra por palabra (con «Copyright (c) 2026 nar-ran (Nikol)»); cada cita (manifiesto, cabecera de `dict-mini.js`, cabeceras de html2canvas, jsPDF y hanzi-writer, los 4 bloques distintos de jsPDF) existe LITERAL en su fuente; los conteos de bloques de licencia de jsPDF (28 / 16 / 8 / 4) se recalculan; todo `*.min.js` de la raíz está nombrado; el archivo está en el `PRECACHE` de `sw.js`; el rótulo (es y zh) está en los dos diccionarios de `app.js`. **Navegador** (es-cn y cn-es, 360 y 320 px): `#app-credits` dentro del pie de Ajustes con texto y enlace exactos (mismo origen, `rel=noopener`), el archivo se pide con 200 y BOM y conserva los acentos, sin desborde horizontal y contraste ≥ 4,5 medido de los píxeles reales en los tres temas. Se rompe a propósito con `MUT=<nombre>` (sin-linea, sin-enlace, sin-zh, zh-cambiado, sin-precache, copyright, sin-bom, conteo-jspdf, cita-inventada, contraste-claro/oscuro/papel). **No** prueba cómo sirve el `.md` el hosting real, ni la TWA instalada, ni que las licencias se cumplan |
| `escritura-pinyin` | capa de errores y pinyin por familia (HSK/TOCFL), carga de la tabla |
| `escritura-tradicional` | 6 pantallas de lección × escrituras 简/繁 |
| `repaso-escritura` | escritura del Repaso por tarjeta: prueba de oro (cajas y fechas iguales a las de main, grabadas en `tests/data/repaso-oro.json` con `GOLDEN_RECORD=1` sobre el código viejo), respuesta tecleada en 简 o 繁, TOCFL en tradicional y HSK en simplificado con la elección explícita ganando, tarjetas sin módulo sin convertir |
| `escribir-a-mano-escritura` | «Escribir a mano» (Practicar): cada palabra con la escritura de su familia, como el Repaso (oráculo = `scriptForCard` con `#srs-pop` abierto; 4 combinaciones de elección × módulo activo de HSK y de TOCFL), el quiz recibe la forma que se ve, y prueba de oro de `acSrsDueWords` (solo suma `m`; `tests/data/escribir-a-mano-oro.json`, grabada con el código de main con `GOLDEN_RECORD=1`) |
| `un-solo-audio-srs` | un solo audio de la tarjeta del Repaso (`srsSpeak`): dos 🔊 seguidos suenan uno, calificar y cerrar (✕, Escape, clic afuera, Atrás) cortan, una respuesta del TTS que llega tarde no suena, el corte solo cancela la voz del sistema si hay una utterance propia activa; con TTS y voz del sistema simulados |
| `un-solo-audio-voicerecorder` | un solo audio en VoiceRecorder (▶ mi grabación, ▶ referencia, `setTarget`, empezar a grabar): se pausan entre sí y cortan el audio compartido y el Lector, y el flujo de grabar y evaluar no se corta; Chromium con micrófono falso (`--use-fake-device-for-media-stream`) y voz del sistema simulada |
| `muestra-un-solo-audio` | un solo audio en la muestra de voz (🇨🇳/🇦🇷, A03 voz del sistema y A04 audio del servidor): corta el audio compartido y el Lector al sonar (el `stopReader` solo si el Lector no está en idle), un toque nuevo pausa y libera la muestra anterior, la respuesta tardía de un toque viejo se descarta; fija como límite conocido que un módulo que arranca con la muestra sonando no la corta; 12 mutaciones en rojo |
| `freetalk-play-grabando` | ▶ de una burbuja de Pronunciación libre mientras se graba: se ignora (no arranca la burbuja, no corta lo ajeno, `aria-disabled`, sin cambiar el icono) y sigue andando en `asking` y `processing`; 6 mutaciones en rojo |
| `un-solo-audio-diaria-freetalk` | un solo audio en la Diaria (la voz del sistema se cancela al cerrar la escena, solo si es la propia: una voz ajena no se cancela ni hay `cancel()` global de más) y en Pronunciación libre (▶ de una burbuja y empezar a grabar cortan el audio compartido y el Lector; cerrar, «Borrar historial» y reabrir pausan la burbuja; el flujo grabar → transcribir → ▶ sigue igual). Chromium con micrófono falso y voz del sistema simulada; 10 mutaciones, cada una en rojo |
| `un-solo-audio-clasicos-lecciones-examen` | un solo audio con el Lector real: el 🔊 de Clásicos, el 🔊 por línea de las lecciones y ▶ de la práctica tipo examen cortan al Lector (su audio y su voz del sistema), con el servidor y con la voz de reserva (12 combinaciones); no cortan un `Audio` de otro módulo; el flujo propio (2.º toque pausa, 3.º reanuda, el Lector arranca después) no cambia; con el Lector en reposo no hay ningún `cancel()` de más; el Lector en pausa también se corta; sin `state-machine.js` todo sigue valiendo. 6 mutaciones en rojo |
| `pinyin-libre` | el pinyin de las burbujas de «Pronunciación libre»: texto transcripto en tradicional (什麼, 還是, 長大, 銀行, 睡覺…) con la lectura por palabra de `pinyinFor` (como el Lector), convención HSK, respaldo a pinyin-pro; sin pinyin en cn-es. Chromium con micrófono falso y motor de voz simulado; 3 mutaciones en rojo |
| `pinyin-correcciones` | correcciones de pinyin dentro de `pinyinFor` (la regla por carácter 髮/臟/幹 sobre el tradicional y la tabla por palabra con clave simplificada, con exclusiones «什么» y «了»): cada palabra en simplificado y en tradicional, los casos que no cambian (頭髮, 打發, 一乾二淨, 好處在於…), la familia TOCFL que manda, y sin regresión sobre los textos de la app sin ninguna clave; fija 定為 fuera de la tabla (一定為你 «wèi» bien; 被定為 «wéi» sigue mal, límite conocido), la convención de 髮 en TOCFL (fǎ, pendiente del docente) y la guarda de 乾. 11 mutaciones en rojo |
| `pinyin-neutro` | capa D de `pinyinFor`: 子 sufijo → «zi» salvo la lista cerrada de «zǐ» (孔子, 君子, 电子, 瓜子, 弟子, 甲子, 子女…), también las palabras que EMPIEZAN con 子 cuando las precede otro carácter (我的子女, 这些子弹), palabras que no están en los datos, 老子 sin cambio (docente), 收拾 («shōu shi» HSK / «shōu shí» TOCFL) y 拾起 / 拾金不昧 sin cambio; contra el vocabulario HSK y frases con valor literal. Chromium |
| `pinyin-neutro-mutaciones` | rompe `pinyin-familias.js` a propósito (apagar la regla D, sacar la guarda del carácter anterior, sacar cada grupo de la lista —semilla, persona culta, científico, rama terrestre—, sacar 子女 / 子孙 / 子弹 / 子夜 / 老子, mirar solo palabras que terminan en 子, vaciar la lista, sacar 收拾 o su lectura TOCFL, sobrecorregir 拾) y exige que `pinyin-neutro` se ponga roja |
| `glosario-tocfl` | glosario de las 8 lecciones TOCFL A2–C1 = keywords elegidas (简/繁, escritorio/Android, 320/360 px) y pinyin por escritura (`py`/`pyT`, sin copiar el de la otra escritura; casos 盐酥鸡/鹹酥雞 y 屏幕/螢幕) |
| `hoja-modulos`, `hoja-ninos` | hoja de módulos (tabla módulo → botón, es-cn, Atrás) y pista Niños |
| `hover-tactil` | :hover pegado en el celular: todas las reglas :hover (style.css y los CSS inyectados de stats.js y onboarding.js) van dentro de `@media (hover: hover)` y ningún `:focus` queda dentro (CSSOM + fuente); contexto TÁCTIL de Playwright en los 3 temas: tras un toque el estilo calculado vuelve al base; con mouse el estilo al pasar el mouse es idéntico al del código anterior (oro grabado en `tests/data/hover-oro.json`, `GOLDEN_RECORD=1` lo regraba) |
| `keywords-hsk`, `keywords-lecciones` | palabras clave de las lecciones (datos en `tests/data/`) |
| `lecciones-escuchar-fallos` | «Escuchar todo» y `fetchTTS` con un servidor simulado que falla (`page.route`): precarga de 1, un reintento, sin POST tras un GET caído, corte de circuito con aviso (se reinicia en cada pulsación; no se rearma a mitad de lección), marca de línea, resaltado solo de la línea (sin karaoke, ni con el servidor ni con la voz del sistema) y Atrás cerrando «Escuchar todo» |
| `audio-corte-tardio` | `stopGlobalAudio()` invalida un `playAudio` en vuelo (servidor simulado con compuerta): tras el corte, cero «playing» del reproductor global, el 🔊 vuelve a su texto (también con el audio sonando) y un 🔊 nuevo suena; dos toques rápidos (mismo 🔊 y dos botones) suenan una sola vez; el Lector, el Podcast, la práctica tipo examen y las lecciones (🔊 por línea y «Escuchar todo») suenan tras un corte anterior |
| `lecciones-nombres`, `lecciones-tocfl-contraste` | nombres propios en lecciones (karaoke, audio, pinyin) y contraste en lecciones TOCFL |
| `lecciones-familia` | fichas de familia (`familia-ui.js`, `#fam-list`): tarjetas por nivel TOCFL y ocultas con HSK y en «aprendo español», `#lesson-list` igual a `GRADED_LESSONS`, pinyin y zhuyin guardados (姊 = jiě, 叔 = shú, neutro adelante), 伯母 una sola vez, ancla «Yo», 🔊 por forma, atribución, sin países ni tuteo, 320/360 px en los tres temas |
| `clasico-datong` | clásico 禮運大同篇 (`classics-datong.js`, `classics-reader.js`): lista de Clásicos (10) sin entrar en Repasar (9), tradicional por defecto y simplificado con 简, zhuyin y pinyin GUARDADOS (長 zhǎng, 惡 wù, 分 fèn; nunca el generado, también con el pinyin ON al abrir y tras 简/繁), sin fichas, karaoke ni práctica, marcas de cambio de tono, traducción y notas del PDF, 🔊 por línea, 320/360 px en los tres temas; regresión de 大學 |
| `clasico-chengyu` | módulo 成语 Chengyu (`classics-chengyu.js`, `classics-reader.js`, `app.js`): menú (último de 10; 成語 con 繁) y elección, tarjeta 🧩 de la lista sin cambiar las otras, lector con una ficha por chengyu (cerrada al abrir; nivel o «nivel aproximado»; origen y equivalente solo si hay), pinyin guardado = `pinyinFor`, 🔊 del ejemplo, 简/繁, un bloque por TEMA (6, con su título «emoji 中文 · español» y el reparto aprobado, literales) y la navegación entre bloques a 320 px, 320/360 px en los tres temas visuales; los otros clásicos sin fichas; la práctica de Repasar y el quiz en orden de id (01…30); Repasar (antes «Hoy») en español (hueco_es y alternativas) y en chino (simplificado y tradicional), level 7/8/0; «Leer lección» y quiz |
| `refranes-largas` | frases largas de 🧩 Refranes (`refranes-largas.js`, `classics-reader.js`, `app.js`): tarjeta 🏮 en `#refranes-largas-list` (谚语 / 諺語) junto a la de los chengyu, «Practicar las frases largas» e «Ir a Repasar», Repasar en español (hueco_es y alternativas) y en chino (simplificado, tradicional y sin la coma), lector con 6 bloques y una ficha por frase, sin desborde a 320 px en los tres temas visuales |
| `lector-oro` | Lector de texto libre (`reader.js`): **prueba de oro por ORDEN de eventos** (`tests/data/lector-oro.json`, grabado con el código anterior a las máquinas de estado; regrabable con `GOLDEN_RECORD=1`): 17 escenarios (sano, pausa/continuar/parar, pausa mientras carga un trozo —R2—, pausa en el hueco entre trozos, continuar antes de que llegue, bache y caída a la voz del sistema, trozos mixtos, corte en plena carga y lectura nueva, cada corte); estricto sin transiciones sin declarar; con `state-machine.js` bloqueado suena igual |
| `lector-mutaciones` | rompe `reader.js` a propósito (sacar una fila, asignación directa `readerPlayState = …`, saltear el reinicio de `stopReader()`) y exige que fallen el chequeo estático y el oro; sin modo estricto la fila sacada se aplica igual y queda en `AC_SM_LOG` |
| `lecturas-lista`, `lecturas-tocfl-b1` | lista de Lecturas (grupos, tarjetas, etiquetas) y lecturas TOCFL B1 |
| `muestra-de-voz` | muestra de voz (botones 🇨🇳👩/🇦🇷👩, `playVoiceSample`) con un servidor simulado: sano → suena la voz del servidor; 503/502/red caída → cae a la voz del sistema (texto, idioma y voz acordes) y el aviso rojo sale una vez; 429/413/200 sin audio → voz del sistema SIN aviso; español; sin voces del sistema; toques rápidos (solo el último habla); el botón no queda trabado; guardia: `playAudio` de Hoy con 503 sigue avisando |
| `podcast-oro` | Podcast (`podcast.js`): **prueba de oro por ORDEN de eventos** (`tests/data/podcast-oro.json`; los 9 escenarios que no pasan por la voz del sistema se grabaron con el código anterior a la máquina de estados y siguen idénticos; los de la voz del sistema se regrabaron en `fix/podcast-voz-sistema`; regrabable con `GOLDEN_RECORD=1`): 22 escenarios, cada uno con su CLASE (**real**, **sintético** —dos toques en la misma tarea— o **emulado** —play() rechazado a la fuerza: probar en un dispositivo real—): sano, pausa/seguir, R10a, R10b (un toque en ▶️ mientras carga), R10c, voz del sistema, sin voz, siguiente lección, replay tras «Listo», y la voz del sistema por frases (onend inmediato, onerror `language-unavailable` y `synthesis-failed`, una voz que nunca arranca, una voz que habla pero no dispara `onstart` (`voz-sin-onstart`), pausa y seguir la misma frase, pausa >5 s antes de arrancar, audio corrupto, error y reintento) con aserciones con nombre («Listo» nunca; «No pude reproducir el audio»; ▶️ habilitado). La voz simulada se porta como Chrome (`onstart`, `onerror`, `cancel()` → `interrupted`). En modo estricto ninguna transición sin declarar; con `state-machine.js` bloqueado suena igual |
| `podcast-carga-fallida` | Podcast: si la carga falla (503 o error de red) el botón no queda en «⏳» ni inerte: con voz del sistema cae a ella (botón «⏸», y «▶️» al terminar la voz); sin voz pasa a «No pude reproducir el audio» con «▶️» habilitado; en ambos casos un toque vuelve a pedir la lección y, con el servidor sano, suena. Servidor y voz del sistema simulados. Con `PC_MUTADO=<archivo>` se sirve otro `podcast.js` (las mutaciones que no repintan o dejan inerte el botón la ponen en rojo) |
| `podcast-frases` | Podcast, voz del sistema: el divisor en frases (`podcastFrases`): en las 41 lecciones (simplificado y tradicional) toda frase tiene ≤150 caracteres, ninguna queda vacía y no se pierde ni se inventa texto; casos límite (sin puntuación, solo comas, solo signos, vacío/undefined, caracteres fuera del plano básico, una línea de 5000 caracteres) |
| `navegacion-tanda1`, `navegacion-tanda2` | botón Atrás: capas apiladas, audio, tips, estadísticas ↔ respaldo |
| `ninos-pantalla`, `ninos-sonidos` | pantalla Niños y tarjetas de sonidos |
| `onboarding` | primer uso: pantallas, «Desde cero», «Ya sé algo», saltar |
| `ordenar-banco` | ejercicio de ordenar (usa `tests/lib/vocabcheck-lib.js`) |
| `redaccion` | ✍️ Redacción en Practicar: lista de consignas, consigna con material, conectores ✓, contador de 字, borrador guardado, reloj (pausa, «+m:ss», ↺), hecha / borrar / copiar, guía, Escape y Atrás, 320 px en los tres temas, oculta en «aprendo español»; 🔗 conectores: menú, tanda de 10 (acierto, error, traducción, progreso), resultado, la fallada vuelve, ficha, Atrás paso a paso, 320 px |
| `practica-atras`, `practica-generadores`, `practica-lecturas` | práctica: Atrás en sesión, generadores y práctica de lecturas |
| `lecturas-qzh` | preguntas EN CHINO (y V/F con afirmación en chino y opciones 对/错) con «ver en español» para textos v2 que las traigan (texto crudo sintético cargado antes de `readings-unify.js`), nota visible del texto, y prueba de oro de los 4 HSK 5 v1 (`tests/data/lecturas-hsk5-v1-oro.json`, grabada con `GOLDEN_RECORD=1` sobre el código de `main` anterior al soporte de qZh, `ef6d69d`): lista normalizada, preguntas de Exámenes y de Practicar (antes «Entrenar»), y el progreso guardado `ac_reading_v1` con la pantalla final acertando todo y fallando todo; no cambian |
| `lectura-hsk5-ruido` | texto HSK 5 expositivo `rx-h5-ruido`: datos (largo, 5 preguntas en chino con un V/F, banco con 2 sobrantes, 3 parecidas, 干扰 en un solo ejercicio, sin 正确率 ni «eficiencia», inferencia que aplica la regla a casos nuevos y no está escrita en el texto), la nota visible en todas las vistas, Exámenes 320/360 px 简/繁 con la cadena completa y Entrenar (HSK 5 = 5 textos) |
| `practica-hsk4` | práctica tipo examen HSK 4 (textos v2 de tipo examen): generador (sin Ordenar/Diálogo, sin el texto de estudio, correcta y `whyNot` bien ubicadas, V/F fijo, rotación) y pantalla a 320/360 px en claro/oscuro, 简/繁 |
| `racha-singular` | racha en el modal de estadísticas: «día seguido» con 1 y «días seguidos» con 0 y 2 (español); el chino (天连续学习) no cambia; el chip 🔥 de la cabecera lleva solo el número |
| `segmentador` | corte de palabras (escritorio, sin `Intl.Segmenter` y Android simulado) |
| `selector-nivel-botones` | selector de nivel de Aprender: opciones sin corte, colores, 320/360 px |
| `tocfl-menu-lecciones` | menú TOCFL en la hoja de módulos y en Lecciones |
| `api-tts` | `api/index.py` y `api/tts.py` con edge-tts simulado: reintentos, semáforo, errores, registro, y que los dos archivos no diverjan |
| `vercelignore` | `.vercelignore` no deja fuera nada que la app o `sw.js` carguen (precaché, referencias del código, cargas perezosas y lo que el navegador pide al recorrer todas las vistas); tests/, tools/, docs/, data/ y los documentos de raíz sí quedan fuera |
| `tts-service-worker` | `sw.js` REAL frente a un `/api/tts` simulado en otro puerto: una respuesta con `X-TTS-Fallback` o `no-store` (voz alternativa) nunca entra en `chino-es-tts-v2` y una normal sí |
| `voz-no-disponible` | `VOCES_NO_DISPONIBLES = ['tw-m']` (temporal, `audio-tts.js`): con la constante activa no sale ningún pedido a tw-m (se pide la continental m), la elección del alumno y el botón no se tocan y el aviso sale una vez por sesión; apagada vuelve el comportamiento anterior; tw-f y las continentales no cambian |
| `voz-lecciones` | botones de voz/ciclo en lecciones, podcast y tarjetas de Repasar |

## Qué suites correr según lo que cambió

`run-all` acepta nombres (o partes de nombre) y corre solo las que coinciden; con `--list` mostrás cuáles serían
sin correr nada. Los comandos de abajo están pensados para copiar y pegar. Si tocaste `style.css`, `app.js`,
`index.html` o algo compartido, o vas a mergear algo grande: corré todo.

| Cambiaste… | Corré |
|---|---|
| **Lecciones** (`lessons*.js`, `karaoke.js`, pantalla de lección) | `node tests/run-all.js lecciones keywords glosario segmentador ninos lessons-listen dele-layout classics` |
| **Lecturas** (`readings-*.js`, `readings-ui.js`, `tools/lecturas-examen/`) | `node tests/run-all.js lecturas entrenar check-readings` |
| **Aprender** (pantalla, selector de nivel, hoja de módulos, Diaria) | `node tests/run-all.js aprender selector-nivel tocfl-menu hoja- diaria` |
| **Practicar (antes Entrenar) / práctica / exámenes** (`exam-practice.js`, `exam-items.js`) | `node tests/run-all.js entrenar practica ordenar-banco` |
| **Redacción** (`redaccion.js`, `redaccion-consignas.js`, `conectores-items.js`) | `node tests/run-all.js redaccion check-redaccion entrenar` |
| **Atrás** (`nav.js`, capas, hojas) | `node tests/run-all.js navegacion practica-atras hoja-modulos aprender-simple` |
| **Audio** (`audio-tts.js`, velocidad, «Escuchar todo», caché de TTS en `sw.js`) | `node tests/run-all.js ajustes-velocidad voz-lecciones lessons-listen escuchar-fallos tts-service-worker voz-no-disponible speak-es navegacion-tanda1 ninos-sonidos api-tts` |
| **Escritura 简/繁** (`text-utils.js`, preferencia de escritura) | `node tests/run-all.js escritura- lecciones-tocfl-contraste segmentador lecturas-tocfl-b1 practica-lecturas check-readings` |
| **Pinyin** (`pinyin-*.js`, interruptores de pinyin) | `node tests/run-all.js escritura-pinyin lecciones-nombres lecciones-tocfl-contraste lecturas-tocfl-b1 segmentador` |
| **API de voz** (`api/index.py`, `api/tts.py`, `requirements.txt`) | `node tests/run-all.js api-tts` (también corre solo: `python3 -m unittest discover -s tests/api-tts -v`) |
| **`.vercelignore`, `sw.js` (precaché) o archivos nuevos en la raíz** | `node tests/run-all.js vercelignore` |
| **Niños** (`lessons-ninos.js`, `ninos-*.js`) | `node tests/run-all.js ninos` |
| **Primer uso / onboarding** | `node tests/run-all.js onboarding` |
| **Créditos y avisos de terceros** (`THIRD-PARTY-NOTICES.md`, línea de créditos de Ajustes, `PRECACHE` de `sw.js`) | `node tests/run-all.js creditos-avisos vercelignore sw-aviso-version css-accesibilidad` |

Notas:

- El filtro es por *contiene*: `lecciones` incluye `lecciones-nombres`, `keywords-lecciones`, `voz-lecciones`…
- Cualquier cambio de JavaScript: sumá `check-undef` (variables sin definir), p. ej. `node tests/run-all.js check-undef lecturas`.
- Un cambio en `sw.js` (`VERSION`, precaché) no tiene suite propia: probalo a mano instalando la app y
  recargando.

## Cómo se escribe una suite nueva

1. Archivo `tests/<nombre>.test.js` que arranca con
   `const { chromium, LAUNCH, APP_URL, shots } = require('./lib/env');`
   (`chromium.launch({ ...LAUNCH })`, `page.goto(APP_URL)`, capturas en `shots('<nombre>')`).
2. Al final imprime **una línea** `comprobaciones N · FAILS M` y sale con código distinto de 0 si `M > 0`.
3. Si una comprobación falla, imprime una línea que empiece con `FAIL`.
4. Si saltea algo (una rama que no se dio, una dependencia opcional), imprime `PARCIAL: motivo` —nunca lo
   dejes pasar en silencio—; si no pudo correr nada, `OMITIDA: motivo`.

5. **Declarala en `tests/mapa-suites.json`** (en `base`, en el área que corresponda o en `solo-completa`, con su motivo): si no, `tools/check-mapa-suites` da rojo. Si es de `tools/`, además registrala en el array `TOOLS` de `run-all.js`.

`run-all.js` descubre solo los `*.test.js`.

## Datos personales y secretos

El repo es público. Las pruebas no usan claves, tokens ni datos personales: trabajan con datos de la app,
perfiles de navegador vacíos y audio simulado. Antes de subir una suite nueva, buscá con
`grep -rniE "token|secret|api[_-]?key|password|@[a-z0-9.-]+\.[a-z]{2,}" tests/ tools/`.
