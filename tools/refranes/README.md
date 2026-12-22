# 谚语 Frases largas — cómo se arma y cómo agregar una

Las frases largas de Aprender → 🧩 Refranes (módulo `Clasicos-Refranes`) salen de **una sola fuente**, igual que los chengyu:

```
tools/refranes/fuente.json ──► node tools/build-refranes.js ──► refranes-largas.js         (GENERADO: no se edita a mano)
                                                             └─► docs/revision-refranes.md  (hoja de revisión del chino)
tools/check-refranes.js  regenera todo, lo compara y valida (largo, tradicional, ejemplo, hueco, temas, ids, registro en la app)
```

Hoy son **47 frases en 6 temas** (💪 esfuerzo, 📚 aprender, 🤝 la gente, 🌦️ la vida, ⚠️ advertencias, 🗣️ decir y hacer).
Todo el chino está `pendiente` de revisión nativa y con nivel `aprox`. El chino de los títulos de tema es nuestro.

## Reglas de cada entrada

- **`id`**: `refran_NN`, explícito y para siempre (lo usan Repasar y el progreso guardado). El siguiente libre, sin reutilizar.
- **`tema`**: 1–6, de la lista `temas`. El orden de las entradas dentro de la fuente es el orden dentro de cada bloque del lector.
- **`zh` / `zhT`**: cinco caracteres chinos o más (la puntuación no cuenta), sin repetir otra frase ni un chengyu. Mismo largo en las dos escrituras.
- **`ejemplo_zh` / `ejemplo_zhT`**: una oración que contiene la frase **una sola vez**. Es lo que se ve en Repasar con la frase como hueco.
- **`ejemplo_es`** y **`hueco_es`**: la traducción y el fragmento que traduce la frase (9 palabras como mucho, aparece una vez en `ejemplo_es`), con `alternativas_es`.
- **`py`**: el de `pinyinFor`; si un polífono sale mal, se corrige con `py_corr` / `ej_py_corr` y la tabla `CORRECCIONES` de `tools/build-refranes.js`.

Después de editar: `node tools/build-refranes.js` y `node tools/check-refranes.js` (con `pip install opencc` también verifica el tradicional).
