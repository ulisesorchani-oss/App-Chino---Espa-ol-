# Avisos de terceros

Este archivo reúne los avisos de atribución y de licencia de lo de terceros que este repositorio incluye o usa. Se publica junto con la app y se enlaza desde Ajustes.

> **Es un registro de lo que declaran las propias fuentes. No es asesoramiento legal ni afirma que se cumplan las condiciones de cada licencia.** Donde una cabecera no declara licencia, acá dice exactamente eso.

## 1. Vocabulario HSK 1–3: nar-ran/hsk-vocab-es (MIT)

- **Proyecto:** [nar-ran/hsk-vocab-es](https://github.com/nar-ran/hsk-vocab-es)
- **Qué se tomó, según el manifiesto del repositorio** (`data/MANIFIESTO.json`, campo `licencias`): las glosas en español de HSK 1–3 («traducciones ES: HSK1-3 vía nar-ran/hsk-vocab-es (MIT)») y la confirmación del hanzi y del pinyin de HSK 1–3 («hanzi/pinyin: HSK1-3 confirmado contra GF0025-2021 vía nar-ran/hsk-vocab-es»).
- **Dónde está en este repositorio:** `data-embedded.js` (`EMBEDDED_MODULE_DATA` de HSK 1, HSK 2 y HSK 3: 497, 747 y 949 palabras) y `data/hsk1.json` a `data/hsk3.json` (esa carpeta no se publica con la web).
- **Correcciones posteriores, según el manifiesto:** el campo `licencias` de `data/MANIFIESTO.json` declara «con unas 70 glosas y alternativas corregidas a mano (dic 2026; ver PR de glosas HSK 1–3)». Esas correcciones están en `data-embedded.js`; `data/hsk1.json` a `data/hsk3.json` no cambiaron. El texto de la licencia MIT de nar-ran se conserva completo más abajo.
- **No cubre HSK 4–9:** el manifiesto no los atribuye a ese proyecto.
- **Texto de la licencia (MIT)**, tal como lo proporcionó quien mantiene este repositorio:

```text
MIT License

Copyright (c) 2026 nar-ran (Nikol)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 2. Diccionario offline: CC-CEDICT (CC-BY-SA 4.0, según la cabecera de `dict-mini.js`)

- **Archivo:** `dict-mini.js` (diccionario offline zh↔es).
- **Lo que declara la cabecera de `dict-mini.js`, literal:**

```text
DATOS bajo licencia CC-BY-SA 4.0 (Creative Commons Attribution-ShareAlike):
 · Selección de entradas y pinyin basados en CC-CEDICT (MDBG, mdbg.net/chinese/dictionary?page=cedict),
   editada por el equipo CC-CEDICT. Las definiciones son traducción propia al español.
 · Cualquier obra derivada de este archivo debe compartirse bajo la misma licencia
   y acreditar a CC-CEDICT.
```

- **Licencia declarada:** CC-BY-SA 4.0 (Creative Commons Attribution-ShareAlike).
- **Enlace a la licencia** (agregado en este archivo; no figura en la cabecera): https://creativecommons.org/licenses/by-sa/4.0/
- **Fuente citada en la cabecera:** `mdbg.net/chinese/dictionary?page=cedict`

## 3. Librerías incluidas en el repositorio (según la cabecera de cada archivo)

Solo se transcribe lo que dice cada cabecera. Los números de versión y los titulares son los que figuran ahí.

| Archivo | Qué declara su propia cabecera |
|---|---|
| `html2canvas.min.js` | «html2canvas 1.4.1»; «Copyright (c) 2022 Niklas von Hertzen»; «Released under MIT License». Un segundo bloque dentro del mismo archivo dice «Copyright (c) Microsoft Corporation.» y «Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted.» |
| `jspdf.umd.min.js` | «jsPDF - PDF Document creation from JavaScript»; «Version 2.5.2»; «Copyright (c) 2010-2021 James Hall <james@parall.ax>, https://github.com/MrRio/jsPDF» y otros titulares que la cabecera enumera. Reproduce el texto «Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction»; esa cabecera no nombra la licencia con la palabra «MIT». |
| `hanzi-writer.min.js` | «Hanzi Writer v3.5.0» y el enlace `https://chanind.github.io/hanzi-writer`. **La cabecera no declara licencia ni titular.** |
| `pinyin-pro.min.js` | **Sin comentario de cabecera:** no declara nombre, versión, titular ni licencia. |

**Bloques de licencia dentro de `jspdf.umd.min.js`.** El archivo contiene 28 bloques de licencia (el principal y los de los componentes que empaqueta): 16 dicen «MIT», 8 reproducen el texto de permiso sin nombrar la licencia y 4 son distintos. Los 4 distintos, literales:

- «Use it if you like it» (Stoyan Stefanov, analizador de colores).
- «Joseph Myers does not specify a particular license for his work.»
- «FPDF is released under a permissive license: there is no usage restriction.»
- «Copyright (c) 2008, Adobe Systems Incorporated» con «Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met».

## 4. Lo que este archivo no cubre

- Lo que la app pide a otros servidores al usarla (por ejemplo datos de trazos de Hanzi Writer y modelos) y el servicio de voz.
- Los textos y datos propios del proyecto; los créditos «Fuente:» de algunos contenidos (Clásicos, fichas de familia) están en sus propios archivos. La licencia del contenido propio y lo que queda fuera de ella están en `LICENSE-CONTENIDO.md`.
- Si las condiciones de cada licencia se cumplen.

## 5. Contenido de origen no identificado

- **`classics-chengyu.js` y `tools/chengyu/` (chengyu):** Lista de 30 chengyu: la selección parte de la lista de Armando Turturici, publicada en Sapore di Cina (https://www.saporedicina.com/es/chengyu-expresiones-idiomaticas/), sin licencia declarada para el texto. Permiso no solicitado todavía. Procedencia de las glosas: a confirmar. No se ofrece bajo la licencia propia de contenido (ver `LICENSE-CONTENIDO.md`). **Tanda 2 (`chengyu_31` a `chengyu_60`, 30 chengyu más):** se eligieron de las listas HSK de la app y de las entradas marcadas «(idiom)» de CC-CEDICT (CC BY-SA 4.0; solo se tomó la palabra, no las definiciones), y las fábulas con origen clásico también por su aparición en el índice del libro «中国成语故事一百篇» (solo como índice: qué chengyu y de qué obra; nada de su traducción ni de sus notas). Los significados, los ejemplos, los orígenes y los temas están escritos con palabras propias y quedan `pendiente` de revisión del chino.
