/* ============================================================
   sw.js — Service Worker PWA para Chino ⇄ Español
   ------------------------------------------------------------
   - Precachea el shell completo (HTML/JS/CSS/pinyin-pro/íconos)
     y TODOS los datos de oraciones y exámenes.
   - Estrategia cache-first con refresco en 2.º plano para GET
     del mismo origen + fallback offline para navegaciones.
   - Bonus: caché de audios TTS (POST /api/tts) → lo que ya
     escuchaste se puede reescuchar SIN conexión.
   - v7.7: caché PERSISTENTE de modelos de IA (Whisper ONNX de
     huggingface.co + runtime WASM de jsdelivr) → el motor de
     pronunciación NO se re-descarga (~100 MB: whisper-base q8 +
     runtime WASM) en cada update.
   - v7.8: +config.js/text-utils.js en precache; pitch-analyzer.js
     se inyecta LAZY solo en modo Chino (sigue precacheado p/ offline).
   - v7.9: sin cambios de precache — lector interlineal vive en app.js
     (rubí por palabra + toque → #vocab-pop). VERSION sube solo para
     invalidar el shell cacheado (app.js + style.css).
   - v7.10: ídem v7.9 — sin cambios de precache (diccionario al toque
     vive en app.js: wordHitDict + lemas + desglose por carácter).
   - v7.11: ídem — sin cambios de precache (leyenda de tonos + esquemas
     de color viven en index.html/style.css/app.js: popup #tone-legend-pop,
     variables --tone-N con fallback y paleta Okabe-Ito para daltonismo).
   - v7.12: +dict-mini.js en precache — Capa 4: diccionario offline
     zh↔es (~1.630 entradas + 802 alias, CC-BY-SA 4.0). Archivo NUEVO
     en el shell: sin precache no existiría offline.
   - v7.13: +hanzi-writer.min.js en precache — orden de trazos (MIT).
     La librería se INYECTA lazy (cero costo inicial) pero vive en el
     shell → funciona offline desde la 1.ª instalación. Los datos de
     cada carácter (hanzi-writer-data, jsdelivr) van a una caché
     PERSISTENTE nueva (chino-es-hanzi-v1) → offline desde la 2.ª vez
     y no se borran en cada update (mismo criterio que los modelos IA).
   - v7.14: +lessons.js en precache — textos completos de las lecciones
     para el botón "📖 Leer lección" (Clásicos). Archivo PLANO de datos
     (patrón dict-mini.js): agregar lecciones nuevas NO regenera app.js,
     solo edita lessons.js. El botón carga el texto en el Lector (pinyin
     interlineal + diccionario + TTS); en CN→ES el botón se oculta.
   - v7.15: sin cambios de precache — secciones/capítulos y Biblioteca
     de Lecturas viven en lessons.js + app.js (mismo archivo plano).
     lessons.js v2: entradas con ids (secciones), group/label (Biblioteca)
     y status 'planned' (plantadas "próximamente"). VERSION sube para
     invalidar el shell (app.js + lessons.js + index.html + style.css).
   - v7.16: sin cambios de precache — el banner de práctica de trazos
     (#writer-practice-banner, se abre con ✍ Practicar del popup) usa el
     motor v7.13 ya precacheado (hanzi-writer.min.js) y la caché
     PERSISTENTE de datos por carácter. VERSION sube para invalidar el
     shell (app.js + style.css + index.html).
   ------------------------------------------------------------
   ⚠️ Al cambiar app.js / index.html / style.css / datos:
      subí VERSION (ej. 'v27') para que todos reciban el update.
   ============================================================ */
// v9.5: karaoke por PALABRA completa (Intl.Segmenter), f2 = femenina adulta Xiaobei (api/tts.py nuevo), TOCFL Band B completa (N3 進階 1091 + N4 高階 2194)
// v9.6c: +2 mini-dramas HSK por nivel (lessons-extra.js en precache)
// v9.9: UX Español-First — i18n de la interfaz (UI_STRINGS), modo desde el
//       header (#btn-toggle-lang-mode), DELE solo en cn-es, HSK/TOCFL solo
//       en es-cn, pinyin/tonos ocultos al aprender español
// v9.10: tarjeta limpia — panel de herramientas colapsado tras el engranaje
//       ⚙ (#btn-tools-toggle, cerrado por defecto), 🔊/🎤 más grandes en la
//       cabecera, 🔊 ES solo en modo es-cn, 📲 Instalar al pie de la página
// v9.11: audio según dirección de estudio (es-cn → solo 🔊 CN; cn-es → solo
//       🔊 ES), en lecciones/clásicos el audio solo con el botón 🔊 (no el
//       panel de la línea) y play/pausa con ícono ⏸ en el 2.º toque
// v9.8: identidad visual — header con sello (icons/logo-sello.png), manifest.json
//       real e iconos nuevos: logo-192/512 (lockup), maskable-icon, favicon
// v9.18: voice-evaluator.js afinado — el evaluador de español (cn-es) con la
//       confianza de Whisper como SEÑAL y no como VETO (un match textual exacto
//       ya no cae a 'doubt' por el umbral duro 0.85; solo con conf MUY baja
//       < SOFT 0.5), comparador que plega tildes/números en ambos lados
//       (qué/que, sí/si, 20/veinte ya no generan falsos «Revisá: …») y
//       bitácora de calibración ve_es_conf_log. El modo chino NO cambia
//       (0.65 tono + 0.35 contenido intacto).
// v9.19: modo "solo oído" (es-cn) — el audio suena primero, el texto queda
//       tapado y el alumno elige la palabra entre opciones ANTES de ver los
//       caracteres (comprensión auditiva real; reutiliza fetchTTS/checkAnswer).
// v9.20: pares mínimos — ejercicio aislado de discriminación tonal por audio
//       ("¿cuál escuchaste?", HSK 1-2: 买/卖, 十/是…), 10 rondas, opciones
//       SOLO AUDIO hasta responder; IIFE propia + overlay #mp-pop (piel lq),
//       reutiliza fetchTTS con cache de blobs; no toca el flujo de oraciones.
// v9.21: retrieval antes de revelar en el mazo SRS — la tarjeta clásica pide
//       el pinyin (sin tonos) o el significado antes de habilitar "Ver
//       respuesta"; error no revela (reintento + escape "No lo sé"); contador
//       informativo en el resumen; cajas de Leitner intactas.
// v9.22: onboarding.js NUEVO (guía interactiva bilingüe: cómo usar la app, SRS,
//       cajas de Leitner, 10-15 min/día, motivación 千里之行). Auto-contenido:
//       no toca app.js/style.css; se auto-inyecta (botón 📖 + overlay #guide-pop
//       con piel vocab-pop). Auto-show en 1.ª visita (ac_onboarding_done_v1).
// v9.23: stats.js NUEVO (rachas y estadísticas: 🔥 racha, 📅 calendario 13
//       semanas tipo GitHub, 🎯 aciertos + dominadas, 📊 barras HSK 1-9,
//       🔢 Leitner por caja, ⏱️ minutos estimados, 📍 aviso + respaldo).
//       Auto-contenido: envuelve localStorage.setItem ANTES de app.js para
//       capturar actividad (score/ac_srs); persiste en ac_stats_v1 (viaja
//       con el respaldo). No toca app.js/style.css.
// v9.24: la guía (onboarding.js) enlaza su paso de motivación con el popup
//       de racha — callout 🔥 "Tu racha empieza hoy" + botón "Ver mi racha"
//       (看看我的打卡 en cn-es) que cierra la guía marcándola vista y abre
//       #stats-pop vía window.HuayuStats.open(). Solo toca onboarding.js.
// v9.25: guía completa — (1) paso nuevo «El mapa completo» (pantallazo de
//       toda la app: 🗣️ lector de texto, ✍️ planillas de escritura 写字 A4
//       con trazos, 📖 lecciones/clásicos, 🎤 voz, 🎧 oído, 📊 progreso);
//       (2) el paso «Tu día» abre el repaso SRS REAL (click en #btn-srs,
//       cierra la guía SIN marcarla vista); (3) el callout 🔥 muestra la
//       racha EN VIVO (stats.js expone HuayuStats.getSummary(), solo
//       lectura). Toca onboarding.js + stats.js; app.js/style.css intactos.
// v9.26: la guía ahora también en 繁體 — el pack chino del onboarding suma
//       la variante TRADICIONAL 'cn-hant' (espejo 1:1: mismos 7 pasos, ids,
//       quiz y cajas) con toggle 简/繁 visible solo en modo chino, que
//       conserva el paso actual y persiste la preferencia en
//       ac_guide_script_v1. Además FIX CRÍTICO en stats.js: el guard del
//       wrapper de captura usaba localStorage.__hsWrap (item PERSISTENTE —
//       asignar props a localStorage crea claves reales), así que tras el
//       primer reload la actividad dejaba de contarse y la racha quedaba
//       congelada; el guard ahora vive en window (por realm). Toca
//       onboarding.js + stats.js; app.js/style.css intactos.
// v9.27: 5 fixes de calidad en app.js (secciones v9.15-v9.21): (1) Revelar
//       en "solo oído" dejaba la tarjeta a medio restaurar (answer-input y
//       btn-check seguían ocultos → camino muerto visual; ahora marca
//       respondido y pasa a "Siguiente ▶" sin contar como acierto); (2) el
//       cloze de producción filtraba la respuesta si la oración propia
//       repetía la palabra (String.replace solo tocaba la 1.ª ocurrencia →
//       split/join global); (3) el alta al repaso con el mazo lleno o clave
//       inválida fallaba en silencio y PERDÍA la oración escrita (ahora el
//       formulario queda abierto con aviso inline; 'dup' trata como éxito);
//       (4) el gate de retrieval aceptaba cualquier token de la glosa ("algo"
//       ⊂ "comprar algo", "en" ⊂ "tener en común") — ahora exige el NÚCLEO
//       (1.er término no-stopword) vía srsRecallNeedTok + RECALL_STOP;
//       (5) curación de pares mínimos: fuera los falsos mínimos 中国/水果,
//       洗/西瓜, 衣服/椅子, 昨天/左边, 游泳/右边 (se distinguían sin
//       escuchar el tono) → reemplazos de sílaba idéntica 洗/西, 衣/椅,
//       左/坐, 有/又, 书/树. Toca SOLO app.js; onboarding/stats/style intactos.
// v9.28: ronda QA 2 (cruce de archivos) — (1) pares mínimos: las opciones
//       van ahora dentro de <div class="mp-opts"> (la regla CSS con gap
//       existía desde v9.20 pero las tarjetas se inyectaban sueltas y
//       quedaban pegadas); (2) #btn-mp-pairs se oculta en modo cn-es
//       (discriminación tonal del chino: para el alumno de español no
//       pinta nada); (3) #mp-pop, #stats-pop y #guide-pop ya cierran con
//       Escape y clic afuera, como todos los demás overlays (la guía
//       marca vista, igual que el ✕); (4) stats.js: importar un respaldo
//       ya NO pisa el historial de rachas ni cuenta sus deltas como
//       aciertos de hoy (flush con el setItem original, capture respeta
//       escrituras externas a ac_stats_v1, flag window.__hsImporting de
//       doBackupImport); (5) minutos de actividad a disco cada ~60 s en
//       vez de cada 15 s; (6) style.css: la tarjeta en modo "solo oído"
//       por fin destaca (regla .listen-mode pendiente desde v9.19).
//       Toca app.js, stats.js, onboarding.js, style.css, index.html.
// v9.29: fix de regresión v9.28 — el handler de "clic afuera" de los 3
//       overlays nuevos usaba pop.contains(e.target), pero responder pares
//       mínimos (mpAnswer), avanzar (mpNext) o navegar la guía
//       re-renderizan el cuerpo del popup: el botón clicado queda
//       descolgado del DOM antes de que el evento llegue a document →
//       contains() daba falso negativo y el overlay se cerraba justo
//       después del clic (síntoma: "al acertar me saca de la práctica";
//       la guía además se marcaba como vista al pasar de paso). Fix:
//       e.composedPath() como el v7.20 de placement/SRS (camino congelado
//       al iniciar el despacho, inmune a mutaciones del DOM), con
//       contains() como fallback. Toca app.js, onboarding.js, stats.js,
//       index.html; style.css intacto.
// v9.30: cn-es — (1) FIX del botón de grabación ("funciona como play pero
//       no como stop"): durante el análisis el botón tenía pointer-events:
//       none y los clics se ignoraban; la 1.ª evaluación descarga el motor
//       (~40 MB) y WASM transcribe en un hilo → el botón quedaba mudo hasta
//       2 min (maxWaitMs). Ahora el toque durante "processing" CANCELA
//       (VR._cancelProcessing + VE.cancelEval, resultado tardío descartado
//       por token) y el hint lleva ticker de segundos sin pisar el % de
//       descarga. Toca VoiceRecorder.js, voice-evaluator.js, style.css.
//       (2) Mini-dramas DELE (lessons-dele.js NUEVO): 6 diálogos escolares
//       (3×DELE A1 + 3×A2/B1, pista Escolares) con lectura línea a línea en
//       voz 🇪🇸 es-ES (fetchTTS + fallback sistema), "Escuchar todo" en
//       cola, traducción 中文 opcional (ac_dele_zh) y quiz de completar con
//       progreso ac_dele_v1. En cn-es toma #panel-lessons (chips propios);
//       en es-cn el panel HSK/TOCFL queda intacto (MutationObserver sobre
//       #btn-play-es, patrón onboarding.js). Toca index.html, sw.js.
// v9.35: (1) SENSIBILIDAD del reconocimiento de trazos ✍️ — "por más que se
//       hagan los trazos no los reconoce". El quiz de Hanzi Writer usaba
//       leniency 1 (default) y acceptBackwardsStrokes false: con el dedo en
//       el celular, un trazo bien dibujado pero en dirección inversa o un
//       poco desviado fallaba SIEMPRE. Ahora la respuesta a mano usa
//       leniency 2 (duplica la tolerancia de distancia del matcher) +
//       acceptBackwardsStrokes true + pista automática al 2.º error (antes
//       3.º) + aviso pedagógico al 1.er error (el orden y la dirección
//       importan). La práctica grande v7.16 sube a leniency 1.6 + backwards.
//       (2) PLANILLAS: fix "no genera el PDF" — html2canvas explotaba con
//       InvalidStateError en createPattern (las cruces guía de 0.22mm ≈
//       0.83px creaban un patrón de canvas 0×0; ahora 1px en el holder de
//       PDF, la hoja impresa conserva la línea fina) Y el render es página
//       por página (antes TODO el PDF salía de un solo canvas gigante que
//       reventaba el límite de memoria de canvas en iOS/Safari). Fix "suma
//       espacios cuando no los hay": las celdas de práctica ya no inflan a
//       una fila extra casi vacía (ceil((base+2)/C) → fila actual completa;
//       solo si el bloque cae justo en el borde se abren 2 celdas en fila
//       parcial) + celdas de ancho fijo (las filas parciales no se estiran).
//       El contador de "cuántos entran por hoja" usa la MISMA fórmula
//       (pzClassicRows) → contador y hoja real nunca difieren. Toca app.js,
//       index.html, sw.js (libs html2canvas/jspdf ya estaban en el repo).
// v9.34: es-cn — RESPUESTA A MANO (✍️ escribiendo el hanzi con el dedo).
//       El paso pedagógico que faltaba en las respuestas en chino: PRODUCIR
//       el carácter de memoria en vez de tipearlo. Botón ✍️ junto al input
//       de respuesta del panel diario (visible SOLO cuando la respuesta
//       esperada es china: oraciones en es-cn y palabras en cn-es, misma
//       regla expectChineseAns de checkAnswer) y botón ✍️ en el quiz de
//       repaso modo producción ("Escribí el hanzi…"). Abre un banner
//       fullscreen (#handwrite-banner) reutilizando el motor v7.13
//       (hanzi-writer.min.js ya precacheado + caché persistente de datos
//       por carácter) pero con showOutline: false: el carácter NO se ve,
//       Hanzi Writer valida trazo por trazo; 💡 Pista anima el carácter
//       cuando no sale (aprendizaje por imitación); ⌨️ Teclado vuelve al
//       input sin rellenar nada. Palabras multi-carácter → quiz secuencial
//       auto-encadenado (爸爸 se traza una vez). Al completar, el input
//       queda rellenado con la respuesta (guion 简/繁 del usuario) y la
//       corrección existente sigue EXACTAMENTE igual — la lógica de
//       puntuación no cambia ni una línea. Si el motor o los datos no
//       cargan (offline la 1.ª vez), el banner avisa y el teclado sigue
//       siendo el camino: la app no se rompe. Toca app.js, index.html,
//       style.css.
// v9.33: cn-es lecciones — PULIDO DEL PANEL DELE + más Argentina básica.
//       (1) El panel no era intuitivo: había DOS botones "mostrar todo"
//       ("Todas" en la fila de pista y "Todo" en la de nivel). Ahora hay
//       UNO SOLO: "Todas" vive en la fila de niveles; los chips de pista
//       ya no lo llevan — ver todas las pistas = tocar de nuevo el chip
//       activo (toggle). Niveles SEPARADOS (desaparece 'A2/B1'): Todas ·
//       A1 · A2 · B1 · B2 · C1 · C2 con labels cortos (los 5 dramas
//       A2/B1 pasan a A2 o B1; ids intactos → progreso seguro). Nuevo
//       contador de resultados ("18 de 24") a la derecha de la fila de
//       pistas + intro del panel reescrito. (2) 8 dramas NUEVOS pista
//       Argentina en niveles básicos: A1 café con medialunas y
//       colectivo/SUBE, A2 feria del barrio y asado de cumpleaños,
//       B1 la cancha (Boca) y milonga de San Telmo, B2 asado del
//       domingo y entrevista de trabajo (24 dramas en total: 6
//       Escolares + 18 Argentina). Toca lessons-dele.js, index.html.
// v9.32: cn-es lecciones — FIX "se siguen viendo las chinas + los chips
//       de español quedaron todos abajo". CAUSA RAÍZ: applyMode() ocultaba
//       #lesson-levels/#lesson-list con .hidden (display:none, línea 410 de
//       style.css) pero .lesson-levels/.lesson-list definen display:flex
//       MÁS ABAJO (3694/3702) → misma especificidad, gana la última → el
//       CSS real nunca escondió las lecciones de chino (el QA v9.31 medía
//       solo classList, no display computado). FIX: (1) .hidden-force
//       (display:none !important, convención app.js) en los dos contenedores;
//       (2) clase 'dele-only' a nivel de #panel-lessons con regla CSS propia
//       (cinturón y tirantes: sobrevive a re-creación de hijos por
//       renderList/boot); (3) #dele-wrap ahora se inyecta con insertBefore
//       ANTES de #lesson-levels → los chips DELE nacen ARRIBA del bloque
//       chino (antes: appendChild al final). En es-cn todo igual que antes.
//       Toca lessons-dele.js, index.html.
// v9.31: cn-es lecciones — (1) FIX "el audio solo reproduce la primera
//       frase y se para": speakEs() llama a stopSpeak() y stopSpeak()
//       apagaba dQueue → la cola de "▶️ Escuchar todo" moría antes de la
//       2.ª línea. Ahora speakEs preserva la cola (keepQ/keepI) y onGone
//       resetea el botón al terminar sola. Además: cambiar de vista
//       (lectura↔quiz) corta la lectura y tocar una línea con la cola
//       activa reanuda desde esa línea. (2) 10 mini-dramas NUEVOS pista
//       Argentina (adolescentes y adultos): mate porteño, terminal de
//       Retiro, peña salteña, tren a las nubes, Iguazú y el guaraní,
//       Vendimia mendocina, glaciar Perito Moreno, telar mapuche,
//       Pachamama jujeña y debate de radio sobre turismo y pueblos
//       originarios (A2/B1 → C2; 16 dramas en total). Chips de pista
//       (Todas/Escolares/Argentina) + estados vacíos. (3) El panel
//       nace DELE-only desde el primer cuadro en cn-es (pista de modo
//       en localStorage mientras app.js no dé señal; sin flasheo de
//       las lecciones de chino). Toca lessons-dele.js, index.html.
// v9.37: (1) FIX planillas "se desconfiguran los caracteres al final del
//       PDF": el rasterizado por página medía solo el contenido y addImage
//       estiraba SIEMPRE a 210×297 mm — la última página (poco contenido)
//       salía con celdas y glifos deformados (distorsión vertical hasta
//       ~3.4x; QA reproducido con canvas 794×327). Ahora cada holder de
//       página lleva min-height 1123px (proporción A4 exacta) y el alto en
//       mm se deriva del propio canvas (defensa pasiva de aspecto).
//       (2) FIX celdas de práctica del estilo CUADERNO en PDF: vivían en
//       .pz2-cells (grid 24mm+1fr) → el ancho no es cw y forzarles
//       height:cw las volvía rectángulos; ahora height:auto + aspect-ratio
//       1/1 (QA: 46.7×46.7). (3) FIX chip de racha 🔥 del header "no
//       funciona": el clic que abre el popup de estadísticas burbujea hasta
//       document y el cerrador de clic-afuera de stats.js (v9.28) solo
//       protegía #btn-stats → el pop se cerraba instantáneo tras abrirse.
//       #header-streak entra a la lista blanca (mismo patrón que el fix
//       v7.20/v9.29 de los overlays). Tooltip y aria-label aclaran la
//       utilidad ("Tu racha... toca para ver tu calendario y progreso").
//       (4) QA end-to-end del modo 🎧 solo oído (E1-E9) y barrido de
//       funcionalidad (F1-F5): tarjeta tapada, opciones, acierto→destape,
//       calificación y avance, Revelar, re-arma por tarjeta — sin errores
//       JS. Toca app.js, stats.js, index.html.
// v9.38: FIX calificación SRS — "fácil dice no vuelve y 'bien' no vuelve,
//       están en lo mismo": acSrsPreview devolvía el MISMO fallback
//       ('no vuelve') para Bien y Fácil cuando la palabra no estaba en el
//       mazo, y acSrsGrade no registraba nada en ese caso (mismo efecto).
//       Ahora los 3 botones prometen cosas distintas y la cumplen:
//       Otra vez → 10 min (ya estaba); Bien → 'mañana' con alta suave en
//       caja 2 (addCard soporta box 2..6; 'dup' por ‹ Anterior sube de
//       caja); Fácil → 'no vuelve' (solo conocidas). Subtítulos i18n
//       gradeTomorrow ('mañana'/'明天') y días en 天 para cn-es. Toca app.js.
// v9.39: ONBOARDING SINTÉTICO — la guía de bienvenida pasa de 7 pasos a 4
//       (~1 minuto) y explica la app ACTUAL: (1) bienvenida con el modo
//       activo (chino ⇄ español) y dónde reabrirla (🙂 Yo → 📖 Guía, su
//       ubicación real desde v10); (2) las 4 vistas de la nav (Hoy/
//       Aprender/Entrenar/Yo) con enlace real al repaso (#btn-srs);
//       (3) el ciclo de cada frase con la calificación v9.38 (Otra vez →
//       10 min · Bien → mañana · Fácil → no vuelve) + cajas de Leitner
//       tocables con los intervalos reales del mazo; (4) racha 🔥 en vivo
//       (HuayuStats.getSummary) + proverbio. Fuera: quiz de la curva del
//       olvido, paso "cuánto tiempo" y mapa largo de 6 ítems (el mapa vive
//       ahora en el paso de las 4 vistas). Mantiene: Saltar guía, 44px,
//       Escape/clic afuera, toggle 简/繁, enlaces defensivos. Toca
//       onboarding.js + index.html (sello 20260919b).
// v9.40: VELOCIDAD EN EL SERVIDOR (fin del eco a 0.85x) — el body de TTS
//       lleva `speed` y edge-tts sintetiza YA lento (rate="-15%"): sin
//       estiramiento por playbackRate del cliente no hay eco y el tono
//       queda intacto. (1) app.js: ttsBody()/applyTtsSpeed() centralizan —
//       si la respuesta no trae `speed` (api/tts.py viejo) cae al
//       playbackRate clásico, NUNCA doble efecto; (2) esta clave de caché
//       TTS ahora incluye la velocidad (texto|lang|voz ya no identifican
//       al audio); (3) tolerancia de frases ≤3 palabras 0→1 (config.js,
//       colchón anti falsos negativos de whisper-tiny); (4) classifyTone
//       con mínimo robusto por percentil (pitch-analyzer.js) — un solo
//       frame ruidoso ya no dispara un falso 3.er tono en un 1.er tono
//       plano. Toca app.js + lessons-dele.js + config.js + text-utils.js
//       + pitch-analyzer.js + index.html (sello 20260919c) + api/tts.py.
// v9.41: AVISO VISIBLE DE TTS CAÍDO — el fallback a la voz del sistema
//       dejaba de ser silencioso: fetchTTS (punto único de acceso al
//       server, 9 llamadas + dramas DELE) detecta 4xx/5xx/red/timeout y
//       muestra un aviso toast (throttle 8 min, tocable para cerrar, se
//       auto-oculta a los 9 s) en el idioma de la interfaz. Caso que lo
//       originó: /api/tts en 404 (el tts.py quedó servido como archivo
//       estático en Vercel) y el usuario escuchaba solo la voz robótica
//       sin saber por qué. La app en sí no cambia: mismo fallback, mismo
//       contrato. Toca app.js + index.html (sello 20260919d).
// v9.44: VOZ ESPAÑOLA CALIBRADA + FIX DE LA CONFIANZA — (1) BUG REAL
//       desde v7.8: transformers.js 3.8.x NUNCA devuelve gen.scores
//       (comentado con TODO dentro de la lib) → la confianza del
//       evaluador de español era SIEMPRE null: el piso SOFT (v9.18)
//       jamás actuó y la UI mostraba «—». FIX por teacher forcing
//       (forward extra + log-softmax por posición, voice-evaluator.js);
//       (2) SPANISH_CONFIDENCE_SOFT = 0.50 calibrado con corpus de 84
//       muestras (6 frases reales × 14 condiciones acústicas): 0 % de
//       falsos «dudosa», piso real del audio sano 0.557 (config.js,
//       REGISTRO + README-Pronunciacion.md); (3) el 0.85 histórico
//       queda como techo informativo (inalcanzable: 0 % del corpus);
//       (4) la UI muestra «piso 50 %» en lugar del umbral engañoso
//       (VoiceRecorder.js). Toca voice-evaluator.js + config.js +
//       VoiceRecorder.js + index.html (sello 20260921a) +
//       README-Pronunciacion.md (nuevo).
// v9.45: CACHÉ DE AUDIOS EN EL SERVIDOR — (1) api/index.py + api/tts.py
//       v9.44: GET ?text=&lang=&voice=&speed= responde Cache-Control
//       immutable → el CDN de Vercel sirve la 2.ª repetición de una
//       frase en ~0,1 s sin sintetizar; LRU en memoria (300 audios) de
//       2.ª capa; la velocidad SIEMPRE en la clave (0.85x ≠ 1x);
//       (2) app.js: fetchTTS intenta GET primero y si algo falla cae al
//       POST de siempre (párrafos > 160 chars van directo por POST);
//       contrato de respuesta idéntico → 0 cambios en los callers;
//       (3) este SW: el GET /api/tts entra en handleTTS con la MISMA
//       clave text|lang|voice|speed → comparte la caché offline con el
//       POST (y deja de caer en cacheFirstShell). El aviso v9.41 solo
//       suena si POST también falla. Contrato: el GET de audio lleva la
//       marca X-TTS-Audio: 1 — sin ella (server viejo), el cliente cae
//       al POST. Toca app.js + index.html (sello 20260922a) +
//       api/index.py + api/tts.py.
// v9.46: EVALUACIÓN MÁS RÁPIDA — sin cambios de precache ni de router:
//       (1) voice-evaluator.js: warmup al arrancar (app.js llama VE.warmup()
//       ~6 s después de abrir → el motor queda cargado y calibrado ANTES
//       del primer «Analizando…»), encoder compartido en el teacher
//       forcing (español ~30 % menos WASM), multihilo ort-web si hay
//       SharedArrayBuffer (COOP/COEP en vercel.json), referencias TTS por
//       GET cacheable (entra por handleTTS con la MISMA clave → la
//       referencia queda en la caché offline compartida), espera del motor
//       por promesa (sin polling) y decode PCM solapado;
//       (2) app.js: disparo del warmup en idle;
//       (3) vercel.json: COOP same-origin + COEP credentialless
//       (progresivo — Safari sin credentialless sigue en 1 hilo igual que
//       hoy). Toca voice-evaluator.js + app.js + index.html + vercel.json.
// v9.47: ESTADÍSTICAS DE PRÁCTICA — sin cambios de precache ni de router:
//       (1) app.js: contador de intentos por tarjeta (ac_attempts_v1 — chip
//       🎯 en la cabecera: prácticas/correctas/al primer intento; se registra
//       al resolver la tarjeta: correcto, mal o revelar) + estadística de
//       trazos por hanzi (ac_hanzi_stats_v1 — t/m/h/q desde los dos banners
//       de escritura: práctica v7.13 y respuesta a mano v9.34). Ambas claves
//       ac_* viajan en el respaldo y se borran con Borrar progreso.
//       (2) stats.js: sección «✍️ Tus caracteres difíciles» (lee
//       ac_hanzi_stats_v1, top 8 por errores; tocar un hanzi abre la
//       práctica de trazos). Toca app.js + stats.js + index.html + style.css.
// v9.48: SRS + LENIENCY — sin cambios de precache ni de router:
//       (1) app.js: el contador de intentos ahora también cubre el repaso
//       del mazo (recordSrsAttempt → 'w:'+zh en ac_attempts_v1; el pase
//       cierra al revelar: ok = retrieval/producción resuelta, ko =
//       producción mal, rv = "No lo sé" o reveal directo) + chip 🎯 en la
//       fila de meta de cada tarjeta del repaso — misma base que la
//       práctica: repasar una palabra y practicarla comparten contador.
//       (2) Ajustes → Tolerancia de trazos: leniency manual de HanziWriter
//       (ac_leniency_v1 — viaja en el respaldo y sobrevive a Borrar
//       progreso, como el tema): estricta 1.2/1.6 · normal 1.6/2.0 ·
//       permisiva 2.2/2.8, práctica con contorno / de memoria.
//       Toca app.js + index.html + style.css.
// v9.49: VOCES 🇦🇷 ARGENTINA (recuperada y default) + 🇹🇼 TAIWANESA.
//       (1) El español cicla 🇦🇷 ar-f Elena → 🇦🇷 ar-m Tomás → 🇪🇸 f Elvira →
//       🇪🇸 m Alvaro; el chino suma 🇹🇼 tw-f HsiaoChen y tw-m YunJhe entre
//       las voces de China y las extendidas. El idioma del TTS sigue a la
//       voz (ttsLangFor: ar-* → es-AR · tw-* → zh-TW) en TODOS los caminos
//       (tarjetas, muestra de voz, lector, lecciones, clásicos, pares
//       mínimos, dramas DELE y referencia del evaluador ES). Migración
//       única ac_voice_es_v949: la española f/m guardada pasa a la
//       argentina equivalente (la voz que se percibía perdida). sysVoiceFor
//       prefiere voces del país exacto en el fallback del sistema.
//       Requiere api/ v9.49 (es-AR + zh-TW en el mapa VOICES). Toca app.js
//       + lessons-dele.js + voice-evaluator.js + index.html (+ api/).
// v9.51: modularización fase 1 — audio-tts.js se separó de app.js (mismo
//        código, ahora en archivo propio). Nuevo archivo en el shell →
//        bump de VERSION para que se precachee. Toca app.js, index.html,
//        sw.js; audio-tts.js NUEVO.
// v9.52: modularización fase 2 — dict.js (motor de diccionario: vocabDict,
//        dictMini*, lookupVocab) se separó de app.js. Se carga DESPUÉS de
//        app.js (necesita EMBEDDED_SENTENCES/EMBEDDED_MODULE_DATA). Toca
//        app.js, index.html, sw.js; dict.js NUEVO.
// v9.53: modularización fase 3 — trazos.js (motor Hanzi Writer: orden de
//        trazos, banner de práctica, respuesta a mano) se separó de
//        app.js. showVocabPop/hideVocabPop se quedaron en app.js. Toca
//        app.js, index.html, sw.js; trazos.js NUEVO.
// v9.54: modularización fase 4 — srs.js (mazo de repaso espaciado,
//        window.acSrs*) se separó de app.js. Ya era una IIFE
//        autocontenida — sin cambios de comportamiento. Toca app.js,
//        index.html, sw.js; srs.js NUEVO.
// v9.55: modularización fase 5 — reader.js (lector de texto libre:
//        TTS, biblioteca de lecturas, vista interlineal, escHtml) se
//        separó de app.js. Toca app.js, index.html, sw.js; reader.js
//        NUEVO.
// v9.56: modularización fase 6 — classics-reader.js (lector de los 9
//        clásicos, window.CR_open/CR_DEBUG) se separó de app.js. Ya
//        era una IIFE autocontenida. Toca app.js, index.html, sw.js;
//        classics-reader.js NUEVO.
// v9.57: modularización fase 7 — data-embedded.js (EMBEDDED_SENTENCES,
//        EMBEDDED_MODULE_DATA, expandWordCards) se separó de app.js.
//        Se carga ANTES de app.js (dict.js lo necesita ya definido).
//        Toca app.js, index.html, sw.js; data-embedded.js NUEVO.
// v9.58: modularización fase 8 — lessons-graduated.js (quiz de
//        lecciones graduadas, window.LQ_DEBUG) se separó de app.js. Ya
//        era una IIFE autocontenida. Toca app.js, index.html, sw.js;
//        lessons-graduated.js NUEVO.
// v9.59: modularización fases 9 y 10 — placement-test.js (test de
//        colocación HSK, window.PL_DEBUG) y minimal-pairs.js (pares
//        mínimos, window.MPDebug) se separaron de app.js. Ambas ya
//        eran IIFEs autocontenidas. Toca app.js, index.html, sw.js;
//        placement-test.js y minimal-pairs.js NUEVOS.
// v9.60: modularización fase 11 — karaoke.js (resaltado de lectura al
//        ritmo del audio, const KARA) se separó de app.js. Se carga
//        antes de classics-reader.js/lessons-graduated.js, que lo
//        usan. Toca app.js, index.html, sw.js; karaoke.js NUEVO.
// v9.61: Práctica Diaria — daily-stories.js NUEVO: al elegir una situación
//        (Gimnasio, Subte, etc.) se muestra primero un diálogo coherente
//        (popup #daily-story-pop) y desde ahí "▶ Practicar frases sueltas"
//        sigue el flujo de siempre (setModule). Toca app.js (wiring de
//        #daily-menu), index.html, style.css, sw.js; daily-stories.js NUEVO.
const VERSION = 'v285'; // — ✍️ Frases de ejemplo: módulos nuevos Frases-HSK4 y Frases-HSK5 (frases-hsk45.js, generado por tools/build-frases.js), con 150 oraciones con hueco por nivel, una por palabra de HSK 4 o HSK 5 que sirve para escribir; se eligen en la hoja de módulos («✍️ Frases de ejemplo») y se practican en Repasar como las oraciones de Situaciones. Chino pendiente de revisión nativa. No cambian el SRS, checkAnswer ni la estrategia de caché. v284 — Lecciones graduadas sobre escuela y educación: 5 mini-dramas nuevos en lessons-extra.js (HSK 4: la reunión de padres y el trabajo en grupo; HSK 5: una clase abierta, el debate entre clases virtuales y presenciales y el discurso de graduación), cada uno con 10 preguntas y palabras clave; HSK 4 y HSK 5 quedan con 6 lecciones cada uno. Chino pendiente de revisión nativa. No cambian el SRS, checkAnswer ni la estrategia de caché. v283 — Lecturas tipo examen sobre escuela y educación: 8 textos nuevos (4 de HSK 4: beca, cuaderno de errores, primer discurso y aviso de un curso de verano; 4 de HSK 5: leer en voz alta, carta a una maestra, evaluar más allá de las notas y el primer año de una docente de chino), generados por tools/build-readings-examen.js con su control de nivel; HSK 4 pasa a 8 textos de examen y HSK 5 a 9. Chino pendiente de revisión nativa. No cambian el SRS, checkAnswer ni la estrategia de caché. v282 — Licencia (LICENSE-CONTENIDO.md): el alcance de CC BY-SA suma el contenido nuevo (bancos de HSK 2 a 5, conectores, redacción, data/exams/hsk1-5.json), las glosas en español de HSK 4 a 9 y de TOCFL corregidas a mano y los textos propios de las 47 frases largas de 🧩 Refranes (refranes-largas.js: literal, significado, ejemplos y temas; las frases mismas y los equivalentes en español quedan fuera, de dominio público); THIRD-PARTY-NOTICES.md suma una línea sobre las correcciones a mano de las glosas de HSK 1–3 que declara el manifiesto. THIRD-PARTY-NOTICES.md está en el PRECACHE: este bump lo hace llegar a las apps instaladas. No cambia ningún dato ni código. v281 — 🧩 Refranes: frases largas (谚语): 47 refranes de cinco caracteres o más en 6 temas, con ficha y práctica propias (módulo nuevo Clasicos-Refranes, refranes-largas.js, generado por tools/build-refranes.js); chino sin revisión nativa todavía. No cambian los chengyu, el SRS, checkAnswer ni la estrategia de caché. v280 — 🧩 Refranes: pestaña nueva en Aprender con los 60 chengyu (salen de Clásicos, que queda con 9 para practicar y 10 textos para leer) y lugar para las frases largas; el módulo sigue siendo Clasicos-Chengyu, así que el repaso no cambia. v279 — Diaria dentro de Lecciones: la pestaña 📚 Diaria se va y cada situación es una tarjeta «💬 Situación» en su nivel HSK aproximado (2 a 5); «Todas» queda en la hoja de módulos («Situaciones · todas»). No cambian los nombres de los módulos, el SRS, checkAnswer ni la estrategia de caché. v278 — Chengyu: tanda 2 (30 más, 60 en total: un chengyu básico al principio de cada tema, más fábulas como 守株待兔 y 刻舟求剑 con su origen); chino sin revisión nativa todavía. No cambian el SRS, checkAnswer ni la estrategia de caché. v277 — Práctica tipo examen de HSK 4 y HSK 5: banco escrito propio en exam-items.js (12 diálogos, 10 lecturas cortas, 15 oraciones para ordenar y 31 huecos por nivel, con 4 opciones; en HSK 5 la pregunta va en chino con «Ver en español») que se mezcla con el texto largo de cada tanda (3 escuchar + 3 diálogos + 2 lecturas + 3 ordenar + completar + texto = 20); chino sin revisión nativa todavía v276 — Glosas HSK 6–9: traducciones y pinyin corregidos en data-embedded.js (unas 857 palabras de HSK 6 a 9, más sus copias en TOCFL; glosas de otra acepción, verbos conjugados que pasan a infinitivo, pinyin como 率, 茅台, 拳头, 业, 一应俱全, 艘, 通缉, 锡, 幢; respuestas con barra se aceptan por partes y las barras sueltas al inicio se quitan) v275 — Glosas HSK 4–5 y textos viejos: corrección de traducciones y alternativas aceptadas en data-embedded.js (126 palabras: 77 de HSK 4 y 49 de HSK 5; glosas que no eran la acepción del nivel como 安 «Amperio», 曾 «Apellido Zeng», 根 «Radical (química)», 量 «Abbr. para 量词», 可 «Usado en 汗»; verbos conjugados como 安置 «Alojó», 倒闭 «Quebró», 下载 «Descargué», 涨 «Subió», que pasan a infinitivo; glosas con chino como 可怜, 主体, 设想; 受不了 decía «Aguantar» y pasa a «No aguantar»; alternativas en chino o de otra acepción fuera; cada parte de una glosa con «;» y la forma sin paréntesis aclaratorio se aceptan también como respuesta, porque la tarjeta de palabra pide coincidencia exacta); las mismas glosas compartidas en las listas TOCFL se corrigen igual (98 copias; 待 «dài», 处 «chǔ» y 应 «yìng» según su lectura). Pinyin: 大都 dàdōu, 尽可能 jǐn kěnéng, 差点儿 chàdiǎnr. Textos: voseo en el campo de respuesta («Escribí…»), el aviso de respuesta vacía, la grabación («tocá para cancelar») y la racha («Tocá para ver…»); la intro de Exámenes ya no manda a «Hoy»: la práctica tipo examen está en Practicar y el vocabulario de un examen se elige en Repasar. No cambian el SRS, checkAnswer ni la estrategia de caché. v274 — Oraciones HSK 2-3: HSK 2 gana práctica tipo examen propia (6 diálogos, 6 lecturas, 12 para ordenar, 41 para completar) y HSK 3 suma 32 oraciones para completar con 正在, 被, 跟…一样, 越来越, 除了, 为了 y 一…就 (exam-items.js, tools/check-oraciones-hsk.js); voseo en 6 frases de lecciones HSK 1-3. v273 — Pinyin: tono NEUTRO por palabra en pinyinFor (solo HSK; TOCFL sigue su lista): 谢谢 «xiè xie», 朋友 «péng you», 名字 «míng zi», 晚上 «wǎn shang», 时候 «shí hou», 多少 «duō shao», 对不起 «duì bu qǐ», 没关系, 意思, 清楚, 舒服, 麻烦, 消息… (PINYIN_NEUTROS, 89 palabras del vocabulario HSK 1-6 cuyo pinyin oficial difiere solo en el neutro; guardas «no seguida de» / «no precedida de» para 多少年, 多多少少, 马上边, 首先生, 晚上车, 老婆婆, 意想不到). Quedan afuera a propósito 地方, 大人, 爱人, 关上, 车上, 家里, 了不起, 打发. Medido sobre 27 583 cadenas de chino de la app: cambian 710, solo de tono. No cambian el SRS, checkAnswer, los colores de tono ni la estrategia de caché. v272 — Pinyin: 子 sufijo neutro («zi»: 虫子, 饺子, 肚子, 箱子, 孩子) y 收拾 («shōu shi» en HSK, «shōu shí» en TOCFL) dentro de pinyinFor; 孔子, 君子, 电子, 瓜子, 子女, 子弹 y el resto de la lista cerrada siguen «zǐ», y 老子 queda como estaba (ambiguo, va al docente). No cambian el SRS, checkAnswer ni la estrategia de caché. v271 — Glosas HSK 1–3: corrección de traducciones y alternativas aceptadas en data-embedded.js (≈70 palabras: 前年 'hace dos años', 外地 'otra ciudad', 把/被 como partículas, 尽量/千万 sin chino en la glosa, alternativas erróneas fuera como 前天 'pasado mañana', 筷子 'tenedores', 空调 'refrigerador'); las mismas glosas compartidas en las listas TOCFL se corrigen igual. Sin cambios de pinyin. v270 — Conectores (Redacción → 🔗 Conectores HSK 4–5): práctica de 关联词 para la prueba escrita. conectores-items.js (datos: window.CONECTORES, 35 conectores en 10 grupos y 51 oraciones con hueco y 4 opciones) y redaccion.js (tanda de 10 con lo fallado primero, ficha por grupos; progreso en ac_conectores_v1). v269 — Redacción (Practicar → ✍️ Redacción): sección nueva de escritura tipo examen para docentes de chino. redaccion-consignas.js (datos: window.REDACCION_LOTES, lote 1 con 8 consignas —简答题, 辨析题, 材料分析题, 论述题, 教案设计题, 活动设计题, 写作题—, estructuras y frases docentes; el chino queda 'pendiente' de revisión; se suman lotes agregando objetos al array) y redaccion.js (pantalla: lista de consignas, consigna con material, partes, largo en 字, minutos y conectores que se marcan ✓ al usarlos; reloj que cuenta para atrás con avisos a 5 minutos y al terminar; cuadro de texto con contador de 字 contra el largo pedido; «Copiar para corregir»; marcar como hecha; borradores en ac_redaccion_v1, que viaja con el respaldo y no borra «Borrar progreso»). Los dos van en el PRECACHE. La app no corrige ni pone nota. Tarjeta nueva en Practicar (solo en «aprendo chino»: app.js la oculta en cn-es como la práctica tipo examen) y capa red-pop registrada en nav.js (Atrás = ✕). Sin audio. El SRS, checkAnswer y la estrategia de caché no cambian. Pruebas: tests/redaccion.test.js y tools/check-redaccion.js (nuevas); entrenar y entrenar-grilla pasan de 5 a 6 tarjetas. v268: — Chengyu: los 30 chengyu se agrupan por TEMA en el lector (6 bloques: 🌿 la vida y el destino, 😮 sorpresas y emociones, 🤔 aprender y esforzarse, ⚠️ advertencias, 🗣️ hablar y opinar, 👀 describir personas y cosas; antes, 3 «tandas» de 10) y la lista de Clásicos dice «6 temas · 30 chengyu». Los títulos en chino de los temas son nuestros y están pendientes de revisión. No cambian los chengyu, el pinyin, las frases de ejemplo, las fichas ni las tarjetas de Repasar y del quiz (mismos ids, mismo orden). v267: — Chengyu: las glosas («significado») de 29 de los 30 chengyu se reescribieron con redacción propia (对牛弹琴 no cambia), las comillas del origen de 亦步亦趋 pasan a «…», y se actualizan las notas de procedencia de la lista de chengyu en THIRD-PARTY-NOTICES.md. No cambian los chengyu, el pinyin, las frases de ejemplo ni las respuestas de la práctica. v266: Cabecera de classics.js (solo un comentario): ya no dice «autoría propia» para las traducciones al español de los clásicos, dice «procedencia a confirmar». No cambia ningún dato ni comportamiento. v265: Créditos y avisos de terceros: archivo nuevo THIRD-PARTY-NOTICES.md (en el PRECACHE: abre sin conexión) con los avisos de nar-ran/hsk-vocab-es (glosas en español de HSK 1–3, MIT, texto completo), de CC-CEDICT (CC-BY-SA 4.0, tal como lo declara la cabecera de dict-mini.js) y de las librerías incluidas (según la cabecera de cada archivo); y un renglón de créditos en el pie de Ajustes, en español y en chino, con enlace al archivo (index.html, UI_STRINGS de app.js: creditsLine/creditsLink, style.css). No cambia ningún dato ni dict-mini.js ni data-embedded.js. v264: Rótulos de la barra inferior: Hoy pasa a «Repasar» (复习), Entrenar a «Practicar» (练习) y Yo a «Ajustes» (设置) con ⚙️ en lugar de 🙂; Aprender no cambia. Solo texto e ícono: los id (nav-hoy, view-hoy…), los data-view y la clave ac_view_v1 son los mismos. Avisos «▶ Ir a Repasar» / «再点 ▶ 去“复习”» (antes «Practicar en Hoy» / «去“今天”练习»); subtítulo de Ajustes «Ajustes, progreso y palabras guardadas.»; la guía (es, zh simplificado y zh tradicional) y la intro de 成语 («huecos en Repasar») siguen los nombres nuevos; el h2 oculto de la vista Repasar ahora sigue el idioma. Diccionarios de app.js, index.html, onboarding.js, personal-lessons.js y el generador de 成语 (classics-chengyu.js regenerado: solo cambia la línea de la intro). v263: Pinyin (pinyin-familias.js, pinyinFor: el Lector, las lecciones, la práctica tipo examen y «Pronunciación libre»): una capa de CONTEXTO para las partículas. 地 adverbial («慢慢地走») y 得 de complemento («说得对», «美得沉鱼落雁») salían «dì» / «dé» y ahora salen «de»; 著 en tradicional («拿著», «著急», «著手») salía «zhù» y ahora «zhe» / «zháo» / «zhuó»; 一针见血 sale «xiě»; 非得 / 总得 «děi»; 舍不得, 怪不得, 恨不得, 看得出 y 受得了 neutras. Por defecto + excepciones (listas estáticas de palabras con «dì» / «dé» / «zhù») porque pinyinFor recibe texto libre: 这块地, 一片地, 地 al final, 不得不, 得到, 取得, 难得, 心得, 得意, 得罪, 得分, 了不得, 不得已, 适得其反, 我得了病, 著名, 著作 NO cambian. Medido sobre 28 145 cadenas de chino de la app: cambian 200. 成语 ya no lleva correcciones manuales (ej_py_corr / py_corr; tabla de correcciones declaradas VACÍA, mecanismo conservado) y los datos de classics-chengyu.js no cambian. Sin tocar: app.js (los colores de tono de Hoy siguen con pinyinPro directo: rama aparte, 127 de 670 oraciones), el SRS, checkAnswer, el audio y la estrategia de caché. Pruebas nuevas: tests/pinyin-particulas.test.js y tests/pinyin-particulas-mutaciones.test.js (13 mutaciones); la sección d de pinyin-correcciones ajustada. v262: Clásicos · 成语 Chengyu: correcciones posteriores al merge de la tanda 3 (#172). Frase 25 (沉鱼落雁): el pinyin de «美得» sale «měi de» (antes «měi dé»; ej_py_corr, 得 «dé»→«de» en la tabla de correcciones declaradas; pinyinFor no se toca). Frase 26 (星火燎原): frase nueva «这个小小的环保活动后来星火燎原，传遍了全国。» con su traducción y alternativas. Origen de 亦步亦趋: «Yan Hui le dice a Confucio…». Solo cambian classics-chengyu.js (GENERADO por tools/build-chengyu.js desde tools/chengyu/fuente.json), su hoja, el validador y su prueba, y docs/pendientes-app.md (得 de complemento); sube VERSION para que los dispositivos con la app instalada reciban el contenido nuevo (la v261 ya lo sirvió con el pinyin anterior). classics-reader.js, app.js, el SRS, checkAnswer y la estrategia de caché no cambian. v261: Clásicos · 成语 Chengyu, tanda 3 (10 chengyu «con imagen o historia»: 塞翁失马, 对牛弹琴, 缘木求鱼, 囫囵吞枣, 沉鱼落雁, 星火燎原, 亦步亦趋, 雪上加霜, 一针见血, 狼吞虎咽) y con ella la lista aprobada de 30 completa: tercer bloque «第三组 · Tanda 3» del lector (30 fichas) y 30 tarjetas de práctica en Hoy (ids chengyu_21 a chengyu_30; los de las tandas 1 y 2 no cambian). Pinyin: 一针见血 se muestra «xiě» (py_corr) y su frase también; la frase de 狼吞虎咽 lleva 地 adverbial «de» (ej_py_corr); pinyinFor no se toca. La ficha trae origen solo donde se pudo dar con seguridad (囫囵吞枣, 雪上加霜, 一针见血 y 狼吞虎咽 no lo traen); la hoja suma «Origen: a confirmar». Retoques de español de la tanda 2 (frases 12 y 20). Solo cambian classics-chengyu.js (GENERADO por tools/build-chengyu.js desde tools/chengyu/fuente.json) y su validador/prueba; classics-reader.js, app.js, el SRS, checkAnswer y la estrategia de caché no cambian. Todo el chino sigue 'pendiente' (docs/revision-chengyu.md). v260: Clásicos · 成语 Chengyu, tanda 2 (10 chengyu más: 力不从心, 迫不及待, 轻而易举, 全心全意, 如愿以偿, 理直气壮, 小心翼翼, 顺其自然, 依依不舍, 与众不同): segundo bloque «第二组 · Tanda 2» del lector (20 fichas en total) y 20 tarjetas de práctica en Hoy (ids chengyu_11 a chengyu_20; los de la tanda 1 no cambian). 5 frases nuevas con 地 adverbial llevan ej_py_corr (pinyin «de», declarado en la hoja; pinyinFor no se toca). Tanda 1, frase 04: alternativas_es «no hay que exagerar» y «es una exageración» (encajan en la frase). Solo cambian classics-chengyu.js (GENERADO por tools/build-chengyu.js desde tools/chengyu/fuente.json) y su validador/prueba; classics-reader.js, app.js, el SRS, checkAnswer y la estrategia de caché no cambian. Todo el chino sigue 'pendiente' (docs/revision-chengyu.md). v259: Clásicos: módulo nuevo «成语 Chengyu» (tanda 1: 10 chengyu de 4 caracteres) en Aprender → 📜 Clásicos, con lector (una ficha por chengyu: nivel o «nivel aproximado», literal, significado, origen y equivalente si hay, y un ejemplo con 🔊) y práctica de huecos en Hoy (en chino el hueco es el chengyu entero; en español, el fragmento que lo traduce, con alternativas). classics-chengyu.js (GENERADO por tools/build-chengyu.js desde tools/chengyu/fuente.json; validado por tools/check-chengyu.js) va en el PRECACHE y se carga entre data-embedded.js y app.js; classics-reader.js solo dibuja la ficha de los clásicos que traen window.CLASSIC_FICHA (los otros 10 no cambian); app.js suma el módulo a MODULE_LABELS, CLASSICS_MODULES y CLASSICS_INFO (sin ruta nueva en DATA_SOURCES). Todo el chino queda 'pendiente' (docs/revision-chengyu.md). Pruebas: tools/check-chengyu.js y tests/clasico-chengyu.test.js (nuevas); clasico-datong (10→11 tarjetas) y hoja-modulos (9→10) actualizadas. El SRS, checkAnswer y la estrategia de caché no cambian. v258: Muestra de voz (audio-tts.js, botones 🇨🇳/🇦🇷 de Yo → Ajustes): un solo audio a la vez. Al SONAR, la muestra corta el audio compartido (stopGlobalAudio) y el Lector (stopReader, solo si el Lector no está en idle: sin un speechSynthesis.cancel() global de más); antes sonaba ENCIMA del Lector y del 🔊 de Hoy, y con la voz del sistema el cancel() global hacía AVANZAR al Lector al trozo siguiente (a la vez que la muestra). El audio del servidor (A04) guarda su Audio: un toque nuevo pausa y libera la muestra anterior (y cancela su voz del sistema propia), y el token descarta la respuesta tardía (tres toques seguidos dejaban tres muestras). La voz del sistema (A03) conserva su cancel() global. Límite conocido: un módulo que arranca mientras suena la muestra (~2 s) no la corta, y la Diaria sigue superponiéndose (stopAllAudio()). stopGlobalAudio, app.js, el SRS, checkAnswer y la estrategia de caché no cambian. Prueba nueva: tests/muestra-un-solo-audio.test.js. v257: Pronunciación libre (free-talk.js): ▶ de una burbuja se ignora MIENTRAS SE GRABA (estado recording): antes arrancaba la reproducción —y cortaba el audio compartido y el Lector— con el micrófono abierto. Los ▶ quedan con aria-disabled="true" (sin cambiar el icono); con el permiso del modelo (asking) y transcribiendo (processing) ▶ sigue andando. Solo audio: app.js, el algoritmo del SRS, checkAnswer y la estrategia de caché no cambian. Prueba nueva: tests/freetalk-play-grabando.test.js. v256: Pinyin (pinyin-familias.js), corrección a v255: 定为 sale de la tabla de palabras (una guarda por prefijo no distinguía «por, para» de «como»: 一定為你 / 決定為你 / 肯定為你 son «wèi»; 被定為 / 認定為 son «wéi»), así que 定為 queda como pinyin-pro («wèi» siempre) y se anota para el docente; la tabla pierde también la guarda «no precedida de» (ninguna entrada la usa). 髮 en TOCFL «fǎ» y en HSK «fà» queda anotado como pendiente de confirmar con el docente. Solo dentro de pinyinFor. app.js, el SRS, checkAnswer y la estrategia de caché no cambian. v255: Pinyin (pinyin-familias.js, pinyinFor: el Lector, las lecciones, la práctica tipo examen y «Pronunciación libre»): correcciones de lecturas que pinyin-pro leía mal, medidas sobre los datos de la app. Por CARÁCTER sobre el tradicional: 髮 → fà, 臟 → zàng, 幹 → gàn (sin pisar una sílaba neutra: 頭髮 sigue «tóu fa»). Por PALABRA con clave simplificada (cubre simplificado y tradicional): 理发 心脏 肝脏 说干就干 干嘛 干吗 变为 列为 视为 定为 尤为 身为 还款 载体 卷入 钻空子; las seis con 为 no se aplican si sigue «什么» o «了» (不確定為什麼 = wèishénme, 決定為了你留下 = wèile) y 定为 tampoco si lo precede 一 / 决 / 肯 / 确 (一定為你, 決定為她: wèi); 髮 sigue la convención de la familia (HSK «fà», TOCFL «fǎ»); y se salta si el texto original tiene 乾 (乾嗎). La familia TOCFL manda sobre la tabla nueva. Solo dentro de pinyinFor: pinyinPro y sus otros llamadores (app.js, dict.js, VoiceRecorder…) no cambian. Fuera a propósito: 為人 有為 為師 轉動 盡可能 處在. app.js, el SRS, checkAnswer y la estrategia de caché no cambian. Prueba nueva: tests/pinyin-correcciones.test.js. v254: Clásicos (classics-reader.js), lecciones (lessons-graduated.js) y práctica tipo examen (exam-practice.js): un solo audio a la vez: el 🔊 de un Clásico, el 🔊 por línea de una lección y ▶ de la práctica tipo examen cortan al Lector (stopReader: su audio del servidor y su voz del sistema) al arrancar; antes lo dejaban sonando encima (siempre con su audio; con su voz del sistema cuando el audio del módulo venía del servidor). No se corta nada más y el flujo propio (2.º toque pausa, 3.º reanuda) no cambia. Solo audio: app.js, el algoritmo del SRS, checkAnswer y la estrategia de caché no cambian. La matriz (docs/matriz-de-audio.md) y su validador pasan esos tres archivos a stopReader = sí. Prueba nueva: tests/un-solo-audio-clasicos-lecciones-examen.test.js. v253: Pronunciación libre (free-talk.js): el pinyin de las burbujas usa pinyinFor(texto, 'hsk') (pinyin-familias.js, el mismo mecanismo que el Lector y las lecciones) en vez de pinyin-pro directo: el motor de voz transcribe en tradicional y pinyin-pro lo leía carácter por carácter (什麼 → «shén mó», 還是 → «huán shì», 長大 → «cháng dà», 銀行 → «yín xíng», 睡覺 → «shuì jué»); ahora «shén me», «hái shì», «zhǎng dà», «yín háng», «shuì jiào». Con pinyin-pro de respaldo si falta pinyinFor o falla. La convención de espacios (una sílaba por carácter) no cambia. Solo pinyin: app.js, el SRS, checkAnswer, el audio y la estrategia de caché no cambian. Prueba nueva: tests/pinyin-libre.test.js. v252: Diaria (daily-stories.js) y Pronunciación libre (free-talk.js): un solo audio a la vez: cerrar la escena de la Diaria (✕, Escape, «Practicar», Atrás) corta SU voz del sistema, y solo la propia (nunca un speechSynthesis.cancel() global si la voz activa es de otro módulo: el cancel() es global y haría avanzar al Lector, «Escuchar todo» o el Podcast); ▶ de una burbuja de Pronunciación libre corta el audio compartido y el Lector; cerrar el popup (✕, Escape, clic afuera, Atrás), «Borrar historial» y reabrirlo pausan la burbuja (antes seguía sonando); y empezar a grabar corta la burbuja, el audio compartido y el Lector (antes seguían sonando con el micrófono abierto). Solo audio: app.js, el algoritmo del SRS, checkAnswer y la estrategia de caché no cambian. La matriz (docs/matriz-de-audio.md) suma la regla y la columna «Corte externo», que tools/check-audio-matriz.js aplica fila por fila. Prueba nueva: tests/un-solo-audio-diaria-freetalk.test.js. v251: Grabar y evaluar la pronunciación (VoiceRecorder.js): un solo audio a la vez: ▶ mi grabación y ▶ referencia se pausan entre sí y cortan el audio compartido y el Lector (stopGlobalAudio / stopReader); cambiar de oración (setTarget) pausa mi grabación (antes solo le quitaba el src y seguía sonando); y empezar a grabar corta los dos reproductores, el audio compartido y el Lector, con el motor local y con el camino legado (antes todo eso seguía sonando con el micrófono abierto). El flujo propio de grabar, evaluar y comparar no cambia (estados, token de evaluación, cancelación). Solo audio: app.js, el algoritmo del SRS, checkAnswer y la estrategia de caché no cambian. Prueba nueva: tests/un-solo-audio-voicerecorder.test.js. v250:  Repaso (srs.js): un solo audio de la tarjeta a la vez: srsSpeak guarda el Audio y la utterance propios y un token; pedir 🔊 dos veces ya no suena doble, y calificar, cerrar (✕, Escape, clic afuera, Atrás) o cambiar de vista corta el audio, incluso una respuesta del TTS que llega tarde; el corte solo llama a speechSynthesis.cancel() cuando el Repaso tiene su propia utterance activa (cancel() es global: uno de más haría avanzar al Lector, «Escuchar todo» y el Podcast); srsSpeak sigue llamando a stopReader() y al cancel() previo a hablar, como antes. Solo audio: el algoritmo del SRS, checkAnswer y la estrategia de caché no cambian. Prueba nueva: tests/un-solo-audio-srs.test.js. v249:  «Escribir a mano» (Entrenar) dibuja y traza cada palabra con la escritura de su familia, igual que el Repaso: las tarjetas de TOCFL con la de TOCFL (tradicional por defecto) y el resto con la de «HSK y el resto»; al tocar una fila el quiz de trazos recibe la forma que se ve (antes siempre el simplificado, aunque la fila dijera 謝謝). trazos.js (wrWordFor, data-zh) y srs.js (acSrsDueWords suma el campo m: mismas tarjetas, mismo orden). checkAnswer, el algoritmo del SRS y la estrategia de caché no cambian. Prueba nueva: tests/escribir-a-mano-escritura.test.js. v248: Enter durante una composición del IME (pinyin, zhuyin…) ya no envía la respuesta ni guarda la oración propia: guarda isComposing / keyCode 229 en el listener de #answer-input (app.js) y en el de «Tu propia oración» (srs.js:979), la misma de prodCheck/recallCheck. checkAnswer, el algoritmo del SRS y la estrategia de caché no cambian. Prueba nueva: tests/enter-ime.test.js. v247: Reintentos del aviso del modo sin conexión (solo sw-aviso.js): el evento «online» reintenta como mucho 3 veces por sesión (sin contar el botón ni el reintento al abrir) y cada pedido tiene un tiempo máximo de 15 s con finally para soltar la guarda (un pedido colgado ya no deja el botón en «Descargando…»). La estrategia de caché no cambia. Pruebas: casos S y T de tests/sw-aviso-version.test.js. v246: Aviso de versión nueva y estado del modo sin conexión: install guarda en un caché propio (huayu-diario-estado-v1, que activate no borra y ningún pedido de la app usa) qué archivos del PRECACHE fallaron; la página (sw-aviso.js, nuevo, en el PRECACHE) avisa con un cartel «Hay una versión nueva · Actualizar» (recarga SOLO al tocar; la 1.ª instalación no avisa; sin conexión e incompleta no se ofrece) y muestra el estado en Yo → Ajustes → «Modo sin conexión» (aviso visible solo sin conexión, una vez por sesión; reintento al abrir con conexión). Textos en español y chino (el chino, pendiente de revisión). La estrategia de caché, skipWaiting/claim y el respaldo por nombre de archivo no cambian. Prueba nueva: tests/sw-aviso-version.test.js. v245: «Borrar progreso» conserva la meta diaria (5/10/20): es preferencia y vive dentro de ac_session_v1, que se reescribe con 0 hechas y la misma meta (esto corrige lo dicho en v244, donde la meta volvía a 10). v244: Pequeños arreglos (app.js, stats.js): la planilla de escritura carga los caracteres en la escritura de la familia (TOCFL → tradicional) y su etiqueta «Usar módulo» sigue al módulo; con colores de tono la oración se escapa antes de armar el HTML; «Borrar progreso» borra también la sesión del día (ac_session_v1) y la racha (ac_stats_v1) y refresca anillo y cabecera sin recargar (HuayuStats.reset; la meta vuelve a 10); el contador de la hoja A4 se actualiza con Radical y Pronunciación. SRS, checkAnswer y la estrategia de caché no cambian. Pruebas nuevas: hoja-escritura-modulo, oracion-tonos-escape, reset-progreso, hoja-contador-ajustes. v243: Foco: el halo blanco del anillo de modo claro ya no se aplica a los campos de texto (input/textarea/select), que conservan su borde y su brillo propios. v242: Accesibilidad (solo style.css): anillo de foco visible en claro (trazo azul noche + halo blanco; antes blanco sobre tarjeta blanca = 1,00:1) y opaco en papel; pestaña activa de Aprender legible en oscuro (#93c5fd sobre #2f3a4e, 6,34:1; antes 2,21:1); la píldora «Sin conexión» queda sobre la barra inferior (bottom: calc(68px + zona segura)) en vez de taparla. La estrategia de caché no cambia. Prueba nueva: tests/css-accesibilidad.test.js. v241: Velocidad 0.5 (pedido de alumnos): el ciclo del botón ⚡ pasa a 1 → 0.85 → 0.7 → 0.5 → 1 (SPEED_STEPS = [1, 0.85, 0.7, 0.5], default 0.85; etiqueta «🐌 0.5x» en SPEED_LABELS); en audio-tts.js solo cambian esas dos constantes y el comentario del ciclo. El servidor (api/tts.py e index.py: speed 0.5 = «-50%», el mínimo del clamp 0.5–1.5), la lógica del SW (la clave ya lleva la velocidad), el karaoke, «Escuchar todo», el SRS y checkAnswer no cambian. Pruebas: velocidad-05 y velocidad-05-mutaciones (nuevas), ajustes-velocidad al ciclo nuevo, oro de «Escuchar todo» (solo las 4 líneas speed=0.7 → 0.85 del escenario «velocidad»). v240: Zhuyin: la tabla pinyin→zhuyin de app.js (pzPinyinToZhuyin) convertía «you» y «yo» en «ㄧ» (el pinyin pasaba a «iou»/«io», sin fila en la tabla; 有, 又, 右, 哟…); ahora «you» = ㄧㄡ y «yo» = ㄧㄛ, y el resto de las y-/w- no cambia (tabla literal en tests/zhuyin-conversor.test.js). tools/check-familia.js suma la ida y vuelta zhuyin→pinyin con una tabla independiente (la de tools/clasico-datong). Los datos de familia y de Datong no cambian (ninguna pieza tiene «you»/«yo»; el zhuyin de Datong sale del PDF); solo cambian los textos de dos hojas de revisión. El servidor de voz, el SRS y checkAnswer no cambian. v239: 禮運大同篇: correcciones de la consulta a la docente del instituto (2026-11-19): 謀 = ㄇㄡˊ (móu); marca de cambio de tono en 使 y 有 (no en 老) en 使老有所終; coma después de 也 en 貨惡其棄於地也 y 力惡其不出於身也; 於 se mantiene en simplificado; título «Texto de la Gran Armonía» con la línea «Del capítulo Liyun (禮運) del Libro de los Ritos (禮記)» (classics-reader.js la muestra en el lector y en la tarjeta, solo si el clásico la trae). Las demás marcas (壯有所用, 幼有所長, 皆有所養, 男有分女有歸) siguen la fuente (PDF). Datos regenerados con tools/build-datong.js; todo 'pendiente'. v238: Clásico nuevo: 禮運大同篇 («Capítulo de la Gran Armonía», nivel aproximado avanzado), solo en la lista de Clásicos (sin práctica ni menú de Hoy). classics-datong.js lo genera tools/build-datong.js desde la transcripción del PDF «Presentación con traducción» (tools/clasico-datong/fuente.json; el PDF no está en el repo): zhuyin del PDF sobre cada carácter, pinyin DERIVADO de ese zhuyin (nunca pinyin-pro), traducción literal con sus erratas anotadas en docs/revision-datong.md, marcas de cambio de tono 3.º→2.º; arranca en tradicional salvo elección explícita de escritura. classics-reader.js: solo para clásicos con window.CLASSIC_ZY (zhuyin vertical, botón ㄅ, sin fichas, karaoke ni práctica); los otros 9 no cambian. Todo 'pendiente'. audio-tts.js, el servidor de voz, el SRS y checkAnswer no cambian. v237: Lecciones de familia (fichas, TOCFL nivel aproximado; material del Instituto Guó Fēng, permiso de uso confirmado): lessons-familia.js (datos generados por tools/build-familia.js desde tools/lecciones-familia/fuente-guofeng.json) y familia-ui.js (visor con las piezas de LQ_UI: el mismo 🔊 por línea, pinyin o zhuyin de la fuente, español a la vista); lessons-graduated.js lista las fichas del nivel TOCFL elegido en #fam-list (fuera de GRADED_LESSONS: no entran en la práctica, el SRS ni «Escuchar todo»). Todo el chino y el zhuyin quedan 'pendiente'. audio-tts.js, el servidor de voz, las máquinas de estado, el SRS y checkAnswer no cambian. v236: Podcast con la voz del sistema (podcast.js): cuando el servidor o el audio fallan, la lección se lee POR FRASES (≤150 caracteres, como el Lector) con la voz elegida por sysVoiceFor, con vigilancia de arranque (~5 s: si la frase no empieza se da por muda) y distinguiendo canceled/interrupted (los provoca la app) de los demás errores (onerror ya no cuenta como «terminó»). Si no suena NADA ya no se pasa a «Listo»: nuevo estado «⚠️ No pude reproducir el audio — tocá ▶️ para reintentar» con el botón ▶️ habilitado (también sin voz del sistema, que antes quedaba en «Tocá ▶️ para empezar»; y un audio del servidor que no se decodifica cae a la voz del sistema en vez de «Listo» mudo). Con la voz del sistema el avance es por frase («Frase 2 / 5») y ⏸ corta la frase en curso: ▶️ la retoma DESDE SU INICIO. api/, los topes del servidor y fetchTTS no cambian. v235: Podcast (podcast.js): su estado (idle | loading | playing | paused | done) pasa a una máquina con tabla de transiciones (state-machine.js, ya cargado antes; docs/maquinas-de-estado.md); el comportamiento no cambia (oro por orden de eventos); si state-machine.js no carga, suena igual sin validar. Se corrige R10b: un toque en ▶️ MIENTRAS carga ya no lanza un segundo pedido de la lección entera; durante la carga el botón dice «⏳» (antes ▶️), está inerte (aria-disabled) y su aria-label dice «Preparando el audio» (antes «Reproducir»). R10a y R10c (real y emulado) quedan declarados «conocida», sin arreglar. v234: Muestra de voz (botones 🇨🇳👩/🇦🇷👩): si el servidor falla, la muestra cae a la voz del sistema (antes solo salía el aviso rojo y no sonaba nada); el aviso sale solo si de verdad se cae por una caída del servidor (misma regla que el Lector); 413/429 y un 200 sin audio caen a la voz del sistema sin aviso. fetchTTS y los demás llamadores no cambian. v233: Lecturas v1: HSK 3 queda 'revisado' (lo revisó el docente, sin hablante nativo) y la constancia pasa a docs/revision-lecturas-v1.md; solo comentario y documentación, nada visible cambia. v232: Lectura HSK 5 «¿Los sonidos afectan la atención?» (rx-h5-ruido): pasa a revision 'revisado' (el chino lo revisó el docente; sin confirmación de hablante nativo; NO 'nativo'). Solo datos y hoja de revisión, regenerados con tools/build-readings-examen.js; nada visible cambia para el alumno. v231: Lector (reader.js): su estado (reproducción, espera, motor de voz) pasa a tres máquinas con tabla de transiciones (state-machine.js, ahora cargado antes que reader.js; docs/maquinas-de-estado.md); si state-machine.js no carga, suena igual sin validar. Se corrigen R2 (pausar MIENTRAS carga un trozo ya no deja sonar —ni hablar ni avisar— hasta el «Continuar») y R2b («Continuar» antes de que llegue el trozo ya no repite el anterior: el botón vuelve a «⏳ ...» hasta que llega; y en pausa el botón no pasa a «⏳ ...» al terminar un trozo). v230: «Escuchar todo»: su estado (reproducción, espera, circuito) pasa a tres máquinas con tabla de transiciones (state-machine.js compartido, docs/maquinas-de-estado.md; si no carga, suena igual sin validar) y se corrige R5: una pausa justo al arrancar un audio ya no lo manda a la voz del sistema (esperaba en pausa y la voz sonaba igual); ahora espera el «Seguir» y retoma el mismo audio. v229: Hover táctil: las 88 reglas :hover de style.css y las 3 de los CSS inyectados (stats.js, onboarding.js) van dentro de @media (hover: hover); en el celular un toque ya no deja el estilo «pegado» (en escritorio con mouse, idéntico). Los :focus y :focus-visible no se tocan. v228: Audio global: stopGlobalAudio() invalida un playAudio EN VUELO (su respuesta tardía ya no suena ni cae a la voz del sistema: «audio sonando tras cerrar») y restaura el botón 🔊 que esperaba o sonaba (antes quedaba «…» y deshabilitado tras cortar con el audio sonando). v227: Lector: el aviso rojo «Servidor de voz no disponible» ya no sale ante un pedido caído que el reintento resuelve; sale solo cuando de verdad se lee con la voz del sistema (y no por 413/429 ni por una respuesta sin audio, como antes). Los demás llamadores de fetchTTS no cambian. v226: Racha: el modal de estadísticas dice «1 día seguido» (singular) cuando la racha es 1; 0 y 2 o más siguen en plural; el chino no cambia (天 no tiene plural). v225: rx-h5-ruido: sobrantes del banco 分散 y 上升 (en lugar de 提高 y 价格), parecida 2 con oración nueva, opciones de las preguntas 1 y 3 de largo parejo y español de P2 y P3 más natural. v224: Ajustes a «¿Los sonidos afectan la atención?» (rx-h5-ruido): P2 aclara que las preguntas eran las mismas en los tres ambientes (simples y complejas); P3 habla del número de aciertos y no de eficiencia; la inferencia aplica la regla a casos nuevos (examen difícil / ordenar el cuarto); suma un verdadero/falso. v223: V/F con la afirmación en chino (opciones fijas 对/错) en el generador, el validador y las pantallas; el validador exige preguntas en chino todas o ninguna. v222: Lectura HSK 5 «¿Los sonidos afectan la atención?» (rx-h5-ruido, expositivo, revisión pendiente) en Exámenes y en la práctica de Entrenar (HSK 5: 5 textos); preguntas en chino con «Ver en español» también para los textos v2 que las traigan (los 4 HSK 5 v1 no cambian); nota visible del texto. v221: soporte de qZh/optsZh, inferencia y nota en el generador, el validador y las pantallas. v220: Repaso (SRS): cada tarjeta se dibuja en la escritura de su familia (TOCFL: la elegida o tradicional; el resto como siempre), derivada de la etiqueta del módulo al dibujar; sin tocar altas, cajas, intervalos ni la validación de lo tecleado (scriptForCard/cardFamily en app.js, ckFor en srs.js). v219: Práctica tipo examen (Entrenar): nivel HSK 4 con los textos de examen del esquema v2 (readings-examen.js vía LECTURAS), sin «Ordenar» ni «Diálogo»; V/F con opciones fijas; el de estudio queda fuera. v218: Glosario de las 8 lecciones TOCFL A2–C1 con palabras clave elegidas (keywords en lessons-tocfl.js, ya no automático), pinyin por escritura (py simplificado / pyT tradicional; si falta, se genera) y validador tools/check-keywords.js; glosas de 客气 (HSK 1 y 3) y de 都市更新 sin caracteres chinos. v217: Voz masculina de Taiwán (tw-m) no disponible por ahora: el cliente pide la continental (VOCES_NO_DISPONIBLES en audio-tts.js, temporal) con un aviso breve una vez por sesión; el servidor da a tw-m un solo intento antes del respaldo. v216: «Escuchar todo»: se resalta solo la línea que suena (sin karaoke por palabra, sin bucle de animación ni detección de silencios, con la voz del servidor y con la del sistema); el 🔊 por línea no cambia. v215: Voz alternativa de Taiwán: el SW no guarda respuestas con X-TTS-Fallback ni con Cache-Control: no-store; «Escuchar todo» ya no reintenta ante un 502 (solo un 503 «busy», con Retry-After); warnStaleVoice ignora la voz alternativa. v214: «Escuchar todo»: un evento tardío de la voz del sistema ya cancelada (Atrás) no vuelve a marcar una línea, y con la última línea fallida no se precarga la siguiente. v213: Lección «El colectivo a Palermo» (pista Argentina): «puedes» pasa a «podés» (voseo). v212: Caché de audios del service worker: tope de 80 a 300 entradas (TTS_MAX_ENTRIES; ~8 MB). v211: «Escuchar todo» sin sobrecargar el servidor: precarga de 1 línea, un solo reintento, sin POST tras un GET que falló, corte de circuito (2 líneas seguidas fallidas → voz del sistema con aviso), marca de línea que avanza con el fin real del audio y voz del sistema sin karaoke; el aviso rojo de voz ya no menciona api/tts.py. v210: «Escuchar todo» en las lecciones de aprendo chino (lessons-listen.js: precarga N+1/N+2, un solo audio, 429 con pausa de precarga). v209: Lecturas: práctica encadenada (comprensión → banco de palabras → palabras parecidas) con resumen por parte y sin total. v208: Lecturas: fuente única (readings-unify.js), lista en Exámenes con sección «Lecturas de estudio», «Leer» con glosario y asteriscos, comprensión con V/F en v2, botones Practicar/Leer apilados. v207: Lecturas v2: «Armar dumplings en Año Nuevo» pasa a revision 'revisado' (el chino lo revisó el docente; sin confirmación de hablante nativo). v206: Lecturas v2: texto «Armar dumplings en Año Nuevo» ajustado (大年三十 declarado fuera de nivel, sobrantes 节目/礼物, parecidas con oración nueva, glosario con 顺利, pregunta 2 reescrita). v205: revisión de HSK 4 (español, nivel por palabras con la lista HSK 3.0, «貼春聯» pasa a estudio, revision pendiente/revisado/nativo, texto nuevo «Envolver dumplings en Año Nuevo»). v204: Lecturas tipo examen, esquema v2 (solo datos): readings-examen.js con 4 textos HSK 4 + generador/validador. v203: Niños: la nena nueva se llama Ruei (antes Tian) y Mati llega a la merienda. v202: Niños: tanda 4 con Ruei y Mati (¡Compartimos!, ¡Mati, a correr!, Jugamos a las escondidas). v201: Lecciones DELE: un solo menú de nivel con conteos, pastilla de país con la bandera de la variante (campo variant) y nivel «DELE A1» sin bandera. v200: Niños: tanda 3 (Simón dice, ¡A comer!, ¿Qué día es hoy?). v199: Lecciones: fila Niños/DELE, chips compactos con conteo, marca de pista y sub-filtro de franja en Niños. v198: FIX práctica de los clásicos: cqOptions usaba `mod` (inexistente) en vez de CR.mod al buscar distractores en otros clásicos. v197: FIX audio de las lecciones (Niños, Escolares, Argentina): speakEs usaba `data` fuera de su bloque y lanzaba ReferenceError cuando el servidor respondía bien (desde v9.40). v196: «Sonidos del español» para Niños (ninos-sonidos.js). v195: lecciones de Niños ordenadas por unidad. v194: tanda 2 de Niños (cumple, kiosco, ropa y tiempo). v193: 3 lecciones nuevas de Niños (familia, colores y números, mascotas). v192: pista «Niños» (lessons-ninos.js + ninos-ui.js) en Aprender → Lecciones (aprendo español). v191: lecturas TOCFL B1

// v9.36: (1) v10 UX integrada — rediseño completo: nav inferior de 4
//       vistas (Hoy / Aprender / Entrenar / Yo), header reducido con
//       racha en vivo, vista Yo con ajustes/respaldo/instalar, tabs de
//       contenido, skip-link de accesibilidad y “Saltar guía” en el
//       onboarding (targets táctiles de 44px). Base entregada por el
//       usuario y validada contra el estado v9.34 (la zona de
//       planillas/manuscrito quedó intacta). (2) FIXES v9.35
//       re-aplicados sobre esa base: sensibilidad del reconocimiento
//       a mano (leniency 2 + trazos en dirección inversa + pista al
//       2.º error en respuestas; leniency 1.6 en la práctica v7.16) y
//       planillas (PDF página por página seguro en iOS con cruces
//       guía visibles, sin filas casi vacías con fórmula compartida
//       contador=hoja, ancho fijo de celdas). Toca app.js, style.css,
//       onboarding.js, index.html.

// v9.13: dict-mini.js cobertura TOTAL (+1948 glosas de práctica diaria: 到/看/打/请/
//        吃/做… y 2736 chars del corpus completo → 0 sin glosa; polifónicos a mano)
//        + slogan v9.13 "Vive el idioma, una frase al día - 日常華語".
// v9.12: dict-mini.js ampliado (+742 glosas de clásicos/lecciones; 電=electricidad;
//        讀/道/孝 sin "No tengo la traducción") + desglose por carácter usa el
//        diccionario como respaldo. app.js: lookupVocab capa 'chars' con dict-mini.
// v9.11: audio según dirección; play/pausa con ícono en lecciones/clásicos; panel
//        de oración sin audio (solo botón parlante).
const SHELL_CACHE = `huayu-diario-shell-${VERSION}`;
const TTS_CACHE = 'chino-es-tts-v2';     // v2: descarta audios femeninos viejos guardados para ar-m/tw-m
const ESTADO_CACHE = 'huayu-diario-estado-v1'; // estado PROPIO del SW (qué archivos del precache faltaron). NUNCA responde pedidos y activate no lo borra
const ESTADO_URL = '/__estado__/precache';     // clave sintética: la app no pide esta ruta (solo se lee con caches.open desde la página)
const MODEL_CACHE = 'chino-es-models-v1'; // v7.7: modelos IA — NUNCA se borra
const DATA_CACHE = 'chino-es-hanzi-v1';  // v7.13: datos de trazos Hanzi Writer — NUNCA se borra
const TTS_MAX_ENTRIES = 300;   // medido: 14-28 kB por audio (promedio 20 kB; el JSON en base64 pesa ~1,33x) → ~8 MB como máximo; alcanza para ~12 lecciones largas (24 líneas) en una misma voz y velocidad

const PRECACHE = [
  './',
  './index.html',
  './app.js',
  './feature-tips.js',     // v9.67: guía corta, una sola vez por sección (Pronunciación, Pares Mínimos)
  './audio-tts.js',        // v9.51: audio/TTS extraído de app.js (fase 1 de modularización)
  './data-embedded.js',    // v9.57: oraciones y vocabulario embebido extraído de app.js (fase 7)
  './dict.js',             // v9.52: motor de diccionario extraído de app.js (fase 2)
  './pinyin-familias.js',  // v9.7x: pinyin por familia (capa «errores» + convención TOCFL)
  './pinyin-tocfl.js',     // v9.7x: tabla TOCFL — se carga LAZY, precacheada para offline
  './trazos.js',           // v9.53: motor Hanzi Writer extraído de app.js (fase 3)
  './srs.js',              // v9.54: mazo de repaso extraído de app.js (fase 4)
  './reader.js',           // v9.55: lector de texto libre extraído de app.js (fase 5)
  './karaoke.js',          // v9.60: karaoke de lectura extraído de app.js (fase 11)
  './classics-reader.js',  // v9.56: lector de clásicos extraído de app.js (fase 6)
  './lessons-graduated.js', // v9.58: quiz de lecciones graduadas extraído de app.js (fase 8)
  './placement-test.js',   // v9.59: test de colocación HSK extraído de app.js (fase 9)
  './minimal-pairs.js',    // v9.59: pares mínimos extraído de app.js (fase 10)
  './daily-stories.js',    // v9.61: escena coherente de Práctica Diaria (diálogos por situación)
  './podcast.js',          // v9.70: escuchar una lección de Aprender de corrido, manos libres
  './free-talk.js',        // v9.7x: Pronunciación libre — grabar y ver qué entendió la IA (estilo chat)
  './personal-lessons.js', // v9.7x: Mis lecturas — guardar el texto del Lector en IndexedDB
  './module-sheet.js',     // R3: botón del módulo en Hoy + hoja de módulos
  './exam-items.js',       // R6: banco escrito de la práctica (diálogos, lecturas, oraciones para ordenar)
  './exam-practice.js',    // R5: práctica tipo examen (escuchar, completar, ordenar)
  './redaccion-consignas.js', // ✍️ Redacción: consignas de escritura tipo examen (datos, ampliable por lotes)
  './conectores-items.js', // 🔗 Conectores HSK 4–5: oraciones con hueco y ficha (datos de Redacción)
  './redaccion.js',        // ✍️ Redacción: pantalla (reloj, contador de 字, borradores en ac_redaccion_v1)
  './readings-pilot.js',   // R8: lecturas tipo examen — datos del piloto (HSK 3 y HSK 5)
  './readings-tocfl.js',   // R11: lecturas tipo examen — TOCFL B1
  './readings-examen.js',  // R12: lecturas tipo examen, esquema v2 (datos)
  './readings-unify.js',   // R12: fuente única window.LECTURAS (v1 + v2) para las pantallas de lecturas
  './state-machine.js',    // máquinas de estado compartidas (tablas de transiciones; sin ellas «Escuchar todo» suena igual, solo sin validar)
  './lessons-listen.js',   // R13: «▶️ Escuchar todo» en las lecciones de aprendo chino (precarga por línea)
  './readings-ui.js',      // R8: lista «Lecturas tipo examen» en Exámenes (abre el visor de lessons-graduated.js)
  './lessons-familia.js',  // fichas de familia (datos generados por tools/build-familia.js; material del Instituto Guó Fēng)
  './familia-ui.js',       // visor de las fichas de familia (piezas de LQ_UI; lista en lessons-graduated.js)
  './nav.js',              // v9.7x: botón Atrás — cierra la capa de arriba (observador, sin tocar módulos)
  './sw-aviso.js',         // cartel «Hay una versión nueva» (no recarga solo; la 1.ª instalación no avisa)
  './VoiceRecorder.js',    // v7.5/7.7/7.8: captura + UI de pronunciación (por modo)
  './config.js',           // v7.8: constantes calibrables (umbral de confianza, tolerancia léxica)
  './text-utils.js',       // v7.8: normalizeText por idioma + Levenshtein por palabra
  './pitch-analyzer.js',   // v7.7/7.8: F0 (YIN) + DTW + clase PitchAnalyzer (carga LAZY en es-cn)
  './voice-evaluator.js',  // v7.6-7.8: orquestador por MODO (es-cn / cn-es)
  './style.css',
  './dict-mini.js',         // v7.12: Capa 4 — diccionario offline zh↔es (CC-BY-SA 4.0)
  './lessons.js',           // v7.14: textos completos de las lecciones (📖 Leer lección)
  './lessons-tocfl.js',     // v9.6: mini-dramas TOCFL (se concatenan a GRADED_LESSONS)
  './lessons-extra.js',     // v9.6c: mini-dramas HSK extra (+2 por nivel)
  './lessons-dele.js',      // v9.30: mini-dramas DELE para cn-es (aprendices de español)
  './ninos-sonidos.js',     // R13: «Sonidos del español» (datos)
  './lessons-ninos.js',     // R12: lecciones para niños (datos: 6 piloto + unidades)
  './ninos-ui.js',          // R12: pista «Niños»: tarjetas, lectura, juegos con dibujos, estrellas
  './classics.js',          // v9.2: TEXTO ORIGINAL de los 9 clásicos por bloques (lector de clásicos)
  './classics-datong.js',   // 禮運大同篇 con zhuyin del PDF (generado por tools/build-datong.js; se suma a CLASSIC_TEXTS)
  './classics-chengyu.js',  // 成语 Chengyu (generado por tools/build-chengyu.js; se suma a CLASSIC_TEXTS, CLASSIC_FICHA y EMBEDDED_MODULE_DATA)
  './refranes-largas.js',   // 谚语 Frases largas de 🧩 Refranes (generado por tools/build-refranes.js; igual que los chengyu)
  './frases-hsk45.js',      // v285: ✍️ Frases de ejemplo HSK 4 y 5 (datos)
  './onboarding.js',        // v9.22: guía interactiva de bienvenida (bilingüe según modo)
  './stats.js',             // v9.23: rachas y estadísticas (bilingüe según modo)
  './hanzi-writer.min.js',  // v7.13: orden de trazos (MIT) — se inyecta LAZY pero precacheado p/ offline
  './pinyin-pro.min.js',
  './html2canvas.min.js',  // v7.1: PDF directo de planillas (carga perezosa)
  './jspdf.umd.min.js',    // v7.1: ídem
  './manifest.json',
  './THIRD-PARTY-NOTICES.md',  // avisos de terceros (nar-ran/hsk-vocab-es, CC-CEDICT, librerías): se enlazan desde Ajustes y funcionan sin conexión
  './icons/logo-192.png',      // v9.8: ícono PWA (lockup completo 日常華語)
  './icons/logo-512.png',      // v9.8: ícono PWA alta resolución
  './icons/logo-sello.png',    // v9.8: sello rojo del header
  './icons/maskable-icon.png', // v9.8: ícono adaptable (safe zone círculo)
  './icons/favicon.png'        // v9.8: favicon PNG del sello
  // v6.2: los datos van DENTRO de app.js (EMBEDDED_MODULE_DATA) — no hace falta data/
  // v7.7: los archivos DEL MODELO Whisper (~100 MB con el runtime) NO van al precache:
  //       los gestiona MODEL_CACHE en runtime (ver cacheFirstModel).
  // v7.8: pitch-analyzer.js sigue en el precache aunque se cargue LAZY:
  //       así el ensurePitchScript() del modo chino funciona offline.
];

/* ---------- Install: precache tolerante (un 404 no rompe el SW) ----------
   La tolerancia sigue igual (nada aborta la instalación), pero los archivos que fallaron YA NO se pierden en
   un console.warn: se guardan en ESTADO_CACHE para que la página avise (Yo → Ajustes y, sin conexión, un aviso). */
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const faltan = [];
    await Promise.all(PRECACHE.map((url) =>
      cache.add(url).catch((err) => { faltan.push(url); console.warn('[SW] precache falló (no crítico):', url, err.message); })
    ));
    try {
      const estado = await caches.open(ESTADO_CACHE);
      await estado.put(self.location.origin + ESTADO_URL, new Response(
        JSON.stringify({ v: VERSION, shell: SHELL_CACHE, total: PRECACHE.length, faltan: faltan.slice().sort() }),
        { headers: { 'content-type': 'application/json' } }));
    } catch (err) { console.warn('[SW] no se pudo guardar el estado del precache:', err && err.message); }
    await self.skipWaiting();
  })());
});

/* ---------- Activate: limpiar caches viejos (conservan TTS y modelos) ---------- */
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((k) => k !== SHELL_CACHE && k !== TTS_CACHE && k !== MODEL_CACHE && k !== DATA_CACHE && k !== ESTADO_CACHE)
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* ---------- Fetch: router de estrategias ---------- */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method === 'POST') {
    if (req.url.includes('/api/tts')) event.respondWith(handleTTS(req));
    return; // otros POST → red directa
  }
  if (req.method !== 'GET') return;
  // v9.45: GET /api/tts?text=… (audio cacheable por CDN) → MISMA caché TTS
  // offline que el POST. IMPORTANTE: interceptarlo ANTES del branch
  // mismo-origen, si no caería en cacheFirstShell y contaminaría el shell.
  if (req.url.includes('/api/tts')) { event.respondWith(handleTTS(req)); return; }
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    event.respondWith(cacheFirstShell(req));
  } else if (isModelAsset(url)) {
    event.respondWith(cacheFirstImmutable(req, MODEL_CACHE)); // v7.7: modelos IA → caché persistente
  } else if (isHanziData(url)) {
    event.respondWith(cacheFirstImmutable(req, DATA_CACHE)); // v7.13: datos de trazos → caché persistente
  } else {
    event.respondWith(cacheFirstRuntime(req)); // CDN y otros cross-origin GET
  }
});

/* ---------- v7.13: ¿son datos de un carácter para Hanzi Writer? ----------
   JSON chicos (~15 KB) e INMUTABLES (el trazo de 你 no cambia): una vez
   cacheados funcionan offline para siempre y no se re-bajan en updates.
   v9.7x: suma el dictionary.txt de make-me-a-hanzi (radical, piloto de la
   planilla de escritura — pzEnsureRadicalDict en app.js) — mismo criterio:
   un archivo que no cambia, se baja una vez y no debe re-bajarse en cada
   update de la app (a diferencia de SHELL_CACHE, que sí se recicla con
   cada bump de VERSION). */
function isHanziData(url) {
  if (url.hostname === 'cdn.jsdelivr.net' && url.pathname.includes('hanzi-writer-data')) return true;
  if (url.hostname === 'cdn.jsdelivr.net' && url.pathname.includes('/gh/skishore/makemeahanzi')) return true;
  if (url.hostname === 'raw.githubusercontent.com' && url.pathname.includes('/skishore/makemeahanzi/')) return true;
  return false;
}

/* ---------- v7.7: ¿es un archivo del motor de IA (grande, inmutable)? ---------- */
function isModelAsset(url) {
  return url.hostname === 'huggingface.co' ||
         url.hostname.endsWith('.hf.co') ||
         (url.hostname === 'cdn.jsdelivr.net' &&
          (url.pathname.includes('@huggingface/transformers') ||
           url.pathname.includes('onnxruntime-web')));
}

/* ---------- v7.7/7.13: inmutables — cache-first SIN refresco ----------
   Modelos IA (~100 MB) y datos de caracteres de Hanzi Writer: acá no
   conviene revalidar en background. Cache parametrizable para que
   cada familia viva en su caché persistente. */
async function cacheFirstImmutable(req, cacheName) {
  const cacheToUse = cacheName || MODEL_CACHE;
  const cached = await caches.match(req, { ignoreVary: true });
  if (cached) return cached;
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) {
      try { const c = await caches.open(cacheToUse); await c.put(req, res.clone()); } catch (e) { /* noop */ }
    }
    return res;
  } catch (err) {
    throw err;
  }
}

/* ---------- Shell mismo origen: cache-first + refresh en background ---------- */
async function cacheFirstShell(req) {
  let cached = await caches.match(req, { ignoreVary: true });
  if (!cached) {
    // Fallback sin query: 'app.js?v=20260901c' matchea el './app.js' precacheado
    // (así el offline funciona desde la 1ª visita). Online siempre gana la red:
    // un ?v= nuevo no está en caché → fetch → se guarda con su query completa.
    try {
      const u = new URL(req.url);
      if (u.search) cached = await caches.match(u.pathname, { ignoreVary: true });
    } catch (e) { /* noop */ }
  }
  if (cached) {
    // refresca la copia en silencio para la próxima visita
    fetch(req).then((res) => {
      if (res && res.ok) caches.open(SHELL_CACHE).then((c) => c.put(req, res)).catch(() => {});
    }).catch(() => {});
    return cached;
  }
  try {
    const res = await fetch(req);
    if (res && res.ok) {
      try { const c = await caches.open(SHELL_CACHE); await c.put(req, res.clone()); } catch (e) { /* noop */ }
    }
    return res;
  } catch (err) {
    if (req.mode === 'navigate') {
      const idx = await caches.match('./index.html', { ignoreVary: true });
      if (idx) return idx; // modo avión: sirve la app igual
    }
    throw err;
  }
}

/* ---------- Cross-origin GET: cache-first runtime (CDN etc.) ---------- */
async function cacheFirstRuntime(req) {
  const cached = await caches.match(req, { ignoreVary: true });
  if (cached) return cached;
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) {
      try { const c = await caches.open(SHELL_CACHE); await c.put(req, res.clone()); } catch (e) { /* noop */ }
    }
    return res;
  } catch (err) {
    throw err;
  }
}

/* ---------- TTS: POST o GET → clave estable (texto|idioma|voz|velocidad) ----------
   v9.45: el GET ?text=&lang=&voice=&speed= produce la MISMA clave que el
   POST equivalente → ambos caminos comparten la caché offline de TTS. */
async function handleTTS(req) {
  let key = null;
  try {
    if (req.method === 'GET') {
      const u = new URL(req.url);
      const t = u.searchParams.get('text') || '';
      if (!t) return fetch(req); // "tell" (sin text) → red directa, sin cachear
      const raw = `${t}|${u.searchParams.get('lang') || ''}|${u.searchParams.get('voice') || ''}|${u.searchParams.get('speed') || 1}`;
      key = self.location.origin + '/__tts__/' + djb2(raw);
    } else {
      const body = await req.clone().json();
      // v9.40: la velocidad viaja al server (body.speed) → entra en la clave.
      // Sin esto, cambiar 0.85x ↔ 1.0x↔0.7x serviría el audio cacheado a la
      // otra velocidad (texto+voz ya no identifican al audio). Las claves
      // viejas (sin speed) quedan huérfanas y las limpia trimTTS (LRU).
      const raw = `${body.text || ''}|${body.lang || ''}|${body.voice || ''}|${body.speed || 1}`;
      key = self.location.origin + '/__tts__/' + djb2(raw);
    }
  } catch (e) { /* body no-JSON → sin caché, pasa a red */ }

  if (key) {
    const hit = await caches.match(key, { ignoreVary: true, cacheName: TTS_CACHE });
    if (hit) return hit; // 🎉 reescucha offline de audio ya sintetizado
  }
  try {
    const res = await fetch(req);
    // Voz alternativa del servidor (tw-* → continental tras sin_audio): NUNCA se guarda, o la voz de Taiwán
    // quedaría reemplazada para siempre por la continental. Se mira el encabezado propio y también
    // Cache-Control: no-store (este sí lo puede leer el SW aunque el pedido sea de otro origen).
    const noGuardar = !!res && (res.headers.get('x-tts-fallback') === '1' || /no-store/i.test(res.headers.get('cache-control') || ''));
    if (res && res.ok && key && !noGuardar) {
      putTTS(key, res.clone()).catch(() => {});
    }
    return res;
  } catch (err) {
    // sin red y sin caché → el frontend usa la voz del sistema (fallback existente)
    throw err;
  }
}

async function putTTS(key, res) {
  const cache = await caches.open(TTS_CACHE);
  const headers = new Headers(res.headers);
  headers.set('x-tts-time', String(Date.now()));
  headers.set('x-tts-key', key.slice(-12));
  const stored = new Response(await res.clone().arrayBuffer(), { status: res.status, headers });
  await cache.put(key, stored);
  trimTTS(cache).catch(() => {});
}

async function trimTTS(cache) {
  const keys = await cache.keys();
  if (keys.length <= TTS_MAX_ENTRIES) return;
  const entries = await Promise.all(keys.map(async (k) => {
    const r = await cache.match(k, { ignoreVary: true });
    const t = r ? parseInt(r.headers.get('x-tts-time') || '0', 10) : 0;
    return { k, t };
  }));
  entries.sort((a, b) => a.t - b.t); // más viejos primero
  const toDelete = entries.slice(0, entries.length - TTS_MAX_ENTRIES);
  await Promise.all(toDelete.map((e) => cache.delete(e.k)));
}

/* ---------- hash djb2 (clave corta y estable) ---------- */
function djb2(str) {
  let h1 = 5381, h2 = 52711;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    h1 = ((h1 << 5) + h1 + c) >>> 0;
    h2 = ((h2 << 5) + h2 + c) >>> 0;
  }
  return h1.toString(36) + h2.toString(36);
}
