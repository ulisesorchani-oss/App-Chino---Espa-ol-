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
| `exam-items.js` | El banco de ítems (`EXAM_ITEMS`) |
| `minimal-pairs.js` | Los pares mínimos (`MP_DATA`) |
| `ninos-sonidos.js` | Los textos y datos de `NINOS_SONIDOS` |
| `lessons-ninos.js` | Las lecciones para niños (`NINOS_LESSONS`) |
| `readings-pilot.js`, `readings-tocfl.js`, `readings-examen.js` | Las lecturas. `readings-examen.js` se genera desde sus fuentes `tools/lecturas-examen/fuente-hsk4.json` y `tools/lecturas-examen/fuente-hsk5.json`, que también están cubiertas |
| `data-embedded.js` | **Solo** las oraciones de práctica de `EMBEDDED_SENTENCES`. No cubre el resto del archivo |
| `classics.js` | **Solo** las traducciones al español. No cubre el texto chino |

## 3. Generado con asistencia de inteligencia artificial

Parte de este contenido fue generado con asistencia de inteligencia artificial (primero GLM, luego Claude). Se licencia **en la medida en que sea protegible**. Este archivo no afirma titularidad sobre lo que no pueda ser objeto de protección.

## 4. Archivos que mezclan código y contenido

En los archivos que mezclan código y contenido, el **código** (funciones, lógica y pantallas) va bajo MIT y el **contenido** descrito en la sección 2 va bajo CC BY-SA 4.0. Los textos de interfaz de `app.js` van con el código (MIT). `lessons-graduated.js` es código de pantalla (MIT): no contiene los textos de las lecciones.

## 5. Contenido NO cubierto

Estos contenidos **no** se ofrecen bajo CC BY-SA 4.0 en este archivo:

| Qué | Motivo |
|---|---|
| `classics-chengyu.js` y `tools/chengyu/` | Proceden, según el titular, de una lista web sin autor identificado (ver `THIRD-PARTY-NOTICES.md`) |
| `classics-datong.js` y `tools/clasico-datong/` | La autoría del PDF de origen está por confirmar |
| El texto chino de `classics.js` | Obras antiguas de dominio público |
| `lessons-familia.js` y `tools/lecciones-familia/` | Material del Instituto Guó Fēng, con permiso de uso (no es una licencia) |
| Las listas oficiales HSK (GF0025-2021) y TOCFL (華語八千詞表 2023) | De terceros: las claves de vocabulario de `EMBEDDED_MODULE_DATA` (`HSK1` a `HSK9`, `TOCFL-Prep` a `TOCFL-C`) y sus tuplas en `data-embedded.js`, además de `pinyin-tocfl.js` y `data/` |
| `dict-mini.js` | CC-BY-SA 4.0 por su propia cabecera; contenido de terceros (CC-CEDICT) |
| Las glosas de HSK 1–3 de nar-ran/hsk-vocab-es | Bajo la licencia MIT de ese proyecto (ver `THIRD-PARTY-NOTICES.md`) |
| Las glosas de HSK 4–9 | Generadas con asistencia de IA y auditoría de nar-ran: autoría compartida |
| `icons/` | Reservado (ver sección 6) |

Cualquier otro contenido que no figure en la sección 2 como cubierto **no** se ofrece bajo CC BY-SA 4.0 en este archivo.

## 6. Nombre, sello e íconos

El nombre «Huayu Diario», el sello 日常華語 y todo `icons/` quedan reservados y fuera de la licencia. El nombre y el logo del Instituto Guó Fēng no están incluidos en la licencia.
