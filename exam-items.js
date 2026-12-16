// ============================================================
// exam-items.js — Banco de ítems escritos de la práctica tipo examen
// ============================================================
// Archivo ADITIVO de datos (patrón lessons-tocfl.js): lo lee exam-practice.js.
// Por nivel (TOCFL-Prep, TOCFL-A1, HSK1, HSK2):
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
//       Comprobación: tools/check-oraciones-hsk.js (cobertura de caracteres, hueco, tradicional, voseo).
// q.opts[0] es la correcta; el orden visible se baraja en cada sesión.
// zh = simplificado, zhT = tradicional (se muestra el de la escritura de la
// familia: TOCFL tradicional, HSK simplificado, salvo elección explícita 简/繁).
// Traducciones al español rioplatense (voseo).
// Control de nivel: cada ítem se escribió con el vocabulario del nivel (A1 usa
// Prep + A1) y se verificó que TODOS sus caracteres estén en ese vocabulario
// (cobertura 100 %; HSK2 usa HSK 1 + 2 y HSK3 usa HSK 1 a 3). Al sumar ítems, repetir esa verificación.
// El chino de HSK2 y de los clozes de HSK3 (v274) no tuvo revisión nativa todavía.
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
 }
};
