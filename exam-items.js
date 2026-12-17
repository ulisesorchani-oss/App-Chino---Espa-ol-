// ============================================================
// exam-items.js — Banco de ítems escritos de la práctica tipo examen
// ============================================================
// Archivo ADITIVO de datos (patrón lessons-tocfl.js): lo lee exam-practice.js.
// Por nivel (TOCFL-Prep, TOCFL-A1, HSK1, HSK2; HSK4 y HSK5 desde v277):
//   · dialogues (6): { id, lines: [{ who: 'a'|'b', zh, zhT, es }], q: { es, opts } }
//       4 a 6 líneas de dos voces + una pregunta en español con 3 opciones.
//   · readings (6):  { id, zh, zhT, es, q: { es, opts } }
//       texto corto + pregunta en español con 3 opciones.
//   · orders (9 a 12 por nivel): { id, zh, zhT, es, w, wT, alt?, altT?, st }
//       oración de UNA sola cláusula (sin puntuación). w / wT = las FICHAS escritas a mano
//       (simplificado / tradicional; de 3 a 9) y su concatenación es la oración. El orden correcto
//       es el original MÁS los de alt / altT (otro orden de las MISMAS fichas, revisado una por una).
//       st: 'ok' = revisada y activa · 'pend' = espera la confirmación del revisor: NO sale en las
//       tandas. Las tandas sacan 3 por nivel con una baraja guardada ('ac_order_deck_v1').
//       No se toman oraciones de las lecciones.
//   · clozes (HSK2 y HSK3, v274): { id, zh, zhT, es, opts: [{ z, t, p, e, a? }], g? }
//       oración con UN hueco (___) para «📖 Completar», mismo formato que el quiz de las lecciones:
//       opts[0] es la correcta; z / t = palabra en simplificado / tradicional, p = pinyin, e = glosa
//       (las tres del vocabulario HSK de data-embedded.js), a = alternativas aceptadas. g = el punto
//       de gramática que practica (正在, 被, 跟…一样, 越来越, 除了, 为了, 一…就…). Sale cerca de la mitad
//       de «Completar» del nivel; el resto sigue saliendo del quiz de las lecciones.
//       HSK3 solo trae clozes: su tanda sigue siendo la de lecturas (sin diálogos ni «Ordenar»).
//   · HSK4 y HSK5 (v277): banco completo (12 diálogos, 10 lecturas, 15 para ordenar y 31 clozes por nivel)
//       con 4 opciones en vez de 3 (como el examen). Su tanda MEZCLA este banco con un texto largo de
//       lecturas (exam-practice.js, MIX_TX). En HSK5 la pregunta de diálogos y lecturas también va en
//       chino: q.zh / q.zhT y q.optsZh / q.optsZhT, alineadas con q.opts (q.opts[0] sigue siendo la correcta).
//       Tema: vida cotidiana, estudio y escuela (útil para la prueba de idoneidad docente).
//       Comprobación: tools/check-oraciones-hsk.js (cobertura de caracteres, hueco, tradicional, voseo).
// q.opts[0] es la correcta; el orden visible se baraja en cada sesión.
// zh = simplificado, zhT = tradicional (se muestra el de la escritura de la
// familia: TOCFL tradicional, HSK simplificado, salvo elección explícita 简/繁).
// Traducciones al español rioplatense (voseo).
// Control de nivel: cada ítem se escribió con el vocabulario del nivel (A1 usa
// Prep + A1) y se verificó que TODOS sus caracteres estén en ese vocabulario
// (cobertura 100 %; HSK2 usa HSK 1 + 2, HSK3 usa HSK 1 a 3, HSK4 de 1 a 4 y HSK5 de 1 a 5). Al sumar ítems,
// repetir esa verificación. El tradicional de HSK4 y HSK5 se pasó con opencc (cn→tw) y se cotejó con el vocabulario.
// El chino de HSK2, de los clozes de HSK3 (v274) y de HSK4 y HSK5 (v277) no tuvo revisión nativa todavía.
// ============================================================
window.EXAM_ITEMS = {
 "TOCFL-Prep": {
  "dialogues": [
   {
    "id": "prep-d1",
    "lines": [
     {
      "who": "a",
      "zh": "请问，这个多少钱？",
      "zhT": "請問，這個多少錢？",
      "es": "Disculpe, ¿cuánto cuesta esto?"
     },
     {
      "who": "b",
      "zh": "一个十五块。",
      "zhT": "一個十五塊。",
      "es": "Quince yuanes cada uno."
     },
     {
      "who": "a",
      "zh": "太贵了。有没有便宜的？",
      "zhT": "太貴了。有沒有便宜的？",
      "es": "Es muy caro. ¿Tiene alguno más barato?"
     },
     {
      "who": "b",
      "zh": "这个八块。",
      "zhT": "這個八塊。",
      "es": "Este cuesta ocho."
     },
     {
      "who": "a",
      "zh": "好，我买两个。",
      "zhT": "好，我買兩個。",
      "es": "Bien, llevo dos."
     }
    ],
    "q": {
     "es": "¿Cuánto cuesta cada uno de los que compra?",
     "opts": [
      "Ocho yuanes",
      "Quince yuanes",
      "Dos yuanes"
     ]
    }
   },
   {
    "id": "prep-d2",
    "lines": [
     {
      "who": "a",
      "zh": "你叫什么名字？",
      "zhT": "你叫什麼名字？",
      "es": "¿Cómo te llamás?"
     },
     {
      "who": "b",
      "zh": "我叫大明。你呢？",
      "zhT": "我叫大明。你呢？",
      "es": "Me llamo Daming. ¿Y vos?"
     },
     {
      "who": "a",
      "zh": "我姓高。你今年几岁？",
      "zhT": "我姓高。你今年幾歲？",
      "es": "Mi apellido es Gao. ¿Cuántos años tenés?"
     },
     {
      "who": "b",
      "zh": "我今年十岁。你呢？",
      "zhT": "我今年十歲。你呢？",
      "es": "Tengo diez años. ¿Y vos?"
     },
     {
      "who": "a",
      "zh": "我也十岁。我们都是学生。",
      "zhT": "我也十歲。我們都是學生。",
      "es": "Yo también tengo diez. Los dos somos estudiantes."
     }
    ],
    "q": {
     "es": "¿Cuántos años tienen?",
     "opts": [
      "Diez los dos",
      "Diez y once",
      "Once los dos"
     ]
    }
   },
   {
    "id": "prep-d3",
    "lines": [
     {
      "who": "a",
      "zh": "你想吃什么？",
      "zhT": "你想吃什麼？",
      "es": "¿Qué querés comer?"
     },
     {
      "who": "b",
      "zh": "我想吃面。你呢？",
      "zhT": "我想吃麵。你呢？",
      "es": "Quiero fideos. ¿Y vos?"
     },
     {
      "who": "a",
      "zh": "我要一碗汤和一个蛋。",
      "zhT": "我要一碗湯和一個蛋。",
      "es": "Quiero un cuenco de sopa y un huevo."
     },
     {
      "who": "b",
      "zh": "你喝水还是茶？",
      "zhT": "你喝水還是茶？",
      "es": "¿Tomás agua o té?"
     },
     {
      "who": "a",
      "zh": "我喝茶。",
      "zhT": "我喝茶。",
      "es": "Tomo té."
     }
    ],
    "q": {
     "es": "¿Qué toma la persona A?",
     "opts": [
      "Té",
      "Agua",
      "Café"
     ]
    }
   },
   {
    "id": "prep-d4",
    "lines": [
     {
      "who": "a",
      "zh": "现在几点？",
      "zhT": "現在幾點？",
      "es": "¿Qué hora es?"
     },
     {
      "who": "b",
      "zh": "现在两点半。",
      "zhT": "現在兩點半。",
      "es": "Son las dos y media."
     },
     {
      "who": "a",
      "zh": "你下午有课吗？",
      "zhT": "你下午有課嗎？",
      "es": "¿Tenés clase por la tarde?"
     },
     {
      "who": "b",
      "zh": "有，三点上课。你呢？",
      "zhT": "有，三點上課。你呢？",
      "es": "Sí, tengo clase a las tres. ¿Y vos?"
     },
     {
      "who": "a",
      "zh": "我没有课。我想去公园玩。",
      "zhT": "我沒有課。我想去公園玩。",
      "es": "Yo no tengo. Quiero ir a jugar al parque."
     }
    ],
    "q": {
     "es": "¿A qué hora tiene clase la persona B?",
     "opts": [
      "A las tres",
      "A las dos y media",
      "A las cinco"
     ]
    }
   },
   {
    "id": "prep-d5",
    "lines": [
     {
      "who": "a",
      "zh": "今天天气怎么样？",
      "zhT": "今天天氣怎麼樣？",
      "es": "¿Cómo está el tiempo hoy?"
     },
     {
      "who": "b",
      "zh": "很冷，还下雨。",
      "zhT": "很冷，還下雨。",
      "es": "Hace mucho frío y además llueve."
     },
     {
      "who": "a",
      "zh": "那我们不去公园了。",
      "zhT": "那我們不去公園了。",
      "es": "Entonces no vamos al parque."
     },
     {
      "who": "b",
      "zh": "好，我们在家看电影吧。",
      "zhT": "好，我們在家看電影吧。",
      "es": "Bueno, miremos una película en casa."
     }
    ],
    "q": {
     "es": "¿Qué deciden hacer?",
     "opts": [
      "Ver una película en casa",
      "Ir al parque",
      "Salir a comer"
     ]
    }
   },
   {
    "id": "prep-d6",
    "lines": [
     {
      "who": "a",
      "zh": "请问，公园在哪里？",
      "zhT": "請問，公園在哪裡？",
      "es": "Disculpe, ¿dónde queda el parque?"
     },
     {
      "who": "b",
      "zh": "在学校的旁边。",
      "zhT": "在學校的旁邊。",
      "es": "Al lado de la escuela."
     },
     {
      "who": "a",
      "zh": "我怎么走？",
      "zhT": "我怎麼走？",
      "es": "¿Cómo llego?"
     },
     {
      "who": "b",
      "zh": "你坐公共汽车，十分钟就到。",
      "zhT": "你坐公共汽車，十分鐘就到。",
      "es": "Tomá el colectivo: en diez minutos llegás."
     },
     {
      "who": "a",
      "zh": "谢谢！",
      "zhT": "謝謝！",
      "es": "¡Gracias!"
     }
    ],
    "q": {
     "es": "¿Cómo se llega al parque?",
     "opts": [
      "En colectivo, diez minutos",
      "A pie, cinco minutos",
      "En taxi, veinte minutos"
     ]
    }
   }
  ],
  "readings": [
   {
    "id": "prep-r1",
    "zh": "我家有五个人：爸爸、妈妈、哥哥、妹妹和我。我爸爸是医生，我妈妈是老师。我哥哥是大学生。",
    "zhT": "我家有五個人：爸爸、媽媽、哥哥、妹妹和我。我爸爸是醫生，我媽媽是老師。我哥哥是大學生。",
    "es": "En mi casa somos cinco: papá, mamá, mi hermano mayor, mi hermana menor y yo. Mi papá es médico y mi mamá es maestra. Mi hermano mayor es universitario.",
    "q": {
     "es": "¿Quién es médico?",
     "opts": [
      "El papá",
      "La mamá",
      "El hermano mayor"
     ]
    }
   },
   {
    "id": "prep-r2",
    "zh": "我每天早上七点起床，七点半吃早饭。然后我去学校上课。下午四点我回家。",
    "zhT": "我每天早上七點起床，七點半吃早飯。然後我去學校上課。下午四點我回家。",
    "es": "Todos los días me levanto a las siete de la mañana y desayuno a las siete y media. Después voy a la escuela a tomar clase. A las cuatro de la tarde vuelvo a casa.",
    "q": {
     "es": "¿A qué hora se levanta?",
     "opts": [
      "A las siete",
      "A las siete y media",
      "A las cuatro"
     ]
    }
   },
   {
    "id": "prep-r3",
    "zh": "我喜欢吃水果。我最喜欢香蕉。我不喜欢吃肉，也不喝牛奶。",
    "zhT": "我喜歡吃水果。我最喜歡香蕉。我不喜歡吃肉，也不喝牛奶。",
    "es": "Me gusta comer fruta. Mi favorita es la banana. No me gusta la carne y tampoco tomo leche.",
    "q": {
     "es": "¿Qué fruta le gusta más?",
     "opts": [
      "La banana",
      "La manzana",
      "La naranja"
     ]
    }
   },
   {
    "id": "prep-r4",
    "zh": "我是学生。我的学校很大，学校旁边有一个公园。下课以后，我们常常在公园玩。",
    "zhT": "我是學生。我的學校很大，學校旁邊有一個公園。下課以後，我們常常在公園玩。",
    "es": "Soy estudiante. Mi escuela es muy grande y al lado hay un parque. Después de clase, jugamos seguido en el parque.",
    "q": {
     "es": "¿Dónde juegan después de clase?",
     "opts": [
      "En el parque",
      "En el aula",
      "En su casa"
     ]
    }
   },
   {
    "id": "prep-r5",
    "zh": "这个星期天我不上课。我想和朋友去看电影，然后一起吃饭。晚上我回家。",
    "zhT": "這個星期天我不上課。我想和朋友去看電影，然後一起吃飯。晚上我回家。",
    "es": "Este domingo no tengo clase. Quiero ir al cine con mis amigos y después comer juntos. A la noche vuelvo a casa.",
    "q": {
     "es": "¿Qué hace después del cine?",
     "opts": [
      "Come con sus amigos",
      "Vuelve a casa",
      "Va al parque"
     ]
    }
   },
   {
    "id": "prep-r6",
    "zh": "这件衣服很新，也很漂亮，可是太贵了。那件旧的很便宜，只要五十块。我买那件。",
    "zhT": "這件衣服很新，也很漂亮，可是太貴了。那件舊的很便宜，只要五十塊。我買那件。",
    "es": "Esta prenda es nueva y muy linda, pero es demasiado cara. Aquella usada es barata: cuesta solo cincuenta yuanes. Compro aquella.",
    "q": {
     "es": "¿Qué prenda compra?",
     "opts": [
      "La vieja y barata",
      "La nueva y cara",
      "Las dos"
     ]
    }
   }
  ],
  "orders": [
   {
    "id": "prep-o2",
    "zh": "他有两个孩子",
    "zhT": "他有兩個孩子",
    "es": "Tiene dos hijos.",
    "w": [
     "他有",
     "两个",
     "孩子"
    ],
    "wT": [
     "他有",
     "兩個",
     "孩子"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o3",
    "zh": "这本书很便宜",
    "zhT": "這本書很便宜",
    "es": "Este libro es muy barato.",
    "w": [
     "这本书",
     "很",
     "便宜"
    ],
    "wT": [
     "這本書",
     "很",
     "便宜"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o7",
    "zh": "那个学生很高",
    "zhT": "那個學生很高",
    "es": "Ese estudiante es muy alto.",
    "w": [
     "那个",
     "学生",
     "很高"
    ],
    "wT": [
     "那個",
     "學生",
     "很高"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o4",
    "zh": "我喜欢吃水果",
    "zhT": "我喜歡吃水果",
    "es": "Me gusta comer fruta.",
    "w": [
     "我",
     "喜欢",
     "吃",
     "水果"
    ],
    "wT": [
     "我",
     "喜歡",
     "吃",
     "水果"
    ],
    "alt": [
     "水果我喜欢吃"
    ],
    "altT": [
     "水果我喜歡吃"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o5",
    "zh": "弟弟想喝牛奶",
    "zhT": "弟弟想喝牛奶",
    "es": "Mi hermano menor quiere tomar leche.",
    "w": [
     "弟弟",
     "想喝",
     "牛奶"
    ],
    "wT": [
     "弟弟",
     "想喝",
     "牛奶"
    ],
    "alt": [
     "牛奶弟弟想喝"
    ],
    "altT": [
     "牛奶弟弟想喝"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o8",
    "zh": "我可以坐这里吗",
    "zhT": "我可以坐這裡嗎",
    "es": "¿Puedo sentarme aquí?",
    "w": [
     "我",
     "可以",
     "坐",
     "这里",
     "吗"
    ],
    "wT": [
     "我",
     "可以",
     "坐",
     "這裡",
     "嗎"
    ],
    "alt": [
     "这里我可以坐吗"
    ],
    "altT": [
     "這裡我可以坐嗎"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o9",
    "zh": "这碗面很好吃",
    "zhT": "這碗麵很好吃",
    "es": "Estos fideos están muy ricos.",
    "w": [
     "这碗",
     "面",
     "很",
     "好吃"
    ],
    "wT": [
     "這碗",
     "麵",
     "很",
     "好吃"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o10",
    "zh": "教室里有很多学生",
    "zhT": "教室裡有很多學生",
    "es": "En el aula hay muchos estudiantes.",
    "w": [
     "教室",
     "里",
     "有",
     "很多学生"
    ],
    "wT": [
     "教室",
     "裡",
     "有",
     "很多學生"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o11",
    "zh": "你家有几个房间",
    "zhT": "你家有幾個房間",
    "es": "¿Cuántas habitaciones tiene tu casa?",
    "w": [
     "你家",
     "有",
     "几个房间"
    ],
    "wT": [
     "你家",
     "有",
     "幾個房間"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o12",
    "zh": "我的电脑很新",
    "zhT": "我的電腦很新",
    "es": "Mi computadora es muy nueva.",
    "w": [
     "我的",
     "电脑",
     "很",
     "新"
    ],
    "wT": [
     "我的",
     "電腦",
     "很",
     "新"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o13",
    "zh": "他的手机很旧",
    "zhT": "他的手機很舊",
    "es": "Su celular es muy viejo.",
    "w": [
     "他的",
     "手机",
     "很",
     "旧"
    ],
    "wT": [
     "他的",
     "手機",
     "很",
     "舊"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o14",
    "zh": "这个蛋糕很甜",
    "zhT": "這個蛋糕很甜",
    "es": "Esta torta es muy dulce.",
    "w": [
     "这个",
     "蛋糕",
     "很",
     "甜"
    ],
    "wT": [
     "這個",
     "蛋糕",
     "很",
     "甜"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o15",
    "zh": "桌子上有一本书",
    "zhT": "桌子上有一本書",
    "es": "Hay un libro sobre la mesa.",
    "w": [
     "桌子",
     "上",
     "有",
     "一本书"
    ],
    "wT": [
     "桌子",
     "上",
     "有",
     "一本書"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o16",
    "zh": "我有两个弟弟",
    "zhT": "我有兩個弟弟",
    "es": "Tengo dos hermanos menores.",
    "w": [
     "我",
     "有",
     "两个弟弟"
    ],
    "wT": [
     "我",
     "有",
     "兩個弟弟"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o17",
    "zh": "桌子上有三杯咖啡",
    "zhT": "桌子上有三杯咖啡",
    "es": "Sobre la mesa hay tres cafés.",
    "w": [
     "桌子",
     "上",
     "有",
     "三杯咖啡"
    ],
    "wT": [
     "桌子",
     "上",
     "有",
     "三杯咖啡"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o18",
    "zh": "请你坐在这里",
    "zhT": "請你坐在這裡",
    "es": "Por favor, sentate aquí.",
    "w": [
     "请",
     "你",
     "坐在",
     "这里"
    ],
    "wT": [
     "請",
     "你",
     "坐在",
     "這裡"
    ],
    "st": "ok"
   },
   {
    "id": "prep-o19",
    "zh": "我是昨天来的",
    "zhT": "我是昨天來的",
    "es": "Vine ayer.",
    "w": [
     "我是",
     "昨天",
     "来",
     "的"
    ],
    "wT": [
     "我是",
     "昨天",
     "來",
     "的"
    ],
    "st": "ok"
   }
  ]
 },
 "TOCFL-A1": {
  "dialogues": [
   {
    "id": "a1-d1",
    "lines": [
     {
      "who": "a",
      "zh": "喂，你这个周末有空吗？",
      "zhT": "喂，你這個週末有空嗎？",
      "es": "¿Hola? ¿Tenés tiempo este fin de semana?"
     },
     {
      "who": "b",
      "zh": "有，你想做什么？",
      "zhT": "有，你想做什麼？",
      "es": "Sí, ¿qué querés hacer?"
     },
     {
      "who": "a",
      "zh": "我们去看电影，好不好？",
      "zhT": "我們去看電影，好不好？",
      "es": "Vamos a ver una película, ¿te parece?"
     },
     {
      "who": "b",
      "zh": "好啊。几点？",
      "zhT": "好啊。幾點？",
      "es": "Dale. ¿A qué hora?"
     },
     {
      "who": "a",
      "zh": "下午两点，在电影院见面。",
      "zhT": "下午兩點，在電影院見面。",
      "es": "A las dos de la tarde, nos encontramos en el cine."
     }
    ],
    "q": {
     "es": "¿Dónde se van a encontrar?",
     "opts": [
      "En el cine",
      "En la biblioteca",
      "En la casa de B"
     ]
    }
   },
   {
    "id": "a1-d2",
    "lines": [
     {
      "who": "a",
      "zh": "请问，图书馆在哪里？",
      "zhT": "請問，圖書館在哪裡？",
      "es": "Disculpe, ¿dónde queda la biblioteca?"
     },
     {
      "who": "b",
      "zh": "你往前走，到十字路口左转。",
      "zhT": "你往前走，到十字路口左轉。",
      "es": "Andá derecho y en el cruce doblá a la izquierda."
     },
     {
      "who": "a",
      "zh": "远不远？",
      "zhT": "遠不遠？",
      "es": "¿Queda lejos?"
     },
     {
      "who": "b",
      "zh": "不远，走五分钟就到。",
      "zhT": "不遠，走五分鐘就到。",
      "es": "No, caminando llegás en cinco minutos."
     },
     {
      "who": "a",
      "zh": "谢谢你！",
      "zhT": "謝謝你！",
      "es": "¡Gracias!"
     },
     {
      "who": "b",
      "zh": "不客气。",
      "zhT": "不客氣。",
      "es": "De nada."
     }
    ],
    "q": {
     "es": "¿Qué tiene que hacer en el cruce?",
     "opts": [
      "Doblar a la izquierda",
      "Doblar a la derecha",
      "Seguir derecho"
     ]
    }
   },
   {
    "id": "a1-d3",
    "lines": [
     {
      "who": "a",
      "zh": "下星期是我朋友的生日。",
      "zhT": "下星期是我朋友的生日。",
      "es": "La semana que viene es el cumpleaños de mi amigo."
     },
     {
      "who": "b",
      "zh": "你想送他什么礼物？",
      "zhT": "你想送他什麼禮物？",
      "es": "¿Qué regalo pensás darle?"
     },
     {
      "who": "a",
      "zh": "我想买一本书。",
      "zhT": "我想買一本書。",
      "es": "Quiero comprarle un libro."
     },
     {
      "who": "b",
      "zh": "这家书店的书很多，也不贵。",
      "zhT": "這家書店的書很多，也不貴。",
      "es": "Esa librería tiene muchos libros y no son caros."
     },
     {
      "who": "a",
      "zh": "好，我们现在去吧。",
      "zhT": "好，我們現在去吧。",
      "es": "Bien, vayamos ahora."
     }
    ],
    "q": {
     "es": "¿Qué piensa regalar?",
     "opts": [
      "Un libro",
      "Una camisa",
      "Una torta"
     ]
    }
   },
   {
    "id": "a1-d4",
    "lines": [
     {
      "who": "a",
      "zh": "喂，我想看病。",
      "zhT": "喂，我想看病。",
      "es": "¿Hola? Quiero ir al médico."
     },
     {
      "who": "b",
      "zh": "你哪里不舒服？",
      "zhT": "你哪裡不舒服？",
      "es": "¿Qué te pasa?"
     },
     {
      "who": "a",
      "zh": "我头痛，也很累。",
      "zhT": "我頭痛，也很累。",
      "es": "Me duele la cabeza y estoy muy cansado."
     },
     {
      "who": "b",
      "zh": "请你明天上午来医院。",
      "zhT": "請你明天上午來醫院。",
      "es": "Vení mañana por la mañana al hospital."
     },
     {
      "who": "a",
      "zh": "好，谢谢。",
      "zhT": "好，謝謝。",
      "es": "Bien, gracias."
     }
    ],
    "q": {
     "es": "¿Cuándo tiene que ir al hospital?",
     "opts": [
      "Mañana por la mañana",
      "Hoy por la tarde",
      "El domingo"
     ]
    }
   },
   {
    "id": "a1-d5",
    "lines": [
     {
      "who": "a",
      "zh": "你想喝什么？",
      "zhT": "你想喝什麼？",
      "es": "¿Qué querés tomar?"
     },
     {
      "who": "b",
      "zh": "我要一杯红茶。",
      "zhT": "我要一杯紅茶。",
      "es": "Quiero un té negro."
     },
     {
      "who": "a",
      "zh": "你要不要吃点心？",
      "zhT": "你要不要吃點心？",
      "es": "¿Querés algo para picar?"
     },
     {
      "who": "b",
      "zh": "好，我想吃冰淇淋。",
      "zhT": "好，我想吃冰淇淋。",
      "es": "Bueno, quiero un helado."
     },
     {
      "who": "a",
      "zh": "一共一百二十块。",
      "zhT": "一共一百二十塊。",
      "es": "En total son ciento veinte yuanes."
     }
    ],
    "q": {
     "es": "¿Qué quiere comer?",
     "opts": [
      "Un helado",
      "Una torta",
      "Un sándwich"
     ]
    }
   },
   {
    "id": "a1-d6",
    "lines": [
     {
      "who": "a",
      "zh": "你平常做什么运动？",
      "zhT": "你平常做什麼運動？",
      "es": "¿Qué deporte hacés normalmente?"
     },
     {
      "who": "b",
      "zh": "我喜欢游泳，也常常踢足球。",
      "zhT": "我喜歡游泳，也常常踢足球。",
      "es": "Me gusta nadar y también juego seguido al fútbol."
     },
     {
      "who": "a",
      "zh": "你周末有比赛吗？",
      "zhT": "你週末有比賽嗎？",
      "es": "¿Tenés partido este fin de semana?"
     },
     {
      "who": "b",
      "zh": "有，星期六下午。",
      "zhT": "有，星期六下午。",
      "es": "Sí, el sábado por la tarde."
     }
    ],
    "q": {
     "es": "¿Cuándo es el partido?",
     "opts": [
      "El sábado por la tarde",
      "El domingo por la mañana",
      "El viernes por la noche"
     ]
    }
   }
  ],
  "readings": [
   {
    "id": "a1-r1",
    "zh": "我的房间不大，但是很干净。里面有一张床、一张桌子和一把椅子。窗外有树，我很喜欢。",
    "zhT": "我的房間不大，但是很乾淨。裡面有一張床、一張桌子和一把椅子。窗外有樹，我很喜歡。",
    "es": "Mi habitación no es grande, pero está muy limpia. Adentro hay una cama, una mesa y una silla. Afuera de la ventana hay un árbol y me gusta mucho.",
    "q": {
     "es": "¿Qué hay afuera de la ventana?",
     "opts": [
      "Un árbol",
      "Un parque",
      "Una bicicleta"
     ]
    }
   },
   {
    "id": "a1-r2",
    "zh": "春天来了，天气不冷也不热。我喜欢和朋友去河边走路。河边有很多花和树。",
    "zhT": "春天來了，天氣不冷也不熱。我喜歡和朋友去河邊走路。河邊有很多花和樹。",
    "es": "Llegó la primavera y el clima no es ni frío ni caliente. Me gusta ir a caminar con mis amigos junto al río. Junto al río hay muchas flores y árboles.",
    "q": {
     "es": "¿Qué hay junto al río?",
     "opts": [
      "Muchas flores y árboles",
      "Muchas tiendas",
      "Un parque grande"
     ]
    }
   },
   {
    "id": "a1-r3",
    "zh": "今天我写信给朋友。我明天去邮局寄信，然后去银行。",
    "zhT": "今天我寫信給朋友。我明天去郵局寄信，然後去銀行。",
    "es": "Hoy le escribo una carta a mi amigo. Mañana voy al correo a enviarla y después al banco.",
    "q": {
     "es": "¿A dónde va primero mañana?",
     "opts": [
      "Al correo",
      "Al banco",
      "A la casa de su amigo"
     ]
    }
   },
   {
    "id": "a1-r4",
    "zh": "我的爸爸是司机，他每天早上六点上班。我的妈妈是护士，在医院工作。妈妈下班以后很累。",
    "zhT": "我的爸爸是司機，他每天早上六點上班。我的媽媽是護士，在醫院工作。媽媽下班以後很累。",
    "es": "Mi papá es conductor y empieza a trabajar todos los días a las seis de la mañana. Mi mamá es enfermera y trabaja en un hospital. Después del trabajo, mi mamá está muy cansada.",
    "q": {
     "es": "¿Dónde trabaja la mamá?",
     "opts": [
      "En un hospital",
      "En una oficina",
      "En un banco"
     ]
    }
   },
   {
    "id": "a1-r5",
    "zh": "我想买一件新外套。这件外套很轻，也很漂亮，可是有点贵。我想一想，然后再决定。",
    "zhT": "我想買一件新外套。這件外套很輕，也很漂亮，可是有點貴。我想一想，然後再決定。",
    "es": "Quiero comprar un abrigo nuevo. Este abrigo es liviano y muy lindo, pero un poco caro. Lo voy a pensar y después decido.",
    "q": {
     "es": "¿Qué hace al final?",
     "opts": [
      "Lo piensa y decide después",
      "Lo compra enseguida",
      "Ya no lo quiere"
     ]
    }
   },
   {
    "id": "a1-r6",
    "zh": "我们去台北旅行。我们坐火车，两个小时就到。我们在旅馆住两天，也参观了很多地方。",
    "zhT": "我們去台北旅行。我們坐火車，兩個小時就到。我們在旅館住兩天，也參觀了很多地方。",
    "es": "Viajamos a Taipéi. Vamos en tren y en dos horas llegamos. Nos quedamos dos días en un hotel y también visitamos muchos lugares.",
    "q": {
     "es": "¿Cómo viajan?",
     "opts": [
      "En tren",
      "En avión",
      "En colectivo"
     ]
    }
   }
  ],
  "orders": [
   {
    "id": "a1-o2",
    "zh": "他不想去上班",
    "zhT": "他不想去上班",
    "es": "No quiere ir a trabajar.",
    "w": [
     "他不",
     "想去",
     "上班"
    ],
    "wT": [
     "他不",
     "想去",
     "上班"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o3",
    "zh": "图书馆的书很多",
    "zhT": "圖書館的書很多",
    "es": "La biblioteca tiene muchos libros.",
    "w": [
     "图书馆",
     "的",
     "书",
     "很多"
    ],
    "wT": [
     "圖書館",
     "的",
     "書",
     "很多"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o5",
    "zh": "这家商店的衣服很便宜",
    "zhT": "這家商店的衣服很便宜",
    "es": "La ropa de esta tienda es muy barata.",
    "w": [
     "这家",
     "商店",
     "的",
     "衣服",
     "很",
     "便宜"
    ],
    "wT": [
     "這家",
     "商店",
     "的",
     "衣服",
     "很",
     "便宜"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o8",
    "zh": "请你把窗关上",
    "zhT": "請你把窗關上",
    "es": "Por favor, cerrá la ventana.",
    "w": [
     "请",
     "你",
     "把",
     "窗",
     "关上"
    ],
    "wT": [
     "請",
     "你",
     "把",
     "窗",
     "關上"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o4",
    "zh": "我想看那部电影",
    "zhT": "我想看那部電影",
    "es": "Quiero ver esa película.",
    "w": [
     "我想",
     "看",
     "那部",
     "电影"
    ],
    "wT": [
     "我想",
     "看",
     "那部",
     "電影"
    ],
    "alt": [
     "那部电影我想看"
    ],
    "altT": [
     "那部電影我想看"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o7",
    "zh": "我朋友喜欢吃辣的",
    "zhT": "我朋友喜歡吃辣的",
    "es": "A mi amigo le gusta comer picante.",
    "w": [
     "我",
     "朋友",
     "喜欢",
     "吃",
     "辣",
     "的"
    ],
    "wT": [
     "我",
     "朋友",
     "喜歡",
     "吃",
     "辣",
     "的"
    ],
    "alt": [
     "辣的我朋友喜欢吃"
    ],
    "altT": [
     "辣的我朋友喜歡吃"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o9",
    "zh": "这件外套很轻",
    "zhT": "這件外套很輕",
    "es": "Este abrigo es muy liviano.",
    "w": [
     "这件",
     "外套",
     "很",
     "轻"
    ],
    "wT": [
     "這件",
     "外套",
     "很",
     "輕"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o10",
    "zh": "老板的办公室很大",
    "zhT": "老闆的辦公室很大",
    "es": "La oficina del jefe es muy grande.",
    "w": [
     "老板的",
     "办公室",
     "很",
     "大"
    ],
    "wT": [
     "老闆的",
     "辦公室",
     "很",
     "大"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o11",
    "zh": "厨房里有很多东西",
    "zhT": "廚房裡有很多東西",
    "es": "En la cocina hay muchas cosas.",
    "w": [
     "厨房",
     "里",
     "有",
     "很多东西"
    ],
    "wT": [
     "廚房",
     "裡",
     "有",
     "很多東西"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o12",
    "zh": "这个城市很大",
    "zhT": "這個城市很大",
    "es": "Esta ciudad es muy grande.",
    "w": [
     "这个",
     "城市",
     "很",
     "大"
    ],
    "wT": [
     "這個",
     "城市",
     "很",
     "大"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o13",
    "zh": "他的头发很长",
    "zhT": "他的頭髮很長",
    "es": "Su pelo es muy largo.",
    "w": [
     "他的",
     "头发",
     "很",
     "长"
    ],
    "wT": [
     "他的",
     "頭髮",
     "很",
     "長"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o14",
    "zh": "我的房租很贵",
    "zhT": "我的房租很貴",
    "es": "Mi alquiler es muy caro.",
    "w": [
     "我的",
     "房租",
     "很",
     "贵"
    ],
    "wT": [
     "我的",
     "房租",
     "很",
     "貴"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o15",
    "zh": "冰箱里有很多水果",
    "zhT": "冰箱裡有很多水果",
    "es": "En la heladera hay mucha fruta.",
    "w": [
     "冰箱",
     "里",
     "有",
     "很多水果"
    ],
    "wT": [
     "冰箱",
     "裡",
     "有",
     "很多水果"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o16",
    "zh": "洗手间在哪里",
    "zhT": "洗手間在哪裡",
    "es": "¿Dónde está el baño?",
    "w": [
     "洗手间",
     "在",
     "哪里"
    ],
    "wT": [
     "洗手間",
     "在",
     "哪裡"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o17",
    "zh": "请你把书放在桌子上",
    "zhT": "請你把書放在桌子上",
    "es": "Por favor, poné el libro sobre la mesa.",
    "w": [
     "请",
     "你",
     "把",
     "书",
     "放在",
     "桌子上"
    ],
    "wT": [
     "請",
     "你",
     "把",
     "書",
     "放在",
     "桌子上"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o18",
    "zh": "我把手机放在家里",
    "zhT": "我把手機放在家裡",
    "es": "Dejé el celular en casa.",
    "w": [
     "我",
     "把",
     "手机",
     "放在",
     "家里"
    ],
    "wT": [
     "我",
     "把",
     "手機",
     "放在",
     "家裡"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o19",
    "zh": "他把钱包忘在家里了",
    "zhT": "他把錢包忘在家裡了",
    "es": "Se olvidó la billetera en casa.",
    "w": [
     "他",
     "把",
     "钱包",
     "忘在",
     "家里",
     "了"
    ],
    "wT": [
     "他",
     "把",
     "錢包",
     "忘在",
     "家裡",
     "了"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o20",
    "zh": "他是从台湾来的",
    "zhT": "他是從台灣來的",
    "es": "Viene de Taiwán.",
    "w": [
     "他是",
     "从",
     "台湾",
     "来",
     "的"
    ],
    "wT": [
     "他是",
     "從",
     "台灣",
     "來",
     "的"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o21",
    "zh": "我们班有二十个学生",
    "zhT": "我們班有二十個學生",
    "es": "En nuestra clase hay veinte estudiantes.",
    "w": [
     "我们班",
     "有",
     "二十个学生"
    ],
    "wT": [
     "我們班",
     "有",
     "二十個學生"
    ],
    "st": "ok"
   },
   {
    "id": "a1-o22",
    "zh": "房间里有两张床",
    "zhT": "房間裡有兩張床",
    "es": "En el cuarto hay dos camas.",
    "w": [
     "房间",
     "里",
     "有",
     "两张床"
    ],
    "wT": [
     "房間",
     "裡",
     "有",
     "兩張床"
    ],
    "st": "ok"
   }
  ]
 },
 "HSK1": {
  "dialogues": [
   {
    "id": "h1-d1",
    "lines": [
     {
      "who": "a",
      "zh": "你好，我想买书。",
      "zhT": "你好，我想買書。",
      "es": "Hola, quiero comprar libros."
     },
     {
      "who": "b",
      "zh": "你要几本？",
      "zhT": "你要幾本？",
      "es": "¿Cuántos querés?"
     },
     {
      "who": "a",
      "zh": "两本。多少钱？",
      "zhT": "兩本。多少錢？",
      "es": "Dos. ¿Cuánto es?"
     },
     {
      "who": "b",
      "zh": "二十块钱。",
      "zhT": "二十塊錢。",
      "es": "Veinte yuanes."
     },
     {
      "who": "a",
      "zh": "好的，给你钱。",
      "zhT": "好的，給你錢。",
      "es": "Bien, tomá el dinero."
     }
    ],
    "q": {
     "es": "¿Cuántos libros compra?",
     "opts": [
      "Dos",
      "Veinte",
      "Cinco"
     ]
    }
   },
   {
    "id": "h1-d2",
    "lines": [
     {
      "who": "a",
      "zh": "你叫什么名字？",
      "zhT": "你叫什麼名字？",
      "es": "¿Cómo te llamás?"
     },
     {
      "who": "b",
      "zh": "我叫小明，你呢？",
      "zhT": "我叫小明，你呢？",
      "es": "Me llamo Xiaoming. ¿Y vos?"
     },
     {
      "who": "a",
      "zh": "我叫小高。你几岁？",
      "zhT": "我叫小高。你幾歲？",
      "es": "Me llamo Xiaogao. ¿Cuántos años tenés?"
     },
     {
      "who": "b",
      "zh": "我八岁。",
      "zhT": "我八歲。",
      "es": "Tengo ocho."
     }
    ],
    "q": {
     "es": "¿Cuántos años tiene Xiaoming?",
     "opts": [
      "Ocho",
      "Siete",
      "Nueve"
     ]
    }
   },
   {
    "id": "h1-d3",
    "lines": [
     {
      "who": "a",
      "zh": "明天你去学校吗？",
      "zhT": "明天你去學校嗎？",
      "es": "¿Mañana vas a la escuela?"
     },
     {
      "who": "b",
      "zh": "不去，明天不上课。",
      "zhT": "不去，明天不上課。",
      "es": "No, mañana no hay clase."
     },
     {
      "who": "a",
      "zh": "那我们去商店吧。",
      "zhT": "那我們去商店吧。",
      "es": "Entonces vayamos a la tienda."
     },
     {
      "who": "b",
      "zh": "好，几点？",
      "zhT": "好，幾點？",
      "es": "Bueno, ¿a qué hora?"
     },
     {
      "who": "a",
      "zh": "上午十点，在学校前边见面。",
      "zhT": "上午十點，在學校前邊見面。",
      "es": "A las diez de la mañana, nos encontramos frente a la escuela."
     }
    ],
    "q": {
     "es": "¿A qué hora se encuentran?",
     "opts": [
      "A las diez de la mañana",
      "A las dos de la tarde",
      "A las ocho de la mañana"
     ]
    }
   },
   {
    "id": "h1-d4",
    "lines": [
     {
      "who": "a",
      "zh": "你想吃什么？",
      "zhT": "你想吃什麼？",
      "es": "¿Qué querés comer?"
     },
     {
      "who": "b",
      "zh": "我想吃米饭和鸡蛋。",
      "zhT": "我想吃米飯和雞蛋。",
      "es": "Quiero arroz y huevo."
     },
     {
      "who": "a",
      "zh": "喝什么？",
      "zhT": "喝什麼？",
      "es": "¿Y para tomar?"
     },
     {
      "who": "b",
      "zh": "我喝茶，你呢？",
      "zhT": "我喝茶，你呢？",
      "es": "Yo tomo té, ¿y vos?"
     },
     {
      "who": "a",
      "zh": "我喝水。",
      "zhT": "我喝水。",
      "es": "Yo tomo agua."
     }
    ],
    "q": {
     "es": "¿Qué toma la persona A?",
     "opts": [
      "Agua",
      "Té",
      "Leche"
     ]
    }
   },
   {
    "id": "h1-d5",
    "lines": [
     {
      "who": "a",
      "zh": "你好，你现在在哪儿？",
      "zhT": "你好，你現在在哪兒？",
      "es": "Hola, ¿dónde estás ahora?"
     },
     {
      "who": "b",
      "zh": "我在家。你呢？",
      "zhT": "我在家。你呢？",
      "es": "Estoy en casa. ¿Y vos?"
     },
     {
      "who": "a",
      "zh": "我在医院，我身体不好。",
      "zhT": "我在醫院，我身體不好。",
      "es": "Estoy en el hospital, no me siento bien."
     },
     {
      "who": "b",
      "zh": "你马上回家休息吧。",
      "zhT": "你馬上回家休息吧。",
      "es": "Volvé enseguida a casa a descansar."
     }
    ],
    "q": {
     "es": "¿Dónde está la persona A?",
     "opts": [
      "En el hospital",
      "En su casa",
      "En la escuela"
     ]
    }
   },
   {
    "id": "h1-d6",
    "lines": [
     {
      "who": "a",
      "zh": "你怎么去学校？",
      "zhT": "你怎麼去學校？",
      "es": "¿Cómo vas a la escuela?"
     },
     {
      "who": "b",
      "zh": "我坐汽车。",
      "zhT": "我坐汽車。",
      "es": "Voy en auto."
     },
     {
      "who": "a",
      "zh": "要多少时间？",
      "zhT": "要多少時間？",
      "es": "¿Cuánto tarda?"
     },
     {
      "who": "b",
      "zh": "一个小时。",
      "zhT": "一個小時。",
      "es": "Una hora."
     }
    ],
    "q": {
     "es": "¿Cuánto tarda en llegar a la escuela?",
     "opts": [
      "Una hora",
      "Diez minutos",
      "Dos horas"
     ]
    }
   }
  ],
  "readings": [
   {
    "id": "h1-r1",
    "zh": "今天星期六，天气很好。我和朋友去商店买东西。我们在饭店吃饭。",
    "zhT": "今天星期六，天氣很好。我和朋友去商店買東西。我們在飯店吃飯。",
    "es": "Hoy es sábado y hace muy buen tiempo. Voy con mi amigo a la tienda a comprar cosas. Comemos en un restaurante.",
    "q": {
     "es": "¿Adónde van primero?",
     "opts": [
      "A la tienda",
      "A la escuela",
      "A la casa de un amigo"
     ]
    }
   },
   {
    "id": "h1-r2",
    "zh": "我家有四个人：爸爸、妈妈、妹妹和我。爸爸是医生，妈妈是老师。妹妹六岁，她喜欢看电视。",
    "zhT": "我家有四個人：爸爸、媽媽、妹妹和我。爸爸是醫生，媽媽是老師。妹妹六歲，她喜歡看電視。",
    "es": "En mi casa somos cuatro: papá, mamá, mi hermana menor y yo. Mi papá es médico y mi mamá es maestra. Mi hermana tiene seis años y le gusta ver televisión.",
    "q": {
     "es": "¿Qué le gusta a la hermana?",
     "opts": [
      "Ver televisión",
      "Leer libros",
      "Jugar a la pelota"
     ]
    }
   },
   {
    "id": "h1-r3",
    "zh": "我早上七点起床，七点半吃饭。八点我去学校上课。下午四点回家。",
    "zhT": "我早上七點起床，七點半吃飯。八點我去學校上課。下午四點回家。",
    "es": "Me levanto a las siete de la mañana y como a las siete y media. A las ocho voy a la escuela a tener clase. A las cuatro de la tarde vuelvo a casa.",
    "q": {
     "es": "¿A qué hora va a la escuela?",
     "opts": [
      "A las ocho",
      "A las siete",
      "A las cuatro"
     ]
    }
   },
   {
    "id": "h1-r4",
    "zh": "昨天下雨，天气很冷。今天天气很好，不冷也不热。明天我想去山上玩儿。",
    "zhT": "昨天下雨，天氣很冷。今天天氣很好，不冷也不熱。明天我想去山上玩兒。",
    "es": "Ayer llovió y hizo mucho frío. Hoy hace muy buen tiempo, ni frío ni calor. Mañana quiero ir a jugar a la montaña.",
    "q": {
     "es": "¿Cómo estuvo el tiempo ayer?",
     "opts": [
      "Lluvioso y frío",
      "Soleado y caluroso",
      "Frío pero sin lluvia"
     ]
    }
   },
   {
    "id": "h1-r5",
    "zh": "我想买一个新手机。那个手机很好看。太贵了，要三百块。我没有钱，我不买。",
    "zhT": "我想買一個新手機。那個手機很好看。太貴了，要三百塊。我沒有錢，我不買。",
    "es": "Quiero comprar un teléfono nuevo. Ese teléfono es muy lindo. Es demasiado caro: cuesta trescientos yuanes. No tengo dinero, así que no lo compro.",
    "q": {
     "es": "¿Por qué no lo compra?",
     "opts": [
      "No tiene dinero",
      "No le gusta",
      "Ya tiene uno"
     ]
    }
   },
   {
    "id": "h1-r6",
    "zh": "我的爱好是打球。我哥哥的爱好是唱歌。我们星期天都不上课，我们在家玩儿。",
    "zhT": "我的愛好是打球。我哥哥的愛好是唱歌。我們星期天都不上課，我們在家玩兒。",
    "es": "Mi afición es jugar a la pelota. A mi hermano mayor le gusta cantar. Los domingos no tenemos clase y jugamos en casa.",
    "q": {
     "es": "¿Qué le gusta hacer al hermano?",
     "opts": [
      "Cantar",
      "Jugar a la pelota",
      "Ver televisión"
     ]
    }
   }
  ],
  "orders": [
   {
    "id": "h1-o3",
    "zh": "这本书很好看",
    "zhT": "這本書很好看",
    "es": "Este libro es muy bueno.",
    "w": [
     "这本书",
     "很",
     "好看"
    ],
    "wT": [
     "這本書",
     "很",
     "好看"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o6",
    "zh": "你想去哪儿",
    "zhT": "你想去哪兒",
    "es": "¿Adónde querés ir?",
    "w": [
     "你",
     "想去",
     "哪儿"
    ],
    "wT": [
     "你",
     "想去",
     "哪兒"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o7",
    "zh": "弟弟不想吃肉",
    "zhT": "弟弟不想吃肉",
    "es": "Mi hermano menor no quiere comer carne.",
    "w": [
     "弟弟",
     "不想",
     "吃肉"
    ],
    "wT": [
     "弟弟",
     "不想",
     "吃肉"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o8",
    "zh": "这个手机不贵",
    "zhT": "這個手機不貴",
    "es": "Este teléfono no es caro.",
    "w": [
     "这个",
     "手机",
     "不",
     "贵"
    ],
    "wT": [
     "這個",
     "手機",
     "不",
     "貴"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o2",
    "zh": "他喜欢看电影",
    "zhT": "他喜歡看電影",
    "es": "Le gusta ver películas.",
    "w": [
     "他",
     "喜欢",
     "看",
     "电影"
    ],
    "wT": [
     "他",
     "喜歡",
     "看",
     "電影"
    ],
    "alt": [
     "电影他喜欢看"
    ],
    "altT": [
     "電影他喜歡看"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o4",
    "zh": "妈妈想买衣服",
    "zhT": "媽媽想買衣服",
    "es": "Mamá quiere comprar ropa.",
    "w": [
     "妈妈",
     "想",
     "买",
     "衣服"
    ],
    "wT": [
     "媽媽",
     "想",
     "買",
     "衣服"
    ],
    "alt": [
     "衣服妈妈想买"
    ],
    "altT": [
     "衣服媽媽想買"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o5",
    "zh": "我的朋友会说汉语",
    "zhT": "我的朋友會說漢語",
    "es": "Mi amigo sabe hablar chino.",
    "w": [
     "我的",
     "朋友",
     "会说",
     "汉语"
    ],
    "wT": [
     "我的",
     "朋友",
     "會說",
     "漢語"
    ],
    "alt": [
     "汉语我的朋友会说"
    ],
    "altT": [
     "漢語我的朋友會說"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o9",
    "zh": "这杯茶很热",
    "zhT": "這杯茶很熱",
    "es": "Este té está muy caliente.",
    "w": [
     "这杯",
     "茶",
     "很",
     "热"
    ],
    "wT": [
     "這杯",
     "茶",
     "很",
     "熱"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o10",
    "zh": "我的手机很新",
    "zhT": "我的手機很新",
    "es": "Mi celular es muy nuevo.",
    "w": [
     "我的",
     "手机",
     "很",
     "新"
    ],
    "wT": [
     "我的",
     "手機",
     "很",
     "新"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o11",
    "zh": "这个杯子很大",
    "zhT": "這個杯子很大",
    "es": "Este vaso es muy grande.",
    "w": [
     "这个",
     "杯子",
     "很",
     "大"
    ],
    "wT": [
     "這個",
     "杯子",
     "很",
     "大"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o12",
    "zh": "学校的书店很大",
    "zhT": "學校的書店很大",
    "es": "La librería de la escuela es muy grande.",
    "w": [
     "学校的",
     "书店",
     "很",
     "大"
    ],
    "wT": [
     "學校的",
     "書店",
     "很",
     "大"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o13",
    "zh": "你的名字很好听",
    "zhT": "你的名字很好聽",
    "es": "Tu nombre suena muy lindo.",
    "w": [
     "你的",
     "名字",
     "很",
     "好听"
    ],
    "wT": [
     "你的",
     "名字",
     "很",
     "好聽"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o14",
    "zh": "书包里有三本书",
    "zhT": "書包裡有三本書",
    "es": "En la mochila hay tres libros.",
    "w": [
     "书包",
     "里",
     "有",
     "三本书"
    ],
    "wT": [
     "書包",
     "裡",
     "有",
     "三本書"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o15",
    "zh": "你的书包很重",
    "zhT": "你的書包很重",
    "es": "Tu mochila es muy pesada.",
    "w": [
     "你的",
     "书包",
     "很",
     "重"
    ],
    "wT": [
     "你的",
     "書包",
     "很",
     "重"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o16",
    "zh": "我有三个朋友",
    "zhT": "我有三個朋友",
    "es": "Tengo tres amigos.",
    "w": [
     "我",
     "有",
     "三个朋友"
    ],
    "wT": [
     "我",
     "有",
     "三個朋友"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o17",
    "zh": "桌子上有两杯茶",
    "zhT": "桌子上有兩杯茶",
    "es": "Sobre la mesa hay dos tés.",
    "w": [
     "桌子",
     "上",
     "有",
     "两杯茶"
    ],
    "wT": [
     "桌子",
     "上",
     "有",
     "兩杯茶"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o18",
    "zh": "请你坐在这儿",
    "zhT": "請你坐在這兒",
    "es": "Por favor, sentate acá.",
    "w": [
     "请",
     "你",
     "坐在",
     "这儿"
    ],
    "wT": [
     "請",
     "你",
     "坐在",
     "這兒"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o19",
    "zh": "请你等一下儿",
    "zhT": "請你等一下兒",
    "es": "Esperá un momento, por favor.",
    "w": [
     "请",
     "你",
     "等",
     "一下儿"
    ],
    "wT": [
     "請",
     "你",
     "等",
     "一下兒"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o20",
    "zh": "我是从北京来的",
    "zhT": "我是從北京來的",
    "es": "Vengo de Pekín.",
    "w": [
     "我是",
     "从",
     "北京",
     "来",
     "的"
    ],
    "wT": [
     "我是",
     "從",
     "北京",
     "來",
     "的"
    ],
    "st": "ok"
   },
   {
    "id": "h1-o21",
    "zh": "我家有四口人",
    "zhT": "我家有四口人",
    "es": "Somos cuatro en mi familia.",
    "w": [
     "我家",
     "有",
     "四口",
     "人"
    ],
    "wT": [
     "我家",
     "有",
     "四口",
     "人"
    ],
    "st": "ok"
   }
  ]
 },
 "HSK2": {
  "dialogues": [
   {
    "id": "h2-d1",
    "lines": [
     {
      "who": "a",
      "zh": "你今天怎么没来上课？",
      "zhT": "你今天怎麼沒來上課？",
      "es": "¿Por qué hoy no viniste a clase?"
     },
     {
      "who": "b",
      "zh": "我生病了，头很疼。",
      "zhT": "我生病了，頭很疼。",
      "es": "Me enfermé, me duele mucho la cabeza."
     },
     {
      "who": "a",
      "zh": "你去医院了吗？",
      "zhT": "你去醫院了嗎？",
      "es": "¿Fuiste al hospital?"
     },
     {
      "who": "b",
      "zh": "去了，医生说我要多休息。",
      "zhT": "去了，醫生說我要多休息。",
      "es": "Sí, el médico dice que tengo que descansar mucho."
     }
    ],
    "q": {
     "es": "¿Por qué no fue a clase?",
     "opts": [
      "Porque se enfermó",
      "Porque se fue de viaje",
      "Porque se levantó tarde"
     ]
    }
   },
   {
    "id": "h2-d2",
    "lines": [
     {
      "who": "a",
      "zh": "这件衣服多少钱？",
      "zhT": "這件衣服多少錢？",
      "es": "¿Cuánto sale esta ropa?"
     },
     {
      "who": "b",
      "zh": "两百块。",
      "zhT": "兩百塊。",
      "es": "Doscientos yuanes."
     },
     {
      "who": "a",
      "zh": "太贵了，便宜一点儿吧。",
      "zhT": "太貴了，便宜一點兒吧。",
      "es": "Es demasiado cara, dejámela un poco más barata."
     },
     {
      "who": "b",
      "zh": "好吧，一百八十块。",
      "zhT": "好吧，一百八十塊。",
      "es": "Bueno, ciento ochenta."
     }
    ],
    "q": {
     "es": "¿Cuánto cuesta la ropa al final?",
     "opts": [
      "180 yuanes",
      "200 yuanes",
      "100 yuanes"
     ]
    }
   },
   {
    "id": "h2-d3",
    "lines": [
     {
      "who": "a",
      "zh": "请问，地铁站离这儿远吗？",
      "zhT": "請問，地鐵站離這兒遠嗎？",
      "es": "Disculpá, ¿la estación de subte queda lejos de acá?"
     },
     {
      "who": "b",
      "zh": "不远，往前走五分钟就到了。",
      "zhT": "不遠，往前走五分鐘就到了。",
      "es": "No, caminando derecho llegás en cinco minutos."
     },
     {
      "who": "a",
      "zh": "在路的左边还是右边？",
      "zhT": "在路的左邊還是右邊？",
      "es": "¿Está a la izquierda o a la derecha de la calle?"
     },
     {
      "who": "b",
      "zh": "在右边，银行的旁边。",
      "zhT": "在右邊，銀行的旁邊。",
      "es": "A la derecha, al lado del banco."
     }
    ],
    "q": {
     "es": "¿Dónde queda la estación de subte?",
     "opts": [
      "A la derecha, al lado del banco",
      "A la izquierda, al lado del banco",
      "Lejos, a media hora"
     ]
    }
   },
   {
    "id": "h2-d4",
    "lines": [
     {
      "who": "a",
      "zh": "星期六你想做什么？",
      "zhT": "星期六你想做什麼？",
      "es": "¿Qué querés hacer el sábado?"
     },
     {
      "who": "b",
      "zh": "我想去公园玩儿，你跟我一起去吧。",
      "zhT": "我想去公園玩兒，你跟我一起去吧。",
      "es": "Quiero ir a pasear al parque, vení conmigo."
     },
     {
      "who": "a",
      "zh": "好啊。几点见面？",
      "zhT": "好啊。幾點見面？",
      "es": "Dale. ¿A qué hora nos encontramos?"
     },
     {
      "who": "b",
      "zh": "上午十点，在公园门口。",
      "zhT": "上午十點，在公園門口。",
      "es": "A las diez de la mañana, en la entrada del parque."
     }
    ],
    "q": {
     "es": "¿Dónde se van a encontrar?",
     "opts": [
      "En la entrada del parque",
      "En la casa de uno de los dos",
      "En la estación de tren"
     ]
    }
   },
   {
    "id": "h2-d5",
    "lines": [
     {
      "who": "a",
      "zh": "明天你还去北京吗？",
      "zhT": "明天你還去北京嗎？",
      "es": "¿Mañana igual vas a Pekín?"
     },
     {
      "who": "b",
      "zh": "不去了，听说明天下大雪。",
      "zhT": "不去了，聽說明天下大雪。",
      "es": "No, dicen que mañana va a nevar mucho."
     },
     {
      "who": "a",
      "zh": "那你什么时候去？",
      "zhT": "那你什麼時候去？",
      "es": "¿Y cuándo vas a ir?"
     },
     {
      "who": "b",
      "zh": "下个星期吧。",
      "zhT": "下個星期吧。",
      "es": "La semana que viene, supongo."
     }
    ],
    "q": {
     "es": "¿Cuándo piensa ir a Pekín?",
     "opts": [
      "La semana que viene",
      "Mañana",
      "Pasado mañana"
     ]
    }
   },
   {
    "id": "h2-d6",
    "lines": [
     {
      "who": "a",
      "zh": "你现在在哪儿？",
      "zhT": "你現在在哪兒？",
      "es": "¿Dónde estás ahora?"
     },
     {
      "who": "b",
      "zh": "我正在路上，坐出租车呢。",
      "zhT": "我正在路上，坐出租車呢。",
      "es": "Estoy en camino, voy en taxi."
     },
     {
      "who": "a",
      "zh": "我们已经到饭馆了，你快点儿来。",
      "zhT": "我們已經到飯館了，你快點兒來。",
      "es": "Nosotros ya llegamos al restaurante, vení rápido."
     },
     {
      "who": "b",
      "zh": "好的，再等我十分钟。",
      "zhT": "好的，再等我十分鐘。",
      "es": "Bueno, espérenme diez minutos más."
     }
    ],
    "q": {
     "es": "¿Qué está haciendo la segunda persona?",
     "opts": [
      "Está en camino, en taxi",
      "Ya está en el restaurante",
      "Está cocinando en casa"
     ]
    }
   }
  ],
  "readings": [
   {
    "id": "h2-r1",
    "zh": "我是大学生。我天天早上七点起床，八点去学校。下午没有课的时候，我常常去图书馆看书。晚上我给妈妈打电话。",
    "zhT": "我是大學生。我天天早上七點起床，八點去學校。下午沒有課的時候，我常常去圖書館看書。晚上我給媽媽打電話。",
    "es": "Soy estudiante universitario. Todos los días me levanto a las siete de la mañana y a las ocho voy a la facultad. A la tarde, cuando no tengo clase, suelo ir a la biblioteca a leer. A la noche llamo a mi mamá.",
    "q": {
     "es": "¿Qué hace a la tarde cuando no tiene clase?",
     "opts": [
      "Va a la biblioteca a leer",
      "Llama a su mamá",
      "Vuelve a dormir"
     ]
    }
   },
   {
    "id": "h2-r2",
    "zh": "我家离公司很远，坐公共汽车要一个多小时，所以我常常开车去上班。可是路上车太多了，有时候开车也很慢。",
    "zhT": "我家離公司很遠，坐公共汽車要一個多小時，所以我常常開車去上班。可是路上車太多了，有時候開車也很慢。",
    "es": "Mi casa queda muy lejos de la empresa: en colectivo tardo más de una hora, por eso suelo ir a trabajar en auto. Pero hay demasiados autos en el camino y a veces manejando también se tarda mucho.",
    "q": {
     "es": "¿Por qué suele ir a trabajar en auto?",
     "opts": [
      "Porque en colectivo tarda más de una hora",
      "Porque el colectivo es caro",
      "Porque en el camino hay pocos autos"
     ]
    }
   },
   {
    "id": "h2-r3",
    "zh": "今天是姐姐的生日。我们给她准备了很多好吃的菜，爸爸还送了她一个新手机。姐姐非常高兴。",
    "zhT": "今天是姐姐的生日。我們給她準備了很多好吃的菜，爸爸還送了她一個新手機。姐姐非常高興。",
    "es": "Hoy es el cumpleaños de mi hermana mayor. Le preparamos un montón de comida rica, y además papá le regaló un celular nuevo. Mi hermana está muy contenta.",
    "q": {
     "es": "¿Qué le regaló el papá?",
     "opts": [
      "Un celular nuevo",
      "Mucha comida rica",
      "Un libro"
     ]
    }
   },
   {
    "id": "h2-r4",
    "zh": "这家饭馆的菜很好吃，也不贵，所以来吃饭的人非常多。中午常常要等半个小时。我觉得晚上来更好，人少一点儿。",
    "zhT": "這家飯館的菜很好吃，也不貴，所以來吃飯的人非常多。中午常常要等半個小時。我覺得晚上來更好，人少一點兒。",
    "es": "La comida de este restaurante es muy rica y no es cara, por eso viene muchísima gente. Al mediodía muchas veces hay que esperar media hora. Me parece que conviene más venir a la noche, que hay un poco menos de gente.",
    "q": {
     "es": "¿Por qué conviene ir a la noche?",
     "opts": [
      "Porque hay menos gente",
      "Porque es más barato",
      "Porque la comida es más rica"
     ]
    }
   },
   {
    "id": "h2-r5",
    "zh": "小明的汉语越来越好了。他天天听中文歌，看中文电影，还跟中国朋友一起练习说话。",
    "zhT": "小明的漢語越來越好了。他天天聽中文歌，看中文電影，還跟中國朋友一起練習說話。",
    "es": "El chino de Xiaoming es cada vez mejor. Todos los días escucha canciones en chino, mira películas en chino y además practica conversación con amigos chinos.",
    "q": {
     "es": "¿Cómo practica Xiaoming?",
     "opts": [
      "Con canciones, películas y amigos chinos",
      "Yendo a clase todas las noches",
      "Leyendo libros en la biblioteca"
     ]
    }
   },
   {
    "id": "h2-r6",
    "zh": "上个星期我生病了，在家休息了三天。老师和同学都来看我，还给我带了水果。现在我身体好了，明天就可以去上课了。",
    "zhT": "上個星期我生病了，在家休息了三天。老師和同學都來看我，還給我帶了水果。現在我身體好了，明天就可以去上課了。",
    "es": "La semana pasada me enfermé y descansé tres días en casa. La maestra y los compañeros vinieron a verme y me trajeron fruta. Ahora ya estoy bien y mañana puedo volver a clase.",
    "q": {
     "es": "¿Cuántos días descansó en casa?",
     "opts": [
      "Tres días",
      "Una semana",
      "Dos días"
     ]
    }
   }
  ],
  "orders": [
   {
    "id": "h2-o1",
    "zh": "我正在看电视",
    "zhT": "我正在看電視",
    "es": "Estoy mirando televisión.",
    "w": [
     "我",
     "正在",
     "看",
     "电视"
    ],
    "wT": [
     "我",
     "正在",
     "看",
     "電視"
    ],
    "st": "ok"
   },
   {
    "id": "h2-o2",
    "zh": "他比我高很多",
    "zhT": "他比我高很多",
    "es": "Él es mucho más alto que yo.",
    "w": [
     "他",
     "比我",
     "高",
     "很多"
    ],
    "wT": [
     "他",
     "比我",
     "高",
     "很多"
    ],
    "st": "ok"
   },
   {
    "id": "h2-o3",
    "zh": "我的手机跟你的一样",
    "zhT": "我的手機跟你的一樣",
    "es": "Mi celular es igual al tuyo.",
    "w": [
     "我的手机",
     "跟",
     "你的",
     "一样"
    ],
    "wT": [
     "我的手機",
     "跟",
     "你的",
     "一樣"
    ],
    "st": "ok"
   },
   {
    "id": "h2-o4",
    "zh": "天气越来越冷了",
    "zhT": "天氣越來越冷了",
    "es": "Hace cada vez más frío.",
    "w": [
     "天气",
     "越来越",
     "冷",
     "了"
    ],
    "wT": [
     "天氣",
     "越來越",
     "冷",
     "了"
    ],
    "st": "ok"
   },
   {
    "id": "h2-o5",
    "zh": "你去过中国吗",
    "zhT": "你去過中國嗎",
    "es": "¿Alguna vez fuiste a China?",
    "w": [
     "你",
     "去过",
     "中国",
     "吗"
    ],
    "wT": [
     "你",
     "去過",
     "中國",
     "嗎"
    ],
    "st": "ok"
   },
   {
    "id": "h2-o6",
    "zh": "我家离学校很近",
    "zhT": "我家離學校很近",
    "es": "Mi casa queda muy cerca de la escuela.",
    "w": [
     "我家",
     "离",
     "学校",
     "很近"
    ],
    "wT": [
     "我家",
     "離",
     "學校",
     "很近"
    ],
    "alt": [
     "学校离我家很近"
    ],
    "altT": [
     "學校離我家很近"
    ],
    "st": "ok"
   },
   {
    "id": "h2-o7",
    "zh": "他说汉语说得很好",
    "zhT": "他說漢語說得很好",
    "es": "Habla muy bien chino.",
    "w": [
     "他",
     "说汉语",
     "说得",
     "很好"
    ],
    "wT": [
     "他",
     "說漢語",
     "說得",
     "很好"
    ],
    "st": "ok"
   },
   {
    "id": "h2-o8",
    "zh": "我们一起去公园玩儿吧",
    "zhT": "我們一起去公園玩兒吧",
    "es": "Vamos juntos a pasear al parque.",
    "w": [
     "我们",
     "一起",
     "去公园",
     "玩儿",
     "吧"
    ],
    "wT": [
     "我們",
     "一起",
     "去公園",
     "玩兒",
     "吧"
    ],
    "st": "ok"
   },
   {
    "id": "h2-o9",
    "zh": "妈妈让我早点儿回家",
    "zhT": "媽媽讓我早點兒回家",
    "es": "Mamá me pide que vuelva temprano a casa.",
    "w": [
     "妈妈",
     "让我",
     "早点儿",
     "回家"
    ],
    "wT": [
     "媽媽",
     "讓我",
     "早點兒",
     "回家"
    ],
    "st": "ok"
   },
   {
    "id": "h2-o10",
    "zh": "我已经吃过饭了",
    "zhT": "我已經吃過飯了",
    "es": "Ya comí.",
    "w": [
     "我",
     "已经",
     "吃过",
     "饭",
     "了"
    ],
    "wT": [
     "我",
     "已經",
     "吃過",
     "飯",
     "了"
    ],
    "st": "ok"
   },
   {
    "id": "h2-o11",
    "zh": "我没去过北京",
    "zhT": "我沒去過北京",
    "es": "Nunca fui a Pekín.",
    "w": [
     "我",
     "没",
     "去过",
     "北京"
    ],
    "wT": [
     "我",
     "沒",
     "去過",
     "北京"
    ],
    "st": "ok"
   },
   {
    "id": "h2-o12",
    "zh": "我在等公共汽车",
    "zhT": "我在等公共汽車",
    "es": "Estoy esperando el colectivo.",
    "w": [
     "我",
     "在",
     "等",
     "公共汽车"
    ],
    "wT": [
     "我",
     "在",
     "等",
     "公共汽車"
    ],
    "st": "ok"
   }
  ],
  "clozes": [
   {
    "id": "h2-c1",
    "zh": "请问，去火车站怎么___？",
    "zhT": "請問，去火車站怎麼___？",
    "es": "Disculpá, ¿cómo llego a la estación de tren?",
    "opts": [
     {
      "z": "走",
      "t": "走",
      "p": "zǒu",
      "e": "Caminar",
      "a": [
       "Ir"
      ]
     },
     {
      "z": "买",
      "t": "買",
      "p": "mǎi",
      "e": "Comprar",
      "a": [
       "Adquirir"
      ]
     },
     {
      "z": "写",
      "t": "寫",
      "p": "xiě",
      "e": "Escribir",
      "a": [
       "Trazar"
      ]
     }
    ]
   },
   {
    "id": "h2-c2",
    "zh": "这件衣服太贵了，___一点儿吧。",
    "zhT": "這件衣服太貴了，___一點兒吧。",
    "es": "Esta ropa es demasiado cara, dejámela un poco más barata.",
    "opts": [
     {
      "z": "便宜",
      "t": "便宜",
      "p": "piányi",
      "e": "Barato",
      "a": [
       "Económico"
      ]
     },
     {
      "z": "干净",
      "t": "乾淨",
      "p": "gānjìng",
      "e": "Limpio"
     },
     {
      "z": "快",
      "t": "快",
      "p": "kuài",
      "e": "Rápido",
      "a": [
       "Pronto"
      ]
     }
    ]
   },
   {
    "id": "h2-c3",
    "zh": "我想买明天上午去北京的___。",
    "zhT": "我想買明天上午去北京的___。",
    "es": "Quiero comprar un pasaje de avión a Pekín para mañana a la mañana.",
    "opts": [
     {
      "z": "机票",
      "t": "機票",
      "p": "jīpiào",
      "e": "Billete de avión",
      "a": [
       "Pasaje"
      ]
     },
     {
      "z": "电视",
      "t": "電視",
      "p": "diànshì",
      "e": "Televisión"
     },
     {
      "z": "水果",
      "t": "水果",
      "p": "shuǐguǒ",
      "e": "Fruta"
     }
    ]
   },
   {
    "id": "h2-c4",
    "zh": "对不起，我没___钱，可以给朋友打个电话吗？",
    "zhT": "對不起，我沒___錢，可以給朋友打個電話嗎？",
    "es": "Perdón, no traje plata, ¿puedo llamar a un amigo?",
    "opts": [
     {
      "z": "带",
      "t": "帶",
      "p": "dài",
      "e": "Llevar",
      "a": [
       "Trasportar"
      ]
     },
     {
      "z": "听",
      "t": "聽",
      "p": "tīng",
      "e": "Oír",
      "a": [
       "Escuchar"
      ]
     },
     {
      "z": "笑",
      "t": "笑",
      "p": "xiào",
      "e": "Reír",
      "a": [
       "Sonreír"
      ]
     }
    ]
   },
   {
    "id": "h2-c5",
    "zh": "今天天气很___，我想喝热茶。",
    "zhT": "今天天氣很___，我想喝熱茶。",
    "es": "Hoy hace mucho frío, quiero tomar un té caliente.",
    "opts": [
     {
      "z": "冷",
      "t": "冷",
      "p": "lěng",
      "e": "Frío",
      "a": [
       "Helado"
      ]
     },
     {
      "z": "远",
      "t": "遠",
      "p": "yuǎn",
      "e": "Lejano",
      "a": [
       "Distante"
      ]
     },
     {
      "z": "贵",
      "t": "貴",
      "p": "guì",
      "e": "Caro",
      "a": [
       "Valioso"
      ]
     }
    ]
   },
   {
    "id": "h2-c6",
    "zh": "我女儿在学校___汉语，她很喜欢她的老师。",
    "zhT": "我女兒在學校___漢語，她很喜歡她的老師。",
    "es": "Mi hija estudia chino en la escuela; le gusta mucho su maestra.",
    "opts": [
     {
      "z": "学习",
      "t": "學習",
      "p": "xuéxí",
      "e": "Estudiar",
      "a": [
       "Aprender"
      ]
     },
     {
      "z": "打开",
      "t": "打開",
      "p": "dǎkāi",
      "e": "Abrir"
     },
     {
      "z": "告诉",
      "t": "告訴",
      "p": "gàosu",
      "e": "Decir"
     }
    ]
   },
   {
    "id": "h2-c7",
    "zh": "我们下午三点去看电影，___去饭馆吃饭。",
    "zhT": "我們下午三點去看電影，___去飯館吃飯。",
    "es": "A las tres de la tarde vamos al cine y después vamos a comer a un restaurante.",
    "opts": [
     {
      "z": "然后",
      "t": "然後",
      "p": "ránhòu",
      "e": "Luego",
      "a": [
       "Después"
      ]
     },
     {
      "z": "因为",
      "t": "因為",
      "p": "yīnwèi",
      "e": "Porque"
     },
     {
      "z": "虽然",
      "t": "雖然",
      "p": "suīrán",
      "e": "Aunque"
     }
    ],
    "g": "然后"
   },
   {
    "id": "h2-c8",
    "zh": "这本书是我的，那本是你的，两本书___在桌子上。",
    "zhT": "這本書是我的，那本是你的，兩本書___在桌子上。",
    "es": "Este libro es mío y ese es tuyo; los dos están sobre la mesa.",
    "opts": [
     {
      "z": "都",
      "t": "都",
      "p": "dōu",
      "e": "Todos"
     },
     {
      "z": "很",
      "t": "很",
      "p": "hěn",
      "e": "Muy",
      "a": [
       "Bastante"
      ]
     },
     {
      "z": "太",
      "t": "太",
      "p": "tài",
      "e": "Demasiado",
      "a": [
       "Muy"
      ]
     }
    ]
   },
   {
    "id": "h2-c9",
    "zh": "谢谢你帮我。——___，我们是好朋友。",
    "zhT": "謝謝你幫我。——___，我們是好朋友。",
    "es": "Gracias por ayudarme. —De nada, somos buenos amigos.",
    "opts": [
     {
      "z": "不客气",
      "t": "不客氣",
      "p": "bù kèqì",
      "e": "De nada"
     },
     {
      "z": "对不起",
      "t": "對不起",
      "p": "duìbuqǐ",
      "e": "Perdón",
      "a": [
       "Disculpe",
       "Lo siento"
      ]
     },
     {
      "z": "再见",
      "t": "再見",
      "p": "zàijiàn",
      "e": "Adiós",
      "a": [
       "Hasta luego",
       "Chau"
      ]
     }
    ]
   },
   {
    "id": "h2-c10",
    "zh": "他___看书，我在写作业。",
    "zhT": "他___看書，我在寫作業。",
    "es": "Él está leyendo y yo estoy haciendo la tarea.",
    "opts": [
     {
      "z": "正在",
      "t": "正在",
      "p": "zhèngzài",
      "e": "En proceso",
      "a": [
       "Actualmente"
      ]
     },
     {
      "z": "已经",
      "t": "已經",
      "p": "yǐjīng",
      "e": "Ya"
     },
     {
      "z": "以后",
      "t": "以後",
      "p": "yǐhòu",
      "e": "Después"
     }
    ],
    "g": "正在"
   },
   {
    "id": "h2-c11",
    "zh": "妈妈___做饭，你一会儿再打电话吧。",
    "zhT": "媽媽___做飯，你一會兒再打電話吧。",
    "es": "Mamá está cocinando; llamá en un rato.",
    "opts": [
     {
      "z": "正在",
      "t": "正在",
      "p": "zhèngzài",
      "e": "En proceso",
      "a": [
       "Actualmente"
      ]
     },
     {
      "z": "已经",
      "t": "已經",
      "p": "yǐjīng",
      "e": "Ya"
     },
     {
      "z": "一直",
      "t": "一直",
      "p": "yīzhí",
      "e": "Siempre"
     }
    ],
    "g": "正在"
   },
   {
    "id": "h2-c12",
    "zh": "今天天气很好，我们___去公园吧。",
    "zhT": "今天天氣很好，我們___去公園吧。",
    "es": "Hoy hace muy buen tiempo, vamos juntos al parque.",
    "opts": [
     {
      "z": "一起",
      "t": "一起",
      "p": "yīqǐ",
      "e": "Juntos",
      "a": [
       "Simultáneamente"
      ]
     },
     {
      "z": "一样",
      "t": "一樣",
      "p": "yīyàng",
      "e": "Igual",
      "a": [
       "Semejante"
      ]
     },
     {
      "z": "一共",
      "t": "一共",
      "p": "yīgòng",
      "e": "En total"
     }
    ]
   },
   {
    "id": "h2-c13",
    "zh": "这件衣服___贵了，我不买了。",
    "zhT": "這件衣服___貴了，我不買了。",
    "es": "Esta ropa es demasiado cara, no la compro.",
    "opts": [
     {
      "z": "太",
      "t": "太",
      "p": "tài",
      "e": "Demasiado",
      "a": [
       "Muy"
      ]
     },
     {
      "z": "最",
      "t": "最",
      "p": "zuì",
      "e": "Más"
     },
     {
      "z": "都",
      "t": "都",
      "p": "dōu",
      "e": "Todos"
     }
    ]
   },
   {
    "id": "h2-c14",
    "zh": "谢谢你___我喝茶。",
    "zhT": "謝謝你___我喝茶。",
    "es": "Gracias por invitarme a tomar un té.",
    "opts": [
     {
      "z": "请",
      "t": "請",
      "p": "qǐng",
      "e": "Pedir",
      "a": [
       "Invitar"
      ]
     },
     {
      "z": "让",
      "t": "讓",
      "p": "ràng",
      "e": "Dejar",
      "a": [
       "Permitir"
      ]
     },
     {
      "z": "叫",
      "t": "叫",
      "p": "jiào",
      "e": "Llamar",
      "a": [
       "Gritar"
      ]
     }
    ]
   },
   {
    "id": "h2-c15",
    "zh": "我觉得汉语___英语难，但是我非常喜欢。",
    "zhT": "我覺得漢語___英語難，但是我非常喜歡。",
    "es": "Me parece que el chino es más difícil que el inglés, pero me gusta muchísimo.",
    "opts": [
     {
      "z": "比",
      "t": "比",
      "p": "bǐ",
      "e": "Comparar/más que"
     },
     {
      "z": "跟",
      "t": "跟",
      "p": "gēn",
      "e": "Con/y"
     },
     {
      "z": "和",
      "t": "和",
      "p": "hé",
      "e": "Y",
      "a": [
       "Con"
      ]
     }
    ],
    "g": "比"
   },
   {
    "id": "h2-c16",
    "zh": "因为下雨了，___我们不去公园了。",
    "zhT": "因為下雨了，___我們不去公園了。",
    "es": "Como está lloviendo, no vamos al parque.",
    "opts": [
     {
      "z": "所以",
      "t": "所以",
      "p": "suǒyǐ",
      "e": "Por eso"
     },
     {
      "z": "但是",
      "t": "但是",
      "p": "dànshì",
      "e": "Pero",
      "a": [
       "Sin embargo"
      ]
     },
     {
      "z": "如果",
      "t": "如果",
      "p": "rúguǒ",
      "e": "Si",
      "a": [
       "En caso de"
      ]
     }
    ],
    "g": "因为…所以"
   },
   {
    "id": "h2-c17",
    "zh": "我身体不___，想去医院看病。",
    "zhT": "我身體不___，想去醫院看病。",
    "es": "No me siento bien, quiero ir al hospital a ver al médico.",
    "opts": [
     {
      "z": "舒服",
      "t": "舒服",
      "p": "shūfu",
      "e": "Cómodo"
     },
     {
      "z": "干净",
      "t": "乾淨",
      "p": "gānjìng",
      "e": "Limpio"
     },
     {
      "z": "认真",
      "t": "認真",
      "p": "rènzhēn",
      "e": "Serio",
      "a": [
       "Cuidadoso"
      ]
     }
    ]
   },
   {
    "id": "h2-c18",
    "zh": "___这个酒店很便宜，但是房间太小了。",
    "zhT": "___這個酒店很便宜，但是房間太小了。",
    "es": "Aunque este hotel es muy barato, la habitación es demasiado chica.",
    "opts": [
     {
      "z": "虽然",
      "t": "雖然",
      "p": "suīrán",
      "e": "Aunque"
     },
     {
      "z": "因为",
      "t": "因為",
      "p": "yīnwèi",
      "e": "Porque"
     },
     {
      "z": "如果",
      "t": "如果",
      "p": "rúguǒ",
      "e": "Si",
      "a": [
       "En caso de"
      ]
     }
    ],
    "g": "虽然…但是"
   },
   {
    "id": "h2-c19",
    "zh": "我___准备好了，现在可以考试了吗？",
    "zhT": "我___準備好了，現在可以考試了嗎？",
    "es": "Ya estoy listo, ¿podemos dar el examen ahora?",
    "opts": [
     {
      "z": "已经",
      "t": "已經",
      "p": "yǐjīng",
      "e": "Ya"
     },
     {
      "z": "正在",
      "t": "正在",
      "p": "zhèngzài",
      "e": "En proceso",
      "a": [
       "Actualmente"
      ]
     },
     {
      "z": "一起",
      "t": "一起",
      "p": "yīqǐ",
      "e": "Juntos",
      "a": [
       "Simultáneamente"
      ]
     }
    ],
    "g": "已经…了"
   },
   {
    "id": "h2-c20",
    "zh": "这件红色的衣服真好看，我要买一___。",
    "zhT": "這件紅色的衣服真好看，我要買一___。",
    "es": "Esta ropa roja es realmente linda, voy a comprar una.",
    "opts": [
     {
      "z": "件",
      "t": "件",
      "p": "jiàn",
      "e": "Pieza",
      "a": [
       "Asunto"
      ]
     },
     {
      "z": "本",
      "t": "本",
      "p": "běn",
      "e": "Clasificador de libros"
     },
     {
      "z": "口",
      "t": "口",
      "p": "kǒu",
      "e": "Boca",
      "a": [
       "Entrada"
      ]
     }
    ]
   },
   {
    "id": "h2-c21",
    "zh": "他天天早上六点___，然后去公司上班。",
    "zhT": "他天天早上六點___，然後去公司上班。",
    "es": "Todos los días se levanta a las seis de la mañana y después va a trabajar a la empresa.",
    "opts": [
     {
      "z": "起床",
      "t": "起床",
      "p": "qǐchuáng",
      "e": "Levantarse"
     },
     {
      "z": "睡觉",
      "t": "睡覺",
      "p": "shuìjiào",
      "e": "Dormir"
     },
     {
      "z": "下班",
      "t": "下班",
      "p": "xiàbān",
      "e": "Terminar trabajo",
      "a": [
       "Salir del trabajo"
      ]
     }
    ]
   },
   {
    "id": "h2-c22",
    "zh": "这家饭馆的面条儿很___，大家都喜欢来这儿吃。",
    "zhT": "這家飯館的麵條兒很___，大家都喜歡來這兒吃。",
    "es": "Los fideos de este restaurante son muy ricos; a todos les gusta venir a comer acá.",
    "opts": [
     {
      "z": "好吃",
      "t": "好吃",
      "p": "hǎochī",
      "e": "Sabroso",
      "a": [
       "Delicioso"
      ]
     },
     {
      "z": "好听",
      "t": "好聽",
      "p": "hǎotīng",
      "e": "Agradable",
      "a": [
       "Melodioso"
      ]
     },
     {
      "z": "好看",
      "t": "好看",
      "p": "hǎokàn",
      "e": "Bonito",
      "a": [
       "Atractivo"
      ]
     }
    ]
   },
   {
    "id": "h2-c23",
    "zh": "昨天我去火车站___朋友，他坐火车回家了。",
    "zhT": "昨天我去火車站___朋友，他坐火車回家了。",
    "es": "Ayer fui a la estación de tren a despedir a un amigo; volvió a su casa en tren.",
    "opts": [
     {
      "z": "送",
      "t": "送",
      "p": "sòng",
      "e": "Regalar",
      "a": [
       "Enviar"
      ]
     },
     {
      "z": "找",
      "t": "找",
      "p": "zhǎo",
      "e": "Buscar",
      "a": [
       "Encontrar"
      ]
     },
     {
      "z": "问",
      "t": "問",
      "p": "wèn",
      "e": "Preguntar",
      "a": [
       "Interrogar"
      ]
     }
    ]
   },
   {
    "id": "h2-c24",
    "zh": "这个问题太难了，我不___，你能告诉我吗？",
    "zhT": "這個問題太難了，我不___，你能告訴我嗎？",
    "es": "Esta pregunta es demasiado difícil, no la entiendo, ¿me la podés explicar?",
    "opts": [
     {
      "z": "懂",
      "t": "懂",
      "p": "dǒng",
      "e": "Entender",
      "a": [
       "Comprender"
      ]
     },
     {
      "z": "饿",
      "t": "餓",
      "p": "è",
      "e": "Hambre/hambriento"
     },
     {
      "z": "累",
      "t": "累",
      "p": "lèi",
      "e": "Cansado",
      "a": [
       "Fatigado"
      ]
     }
    ]
   },
   {
    "id": "h2-c25",
    "zh": "今天是妹妹的___，我们送了她一个新手机。",
    "zhT": "今天是妹妹的___，我們送了她一個新手機。",
    "es": "Hoy es el cumpleaños de mi hermana menor; le regalamos un celular nuevo.",
    "opts": [
     {
      "z": "生日",
      "t": "生日",
      "p": "shēngrì",
      "e": "Cumpleaños"
     },
     {
      "z": "生病",
      "t": "生病",
      "p": "shēngbìng",
      "e": "Enfermarse"
     },
     {
      "z": "新年",
      "t": "新年",
      "p": "xīnnián",
      "e": "Año nuevo",
      "a": [
       "Celebración"
      ]
     }
    ]
   },
   {
    "id": "h2-c26",
    "zh": "外面下雪了，天气非常冷，你要多___点儿衣服。",
    "zhT": "外面下雪了，天氣非常冷，你要多___點兒衣服。",
    "es": "Afuera está nevando y hace mucho frío; tenés que abrigarte más.",
    "opts": [
     {
      "z": "穿",
      "t": "穿",
      "p": "chuān",
      "e": "Vestir"
     },
     {
      "z": "洗",
      "t": "洗",
      "p": "xǐ",
      "e": "Lavar",
      "a": [
       "Limpiar"
      ]
     },
     {
      "z": "买",
      "t": "買",
      "p": "mǎi",
      "e": "Comprar",
      "a": [
       "Adquirir"
      ]
     }
    ]
   },
   {
    "id": "h2-c27",
    "zh": "我来给大家___一下，这是我哥哥，他是公司的经理。",
    "zhT": "我來給大家___一下，這是我哥哥，他是公司的經理。",
    "es": "Les presento: este es mi hermano mayor, es gerente de la empresa.",
    "opts": [
     {
      "z": "介绍",
      "t": "介紹",
      "p": "jièshào",
      "e": "Presentar",
      "a": [
       "Introducir"
      ]
     },
     {
      "z": "告诉",
      "t": "告訴",
      "p": "gàosu",
      "e": "Decir"
     },
     {
      "z": "认识",
      "t": "認識",
      "p": "rènshi",
      "e": "Conocer",
      "a": [
       "Reconocer"
      ]
     }
    ]
   },
   {
    "id": "h2-c28",
    "zh": "___着急，还有半个小时才开车呢。",
    "zhT": "___著急，還有半個小時才開車呢。",
    "es": "No te apures, todavía falta media hora para que salga.",
    "opts": [
     {
      "z": "别",
      "t": "別",
      "p": "bié",
      "e": "No"
     },
     {
      "z": "没",
      "t": "沒",
      "p": "méi",
      "e": "No",
      "a": [
       "No haber"
      ]
     },
     {
      "z": "都",
      "t": "都",
      "p": "dōu",
      "e": "Todos"
     }
    ]
   },
   {
    "id": "h2-c29",
    "zh": "你知道他___没来上课吗？——因为他生病了。",
    "zhT": "你知道他___沒來上課嗎？——因為他生病了。",
    "es": "¿Sabés por qué no vino a clase? —Porque se enfermó.",
    "opts": [
     {
      "z": "为什么",
      "t": "為什麼",
      "p": "wèi shénme",
      "e": "Por qué"
     },
     {
      "z": "怎么样",
      "t": "怎麼樣",
      "p": "zěnmeyàng",
      "e": "Cómo"
     },
     {
      "z": "什么时候",
      "t": "什麼時候",
      "p": "shénme shíhou",
      "e": "Cuándo"
     }
    ]
   },
   {
    "id": "h2-c30",
    "zh": "我的手机跟你的___，都是新的。",
    "zhT": "我的手機跟你的___，都是新的。",
    "es": "Mi celular es igual al tuyo, los dos son nuevos.",
    "opts": [
     {
      "z": "一样",
      "t": "一樣",
      "p": "yīyàng",
      "e": "Igual",
      "a": [
       "Semejante"
      ]
     },
     {
      "z": "一起",
      "t": "一起",
      "p": "yīqǐ",
      "e": "Juntos",
      "a": [
       "Simultáneamente"
      ]
     },
     {
      "z": "一共",
      "t": "一共",
      "p": "yīgòng",
      "e": "En total"
     }
    ],
    "g": "跟…一样"
   },
   {
    "id": "h2-c31",
    "zh": "天气___冷了，你要多穿点儿衣服。",
    "zhT": "天氣___冷了，你要多穿點兒衣服。",
    "es": "Hace cada vez más frío; abrigate más.",
    "opts": [
     {
      "z": "越来越",
      "t": "越來越",
      "p": "yuè lái yuè",
      "e": "Cada vez más"
     },
     {
      "z": "一点儿",
      "t": "一點兒",
      "p": "yīdiǎnr",
      "e": "Un poco",
      "a": [
       "Ligeramente"
      ]
     },
     {
      "z": "非常",
      "t": "非常",
      "p": "fēicháng",
      "e": "Muy"
     }
    ],
    "g": "越来越"
   },
   {
    "id": "h2-c32",
    "zh": "她的汉语说得___好了。",
    "zhT": "她的漢語說得___好了。",
    "es": "Habla chino cada vez mejor.",
    "opts": [
     {
      "z": "越来越",
      "t": "越來越",
      "p": "yuè lái yuè",
      "e": "Cada vez más"
     },
     {
      "z": "一样",
      "t": "一樣",
      "p": "yīyàng",
      "e": "Igual",
      "a": [
       "Semejante"
      ]
     },
     {
      "z": "最",
      "t": "最",
      "p": "zuì",
      "e": "Más"
     }
    ],
    "g": "越来越"
   },
   {
    "id": "h2-c33",
    "zh": "我一到家___给你打电话。",
    "zhT": "我一到家___給你打電話。",
    "es": "Apenas llegue a casa te llamo.",
    "opts": [
     {
      "z": "就",
      "t": "就",
      "p": "jiù",
      "e": "Entonces",
      "a": [
       "Justo"
      ]
     },
     {
      "z": "才",
      "t": "才",
      "p": "cái",
      "e": "Solo",
      "a": [
       "Recién"
      ]
     },
     {
      "z": "也",
      "t": "也",
      "p": "yě",
      "e": "También",
      "a": [
       "Igualmente"
      ]
     }
    ],
    "g": "一…就"
   },
   {
    "id": "h2-c34",
    "zh": "他___下课就去图书馆了。",
    "zhT": "他___下課就去圖書館了。",
    "es": "Apenas terminó la clase se fue a la biblioteca.",
    "opts": [
     {
      "z": "一",
      "t": "一",
      "p": "yī",
      "e": "Uno"
     },
     {
      "z": "又",
      "t": "又",
      "p": "yòu",
      "e": "Otra vez"
     },
     {
      "z": "也",
      "t": "也",
      "p": "yě",
      "e": "También",
      "a": [
       "Igualmente"
      ]
     }
    ],
    "g": "一…就"
   },
   {
    "id": "h2-c35",
    "zh": "他跑___很快。",
    "zhT": "他跑___很快。",
    "es": "Corre muy rápido.",
    "opts": [
     {
      "z": "得",
      "t": "得",
      "p": "dé",
      "e": "Obtener/conseguir",
      "a": [
       "Lograr"
      ]
     },
     {
      "z": "的",
      "t": "的",
      "p": "de",
      "e": "Partícula"
     },
     {
      "z": "地",
      "t": "地",
      "p": "de",
      "e": "Partícula"
     }
    ],
    "g": "得"
   },
   {
    "id": "h2-c36",
    "zh": "你去___中国吗？",
    "zhT": "你去___中國嗎？",
    "es": "¿Alguna vez fuiste a China?",
    "opts": [
     {
      "z": "过",
      "t": "過",
      "p": "guò",
      "e": "Pasar",
      "a": [
       "Cruzar"
      ]
     },
     {
      "z": "了",
      "t": "了",
      "p": "le",
      "e": "Partícula final",
      "a": [
       "Marca aspecto perfecto"
      ]
     },
     {
      "z": "着",
      "t": "著",
      "p": "zhe",
      "e": "(partícula)",
      "a": [
       "(auxiliar)"
      ]
     }
    ],
    "g": "过"
   },
   {
    "id": "h2-c37",
    "zh": "你想喝茶___喝水？",
    "zhT": "你想喝茶___喝水？",
    "es": "¿Querés tomar té o agua?",
    "opts": [
     {
      "z": "还是",
      "t": "還是",
      "p": "háishi",
      "e": "O",
      "a": [
       "Tal vez"
      ]
     },
     {
      "z": "或者",
      "t": "或者",
      "p": "huòzhě",
      "e": "O bien",
      "a": [
       "Tal vez"
      ]
     },
     {
      "z": "但是",
      "t": "但是",
      "p": "dànshì",
      "e": "Pero",
      "a": [
       "Sin embargo"
      ]
     }
    ],
    "g": "还是"
   },
   {
    "id": "h2-c38",
    "zh": "我家___学校很近。",
    "zhT": "我家___學校很近。",
    "es": "Mi casa queda muy cerca de la escuela.",
    "opts": [
     {
      "z": "离",
      "t": "離",
      "p": "lí",
      "e": "Alejarse",
      "a": [
       "Distancia"
      ]
     },
     {
      "z": "从",
      "t": "從",
      "p": "cóng",
      "e": "Desde"
     },
     {
      "z": "在",
      "t": "在",
      "p": "zài",
      "e": "Estar",
      "a": [
       "En"
      ]
     }
    ],
    "g": "离"
   },
   {
    "id": "h2-c39",
    "zh": "你___回来？",
    "zhT": "你___回來？",
    "es": "¿Cuándo volvés?",
    "opts": [
     {
      "z": "什么时候",
      "t": "什麼時候",
      "p": "shénme shíhou",
      "e": "Cuándo"
     },
     {
      "z": "为什么",
      "t": "為什麼",
      "p": "wèi shénme",
      "e": "Por qué"
     },
     {
      "z": "怎么样",
      "t": "怎麼樣",
      "p": "zěnmeyàng",
      "e": "Cómo"
     }
    ],
    "g": "什么时候"
   },
   {
    "id": "h2-c40",
    "zh": "___明天下雨，我们就不去了。",
    "zhT": "___明天下雨，我們就不去了。",
    "es": "Si mañana llueve, no vamos.",
    "opts": [
     {
      "z": "如果",
      "t": "如果",
      "p": "rúguǒ",
      "e": "Si",
      "a": [
       "En caso de"
      ]
     },
     {
      "z": "因为",
      "t": "因為",
      "p": "yīnwèi",
      "e": "Porque"
     },
     {
      "z": "虽然",
      "t": "雖然",
      "p": "suīrán",
      "e": "Aunque"
     }
    ],
    "g": "如果…就"
   },
   {
    "id": "h2-c41",
    "zh": "你明天来，___？",
    "zhT": "你明天來，___？",
    "es": "Venís mañana, ¿no?",
    "opts": [
     {
      "z": "是不是",
      "t": "是不是",
      "p": "shì bu shì",
      "e": "Es o no"
     },
     {
      "z": "为什么",
      "t": "為什麼",
      "p": "wèi shénme",
      "e": "Por qué"
     },
     {
      "z": "怎么样",
      "t": "怎麼樣",
      "p": "zěnmeyàng",
      "e": "Cómo"
     }
    ],
    "g": "是不是"
   }
  ]
 },
 "HSK3": {
  "clozes": [
   {
    "id": "h3-c1",
    "zh": "我的手机___弟弟拿走了。",
    "zhT": "我的手機___弟弟拿走了。",
    "es": "Mi hermano menor se llevó mi celular.",
    "opts": [
     {
      "z": "被",
      "t": "被",
      "p": "bèi",
      "e": "Marca de voz pasiva",
      "a": [
       "Por (en pasiva)"
      ]
     },
     {
      "z": "把",
      "t": "把",
      "p": "bǎ",
      "e": "Partícula que adelanta el objeto",
      "a": [
       "Agarrar",
       "Sostener"
      ]
     },
     {
      "z": "跟",
      "t": "跟",
      "p": "gēn",
      "e": "Con/y"
     }
    ],
    "g": "被"
   },
   {
    "id": "h3-c2",
    "zh": "那本书___同学借走了。",
    "zhT": "那本書___同學借走了。",
    "es": "Un compañero se llevó prestado ese libro.",
    "opts": [
     {
      "z": "被",
      "t": "被",
      "p": "bèi",
      "e": "Marca de voz pasiva",
      "a": [
       "Por (en pasiva)"
      ]
     },
     {
      "z": "把",
      "t": "把",
      "p": "bǎ",
      "e": "Partícula que adelanta el objeto",
      "a": [
       "Agarrar",
       "Sostener"
      ]
     },
     {
      "z": "比",
      "t": "比",
      "p": "bǐ",
      "e": "Comparar/más que"
     }
    ],
    "g": "被"
   },
   {
    "id": "h3-c3",
    "zh": "请___书放在桌子上。",
    "zhT": "請___書放在桌子上。",
    "es": "Por favor, dejá el libro sobre la mesa.",
    "opts": [
     {
      "z": "把",
      "t": "把",
      "p": "bǎ",
      "e": "Partícula que adelanta el objeto",
      "a": [
       "Agarrar",
       "Sostener"
      ]
     },
     {
      "z": "被",
      "t": "被",
      "p": "bèi",
      "e": "Marca de voz pasiva",
      "a": [
       "Por (en pasiva)"
      ]
     },
     {
      "z": "比",
      "t": "比",
      "p": "bǐ",
      "e": "Comparar/más que"
     }
    ],
    "g": "把"
   },
   {
    "id": "h3-c4",
    "zh": "___汉语以外，他还会说英语。",
    "zhT": "___漢語以外，他還會說英語。",
    "es": "Además de chino, también habla inglés.",
    "opts": [
     {
      "z": "除了",
      "t": "除了",
      "p": "chúle",
      "e": "Excepto",
      "a": [
       "Salvo"
      ]
     },
     {
      "z": "因为",
      "t": "因為",
      "p": "yīnwèi",
      "e": "Porque"
     },
     {
      "z": "为了",
      "t": "為了",
      "p": "wèile",
      "e": "Para",
      "a": [
       "Con el fin de"
      ]
     }
    ],
    "g": "除了…以外"
   },
   {
    "id": "h3-c5",
    "zh": "___弟弟，大家都来了。",
    "zhT": "___弟弟，大家都來了。",
    "es": "Vinieron todos menos mi hermano menor.",
    "opts": [
     {
      "z": "除了",
      "t": "除了",
      "p": "chúle",
      "e": "Excepto",
      "a": [
       "Salvo"
      ]
     },
     {
      "z": "因为",
      "t": "因為",
      "p": "yīnwèi",
      "e": "Porque"
     },
     {
      "z": "虽然",
      "t": "雖然",
      "p": "suīrán",
      "e": "Aunque"
     }
    ],
    "g": "除了"
   },
   {
    "id": "h3-c6",
    "zh": "___找到更好的工作，我决定努力提高汉语水平。",
    "zhT": "___找到更好的工作，我決定努力提高漢語水平。",
    "es": "Para conseguir un trabajo mejor, decidí esforzarme por subir mi nivel de chino.",
    "opts": [
     {
      "z": "为了",
      "t": "為了",
      "p": "wèile",
      "e": "Para",
      "a": [
       "Con el fin de"
      ]
     },
     {
      "z": "因为",
      "t": "因為",
      "p": "yīnwèi",
      "e": "Porque"
     },
     {
      "z": "除了",
      "t": "除了",
      "p": "chúle",
      "e": "Excepto",
      "a": [
       "Salvo"
      ]
     }
    ],
    "g": "为了"
   },
   {
    "id": "h3-c7",
    "zh": "___照顾生病的妈妈，我天天去医院。",
    "zhT": "___照顧生病的媽媽，我天天去醫院。",
    "es": "Para cuidar a mi mamá enferma, voy todos los días al hospital.",
    "opts": [
     {
      "z": "为了",
      "t": "為了",
      "p": "wèile",
      "e": "Para",
      "a": [
       "Con el fin de"
      ]
     },
     {
      "z": "因为",
      "t": "因為",
      "p": "yīnwèi",
      "e": "Porque"
     },
     {
      "z": "除了",
      "t": "除了",
      "p": "chúle",
      "e": "Excepto",
      "a": [
       "Salvo"
      ]
     }
    ],
    "g": "为了"
   },
   {
    "id": "h3-c8",
    "zh": "我___喜欢中国文化了。",
    "zhT": "我___喜歡中國文化了。",
    "es": "Cada vez me gusta más la cultura china.",
    "opts": [
     {
      "z": "越来越",
      "t": "越來越",
      "p": "yuè lái yuè",
      "e": "Cada vez más"
     },
     {
      "z": "一点儿",
      "t": "一點兒",
      "p": "yīdiǎnr",
      "e": "Un poco",
      "a": [
       "Ligeramente"
      ]
     },
     {
      "z": "比较",
      "t": "比較",
      "p": "bǐjiào",
      "e": "Comparar"
     }
    ],
    "g": "越来越"
   },
   {
    "id": "h3-c9",
    "zh": "他一回家___开始做作业。",
    "zhT": "他一回家___開始做作業。",
    "es": "Apenas llega a casa se pone a hacer la tarea.",
    "opts": [
     {
      "z": "就",
      "t": "就",
      "p": "jiù",
      "e": "Entonces",
      "a": [
       "Justo"
      ]
     },
     {
      "z": "才",
      "t": "才",
      "p": "cái",
      "e": "Solo",
      "a": [
       "Recién"
      ]
     },
     {
      "z": "还",
      "t": "還",
      "p": "hái",
      "e": "Todavía",
      "a": [
       "Aún"
      ]
     }
    ],
    "g": "一…就"
   },
   {
    "id": "h3-c10",
    "zh": "我___开会，一会儿给你打电话。",
    "zhT": "我___開會，一會兒給你打電話。",
    "es": "Estoy en una reunión, te llamo en un rato.",
    "opts": [
     {
      "z": "正在",
      "t": "正在",
      "p": "zhèngzài",
      "e": "En proceso",
      "a": [
       "Actualmente"
      ]
     },
     {
      "z": "已经",
      "t": "已經",
      "p": "yǐjīng",
      "e": "Ya"
     },
     {
      "z": "终于",
      "t": "終於",
      "p": "zhōngyú",
      "e": "Finalmente",
      "a": [
       "Al fin"
      ]
     }
    ],
    "g": "正在"
   },
   {
    "id": "h3-c11",
    "zh": "妹妹跟妈妈___高。",
    "zhT": "妹妹跟媽媽___高。",
    "es": "Mi hermana menor es tan alta como mi mamá.",
    "opts": [
     {
      "z": "一样",
      "t": "一樣",
      "p": "yīyàng",
      "e": "Igual",
      "a": [
       "Semejante"
      ]
     },
     {
      "z": "一起",
      "t": "一起",
      "p": "yīqǐ",
      "e": "Juntos",
      "a": [
       "Simultáneamente"
      ]
     },
     {
      "z": "一边",
      "t": "一邊",
      "p": "yībiān",
      "e": "Lado",
      "a": [
       "Mientras"
      ]
     }
    ],
    "g": "跟…一样"
   },
   {
    "id": "h3-c12",
    "zh": "他___听音乐，一边做饭。",
    "zhT": "他___聽音樂，一邊做飯。",
    "es": "Escucha música mientras cocina.",
    "opts": [
     {
      "z": "一边",
      "t": "一邊",
      "p": "yībiān",
      "e": "Lado",
      "a": [
       "Mientras"
      ]
     },
     {
      "z": "一起",
      "t": "一起",
      "p": "yīqǐ",
      "e": "Juntos",
      "a": [
       "Simultáneamente"
      ]
     },
     {
      "z": "一样",
      "t": "一樣",
      "p": "yīyàng",
      "e": "Igual",
      "a": [
       "Semejante"
      ]
     }
    ],
    "g": "一边…一边"
   },
   {
    "id": "h3-c13",
    "zh": "这家饭馆的菜不但便宜，___很好吃。",
    "zhT": "這家飯館的菜不但便宜，___很好吃。",
    "es": "La comida de este restaurante no solo es barata, sino también muy rica.",
    "opts": [
     {
      "z": "而且",
      "t": "而且",
      "p": "érqiě",
      "e": "Además",
      "a": [
       "Y además"
      ]
     },
     {
      "z": "所以",
      "t": "所以",
      "p": "suǒyǐ",
      "e": "Por eso"
     },
     {
      "z": "但是",
      "t": "但是",
      "p": "dànshì",
      "e": "Pero",
      "a": [
       "Sin embargo"
      ]
     }
    ],
    "g": "不但…而且"
   },
   {
    "id": "h3-c14",
    "zh": "如果你有问题，可以给经理打电话___发邮件。",
    "zhT": "如果你有問題，可以給經理打電話___發郵件。",
    "es": "Si tenés algún problema, podés llamar al gerente o mandarle un correo.",
    "opts": [
     {
      "z": "或者",
      "t": "或者",
      "p": "huòzhě",
      "e": "O bien",
      "a": [
       "Tal vez"
      ]
     },
     {
      "z": "还是",
      "t": "還是",
      "p": "háishi",
      "e": "O",
      "a": [
       "Tal vez"
      ]
     },
     {
      "z": "而且",
      "t": "而且",
      "p": "érqiě",
      "e": "Además",
      "a": [
       "Y además"
      ]
     }
    ],
    "g": "或者"
   },
   {
    "id": "h3-c15",
    "zh": "___每天坚持运动，身体才会更健康。",
    "zhT": "___每天堅持運動，身體才會更健康。",
    "es": "Solo si hacés ejercicio todos los días vas a estar más sano.",
    "opts": [
     {
      "z": "只有",
      "t": "只有",
      "p": "zhǐyǒu",
      "e": "Solo",
      "a": [
       "Únicamente"
      ]
     },
     {
      "z": "只要",
      "t": "只要",
      "p": "zhǐyào",
      "e": "Siempre que"
     },
     {
      "z": "如果",
      "t": "如果",
      "p": "rúguǒ",
      "e": "Si",
      "a": [
       "En caso de"
      ]
     }
    ],
    "g": "只有…才"
   },
   {
    "id": "h3-c16",
    "zh": "虽然这个问题很难，但是___努力，就一定能解决。",
    "zhT": "雖然這個問題很難，但是___努力，就一定能解決。",
    "es": "Aunque este problema es difícil, si te esforzás seguro lo podés resolver.",
    "opts": [
     {
      "z": "只要",
      "t": "只要",
      "p": "zhǐyào",
      "e": "Siempre que"
     },
     {
      "z": "只有",
      "t": "只有",
      "p": "zhǐyǒu",
      "e": "Solo",
      "a": [
       "Únicamente"
      ]
     },
     {
      "z": "为了",
      "t": "為了",
      "p": "wèile",
      "e": "Para",
      "a": [
       "Con el fin de"
      ]
     }
    ],
    "g": "只要…就"
   },
   {
    "id": "h3-c17",
    "zh": "___我在地铁上看见了以前的同学。",
    "zhT": "___我在地鐵上看見了以前的同學。",
    "es": "Hace un rato vi en el subte a un excompañero.",
    "opts": [
     {
      "z": "刚才",
      "t": "剛才",
      "p": "gāngcái",
      "e": "Hace un momento",
      "a": [
       "Ahora"
      ]
     },
     {
      "z": "以后",
      "t": "以後",
      "p": "yǐhòu",
      "e": "Después"
     },
     {
      "z": "马上",
      "t": "馬上",
      "p": "mǎshàng",
      "e": "Inmediatamente",
      "a": [
       "Al instante"
      ]
     }
    ]
   },
   {
    "id": "h3-c18",
    "zh": "这件衬衫的颜色跟那条裤子不太___，你换一件吧。",
    "zhT": "這件襯衫的顏色跟那條褲子不太___，你換一件吧。",
    "es": "El color de esta camisa no combina con ese pantalón; cambiala por otra.",
    "opts": [
     {
      "z": "一样",
      "t": "一樣",
      "p": "yīyàng",
      "e": "Igual",
      "a": [
       "Semejante"
      ]
     },
     {
      "z": "一起",
      "t": "一起",
      "p": "yīqǐ",
      "e": "Juntos",
      "a": [
       "Simultáneamente"
      ]
     },
     {
      "z": "一点儿",
      "t": "一點兒",
      "p": "yīdiǎnr",
      "e": "Un poco",
      "a": [
       "Ligeramente"
      ]
     }
    ],
    "g": "跟…一样"
   },
   {
    "id": "h3-c19",
    "zh": "请帮我___一下那个瓶子，太高了，我拿不到。",
    "zhT": "請幫我___一下那個瓶子，太高了，我拿不到。",
    "es": "Por favor, alcanzame esa botella; está muy alta y no llego.",
    "opts": [
     {
      "z": "拿",
      "t": "拿",
      "p": "ná",
      "e": "Tomar",
      "a": [
       "Agarrar"
      ]
     },
     {
      "z": "送",
      "t": "送",
      "p": "sòng",
      "e": "Regalar",
      "a": [
       "Enviar"
      ]
     },
     {
      "z": "换",
      "t": "換",
      "p": "huàn",
      "e": "Cambiar",
      "a": [
       "Intercambiar"
      ]
     }
    ]
   },
   {
    "id": "h3-c20",
    "zh": "昨天我去银行___了钱，准备周末去旅游。",
    "zhT": "昨天我去銀行___了錢，準備週末去旅遊。",
    "es": "Ayer fui al banco a cambiar plata, porque el fin de semana me voy de viaje.",
    "opts": [
     {
      "z": "换",
      "t": "換",
      "p": "huàn",
      "e": "Cambiar",
      "a": [
       "Intercambiar"
      ]
     },
     {
      "z": "送",
      "t": "送",
      "p": "sòng",
      "e": "Regalar",
      "a": [
       "Enviar"
      ]
     },
     {
      "z": "借",
      "t": "借",
      "p": "jiè",
      "e": "Prestar",
      "a": [
       "Pedir"
      ]
     }
    ]
   },
   {
    "id": "h3-c21",
    "zh": "你觉得这个___怎么样？能不能解决这个问题？",
    "zhT": "你覺得這個___怎麼樣？能不能解決這個問題？",
    "es": "¿Qué te parece esta idea? ¿Sirve para resolver el problema?",
    "opts": [
     {
      "z": "办法",
      "t": "辦法",
      "p": "bànfǎ",
      "e": "Método",
      "a": [
       "Solución"
      ]
     },
     {
      "z": "地方",
      "t": "地方",
      "p": "dìfang",
      "e": "Lugar"
     },
     {
      "z": "关系",
      "t": "關係",
      "p": "guānxì",
      "e": "Relación",
      "a": [
       "Asunto"
      ]
     }
    ]
   },
   {
    "id": "h3-c22",
    "zh": "他本来打算坐飞机，___因为天气不好，改坐火车了。",
    "zhT": "他本來打算坐飛機，___因為天氣不好，改坐火車了。",
    "es": "Al principio pensaba ir en avión, pero después, por el mal tiempo, cambió al tren.",
    "opts": [
     {
      "z": "后来",
      "t": "後來",
      "p": "hòulái",
      "e": "Después",
      "a": [
       "Luego"
      ]
     },
     {
      "z": "然后",
      "t": "然後",
      "p": "ránhòu",
      "e": "Luego",
      "a": [
       "Después"
      ]
     },
     {
      "z": "以后",
      "t": "以後",
      "p": "yǐhòu",
      "e": "Después"
     }
    ],
    "g": "后来"
   },
   {
    "id": "h3-c23",
    "zh": "这家饭馆的菜太多了，我吃了一点儿就___了。",
    "zhT": "這家飯館的菜太多了，我吃了一點兒就___了。",
    "es": "En este restaurante sirven mucha comida; comí un poco y ya estoy lleno.",
    "opts": [
     {
      "z": "饱",
      "t": "飽",
      "p": "bǎo",
      "e": "Lleno",
      "a": [
       "Saciado"
      ]
     },
     {
      "z": "饿",
      "t": "餓",
      "p": "è",
      "e": "Hambre/hambriento"
     },
     {
      "z": "渴",
      "t": "渴",
      "p": "kě",
      "e": "Sediento",
      "a": [
       "Árido"
      ]
     }
    ]
   },
   {
    "id": "h3-c24",
    "zh": "请你___，明天以前我一定做完。",
    "zhT": "請你___，明天以前我一定做完。",
    "es": "Quedate tranquilo: antes de mañana lo termino sin falta.",
    "opts": [
     {
      "z": "放心",
      "t": "放心",
      "p": "fàngxīn",
      "e": "Tranquilizarse",
      "a": [
       "No preocuparse"
      ]
     },
     {
      "z": "关心",
      "t": "關心",
      "p": "guānxīn",
      "e": "Preocuparse",
      "a": [
       "Importar"
      ]
     },
     {
      "z": "小心",
      "t": "小心",
      "p": "xiǎoxīn",
      "e": "Cuidado"
     }
    ]
   },
   {
    "id": "h3-c25",
    "zh": "我___这里的空气比北京干净多了。",
    "zhT": "我___這裡的空氣比北京乾淨多了。",
    "es": "Me di cuenta de que acá el aire es mucho más limpio que en Pekín.",
    "opts": [
     {
      "z": "发现",
      "t": "發現",
      "p": "fāxiàn",
      "e": "Descubrir",
      "a": [
       "Notar"
      ]
     },
     {
      "z": "告诉",
      "t": "告訴",
      "p": "gàosu",
      "e": "Decir"
     },
     {
      "z": "帮助",
      "t": "幫助",
      "p": "bāngzhù",
      "e": "Ayudar",
      "a": [
       "Auxiliar"
      ]
     }
    ]
   },
   {
    "id": "h3-c26",
    "zh": "虽然我很累，但是我还是每天去医院___生病的妈妈。",
    "zhT": "雖然我很累，但是我還是每天去醫院___生病的媽媽。",
    "es": "Aunque estoy muy cansado, igual voy todos los días al hospital a cuidar a mi mamá enferma.",
    "opts": [
     {
      "z": "照顾",
      "t": "照顧",
      "p": "zhàogù",
      "e": "Cuidar"
     },
     {
      "z": "认识",
      "t": "認識",
      "p": "rènshi",
      "e": "Conocer",
      "a": [
       "Reconocer"
      ]
     },
     {
      "z": "介绍",
      "t": "介紹",
      "p": "jièshào",
      "e": "Presentar",
      "a": [
       "Introducir"
      ]
     }
    ]
   },
   {
    "id": "h3-c27",
    "zh": "___做完了所有的作业，我可以休息一下了。",
    "zhT": "___做完了所有的作業，我可以休息一下了。",
    "es": "Por fin terminé toda la tarea; puedo descansar un rato.",
    "opts": [
     {
      "z": "终于",
      "t": "終於",
      "p": "zhōngyú",
      "e": "Finalmente",
      "a": [
       "Al fin"
      ]
     },
     {
      "z": "突然",
      "t": "突然",
      "p": "tūrán",
      "e": "Repentino",
      "a": [
       "Inesperado"
      ]
     },
     {
      "z": "一直",
      "t": "一直",
      "p": "yīzhí",
      "e": "Siempre"
     }
    ]
   },
   {
    "id": "h3-c28",
    "zh": "___路上车太多，我上班晚了半个小时。",
    "zhT": "___路上車太多，我上班晚了半個小時。",
    "es": "Como había muchos autos en el camino, llegué media hora tarde al trabajo.",
    "opts": [
     {
      "z": "因为",
      "t": "因為",
      "p": "yīnwèi",
      "e": "Porque"
     },
     {
      "z": "为了",
      "t": "為了",
      "p": "wèile",
      "e": "Para",
      "a": [
       "Con el fin de"
      ]
     },
     {
      "z": "除了",
      "t": "除了",
      "p": "chúle",
      "e": "Excepto",
      "a": [
       "Salvo"
      ]
     }
    ],
    "g": "因为"
   },
   {
    "id": "h3-c29",
    "zh": "最近天气变化很大，你要多___身体。",
    "zhT": "最近天氣變化很大，你要多___身體。",
    "es": "Últimamente el tiempo cambia mucho; cuidate.",
    "opts": [
     {
      "z": "注意",
      "t": "注意",
      "p": "zhùyì",
      "e": "Prestar atención",
      "a": [
       "Fijarse"
      ]
     },
     {
      "z": "认真",
      "t": "認真",
      "p": "rènzhēn",
      "e": "Serio",
      "a": [
       "Cuidadoso"
      ]
     },
     {
      "z": "放心",
      "t": "放心",
      "p": "fàngxīn",
      "e": "Tranquilizarse",
      "a": [
       "No preocuparse"
      ]
     }
    ]
   },
   {
    "id": "h3-c30",
    "zh": "我___明年可以去中国旅游，看看长城。",
    "zhT": "我___明年可以去中國旅遊，看看長城。",
    "es": "Espero poder viajar a China el año que viene y conocer la Gran Muralla.",
    "opts": [
     {
      "z": "希望",
      "t": "希望",
      "p": "xīwàng",
      "e": "Esperar",
      "a": [
       "Desear"
      ]
     },
     {
      "z": "觉得",
      "t": "覺得",
      "p": "juéde",
      "e": "Sentir",
      "a": [
       "Pensar"
      ]
     },
     {
      "z": "发现",
      "t": "發現",
      "p": "fāxiàn",
      "e": "Descubrir",
      "a": [
       "Notar"
      ]
     }
    ]
   },
   {
    "id": "h3-c31",
    "zh": "他___喜欢中国文化，常常去图书馆看中文书。",
    "zhT": "他___喜歡中國文化，常常去圖書館看中文書。",
    "es": "Le gusta muchísimo la cultura china y va seguido a la biblioteca a leer libros en chino.",
    "opts": [
     {
      "z": "特别",
      "t": "特別",
      "p": "tèbié",
      "e": "Especial"
     },
     {
      "z": "一共",
      "t": "一共",
      "p": "yīgòng",
      "e": "En total"
     },
     {
      "z": "已经",
      "t": "已經",
      "p": "yǐjīng",
      "e": "Ya"
     }
    ]
   },
   {
    "id": "h3-c32",
    "zh": "你___门关上吧，外面风很大。",
    "zhT": "你___門關上吧，外面風很大。",
    "es": "Cerrá la puerta, que afuera hay mucho viento.",
    "opts": [
     {
      "z": "把",
      "t": "把",
      "p": "bǎ",
      "e": "Partícula que adelanta el objeto",
      "a": [
       "Agarrar",
       "Sostener"
      ]
     },
     {
      "z": "被",
      "t": "被",
      "p": "bèi",
      "e": "Marca de voz pasiva",
      "a": [
       "Por (en pasiva)"
      ]
     },
     {
      "z": "给",
      "t": "給",
      "p": "gěi",
      "e": "Dar/con"
     }
    ],
    "g": "把"
   }
  ]
 },
 "HSK4": {
  "dialogues": [
   {
    "id": "h4-d1",
    "lines": [
     {
      "who": "a",
      "zh": "王老师，明天的会议改到几点了？",
      "zhT": "王老師，明天的會議改到幾點了？",
      "es": "Profe Wang, ¿a qué hora pasaron la reunión de mañana?"
     },
     {
      "who": "b",
      "zh": "本来是九点，因为校长有事，推迟到十点半了。",
      "zhT": "本來是九點，因為校長有事，推遲到十點半了。",
      "es": "Iba a ser a las nueve, pero el director tiene algo que hacer y la pasaron a las diez y media."
     },
     {
      "who": "a",
      "zh": "那我还来得及先把作业改完。",
      "zhT": "那我還來得及先把作業改完。",
      "es": "Entonces me da el tiempo para terminar de corregir las tareas antes."
     },
     {
      "who": "b",
      "zh": "对，不过别忘了带上这学期的成绩表。",
      "zhT": "對，不過別忘了帶上這學期的成績表。",
      "es": "Sí, pero no te olvides de llevar la planilla de notas de este cuatrimestre."
     }
    ],
    "q": {
     "es": "¿A qué hora es ahora la reunión?",
     "opts": [
      "A las diez y media",
      "A las nueve",
      "A las diez",
      "A las nueve y media"
     ]
    }
   },
   {
    "id": "h4-d2",
    "lines": [
     {
      "who": "a",
      "zh": "你最近怎么总是这么累？",
      "zhT": "你最近怎麼總是這麼累？",
      "es": "¿Por qué andás tan cansado últimamente?"
     },
     {
      "who": "b",
      "zh": "学校让我们每个人准备一节公开课，我已经准备了两个星期了。",
      "zhT": "學校讓我們每個人準備一節公開課，我已經準備了兩個星期了。",
      "es": "La escuela nos pidió a cada uno preparar una clase abierta y ya llevo dos semanas preparándola."
     },
     {
      "who": "a",
      "zh": "什么时候上？",
      "zhT": "什麼時候上？",
      "es": "¿Cuándo la das?"
     },
     {
      "who": "b",
      "zh": "下周三。我担心学生紧张，不敢回答问题。",
      "zhT": "下週三。我擔心學生緊張，不敢回答問題。",
      "es": "El miércoles que viene. Me preocupa que los alumnos se pongan nerviosos y no se animen a contestar."
     },
     {
      "who": "a",
      "zh": "别担心，你跟他们关系那么好，他们一定会积极参加的。",
      "zhT": "別擔心，你跟他們關係那麼好，他們一定會積極參加的。",
      "es": "No te preocupes, te llevás tan bien con ellos que seguro van a participar con ganas."
     }
    ],
    "q": {
     "es": "¿Por qué está tan cansado?",
     "opts": [
      "Está preparando una clase abierta",
      "Tiene muchos exámenes para corregir",
      "Volvió hace poco de un viaje",
      "Está enfermo desde hace dos semanas"
     ]
    }
   },
   {
    "id": "h4-d3",
    "lines": [
     {
      "who": "a",
      "zh": "您好，我昨天在这儿买的这件衬衫有点儿小，能换吗？",
      "zhT": "您好，我昨天在這兒買的這件襯衫有點兒小，能換嗎？",
      "es": "Hola, esta camisa que compré ayer acá me queda un poco chica, ¿la puedo cambiar?"
     },
     {
      "who": "b",
      "zh": "可以，请问您带发票了吗？",
      "zhT": "可以，請問您帶發票了嗎？",
      "es": "Sí, ¿trajo la factura?"
     },
     {
      "who": "a",
      "zh": "带了，在这儿。",
      "zhT": "帶了，在這兒。",
      "es": "Sí, acá está."
     },
     {
      "who": "b",
      "zh": "好的。大一号的只有蓝色的了，您看行吗？",
      "zhT": "好的。大一號的只有藍色的了，您看行嗎？",
      "es": "Bien. En un talle más grande solo queda la azul, ¿le sirve?"
     },
     {
      "who": "a",
      "zh": "没问题，蓝色的也挺好看。",
      "zhT": "沒問題，藍色的也挺好看。",
      "es": "No hay problema, la azul también es linda."
     }
    ],
    "q": {
     "es": "¿Qué va a hacer el cliente?",
     "opts": [
      "Cambiar la camisa por una azul más grande",
      "Devolver la camisa y pedir el dinero",
      "Comprar otra camisa del mismo color",
      "Volver mañana con la factura"
     ]
    }
   },
   {
    "id": "h4-d4",
    "lines": [
     {
      "who": "a",
      "zh": "咱们周末去爬山的计划还按原来的安排吗？",
      "zhT": "咱們週末去爬山的計劃還按原來的安排嗎？",
      "es": "¿Seguimos con el plan de ir a la montaña el fin de semana como estaba?"
     },
     {
      "who": "b",
      "zh": "天气预报说周六有雨，周日是晴天。",
      "zhT": "天氣預報說週六有雨，週日是晴天。",
      "es": "El pronóstico dice que el sábado llueve y el domingo está despejado."
     },
     {
      "who": "a",
      "zh": "那我们改成周日去吧。",
      "zhT": "那我們改成周日去吧。",
      "es": "Entonces cambiemos y vamos el domingo."
     },
     {
      "who": "b",
      "zh": "好，我通知一下其他同学。",
      "zhT": "好，我通知一下其他同學。",
      "es": "Dale, aviso a los demás compañeros."
     }
    ],
    "q": {
     "es": "¿Cuándo van a ir a la montaña?",
     "opts": [
      "El domingo",
      "El sábado",
      "Hoy mismo",
      "El fin de semana que viene"
     ]
    }
   },
   {
    "id": "h4-d5",
    "lines": [
     {
      "who": "a",
      "zh": "你学汉语多长时间了？",
      "zhT": "你學漢語多長時間了？",
      "es": "¿Hace cuánto que estudiás chino?"
     },
     {
      "who": "b",
      "zh": "快三年了。刚开始的时候觉得声调特别难，现在好多了。",
      "zhT": "快三年了。剛開始的時候覺得聲調特別難，現在好多了。",
      "es": "Casi tres años. Al principio los tonos me parecían dificilísimos; ahora estoy mucho mejor."
     },
     {
      "who": "a",
      "zh": "你有什么好办法吗？",
      "zhT": "你有什麼好辦法嗎？",
      "es": "¿Tenés algún buen método?"
     },
     {
      "who": "b",
      "zh": "我每天都听中文广播，还常常跟中国朋友聊天。",
      "zhT": "我每天都聽中文廣播，還常常跟中國朋友聊天。",
      "es": "Escucho radio en chino todos los días y charlo seguido con amigos chinos."
     },
     {
      "who": "a",
      "zh": "看来多练习才是最重要的。",
      "zhT": "看來多練習才是最重要的。",
      "es": "Parece que practicar mucho es lo más importante."
     }
    ],
    "q": {
     "es": "¿Qué le resultaba más difícil al principio?",
     "opts": [
      "Los tonos",
      "Los caracteres",
      "La gramática",
      "Entender la radio"
     ]
    }
   },
   {
    "id": "h4-d6",
    "lines": [
     {
      "who": "a",
      "zh": "你为什么想来我们学校工作？",
      "zhT": "你為什麼想來我們學校工作？",
      "es": "¿Por qué querés trabajar en nuestra escuela?"
     },
     {
      "who": "b",
      "zh": "我很喜欢教孩子，而且贵校的教育方法很吸引我。",
      "zhT": "我很喜歡教孩子，而且貴校的教育方法很吸引我。",
      "es": "Me gusta mucho enseñar a chicos y, además, me atrae el método educativo de su escuela."
     },
     {
      "who": "a",
      "zh": "你以前有过教学经验吗？",
      "zhT": "你以前有過教學經驗嗎？",
      "es": "¿Tenés experiencia dando clases?"
     },
     {
      "who": "b",
      "zh": "有，我在一所语言学校当了两年汉语老师。",
      "zhT": "有，我在一所語言學校當了兩年漢語老師。",
      "es": "Sí, fui profesor de chino dos años en una escuela de idiomas."
     },
     {
      "who": "a",
      "zh": "好的，我们下周会通知你结果。",
      "zhT": "好的，我們下週會通知你結果。",
      "es": "Muy bien, la semana que viene te avisamos el resultado."
     }
    ],
    "q": {
     "es": "¿Qué experiencia tiene quien busca el trabajo?",
     "opts": [
      "Fue profesor de chino dos años",
      "Ya trabajó en esta misma escuela",
      "Nunca dio clases",
      "Dirigió una escuela de idiomas"
     ]
    }
   },
   {
    "id": "h4-d7",
    "lines": [
     {
      "who": "a",
      "zh": "大夫，我这几天头疼得很严重，晚上都睡不好。",
      "zhT": "大夫，我這幾天頭疼得很嚴重，晚上都睡不好。",
      "es": "Doctor, estos días me duele mucho la cabeza y a la noche no puedo dormir bien."
     },
     {
      "who": "b",
      "zh": "发烧吗？",
      "zhT": "發燒嗎？",
      "es": "¿Tiene fiebre?"
     },
     {
      "who": "a",
      "zh": "不发烧，就是没有力气。",
      "zhT": "不發燒，就是沒有力氣。",
      "es": "Fiebre no, solo me siento sin fuerzas."
     },
     {
      "who": "b",
      "zh": "可能是感冒了。这个药一天吃三次，饭后吃。多喝水，少吃辣的。",
      "zhT": "可能是感冒了。這個藥一天吃三次，飯後吃。多喝水，少吃辣的。",
      "es": "Puede ser un resfrío. Tome este remedio tres veces por día, después de comer. Tome mucha agua y coma poco picante."
     }
    ],
    "q": {
     "es": "¿Qué le indica el médico?",
     "opts": [
      "Tomar el remedio tres veces por día después de comer",
      "Tomar el remedio antes de dormir",
      "Comer picante para curarse",
      "Volver mañana si tiene fiebre"
     ]
    }
   },
   {
    "id": "h4-d8",
    "lines": [
     {
      "who": "a",
      "zh": "你看见我的手机了吗？我到处都找不到。",
      "zhT": "你看見我的手機了嗎？我到處都找不到。",
      "es": "¿Viste mi celular? No lo encuentro por ningún lado."
     },
     {
      "who": "b",
      "zh": "你最后一次用是在哪儿？",
      "zhT": "你最後一次用是在哪兒？",
      "es": "¿Dónde lo usaste por última vez?"
     },
     {
      "who": "a",
      "zh": "好像是在图书馆查资料的时候。",
      "zhT": "好像是在圖書館查資料的時候。",
      "es": "Creo que fue en la biblioteca, cuando buscaba material."
     },
     {
      "who": "b",
      "zh": "那你快去图书馆问问吧，说不定有人找到了，交给了工作人员。",
      "zhT": "那你快去圖書館問問吧，說不定有人找到了，交給了工作人員。",
      "es": "Entonces andá rápido a preguntar a la biblioteca; capaz alguien lo encontró y se lo dio al personal."
     }
    ],
    "q": {
     "es": "¿Dónde cree que usó el celular por última vez?",
     "opts": [
      "En la biblioteca",
      "En el aula",
      "En el colectivo",
      "En la casa de su amigo"
     ]
    }
   },
   {
    "id": "h4-d9",
    "lines": [
     {
      "who": "a",
      "zh": "这套房子离地铁站远不远？",
      "zhT": "這套房子離地鐵站遠不遠？",
      "es": "¿Este departamento queda lejos del subte?"
     },
     {
      "who": "b",
      "zh": "不远，走路五分钟就到了。",
      "zhT": "不遠，走路五分鐘就到了。",
      "es": "No, caminando llegás en cinco minutos."
     },
     {
      "who": "a",
      "zh": "房租一个月多少钱？",
      "zhT": "房租一個月多少錢？",
      "es": "¿Cuánto es el alquiler por mes?"
     },
     {
      "who": "b",
      "zh": "三千五，包括水电费。",
      "zhT": "三千五，包括水電費。",
      "es": "Tres mil quinientos, con agua y luz incluidas."
     },
     {
      "who": "a",
      "zh": "价格还可以，就是房间有点儿小。",
      "zhT": "價格還可以，就是房間有點兒小。",
      "es": "El precio está bien; lo único es que los ambientes son un poco chicos."
     }
    ],
    "q": {
     "es": "¿Qué no le convence del departamento?",
     "opts": [
      "Los ambientes son un poco chicos",
      "Queda lejos del subte",
      "El alquiler es caro",
      "No incluye agua y luz"
     ]
    }
   },
   {
    "id": "h4-d10",
    "lines": [
     {
      "who": "a",
      "zh": "李老师，我儿子最近上课总是不认真，您看怎么办？",
      "zhT": "李老師，我兒子最近上課總是不認真，您看怎麼辦？",
      "es": "Maestra Li, mi hijo últimamente no presta atención en clase, ¿qué le parece que hagamos?"
     },
     {
      "who": "b",
      "zh": "他其实学习能力很强，就是容易被手机影响。",
      "zhT": "他其實學習能力很強，就是容易被手機影響。",
      "es": "En realidad tiene mucha capacidad para aprender; lo que pasa es que el celular lo distrae fácil."
     },
     {
      "who": "a",
      "zh": "我们在家也说过他好几次了。",
      "zhT": "我們在家也說過他好幾次了。",
      "es": "En casa también le dijimos varias veces."
     },
     {
      "who": "b",
      "zh": "我建议您每天晚上和他一起安排学习时间，让他自己管理手机。",
      "zhT": "我建議您每天晚上和他一起安排學習時間，讓他自己管理手機。",
      "es": "Le sugiero que cada noche organicen juntos el horario de estudio y que él mismo maneje el celular."
     }
    ],
    "q": {
     "es": "¿Qué sugiere la maestra?",
     "opts": [
      "Organizar con el chico el horario de estudio",
      "Quitarle el celular para siempre",
      "Cambiarlo de escuela",
      "Hablar con el director"
     ]
    }
   },
   {
    "id": "h4-d11",
    "lines": [
     {
      "who": "a",
      "zh": "喂，你好，我想订明天晚上七点的位子。",
      "zhT": "喂，你好，我想訂明天晚上七點的位子。",
      "es": "Hola, buenas, quería reservar una mesa para mañana a las siete de la noche."
     },
     {
      "who": "b",
      "zh": "好的，请问几位？",
      "zhT": "好的，請問幾位？",
      "es": "Muy bien, ¿para cuántas personas?"
     },
     {
      "who": "a",
      "zh": "八个人，最好是安静一点儿的房间。",
      "zhT": "八個人，最好是安靜一點兒的房間。",
      "es": "Ocho, y si se puede en un salón más tranquilo."
     },
     {
      "who": "b",
      "zh": "不好意思，房间都已经订满了，外面还有位子，可以吗？",
      "zhT": "不好意思，房間都已經訂滿了，外面還有位子，可以嗎？",
      "es": "Perdón, los salones ya están todos reservados; quedan mesas afuera, ¿le sirve?"
     },
     {
      "who": "a",
      "zh": "那好吧，就坐外面吧。",
      "zhT": "那好吧，就坐外面吧。",
      "es": "Bueno, nos sentamos afuera entonces."
     }
    ],
    "q": {
     "es": "¿Dónde se van a sentar?",
     "opts": [
      "Afuera",
      "En un salón tranquilo",
      "En la barra",
      "En otro restaurante"
     ]
    }
   },
   {
    "id": "h4-d12",
    "lines": [
     {
      "who": "a",
      "zh": "这次考试你准备得怎么样了？",
      "zhT": "這次考試你準備得怎麼樣了？",
      "es": "¿Cómo venís con la preparación de este examen?"
     },
     {
      "who": "b",
      "zh": "阅读和听力还行，写作我最没有信心。",
      "zhT": "閱讀和聽力還行，寫作我最沒有信心。",
      "es": "Lectura y comprensión auditiva bien; con la escritura es con lo que menos confianza tengo."
     },
     {
      "who": "a",
      "zh": "我也是。老师说写之前要先想好每一段写什么。",
      "zhT": "我也是。老師說寫之前要先想好每一段寫什麼。",
      "es": "Yo también. La profe dice que antes de escribir hay que pensar bien qué va en cada párrafo."
     },
     {
      "who": "b",
      "zh": "好主意，今天晚上我就试试。",
      "zhT": "好主意，今天晚上我就試試。",
      "es": "Buena idea, esta noche lo pruebo."
     }
    ],
    "q": {
     "es": "¿Qué parte del examen le preocupa más?",
     "opts": [
      "La escritura",
      "La lectura",
      "La comprensión auditiva",
      "La parte oral"
     ]
    }
   }
  ],
  "readings": [
   {
    "id": "h4-r1",
    "zh": "很多人认为，学外语最好的方法是去国外生活。这当然有用，但是并不是每个人都有这样的机会。其实，只要每天坚持听、说、读、写，在自己的国家也能把外语学好。",
    "zhT": "很多人認為，學外語最好的方法是去國外生活。這當然有用，但是並不是每個人都有這樣的機會。其實，只要每天堅持聽、說、讀、寫，在自己的國家也能把外語學好。",
    "es": "Mucha gente piensa que la mejor manera de aprender un idioma es vivir en el exterior. Claro que sirve, pero no todos tienen esa oportunidad. En realidad, con escuchar, hablar, leer y escribir todos los días, se puede aprender bien un idioma en el propio país.",
    "q": {
     "es": "Según el texto, ¿cómo se puede aprender bien un idioma?",
     "opts": [
      "Practicando todos los días, aunque no se viaje",
      "Solo viviendo en el exterior",
      "Estudiando gramática durante un año",
      "Mirando películas sin subtítulos"
     ]
    }
   },
   {
    "id": "h4-r2",
    "zh": "我们学校的图书馆周一到周五早上八点开门，晚上十点关门；周末只开半天，从上午九点到下午一点。借书的时候必须带学生证，每次最多可以借五本。",
    "zhT": "我們學校的圖書館週一到週五早上八點開門，晚上十點關門；週末只開半天，從上午九點到下午一點。借書的時候必須帶學生證，每次最多可以借五本。",
    "es": "La biblioteca de nuestra escuela abre de lunes a viernes a las ocho de la mañana y cierra a las diez de la noche; los fines de semana abre medio día, de nueve a una. Para sacar libros hay que llevar la libreta de estudiante, y se pueden sacar hasta cinco por vez.",
    "q": {
     "es": "¿Qué hace falta para sacar libros?",
     "opts": [
      "Llevar la libreta de estudiante",
      "Pagar una cuota",
      "Ir el fin de semana",
      "Devolver cinco libros antes"
     ]
    }
   },
   {
    "id": "h4-r3",
    "zh": "小张以前在一家大公司工作，收入不错，可是他一直觉得这份工作没意思。去年他换了工作，开始在一所小学教数学。虽然现在工资比以前低，但是他每天都很开心。",
    "zhT": "小張以前在一家大公司工作，收入不錯，可是他一直覺得這份工作沒意思。去年他換了工作，開始在一所小學教數學。雖然現在工資比以前低，但是他每天都很開心。",
    "es": "Xiao Zhang trabajaba en una empresa grande y ganaba bien, pero siempre sintió que ese trabajo no le interesaba. El año pasado cambió de trabajo y empezó a enseñar matemática en una escuela primaria. Aunque ahora gana menos que antes, todos los días está contento.",
    "q": {
     "es": "¿Cómo se siente Xiao Zhang con su trabajo nuevo?",
     "opts": [
      "Contento, aunque gana menos",
      "Contento, porque gana más",
      "Extraña su trabajo anterior",
      "Quiere volver a la empresa"
     ]
    }
   },
   {
    "id": "h4-r4",
    "zh": "现在越来越多的年轻人喜欢在网上买东西，因为又方便又便宜。不过，网上的东西有时候和照片上的不一样，所以买之前最好先看看别人的评价。",
    "zhT": "現在越來越多的年輕人喜歡在網上買東西，因為又方便又便宜。不過，網上的東西有時候和照片上的不一樣，所以買之前最好先看看別人的評價。",
    "es": "Cada vez más jóvenes prefieren comprar en internet porque es cómodo y barato. Pero a veces lo que llega no es igual a la foto, así que antes de comprar conviene leer las opiniones de otros.",
    "q": {
     "es": "¿Qué recomienda el texto antes de comprar en internet?",
     "opts": [
      "Leer las opiniones de otros compradores",
      "Comparar con un negocio de la calle",
      "Comprar solo cosas baratas",
      "Pedirle más fotos al vendedor"
     ]
    }
   },
   {
    "id": "h4-r5",
    "zh": "中国人过春节的时候，不管离家多远，都要想办法回家跟家人一起吃年夜饭。所以每年春节前后，火车站和机场总是特别热闹，票也很难买。",
    "zhT": "中國人過春節的時候，不管離家多遠，都要想辦法回家跟家人一起吃年夜飯。所以每年春節前後，火車站和機場總是特別熱鬧，票也很難買。",
    "es": "Para el Año Nuevo chino, por lejos que estén, los chinos buscan la forma de volver a casa a cenar en familia la víspera. Por eso, cada año en esas fechas, las estaciones y los aeropuertos están llenísimos y cuesta mucho conseguir pasaje.",
    "q": {
     "es": "¿Por qué cuesta conseguir pasajes en esas fechas?",
     "opts": [
      "Porque mucha gente vuelve a su casa",
      "Porque suben los precios",
      "Porque en invierno hay pocos trenes",
      "Porque cierran los aeropuertos"
     ]
    }
   },
   {
    "id": "h4-r6",
    "zh": "有的父母觉得孩子的成绩是最重要的，所以周末也让孩子去上各种课。但是很多教育工作者认为，孩子也需要时间玩儿和休息，这样才能健康地长大。",
    "zhT": "有的父母覺得孩子的成績是最重要的，所以週末也讓孩子去上各種課。但是很多教育工作者認為，孩子也需要時間玩兒和休息，這樣才能健康地長大。",
    "es": "Algunos padres creen que las notas son lo más importante, así que también los fines de semana mandan a sus hijos a todo tipo de clases. Pero muchos educadores opinan que los chicos también necesitan tiempo para jugar y descansar; solo así crecen sanos.",
    "q": {
     "es": "¿Qué opinan muchos educadores?",
     "opts": [
      "Los chicos también necesitan jugar y descansar",
      "Las notas son lo más importante",
      "Conviene sumar clases los fines de semana",
      "Los padres no deben ayudar con la tarea"
     ]
    }
   },
   {
    "id": "h4-r7",
    "zh": "上课的时候只是听是不够的。人不可能把所有内容都记住，很多东西过几天就忘了。所以最好准备一个本子，把老师讲的重点记下来，下课以后再复习一遍。",
    "zhT": "上課的時候只是聽是不夠的。人不可能把所有內容都記住，很多東西過幾天就忘了。所以最好準備一個本子，把老師講的重點記下來，下課以後再複習一遍。",
    "es": "En clase no alcanza con escuchar. Nadie puede acordarse de todo, y mucho se olvida en pocos días. Por eso conviene tener un cuaderno, anotar lo principal que explica el docente y repasarlo después de clase.",
    "q": {
     "es": "¿Qué aconseja el texto?",
     "opts": [
      "Anotar lo principal y repasarlo después",
      "Escuchar sin escribir para concentrarse",
      "Grabar todas las clases",
      "Estudiar solo antes del examen"
     ]
    }
   },
   {
    "id": "h4-r8",
    "zh": "这家饭馆的菜很有特色，价格也不贵，所以生意一直很好。中午和晚上经常要排队，如果不想等，最好提前打电话订位子。",
    "zhT": "這家飯館的菜很有特色，價格也不貴，所以生意一直很好。中午和晚上經常要排隊，如果不想等，最好提前打電話訂位子。",
    "es": "La comida de este restaurante es muy particular y no es cara, así que siempre le va bien. Al mediodía y a la noche suele haber que hacer fila; si no querés esperar, conviene llamar antes para reservar.",
    "q": {
     "es": "¿Qué conviene hacer para no esperar?",
     "opts": [
      "Llamar antes para reservar",
      "Ir a la medianoche",
      "Pedir comida para llevar",
      "Ir solo los días de semana"
     ]
    }
   },
   {
    "id": "h4-r9",
    "zh": "运动对身体有很多好处，但是运动的方法也很重要。刚开始锻炼的人不要一下子运动太长时间，应该从每天二十分钟开始，然后慢慢增加。",
    "zhT": "運動對身體有很多好處，但是運動的方法也很重要。剛開始鍛鍊的人不要一下子運動太長時間，應該從每天二十分鐘開始，然後慢慢增加。",
    "es": "El ejercicio tiene muchos beneficios para el cuerpo, pero la forma de hacerlo también importa. Quien recién empieza a entrenar no debería hacer de golpe mucho tiempo: conviene arrancar con veinte minutos por día e ir aumentando de a poco.",
    "q": {
     "es": "¿Cómo debería empezar quien recién arranca a entrenar?",
     "opts": [
      "Con veinte minutos por día e ir aumentando",
      "Con dos horas por día",
      "Solo los fines de semana",
      "Corriendo lo más rápido posible"
     ]
    }
   },
   {
    "id": "h4-r10",
    "zh": "我们班上个月来了一位新同学，他是从西班牙来的。刚来的时候，他一句汉语也不会说。可是他非常努力，每天都问老师问题，现在已经能跟大家简单地交流了。",
    "zhT": "我們班上個月來了一位新同學，他是從西班牙來的。剛來的時候，他一句漢語也不會說。可是他非常努力，每天都問老師問題，現在已經能跟大家簡單地交流了。",
    "es": "El mes pasado llegó a nuestra clase un compañero nuevo que vino de España. Cuando llegó no sabía decir ni una frase en chino. Pero se esforzó muchísimo, todos los días le hacía preguntas al docente, y ahora ya puede comunicarse con todos de forma simple.",
    "q": {
     "es": "¿Cómo está ahora el compañero nuevo?",
     "opts": [
      "Ya puede comunicarse de forma simple",
      "Habla chino a la perfección",
      "Sigue sin decir una palabra",
      "Volvió a España"
     ]
    }
   }
  ],
  "orders": [
   {
    "id": "h4-o1",
    "zh": "请把这份材料交给校长",
    "zhT": "請把這份材料交給校長",
    "es": "Por favor, entregale este material al director.",
    "w": [
     "请",
     "把",
     "这份",
     "材料",
     "交给",
     "校长"
    ],
    "wT": [
     "請",
     "把",
     "這份",
     "材料",
     "交給",
     "校長"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o2",
    "zh": "他的汉语说得越来越流利了",
    "zhT": "他的漢語說得越來越流利了",
    "es": "Cada vez habla chino con más fluidez.",
    "w": [
     "他的",
     "汉语",
     "说得",
     "越来越",
     "流利了"
    ],
    "wT": [
     "他的",
     "漢語",
     "說得",
     "越來越",
     "流利了"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o3",
    "zh": "我的自行车被弟弟骑走了",
    "zhT": "我的自行車被弟弟騎走了",
    "es": "Mi hermano menor se llevó mi bicicleta.",
    "w": [
     "我的",
     "自行车",
     "被",
     "弟弟",
     "骑走了"
    ],
    "wT": [
     "我的",
     "自行車",
     "被",
     "弟弟",
     "騎走了"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o4",
    "zh": "这次考试比上次难得多",
    "zhT": "這次考試比上次難得多",
    "es": "Este examen es mucho más difícil que el anterior.",
    "w": [
     "这次考试",
     "比上次",
     "难",
     "得多"
    ],
    "wT": [
     "這次考試",
     "比上次",
     "難",
     "得多"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o5",
    "zh": "我对中国历史特别感兴趣",
    "zhT": "我對中國歷史特別感興趣",
    "es": "Me interesa muchísimo la historia de China.",
    "w": [
     "我",
     "对",
     "中国历史",
     "特别",
     "感兴趣"
    ],
    "wT": [
     "我",
     "對",
     "中國歷史",
     "特別",
     "感興趣"
    ],
    "alt": [
     "我特别对中国历史感兴趣"
    ],
    "altT": [
     "我特別對中國歷史感興趣"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o6",
    "zh": "这本书是我去年在北京买的",
    "zhT": "這本書是我去年在北京買的",
    "es": "Este libro lo compré el año pasado en Pekín.",
    "w": [
     "这本书",
     "是",
     "我去年",
     "在北京",
     "买的"
    ],
    "wT": [
     "這本書",
     "是",
     "我去年",
     "在北京",
     "買的"
    ],
    "alt": [
     "这本书我去年是在北京买的",
     "我去年是在北京买的这本书"
    ],
    "altT": [
     "這本書我去年是在北京買的",
     "我去年是在北京買的這本書"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o7",
    "zh": "这件事连他都不知道",
    "zhT": "這件事連他都不知道",
    "es": "Esto no lo sabe ni siquiera él.",
    "w": [
     "这件事",
     "连",
     "他",
     "都",
     "不知道"
    ],
    "wT": [
     "這件事",
     "連",
     "他",
     "都",
     "不知道"
    ],
    "alt": [
     "连他都不知道这件事"
    ],
    "altT": [
     "連他都不知道這件事"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o8",
    "zh": "学校为学生们准备了一个新教室",
    "zhT": "學校為學生們準備了一個新教室",
    "es": "La escuela les preparó un aula nueva a los alumnos.",
    "w": [
     "学校",
     "为",
     "学生们",
     "准备了",
     "一个",
     "新教室"
    ],
    "wT": [
     "學校",
     "為",
     "學生們",
     "準備了",
     "一個",
     "新教室"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o9",
    "zh": "往前走两百米就到了",
    "zhT": "往前走兩百米就到了",
    "es": "Caminás doscientos metros derecho y llegás.",
    "w": [
     "往前",
     "走",
     "两百米",
     "就",
     "到了"
    ],
    "wT": [
     "往前",
     "走",
     "兩百米",
     "就",
     "到了"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o10",
    "zh": "这个消息让大家非常吃惊",
    "zhT": "這個消息讓大家非常吃驚",
    "es": "La noticia sorprendió muchísimo a todos.",
    "w": [
     "这个",
     "消息",
     "让",
     "大家",
     "非常",
     "吃惊"
    ],
    "wT": [
     "這個",
     "消息",
     "讓",
     "大家",
     "非常",
     "吃驚"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o11",
    "zh": "请你把窗户打开一下",
    "zhT": "請你把窗戶打開一下",
    "es": "Abrí la ventana, por favor.",
    "w": [
     "请你",
     "把",
     "窗户",
     "打开",
     "一下"
    ],
    "wT": [
     "請你",
     "把",
     "窗戶",
     "打開",
     "一下"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o12",
    "zh": "他已经把作业写完了",
    "zhT": "他已經把作業寫完了",
    "es": "Ya terminó la tarea.",
    "w": [
     "他",
     "已经",
     "把",
     "作业",
     "写完了"
    ],
    "wT": [
     "他",
     "已經",
     "把",
     "作業",
     "寫完了"
    ],
    "alt": [
     "他把作业已经写完了"
    ],
    "altT": [
     "他把作業已經寫完了"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o13",
    "zh": "我们正在讨论下学期的计划",
    "zhT": "我們正在討論下學期的計劃",
    "es": "Estamos discutiendo el plan del próximo cuatrimestre.",
    "w": [
     "我们",
     "正在",
     "讨论",
     "下学期的",
     "计划"
    ],
    "wT": [
     "我們",
     "正在",
     "討論",
     "下學期的",
     "計劃"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o14",
    "zh": "这件事给我留下了很深的印象",
    "zhT": "這件事給我留下了很深的印象",
    "es": "Eso me dejó una impresión muy fuerte.",
    "w": [
     "这件事",
     "给",
     "我",
     "留下了",
     "很深的",
     "印象"
    ],
    "wT": [
     "這件事",
     "給",
     "我",
     "留下了",
     "很深的",
     "印象"
    ],
    "st": "ok"
   },
   {
    "id": "h4-o15",
    "zh": "我差点儿把护照忘在家里",
    "zhT": "我差點兒把護照忘在家裡",
    "es": "Casi me olvido el pasaporte en casa.",
    "w": [
     "我",
     "差点儿",
     "把",
     "护照",
     "忘在",
     "家里"
    ],
    "wT": [
     "我",
     "差點兒",
     "把",
     "護照",
     "忘在",
     "家裡"
    ],
    "alt": [
     "我把护照差点儿忘在家里"
    ],
    "altT": [
     "我把護照差點兒忘在家裡"
    ],
    "st": "ok"
   }
  ],
  "clozes": [
   {
    "id": "h4-c1",
    "zh": "___你已经决定了，我就不再说什么了。",
    "zhT": "___你已經決定了，我就不再說什麼了。",
    "es": "Ya que lo decidiste, no digo nada más.",
    "opts": [
     {
      "z": "既然",
      "t": "既然",
      "p": "jìrán",
      "e": "Ya que; dado que",
      "a": [
       "Ya que",
       "Dado que"
      ]
     },
     {
      "z": "虽然",
      "t": "雖然",
      "p": "suīrán",
      "e": "Aunque"
     },
     {
      "z": "不管",
      "t": "不管",
      "p": "bùguǎn",
      "e": "Sin importar"
     },
     {
      "z": "除了",
      "t": "除了",
      "p": "chúle",
      "e": "Excepto",
      "a": [
       "Salvo"
      ]
     }
    ],
    "g": "既然"
   },
   {
    "id": "h4-c2",
    "zh": "他最近工作很忙，___没有时间去看父母。",
    "zhT": "他最近工作很忙，___沒有時間去看父母。",
    "es": "Últimamente tiene mucho trabajo, por eso no tiene tiempo de visitar a sus padres.",
    "opts": [
     {
      "z": "因此",
      "t": "因此",
      "p": "yīncǐ",
      "e": "Por lo tanto",
      "a": [
       "Así pues"
      ]
     },
     {
      "z": "虽然",
      "t": "雖然",
      "p": "suīrán",
      "e": "Aunque"
     },
     {
      "z": "如果",
      "t": "如果",
      "p": "rúguǒ",
      "e": "Si",
      "a": [
       "En caso de"
      ]
     },
     {
      "z": "不管",
      "t": "不管",
      "p": "bùguǎn",
      "e": "Sin importar"
     }
    ],
    "g": "因此"
   },
   {
    "id": "h4-c3",
    "zh": "你最好早点儿出发，___会赶不上飞机。",
    "zhT": "你最好早點兒出發，___會趕不上飛機。",
    "es": "Mejor salí temprano; si no, vas a perder el avión.",
    "opts": [
     {
      "z": "否则",
      "t": "否則",
      "p": "fǒuzé",
      "e": "De lo contrario"
     },
     {
      "z": "因此",
      "t": "因此",
      "p": "yīncǐ",
      "e": "Por lo tanto",
      "a": [
       "Así pues"
      ]
     },
     {
      "z": "而且",
      "t": "而且",
      "p": "érqiě",
      "e": "Además",
      "a": [
       "Y además"
      ]
     },
     {
      "z": "于是",
      "t": "於是",
      "p": "yúshì",
      "e": "Entonces",
      "a": [
       "Por lo tanto",
       "Así"
      ]
     }
    ],
    "g": "否则"
   },
   {
    "id": "h4-c4",
    "zh": "___天气怎么样，他每天早上都去跑步。",
    "zhT": "___天氣怎麼樣，他每天早上都去跑步。",
    "es": "Haga el tiempo que haga, sale a correr todas las mañanas.",
    "opts": [
     {
      "z": "不管",
      "t": "不管",
      "p": "bùguǎn",
      "e": "Sin importar"
     },
     {
      "z": "虽然",
      "t": "雖然",
      "p": "suīrán",
      "e": "Aunque"
     },
     {
      "z": "因为",
      "t": "因為",
      "p": "yīnwèi",
      "e": "Porque"
     },
     {
      "z": "既然",
      "t": "既然",
      "p": "jìrán",
      "e": "Ya que; dado que",
      "a": [
       "Ya que",
       "Dado que"
      ]
     }
    ],
    "g": "不管"
   },
   {
    "id": "h4-c5",
    "zh": "他不仅会说汉语，___会写很多汉字。",
    "zhT": "他不僅會說漢語，___會寫很多漢字。",
    "es": "No solo habla chino, sino que además escribe muchos caracteres.",
    "opts": [
     {
      "z": "而且",
      "t": "而且",
      "p": "érqiě",
      "e": "Además",
      "a": [
       "Y además"
      ]
     },
     {
      "z": "但是",
      "t": "但是",
      "p": "dànshì",
      "e": "Pero",
      "a": [
       "Sin embargo"
      ]
     },
     {
      "z": "所以",
      "t": "所以",
      "p": "suǒyǐ",
      "e": "Por eso"
     },
     {
      "z": "或者",
      "t": "或者",
      "p": "huòzhě",
      "e": "O bien",
      "a": [
       "Tal vez"
      ]
     }
    ],
    "g": "不仅…而且"
   },
   {
    "id": "h4-c6",
    "zh": "只要你认真复习，___能通过这次考试。",
    "zhT": "只要你認真複習，___能通過這次考試。",
    "es": "Con que repases en serio, vas a aprobar este examen.",
    "opts": [
     {
      "z": "就",
      "t": "就",
      "p": "jiù",
      "e": "Entonces",
      "a": [
       "Justo"
      ]
     },
     {
      "z": "才",
      "t": "才",
      "p": "cái",
      "e": "Solo",
      "a": [
       "Recién"
      ]
     },
     {
      "z": "还",
      "t": "還",
      "p": "hái",
      "e": "Todavía",
      "a": [
       "Aún"
      ]
     },
     {
      "z": "却",
      "t": "卻",
      "p": "què",
      "e": "Pero/sin embargo"
     }
    ],
    "g": "只要…就"
   },
   {
    "id": "h4-c7",
    "zh": "只有多听多说，___能把口语练好。",
    "zhT": "只有多聽多說，___能把口語練好。",
    "es": "Solo escuchando y hablando mucho se mejora la expresión oral.",
    "opts": [
     {
      "z": "才",
      "t": "才",
      "p": "cái",
      "e": "Solo",
      "a": [
       "Recién"
      ]
     },
     {
      "z": "就",
      "t": "就",
      "p": "jiù",
      "e": "Entonces",
      "a": [
       "Justo"
      ]
     },
     {
      "z": "都",
      "t": "都",
      "p": "dōu",
      "e": "Todos"
     },
     {
      "z": "也",
      "t": "也",
      "p": "yě",
      "e": "También",
      "a": [
       "Igualmente"
      ]
     }
    ],
    "g": "只有…才"
   },
   {
    "id": "h4-c8",
    "zh": "他一直以为这家饭馆很贵，___价格非常便宜。",
    "zhT": "他一直以為這家飯館很貴，___價格非常便宜。",
    "es": "Siempre creyó que este restaurante era caro, pero en realidad es muy barato.",
    "opts": [
     {
      "z": "其实",
      "t": "其實",
      "p": "qíshí",
      "e": "En realidad",
      "a": [
       "De hecho"
      ]
     },
     {
      "z": "而且",
      "t": "而且",
      "p": "érqiě",
      "e": "Además",
      "a": [
       "Y además"
      ]
     },
     {
      "z": "于是",
      "t": "於是",
      "p": "yúshì",
      "e": "Entonces",
      "a": [
       "Por lo tanto",
       "Así"
      ]
     },
     {
      "z": "因此",
      "t": "因此",
      "p": "yīncǐ",
      "e": "Por lo tanto",
      "a": [
       "Así pues"
      ]
     }
    ],
    "g": "其实"
   },
   {
    "id": "h4-c9",
    "zh": "外面突然下起雨来，我们___回到了教室。",
    "zhT": "外面突然下起雨來，我們___回到了教室。",
    "es": "De golpe se largó a llover y no nos quedó otra que volver al aula.",
    "opts": [
     {
      "z": "只好",
      "t": "只好",
      "p": "zhǐhǎo",
      "e": "Tener que",
      "a": [
       "Verse obligado"
      ]
     },
     {
      "z": "必须",
      "t": "必須",
      "p": "bìxū",
      "e": "Deber",
      "a": [
       "Necesitar"
      ]
     },
     {
      "z": "可能",
      "t": "可能",
      "p": "kěnéng",
      "e": "Posible",
      "a": [
       "Quizás"
      ]
     },
     {
      "z": "能够",
      "t": "能夠",
      "p": "nénggòu",
      "e": "Poder",
      "a": [
       "Ser capaz"
      ]
     }
    ],
    "g": "只好"
   },
   {
    "id": "h4-c10",
    "zh": "这个问题太难了，连老师___不会做。",
    "zhT": "這個問題太難了，連老師___不會做。",
    "es": "Este problema es tan difícil que ni el docente lo puede resolver.",
    "opts": [
     {
      "z": "也",
      "t": "也",
      "p": "yě",
      "e": "También",
      "a": [
       "Igualmente"
      ]
     },
     {
      "z": "才",
      "t": "才",
      "p": "cái",
      "e": "Solo",
      "a": [
       "Recién"
      ]
     },
     {
      "z": "就",
      "t": "就",
      "p": "jiù",
      "e": "Entonces",
      "a": [
       "Justo"
      ]
     },
     {
      "z": "又",
      "t": "又",
      "p": "yòu",
      "e": "Otra vez"
     }
    ],
    "g": "连…也"
   },
   {
    "id": "h4-c11",
    "zh": "请你___这些书放回原来的地方。",
    "zhT": "請你___這些書放回原來的地方。",
    "es": "Por favor, poné estos libros otra vez en su lugar.",
    "opts": [
     {
      "z": "把",
      "t": "把",
      "p": "bǎ",
      "e": "Partícula que adelanta el objeto",
      "a": [
       "Agarrar",
       "Sostener"
      ]
     },
     {
      "z": "被",
      "t": "被",
      "p": "bèi",
      "e": "Marca de voz pasiva",
      "a": [
       "Por (en pasiva)"
      ]
     },
     {
      "z": "给",
      "t": "給",
      "p": "gěi",
      "e": "Dar/con"
     },
     {
      "z": "对",
      "t": "對",
      "p": "duì",
      "e": "Correcto"
     }
    ],
    "g": "把"
   },
   {
    "id": "h4-c12",
    "zh": "我的钱包___人拿走了。",
    "zhT": "我的錢包___人拿走了。",
    "es": "Alguien se llevó mi billetera.",
    "opts": [
     {
      "z": "被",
      "t": "被",
      "p": "bèi",
      "e": "Marca de voz pasiva",
      "a": [
       "Por (en pasiva)"
      ]
     },
     {
      "z": "把",
      "t": "把",
      "p": "bǎ",
      "e": "Partícula que adelanta el objeto",
      "a": [
       "Agarrar",
       "Sostener"
      ]
     },
     {
      "z": "对",
      "t": "對",
      "p": "duì",
      "e": "Correcto"
     },
     {
      "z": "从",
      "t": "從",
      "p": "cóng",
      "e": "Desde"
     }
    ],
    "g": "被"
   },
   {
    "id": "h4-c13",
    "zh": "他___中国文化很感兴趣。",
    "zhT": "他___中國文化很感興趣。",
    "es": "Le interesa mucho la cultura china.",
    "opts": [
     {
      "z": "对",
      "t": "對",
      "p": "duì",
      "e": "Correcto"
     },
     {
      "z": "给",
      "t": "給",
      "p": "gěi",
      "e": "Dar/con"
     },
     {
      "z": "往",
      "t": "往",
      "p": "wǎng",
      "e": "Hacia"
     },
     {
      "z": "跟",
      "t": "跟",
      "p": "gēn",
      "e": "Con/y"
     }
    ],
    "g": "对…感兴趣"
   },
   {
    "id": "h4-c14",
    "zh": "这件衣服的颜色___我的那件差不多。",
    "zhT": "這件衣服的顏色___我的那件差不多。",
    "es": "El color de esta prenda es casi igual al de la mía.",
    "opts": [
     {
      "z": "跟",
      "t": "跟",
      "p": "gēn",
      "e": "Con/y"
     },
     {
      "z": "比",
      "t": "比",
      "p": "bǐ",
      "e": "Comparar/más que"
     },
     {
      "z": "对",
      "t": "對",
      "p": "duì",
      "e": "Correcto"
     },
     {
      "z": "被",
      "t": "被",
      "p": "bèi",
      "e": "Marca de voz pasiva",
      "a": [
       "Por (en pasiva)"
      ]
     }
    ],
    "g": "跟…差不多"
   },
   {
    "id": "h4-c15",
    "zh": "___路上车太多，他今天迟到了二十分钟。",
    "zhT": "___路上車太多，他今天遲到了二十分鐘。",
    "es": "Como había demasiado tránsito, hoy llegó veinte minutos tarde.",
    "opts": [
     {
      "z": "由于",
      "t": "由於",
      "p": "yóuyú",
      "e": "Debido a",
      "a": [
       "A causa de"
      ]
     },
     {
      "z": "虽然",
      "t": "雖然",
      "p": "suīrán",
      "e": "Aunque"
     },
     {
      "z": "只要",
      "t": "只要",
      "p": "zhǐyào",
      "e": "Siempre que"
     },
     {
      "z": "不管",
      "t": "不管",
      "p": "bùguǎn",
      "e": "Sin importar"
     }
    ],
    "g": "由于"
   },
   {
    "id": "h4-c16",
    "zh": "他一边听音乐，___写作业。",
    "zhT": "他一邊聽音樂，___寫作業。",
    "es": "Hace la tarea mientras escucha música.",
    "opts": [
     {
      "z": "一边",
      "t": "一邊",
      "p": "yībiān",
      "e": "Lado",
      "a": [
       "Mientras"
      ]
     },
     {
      "z": "一起",
      "t": "一起",
      "p": "yīqǐ",
      "e": "Juntos",
      "a": [
       "Simultáneamente"
      ]
     },
     {
      "z": "一共",
      "t": "一共",
      "p": "yīgòng",
      "e": "En total"
     },
     {
      "z": "一直",
      "t": "一直",
      "p": "yīzhí",
      "e": "Siempre"
     }
    ],
    "g": "一边…一边"
   },
   {
    "id": "h4-c17",
    "zh": "他发现自己走错了路，___马上问了一位警察。",
    "zhT": "他發現自己走錯了路，___馬上問了一位警察。",
    "es": "Se dio cuenta de que había tomado el camino equivocado, así que enseguida le preguntó a un policía.",
    "opts": [
     {
      "z": "于是",
      "t": "於是",
      "p": "yúshì",
      "e": "Entonces",
      "a": [
       "Por lo tanto",
       "Así"
      ]
     },
     {
      "z": "否则",
      "t": "否則",
      "p": "fǒuzé",
      "e": "De lo contrario"
     },
     {
      "z": "只要",
      "t": "只要",
      "p": "zhǐyào",
      "e": "Siempre que"
     },
     {
      "z": "而且",
      "t": "而且",
      "p": "érqiě",
      "e": "Además",
      "a": [
       "Y además"
      ]
     }
    ],
    "g": "于是"
   },
   {
    "id": "h4-c18",
    "zh": "他说他会来，___到现在也没出现。",
    "zhT": "他說他會來，___到現在也沒出現。",
    "es": "Dijo que iba a venir; sin embargo, hasta ahora no apareció.",
    "opts": [
     {
      "z": "然而",
      "t": "然而",
      "p": "rán'ér",
      "e": "Sin embargo",
      "a": [
       "No obstante"
      ]
     },
     {
      "z": "于是",
      "t": "於是",
      "p": "yúshì",
      "e": "Entonces",
      "a": [
       "Por lo tanto",
       "Así"
      ]
     },
     {
      "z": "因此",
      "t": "因此",
      "p": "yīncǐ",
      "e": "Por lo tanto",
      "a": [
       "Así pues"
      ]
     },
     {
      "z": "而且",
      "t": "而且",
      "p": "érqiě",
      "e": "Además",
      "a": [
       "Y además"
      ]
     }
    ],
    "g": "然而"
   },
   {
    "id": "h4-c19",
    "zh": "我们应该___节约用水。",
    "zhT": "我們應該___節約用水。",
    "es": "Tenemos que ahorrar agua todo lo posible.",
    "opts": [
     {
      "z": "尽量",
      "t": "儘量",
      "p": "jǐnliàng",
      "e": "En lo posible",
      "a": [
       "Todo lo posible",
       "Hacer lo posible"
      ]
     },
     {
      "z": "几乎",
      "t": "幾乎",
      "p": "jīhū",
      "e": "Casi",
      "a": [
       "Prácticamente"
      ]
     },
     {
      "z": "到底",
      "t": "到底",
      "p": "dàodǐ",
      "e": "Finalmente",
      "a": [
       "En realidad"
      ]
     },
     {
      "z": "终于",
      "t": "終於",
      "p": "zhōngyú",
      "e": "Finalmente",
      "a": [
       "Al fin"
      ]
     }
    ],
    "g": "尽量"
   },
   {
    "id": "h4-c20",
    "zh": "你___想去哪儿？快决定吧。",
    "zhT": "你___想去哪兒？快決定吧。",
    "es": "¿Al final adónde querés ir? Decidite rápido.",
    "opts": [
     {
      "z": "到底",
      "t": "到底",
      "p": "dàodǐ",
      "e": "Finalmente",
      "a": [
       "En realidad"
      ]
     },
     {
      "z": "终于",
      "t": "終於",
      "p": "zhōngyú",
      "e": "Finalmente",
      "a": [
       "Al fin"
      ]
     },
     {
      "z": "几乎",
      "t": "幾乎",
      "p": "jīhū",
      "e": "Casi",
      "a": [
       "Prácticamente"
      ]
     },
     {
      "z": "尽量",
      "t": "儘量",
      "p": "jǐnliàng",
      "e": "En lo posible",
      "a": [
       "Todo lo posible",
       "Hacer lo posible"
      ]
     }
    ],
    "g": "到底"
   },
   {
    "id": "h4-c21",
    "zh": "经过三年的努力，他___实现了自己的理想。",
    "zhT": "經過三年的努力，他___實現了自己的理想。",
    "es": "Después de tres años de esfuerzo, por fin cumplió su sueño.",
    "opts": [
     {
      "z": "终于",
      "t": "終於",
      "p": "zhōngyú",
      "e": "Finalmente",
      "a": [
       "Al fin"
      ]
     },
     {
      "z": "到底",
      "t": "到底",
      "p": "dàodǐ",
      "e": "Finalmente",
      "a": [
       "En realidad"
      ]
     },
     {
      "z": "几乎",
      "t": "幾乎",
      "p": "jīhū",
      "e": "Casi",
      "a": [
       "Prácticamente"
      ]
     },
     {
      "z": "尽量",
      "t": "儘量",
      "p": "jǐnliàng",
      "e": "En lo posible",
      "a": [
       "Todo lo posible",
       "Hacer lo posible"
      ]
     }
    ],
    "g": "终于"
   },
   {
    "id": "h4-c22",
    "zh": "这个城市的冬天___不下雪。",
    "zhT": "這個城市的冬天___不下雪。",
    "es": "En esta ciudad casi no nieva en invierno.",
    "opts": [
     {
      "z": "几乎",
      "t": "幾乎",
      "p": "jīhū",
      "e": "Casi",
      "a": [
       "Prácticamente"
      ]
     },
     {
      "z": "终于",
      "t": "終於",
      "p": "zhōngyú",
      "e": "Finalmente",
      "a": [
       "Al fin"
      ]
     },
     {
      "z": "到底",
      "t": "到底",
      "p": "dàodǐ",
      "e": "Finalmente",
      "a": [
       "En realidad"
      ]
     },
     {
      "z": "正好",
      "t": "正好",
      "p": "zhènghǎo",
      "e": "Justo"
     }
    ],
    "g": "几乎"
   },
   {
    "id": "h4-c23",
    "zh": "___我来说，学汉字比学语法难。",
    "zhT": "___我來說，學漢字比學語法難。",
    "es": "Para mí, aprender caracteres es más difícil que aprender gramática.",
    "opts": [
     {
      "z": "对",
      "t": "對",
      "p": "duì",
      "e": "Correcto"
     },
     {
      "z": "给",
      "t": "給",
      "p": "gěi",
      "e": "Dar/con"
     },
     {
      "z": "跟",
      "t": "跟",
      "p": "gēn",
      "e": "Con/y"
     },
     {
      "z": "从",
      "t": "從",
      "p": "cóng",
      "e": "Desde"
     }
    ],
    "g": "对…来说"
   },
   {
    "id": "h4-c24",
    "zh": "我们从早上八点一直工作___晚上六点。",
    "zhT": "我們從早上八點一直工作___晚上六點。",
    "es": "Trabajamos de corrido desde las ocho de la mañana hasta las seis de la tarde.",
    "opts": [
     {
      "z": "到",
      "t": "到",
      "p": "dào",
      "e": "Llegar"
     },
     {
      "z": "从",
      "t": "從",
      "p": "cóng",
      "e": "Desde"
     },
     {
      "z": "往",
      "t": "往",
      "p": "wǎng",
      "e": "Hacia"
     },
     {
      "z": "向",
      "t": "向",
      "p": "xiàng",
      "e": "Hacia"
     }
    ],
    "g": "从…到"
   },
   {
    "id": "h4-c25",
    "zh": "他忙得___连饭都没时间吃。",
    "zhT": "他忙得___連飯都沒時間吃。",
    "es": "Está tan ocupado que ni siquiera tiene tiempo para comer.",
    "opts": [
     {
      "z": "甚至",
      "t": "甚至",
      "p": "shènzhì",
      "e": "Incluso",
      "a": [
       "Hasta"
      ]
     },
     {
      "z": "而且",
      "t": "而且",
      "p": "érqiě",
      "e": "Además",
      "a": [
       "Y además"
      ]
     },
     {
      "z": "否则",
      "t": "否則",
      "p": "fǒuzé",
      "e": "De lo contrario"
     },
     {
      "z": "于是",
      "t": "於是",
      "p": "yúshì",
      "e": "Entonces",
      "a": [
       "Por lo tanto",
       "Así"
      ]
     }
    ],
    "g": "甚至"
   },
   {
    "id": "h4-c26",
    "zh": "这件事你___别告诉他。",
    "zhT": "這件事你___別告訴他。",
    "es": "Esto, por nada del mundo se lo cuentes.",
    "opts": [
     {
      "z": "千万",
      "t": "千萬",
      "p": "qiānwàn",
      "e": "Sin falta",
      "a": [
       "Por todos los medios",
       "Diez millones"
      ]
     },
     {
      "z": "几乎",
      "t": "幾乎",
      "p": "jīhū",
      "e": "Casi",
      "a": [
       "Prácticamente"
      ]
     },
     {
      "z": "终于",
      "t": "終於",
      "p": "zhōngyú",
      "e": "Finalmente",
      "a": [
       "Al fin"
      ]
     },
     {
      "z": "到底",
      "t": "到底",
      "p": "dàodǐ",
      "e": "Finalmente",
      "a": [
       "En realidad"
      ]
     }
    ],
    "g": "千万"
   },
   {
    "id": "h4-c27",
    "zh": "___遇到什么困难，我们都要坚持下去。",
    "zhT": "___遇到什麼困難，我們都要堅持下去。",
    "es": "Pase lo que pase, tenemos que seguir adelante.",
    "opts": [
     {
      "z": "无论",
      "t": "無論",
      "p": "wúlùn",
      "e": "Sin importar"
     },
     {
      "z": "虽然",
      "t": "雖然",
      "p": "suīrán",
      "e": "Aunque"
     },
     {
      "z": "因为",
      "t": "因為",
      "p": "yīnwèi",
      "e": "Porque"
     },
     {
      "z": "既然",
      "t": "既然",
      "p": "jìrán",
      "e": "Ya que; dado que",
      "a": [
       "Ya que",
       "Dado que"
      ]
     }
    ],
    "g": "无论…都"
   },
   {
    "id": "h4-c28",
    "zh": "他从包里拿___一本书。",
    "zhT": "他從包裡拿___一本書。",
    "es": "Sacó un libro de la mochila.",
    "opts": [
     {
      "z": "出",
      "t": "出",
      "p": "chū",
      "e": "Salir"
     },
     {
      "z": "进",
      "t": "進",
      "p": "jìn",
      "e": "Entrar",
      "a": [
       "Avanzar"
      ]
     },
     {
      "z": "上",
      "t": "上",
      "p": "shàng",
      "e": "Subir",
      "a": [
       "Encima"
      ]
     },
     {
      "z": "回",
      "t": "回",
      "p": "huí",
      "e": "Volver",
      "a": [
       "Regresar"
      ]
     }
    ],
    "g": "出"
   },
   {
    "id": "h4-c29",
    "zh": "你___什么时候来北京的？",
    "zhT": "你___什麼時候來北京的？",
    "es": "¿Cuándo viniste a Pekín?",
    "opts": [
     {
      "z": "是",
      "t": "是",
      "p": "shì",
      "e": "Ser",
      "a": [
       "Estar"
      ]
     },
     {
      "z": "在",
      "t": "在",
      "p": "zài",
      "e": "Estar",
      "a": [
       "En"
      ]
     },
     {
      "z": "有",
      "t": "有",
      "p": "yǒu",
      "e": "Tener",
      "a": [
       "Existir"
      ]
     },
     {
      "z": "把",
      "t": "把",
      "p": "bǎ",
      "e": "Partícula que adelanta el objeto",
      "a": [
       "Agarrar",
       "Sostener"
      ]
     }
    ],
    "g": "是…的"
   },
   {
    "id": "h4-c30",
    "zh": "他汉字写___非常漂亮。",
    "zhT": "他漢字寫___非常漂亮。",
    "es": "Escribe los caracteres hermosísimo.",
    "opts": [
     {
      "z": "得",
      "t": "得",
      "p": "dé",
      "e": "Obtener/conseguir",
      "a": [
       "Lograr"
      ]
     },
     {
      "z": "的",
      "t": "的",
      "p": "de",
      "e": "Partícula"
     },
     {
      "z": "地",
      "t": "地",
      "p": "de",
      "e": "Partícula"
     },
     {
      "z": "了",
      "t": "了",
      "p": "le",
      "e": "Partícula final",
      "a": [
       "Marca aspecto perfecto"
      ]
     }
    ],
    "g": "得"
   },
   {
    "id": "h4-c31",
    "zh": "大家都在认真___听老师讲课。",
    "zhT": "大家都在認真___聽老師講課。",
    "es": "Todos escuchan con atención la explicación del docente.",
    "opts": [
     {
      "z": "地",
      "t": "地",
      "p": "de",
      "e": "Partícula"
     },
     {
      "z": "的",
      "t": "的",
      "p": "de",
      "e": "Partícula"
     },
     {
      "z": "得",
      "t": "得",
      "p": "dé",
      "e": "Obtener/conseguir",
      "a": [
       "Lograr"
      ]
     },
     {
      "z": "了",
      "t": "了",
      "p": "le",
      "e": "Partícula final",
      "a": [
       "Marca aspecto perfecto"
      ]
     }
    ],
    "g": "地"
   }
  ]
 },
 "HSK5": {
  "dialogues": [
   {
    "id": "h5-d1",
    "lines": [
     {
      "who": "a",
      "zh": "听说你辞职了？那份工作待遇不是挺好的吗？",
      "zhT": "聽說你辭職了？那份工作待遇不是挺好的嗎？",
      "es": "¿Me dijeron que renunciaste? ¿No te pagaban bastante bien en ese trabajo?"
     },
     {
      "who": "b",
      "zh": "待遇确实不错，但是每天加班，根本没有自己的时间。",
      "zhT": "待遇確實不錯，但是每天加班，根本沒有自己的時間。",
      "es": "Las condiciones eran buenas, sí, pero hacía horas extra todos los días y no tenía nada de tiempo para mí."
     },
     {
      "who": "a",
      "zh": "那你接下来有什么打算？",
      "zhT": "那你接下來有什麼打算？",
      "es": "¿Y qué pensás hacer ahora?"
     },
     {
      "who": "b",
      "zh": "我想先休息一段时间，然后考个教师资格证，去学校当老师。",
      "zhT": "我想先休息一段時間，然後考個教師資格證，去學校當老師。",
      "es": "Primero quiero descansar un tiempo y después sacar la habilitación docente para trabajar en una escuela."
     }
    ],
    "q": {
     "es": "¿Qué piensa hacer quien renunció?",
     "opts": [
      "Sacar la habilitación docente y dar clases",
      "Volver a su empresa anterior",
      "Estudiar en el exterior",
      "Abrir su propia empresa"
     ],
     "zh": "辞职的人接下来打算做什么？",
     "zhT": "辭職的人接下來打算做什麼？",
     "optsZh": [
      "考教师资格证，当老师",
      "回原来的公司上班",
      "出国留学",
      "自己开公司"
     ],
     "optsZhT": [
      "考教師資格證，當老師",
      "回原來的公司上班",
      "出國留學",
      "自己開公司"
     ]
    }
   },
   {
    "id": "h5-d2",
    "lines": [
     {
      "who": "a",
      "zh": "这学期你们班的汉语课是怎么上的？",
      "zhT": "這學期你們班的漢語課是怎麼上的？",
      "es": "¿Cómo están dando las clases de chino en tu curso este cuatrimestre?"
     },
     {
      "who": "b",
      "zh": "我们试了一种新方法，让学生分组完成任务，老师只在旁边指导。",
      "zhT": "我們試了一種新方法，讓學生分組完成任務，老師只在旁邊指導。",
      "es": "Probamos un método nuevo: los alumnos resuelven tareas en grupo y el docente solo guía desde al lado."
     },
     {
      "who": "a",
      "zh": "效果怎么样？",
      "zhT": "效果怎麼樣？",
      "es": "¿Y cómo resultó?"
     },
     {
      "who": "b",
      "zh": "刚开始学生不太习惯，后来积极性明显提高了，连平时不爱说话的学生都主动发言了。",
      "zhT": "剛開始學生不太習慣，後來積極性明顯提高了，連平時不愛說話的學生都主動發言了。",
      "es": "Al principio a los alumnos les costó acostumbrarse, pero después se notó que participaban mucho más: hasta los que casi nunca hablan pedían la palabra."
     }
    ],
    "q": {
     "es": "Sobre el método nuevo, ¿qué es correcto?",
     "opts": [
      "Los alumnos participan más",
      "Los alumnos nunca se acostumbraron",
      "El docente habla más que antes",
      "Los alumnos callados quedaron más callados"
     ],
     "zh": "关于新方法，下面哪项正确？",
     "zhT": "關於新方法，下面哪項正確？",
     "optsZh": [
      "学生的积极性提高了",
      "学生一直不习惯",
      "老师讲得比以前多",
      "不爱说话的学生更安静了"
     ],
     "optsZhT": [
      "學生的積極性提高了",
      "學生一直不習慣",
      "老師講得比以前多",
      "不愛說話的學生更安靜了"
     ]
    }
   },
   {
    "id": "h5-d3",
    "lines": [
     {
      "who": "a",
      "zh": "你怎么还在用这么旧的手机？早该换了。",
      "zhT": "你怎麼還在用這麼舊的手機？早該換了。",
      "es": "¿Todavía usás ese celular tan viejo? Hace rato que lo tendrías que haber cambiado."
     },
     {
      "who": "b",
      "zh": "它除了反应慢一点儿，别的都没问题，能用就行。",
      "zhT": "它除了反應慢一點兒，別的都沒問題，能用就行。",
      "es": "Salvo que es un poco lento, anda bien; mientras funcione, me alcanza."
     },
     {
      "who": "a",
      "zh": "现在新手机的功能多了，拍照也清楚得多。",
      "zhT": "現在新手機的功能多了，拍照也清楚得多。",
      "es": "Los celulares nuevos tienen muchas más funciones y sacan fotos mucho más nítidas."
     },
     {
      "who": "b",
      "zh": "我平时就打打电话、发发消息，没必要花那么多钱。",
      "zhT": "我平時就打打電話、發發消息，沒必要花那麼多錢。",
      "es": "Yo lo uso para llamar y mandar mensajes; no tiene sentido gastar tanta plata."
     }
    ],
    "q": {
     "es": "¿Por qué no cambia el celular quien usa el viejo?",
     "opts": [
      "Le parece innecesario",
      "Los nuevos son difíciles de usar",
      "Espera que bajen de precio",
      "El viejo saca mejores fotos"
     ],
     "zh": "用旧手机的人为什么不换手机？",
     "zhT": "用舊手機的人為什麼不換手機？",
     "optsZh": [
      "觉得没有必要",
      "新手机太难用",
      "在等新手机降价",
      "旧手机拍照更清楚"
     ],
     "optsZhT": [
      "覺得沒有必要",
      "新手機太難用",
      "在等新手機降價",
      "舊手機拍照更清楚"
     ]
    }
   },
   {
    "id": "h5-d4",
    "lines": [
     {
      "who": "a",
      "zh": "下个月的会议，你那边的报告准备得怎么样了？",
      "zhT": "下個月的會議，你那邊的報告準備得怎麼樣了？",
      "es": "¿Cómo venís con tu informe para la reunión del mes que viene?"
     },
     {
      "who": "b",
      "zh": "数据已经整理好了，就差最后的结论部分。",
      "zhT": "數據已經整理好了，就差最後的結論部分。",
      "es": "Los datos ya los ordené; solo me falta la parte final, la conclusión."
     },
     {
      "who": "a",
      "zh": "别着急，周五之前交给我就行。",
      "zhT": "彆著急，週五之前交給我就行。",
      "es": "No te apures, con que me lo entregues antes del viernes alcanza."
     },
     {
      "who": "b",
      "zh": "好的，我尽量周四完成，留一天时间修改。",
      "zhT": "好的，我儘量週四完成，留一天時間修改。",
      "es": "Bien, voy a tratar de terminarlo el jueves para tener un día para corregirlo."
     }
    ],
    "q": {
     "es": "¿Qué parte del informe falta?",
     "opts": [
      "La conclusión",
      "Los datos",
      "El título",
      "La bibliografía"
     ],
     "zh": "报告还差哪个部分？",
     "zhT": "報告還差哪個部分？",
     "optsZh": [
      "结论",
      "数据",
      "题目",
      "参考资料"
     ],
     "optsZhT": [
      "結論",
      "數據",
      "題目",
      "參考資料"
     ]
    }
   },
   {
    "id": "h5-d5",
    "lines": [
     {
      "who": "a",
      "zh": "你孩子学钢琴多久了？",
      "zhT": "你孩子學鋼琴多久了？",
      "es": "¿Hace cuánto que tu hijo estudia piano?"
     },
     {
      "who": "b",
      "zh": "快五年了。说实话，刚开始是我让他学的，他一点儿兴趣也没有。",
      "zhT": "快五年了。說實話，剛開始是我讓他學的，他一點兒興趣也沒有。",
      "es": "Casi cinco años. La verdad, al principio fui yo la que lo mandó, y él no tenía ningún interés."
     },
     {
      "who": "a",
      "zh": "那现在呢？",
      "zhT": "那現在呢？",
      "es": "¿Y ahora?"
     },
     {
      "who": "b",
      "zh": "现在他每天主动练一个小时，还说以后想当音乐老师。",
      "zhT": "現在他每天主動練一個小時，還說以後想當音樂老師。",
      "es": "Ahora practica una hora por día por su cuenta y hasta dice que de grande quiere ser profe de música."
     }
    ],
    "q": {
     "es": "¿Qué actitud tiene ahora el chico con el piano?",
     "opts": [
      "Practica por iniciativa propia",
      "No le interesa",
      "Solo obedece a sus padres",
      "Quiere dejarlo"
     ],
     "zh": "孩子现在对钢琴是什么态度？",
     "zhT": "孩子現在對鋼琴是什麼態度？",
     "optsZh": [
      "很主动",
      "没有兴趣",
      "只是听父母的话",
      "想放弃"
     ],
     "optsZhT": [
      "很主動",
      "沒有興趣",
      "只是聽父母的話",
      "想放棄"
     ]
    }
   },
   {
    "id": "h5-d6",
    "lines": [
     {
      "who": "a",
      "zh": "这个周末的活动因为天气原因取消了。",
      "zhT": "這個週末的活動因為天氣原因取消了。",
      "es": "La actividad de este fin de semana se suspendió por el clima."
     },
     {
      "who": "b",
      "zh": "真可惜！我们准备了那么久。",
      "zhT": "真可惜！我們準備了那麼久。",
      "es": "¡Qué lástima! Con todo lo que la preparamos."
     },
     {
      "who": "a",
      "zh": "是啊，不过学校说会改到下个月举行。",
      "zhT": "是啊，不過學校說會改到下個月舉行。",
      "es": "Sí, pero la escuela dice que la van a pasar al mes que viene."
     },
     {
      "who": "b",
      "zh": "那也好，正好可以把节目再练得熟一点儿。",
      "zhT": "那也好，正好可以把節目再練得熟一點兒。",
      "es": "Bueno, así aprovechamos para ensayar un poco más el número."
     }
    ],
    "q": {
     "es": "¿Por qué se suspendió la actividad?",
     "opts": [
      "Por el mal tiempo",
      "Porque no estaba bien preparada",
      "Porque la escuela no tenía lugar",
      "Porque se anotó poca gente"
     ],
     "zh": "活动为什么取消了？",
     "zhT": "活動為什麼取消了？",
     "optsZh": [
      "因为天气不好",
      "因为准备得不够",
      "因为学校没有地方",
      "因为参加的人太少"
     ],
     "optsZhT": [
      "因為天氣不好",
      "因為準備得不夠",
      "因為學校沒有地方",
      "因為參加的人太少"
     ]
    }
   },
   {
    "id": "h5-d7",
    "lines": [
     {
      "who": "a",
      "zh": "我最近总是睡不着，白天上课的时候精神很差。",
      "zhT": "我最近總是睡不著，白天上課的時候精神很差。",
      "es": "Últimamente no me puedo dormir y de día, en clase, estoy sin energía."
     },
     {
      "who": "b",
      "zh": "你睡觉前是不是一直看手机？",
      "zhT": "你睡覺前是不是一直看手機？",
      "es": "¿No será que antes de dormir estás todo el tiempo con el celular?"
     },
     {
      "who": "a",
      "zh": "对，一般要看到十二点多。",
      "zhT": "對，一般要看到十二點多。",
      "es": "Sí, en general hasta pasadas las doce."
     },
     {
      "who": "b",
      "zh": "手机的光会影响睡眠。你试试睡前一个小时把手机放到一边，看本书或者听听音乐。",
      "zhT": "手機的光會影響睡眠。你試試睡前一個小時把手機放到一邊，看本書或者聽聽音樂。",
      "es": "La luz del celular afecta el sueño. Probá dejarlo a un lado una hora antes de acostarte y leer un libro o escuchar música."
     }
    ],
    "q": {
     "es": "¿Qué consejo aparece en el diálogo?",
     "opts": [
      "No mirar el celular la última hora antes de dormir",
      "Dormir un rato más de día",
      "Hacer más ejercicio a la noche",
      "Tomar algún remedio"
     ],
     "zh": "对话里提到了哪个建议？",
     "zhT": "對話裡提到了哪個建議？",
     "optsZh": [
      "睡前一个小时不看手机",
      "白天多睡一会儿",
      "晚上多运动",
      "吃点儿药"
     ],
     "optsZhT": [
      "睡前一個小時不看手機",
      "白天多睡一會兒",
      "晚上多運動",
      "吃點兒藥"
     ]
    }
   },
   {
    "id": "h5-d8",
    "lines": [
     {
      "who": "a",
      "zh": "这家公司的面试一共有几轮？",
      "zhT": "這家公司的面試一共有幾輪？",
      "es": "¿Cuántas rondas tiene la entrevista de esta empresa?"
     },
     {
      "who": "b",
      "zh": "三轮。第一轮是笔试，第二轮是小组讨论，最后是跟经理单独谈。",
      "zhT": "三輪。第一輪是筆試，第二輪是小組討論，最後是跟經理單獨談。",
      "es": "Tres. La primera es un examen escrito, la segunda una discusión en grupo y la última una charla a solas con el gerente."
     },
     {
      "who": "a",
      "zh": "你觉得哪一轮最难？",
      "zhT": "你覺得哪一輪最難？",
      "es": "¿Cuál te pareció la más difícil?"
     },
     {
      "who": "b",
      "zh": "小组讨论吧，既要表达自己的观点，又不能总是自己一个人说。",
      "zhT": "小組討論吧，既要表達自己的觀點，又不能總是自己一個人說。",
      "es": "La discusión en grupo, porque tenés que dar tu opinión pero sin hablar todo el tiempo vos solo."
     }
    ],
    "q": {
     "es": "¿Qué ronda le pareció más difícil a quien responde?",
     "opts": [
      "La discusión en grupo",
      "El examen escrito",
      "La charla con el gerente",
      "Las tres por igual"
     ],
     "zh": "回答问题的人觉得哪一轮最难？",
     "zhT": "回答問題的人覺得哪一輪最難？",
     "optsZh": [
      "小组讨论",
      "笔试",
      "跟经理谈话",
      "三轮一样难"
     ],
     "optsZhT": [
      "小組討論",
      "筆試",
      "跟經理談話",
      "三輪一樣難"
     ]
    }
   },
   {
    "id": "h5-d9",
    "lines": [
     {
      "who": "a",
      "zh": "你们学校的中文老师都是从中国来的吗？",
      "zhT": "你們學校的中文老師都是從中國來的嗎？",
      "es": "¿Todos los profesores de chino de tu escuela vinieron de China?"
     },
     {
      "who": "b",
      "zh": "不全是。有三位是中国人，还有两位是本地人，他们在中国留过学。",
      "zhT": "不全是。有三位是中國人，還有兩位是本地人，他們在中國留過學。",
      "es": "No todos. Tres son chinos y dos son de acá, que estudiaron en China."
     },
     {
      "who": "a",
      "zh": "学生更喜欢哪一种老师？",
      "zhT": "學生更喜歡哪一種老師？",
      "es": "¿A cuáles prefieren los alumnos?"
     },
     {
      "who": "b",
      "zh": "很难说。中国老师发音标准，本地老师更了解学生的困难，各有各的优点。",
      "zhT": "很難說。中國老師發音標準，本地老師更了解學生的困難，各有各的優點。",
      "es": "Es difícil decirlo. Los chinos tienen una pronunciación estándar y los de acá entienden mejor las dificultades de los alumnos; cada uno tiene lo suyo."
     }
    ],
    "q": {
     "es": "¿Qué dice el diálogo de los dos tipos de profesor?",
     "opts": [
      "Cada uno tiene sus ventajas",
      "Los chinos son mejores",
      "Los locales son mejores",
      "A los alumnos no les gusta ninguno"
     ],
     "zh": "对话认为两种老师怎么样？",
     "zhT": "對話認為兩種老師怎麼樣？",
     "optsZh": [
      "各有优点",
      "中国老师更好",
      "本地老师更好",
      "学生都不太喜欢"
     ],
     "optsZhT": [
      "各有優點",
      "中國老師更好",
      "本地老師更好",
      "學生都不太喜歡"
     ]
    }
   },
   {
    "id": "h5-d10",
    "lines": [
     {
      "who": "a",
      "zh": "这台洗衣机买了还不到一年，就坏了。",
      "zhT": "這臺洗衣機買了還不到一年，就壞了。",
      "es": "Este lavarropas no tiene ni un año y ya se rompió."
     },
     {
      "who": "b",
      "zh": "还在一年之内吧？商店应该会免费修。",
      "zhT": "還在一年之內吧？商店應該會免費修。",
      "es": "Todavía está dentro del año, ¿no? La tienda debería arreglarlo gratis."
     },
     {
      "who": "a",
      "zh": "我已经打过电话了，他们说最快也要下周三才能派人来。",
      "zhT": "我已經打過電話了，他們說最快也要下週三才能派人來。",
      "es": "Ya llamé; dicen que lo antes que pueden mandar a alguien es el miércoles que viene."
     },
     {
      "who": "b",
      "zh": "那这几天只能先去外面洗衣服了。",
      "zhT": "那這幾天只能先去外面洗衣服了。",
      "es": "Entonces estos días no te queda otra que lavar la ropa afuera."
     }
    ],
    "q": {
     "es": "¿Cuándo es lo antes que puede venir el técnico?",
     "opts": [
      "El miércoles que viene",
      "Hoy a la tarde",
      "Mañana",
      "Dentro de un año"
     ],
     "zh": "修洗衣机的人最快什么时候来？",
     "zhT": "修洗衣機的人最快什麼時候來？",
     "optsZh": [
      "下周三",
      "今天下午",
      "明天",
      "一年以后"
     ],
     "optsZhT": [
      "下週三",
      "今天下午",
      "明天",
      "一年以後"
     ]
    }
   },
   {
    "id": "h5-d11",
    "lines": [
     {
      "who": "a",
      "zh": "听说你在准备汉语教师的考试，难不难？",
      "zhT": "聽說你在準備漢語教師的考試，難不難？",
      "es": "Me dijeron que estás preparando el examen para profesor de chino. ¿Es difícil?"
     },
     {
      "who": "b",
      "zh": "笔试还好，最难的是试讲，要在十分钟内讲完一个语法点。",
      "zhT": "筆試還好，最難的是試講，要在十分鐘內講完一個語法點。",
      "es": "El escrito más o menos; lo más difícil es la clase de prueba: tenés que explicar un punto de gramática en diez minutos."
     },
     {
      "who": "a",
      "zh": "那你平时怎么练习？",
      "zhT": "那你平時怎麼練習？",
      "es": "¿Y cómo practicás?"
     },
     {
      "who": "b",
      "zh": "我每天对着镜子讲一遍，再录下来自己听，看看哪儿需要改。",
      "zhT": "我每天對著鏡子講一遍，再錄下來自己聽，看看哪兒需要改。",
      "es": "Todos los días la doy una vez frente al espejo, la grabo y la escucho para ver qué tengo que cambiar."
     }
    ],
    "q": {
     "es": "¿Qué parte del examen le parece más difícil?",
     "opts": [
      "La clase de prueba",
      "El escrito",
      "La expresión oral",
      "La redacción"
     ],
     "zh": "准备考试的人觉得哪个部分最难？",
     "zhT": "準備考試的人覺得哪個部分最難？",
     "optsZh": [
      "试讲",
      "笔试",
      "口语",
      "写作"
     ],
     "optsZhT": [
      "試講",
      "筆試",
      "口語",
      "寫作"
     ]
    }
   },
   {
    "id": "h5-d12",
    "lines": [
     {
      "who": "a",
      "zh": "周末一起去看那个新开的展览吧？",
      "zhT": "週末一起去看那個新開的展覽吧？",
      "es": "¿Vamos el fin de semana a ver esa muestra nueva?"
     },
     {
      "who": "b",
      "zh": "好啊，不过听说人特别多，要提前在网上预约。",
      "zhT": "好啊，不過聽說人特別多，要提前在網上預約。",
      "es": "Dale, pero dicen que va muchísima gente y hay que reservar antes por internet."
     },
     {
      "who": "a",
      "zh": "我刚看了一下，周六上午的票已经没有了，只剩下午的。",
      "zhT": "我剛看了一下，週六上午的票已經沒有了，只剩下午的。",
      "es": "Recién me fijé: para el sábado a la mañana ya no hay entradas, solo quedan a la tarde."
     },
     {
      "who": "b",
      "zh": "下午也行，看完正好一起吃晚饭。",
      "zhT": "下午也行，看完正好一起吃晚飯。",
      "es": "A la tarde también está bien; así después cenamos juntos."
     }
    ],
    "q": {
     "es": "¿Cuándo piensan ir a ver la muestra?",
     "opts": [
      "El sábado a la tarde",
      "El sábado a la mañana",
      "El domingo a la mañana",
      "El domingo a la tarde"
     ],
     "zh": "他们打算什么时候去看展览？",
     "zhT": "他們打算什麼時候去看展覽？",
     "optsZh": [
      "周六下午",
      "周六上午",
      "周日上午",
      "周日下午"
     ],
     "optsZhT": [
      "週六下午",
      "週六上午",
      "週日上午",
      "週日下午"
     ]
    }
   }
  ],
  "readings": [
   {
    "id": "h5-r1",
    "zh": "很多人以为，孩子学外语越早越好。其实，早开始不一定就能学得好。研究发现，学习效果跟学习环境和学习方法的关系更大。如果孩子对外语没有兴趣，家长却一直让他们上各种课，结果可能让孩子越来越讨厌外语。",
    "zhT": "很多人以為，孩子學外語越早越好。其實，早開始不一定就能學得好。研究發現，學習效果跟學習環境和學習方法的關係更大。如果孩子對外語沒有興趣，家長卻一直讓他們上各種課，結果可能讓孩子越來越討厭外語。",
    "es": "Mucha gente cree que cuanto antes empiecen los chicos con un idioma, mejor. En realidad, empezar temprano no garantiza aprender bien. Las investigaciones muestran que el resultado depende más del entorno y del método. Si al chico no le interesa el idioma y los padres igual lo mandan a todo tipo de clases, puede terminar odiándolo cada vez más.",
    "q": {
     "es": "¿Qué quiere mostrar sobre todo el texto?",
     "opts": [
      "El resultado depende sobre todo del entorno y del método",
      "Cuanto antes, mejor",
      "Los padres deben mandar a los chicos a más clases",
      "A todos los chicos les disgustan los idiomas"
     ],
     "zh": "这段话主要想说明什么？",
     "zhT": "這段話主要想說明什麼？",
     "optsZh": [
      "学外语的效果主要看环境和方法",
      "孩子学外语越早越好",
      "家长应该让孩子多上课",
      "孩子都讨厌学外语"
     ],
     "optsZhT": [
      "學外語的效果主要看環境和方法",
      "孩子學外語越早越好",
      "家長應該讓孩子多上課",
      "孩子都討厭學外語"
     ]
    }
   },
   {
    "id": "h5-r2",
    "zh": "随着网络的发展，越来越多的人选择在家工作。这种方式节省了上下班的时间，也让工作安排更自由。但是，在家工作也有缺点：有些人很难把工作和生活分开，工作效率反而下降了。",
    "zhT": "隨著網絡的發展，越來越多的人選擇在家工作。這種方式節省了上下班的時間，也讓工作安排更自由。但是，在家工作也有缺點：有些人很難把工作和生活分開，工作效率反而下降了。",
    "es": "Con el desarrollo de internet, cada vez más personas eligen trabajar desde su casa. Así se ahorran el viaje de ida y vuelta y organizan el trabajo con más libertad. Pero también tiene desventajas: a algunos les cuesta separar el trabajo de la vida personal y terminan rindiendo menos.",
    "q": {
     "es": "Según el texto, ¿qué desventaja tiene trabajar desde casa?",
     "opts": [
      "Algunos rinden menos",
      "Se tarda más en viajar",
      "El horario es menos flexible",
      "Se gana menos"
     ],
     "zh": "根据这段话，在家工作有什么缺点？",
     "zhT": "根據這段話，在家工作有什麼缺點？",
     "optsZh": [
      "有些人工作效率下降了",
      "上下班的时间更长了",
      "工作安排不自由",
      "收入减少了"
     ],
     "optsZhT": [
      "有些人工作效率下降了",
      "上下班的時間更長了",
      "工作安排不自由",
      "收入減少了"
     ]
    }
   },
   {
    "id": "h5-r3",
    "zh": "在中国，收到礼物的时候，很多人不会马上打开，因为当着客人的面打开礼物被认为不太礼貌。不过，现在年轻人的习惯正在改变，有些人觉得当面打开礼物并表示感谢，反而更能让对方高兴。",
    "zhT": "在中國，收到禮物的時候，很多人不會馬上打開，因為當著客人的面打開禮物被認為不太禮貌。不過，現在年輕人的習慣正在改變，有些人覺得當面打開禮物並表示感謝，反而更能讓對方高興。",
    "es": "En China, muchas personas no abren un regalo apenas lo reciben, porque abrirlo delante de quien lo trajo se considera poco educado. Pero las costumbres de los jóvenes están cambiando: algunos piensan que abrirlo en el momento y agradecer alegra más a la otra persona.",
    "q": {
     "es": "¿Por qué muchos no abren el regalo enseguida?",
     "opts": [
      "Abrirlo delante del otro les parece poco educado",
      "No les gusta el regalo",
      "Tienen miedo de romperlo",
      "Esperan a que llegue la fiesta"
     ],
     "zh": "为什么很多人收到礼物后不马上打开？",
     "zhT": "為什麼很多人收到禮物後不馬上打開？",
     "optsZh": [
      "觉得当面打开不礼貌",
      "不喜欢那个礼物",
      "怕把礼物弄坏",
      "要等过节再打开"
     ],
     "optsZhT": [
      "覺得當面打開不禮貌",
      "不喜歡那個禮物",
      "怕把禮物弄壞",
      "要等過節再打開"
     ]
    }
   },
   {
    "id": "h5-r4",
    "zh": "一位老师在课上做了一个小实验：他让一半学生一边听音乐一边做题，另一半学生在安静的环境下做题。结果发现，安静环境下的学生平均分数更高，而且用的时间也更短。这说明，学习时最好保持环境安静。",
    "zhT": "一位老師在課上做了一個小實驗：他讓一半學生一邊聽音樂一邊做題，另一半學生在安靜的環境下做題。結果發現，安靜環境下的學生平均分數更高，而且用的時間也更短。這說明，學習時最好保持環境安靜。",
    "es": "Un docente hizo un pequeño experimento en clase: la mitad de los alumnos resolvió ejercicios escuchando música y la otra mitad, en silencio. Resultó que los del grupo en silencio sacaron mejor promedio y además tardaron menos. Eso muestra que para estudiar conviene un ambiente tranquilo.",
    "q": {
     "es": "¿Cuál fue el resultado del experimento?",
     "opts": [
      "Los que estaban en silencio rindieron mejor",
      "Los que escuchaban música sacaron más nota",
      "Los dos grupos tardaron lo mismo",
      "La música hizo terminar más rápido"
     ],
     "zh": "实验的结果是什么？",
     "zhT": "實驗的結果是什麼？",
     "optsZh": [
      "安静环境下的学生成绩更好",
      "听音乐的学生分数更高",
      "两组学生用的时间一样",
      "听音乐能让人更快完成"
     ],
     "optsZhT": [
      "安靜環境下的學生成績更好",
      "聽音樂的學生分數更高",
      "兩組學生用的時間一樣",
      "聽音樂能讓人更快完成"
     ]
    }
   },
   {
    "id": "h5-r5",
    "zh": "有些人认为，成功主要靠天生的能力。但是一项调查显示，在各行各业取得成功的人，大多数并不是最聪明的，而是最能坚持的。他们遇到困难时不轻易放弃，而是不断总结经验，一步一步地接近自己的目标。",
    "zhT": "有些人認為，成功主要靠天生的能力。但是一項調查顯示，在各行各業取得成功的人，大多數並不是最聰明的，而是最能堅持的。他們遇到困難時不輕易放棄，而是不斷總結經驗，一步一步地接近自己的目標。",
    "es": "Algunos creen que el éxito depende sobre todo de la capacidad innata. Pero una encuesta muestra que la mayoría de quienes tienen éxito en todo tipo de áreas no son los más inteligentes, sino los más constantes. Ante las dificultades no se rinden fácil: sacan conclusiones de lo vivido y se acercan a su meta paso a paso.",
    "q": {
     "es": "Según el texto, ¿qué es lo más importante para tener éxito?",
     "opts": [
      "La constancia",
      "La inteligencia",
      "La suerte",
      "La situación familiar"
     ],
     "zh": "根据这段话，成功最重要的是什么？",
     "zhT": "根據這段話，成功最重要的是什麼？",
     "optsZh": [
      "坚持",
      "聪明",
      "运气",
      "家庭条件"
     ],
     "optsZhT": [
      "堅持",
      "聰明",
      "運氣",
      "家庭條件"
     ]
    }
   },
   {
    "id": "h5-r6",
    "zh": "现在很多城市都有公共自行车。人们用手机就能租车，到了目的地找个地方停下就行，非常方便。不过，也有人随便乱停，影响了交通和城市环境，所以一些城市开始规定停车的位置。",
    "zhT": "現在很多城市都有公共自行車。人們用手機就能租車，到了目的地找個地方停下就行，非常方便。不過，也有人隨便亂停，影響了交通和城市環境，所以一些城市開始規定停車的位置。",
    "es": "Hoy muchas ciudades tienen bicicletas públicas. Se alquilan con el celular y al llegar se dejan en cualquier lugar: es muy práctico. Pero hay gente que las deja tiradas en cualquier parte, lo que afecta el tránsito y el aspecto de la ciudad; por eso algunas ciudades empezaron a fijar dónde se pueden dejar.",
    "q": {
     "es": "¿Por qué algunas ciudades empezaron a fijar dónde dejar las bicis?",
     "opts": [
      "Porque hay gente que las deja en cualquier lado",
      "Porque las usa poca gente",
      "Porque no se pueden alquilar con el celular",
      "Porque las bicis son muy caras"
     ],
     "zh": "一些城市为什么开始规定停车的位置？",
     "zhT": "一些城市為什麼開始規定停車的位置？",
     "optsZh": [
      "因为有人随便乱停",
      "因为骑车的人太少",
      "因为手机租不了车",
      "因为自行车太贵了"
     ],
     "optsZhT": [
      "因為有人隨便亂停",
      "因為騎車的人太少",
      "因為手機租不了車",
      "因為自行車太貴了"
     ]
    }
   },
   {
    "id": "h5-r7",
    "zh": "写作文时，很多学生一拿到题目就马上开始写，结果写到一半才发现没有内容可写。其实，好的作文在开始写之前就已经成功了一半：先想清楚要表达的中心意思，再安排好每一段的内容，最后才开始写。",
    "zhT": "寫作文時，很多學生一拿到題目就馬上開始寫，結果寫到一半才發現沒有內容可寫。其實，好的作文在開始寫之前就已經成功了一半：先想清楚要表達的中心意思，再安排好每一段的內容，最後才開始寫。",
    "es": "Al redactar, muchos alumnos empiezan a escribir apenas ven la consigna y a mitad de camino se dan cuenta de que no tienen nada para decir. En realidad, una buena composición está medio hecha antes de escribir: primero hay que tener clara la idea central, después organizar qué va en cada párrafo y recién entonces escribir.",
    "q": {
     "es": "¿Qué recomienda hacer antes de redactar?",
     "opts": [
      "Tener clara la idea central y organizar los párrafos",
      "Empezar a escribir enseguida",
      "Leer primero otras composiciones",
      "Buscar mucho en el diccionario"
     ],
     "zh": "作者建议写作文前先做什么？",
     "zhT": "作者建議寫作文前先做什麼？",
     "optsZh": [
      "想清楚中心意思，安排好每段内容",
      "马上开始写",
      "先看别人的作文",
      "多查词典"
     ],
     "optsZhT": [
      "想清楚中心意思，安排好每段內容",
      "馬上開始寫",
      "先看別人的作文",
      "多查詞典"
     ]
    }
   },
   {
    "id": "h5-r8",
    "zh": "当老师不仅要有丰富的知识，还要懂得怎样跟学生交流。一个好老师会注意每个学生的特点，对不同的学生用不同的方法。有的学生需要鼓励，有的学生需要严格的要求。只有真正了解学生，教学才能取得好的效果。",
    "zhT": "當老師不僅要有豐富的知識，還要懂得怎樣跟學生交流。一個好老師會注意每個學生的特點，對不同的學生用不同的方法。有的學生需要鼓勵，有的學生需要嚴格的要求。只有真正了解學生，教學才能取得好的效果。",
    "es": "Para ser docente no alcanza con saber mucho: también hay que saber comunicarse con los alumnos. Un buen docente presta atención a las características de cada uno y usa métodos distintos con alumnos distintos. Algunos necesitan aliento; otros, exigencia. Solo conociendo de verdad a los alumnos la enseñanza da buenos resultados.",
    "q": {
     "es": "Según el texto, ¿qué debería hacer un buen docente?",
     "opts": [
      "Usar métodos distintos según cada alumno",
      "Ser exigente con todos",
      "Con saber mucho le alcanza",
      "Alentar más a los que tienen buenas notas"
     ],
     "zh": "这段话认为好老师应该怎么做？",
     "zhT": "這段話認為好老師應該怎麼做？",
     "optsZh": [
      "根据学生的特点用不同的方法",
      "对所有学生都很严格",
      "只要知识丰富就行",
      "多鼓励成绩好的学生"
     ],
     "optsZhT": [
      "根據學生的特點用不同的方法",
      "對所有學生都很嚴格",
      "只要知識豐富就行",
      "多鼓勵成績好的學生"
     ]
    }
   },
   {
    "id": "h5-r9",
    "zh": "每年春节前后，很多在外地工作的人都要回到家乡，和家人一起过年。为了买到回家的火车票，有的人要提前很多天在网上买票。近几年，随着高铁的发展，回家的路变得越来越快，但是春节买票难的问题还没有完全解决。",
    "zhT": "每年春節前後，很多在外地工作的人都要回到家鄉，和家人一起過年。為了買到回家的火車票，有的人要提前很多天在網上買票。近幾年，隨著高鐵的發展，回家的路變得越來越快，但是春節買票難的問題還沒有完全解決。",
    "es": "Todos los años, para el Año Nuevo chino, mucha gente que trabaja lejos vuelve a su pueblo a pasar la fiesta en familia. Para conseguir pasaje de tren, algunos lo compran por internet con muchos días de anticipación. En los últimos años, con el tren de alta velocidad, el viaje es cada vez más rápido, pero el problema de conseguir pasajes en esas fechas todavía no se resolvió del todo.",
    "q": {
     "es": "Sobre volver a casa en el Año Nuevo chino, ¿qué es correcto?",
     "opts": [
      "El tren de alta velocidad hizo el viaje más rápido",
      "Los pasajes se consiguen fácil",
      "El problema de los pasajes ya se resolvió",
      "Mucha gente no vuelve para la fiesta"
     ],
     "zh": "关于春节回家，下面哪项正确？",
     "zhT": "關於春節回家，下面哪項正確？",
     "optsZh": [
      "高铁让回家更快了",
      "火车票很容易买到",
      "买票难的问题已经解决了",
      "很多人春节不回家"
     ],
     "optsZhT": [
      "高鐵讓回家更快了",
      "火車票很容易買到",
      "買票難的問題已經解決了",
      "很多人春節不回家"
     ]
    }
   },
   {
    "id": "h5-r10",
    "zh": "很多人学外语时害怕说错，所以不敢开口。其实，说错是学习过程中很正常的事情。说错了，别人会告诉你正确的说法，你也会因此记得更清楚。如果因为怕丢面子而一直不说，口语就永远不会进步。",
    "zhT": "很多人學外語時害怕說錯，所以不敢開口。其實，說錯是學習過程中很正常的事情。說錯了，別人會告訴你正確的說法，你也會因此記得更清楚。如果因為怕丟面子而一直不說，口語就永遠不會進步。",
    "es": "Mucha gente, al aprender un idioma, tiene miedo de equivocarse y no se anima a hablar. En realidad, equivocarse es algo muy normal en el aprendizaje. Si te equivocás, otros te dicen cómo se dice bien y así lo recordás mejor. Si por miedo a quedar mal nunca hablás, tu expresión oral no va a mejorar nunca.",
    "q": {
     "es": "¿Qué nos dice sobre todo el texto?",
     "opts": [
      "Al aprender un idioma no hay que tener miedo de equivocarse",
      "Equivocarse te hace quedar mal",
      "La expresión oral mejora muy despacio",
      "Conviene hablar poco y escuchar mucho"
     ],
     "zh": "这段话主要告诉我们什么？",
     "zhT": "這段話主要告訴我們什麼？",
     "optsZh": [
      "学外语不要怕说错",
      "说错了会让人丢面子",
      "口语进步很慢",
      "应该少说多听"
     ],
     "optsZhT": [
      "學外語不要怕說錯",
      "說錯了會讓人丟面子",
      "口語進步很慢",
      "應該少說多聽"
     ]
    }
   }
  ],
  "orders": [
   {
    "id": "h5-o1",
    "zh": "这个办法对解决问题没有任何帮助",
    "zhT": "這個辦法對解決問題沒有任何幫助",
    "es": "Este método no ayuda en nada a resolver el problema.",
    "w": [
     "这个",
     "办法",
     "对",
     "解决问题",
     "没有",
     "任何帮助"
    ],
    "wT": [
     "這個",
     "辦法",
     "對",
     "解決問題",
     "沒有",
     "任何幫助"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o2",
    "zh": "他把会议的时间推迟到了下周一",
    "zhT": "他把會議的時間推遲到了下週一",
    "es": "Pasó la reunión para el lunes que viene.",
    "w": [
     "他",
     "把",
     "会议的",
     "时间",
     "推迟到了",
     "下周一"
    ],
    "wT": [
     "他",
     "把",
     "會議的",
     "時間",
     "推遲到了",
     "下週一"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o3",
    "zh": "她被这个故事深深地感动了",
    "zhT": "她被這個故事深深地感動了",
    "es": "La historia la conmovió profundamente.",
    "w": [
     "她",
     "被",
     "这个",
     "故事",
     "深深地",
     "感动了"
    ],
    "wT": [
     "她",
     "被",
     "這個",
     "故事",
     "深深地",
     "感動了"
    ],
    "alt": [
     "她深深地被这个故事感动了"
    ],
    "altT": [
     "她深深地被這個故事感動了"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o4",
    "zh": "这部电影给观众留下了深刻的印象",
    "zhT": "這部電影給觀眾留下了深刻的印象",
    "es": "La película dejó una impresión profunda en el público.",
    "w": [
     "这部电影",
     "给",
     "观众",
     "留下了",
     "深刻的",
     "印象"
    ],
    "wT": [
     "這部電影",
     "給",
     "觀眾",
     "留下了",
     "深刻的",
     "印象"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o5",
    "zh": "你应该把精力放在学习上",
    "zhT": "你應該把精力放在學習上",
    "es": "Tendrías que poner tu energía en el estudio.",
    "w": [
     "你",
     "应该",
     "把",
     "精力",
     "放在",
     "学习上"
    ],
    "wT": [
     "你",
     "應該",
     "把",
     "精力",
     "放在",
     "學習上"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o6",
    "zh": "他的建议受到了大家的欢迎",
    "zhT": "他的建議受到了大家的歡迎",
    "es": "Su propuesta fue bien recibida por todos.",
    "w": [
     "他的",
     "建议",
     "受到了",
     "大家的",
     "欢迎"
    ],
    "wT": [
     "他的",
     "建議",
     "受到了",
     "大家的",
     "歡迎"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o7",
    "zh": "这个问题值得我们认真思考",
    "zhT": "這個問題值得我們認真思考",
    "es": "Este problema merece que lo pensemos en serio.",
    "w": [
     "这个",
     "问题",
     "值得",
     "我们",
     "认真",
     "思考"
    ],
    "wT": [
     "這個",
     "問題",
     "值得",
     "我們",
     "認真",
     "思考"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o8",
    "zh": "他从来没有对别人发过脾气",
    "zhT": "他從來沒有對別人發過脾氣",
    "es": "Nunca se enojó con nadie.",
    "w": [
     "他",
     "从来",
     "没有",
     "对",
     "别人",
     "发过脾气"
    ],
    "wT": [
     "他",
     "從來",
     "沒有",
     "對",
     "別人",
     "發過脾氣"
    ],
    "alt": [
     "他对别人从来没有发过脾气"
    ],
    "altT": [
     "他對別人從來沒有發過脾氣"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o9",
    "zh": "老师要求我们每天写一篇日记",
    "zhT": "老師要求我們每天寫一篇日記",
    "es": "El docente nos pide escribir un diario todos los días.",
    "w": [
     "老师",
     "要求",
     "我们",
     "每天",
     "写",
     "一篇日记"
    ],
    "wT": [
     "老師",
     "要求",
     "我們",
     "每天",
     "寫",
     "一篇日記"
    ],
    "alt": [
     "老师每天要求我们写一篇日记"
    ],
    "altT": [
     "老師每天要求我們寫一篇日記"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o10",
    "zh": "这家公司的产品主要出口到国外",
    "zhT": "這家公司的產品主要出口到國外",
    "es": "Los productos de esta empresa se exportan sobre todo al exterior.",
    "w": [
     "这家",
     "公司的",
     "产品",
     "主要",
     "出口到",
     "国外"
    ],
    "wT": [
     "這家",
     "公司的",
     "產品",
     "主要",
     "出口到",
     "國外"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o11",
    "zh": "他终于意识到了自己的错误",
    "zhT": "他終於意識到了自己的錯誤",
    "es": "Por fin se dio cuenta de su error.",
    "w": [
     "他",
     "终于",
     "意识到了",
     "自己的",
     "错误"
    ],
    "wT": [
     "他",
     "終於",
     "意識到了",
     "自己的",
     "錯誤"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o12",
    "zh": "请大家按照顺序排队上车",
    "zhT": "請大家按照順序排隊上車",
    "es": "Les pedimos a todos que suban en orden, haciendo fila.",
    "w": [
     "请",
     "大家",
     "按照",
     "顺序",
     "排队",
     "上车"
    ],
    "wT": [
     "請",
     "大家",
     "按照",
     "順序",
     "排隊",
     "上車"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o13",
    "zh": "我对这次比赛的结果非常满意",
    "zhT": "我對這次比賽的結果非常滿意",
    "es": "Estoy muy conforme con el resultado de esta competencia.",
    "w": [
     "我",
     "对",
     "这次比赛的",
     "结果",
     "非常",
     "满意"
    ],
    "wT": [
     "我",
     "對",
     "這次比賽的",
     "結果",
     "非常",
     "滿意"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o14",
    "zh": "保护环境是每个人的责任",
    "zhT": "保護環境是每個人的責任",
    "es": "Cuidar el ambiente es responsabilidad de todos.",
    "w": [
     "保护",
     "环境",
     "是",
     "每个人的",
     "责任"
    ],
    "wT": [
     "保護",
     "環境",
     "是",
     "每個人的",
     "責任"
    ],
    "alt": [
     "环境保护是每个人的责任"
    ],
    "altT": [
     "環境保護是每個人的責任"
    ],
    "st": "ok"
   },
   {
    "id": "h5-o15",
    "zh": "他一直把这位老师当作自己的朋友",
    "zhT": "他一直把這位老師當作自己的朋友",
    "es": "Siempre consideró a este docente un amigo.",
    "w": [
     "他",
     "一直",
     "把",
     "这位老师",
     "当作",
     "自己的",
     "朋友"
    ],
    "wT": [
     "他",
     "一直",
     "把",
     "這位老師",
     "當作",
     "自己的",
     "朋友"
    ],
    "alt": [
     "他把这位老师一直当作自己的朋友"
    ],
    "altT": [
     "他把這位老師一直當作自己的朋友"
    ],
    "st": "ok"
   }
  ],
  "clozes": [
   {
    "id": "h5-c1",
    "zh": "___遇到多大的困难，他都没有放弃过。",
    "zhT": "___遇到多大的困難，他都沒有放棄過。",
    "es": "Por más grandes que fueran las dificultades, nunca se rindió.",
    "opts": [
     {
      "z": "无论",
      "t": "無論",
      "p": "wúlùn",
      "e": "Sin importar"
     },
     {
      "z": "尽管",
      "t": "儘管",
      "p": "jǐnguǎn",
      "e": "Aunque"
     },
     {
      "z": "由于",
      "t": "由於",
      "p": "yóuyú",
      "e": "Debido a",
      "a": [
       "A causa de"
      ]
     },
     {
      "z": "既然",
      "t": "既然",
      "p": "jìrán",
      "e": "Ya que; dado que",
      "a": [
       "Ya que",
       "Dado que"
      ]
     }
    ],
    "g": "无论…都"
   },
   {
    "id": "h5-c2",
    "zh": "___外面下着大雨，比赛还是按时进行了。",
    "zhT": "___外面下著大雨，比賽還是按時進行了。",
    "es": "Aunque llovía fuerte, el partido se jugó a horario igual.",
    "opts": [
     {
      "z": "尽管",
      "t": "儘管",
      "p": "jǐnguǎn",
      "e": "Aunque"
     },
     {
      "z": "只有",
      "t": "只有",
      "p": "zhǐyǒu",
      "e": "Solo",
      "a": [
       "Únicamente"
      ]
     },
     {
      "z": "不管",
      "t": "不管",
      "p": "bùguǎn",
      "e": "Sin importar"
     },
     {
      "z": "只要",
      "t": "只要",
      "p": "zhǐyào",
      "e": "Siempre que"
     }
    ],
    "g": "尽管"
   },
   {
    "id": "h5-c3",
    "zh": "___科技的发展，人们的生活方式发生了很大的变化。",
    "zhT": "___科技的發展，人們的生活方式發生了很大的變化。",
    "es": "Con el avance de la tecnología, la forma de vida de la gente cambió mucho.",
    "opts": [
     {
      "z": "随着",
      "t": "隨著",
      "p": "suízhe",
      "e": "Con"
     },
     {
      "z": "对于",
      "t": "對於",
      "p": "duìyú",
      "e": "Con respecto"
     },
     {
      "z": "关于",
      "t": "關於",
      "p": "guānyú",
      "e": "Sobre"
     },
     {
      "z": "为了",
      "t": "為了",
      "p": "wèile",
      "e": "Para",
      "a": [
       "Con el fin de"
      ]
     }
    ],
    "g": "随着"
   },
   {
    "id": "h5-c4",
    "zh": "你别怪他了，他___还是个孩子。",
    "zhT": "你別怪他了，他___還是個孩子。",
    "es": "No lo culpes, al fin y al cabo es un chico.",
    "opts": [
     {
      "z": "毕竟",
      "t": "畢竟",
      "p": "bìjìng",
      "e": "Después de todo",
      "a": [
       "Al fin y al cabo"
      ]
     },
     {
      "z": "终于",
      "t": "終於",
      "p": "zhōngyú",
      "e": "Finalmente",
      "a": [
       "Al fin"
      ]
     },
     {
      "z": "居然",
      "t": "居然",
      "p": "jūrán",
      "e": "Increíblemente",
      "a": [
       "Sorprendentemente"
      ]
     },
     {
      "z": "几乎",
      "t": "幾乎",
      "p": "jīhū",
      "e": "Casi",
      "a": [
       "Prácticamente"
      ]
     }
    ],
    "g": "毕竟"
   },
   {
    "id": "h5-c5",
    "zh": "机会___错过，就很难再有了。",
    "zhT": "機會___錯過，就很難再有了。",
    "es": "Una vez que se pierde una oportunidad, es difícil que vuelva.",
    "opts": [
     {
      "z": "一旦",
      "t": "一旦",
      "p": "yīdàn",
      "e": "En cuanto",
      "a": [
       "Si alguna vez"
      ]
     },
     {
      "z": "终于",
      "t": "終於",
      "p": "zhōngyú",
      "e": "Finalmente",
      "a": [
       "Al fin"
      ]
     },
     {
      "z": "毕竟",
      "t": "畢竟",
      "p": "bìjìng",
      "e": "Después de todo",
      "a": [
       "Al fin y al cabo"
      ]
     },
     {
      "z": "曾经",
      "t": "曾經",
      "p": "céngjīng",
      "e": "Alguna vez"
     }
    ],
    "g": "一旦"
   },
   {
    "id": "h5-c6",
    "zh": "我们应该改进教学方法，___提高学生的学习兴趣。",
    "zhT": "我們應該改進教學方法，___提高學生的學習興趣。",
    "es": "Tenemos que mejorar los métodos de enseñanza para así aumentar el interés de los alumnos.",
    "opts": [
     {
      "z": "从而",
      "t": "從而",
      "p": "cóng'ér",
      "e": "Por lo tanto",
      "a": [
       "Así"
      ]
     },
     {
      "z": "然而",
      "t": "然而",
      "p": "rán'ér",
      "e": "Sin embargo",
      "a": [
       "No obstante"
      ]
     },
     {
      "z": "否则",
      "t": "否則",
      "p": "fǒuzé",
      "e": "De lo contrario"
     },
     {
      "z": "尽管",
      "t": "儘管",
      "p": "jǐnguǎn",
      "e": "Aunque"
     }
    ],
    "g": "从而"
   },
   {
    "id": "h5-c7",
    "zh": "我本来想帮他，没想到他___生气了。",
    "zhT": "我本來想幫他，沒想到他___生氣了。",
    "es": "Yo quería ayudarlo y, en vez de agradecer, se enojó.",
    "opts": [
     {
      "z": "反而",
      "t": "反而",
      "p": "fǎn'ér",
      "e": "Por el contrario"
     },
     {
      "z": "果然",
      "t": "果然",
      "p": "guǒrán",
      "e": "Efectivamente",
      "a": [
       "Realmente"
      ]
     },
     {
      "z": "毕竟",
      "t": "畢竟",
      "p": "bìjìng",
      "e": "Después de todo",
      "a": [
       "Al fin y al cabo"
      ]
     },
     {
      "z": "曾经",
      "t": "曾經",
      "p": "céngjīng",
      "e": "Alguna vez"
     }
    ],
    "g": "反而"
   },
   {
    "id": "h5-c8",
    "zh": "他平时成绩那么好，这次考试___没及格，真让人想不到。",
    "zhT": "他平時成績那麼好，這次考試___沒及格，真讓人想不到。",
    "es": "Con lo buenas notas que tiene siempre, ¡resulta que esta vez desaprobó! Nadie se lo esperaba.",
    "opts": [
     {
      "z": "居然",
      "t": "居然",
      "p": "jūrán",
      "e": "Increíblemente",
      "a": [
       "Sorprendentemente"
      ]
     },
     {
      "z": "毕竟",
      "t": "畢竟",
      "p": "bìjìng",
      "e": "Después de todo",
      "a": [
       "Al fin y al cabo"
      ]
     },
     {
      "z": "果然",
      "t": "果然",
      "p": "guǒrán",
      "e": "Efectivamente",
      "a": [
       "Realmente"
      ]
     },
     {
      "z": "曾经",
      "t": "曾經",
      "p": "céngjīng",
      "e": "Alguna vez"
     }
    ],
    "g": "居然"
   },
   {
    "id": "h5-c9",
    "zh": "天气预报说今天有雨，下午___下起了大雨。",
    "zhT": "天氣預報說今天有雨，下午___下起了大雨。",
    "es": "El pronóstico decía que hoy llovía y, tal cual, a la tarde se largó a llover fuerte.",
    "opts": [
     {
      "z": "果然",
      "t": "果然",
      "p": "guǒrán",
      "e": "Efectivamente",
      "a": [
       "Realmente"
      ]
     },
     {
      "z": "居然",
      "t": "居然",
      "p": "jūrán",
      "e": "Increíblemente",
      "a": [
       "Sorprendentemente"
      ]
     },
     {
      "z": "毕竟",
      "t": "畢竟",
      "p": "bìjìng",
      "e": "Después de todo",
      "a": [
       "Al fin y al cabo"
      ]
     },
     {
      "z": "曾经",
      "t": "曾經",
      "p": "céngjīng",
      "e": "Alguna vez"
     }
    ],
    "g": "果然"
   },
   {
    "id": "h5-c10",
    "zh": "___你不同意，我们就再讨论一下。",
    "zhT": "___你不同意，我們就再討論一下。",
    "es": "Si no estás de acuerdo, lo volvemos a discutir.",
    "opts": [
     {
      "z": "假如",
      "t": "假如",
      "p": "jiǎrú",
      "e": "Si"
     },
     {
      "z": "尽管",
      "t": "儘管",
      "p": "jǐnguǎn",
      "e": "Aunque"
     },
     {
      "z": "无论",
      "t": "無論",
      "p": "wúlùn",
      "e": "Sin importar"
     },
     {
      "z": "随着",
      "t": "隨著",
      "p": "suízhe",
      "e": "Con"
     }
    ],
    "g": "假如"
   },
   {
    "id": "h5-c11",
    "zh": "你快点儿走吧，___就赶不上火车了。",
    "zhT": "你快點兒走吧，___就趕不上火車了。",
    "es": "Apurate, que si no vas a perder el tren.",
    "opts": [
     {
      "z": "不然",
      "t": "不然",
      "p": "bùrán",
      "e": "De lo contrario"
     },
     {
      "z": "于是",
      "t": "於是",
      "p": "yúshì",
      "e": "Entonces",
      "a": [
       "Por lo tanto",
       "Así"
      ]
     },
     {
      "z": "从而",
      "t": "從而",
      "p": "cóng'ér",
      "e": "Por lo tanto",
      "a": [
       "Así"
      ]
     },
     {
      "z": "然而",
      "t": "然而",
      "p": "rán'ér",
      "e": "Sin embargo",
      "a": [
       "No obstante"
      ]
     }
    ],
    "g": "不然"
   },
   {
    "id": "h5-c12",
    "zh": "这个问题很复杂，我们需要___研究一下。",
    "zhT": "這個問題很複雜，我們需要___研究一下。",
    "es": "Este problema es complejo; necesitamos estudiarlo más a fondo.",
    "opts": [
     {
      "z": "进一步",
      "t": "進一步",
      "p": "jìnyībù",
      "e": "Más allá",
      "a": [
       "Adicionalmente",
       "Adelante"
      ]
     },
     {
      "z": "差不多",
      "t": "差不多",
      "p": "chàbuduō",
      "e": "Casi",
      "a": [
       "Aproximadamente"
      ]
     },
     {
      "z": "一下子",
      "t": "一下子",
      "p": "yīxiàzi",
      "e": "De repente",
      "a": [
       "De golpe"
      ]
     },
     {
      "z": "总之",
      "t": "總之",
      "p": "zǒngzhī",
      "e": "En resumen",
      "a": [
       "En conclusión"
      ]
     }
    ],
    "g": "进一步"
   },
   {
    "id": "h5-c13",
    "zh": "___，这次活动办得很成功，感谢大家的支持。",
    "zhT": "___，這次活動辦得很成功，感謝大家的支持。",
    "es": "En resumen, la actividad salió muy bien; gracias a todos por el apoyo.",
    "opts": [
     {
      "z": "总之",
      "t": "總之",
      "p": "zǒngzhī",
      "e": "En resumen",
      "a": [
       "En conclusión"
      ]
     },
     {
      "z": "例如",
      "t": "例如",
      "p": "lìrú",
      "e": "Por ejemplo",
      "a": [
       "Como"
      ]
     },
     {
      "z": "尤其",
      "t": "尤其",
      "p": "yóuqí",
      "e": "Especialmente",
      "a": [
       "Sobre todo"
      ]
     },
     {
      "z": "否则",
      "t": "否則",
      "p": "fǒuzé",
      "e": "De lo contrario"
     }
    ],
    "g": "总之"
   },
   {
    "id": "h5-c14",
    "zh": "我喜欢运动，___是游泳。",
    "zhT": "我喜歡運動，___是游泳。",
    "es": "Me gusta el deporte, sobre todo la natación.",
    "opts": [
     {
      "z": "尤其",
      "t": "尤其",
      "p": "yóuqí",
      "e": "Especialmente",
      "a": [
       "Sobre todo"
      ]
     },
     {
      "z": "总之",
      "t": "總之",
      "p": "zǒngzhī",
      "e": "En resumen",
      "a": [
       "En conclusión"
      ]
     },
     {
      "z": "例如",
      "t": "例如",
      "p": "lìrú",
      "e": "Por ejemplo",
      "a": [
       "Como"
      ]
     },
     {
      "z": "假如",
      "t": "假如",
      "p": "jiǎrú",
      "e": "Si"
     }
    ],
    "g": "尤其"
   },
   {
    "id": "h5-c15",
    "zh": "与其在家里等消息，___自己去问问。",
    "zhT": "與其在家裡等消息，___自己去問問。",
    "es": "En vez de esperar noticias en casa, mejor ir a preguntar uno mismo.",
    "opts": [
     {
      "z": "不如",
      "t": "不如",
      "p": "bùrú",
      "e": "No tan bueno como",
      "a": [
       "Inferior"
      ]
     },
     {
      "z": "而且",
      "t": "而且",
      "p": "érqiě",
      "e": "Además",
      "a": [
       "Y además"
      ]
     },
     {
      "z": "并且",
      "t": "並且",
      "p": "bìngqiě",
      "e": "Y además"
     },
     {
      "z": "或者",
      "t": "或者",
      "p": "huòzhě",
      "e": "O bien",
      "a": [
       "Tal vez"
      ]
     }
    ],
    "g": "与其…不如"
   },
   {
    "id": "h5-c16",
    "zh": "他说的话前后矛盾，___让人很难相信。",
    "zhT": "他說的話前後矛盾，___讓人很難相信。",
    "es": "Lo que dice se contradice, por eso cuesta creerle.",
    "opts": [
     {
      "z": "因此",
      "t": "因此",
      "p": "yīncǐ",
      "e": "Por lo tanto",
      "a": [
       "Así pues"
      ]
     },
     {
      "z": "尽管",
      "t": "儘管",
      "p": "jǐnguǎn",
      "e": "Aunque"
     },
     {
      "z": "然而",
      "t": "然而",
      "p": "rán'ér",
      "e": "Sin embargo",
      "a": [
       "No obstante"
      ]
     },
     {
      "z": "假如",
      "t": "假如",
      "p": "jiǎrú",
      "e": "Si"
     }
    ],
    "g": "因此"
   },
   {
    "id": "h5-c17",
    "zh": "在老师的帮助___，他的成绩提高得很快。",
    "zhT": "在老師的幫助___，他的成績提高得很快。",
    "es": "Con la ayuda del docente, sus notas mejoraron muy rápido.",
    "opts": [
     {
      "z": "下",
      "t": "下",
      "p": "xià",
      "e": "Bajar",
      "a": [
       "Siguiente"
      ]
     },
     {
      "z": "上",
      "t": "上",
      "p": "shàng",
      "e": "Subir",
      "a": [
       "Encima"
      ]
     },
     {
      "z": "中",
      "t": "中",
      "p": "zhōng",
      "e": "Centro",
      "a": [
       "Medio"
      ]
     },
     {
      "z": "里",
      "t": "裡",
      "p": "lǐ",
      "e": "Dentro",
      "a": [
       "Interior"
      ]
     }
    ],
    "g": "在…下"
   },
   {
    "id": "h5-c18",
    "zh": "___学生的意见，老师调整了教学计划。",
    "zhT": "___學生的意見，老師調整了教學計劃。",
    "es": "Según las opiniones de los alumnos, el docente ajustó la planificación.",
    "opts": [
     {
      "z": "根据",
      "t": "根據",
      "p": "gēnjù",
      "e": "Según"
     },
     {
      "z": "随着",
      "t": "隨著",
      "p": "suízhe",
      "e": "Con"
     },
     {
      "z": "关于",
      "t": "關於",
      "p": "guānyú",
      "e": "Sobre"
     },
     {
      "z": "对于",
      "t": "對於",
      "p": "duìyú",
      "e": "Con respecto"
     }
    ],
    "g": "根据"
   },
   {
    "id": "h5-c19",
    "zh": "我们要充分___现有的条件。",
    "zhT": "我們要充分___現有的條件。",
    "es": "Tenemos que aprovechar al máximo las condiciones que hay.",
    "opts": [
     {
      "z": "利用",
      "t": "利用",
      "p": "lìyòng",
      "e": "Utilizar",
      "a": [
       "Aprovechar",
       "Hacer uso"
      ]
     },
     {
      "z": "发展",
      "t": "發展",
      "p": "fāzhǎn",
      "e": "Desarrollar",
      "a": [
       "Progresar"
      ]
     },
     {
      "z": "表现",
      "t": "表現",
      "p": "biǎoxiàn",
      "e": "Manifestar"
     },
     {
      "z": "改变",
      "t": "改變",
      "p": "gǎibiàn",
      "e": "Cambiar",
      "a": [
       "Transformar"
      ]
     }
    ]
   },
   {
    "id": "h5-c20",
    "zh": "这次失败让他得到了一个深刻的___。",
    "zhT": "這次失敗讓他得到了一個深刻的___。",
    "es": "Este fracaso le dejó una lección profunda.",
    "opts": [
     {
      "z": "教训",
      "t": "教訓",
      "p": "jiàoxùn",
      "e": "Lección; escarmentar"
     },
     {
      "z": "经济",
      "t": "經濟",
      "p": "jīngjì",
      "e": "Economía",
      "a": [
       "Económico",
       "Financiero"
      ]
     },
     {
      "z": "环境",
      "t": "環境",
      "p": "huánjìng",
      "e": "Ambiente",
      "a": [
       "Entorno"
      ]
     },
     {
      "z": "现象",
      "t": "現象",
      "p": "xiànxiàng",
      "e": "Fenómeno",
      "a": [
       "Aspecto"
      ]
     }
    ]
   },
   {
    "id": "h5-c21",
    "zh": "他___自己的错误感到很难过。",
    "zhT": "他___自己的錯誤感到很難過。",
    "es": "Se sintió muy mal por su error.",
    "opts": [
     {
      "z": "为",
      "t": "為",
      "p": "wèi",
      "e": "Para"
     },
     {
      "z": "被",
      "t": "被",
      "p": "bèi",
      "e": "Marca de voz pasiva",
      "a": [
       "Por (en pasiva)"
      ]
     },
     {
      "z": "把",
      "t": "把",
      "p": "bǎ",
      "e": "Partícula que adelanta el objeto",
      "a": [
       "Agarrar",
       "Sostener"
      ]
     },
     {
      "z": "从",
      "t": "從",
      "p": "cóng",
      "e": "Desde"
     }
    ],
    "g": "为"
   },
   {
    "id": "h5-c22",
    "zh": "请把你的想法___地告诉大家。",
    "zhT": "請把你的想法___地告訴大家。",
    "es": "Contales a todos tu idea con detalle.",
    "opts": [
     {
      "z": "详细",
      "t": "詳細",
      "p": "xiángxì",
      "e": "Detallado",
      "a": [
       "Minucioso"
      ]
     },
     {
      "z": "安全",
      "t": "安全",
      "p": "ānquán",
      "e": "Seguro",
      "a": [
       "Seguridad"
      ]
     },
     {
      "z": "复杂",
      "t": "複雜",
      "p": "fùzá",
      "e": "Complejo",
      "a": [
       "Complicado"
      ]
     },
     {
      "z": "严重",
      "t": "嚴重",
      "p": "yánzhòng",
      "e": "Grave",
      "a": [
       "Serio"
      ]
     }
    ]
   },
   {
    "id": "h5-c23",
    "zh": "这个城市的交通问题越来越___了。",
    "zhT": "這個城市的交通問題越來越___了。",
    "es": "Los problemas de tránsito de esta ciudad son cada vez más graves.",
    "opts": [
     {
      "z": "严重",
      "t": "嚴重",
      "p": "yánzhòng",
      "e": "Grave",
      "a": [
       "Serio"
      ]
     },
     {
      "z": "详细",
      "t": "詳細",
      "p": "xiángxì",
      "e": "Detallado",
      "a": [
       "Minucioso"
      ]
     },
     {
      "z": "安全",
      "t": "安全",
      "p": "ānquán",
      "e": "Seguro",
      "a": [
       "Seguridad"
      ]
     },
     {
      "z": "主动",
      "t": "主動",
      "p": "zhǔdòng",
      "e": "Proactivo",
      "a": [
       "Voluntario"
      ]
     }
    ]
   },
   {
    "id": "h5-c24",
    "zh": "他___了很多困难，终于完成了这本书。",
    "zhT": "他___了很多困難，終於完成了這本書。",
    "es": "Superó muchas dificultades y por fin terminó el libro.",
    "opts": [
     {
      "z": "克服",
      "t": "克服",
      "p": "kèfú",
      "e": "Superar",
      "a": [
       "Vencer",
       "Derrotar"
      ]
     },
     {
      "z": "发生",
      "t": "發生",
      "p": "fāshēng",
      "e": "Ocurrir",
      "a": [
       "Suceder"
      ]
     },
     {
      "z": "表达",
      "t": "表達",
      "p": "biǎodá",
      "e": "Expresar",
      "a": [
       "Manifestar"
      ]
     },
     {
      "z": "失去",
      "t": "失去",
      "p": "shīqù",
      "e": "Perder"
     }
    ]
   },
   {
    "id": "h5-c25",
    "zh": "我们应该___别人的意见，而不是只听自己的。",
    "zhT": "我們應該___別人的意見，而不是隻聽自己的。",
    "es": "Tenemos que respetar la opinión de los demás y no escucharnos solo a nosotros.",
    "opts": [
     {
      "z": "尊重",
      "t": "尊重",
      "p": "zūnzhòng",
      "e": "Respetar"
     },
     {
      "z": "浪费",
      "t": "浪費",
      "p": "làngfèi",
      "e": "Desperdiciar",
      "a": [
       "Malgastar",
       "Gastar"
      ]
     },
     {
      "z": "失去",
      "t": "失去",
      "p": "shīqù",
      "e": "Perder"
     },
     {
      "z": "发生",
      "t": "發生",
      "p": "fāshēng",
      "e": "Ocurrir",
      "a": [
       "Suceder"
      ]
     }
    ]
   },
   {
    "id": "h5-c26",
    "zh": "这家餐厅的服务态度很好，___价格也很合理。",
    "zhT": "這家餐廳的服務態度很好，___價格也很合理。",
    "es": "En este restaurante atienden muy bien y, además, los precios son razonables.",
    "opts": [
     {
      "z": "并且",
      "t": "並且",
      "p": "bìngqiě",
      "e": "Y además"
     },
     {
      "z": "然而",
      "t": "然而",
      "p": "rán'ér",
      "e": "Sin embargo",
      "a": [
       "No obstante"
      ]
     },
     {
      "z": "否则",
      "t": "否則",
      "p": "fǒuzé",
      "e": "De lo contrario"
     },
     {
      "z": "尽管",
      "t": "儘管",
      "p": "jǐnguǎn",
      "e": "Aunque"
     }
    ],
    "g": "并且"
   },
   {
    "id": "h5-c27",
    "zh": "会议的时间___了，从下午两点改到了四点。",
    "zhT": "會議的時間___了，從下午兩點改到了四點。",
    "es": "Atrasaron la reunión: la pasaron de las dos a las cuatro de la tarde.",
    "opts": [
     {
      "z": "推迟",
      "t": "推遲",
      "p": "tuīchí",
      "e": "Posponer",
      "a": [
       "Aplazar"
      ]
     },
     {
      "z": "提前",
      "t": "提前",
      "p": "tíqián",
      "e": "Adelantar",
      "a": [
       "Anticipar"
      ]
     },
     {
      "z": "取消",
      "t": "取消",
      "p": "qǔxiāo",
      "e": "Cancelar",
      "a": [
       "Anular"
      ]
     },
     {
      "z": "结束",
      "t": "結束",
      "p": "jiéshù",
      "e": "Terminar",
      "a": [
       "Concluir",
       "Acabar"
      ]
     }
    ]
   },
   {
    "id": "h5-c28",
    "zh": "他每次开会都很___，从来没迟到过。",
    "zhT": "他每次開會都很___，從來沒遲到過。",
    "es": "Siempre llega puntual a las reuniones; nunca llegó tarde.",
    "opts": [
     {
      "z": "准时",
      "t": "準時",
      "p": "zhǔnshí",
      "e": "Puntual",
      "a": [
       "Exacto"
      ]
     },
     {
      "z": "马上",
      "t": "馬上",
      "p": "mǎshàng",
      "e": "Inmediatamente",
      "a": [
       "Al instante"
      ]
     },
     {
      "z": "临时",
      "t": "臨時",
      "p": "línshí",
      "e": "Provisorio",
      "a": [
       "A último momento"
      ]
     },
     {
      "z": "暂时",
      "t": "暫時",
      "p": "zànshí",
      "e": "Temporario",
      "a": [
       "Por ahora"
      ]
     }
    ]
   },
   {
    "id": "h5-c29",
    "zh": "这种药对感冒很有___。",
    "zhT": "這種藥對感冒很有___。",
    "es": "Este remedio es muy eficaz contra el resfrío.",
    "opts": [
     {
      "z": "效果",
      "t": "效果",
      "p": "xiàoguǒ",
      "e": "Efecto",
      "a": [
       "Resultado"
      ]
     },
     {
      "z": "结果",
      "t": "結果",
      "p": "jiéguǒ",
      "e": "Resultado",
      "a": [
       "Por lo tanto"
      ]
     },
     {
      "z": "后果",
      "t": "後果",
      "p": "hòuguǒ",
      "e": "Consecuencia",
      "a": [
       "Resultado"
      ]
     },
     {
      "z": "成果",
      "t": "成果",
      "p": "chéngguǒ",
      "e": "Resultado"
     }
    ]
   },
   {
    "id": "h5-c30",
    "zh": "大家都___参加了这次活动。",
    "zhT": "大家都___參加了這次活動。",
    "es": "Todos participaron con entusiasmo en esta actividad.",
    "opts": [
     {
      "z": "积极",
      "t": "積極",
      "p": "jījí",
      "e": "Positivo",
      "a": [
       "Activo"
      ]
     },
     {
      "z": "严重",
      "t": "嚴重",
      "p": "yánzhòng",
      "e": "Grave",
      "a": [
       "Serio"
      ]
     },
     {
      "z": "详细",
      "t": "詳細",
      "p": "xiángxì",
      "e": "Detallado",
      "a": [
       "Minucioso"
      ]
     },
     {
      "z": "复杂",
      "t": "複雜",
      "p": "fùzá",
      "e": "Complejo",
      "a": [
       "Complicado"
      ]
     }
    ]
   },
   {
    "id": "h5-c31",
    "zh": "___明天下大雨，我们也要按计划出发。",
    "zhT": "___明天下大雨，我們也要按計劃出發。",
    "es": "Aunque mañana llueva fuerte, vamos a salir según lo planeado.",
    "opts": [
     {
      "z": "即使",
      "t": "即使",
      "p": "jíshǐ",
      "e": "Incluso"
     },
     {
      "z": "因为",
      "t": "因為",
      "p": "yīnwèi",
      "e": "Porque"
     },
     {
      "z": "既然",
      "t": "既然",
      "p": "jìrán",
      "e": "Ya que; dado que",
      "a": [
       "Ya que",
       "Dado que"
      ]
     },
     {
      "z": "只要",
      "t": "只要",
      "p": "zhǐyào",
      "e": "Siempre que"
     }
    ],
    "g": "即使…也"
   }
  ]
 }
};
