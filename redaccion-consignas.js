// ============================================================
// redaccion-consignas.js — Datos de «Redacción» (Practicar → ✍️ Redacción; la pantalla es redaccion.js)
// ============================================================
// Consignas de escritura tipo examen para docentes de chino: preguntas abiertas como las de una prueba
// escrita de idoneidad (简答题, 辨析题, 材料分析题, 论述题, 教案设计题, 活动设计题, 写作题). Son PRÁCTICA:
// redacción propia, no copiadas de exámenes reales. La app no corrige: muestra la consigna, el largo, el
// tiempo y los conectores; el texto se corrige afuera (lo copia el botón «Copiar para corregir»).
//
// CÓMO SUMAR UN LOTE: agregá un objeto al final del array (o, en otro archivo cargado DESPUÉS de este,
// `window.REDACCION_LOTES = (window.REDACCION_LOTES || []).concat([{ … }])`). La pantalla los lista en orden.
//   id         único entre lotes (ej. 'lote-2'); los borradores se guardan por id de CONSIGNA, no de lote
//   titulo     lo que se ve en la lista (ej. 'Lote 2')
//   sub        una línea opcional bajo el título
//   revision   'pendiente' | 'revisado' | 'nativo' (el chino de las consignas; igual que el resto de la app)
//   consejo    opcional: una línea de consejo al pie del lote
//   consignas  [{ id, tipo, tipoEs, largo, min, zh, material?, partes?, usa?, estructura? }]
//     id         único en TODA la app (ej. 'r2-01'); con él se guarda el borrador: no lo cambies después de publicar
//     tipo       nombre chino del tipo de pregunta (ej. '简答题')
//     tipoEs     el mismo en español, corto (ej. 'Respuesta breve')
//     largo      largo pedido, en 字: un número (≈ ese largo) o [desde, hasta]; null si la consigna no lo fija
//     min        minutos sugeridos (el reloj cuenta para atrás desde acá)
//     zh         la consigna (lo que se pide)
//     material   opcional: texto o caso que la consigna analiza (se muestra arriba, aparte)
//     partes     opcional: las partes que hay que escribir (教案, actividad…), en chino
//     usa        opcional: conectores para practicar; «…» separa las partes de un conector partido (不仅…而且)
//     estructura opcional: id de una entrada de `estructuras` (se ofrece como «Ver la estructura»)
//   estructuras [{ id, zh, es, pasos: [{ zh, es }] }]  esqueletos para escribir rápido
//   frases      ['以学生为中心', …]  frases docentes para tener a mano
// tools/check-redaccion.js valida todo esto (ids, campos, conectores, estructuras) y corre en la CI.
// ============================================================
window.REDACCION_LOTES = (window.REDACCION_LOTES || []).concat([
    {
        id: 'lote-1',
        titulo: 'Lote 1',
        sub: 'Temas docentes · de la más corta a la más larga',
        revision: 'pendiente',
        consejo: 'Una consigna por día, con reloj. El fin de semana, reescribí la peor de la semana con las correcciones.',
        consignas: [
            {
                id: 'r1-01', tipo: '简答题', tipoEs: 'Respuesta breve', largo: [150, 200], min: 15,
                zh: '简述在小学低年级汉语课上使用游戏教学的好处和需要注意的问题。',
                usa: ['不仅…而且', '由于', '一旦…就'], estructura: 'argumentar'
            },
            {
                id: 'r1-02', tipo: '辨析题', tipoEs: 'Verdadero o falso, con razones', largo: 200, min: 15,
                zh: '判断正误并说明理由："学生年龄越小，越应该先学拼音，再学汉字。"',
                usa: ['尽管…但是', '因此', '毕竟'], estructura: 'argumentar'
            },
            {
                id: 'r1-03', tipo: '材料分析题', tipoEs: 'Análisis de un caso', largo: 300, min: 25,
                material: '二年级学生马丁上课时很少说中文，老师一提问他就低下头，可是下课后和同学用西班牙语聊得很开心。',
                zh: '请分析原因，并提出至少三条教学建议。',
                usa: ['之所以…是因为', '既然…就', '从而'], estructura: 'argumentar'
            },
            {
                id: 'r1-04', tipo: '论述题', tipoEs: 'Ensayo argumentativo', largo: 400, min: 35,
                zh: '结合阿中双语学校的特点，论述教师应该怎样培养学生的跨文化意识。',
                usa: ['随着', '一方面…另一方面', '由此可见'], estructura: 'argumentar'
            },
            {
                id: 'r1-05', tipo: '教案设计题', tipoEs: 'Plan de clase', largo: null, min: 40,
                zh: '为三年级设计一节40分钟的汉语课《我的家人》。',
                partes: ['教学目标', '教学重点和难点', '教学准备', '教学过程（导入、新授、练习、小结、作业）', '板书设计'],
                estructura: 'plan'
            },
            {
                id: 'r1-06', tipo: '活动设计题', tipoEs: 'Diseño de una actividad', largo: 250, min: 20,
                zh: '春节前，为四年级学生设计一个中国文化活动（写春联、包饺子或剪纸任选一个）。',
                partes: ['活动目标', '准备', '步骤', '评价方式'],
                estructura: 'plan'
            },
            {
                id: 'r1-07', tipo: '简答题', tipoEs: 'Respuesta breve', largo: 200, min: 15,
                zh: '课间你发现一个学生经常被同学嘲笑、排挤。作为班主任，你会怎么做？请按步骤说明。',
                usa: ['首先…其次…最后', '不得不', '以免'], estructura: 'argumentar'
            },
            {
                id: 'r1-08', tipo: '写作题', tipoEs: 'Composición', largo: 500, min: 45,
                zh: '以"耐心"为话题，结合你的学习或教学经历写一篇文章，题目自拟。',
                estructura: 'argumentar'
            }
        ],
        estructuras: [
            {
                id: 'argumentar', zh: '论述 · 材料分析', es: 'Para opinar, analizar un caso o responder breve',
                pasos: [
                    { zh: '先亮观点', es: 'Primero tu postura, en una o dos oraciones' },
                    { zh: '分析原因（首先、其次、此外）', es: 'Las razones, en orden' },
                    { zh: '提出建议', es: 'Tus propuestas concretas' },
                    { zh: '综上所述 + 一句总结', es: 'Cierre: 综上所述 y una frase que resuma' }
                ]
            },
            {
                id: 'plan', zh: '教案 · 活动设计', es: 'Para un plan de clase o una actividad',
                pasos: [
                    { zh: '教学目标（知识与技能 · 过程与方法 · 情感态度与价值观）', es: 'Los objetivos, en sus tres dimensiones' },
                    { zh: '重点 / 难点', es: 'Qué es lo central y qué va a costar' },
                    { zh: '准备', es: 'Materiales y preparación' },
                    { zh: '过程（每步写"教师做什么 + 学生做什么 + 设计意图"）', es: 'Cada paso: qué hace el docente, qué hacen los alumnos y para qué' },
                    { zh: '板书', es: 'Qué queda escrito en el pizarrón' },
                    { zh: '作业', es: 'La tarea' }
                ]
            }
        ],
        frases: ['以学生为中心', '激发学习兴趣', '因材施教', '循序渐进', '寓教于乐', '小组合作', '及时反馈', '创设情境',
            '营造良好的课堂氛围', '培养……能力', '尊重学生的个体差异', '家校合作']
    }
]);
