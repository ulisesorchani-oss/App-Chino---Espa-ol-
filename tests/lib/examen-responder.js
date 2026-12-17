// Responde el ítem actual de la práctica tipo examen (ExamDebug) desde un test de Playwright.
// v277: HSK 4 y HSK 5 mezclan banco + texto, así que en el camino hacia el texto aparecen ítems de «Ordenar»
// (fichas, sin #ex-opts). Este ayudante sirve para todos los tipos:
//   · con opciones (escuchar, diálogo, completar, lectura, texto): toca la correcta ('right') u otra ('wrong');
//   · «Ordenar»: toca las fichas en el orden correcto ('right') o al revés ('wrong') y aprieta «Comprobar».
// Devuelve el tipo del ítem que respondió. No avanza: después hay que tocar #ex-next.
'use strict';
async function responderItem(p, mode) {
    const it = await p.evaluate(() => {
        const S = ExamDebug.state(), x = S.items[S.idx];
        return { type: x.type, chips: x.chips || null, words: x.words || null, r: x.opts ? x.opts.findIndex((o) => o.ok) : -1, n: x.opts ? x.opts.length : 0 };
    });
    if (it.type === 'order') {
        const meta = mode === 'wrong' ? it.words.slice().reverse() : it.words;
        const usadas = new Set();
        for (const w of meta) {
            const j = it.chips.findIndex((c, i) => !usadas.has(i) && c === w);
            usadas.add(j);
            await p.click('#ex-pool .ex-chip[data-i="' + j + '"]');
        }
        await p.click('#ex-check'); await p.waitForTimeout(60);
        return it.type;
    }
    const pick = mode === 'wrong' ? [...Array(it.n).keys()].find((x) => x !== it.r) : it.r;
    await p.click('#ex-opts .lq-opt[data-i="' + pick + '"]'); await p.waitForTimeout(60);
    return it.type;
}
module.exports = { responderItem };
