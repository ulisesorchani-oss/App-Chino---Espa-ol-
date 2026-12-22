# Licencia del contenido

Este archivo dice qué contenido de este repositorio se ofrece bajo **Creative Commons Atribución-CompartirIgual 4.0 Internacional (CC BY-SA 4.0)** y qué contenido **no** está cubierto. Es una descripción del alcance, no asesoramiento legal.

- **Código:** MIT, ver [`LICENSE`](LICENSE).
- **Contenido original listado en la sección 2:** CC BY-SA 4.0, como se describe acá.
- **Datos y textos de terceros:** siguen bajo su propia licencia o condición, ver [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md). Este archivo no los cubre.

## 1. Titular y licencia

- **Titular:** Copyright (c) 2026 ulisesorchani-oss y contribuyentes.
- **Licencia del contenido de la sección 2:** CC BY-SA 4.0. Enlace oficial: https://creativecommons.org/licenses/by-sa/4.0/

## 2. Contenido cubierto por CC BY-SA 4.0

Según lo declarado por el titular, es contenido original escrito para la app, sin copia de fuentes externas. Esa declaración no se verificó de forma automática.

| Archivo | Qué contenido cubre |
|---|---|
| `lessons-tocfl.js`, `lessons-extra.js`, `lessons-dele.js` | Los textos y datos de las lecciones (mini-dramas, vocabulario y ejercicios). En `lessons-dele.js`, los de `DRAMAS` |
| `daily-stories.js` | Los diálogos de `DAILY_STORIES` |
| `exam-items.js` | El banco de ítems (`EXAM_ITEMS`), incluidos los bancos de HSK 2 a 5 |
| `minimal-pairs.js` | Los pares mínimos (`MP_DATA`) |
| `ninos-sonidos.js` | Los textos y datos de `NINOS_SONIDOS` |
| `lessons-ninos.js` | Las lecciones para niños (`NINOS_LESSONS`) |
| `readings-pilot.js`, `readings-tocfl.js`, `readings-examen.js` | Las lecturas. `readings-examen.js` se genera desde sus fuentes `tools/lecturas-examen/fuente-hsk4.json` y `tools/lecturas-examen/fuente-hsk5.json`, que también están cubiertas |
| `refranes-largas.js` y su fuente `tools/refranes/fuente.json` | Los textos propios de las 47 frases largas (谚语) de 🧩 Refranes (módulo `Clasicos-Refranes`): el «literal», el «significado», las frases de ejemplo en chino y en español, el fragmento de la respuesta (`hueco_es`) y sus alternativas, los títulos de los 6 temas y la presentación del módulo. No cubre las frases mismas ni los equivalentes en español (ver sección 5). El pinyin sale de `pinyinFor` (código, MIT) |
| `conectores-items.js`, `redaccion-consignas.js` | Las fichas de conectores, las oraciones de práctica y las consignas de escritura. Sus cabeceras declaran redacción propia, no copiada de exámenes reales. `redaccion.js` es código de pantalla (MIT) |
| `lessons.js` | **Solo** `GRADED_LESSONS` (las 10 historias graduadas con sus ítems de práctica). No cubre `LESSONS_DATA` |
| `data-embedded.js` | **Solo** las oraciones de práctica: `EMBEDDED_SENTENCES` y, en `EMBEDDED_MODULE_DATA`, los módulos de oraciones de Práctica Diaria (`todas`, los temas sueltos, `Saludos`, `Migraciones`, `Supermercado` y las 8 situaciones), `TOCFL`, `DELE-A1-Escolares` y `DELE-A2B1-Escolares`. Y **solo el texto de las glosas y alternativas en español** (4.º y 5.º elemento de cada tupla) de `HSK4` a `HSK9` y de `TOCFL-Prep` a `TOCFL-C`, **excepto** las glosas de TOCFL que coinciden palabra por palabra con la de la misma palabra en `HSK1` a `HSK3` (esas son de nar-ran, MIT). No cubre el chino ni el pinyin de esas tuplas (son de las listas oficiales), las glosas de `HSK1` a `HSK3` ni el resto del archivo |
| `data/sentences.json`, `data/data/sentences.json`, `data/exams/dele.json`, `data/exams/tocfl.json` | Copias viejas de esas mismas oraciones: siguen el estado de su contenido (cubierto lo cubierto, no cubierto lo no cubierto) |
| `data/exams/hsk1.json` a `data/exams/hsk5.json` | Oraciones de examen de HSK 1 a 5, versión vieja que la app no carga |
| `data/hsk4.json` a `data/hsk9.json` | **Solo** los campos `es` y `alts` (glosa y alternativas en español). No cubre `h`, `t` ni `p` (chino y pinyin de la lista oficial) |

## 3. Generado con asistencia de inteligencia artificial

Parte de este contenido fue generado con asistencia de inteligencia artificial (primero GLM, luego Claude). Se licencia **en la medida en que sea protegible**. Este archivo no afirma titularidad sobre lo que no pueda ser objeto de protección.

- **Práctica Diaria, `TOCFL` y `DELE-*`** (los módulos de oraciones de `data-embedded.js`): generados con asistencia de IA; según el autor, sin copia ni adaptación de ítems de exámenes publicados. Es una declaración del autor, no una garantía. Los niveles son estimaciones, no oficiales.
- **Bancos y lecciones agregados después** (`conectores-items.js`, `redaccion-consignas.js` y los bancos de `exam-items.js` de HSK 2 a 5) y **`data/exams/hsk1.json` a `hsk5.json`:** generados con asistencia de IA, según el autor.
- **Glosas en español de `HSK4` a `HSK9` y de `TOCFL-*`** (con la excepción indicada en la sección 2): generadas con asistencia de IA, según el autor. Para `HSK4` a `HSK9`, el autor las había descrito como generadas con IA y auditadas con nar-ran, con autoría compartida. Según `data/MANIFIESTO.json`, unas 126 glosas de HSK 4–5 y unas 857 de HSK 6–9 fueron corregidas a mano (dic 2026).
- **Pinyin de los clásicos** (`Clasicos-*`, salvo `Clasicos-Refranes`): generado con asistencia de IA, según el autor.
- **Frases largas de 🧩 Refranes** (`refranes-largas.js`): la selección y los textos propios descritos en la sección 2 se escribieron con asistencia de IA (Claude) en dic 2026. El chino de los ejemplos y de los títulos de los temas está pendiente de revisión nativa.

## 4. Archivos que mezclan código y contenido

En los archivos que mezclan código y contenido, el **código** (funciones, lógica y pantallas) va bajo MIT y el **contenido** descrito en la sección 2 va bajo CC BY-SA 4.0. Los textos de interfaz de `app.js` van con el código (MIT). `lessons-graduated.js` y `lessons-listen.js` son código de pantalla (MIT): no contienen textos de lecciones.

## 5. Contenido NO cubierto

Estos contenidos **no** se ofrecen bajo CC BY-SA 4.0 en este archivo:

| Qué | Motivo |
|---|---|
| `classics-chengyu.js` y `tools/chengyu/` | Lista de 60 chengyu (los 30 primeros y 30 de la tanda 2, `chengyu_31` a `chengyu_60`, elegidos de las listas HSK de la app y de CC-CEDICT: solo las palabras; textos propios): la selección de los primeros 30 parte de la lista de Armando Turturici, publicada en Sapore di Cina (https://www.saporedicina.com/es/chengyu-expresiones-idiomaticas/), sin licencia declarada para el texto. Permiso no solicitado todavía. Procedencia de las glosas: a confirmar. Ver `THIRD-PARTY-NOTICES.md`. |
| `classics-datong.js` y `tools/clasico-datong/` | La autoría del PDF de origen está por confirmar |
| El texto chino de `classics.js` y de los módulos `Clasicos-*` de `data-embedded.js` | Obras antiguas de dominio público |
| Las frases (谚语) de `refranes-largas.js` y sus equivalentes en español | Refranes populares y líneas de obras antiguas, de dominio público: no se reclaman como propios |
| Las traducciones al español de los clásicos (`classics.js` y los módulos `Clasicos-*` de `data-embedded.js`, salvo `Clasicos-Refranes`, cubierto en la sección 2) | No cubierto: procedencia a confirmar |
| `LESSONS_DATA` de `lessons.js` | Los clásicos chinos de dominio público y entradas sin contenido; no cubierto |
| `lessons-familia.js` y `tools/lecciones-familia/` | Material del Instituto Guó Fēng, con permiso de uso (no es una licencia) |
| Las listas oficiales HSK (GF0025-2021) y TOCFL (華語八千詞表 2023) | De terceros: las claves de vocabulario de `EMBEDDED_MODULE_DATA` (`HSK1` a `HSK9`, `TOCFL-Prep` a `TOCFL-C`) y sus tuplas en `data-embedded.js`, además de `pinyin-tocfl.js` y los listados `data/hsk1.json` a `data/hsk9.json` (salvo las glosas en español cubiertas en la sección 2) |
| `dict-mini.js` | CC-BY-SA 4.0 por su propia cabecera; contenido de terceros (CC-CEDICT) |
| Las glosas de HSK 1–3 de nar-ran/hsk-vocab-es | Bajo la licencia MIT de ese proyecto, con unas 70 correcciones a mano según el manifiesto (ver `THIRD-PARTY-NOTICES.md`) |
| `icons/` | Reservado (ver sección 6) |

Cualquier otro contenido que no figure en la sección 2 como cubierto **no** se ofrece bajo CC BY-SA 4.0 en este archivo.

## 6. Nombre, sello e íconos

El nombre «Huayu Diario», el sello 日常華語 y todo `icons/` quedan reservados y fuera de la licencia. El nombre y el logo del Instituto Guó Fēng no están incluidos en la licencia.
