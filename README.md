# 中文 ⇄ Español — Huayu Diario

App web (PWA) para practicar chino mandarín y español: lecciones graduadas,
exámenes (HSK, TOCFL, DELE), práctica diaria con SRS, lectura de clásicos con
pinyin/tonos, evaluación de pronunciación por voz y síntesis de audio (TTS)
vía Microsoft Edge neural voices.

**Estado actual**: `app.js` (el "cerebro" de la app) se modularizó — pasó de
9.451 líneas en un solo archivo a **4.116 líneas**, con 11 módulos separados
por función (audio, diccionario, trazos, mazo de repaso, lectores, etc.). Ver
[`docs/historial-actualizaciones/`](docs/historial-actualizaciones/) para el
detalle de cada versión.

---

## Estructura del repo

### App principal

| Archivo | Qué hace |
|---|---|
| `index.html` | Estructura HTML + carga todos los scripts en el orden correcto |
| `app.js` | Núcleo: estado, eventos, lógica de juego (`checkAnswer`/`markWord`), dropdowns de módulos, popup de vocabulario, PWA |
| `style.css` | Estilos |
| `sw.js` | Service worker — cachea todo para que la app funcione offline |

### Módulos de `app.js` (extraídos, cada uno una responsabilidad)

| Archivo | Qué contiene |
|---|---|
| `audio-tts.js` | Velocidad, elección de voz, pedido de TTS al servidor con su fallback, `playAudio` |
| `dict.js` | Motor de búsqueda del diccionario (toque en una palabra → traducción) |
| `trazos.js` | Escritor de trazos Hanzi Writer (orden de trazos, práctica, respuesta a mano) |
| `srs.js` | Mazo de repaso espaciado (Leitner de 6 cajas) |
| `reader.js` | Lector de texto libre (pegás texto y lo lee, con pinyin interlineal) |
| `karaoke.js` | Resaltado de caracteres al ritmo del audio (lector/clásicos) |
| `classics-reader.js` | Lector de los 9 clásicos chinos |
| `lessons-graduated.js` | Quiz de lecciones graduadas HSK 3.0/TOCFL |
| `placement-test.js` | Test de colocación HSK adaptativo |
| `minimal-pairs.js` | Ejercicio de pares mínimos (discriminación tonal) |
| `data-embedded.js` | **Datos**: oraciones de práctica y vocabulario embebido (ver [Cómo agregar contenido nuevo](#cómo-agregar-contenido-nuevo)) |

Todos son scripts clásicos (sin `import`/`export`) que se cargan en orden
desde `index.html` — mismas variables/funciones globales que antes, solo que
repartidas en archivos más chicos.

### Contenido y datos

| Archivo | Qué es |
|---|---|
| `lessons.js`, `lessons-tocfl.js`, `lessons-extra.js`, `lessons-dele.js` | Lecciones graduadas y textos largos |
| `classics.js` | Los 9 clásicos chinos (texto original) |
| `classics-datong.js` | 禮運大同篇 («Texto de la Gran Armonía»): zhuyin y traducción del PDF «Presentación con traducción», solo en la lista de Clásicos. GENERADO por `tools/build-datong.js` desde `tools/clasico-datong/`; revisión en `docs/revision-datong.md` |
| `classics-chengyu.js` | 成语 Chengyu (módulo de Aprender → 🧩 Refranes; el id sigue siendo `Clasicos-Chengyu`): lector con una ficha por chengyu (nivel o «nivel aproximado», literal, significado, origen y equivalente si hay, ejemplo con 🔊) y práctica de huecos en Repasar. GENERADO por `tools/build-chengyu.js` desde `tools/chengyu/fuente.json`; se carga entre `data-embedded.js` y `app.js`; revisión del chino en `docs/revision-chengyu.md`. Los 60 chengyu se agrupan por tema (6 bloques); cómo agregar uno: [`tools/chengyu/README.md`](tools/chengyu/README.md) |
| `refranes-largas.js` | 谚语 Frases largas (módulo `Clasicos-Refranes` de Aprender → 🧩 Refranes): 47 refranes de cinco caracteres o más en 6 temas, con la misma ficha y la misma práctica de huecos que los chengyu. GENERADO por `tools/build-refranes.js` desde `tools/refranes/fuente.json`; se carga después de `classics-chengyu.js`; revisión del chino en `docs/revision-refranes.md`; cómo agregar uno: [`tools/refranes/README.md`](tools/refranes/README.md) |
| `frases-hsk45.js` | ✍️ Frases de ejemplo (módulos `Frases-HSK4` y `Frases-HSK5`, en la hoja de módulos): 150 oraciones con hueco por nivel, una por palabra de HSK 4 o 5. GENERADO por `tools/build-frases.js` desde `tools/frases/`; lo valida `tools/check-frases.js`. Chino pendiente de revisión nativa |
| `lessons-familia.js`, `familia-ui.js` | Fichas de familia (TOCFL, nivel aproximado; material del Instituto Guó Fēng, permiso de uso confirmado; ver docs/revision-familia.md). Datos GENERADOS por `tools/build-familia.js` desde `tools/lecciones-familia/`; revisión en `docs/revision-familia.md` |
| `dict-mini.js` | Diccionario offline zh↔es |
| `data-embedded.js` | Oraciones de práctica + vocabulario HSK/TOCFL |
| `data/` | Datos de exámenes en JSON (respaldo, poco usado — casi todo está embebido) |

### Pronunciación y voz

| Archivo | Qué hace |
|---|---|
| `voice-evaluator.js`, `VoiceRecorder.js`, `pitch-analyzer.js`, `config.js` | Evaluador de pronunciación (Whisper WASM local + análisis de tono) |
| `api/` | Endpoint serverless (Vercel, Python) para TTS (`/api/tts`) |

### Otros

| Archivo | Qué es |
|---|---|
| `stats.js`, `onboarding.js`, `text-utils.js` | Estadísticas, onboarding y utilidades de texto |
| `manifest.json`, `icons/` | PWA instalable |
| `THIRD-PARTY-NOTICES.md` | Avisos de atribución y de licencia de lo de terceros que el repo incluye (HSK 1–3 de nar-ran/hsk-vocab-es, CC-CEDICT, librerías). Se publica con la web, está en el precaché y se enlaza desde Ajustes. Es un registro de lo que declaran las fuentes, no asesoramiento legal |
| `LICENSE`, `LICENSE-CONTENIDO.md` | Licencia del código (MIT) y del contenido original (CC BY-SA 4.0), con lo que queda fuera. Se publican con la web |
| `README-Pronunciacion.md` | Documentación viva del módulo de pronunciación |
| `docs/historial-actualizaciones/` | Notas de actualización de versiones anteriores (histórico, ya aplicadas) |
| `docs/revision-lecturas-v1.md` | Constancia (escrita a mano) de quién y cuándo revisó el chino de las lecturas v1 |
| `docs/prueba-celular.md` | Lista a mano, en modo avión, para verificar en un celular real lo que la batería no prueba (la voz del sistema: Repasar 🔊 (antes Hoy), Lector, Podcast, «Escuchar todo», muestra de voz y práctica tipo examen) y las tres cosas del Podcast sin verificar en un dispositivo |
| `docs/matriz-de-audio.md` | Matriz (a mano) de «un solo audio a la vez»: las 26 fuentes de audio (14 `new Audio` + 12 `speechSynthesis.speak`), qué corta cada una y quién puede cortarla; la valida `tools/check-audio-matriz.js`. Los arreglos por módulo van en el paso 2 de `fix/un-solo-audio` |
| `docs/prueba-gemini-revision.md` | Plan de prueba (a mano) de la revisión informativa de PR con Gemini (`.github/workflows/gemini-revision.yml`, reglas en `GEMINI.md`): antes del merge, en el PR, y después, en un PR descartable (prueba de inyección y `@gemini-cli /review`) |

## Documentación

- **Cómo agregar contenido nuevo** (lecciones, oraciones, vocabulario,
  clásicos): ver la sección de abajo.
- **Módulo de pronunciación** (arquitectura, cómo se decide el veredicto,
  calibración del umbral de confianza, tabla de constantes): ver
  [`README-Pronunciacion.md`](README-Pronunciacion.md).
- **Historial de actualizaciones** (kits `LEEME-*` de versiones anteriores,
  ya integrados en el código actual): ver
  [`docs/historial-actualizaciones/`](docs/historial-actualizaciones/).

## Cómo agregar contenido nuevo

Ninguno de estos cambios toca `app.js` ni los demás módulos de lógica —
son archivos de puro contenido.

### 1. Una lectura/lección larga ("📖 Leer lección" + Biblioteca)

Archivo: `lessons.js` (o `lessons-tocfl.js`/`lessons-extra.js`/`lessons-dele.js`
según el examen). Cada entrada de `window.LESSONS_DATA.lessons` es un objeto:

```js
{
    id: 'mi-leccion-1',           // único, requerido
    title: 'En el mercado',       // nombre completo
    label: 'Mercado (corto)',     // opcional: nombre corto en la Biblioteca
    group: 'Vida diaria',         // opcional: agrupa en la Biblioteca
    module: 'Mercado',            // TODO el módulo de oraciones es la lección
    // — o en vez de "module" —
    // ids: [101, 102, 103],      // oraciones puntuales = una SECCIÓN
    text_simp: '你好...(texto completo simplificado)',
    text_trad: '你好...(texto completo tradicional, opcional)',
    hsk: 2                        // opcional: nivel HSK de una lectura graduada
}
```

Si todavía no tenés el texto listo, agregala con `status: 'planned'`: aparece
en la Biblioteca como "· próximamente" (deshabilitada) hasta que la
completes.

### 2. Una oración de práctica nueva (tarjetas con hueco `___`)

Archivo: `data-embedded.js` → `EMBEDDED_SENTENCES` (módulo base "todas") o
`EMBEDDED_MODULE_DATA['NombreDelMódulo']` (un módulo específico). Cada
entrada:

```js
{
    "id": 999,
    "level": 1,
    "module": "Saludos",
    "spanish_full": "Hola, ¿cómo estás?",
    "spanish_cloze": "___, ¿cómo estás?",
    "spanish_answer": "Hola",
    "chinese_simp_full": "你好，你好吗？",
    "chinese_simp_cloze": "___，你好吗？",
    "chinese_simp_answer": "你好",
    "chinese_trad_full": "你好，你好嗎？",
    "chinese_trad_cloze": "___，你好嗎？",
    "chinese_trad_answer": "你好",
    "pinyin": "Nǐ hǎo, nǐ hǎo ma?"
}
```

`___` marca el hueco que hay que completar; `*_full` es la oración
completa y `*_answer` la respuesta esperada.

### 3. Vocabulario HSK/TOCFL (palabra suelta, no oración)

Archivo: `data-embedded.js` → `EMBEDDED_MODULE_DATA['HSK3']` (o el nivel que
sea). Viaja como tupla compacta, no como objeto, para que el archivo pese
menos — se expande sola con `expandWordCards()` al abrir el módulo:

```js
["爱", "愛", "ài", "Amar", ["Gustar"]]
// [simplificado, tradicional|null, pinyin, español, alternativas|null]
```

Si el tradicional es igual al simplificado, poné `null` en su lugar (ej.
`["八", null, "bā", "Ocho", null]`).

### 4. Un clásico chino nuevo (texto original por bloques)

Archivo: `classics.js`. Cada entrada de `window.CLASSIC_TEXTS[claveDelMódulo]`:

```js
"Clasicos-MiClasico": {
    es: "Nombre en español", emoji: "📜", badge: "completo",
    intro: "Una línea de descripción.",
    blocks: [
        { n: "Capítulo 1", l: [
            ["原文en chino.", "Traducción al español."],
            ["Otra línea del bloque.", "Su traducción."]
        ] }
    ]
}
```

El tradicional se genera aparte (mapas `T_LINE`/`T_TITLE` horneados con
`opencc`) — no hace falta escribirlo a mano si solo estás agregando texto
nuevo con la traducción en `es`.

### Después de editar

1. Guardá el archivo y subí `VERSION` en `sw.js` (línea `const VERSION = 'vNNN'`)
   para que el service worker le avise a todos los dispositivos que hay
   contenido nuevo — si no, quien ya tiene la app instalada puede seguir
   viendo la versión vieja cacheada un tiempo.
2. Si agregaste un `id` de oración, no lo repitas con uno ya existente en el
   mismo archivo.
3. Probá en el navegador con refresco forzado (Ctrl+Shift+R) antes de dar
   por terminado el cambio.
4. Una etiqueta de revisión o de calidad en los datos (`revisado`, `nativo`, `verificado`…) solo se escribe si el mismo commit registra quién la puso y cuándo; si no, la etiqueta es `pendiente`.

## Despliegue

- **Front-end**: GitHub Pages / hosting estático a partir de `index.html`.
- **API de TTS**: Vercel (`vercel.json` + `api/`), Microsoft Edge neural
  voices vía `edge-tts`.
- El service worker (`sw.js`) versiona la caché de shell y de audios; al
  subir cambios de cualquier `.js`/`index.html`/`style.css`/`sw.js` conviene
  refresco forzado (Ctrl+Shift+R) para evitar ver la versión cacheada.

## Desarrollo local

```bash
pip install -r requirements.txt
python serve.py
```

## Agradecimientos

- [nar-ran](https://github.com/nar-ran): por auditar, completar e integrar en [hsk-vocab-es](https://github.com/nar-ran/hsk-vocab-es) los listados HSK 4, 5, 6 y 7–9 que aportamos, con categorías gramaticales, notas y oraciones de ejemplo.

## Licencia

- [`LICENSE`](LICENSE): el código, bajo licencia MIT.
- [`LICENSE-CONTENIDO.md`](LICENSE-CONTENIDO.md): el contenido original (lecciones y textos), bajo CC BY-SA 4.0, y lo que no está cubierto.
- [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md): los datos y librerías de terceros, que siguen bajo su propia licencia.

El nombre «Huayu Diario», el sello 日常華語 y todo `icons/` quedan reservados y fuera de la licencia. El nombre y el logo del Instituto Guó Fēng no están incluidos en la licencia.
