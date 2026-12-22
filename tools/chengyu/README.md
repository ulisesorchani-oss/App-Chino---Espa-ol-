# 成语 Chengyu — cómo se arma y cómo agregar uno

El módulo «成语 Chengyu» (Aprender → 📜 Clásicos) sale de **una sola fuente**:

```
tools/chengyu/fuente.json ──► node tools/build-chengyu.js ──► classics-chengyu.js        (GENERADO: no se edita a mano)
                                                           └─► docs/revision-chengyu.md   (hoja de revisión; conserva el bloque «Constancia de revisión»)
tools/check-chengyu.js  regenera todo, lo compara y valida (nivel, tradicional, pinyin, temas, ids, registro en la app)
```

## Cómo se agrupan: por tema

El lector muestra **un bloque por tema** (hoy 6), en el orden de la lista `temas` de la fuente. El título del bloque es «emoji 中文 · español»
(por ejemplo «🌿 人生与命运 · La vida y el destino»; en tradicional, con 繁). **El chino de los títulos es nuestro y está `pendiente` de revisión.**

| Tema | Título | Chengyu |
|---|---|---|
| 1 | 🌿 人生与命运 · La vida y el destino | 10 |
| 2 | 😮 惊讶与情感 · Sorpresas y emociones | 9 |
| 3 | 🤔 学习与努力 · Aprender y esforzarse | 10 |
| 4 | ⚠️ 警示 · Advertencias | 9 |
| 5 | 🗣️ 说话与看法 · Hablar y opinar | 10 |
| 6 | 👀 描写人与事 · Describir personas y cosas | 12 |

(60 en total: los 30 primeros y la tanda 2, `chengyu_31` a `chengyu_60`. Cada tema abre con un chengyu **básico** de la tanda 2 —de HSK 1–2 en los caracteres, no listado como chengyu en HSK 1–6—, seguido de los 30 de siempre y de los 4–5 restantes de la tanda 2.)

Cada entrada de `entradas` lleva dos campos de agrupación:

- **`tema`**: el número del tema (1–6). Obligatorio. Tiene que estar en la lista fija, ningún tema puede quedar vacío y un chengyu no puede estar en dos.
- **`id`**: `chengyu_NN`, **explícito y para siempre**. No depende de la posición ni del tema: es lo que usan Repasar y el progreso guardado, así que **nunca se cambia ni se reutiliza**.

El orden de las entradas dentro de `fuente.json` es el orden **dentro de cada bloque** del lector. La práctica de Repasar y el quiz del lector salen siempre **en orden de id**
(`chengyu_01`, `chengyu_02`…), sin importar el tema.

## Agregar un chengyu nuevo

1. **Elegí el `id`**: el siguiente libre. Hoy el último es `chengyu_60`, así que el nuevo es `chengyu_61`. (Mirá el mayor `id` de `fuente.json`; no reutilices uno viejo.)
2. **Agregá UNA entrada** en `tools/chengyu/fuente.json`, dentro de `entradas`, con su `tema` (1–6), **al lugar que querés que ocupe dentro de su bloque**. Campos:

   | Campo | Qué lleva |
   |---|---|
   | `id`, `tema` | los de arriba |
   | `zh` | el chengyu en simplificado (exactamente 4 caracteres chinos) |
   | `zhT` | el mismo en tradicional: sale de **OpenCC `s2tw`** (no se escribe a mano) |
   | `py` | lo que da `pinyinFor(zh, 'hsk')` (la convención del lector); `py_diccionario` solo si difiere en el cambio de tono de 一 / 不 |
   | `nivel` | `HSK 7`, `HSK 8` o `HSK 9` si está en `data/hsk7.json` / `hsk8.json` / `hsk9.json`; si no, `aprox` (el validador lo comprueba) |
   | `literal`, `significado`, `equivalente` | en español, con voseo y **sin nombrar países** (`equivalente` es opcional) |
   | `origen` | solo si se puede dar con seguridad; si hay duda, va en `origen_nota` (solo para la hoja) |
   | `ejemplo_zh`, `ejemplo_zhT`, `ejemplo_es` | una frase con el chengyu **una sola vez** y sin ningún otro chengyu de la lista; `ejemplo_zhT` por OpenCC |
   | `hueco_es`, `alternativas_es` | `hueco_es` aparece una sola vez en `ejemplo_es` (hasta 5 palabras); es la respuesta de la práctica |
   | `revision` | **`"pendiente"`**. El chino nuevo nunca entra como «revisado» ni «nativo» |

   Lo más práctico es copiar una entrada existente y cambiarla.
3. **Regenerá**: `node tools/build-chengyu.js` (actualiza `classics-chengyu.js` y la hoja `docs/revision-chengyu.md`). **No edites `classics-chengyu.js` a mano.**
4. **Anotá el chengyu en las dos tablas literales** (a propósito, independientes del build: así un cambio que no se decidió queda en rojo):
   - `tools/check-chengyu.js` → `REPARTO`: una línea `['zh', N]` en la fila de su tema, en el mismo orden que en la fuente.
   - `tests/clasico-chengyu.test.js` → `REP`: su `zh` en la lista de su tema (y `N_GOLD` no cambia salvo que su frase tenga un valor de pinyin literal).
5. **Validá**: `node tools/check-chengyu.js` (con `pip install opencc` también verifica el tradicional; sin eso queda «PARCIAL», nunca verde) y `node tests/run-all.js clasico-chengyu check-chengyu`.
6. **Versiones**: subí `VERSION` en `sw.js` y el `?v=` de `classics-chengyu.js` en `index.html`; el módulo ya está en el PRECACHE.

### Un tema nuevo (raro)

Agregá `{ n, emoji, es, zh, zhT }` al final de `temas` en la fuente (`zhT` por OpenCC; el `zh` queda `pendiente`), a `TEMAS` en `tools/check-chengyu.js` y a `TIT` y `REP` en el test. Mismo procedimiento.

## Qué NO se toca desde acá

El SRS, `checkAnswer`, la estrategia de caché, `classics-reader.js`, `classics.js` y `data-embedded.js`: el módulo entra solo por `classics-chengyu.js`
(se carga entre `data-embedded.js` y `app.js`). Los otros 9 clásicos y su práctica no cambian (el validador lo comprueba).

La revisión del chino (frases, pinyin, títulos de los temas) está en `docs/revision-chengyu.md`; ahí se anota cuando una persona lo revise.
