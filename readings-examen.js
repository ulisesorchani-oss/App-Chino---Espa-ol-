// ============================================================
// readings-examen.js — LECTURAS tipo examen · ESQUEMA v2 (solo datos, sin pantalla)
// ------------------------------------------------------------
// GENERADO por tools/build-readings-examen.js desde tools/lecturas-examen/fuente-*.json — NO editar a mano:
// tools/check-readings.js vuelve a calcular largo, fueraDeNivel y el tradicional y falla si no coinciden.
// Textos originales escritos para la app. Nivel aproximado, NO oficial. Tradicional: OpenCC s2tw (ida y vuelta tw2s verificada).
// Lista de referencia del nivel: HSK 3.0 (GF0025-2021), la embebida en la app (ver tools/lecturas-examen/nivel.js).
// tipo: 'examen' (corto, entra en la práctica de examen: ≥ 90 % de nivel y ≤ 5 palabras fuera) | 'estudio' (solo lectura/estudio, fuera de la práctica de examen).
//
// Aditivo y separado de window.READINGS (v1): la rama de interfaz unificará ambas en una sola fuente.
//   { id, schema: 2, tipo: 'examen', nivel: 3|4|5, genero, emoji, revision: 'pendiente'|'revisado'|'nativo',
//     revisor?: 'nombre',                             // obligatorio si revision = 'nativo' (quién lo confirmó)
//     titulo: { zh, zhT, es },
//     parrafos: [{ zh, zhT, es }],                     // el texto, por párrafos (visible durante las preguntas)
//     nombres?: [{ zh, zhT }],                         // nombres propios del texto: no cuentan para el nivel
//     dentroDeNivel?: [zh],                            // coincidencias con una palabra de nivel más alto revisadas a mano (都会 = 都 + 会)
//     fueraDeNivelDeclarado?: [zh],                    // el cálculo las da como dentro (se arman con palabras de la lista) pero el autor las declara fuera (大年三十); el validador falla si sobran
//     largo,                                           // hanzi del texto — CALCULADO
//     glosario: [{ zh, zhT, categoria, es, nivelLista, fueraDeNivel }],  // 8–12; nivelLista = HSK 1–9 de la entrada exacta o null; ambos CALCULADOS
//     nota?: 'texto',                                // aviso visible en las pantallas junto a «Nivel aproximado» (p. ej. «Texto original; los datos son ilustrativos»)
//     comprension: [ { tipo: idea|detalle|inferencia|vocabulario, es, opts[], why, whyNot[],   // opts[0] = CORRECTA (se baraja al mostrar)
//                     qZh?, qZhT?, optsZh?[], optsZhT?[] }          // HSK 5: la pregunta y las opciones van en chino y «ver en español» muestra es/opts; solo si el texto las trae (todas o ninguna)
//                  | { tipo: 'vf', es, vf, why, qZh?, qZhT? }   // V/F: con qZh la afirmación va en chino y las opciones fijas son 对/错 (Verdadero/Falso en español)
//                  | { tipo: 'vf', es, vf: true|false, why } ],                    // verdadero/falso: la pantalla lo resuelve la rama de interfaz
//     banco: { huecos: [{ zh (con ＿＿), zhT, resp, respT }], palabras[], palabrasT[] },  // palabras = respuestas + 1–2 sobrantes
//     parecidas: [{ zh (con ＿＿), zhT, opts[], optsT[], ok: [índices válidos], why, delTexto?: false }],   // desde HSK 4; delTexto:false = oración nueva
//     capa2?: { notas: [{ zh, zhT, es }], colocaciones: [{ zh, zhT, es }] } }
// Progreso: clave ac_reading_v1 (la misma de las lecturas v1).
// ============================================================
window.READINGS_V2 = (window.READINGS_V2 || []).concat([
 {
  "id": "rx-h4-tren",
  "schema": 2,
  "tipo": "examen",
  "nivel": 4,
  "genero": "narración",
  "emoji": "🚄",
  "revision": "revisado",
  "titulo": {
   "zh": "错过的火车",
   "zhT": "錯過的火車",
   "es": "El tren que se fue"
  },
  "parrafos": [
   {
    "zh": "小林要去上海参加朋友的婚礼。早上六点他就出门了，可是路上堵车，到火车站的时候，火车已经开走了。",
    "zhT": "小林要去上海參加朋友的婚禮。早上六點他就出門了，可是路上堵車，到火車站的時候，火車已經開走了。",
    "es": "Xiao Lin va a Shanghái a la boda de un amigo. Salió de casa a las seis de la mañana, pero había mucho tránsito en el camino y, cuando llegó a la estación, el tren ya se había ido."
   },
   {
    "zh": "他很着急，马上给朋友打电话。朋友笑着说：“别担心，婚礼下午才开始，你坐下一班车吧。”",
    "zhT": "他很著急，馬上給朋友打電話。朋友笑著說：“別擔心，婚禮下午才開始，你坐下一班車吧。”",
    "es": "Muy nervioso, llamó enseguida a su amigo. El amigo le dijo, riendo: «No te preocupes, la boda empieza recién por la tarde; tomá el próximo tren»."
   },
   {
    "zh": "他松了一口气，在车站旁边的小饭馆吃了一碗面。没想到下一班车也晚点了一个小时。他到的时候，婚礼已经开始了，他一边擦汗，一边悄悄找座位，可是大家还是都看见了他。",
    "zhT": "他鬆了一口氣，在車站旁邊的小飯館吃了一碗麵。沒想到下一班車也晚點了一個小時。他到的時候，婚禮已經開始了，他一邊擦汗，一邊悄悄找座位，可是大家還是都看見了他。",
    "es": "Suspiró aliviado y comió un tazón de fideos en un restaurante chico cerca de la estación. Pero, para sorpresa suya, el siguiente tren también se retrasó una hora. Cuando llegó, la boda ya había empezado; mientras se secaba el sudor buscaba su asiento sin hacer ruido, pero igual todos lo vieron."
   }
  ],
  "nombres": [
   {
    "zh": "小林",
    "zhT": "小林"
   },
   {
    "zh": "上海",
    "zhT": "上海"
   }
  ],
  "largo": 146,
  "glosario": [
   {
    "zh": "参加",
    "zhT": "參加",
    "categoria": "verbo",
    "es": "asistir, participar en",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "婚礼",
    "zhT": "婚禮",
    "categoria": "sustantivo",
    "es": "la boda",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "堵车",
    "zhT": "堵車",
    "categoria": "verbo",
    "es": "haber mucho tránsito",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "着急",
    "zhT": "著急",
    "categoria": "adjetivo",
    "es": "estar impaciente, nervioso",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "晚点",
    "zhT": "晚點",
    "categoria": "verbo",
    "es": "retrasarse (un transporte)",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "松了一口气",
    "zhT": "鬆了一口氣",
    "categoria": "expresión",
    "es": "suspirar aliviado",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "没想到",
    "zhT": "沒想到",
    "categoria": "expresión",
    "es": "no imaginaba que; para sorpresa suya",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "一边…一边…",
    "zhT": "一邊…一邊…",
    "categoria": "estructura",
    "es": "mientras…, a la vez que…",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "擦汗",
    "zhT": "擦汗",
    "categoria": "expresión",
    "es": "secarse el sudor",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "悄悄",
    "zhT": "悄悄",
    "categoria": "adverbio",
    "es": "en silencio, sin hacer ruido",
    "nivelLista": 5,
    "fueraDeNivel": true
   },
   {
    "zh": "座位",
    "zhT": "座位",
    "categoria": "sustantivo",
    "es": "el asiento",
    "nivelLista": 2,
    "fueraDeNivel": false
   }
  ],
  "comprension": [
   {
    "tipo": "detalle",
    "es": "¿Por qué Xiao Lin perdió el primer tren?",
    "opts": [
     "Había mucho tránsito en el camino.",
     "Salió de su casa demasiado tarde.",
     "Se equivocó de estación.",
     "Su amigo lo llamó por teléfono."
    ],
    "why": "El texto dice que salió a las seis, pero «路上堵车» (había mucho tránsito en el camino).",
    "whyNot": [
     "Salió temprano, a las seis de la mañana.",
     "Llegó a la estación correcta; el tren ya había salido.",
     "La llamada ocurre después de perder el tren, no antes."
    ]
   },
   {
    "tipo": "idea",
    "es": "¿Qué pasó al final?",
    "opts": [
     "Llegó cuando la boda ya había empezado.",
     "Llegó a la boda antes que los invitados.",
     "Se volvió a su casa sin ir a la boda.",
     "Esperó a su amigo en la estación."
    ],
    "why": "Último párrafo: «他到的时候，婚礼已经开始了».",
    "whyNot": [
     "El segundo tren también se retrasó, así que llegó tarde.",
     "Sí fue a la boda: buscó asiento y todos lo vieron.",
     "Quien lo esperaba era la boda; no hay nadie en la estación."
    ]
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "路上＿＿，到火车站的时候，火车已经开走了",
     "zhT": "路上＿＿，到火車站的時候，火車已經開走了",
     "resp": "堵车",
     "respT": "堵車"
    },
    {
     "zh": "他很＿＿，马上给朋友打电话",
     "zhT": "他很＿＿，馬上給朋友打電話",
     "resp": "着急",
     "respT": "著急"
    },
    {
     "zh": "在车站旁边的小饭馆吃了一＿＿面",
     "zhT": "在車站旁邊的小飯館吃了一＿＿麵",
     "resp": "碗",
     "respT": "碗"
    },
    {
     "zh": "没想到下一班车也＿＿了一个小时",
     "zhT": "沒想到下一班車也＿＿了一個小時",
     "resp": "晚点",
     "respT": "晚點"
    },
    {
     "zh": "他到的时候，婚礼已经＿＿了",
     "zhT": "他到的時候，婚禮已經＿＿了",
     "resp": "开始",
     "respT": "開始"
    },
    {
     "zh": "他一边＿＿汗，一边悄悄找座位",
     "zhT": "他一邊＿＿汗，一邊悄悄找座位",
     "resp": "擦",
     "respT": "擦"
    }
   ],
   "palabras": [
    "堵车",
    "着急",
    "碗",
    "晚点",
    "开始",
    "擦",
    "护照",
    "机场"
   ],
   "palabrasT": [
    "堵車",
    "著急",
    "碗",
    "晚點",
    "開始",
    "擦",
    "護照",
    "機場"
   ]
  },
  "parecidas": [
   {
    "zh": "别＿＿，婚礼下午才开始，你坐下一班车吧。",
    "zhT": "別＿＿，婚禮下午才開始，你坐下一班車吧。",
    "opts": [
     "担心",
     "关心",
     "小心"
    ],
    "optsT": [
     "擔心",
     "關心",
     "小心"
    ],
    "ok": [
     0
    ],
    "why": "担心 es «preocuparse»; 关心 es «interesarse por alguien, cuidar de él» y 小心 es «tener cuidado». Solo 担心 encaja con «别… (no te preocupes)»."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "他一边擦汗，一边找座位。",
     "zhT": "他一邊擦汗，一邊找座位。",
     "es": "一边…一边… une dos acciones simultáneas: «mientras se secaba el sudor, buscaba asiento»."
    }
   ],
   "colocaciones": [
    {
     "zh": "参加婚礼",
     "zhT": "參加婚禮",
     "es": "asistir a una boda"
    },
    {
     "zh": "松了一口气",
     "zhT": "鬆了一口氣",
     "es": "suspirar aliviado"
    }
   ]
  }
 },
 {
  "id": "rx-h4-encuesta",
  "schema": 2,
  "tipo": "examen",
  "nivel": 4,
  "genero": "expositivo",
  "emoji": "📱",
  "revision": "revisado",
  "titulo": {
   "zh": "你每天用多长时间手机？",
   "zhT": "你每天用多長時間手機？",
   "es": "¿Cuánto tiempo usás el celular por día?"
  },
  "parrafos": [
   {
    "zh": "一所大学最近调查了三百名学生，问他们每天用多长时间手机。",
    "zhT": "一所大學最近調查了三百名學生，問他們每天用多長時間手機。",
    "es": "Una universidad encuestó hace poco a trescientos estudiantes y les preguntó cuánto tiempo usan el celular por día."
   },
   {
    "zh": "结果发现，百分之四十的学生每天用手机超过五个小时，百分之三十五的学生用三到五个小时，其他学生用得比较少。大部分同学用手机聊天、看视频和查资料。",
    "zhT": "結果發現，百分之四十的學生每天用手機超過五個小時，百分之三十五的學生用三到五個小時，其他學生用得比較少。大部分同學用手機聊天、看視頻和查資料。",
    "es": "El resultado: el 40 % de los estudiantes usa el celular más de cinco horas por día, el 35 % lo usa de tres a cinco horas y los demás lo usan relativamente poco. La mayoría usa el celular para chatear, ver videos y buscar información."
   },
   {
    "zh": "调查还发现，晚上十一点以后还在玩手机的学生，第二天上课时更容易觉得累。老师建议大家睡觉前一个小时把手机放在别的房间里。",
    "zhT": "調查還發現，晚上十一點以後還在玩手機的學生，第二天上課時更容易覺得累。老師建議大家睡覺前一個小時把手機放在別的房間裡。",
    "es": "La encuesta también mostró que los estudiantes que siguen pegados al celular después de las once de la noche se sienten más cansados en clase al día siguiente. El docente recomienda dejar el celular en otra habitación una hora antes de dormir."
   }
  ],
  "largo": 146,
  "glosario": [
   {
    "zh": "调查",
    "zhT": "調查",
    "categoria": "verbo / sustantivo",
    "es": "encuestar; la encuesta",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "超过",
    "zhT": "超過",
    "categoria": "verbo",
    "es": "superar, pasar de",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "百分之",
    "zhT": "百分之",
    "categoria": "estructura",
    "es": "por ciento (百分之四十 = 40 %)",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "其他",
    "zhT": "其他",
    "categoria": "pronombre",
    "es": "los demás, otros",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "比较",
    "zhT": "比較",
    "categoria": "adverbio",
    "es": "relativamente, bastante",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "大部分",
    "zhT": "大部分",
    "categoria": "sustantivo",
    "es": "la mayor parte",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "聊天",
    "zhT": "聊天",
    "categoria": "verbo",
    "es": "charlar, chatear",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "查资料",
    "zhT": "查資料",
    "categoria": "expresión",
    "es": "buscar información",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "容易",
    "zhT": "容易",
    "categoria": "adjetivo",
    "es": "fácil; propenso a",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "建议",
    "zhT": "建議",
    "categoria": "verbo",
    "es": "recomendar, sugerir",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "视频",
    "zhT": "視頻",
    "categoria": "sustantivo",
    "es": "el video",
    "nivelLista": 5,
    "fueraDeNivel": true
   }
  ],
  "comprension": [
   {
    "tipo": "detalle",
    "es": "¿Qué porcentaje de los estudiantes usa el celular más de cinco horas por día?",
    "opts": [
     "El 40 %",
     "El 35 %",
     "El 25 %",
     "El 75 %"
    ],
    "why": "Segundo párrafo: «百分之四十的学生每天用手机超过五个小时».",
    "whyNot": [
     "El 35 % es el grupo que lo usa de tres a cinco horas.",
     "El 25 % no aparece en el texto; es lo que queda para «los demás» si se suman los otros dos grupos.",
     "El 75 % sería la suma de los dos primeros grupos (más de tres horas), no solo el de más de cinco."
    ]
   },
   {
    "tipo": "idea",
    "es": "¿Qué recomienda el docente?",
    "opts": [
     "Dejar el celular en otra habitación antes de dormir.",
     "Usar el celular solo para estudiar.",
     "Apagar el celular durante las clases.",
     "Comprarse un celular nuevo."
    ],
    "why": "Última oración: «老师建议大家睡觉前一个小时把手机放在别的房间里» (recomienda dejar el celular en otra habitación una hora antes de dormir).",
    "whyNot": [
     "El texto no habla de limitar el celular a los estudios; solo menciona para qué lo usan.",
     "No se menciona nada sobre las clases, sino sobre la noche antes de dormir.",
     "Ninguna parte del texto sugiere comprar un celular."
    ]
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "一所大学最近＿＿了三百名学生",
     "zhT": "一所大學最近＿＿了三百名學生",
     "resp": "调查",
     "respT": "調查"
    },
    {
     "zh": "百分之四十的学生每天用手机＿＿五个小时",
     "zhT": "百分之四十的學生每天用手機＿＿五個小時",
     "resp": "超过",
     "respT": "超過"
    },
    {
     "zh": "其他学生用得＿＿少",
     "zhT": "其他學生用得＿＿少",
     "resp": "比较",
     "respT": "比較"
    },
    {
     "zh": "大部分同学用手机聊天、看视频和＿＿资料",
     "zhT": "大部分同學用手機聊天、看視頻和＿＿資料",
     "resp": "查",
     "respT": "查"
    },
    {
     "zh": "第二天上课时更容易觉得＿＿",
     "zhT": "第二天上課時更容易覺得＿＿",
     "resp": "累",
     "respT": "累"
    },
    {
     "zh": "老师＿＿大家睡觉前一个小时把手机放在别的房间里",
     "zhT": "老師＿＿大家睡覺前一個小時把手機放在別的房間裡",
     "resp": "建议",
     "respT": "建議"
    }
   ],
   "palabras": [
    "调查",
    "超过",
    "比较",
    "查",
    "累",
    "建议",
    "比赛",
    "照片"
   ],
   "palabrasT": [
    "調查",
    "超過",
    "比較",
    "查",
    "累",
    "建議",
    "比賽",
    "照片"
   ]
  },
  "parecidas": [
   {
    "zh": "百分之四十的学生每天用手机＿＿五个小时。",
    "zhT": "百分之四十的學生每天用手機＿＿五個小時。",
    "opts": [
     "超过",
     "经过",
     "通过"
    ],
    "optsT": [
     "超過",
     "經過",
     "通過"
    ],
    "ok": [
     0
    ],
    "why": "超过 = «pasar de, superar» (una cantidad). 经过 = «pasar por, atravesar» y 通过 = «pasar a través de; por medio de»: no sirven para comparar con una cifra."
   },
   {
    "zh": "老师建议大家睡觉前一个小时把手机放在＿＿房间里。",
    "zhT": "老師建議大家睡覺前一個小時把手機放在＿＿房間裡。",
    "opts": [
     "别的",
     "其他",
     "另外"
    ],
    "optsT": [
     "別的",
     "其他",
     "另外"
    ],
    "ok": [
     0,
     1
    ],
    "why": "别的 y 其他 significan «otro/otros» y ambos funcionan aquí. 另外 es «además, por otra parte» y no se pone delante de «房间»."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "百分之四十",
     "zhT": "百分之四十",
     "es": "Los porcentajes se dicen 百分之 + número: 百分之四十 = 40 %."
    }
   ],
   "colocaciones": [
    {
     "zh": "做调查",
     "zhT": "做調查",
     "es": "hacer una encuesta"
    },
    {
     "zh": "查资料",
     "zhT": "查資料",
     "es": "buscar información"
    }
   ]
  }
 },
 {
  "id": "rx-h4-chunlian",
  "schema": 2,
  "tipo": "estudio",
  "nivel": 4,
  "genero": "cultural",
  "emoji": "🧧",
  "revision": "revisado",
  "titulo": {
   "zh": "贴春联",
   "zhT": "貼春聯",
   "es": "Pegar los pareados de Año Nuevo Chino"
  },
  "parrafos": [
   {
    "zh": "春节前，中国的家家户户都会在门口贴红色的春联。春联是两句字数相同、意思相配的话，写在红纸上，左右各一句。",
    "zhT": "春節前，中國的家家戶戶都會在門口貼紅色的春聯。春聯是兩句字數相同、意思相配的話，寫在紅紙上，左右各一句。",
    "es": "Antes del Año Nuevo Chino (la Fiesta de la Primavera), todas las casas de China pegan en la puerta pareados rojos. Son dos frases con el mismo número de caracteres y de sentido complementario, escritas en papel rojo, una a cada lado."
   },
   {
    "zh": "按传统习惯，站在门外看，上联贴在右边，下联贴在左边，门上面还会贴一张短短的横批。春联里常常有“平安”“幸福”“健康”这样的好词，人们希望新的一年一切顺利。",
    "zhT": "按傳統習慣，站在門外看，上聯貼在右邊，下聯貼在左邊，門上面還會貼一張短短的橫批。春聯裡常常有“平安”“幸福”“健康”這樣的好詞，人們希望新的一年一切順利。",
    "es": "Según la costumbre tradicional, mirando la puerta desde afuera, el primer verso (上联) se pega a la derecha y el segundo (下联) a la izquierda; arriba de la puerta se suele pegar además una tira corta, el 横批. Los pareados llevan a menudo palabras auspiciosas como «paz», «felicidad» y «salud»: la gente desea que todo salga bien en el año nuevo."
   },
   {
    "zh": "有的家庭自己用毛笔写春联，有的去市场买现成的。不管是写的还是买的，贴上春联以后，屋子里就有了过年的气氛。",
    "zhT": "有的家庭自己用毛筆寫春聯，有的去市場買現成的。不管是寫的還是買的，貼上春聯以後，屋子裡就有了過年的氣氛。",
    "es": "Algunas familias escriben los pareados con pincel; otras los compran ya hechos en el mercado. Sean escritos o comprados, una vez pegados ya se respira el clima de Año Nuevo."
   }
  ],
  "dentroDeNivel": [
   "都会"
  ],
  "largo": 157,
  "glosario": [
   {
    "zh": "春联",
    "zhT": "春聯",
    "categoria": "sustantivo",
    "es": "pareado de Año Nuevo Chino",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "家家户户",
    "zhT": "家家戶戶",
    "categoria": "expresión",
    "es": "todas las familias, cada casa",
    "nivelLista": 8,
    "fueraDeNivel": true
   },
   {
    "zh": "相配",
    "zhT": "相配",
    "categoria": "verbo",
    "es": "combinar, hacer juego",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "上联",
    "zhT": "上聯",
    "categoria": "sustantivo",
    "es": "primer verso del pareado",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "下联",
    "zhT": "下聯",
    "categoria": "sustantivo",
    "es": "segundo verso del pareado",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "横批",
    "zhT": "橫批",
    "categoria": "sustantivo",
    "es": "tira horizontal sobre la puerta",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "平安",
    "zhT": "平安",
    "categoria": "adjetivo",
    "es": "en paz, a salvo",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "顺利",
    "zhT": "順利",
    "categoria": "adjetivo",
    "es": "sin contratiempos",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "毛笔",
    "zhT": "毛筆",
    "categoria": "sustantivo",
    "es": "pincel de escritura",
    "nivelLista": 5,
    "fueraDeNivel": true
   },
   {
    "zh": "现成",
    "zhT": "現成",
    "categoria": "adjetivo",
    "es": "ya hecho, listo para usar",
    "nivelLista": 9,
    "fueraDeNivel": true
   },
   {
    "zh": "气氛",
    "zhT": "氣氛",
    "categoria": "sustantivo",
    "es": "el clima, la atmósfera",
    "nivelLista": 6,
    "fueraDeNivel": true
   }
  ],
  "comprension": [
   {
    "tipo": "detalle",
    "es": "Según el texto, mirando la puerta desde afuera, ¿dónde se pega el primer verso (上联)?",
    "opts": [
     "A la derecha de la puerta.",
     "A la izquierda de la puerta.",
     "Encima de la puerta.",
     "Dentro de la casa."
    ],
    "why": "Segundo párrafo: «上联贴在右边».",
    "whyNot": [
     "A la izquierda va el segundo verso (下联).",
     "Encima de la puerta se pega la tira corta, el 横批.",
     "El texto habla de la puerta de entrada, no del interior."
    ]
   },
   {
    "tipo": "vf",
    "es": "Todas las familias escriben ellas mismas los pareados con pincel.",
    "vf": false,
    "why": "Falso: «有的家庭自己用毛笔写…，有的去市场买现成的». Algunas los escriben y otras los compran."
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "上联贴在＿＿边",
     "zhT": "上聯貼在＿＿邊",
     "resp": "右",
     "respT": "右"
    },
    {
     "zh": "门上面还会贴一张短短的＿＿",
     "zhT": "門上面還會貼一張短短的＿＿",
     "resp": "横批",
     "respT": "橫批"
    },
    {
     "zh": "人们希望新的一年一切＿＿",
     "zhT": "人們希望新的一年一切＿＿",
     "resp": "顺利",
     "respT": "順利"
    },
    {
     "zh": "有的家庭自己用毛笔＿＿春联",
     "zhT": "有的家庭自己用毛筆＿＿春聯",
     "resp": "写",
     "respT": "寫"
    },
    {
     "zh": "有的去市场买＿＿的",
     "zhT": "有的去市場買＿＿的",
     "resp": "现成",
     "respT": "現成"
    },
    {
     "zh": "屋子里就有了过年的＿＿",
     "zhT": "屋子裡就有了過年的＿＿",
     "resp": "气氛",
     "respT": "氣氛"
    }
   ],
   "palabras": [
    "右",
    "横批",
    "顺利",
    "写",
    "现成",
    "气氛",
    "头发",
    "医院"
   ],
   "palabrasT": [
    "右",
    "橫批",
    "順利",
    "寫",
    "現成",
    "氣氛",
    "頭髮",
    "醫院"
   ]
  },
  "parecidas": [
   {
    "zh": "人们＿＿新的一年一切顺利。",
    "zhT": "人們＿＿新的一年一切順利。",
    "opts": [
     "希望",
     "愿望",
     "失望"
    ],
    "optsT": [
     "希望",
     "願望",
     "失望"
    ],
    "ok": [
     0
    ],
    "why": "希望 es el verbo «esperar, desear que». 愿望 es el sustantivo «deseo» (no lleva complemento así) y 失望 significa «decepcionarse»."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "家家户户",
     "zhT": "家家戶戶",
     "es": "Duplicación de 家 y 户: «cada casa, todas las familias». Sirve para decir «todo el mundo»."
    }
   ],
   "colocaciones": [
    {
     "zh": "贴春联",
     "zhT": "貼春聯",
     "es": "pegar los pareados de Año Nuevo Chino"
    },
    {
     "zh": "过年的气氛",
     "zhT": "過年的氣氛",
     "es": "el clima de Año Nuevo"
    }
   ]
  }
 },
 {
  "id": "rx-h4-casa",
  "schema": 2,
  "tipo": "examen",
  "nivel": 4,
  "genero": "cotidiano",
  "emoji": "🏠",
  "revision": "revisado",
  "titulo": {
   "zh": "找房子",
   "zhT": "找房子",
   "es": "Buscar casa"
  },
  "parrafos": [
   {
    "zh": "我下个月要搬家，所以最近一直在找房子。上周末我看了两个地方。",
    "zhT": "我下個月要搬家，所以最近一直在找房子。上週末我看了兩個地方。",
    "es": "El mes que viene me mudo, así que últimamente estoy buscando casa. El fin de semana pasado fui a ver dos lugares."
   },
   {
    "zh": "第一个离公司很近，走路只要十分钟，不过房间有点儿小，一个月一千八。第二个在郊区，房间大一些，一个月只要一千二，可是坐地铁要一个小时。",
    "zhT": "第一個離公司很近，走路只要十分鐘，不過房間有點兒小，一個月一千八。第二個在郊區，房間大一些，一個月只要一千二，可是坐地鐵要一個小時。",
    "es": "El primero queda muy cerca de la oficina, a solo diez minutos a pie, pero la habitación es un poco chica y cuesta 1.800 por mes. El segundo está en las afueras, la habitación es algo más grande y cuesta solo 1.200 por mes, pero en subte se tarda una hora."
   },
   {
    "zh": "我想了很久，最后选了第二个，因为我想省点儿钱，而且可以在地铁上看书，时间也不算浪费。",
    "zhT": "我想了很久，最後選了第二個，因為我想省點兒錢，而且可以在地鐵上看書，時間也不算浪費。",
    "es": "Lo pensé mucho y al final elegí el segundo, porque quiero ahorrar un poco y, además, puedo leer en el subte, así que el tiempo tampoco se desperdicia."
   }
  ],
  "dentroDeNivel": [
   "不算"
  ],
  "largo": 122,
  "glosario": [
   {
    "zh": "搬家",
    "zhT": "搬家",
    "categoria": "verbo",
    "es": "mudarse",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "一直",
    "zhT": "一直",
    "categoria": "adverbio",
    "es": "todo el tiempo, sin parar",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "郊区",
    "zhT": "郊區",
    "categoria": "sustantivo",
    "es": "las afueras",
    "nivelLista": 5,
    "fueraDeNivel": true
   },
   {
    "zh": "地铁",
    "zhT": "地鐵",
    "categoria": "sustantivo",
    "es": "el subte, el metro",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "不过",
    "zhT": "不過",
    "categoria": "conjunción",
    "es": "pero, sin embargo",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "房间",
    "zhT": "房間",
    "categoria": "sustantivo",
    "es": "la habitación",
    "nivelLista": 1,
    "fueraDeNivel": false
   },
   {
    "zh": "省",
    "zhT": "省",
    "categoria": "verbo",
    "es": "ahorrar",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "而且",
    "zhT": "而且",
    "categoria": "conjunción",
    "es": "además, y también",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "浪费",
    "zhT": "浪費",
    "categoria": "verbo",
    "es": "desperdiciar",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "算",
    "zhT": "算",
    "categoria": "verbo",
    "es": "contar como, considerarse",
    "nivelLista": 2,
    "fueraDeNivel": false
   }
  ],
  "comprension": [
   {
    "tipo": "detalle",
    "es": "¿Cuánto cuesta por mes el lugar que queda cerca de la oficina?",
    "opts": [
     "1.800",
     "1.200",
     "2.000",
     "1.000"
    ],
    "why": "Segundo párrafo: «第一个离公司很近…一个月一千八».",
    "whyNot": [
     "1.200 es el precio del segundo lugar, el de las afueras.",
     "2.000 no aparece en el texto.",
     "1.000 no aparece en el texto."
    ]
   },
   {
    "tipo": "idea",
    "es": "¿Por qué elige el segundo lugar?",
    "opts": [
     "Quiere ahorrar y puede leer en el viaje.",
     "Le queda más cerca de la oficina.",
     "La habitación es más pequeña.",
     "Allí vive un amigo suyo."
    ],
    "why": "Último párrafo: «我想省点儿钱，而且可以在地铁上看书».",
    "whyNot": [
     "La oficina queda cerca del primero; el segundo queda a una hora en subte.",
     "La habitación pequeña es del primer lugar, y no es una ventaja.",
     "El texto no menciona a ningún amigo."
    ]
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "我下个月要＿＿，所以最近一直在找房子",
     "zhT": "我下個月要＿＿，所以最近一直在找房子",
     "resp": "搬家",
     "respT": "搬家"
    },
    {
     "zh": "第一个离公司很＿＿",
     "zhT": "第一個離公司很＿＿",
     "resp": "近",
     "respT": "近"
    },
    {
     "zh": "走路只要十分钟，不过房间有点儿＿＿",
     "zhT": "走路只要十分鐘，不過房間有點兒＿＿",
     "resp": "小",
     "respT": "小"
    },
    {
     "zh": "第二个在＿＿，房间大一些",
     "zhT": "第二個在＿＿，房間大一些",
     "resp": "郊区",
     "respT": "郊區"
    },
    {
     "zh": "我想了很久，最后＿＿了第二个",
     "zhT": "我想了很久，最後＿＿了第二個",
     "resp": "选",
     "respT": "選"
    },
    {
     "zh": "因为我想＿＿点儿钱",
     "zhT": "因為我想＿＿點兒錢",
     "resp": "省",
     "respT": "省"
    }
   ],
   "palabras": [
    "搬家",
    "近",
    "小",
    "郊区",
    "选",
    "省",
    "热闹",
    "周围"
   ],
   "palabrasT": [
    "搬家",
    "近",
    "小",
    "郊區",
    "選",
    "省",
    "熱鬧",
    "周圍"
   ]
  },
  "parecidas": [
   {
    "zh": "因为我想＿＿点儿钱。",
    "zhT": "因為我想＿＿點兒錢。",
    "opts": [
     "省",
     "花",
     "浪费"
    ],
    "optsT": [
     "省",
     "花",
     "浪費"
    ],
    "ok": [
     0
    ],
    "why": "省 = «ahorrar». 花 = «gastar» y 浪费 = «desperdiciar»: ambas van en contra de «因为我想… (porque quiero…)», que da la razón de elegir lo más barato."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "房间有点儿小 / 房间大一些",
     "zhT": "房間有點兒小 / 房間大一些",
     "es": "有点儿 + adjetivo expresa un matiz poco deseado («un poco chico»). Adjetivo + 一些 compara: «algo más grande»."
    }
   ],
   "colocaciones": [
    {
     "zh": "搬家",
     "zhT": "搬家",
     "es": "mudarse"
    },
    {
     "zh": "省钱",
     "zhT": "省錢",
     "es": "ahorrar dinero"
    }
   ]
  }
 },
 {
  "id": "rx-h4-jiaozi",
  "schema": 2,
  "tipo": "examen",
  "nivel": 4,
  "genero": "cultural",
  "emoji": "🥟",
  "revision": "revisado",
  "titulo": {
   "zh": "过年包饺子",
   "zhT": "過年包餃子",
   "es": "Armar dumplings en Año Nuevo"
  },
  "parrafos": [
   {
    "zh": "春节是中国最热闹的节日。在我们家，大年三十的晚上，全家人一起包饺子，这是我们家好多年的传统。",
    "zhT": "春節是中國最熱鬧的節日。在我們家，大年三十的晚上，全家人一起包餃子，這是我們家好多年的傳統。",
    "es": "El Año Nuevo Chino (la Fiesta de la Primavera) es la fiesta más animada de China. En mi casa, la noche de la víspera de Año Nuevo, toda la familia se junta a armar dumplings: es una tradición de hace muchísimos años."
   },
   {
    "zh": "奶奶准备好面和菜，爸爸妈妈负责包，我和妹妹也来帮忙。我们包得不太好看，但是大家都很开心。奶奶还会在其中一个饺子里放一块糖，谁吃到了，新的一年就会很顺利。",
    "zhT": "奶奶準備好麵和菜，爸爸媽媽負責包，我和妹妹也來幫忙。我們包得不太好看，但是大家都很開心。奶奶還會在其中一個餃子裡放一塊糖，誰吃到了，新的一年就會很順利。",
    "es": "Mi abuela prepara la masa y las verduras, mis papás se encargan de armarlos y mi hermanita y yo damos una mano. No nos quedan muy lindos, pero la pasamos bárbaro. Mi abuela además pone un caramelo en uno de los dumplings: al que le toca, le va a ir bien todo el año."
   },
   {
    "zh": "吃完饺子，我们一边看电视，一边等着十二点放鞭炮。那时候，外面特别热闹，家人团圆，互相说着祝福的话。我觉得，这就是春节最好的样子。",
    "zhT": "吃完餃子，我們一邊看電視，一邊等著十二點放鞭炮。那時候，外面特別熱鬧，家人團圓，互相說著祝福的話。我覺得，這就是春節最好的樣子。",
    "es": "Después de comer, miramos tele mientras esperamos las doce para tirar petardos. A esa hora afuera hay muchísimo bullicio; la familia está reunida y nos deseamos lo mejor. Para mí, así es el Año Nuevo en su mejor versión."
   }
  ],
  "fueraDeNivelDeclarado": [
   "大年三十"
  ],
  "largo": 164,
  "glosario": [
   {
    "zh": "顺利",
    "zhT": "順利",
    "categoria": "adjetivo",
    "es": "sin contratiempos, que sale bien",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "热闹",
    "zhT": "熱鬧",
    "categoria": "adjetivo",
    "es": "animado, con mucho bullicio",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "大年三十",
    "zhT": "大年三十",
    "categoria": "expresión",
    "es": "la víspera de Año Nuevo Chino (último día del año lunar)",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "包",
    "zhT": "包",
    "categoria": "verbo",
    "es": "envolver, armar (un dumpling)",
    "nivelLista": 1,
    "fueraDeNivel": false
   },
   {
    "zh": "饺子",
    "zhT": "餃子",
    "categoria": "sustantivo",
    "es": "dumpling; empanadilla china",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "传统",
    "zhT": "傳統",
    "categoria": "sustantivo",
    "es": "la tradición",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "准备",
    "zhT": "準備",
    "categoria": "verbo",
    "es": "preparar",
    "nivelLista": 1,
    "fueraDeNivel": false
   },
   {
    "zh": "负责",
    "zhT": "負責",
    "categoria": "verbo",
    "es": "encargarse de",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "一边…一边…",
    "zhT": "一邊…一邊…",
    "categoria": "estructura",
    "es": "mientras…, a la vez que…",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "鞭炮",
    "zhT": "鞭炮",
    "categoria": "sustantivo",
    "es": "petardo",
    "nivelLista": 7,
    "fueraDeNivel": true
   },
   {
    "zh": "团圆",
    "zhT": "團圓",
    "categoria": "verbo",
    "es": "reunirse la familia",
    "nivelLista": 9,
    "fueraDeNivel": true
   },
   {
    "zh": "祝福",
    "zhT": "祝福",
    "categoria": "sustantivo / verbo",
    "es": "buenos deseos; desear lo mejor",
    "nivelLista": 4,
    "fueraDeNivel": false
   }
  ],
  "comprension": [
   {
    "tipo": "detalle",
    "es": "¿Quiénes se encargan de armar los dumplings?",
    "opts": [
     "Los papás.",
     "La abuela.",
     "Los chicos solos.",
     "Los vecinos."
    ],
    "why": "Segundo párrafo: «爸爸妈妈负责包» (los papás se encargan de armarlos).",
    "whyNot": [
     "La abuela prepara la masa y las verduras, pero no los arma.",
     "Los chicos solo dan una mano («也来帮忙»).",
     "Los vecinos no aparecen en el texto."
    ]
   },
   {
    "tipo": "idea",
    "es": "¿Qué quiere decir el narrador en la última oración?",
    "opts": [
     "Que esa escena —la familia junta, el bullicio, los buenos deseos— es lo mejor del Año Nuevo.",
     "Que lo único que importa son los petardos.",
     "Que prefiere comer afuera esa noche.",
     "Que los dumplings le quedan perfectos."
    ],
    "why": "Última oración: «我觉得，这就是春节最好的样子» («esto» es la escena de las líneas anteriores: la familia junta, el bullicio y los buenos deseos).",
    "whyNot": [
     "Los petardos son solo una parte de la noche: el narrador no dice que sean lo único que importa, valora la escena completa.",
     "Todo ocurre en su casa; nunca habla de salir a comer.",
     "Dice que no les quedan muy lindos."
    ]
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "春节是中国最热闹的＿＿",
     "zhT": "春節是中國最熱鬧的＿＿",
     "resp": "节日",
     "respT": "節日"
    },
    {
     "zh": "全家人一起＿＿饺子",
     "zhT": "全家人一起＿＿餃子",
     "resp": "包",
     "respT": "包"
    },
    {
     "zh": "奶奶＿＿好面和菜",
     "zhT": "奶奶＿＿好麵和菜",
     "resp": "准备",
     "respT": "準備"
    },
    {
     "zh": "爸爸妈妈＿＿包",
     "zhT": "爸爸媽媽＿＿包",
     "resp": "负责",
     "respT": "負責"
    },
    {
     "zh": "但是大家都很＿＿",
     "zhT": "但是大家都很＿＿",
     "resp": "开心",
     "respT": "開心"
    },
    {
     "zh": "那时候，外面特别＿＿",
     "zhT": "那時候，外面特別＿＿",
     "resp": "热闹",
     "respT": "熱鬧"
    }
   ],
   "palabras": [
    "节日",
    "包",
    "准备",
    "负责",
    "开心",
    "热闹",
    "节目",
    "礼物"
   ],
   "palabrasT": [
    "節日",
    "包",
    "準備",
    "負責",
    "開心",
    "熱鬧",
    "節目",
    "禮物"
   ]
  },
  "parecidas": [
   {
    "zh": "在中国，过年吃饺子是很多家庭的＿＿。",
    "zhT": "在中國，過年吃餃子是很多家庭的＿＿。",
    "opts": [
     "习惯",
     "传统",
     "风格"
    ],
    "optsT": [
     "習慣",
     "傳統",
     "風格"
    ],
    "ok": [
     0,
     1
    ],
    "why": "习惯 es «costumbre, hábito» y 传统 es «tradición»: las dos sirven para algo que muchas familias hacen cada año. 风格 es «estilo» (de una obra o de una persona) y no se dice de lo que hace una familia en una fiesta.",
    "delTexto": false
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "谁吃到了，新的一年就会很顺利。",
     "zhT": "誰吃到了，新的一年就會很順利。",
     "es": "谁…就…: acá 谁 no pregunta «¿quién?»; significa «el que…, ese…»."
    }
   ],
   "colocaciones": [
    {
     "zh": "包饺子",
     "zhT": "包餃子",
     "es": "armar dumplings (envolverlos)"
    },
    {
     "zh": "放鞭炮",
     "zhT": "放鞭炮",
     "es": "tirar petardos"
    }
   ]
  }
 },
 {
  "id": "rx-h4-beca",
  "schema": 2,
  "tipo": "examen",
  "nivel": 4,
  "genero": "narración",
  "emoji": "🎓",
  "revision": "pendiente",
  "titulo": {
   "zh": "申请奖学金",
   "zhT": "申請獎學金",
   "es": "La beca"
  },
  "parrafos": [
   {
    "zh": "小王是大学二年级的学生。上个月，学校发了通知，说成绩优秀的学生可以申请奖学金。他的成绩不错，可是他觉得自己不一定能拿到，所以一直没有报名。",
    "zhT": "小王是大學二年級的學生。上個月，學校發了通知，說成績優秀的學生可以申請獎學金。他的成績不錯，可是他覺得自己不一定能拿到，所以一直沒有報名。",
    "es": "Xiao Wang está en segundo año de la universidad. El mes pasado, la universidad publicó un aviso: los alumnos con notas sobresalientes podían postularse para una beca. Sus notas eran buenas, pero pensaba que no necesariamente la iba a conseguir, así que no se anotaba."
   },
   {
    "zh": "他的老师知道以后，对他说：“机会不是等来的。你平时那么努力，为什么不试一试呢？”小王听了老师的话，第二天就交了申请表。",
    "zhT": "他的老師知道以後，對他說：“機會不是等來的。你平時那麼努力，為什麼不試一試呢？”小王聽了老師的話，第二天就交了申請表。",
    "es": "Cuando su profesor se enteró, le dijo: «Las oportunidades no llegan solas esperando. Vos siempre te esforzás tanto, ¿por qué no probás?». Xiao Wang le hizo caso y al día siguiente entregó el formulario."
   },
   {
    "zh": "两个星期以后，他收到了学校的通知书。打开一看，他激动得说不出话来：他真的拿到了奖学金！他马上给妈妈打电话，妈妈笑着说：“你看，不试怎么知道呢？”",
    "zhT": "兩個星期以後，他收到了學校的通知書。打開一看，他激動得說不出話來：他真的拿到了獎學金！他馬上給媽媽打電話，媽媽笑著說：“你看，不試怎麼知道呢？”",
    "es": "Dos semanas después, recibió una carta de la universidad. La abrió y, de la emoción, no le salían las palabras: ¡de verdad había conseguido la beca! Enseguida llamó a su mamá, que le dijo riendo: «¿Viste? Si no probás, ¿cómo vas a saber?»."
   }
  ],
  "nombres": [
   {
    "zh": "小王",
    "zhT": "小王"
   }
  ],
  "largo": 173,
  "glosario": [
   {
    "zh": "通知",
    "zhT": "通知",
    "categoria": "sustantivo",
    "es": "el aviso",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "优秀",
    "zhT": "優秀",
    "categoria": "adjetivo",
    "es": "sobresaliente, excelente",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "申请",
    "zhT": "申請",
    "categoria": "verbo",
    "es": "postularse, solicitar",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "奖学金",
    "zhT": "獎學金",
    "categoria": "sustantivo",
    "es": "la beca",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "不一定",
    "zhT": "不一定",
    "categoria": "expresión",
    "es": "no necesariamente",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "报名",
    "zhT": "報名",
    "categoria": "verbo",
    "es": "anotarse, inscribirse",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "机会",
    "zhT": "機會",
    "categoria": "sustantivo",
    "es": "la oportunidad",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "平时",
    "zhT": "平時",
    "categoria": "sustantivo",
    "es": "normalmente, en general",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "申请表",
    "zhT": "申請表",
    "categoria": "sustantivo",
    "es": "el formulario de solicitud",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "通知书",
    "zhT": "通知書",
    "categoria": "sustantivo",
    "es": "la carta de notificación",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "激动",
    "zhT": "激動",
    "categoria": "adjetivo",
    "es": "emocionado",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "说不出话来",
    "zhT": "說不出話來",
    "categoria": "expresión",
    "es": "no poder hablar (de la emoción)",
    "nivelLista": null,
    "fueraDeNivel": false
   }
  ],
  "comprension": [
   {
    "tipo": "detalle",
    "es": "¿Por qué Xiao Wang no se anotaba al principio?",
    "opts": [
     "Creía que no iba a conseguir la beca.",
     "Sus notas no alcanzaban para postularse.",
     "No sabía que la universidad daba becas.",
     "Su mamá no quería que se postulara."
    ],
    "why": "El texto dice: «他觉得自己不一定能拿到，所以一直没有报名» (pensaba que no necesariamente la iba a conseguir, así que no se anotaba).",
    "whyNot": [
     "El texto dice lo contrario: «他的成绩不错» (sus notas eran buenas).",
     "Sí lo sabía: la universidad había publicado un aviso.",
     "La mamá aparece recién al final y se alegra por él; no se opone."
    ]
   },
   {
    "tipo": "idea",
    "es": "¿Qué idea transmite la historia?",
    "opts": [
     "Hay que intentarlo aunque uno no esté seguro.",
     "Las becas son solo para los mejores de la clase.",
     "Conviene esperar a que el profesor lo anote a uno.",
     "Es mejor no contarle a la familia hasta tener el resultado."
    ],
    "why": "El profesor dice «机会不是等来的» y la mamá, al final, «不试怎么知道呢».",
    "whyNot": [
     "El texto no compara a Xiao Wang con los demás: dice que podían postularse los alumnos con buenas notas.",
     "Es lo contrario: el profesor le dice que las oportunidades no llegan esperando.",
     "Llama a su mamá enseguida, y ella ya sabía que se había postulado."
    ]
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "说成绩＿＿的学生可以申请奖学金",
     "zhT": "說成績＿＿的學生可以申請獎學金",
     "resp": "优秀",
     "respT": "優秀"
    },
    {
     "zh": "所以一直没有＿＿",
     "zhT": "所以一直沒有＿＿",
     "resp": "报名",
     "respT": "報名"
    },
    {
     "zh": "你平时那么＿＿",
     "zhT": "你平時那麼＿＿",
     "resp": "努力",
     "respT": "努力"
    },
    {
     "zh": "第二天就交了＿＿",
     "zhT": "第二天就交了＿＿",
     "resp": "申请表",
     "respT": "申請表"
    },
    {
     "zh": "他收到了学校的＿＿",
     "zhT": "他收到了學校的＿＿",
     "resp": "通知书",
     "respT": "通知書"
    },
    {
     "zh": "他＿＿得说不出话来",
     "zhT": "他＿＿得說不出話來",
     "resp": "激动",
     "respT": "激動"
    }
   ],
   "palabras": [
    "优秀",
    "报名",
    "努力",
    "申请表",
    "通知书",
    "激动",
    "失望",
    "毕业"
   ],
   "palabrasT": [
    "優秀",
    "報名",
    "努力",
    "申請表",
    "通知書",
    "激動",
    "失望",
    "畢業"
   ]
  },
  "parecidas": [
   {
    "zh": "成绩＿＿的学生可以申请奖学金。",
    "zhT": "成績＿＿的學生可以申請獎學金。",
    "opts": [
     "优秀",
     "优点",
     "优美"
    ],
    "optsT": [
     "優秀",
     "優點",
     "優美"
    ],
    "ok": [
     0
    ],
    "why": "优秀 es un adjetivo para personas y resultados («sobresaliente»); 优点 es un sustantivo («una virtud, un punto fuerte») y 优美 se usa para la belleza (un paisaje, una música). Solo 优秀 califica las notas."
   },
   {
    "zh": "两个星期以后，他＿＿了学校的通知书。",
    "zhT": "兩個星期以後，他＿＿了學校的通知書。",
    "opts": [
     "收到",
     "受到",
     "接受"
    ],
    "optsT": [
     "收到",
     "受到",
     "接受"
    ],
    "ok": [
     0
    ],
    "why": "收到 es «recibir» algo que llega (una carta, un mensaje); 受到 va con cosas abstractas (受到欢迎, 受到影响) y 接受 es «aceptar» algo que se ofrece. Una carta se 收到."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "他激动得说不出话来。",
     "zhT": "他激動得說不出話來。",
     "es": "Adjetivo + 得 + resultado: el 得 dice hasta qué punto: «estaba tan emocionado que no le salían las palabras»."
    }
   ],
   "colocaciones": [
    {
     "zh": "申请奖学金",
     "zhT": "申請獎學金",
     "es": "postularse para una beca"
    },
    {
     "zh": "交申请表",
     "zhT": "交申請表",
     "es": "entregar el formulario"
    }
   ]
  }
 },
 {
  "id": "rx-h4-errores",
  "schema": 2,
  "tipo": "examen",
  "nivel": 4,
  "genero": "cotidiano",
  "emoji": "📝",
  "revision": "pendiente",
  "titulo": {
   "zh": "错题本",
   "zhT": "錯題本",
   "es": "El cuaderno de errores"
  },
  "parrafos": [
   {
    "zh": "小明很聪明，可是做题的时候常常很粗心。上次数学考试，他明明会做，却把好几个答案写错了，只考了七十分。",
    "zhT": "小明很聰明，可是做題的時候常常很粗心。上次數學考試，他明明會做，卻把好幾個答案寫錯了，只考了七十分。",
    "es": "Xiao Ming es muy inteligente, pero cuando resuelve ejercicios suele ser descuidado. En el último examen de matemática, aunque sabía resolverlo, escribió mal varias respuestas y solo sacó setenta puntos."
   },
   {
    "zh": "张老师没有批评他，而是给了他一个小本子，让他把每次写错的题抄在本子上，再写清楚错在哪里，怎么改正。",
    "zhT": "張老師沒有批評他，而是給了他一個小本子，讓他把每次寫錯的題抄在本子上，再寫清楚錯在哪裡，怎麼改正。",
    "es": "El maestro Zhang no lo retó, sino que le dio un cuadernito y le pidió que copiara en él cada ejercicio que hacía mal, y que escribiera con claridad dónde estaba el error y cómo corregirlo."
   },
   {
    "zh": "一开始，小明觉得这样太麻烦了。可是一个学期下来，本子上的错题越来越少。期末考试的时候，他考了九十五分。张老师在全班同学面前表扬了他，小明高兴极了。",
    "zhT": "一開始，小明覺得這樣太麻煩了。可是一個學期下來，本子上的錯題越來越少。期末考試的時候，他考了九十五分。張老師在全班同學面前表揚了他，小明高興極了。",
    "es": "Al principio, a Xiao Ming le pareció demasiado engorroso. Pero, a lo largo del cuatrimestre, cada vez había menos errores en el cuaderno. En el examen final sacó noventa y cinco. El maestro Zhang lo felicitó delante de todo el grado y Xiao Ming se puso contentísimo."
   }
  ],
  "nombres": [
   {
    "zh": "小明",
    "zhT": "小明"
   },
   {
    "zh": "张老师",
    "zhT": "張老師"
   }
  ],
  "largo": 153,
  "glosario": [
   {
    "zh": "聪明",
    "zhT": "聰明",
    "categoria": "adjetivo",
    "es": "inteligente",
    "nivelLista": 5,
    "fueraDeNivel": true
   },
   {
    "zh": "粗心",
    "zhT": "粗心",
    "categoria": "adjetivo",
    "es": "descuidado, distraído",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "明明",
    "zhT": "明明",
    "categoria": "adverbio",
    "es": "a todas luces, aunque claramente",
    "nivelLista": 5,
    "fueraDeNivel": true
   },
   {
    "zh": "却",
    "zhT": "卻",
    "categoria": "adverbio",
    "es": "sin embargo",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "答案",
    "zhT": "答案",
    "categoria": "sustantivo",
    "es": "la respuesta",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "批评",
    "zhT": "批評",
    "categoria": "verbo",
    "es": "criticar, retar",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "没有…而是…",
    "zhT": "沒有…而是…",
    "categoria": "estructura",
    "es": "no…, sino…",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "本子",
    "zhT": "本子",
    "categoria": "sustantivo",
    "es": "el cuaderno",
    "nivelLista": 1,
    "fueraDeNivel": false
   },
   {
    "zh": "抄",
    "zhT": "抄",
    "categoria": "verbo",
    "es": "copiar (a mano)",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "改正",
    "zhT": "改正",
    "categoria": "verbo",
    "es": "corregir",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "期末考试",
    "zhT": "期末考試",
    "categoria": "sustantivo",
    "es": "el examen final",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "表扬",
    "zhT": "表揚",
    "categoria": "verbo",
    "es": "elogiar, felicitar en público",
    "nivelLista": 4,
    "fueraDeNivel": false
   }
  ],
  "comprension": [
   {
    "tipo": "detalle",
    "es": "¿Qué hizo el maestro Zhang después del examen de matemática?",
    "opts": [
     "Le dio un cuaderno para anotar sus errores.",
     "Lo retó delante de todos sus compañeros.",
     "Le pidió que repitiera el examen de matemática.",
     "Llamó a sus padres para contarles la nota."
    ],
    "why": "El texto dice: «张老师没有批评他，而是给了他一个小本子».",
    "whyNot": [
     "Es lo contrario: «没有批评他» (no lo retó). Delante de todos lo felicita al final.",
     "El texto no habla de repetir el examen: le pide copiar los ejercicios que hizo mal.",
     "Los padres no aparecen en el texto."
    ]
   },
   {
    "tipo": "inferencia",
    "es": "¿Por qué mejoró la nota de Xiao Ming?",
    "opts": [
     "Porque anotaba y corregía sus errores.",
     "Porque el maestro le tomó exámenes más fáciles.",
     "Porque estudió más horas que sus compañeros.",
     "Porque copiaba las respuestas de otro alumno."
    ],
    "why": "Copiaba cada error y escribía «错在哪里，怎么改正»; por eso «本子上的错题越来越少».",
    "whyNot": [
     "El texto no dice que los exámenes cambiaran.",
     "El texto no habla de cuántas horas estudiaba.",
     "Copiaba sus propios ejercicios en el cuaderno, no respuestas de otros."
    ]
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "做题的时候常常很＿＿",
     "zhT": "做題的時候常常很＿＿",
     "resp": "粗心",
     "respT": "粗心"
    },
    {
     "zh": "却把好几个＿＿写错了",
     "zhT": "卻把好幾個＿＿寫錯了",
     "resp": "答案",
     "respT": "答案"
    },
    {
     "zh": "张老师没有＿＿他",
     "zhT": "張老師沒有＿＿他",
     "resp": "批评",
     "respT": "批評"
    },
    {
     "zh": "让他把每次写错的题＿＿在本子上",
     "zhT": "讓他把每次寫錯的題＿＿在本子上",
     "resp": "抄",
     "respT": "抄"
    },
    {
     "zh": "怎么＿＿",
     "zhT": "怎麼＿＿",
     "resp": "改正",
     "respT": "改正"
    },
    {
     "zh": "张老师在全班同学面前＿＿了他",
     "zhT": "張老師在全班同學面前＿＿了他",
     "resp": "表扬",
     "respT": "表揚"
    }
   ],
   "palabras": [
    "粗心",
    "答案",
    "批评",
    "抄",
    "改正",
    "表扬",
    "认真",
    "帮助"
   ],
   "palabrasT": [
    "粗心",
    "答案",
    "批評",
    "抄",
    "改正",
    "表揚",
    "認真",
    "幫助"
   ]
  },
  "parecidas": [
   {
    "zh": "张老师没有批评他，＿＿给了他一个小本子。",
    "zhT": "張老師沒有批評他，＿＿給了他一個小本子。",
    "opts": [
     "而是",
     "或者",
     "还是"
    ],
    "optsT": [
     "而是",
     "或者",
     "還是"
    ],
    "ok": [
     0
    ],
    "why": "没有…而是… es «no…, sino…»: niega una cosa y dice la que sí pasó. 或者 es «o» en afirmaciones y 还是 es «o» en preguntas; ninguna de las dos corrige lo anterior."
   },
   {
    "zh": "他明明会做，＿＿把好几个答案写错了。",
    "zhT": "他明明會做，＿＿把好幾個答案寫錯了。",
    "opts": [
     "却",
     "就",
     "才"
    ],
    "optsT": [
     "卻",
     "就",
     "才"
    ],
    "ok": [
     0
    ],
    "why": "明明…却… marca algo que va contra lo esperado: «sabía hacerlo y, sin embargo, se equivocó». 就 y 才 hablan de tiempo o de condición, no de contraste."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "他明明会做，却把好几个答案写错了。",
     "zhT": "他明明會做，卻把好幾個答案寫錯了。",
     "es": "明明…却…: «aunque claramente…, igual…». Sirve para mostrar una contradicción."
    }
   ],
   "colocaciones": [
    {
     "zh": "写错答案",
     "zhT": "寫錯答案",
     "es": "escribir mal una respuesta"
    },
    {
     "zh": "改正错误",
     "zhT": "改正錯誤",
     "es": "corregir un error"
    }
   ]
  }
 },
 {
  "id": "rx-h4-discurso",
  "schema": 2,
  "tipo": "examen",
  "nivel": 4,
  "genero": "narración",
  "emoji": "🎤",
  "revision": "pendiente",
  "titulo": {
   "zh": "第一次演讲",
   "zhT": "第一次演講",
   "es": "El primer discurso"
  },
  "parrafos": [
   {
    "zh": "学校要举行汉语演讲比赛，李老师希望安娜参加。安娜的汉语说得很好，可是她一站在大家面前就紧张，所以开始的时候不想报名。",
    "zhT": "學校要舉行漢語演講比賽，李老師希望安娜參加。安娜的漢語說得很好，可是她一站在大家面前就緊張，所以開始的時候不想報名。",
    "es": "La escuela iba a organizar un concurso de oratoria en chino y la maestra Li quería que Ana participara. Ana hablaba muy bien chino, pero en cuanto se paraba frente a todos se ponía nerviosa, así que al principio no quería anotarse."
   },
   {
    "zh": "李老师对她说：“紧张是很正常的，每个人都会紧张。你多练习几次，就会有自信了。”于是，安娜每天晚上都对着镜子练习，还请朋友听她讲，给她提意见。",
    "zhT": "李老師對她說：“緊張是很正常的，每個人都會緊張。你多練習幾次，就會有自信了。”於是，安娜每天晚上都對著鏡子練習，還請朋友聽她講，給她提意見。",
    "es": "La maestra Li le dijo: «Ponerse nerviosa es muy normal; a todo el mundo le pasa. Si practicás varias veces, vas a tener confianza». Entonces Ana practicaba todas las noches frente al espejo y además les pedía a sus amigos que la escucharan y le dieran sugerencias."
   },
   {
    "zh": "比赛那天，安娜上台的时候，手还是有点儿抖。可是她看到李老师在下面对她笑，就慢慢地放松了。最后，她获得了第二名。她说，这次比赛让她有了很大的勇气。",
    "zhT": "比賽那天，安娜上臺的時候，手還是有點兒抖。可是她看到李老師在下面對她笑，就慢慢地放鬆了。最後，她獲得了第二名。她說，這次比賽讓她有了很大的勇氣。",
    "es": "El día del concurso, cuando Ana subió al escenario, igual le temblaban un poco las manos. Pero vio que la maestra Li le sonreía desde abajo y se fue relajando. Al final, salió segunda. Dice que el concurso le dio mucho coraje."
   }
  ],
  "nombres": [
   {
    "zh": "李老师",
    "zhT": "李老師"
   },
   {
    "zh": "安娜",
    "zhT": "安娜"
   }
  ],
  "dentroDeNivel": [
   "都会"
  ],
  "largo": 175,
  "glosario": [
   {
    "zh": "举行",
    "zhT": "舉行",
    "categoria": "verbo",
    "es": "organizar, realizar (un acto)",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "演讲",
    "zhT": "演講",
    "categoria": "sustantivo",
    "es": "el discurso, la oratoria",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "一…就…",
    "zhT": "一…就…",
    "categoria": "estructura",
    "es": "en cuanto…, enseguida…",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "紧张",
    "zhT": "緊張",
    "categoria": "adjetivo",
    "es": "nervioso",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "自信",
    "zhT": "自信",
    "categoria": "sustantivo",
    "es": "la confianza en uno mismo",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "于是",
    "zhT": "於是",
    "categoria": "conector",
    "es": "entonces, así que",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "镜子",
    "zhT": "鏡子",
    "categoria": "sustantivo",
    "es": "el espejo",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "提意见",
    "zhT": "提意見",
    "categoria": "expresión",
    "es": "dar sugerencias, opinar",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "上台",
    "zhT": "上臺",
    "categoria": "verbo",
    "es": "subir al escenario",
    "nivelLista": 6,
    "fueraDeNivel": true
   },
   {
    "zh": "抖",
    "zhT": "抖",
    "categoria": "verbo",
    "es": "temblar",
    "nivelLista": 7,
    "fueraDeNivel": true
   },
   {
    "zh": "放松",
    "zhT": "放鬆",
    "categoria": "verbo",
    "es": "relajarse",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "勇气",
    "zhT": "勇氣",
    "categoria": "sustantivo",
    "es": "el coraje, el valor",
    "nivelLista": 4,
    "fueraDeNivel": false
   }
  ],
  "comprension": [
   {
    "tipo": "detalle",
    "es": "¿Por qué Ana al principio no quería anotarse?",
    "opts": [
     "Se ponía nerviosa delante de la gente.",
     "Su chino todavía no era bastante bueno.",
     "No tenía tiempo para practicar.",
     "La maestra Li no quería que participara."
    ],
    "why": "El texto dice: «她一站在大家面前就紧张，所以开始的时候不想报名».",
    "whyNot": [
     "El texto dice que «安娜的汉语说得很好».",
     "Practicaba todas las noches: tiempo tenía.",
     "Es al revés: «李老师希望安娜参加»."
    ]
   },
   {
    "tipo": "detalle",
    "es": "¿Qué la ayudó a relajarse el día del concurso?",
    "opts": [
     "Ver que la maestra Li le sonreía.",
     "Saber que iba a ganar un premio.",
     "Leer el discurso en un papel.",
     "Que una amiga subiera con ella al escenario."
    ],
    "why": "El texto dice: «她看到李老师在下面对她笑，就慢慢地放松了».",
    "whyNot": [
     "No sabía el resultado: el premio llega al final.",
     "El texto no dice que leyera de un papel.",
     "Las amigas la escuchaban cuando practicaba, no en el concurso."
    ]
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "学校要＿＿汉语演讲比赛",
     "zhT": "學校要＿＿漢語演講比賽",
     "resp": "举行",
     "respT": "舉行"
    },
    {
     "zh": "紧张是很＿＿的",
     "zhT": "緊張是很＿＿的",
     "resp": "正常",
     "respT": "正常"
    },
    {
     "zh": "就会有＿＿了",
     "zhT": "就會有＿＿了",
     "resp": "自信",
     "respT": "自信"
    },
    {
     "zh": "安娜每天晚上都对着＿＿练习",
     "zhT": "安娜每天晚上都對著＿＿練習",
     "resp": "镜子",
     "respT": "鏡子"
    },
    {
     "zh": "就慢慢地＿＿了",
     "zhT": "就慢慢地＿＿了",
     "resp": "放松",
     "respT": "放鬆"
    },
    {
     "zh": "这次比赛让她有了很大的＿＿",
     "zhT": "這次比賽讓她有了很大的＿＿",
     "resp": "勇气",
     "respT": "勇氣"
    }
   ],
   "palabras": [
    "举行",
    "正常",
    "自信",
    "镜子",
    "放松",
    "勇气",
    "奇怪",
    "照片"
   ],
   "palabrasT": [
    "舉行",
    "正常",
    "自信",
    "鏡子",
    "放鬆",
    "勇氣",
    "奇怪",
    "照片"
   ]
  },
  "parecidas": [
   {
    "zh": "你多练习几次，就会有＿＿了。",
    "zhT": "你多練習幾次，就會有＿＿了。",
    "opts": [
     "自信",
     "相信",
     "信心"
    ],
    "optsT": [
     "自信",
     "相信",
     "信心"
    ],
    "ok": [
     0,
     2
    ],
    "why": "自信 y 信心 son sustantivos («confianza», «seguridad en uno mismo») y van bien después de 有. 相信 es un verbo («creer») y no puede ser el objeto de 有."
   },
   {
    "zh": "安娜上台的时候，手＿＿有点儿抖。",
    "zhT": "安娜上臺的時候，手＿＿有點兒抖。",
    "opts": [
     "还是",
     "或者",
     "还有"
    ],
    "optsT": [
     "還是",
     "或者",
     "還有"
    ],
    "ok": [
     0
    ],
    "why": "还是 acá es «igual, todavía (a pesar de todo lo que practicó)». 或者 es «o» y 还有 es «además, también hay»: ninguno tiene ese sentido."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "她一站在大家面前就紧张。",
     "zhT": "她一站在大家面前就緊張。",
     "es": "一…就…: «en cuanto pasa una cosa, pasa la otra». Acá: apenas se para frente a todos, se pone nerviosa."
    }
   ],
   "colocaciones": [
    {
     "zh": "举行比赛",
     "zhT": "舉行比賽",
     "es": "organizar un concurso"
    },
    {
     "zh": "提意见",
     "zhT": "提意見",
     "es": "dar sugerencias"
    }
   ]
  }
 },
 {
  "id": "rx-h4-curso",
  "schema": 2,
  "tipo": "examen",
  "nivel": 4,
  "genero": "aviso",
  "emoji": "📢",
  "revision": "pendiente",
  "titulo": {
   "zh": "暑假汉语培训班通知",
   "zhT": "暑假漢語培訓班通知",
   "es": "Aviso: curso de chino en las vacaciones de verano"
  },
  "parrafos": [
   {
    "zh": "各位同学：为了帮助大家提高汉语水平，学校今年暑假将开一个汉语培训班。",
    "zhT": "各位同學：為了幫助大家提高漢語水平，學校今年暑假將開一個漢語培訓班。",
    "es": "Estimados alumnos: para ayudarlos a mejorar su nivel de chino, este verano la escuela va a abrir un curso de chino."
   },
   {
    "zh": "培训班从七月十日开始，到八月五日结束，一共四个星期。每周一到周五上午上课，每天三个学时。上课地点在教学楼三层。",
    "zhT": "培訓班從七月十日開始，到八月五日結束，一共四個星期。每週一到週五上午上課，每天三個學時。上課地點在教學樓三層。",
    "es": "El curso empieza el 10 de julio y termina el 5 de agosto: son cuatro semanas en total. Hay clases de lunes a viernes por la mañana, tres horas de clase por día. Las clases son en el tercer piso del edificio de aulas."
   },
   {
    "zh": "培训班分为初级和中级两个班。报名前，请先参加一个简单的测试，老师会根据测试的结果安排班级。",
    "zhT": "培訓班分為初級和中級兩個班。報名前，請先參加一個簡單的測試，老師會根據測試的結果安排班級。",
    "es": "El curso se divide en dos grupos: nivel inicial y nivel intermedio. Antes de anotarse, hagan primero una prueba sencilla; los profesores van a asignar el grupo según el resultado."
   },
   {
    "zh": "想参加的同学，请在六月二十日以前到学院报名。每个班最多二十人，人满了就不能再报名了。如果有问题，可以给王老师打电话。",
    "zhT": "想參加的同學，請在六月二十日以前到學院報名。每個班最多二十人，人滿了就不能再報名了。如果有問題，可以給王老師打電話。",
    "es": "Quienes quieran participar, anótense en la facultad antes del 20 de junio. Cada grupo tiene como máximo veinte personas; cuando un grupo se llena, ya no se puede anotar nadie más. Si tienen preguntas, pueden llamar al profesor Wang."
   },
   {
    "zh": "国际教育学院　六月一日",
    "zhT": "國際教育學院　六月一日",
    "es": "Facultad de Educación Internacional, 1 de junio"
   }
  ],
  "nombres": [
   {
    "zh": "王老师",
    "zhT": "王老師"
   }
  ],
  "largo": 183,
  "glosario": [
   {
    "zh": "各位",
    "zhT": "各位",
    "categoria": "expresión",
    "es": "estimados, todos ustedes (en avisos)",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "暑假",
    "zhT": "暑假",
    "categoria": "sustantivo",
    "es": "las vacaciones de verano",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "将",
    "zhT": "將",
    "categoria": "adverbio",
    "es": "(formal) va a",
    "nivelLista": 5,
    "fueraDeNivel": true
   },
   {
    "zh": "培训班",
    "zhT": "培訓班",
    "categoria": "sustantivo",
    "es": "el curso (de capacitación)",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "学时",
    "zhT": "學時",
    "categoria": "sustantivo",
    "es": "la hora de clase",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "教学楼",
    "zhT": "教學樓",
    "categoria": "sustantivo",
    "es": "el edificio de aulas",
    "nivelLista": 1,
    "fueraDeNivel": false
   },
   {
    "zh": "分为",
    "zhT": "分為",
    "categoria": "verbo",
    "es": "dividirse en",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "初级",
    "zhT": "初級",
    "categoria": "adjetivo",
    "es": "inicial (nivel)",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "中级",
    "zhT": "中級",
    "categoria": "adjetivo",
    "es": "intermedio (nivel)",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "测试",
    "zhT": "測試",
    "categoria": "sustantivo",
    "es": "la prueba",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "班级",
    "zhT": "班級",
    "categoria": "sustantivo",
    "es": "el grupo, la clase",
    "nivelLista": 3,
    "fueraDeNivel": false
   }
  ],
  "comprension": [
   {
    "tipo": "detalle",
    "es": "¿Qué tienen que hacer los alumnos antes de anotarse?",
    "opts": [
     "Hacer una prueba sencilla.",
     "Llamar por teléfono al profesor Wang.",
     "Elegir entre el nivel inicial y el intermedio.",
     "Ir a la oficina antes del 1 de junio."
    ],
    "why": "El aviso dice: «报名前，请先参加一个简单的测试».",
    "whyNot": [
     "Llamar al profesor Wang es solo para quien tenga preguntas.",
     "No eligen ellos: «老师会根据测试的结果安排班级».",
     "El 1 de junio es la fecha del aviso; la inscripción es hasta el 20 de junio."
    ]
   },
   {
    "tipo": "inferencia",
    "es": "Un alumno quiere anotarse el 25 de junio. ¿Qué pasa?",
    "opts": [
     "Ya pasó la fecha para anotarse.",
     "Puede anotarse si todavía hay lugar en el grupo.",
     "Tiene que anotarse por teléfono con el profesor.",
     "Puede anotarse directamente el primer día de clase."
    ],
    "why": "El aviso dice: «请在六月二十日以前到学院报名»; el 25 de junio ya es tarde.",
    "whyNot": [
     "El cupo importa antes del 20 de junio; después ya no se puede anotar.",
     "La inscripción es en la facultad; el teléfono es para preguntas.",
     "El aviso no ofrece anotarse el día de clase."
    ]
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "为了帮助大家＿＿汉语水平",
     "zhT": "為了幫助大家＿＿漢語水平",
     "resp": "提高",
     "respT": "提高"
    },
    {
     "zh": "到八月五日＿＿",
     "zhT": "到八月五日＿＿",
     "resp": "结束",
     "respT": "結束"
    },
    {
     "zh": "每天三个＿＿",
     "zhT": "每天三個＿＿",
     "resp": "学时",
     "respT": "學時"
    },
    {
     "zh": "培训班＿＿初级和中级两个班",
     "zhT": "培訓班＿＿初級和中級兩個班",
     "resp": "分为",
     "respT": "分為"
    },
    {
     "zh": "老师会根据测试的结果＿＿班级",
     "zhT": "老師會根據測試的結果＿＿班級",
     "resp": "安排",
     "respT": "安排"
    },
    {
     "zh": "请在六月二十日以前到＿＿报名",
     "zhT": "請在六月二十日以前到＿＿報名",
     "resp": "学院",
     "respT": "學院"
    }
   ],
   "palabras": [
    "提高",
    "结束",
    "学时",
    "分为",
    "安排",
    "学院",
    "降低",
    "教室"
   ],
   "palabrasT": [
    "提高",
    "結束",
    "學時",
    "分為",
    "安排",
    "學院",
    "降低",
    "教室"
   ]
  },
  "parecidas": [
   {
    "zh": "老师会＿＿测试的结果安排班级。",
    "zhT": "老師會＿＿測試的結果安排班級。",
    "opts": [
     "根据",
     "按照",
     "依靠"
    ],
    "optsT": [
     "根據",
     "按照",
     "依靠"
    ],
    "ok": [
     0,
     1
    ],
    "why": "根据 y 按照 significan «según, de acuerdo con» y los dos van bien con 结果. 依靠 es «depender de, apoyarse en» (una persona, una ayuda) y no sirve para decir con qué criterio se decide."
   },
   {
    "zh": "学校今年暑假＿＿开一个汉语培训班。",
    "zhT": "學校今年暑假＿＿開一個漢語培訓班。",
    "opts": [
     "将",
     "刚",
     "曾经"
    ],
    "optsT": [
     "將",
     "剛",
     "曾經"
    ],
    "ok": [
     0
    ],
    "why": "将 anuncia algo futuro, en estilo formal, como en un aviso. 刚 es «recién» y 曾经 es «alguna vez (en el pasado)»: los dos hablan del pasado."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "培训班分为初级和中级两个班。",
     "zhT": "培訓班分為初級和中級兩個班。",
     "es": "分为…: «se divide en…». Es típico de avisos y textos formales."
    }
   ],
   "colocaciones": [
    {
     "zh": "提高水平",
     "zhT": "提高水平",
     "es": "mejorar el nivel"
    },
    {
     "zh": "安排班级",
     "zhT": "安排班級",
     "es": "asignar el grupo"
    }
   ]
  }
 },
 {
  "id": "rx-h5-ruido",
  "schema": 2,
  "tipo": "examen",
  "nivel": 5,
  "genero": "expositivo",
  "emoji": "🎧",
  "revision": "revisado",
  "nota": "Texto original; los datos son ilustrativos",
  "titulo": {
   "zh": "声音会影响注意力吗？",
   "zhT": "聲音會影響注意力嗎？",
   "es": "¿Los sonidos afectan la atención?"
  },
  "parrafos": [
   {
    "zh": "很多人习惯在有声音的地方学习。有人说，有一点声音反而能让人更专心；也有人觉得太吵了，根本没办法集中注意力。声音到底会不会影响注意力呢？研究人员做了一个实验。",
    "zhT": "很多人習慣在有聲音的地方學習。有人說，有一點聲音反而能讓人更專心；也有人覺得太吵了，根本沒辦法集中注意力。聲音到底會不會影響注意力呢？研究人員做了一個實驗。",
    "es": "Mucha gente suele estudiar en lugares con sonido. Hay quienes dicen que un poco de sonido, al contrario, ayuda a concentrarse mejor; otros piensan que hay demasiado ruido y que así no hay manera de mantener la atención. ¿Los sonidos afectan realmente la atención? Unos investigadores hicieron un experimento."
   },
   {
    "zh": "实验有六十名志愿者。研究人员请他们在三种环境里读文章、回答题目。三种环境里的题目都一样，有简单的，也有复杂的。第一种环境非常安静，第二种有普通的说话声，第三种有很大的噪音，像在马路旁边一样。",
    "zhT": "實驗有六十名志願者。研究人員請他們在三種環境裡讀文章、回答題目。三種環境裡的題目都一樣，有簡單的，也有複雜的。第一種環境非常安靜，第二種有普通的說話聲，第三種有很大的噪音，像在馬路旁邊一樣。",
    "es": "En el experimento participaron sesenta voluntarios. Los investigadores les pidieron que leyeran textos y respondieran preguntas en tres ambientes. Las preguntas eran las mismas en los tres ambientes, y había tanto simples como complejas. El primer ambiente era muy silencioso; el segundo tenía voces normales; el tercero tenía mucho ruido, como junto a una calle."
   },
   {
    "zh": "结果显示，在安静的环境里，参加的人平均答对了百分之八十五的题；有普通说话声时，大约是百分之八十；而在噪音很大的环境里，只有百分之六十左右。可见，噪音很大时，答对的题目会明显减少。研究人员还发现，声音对简单的题目影响不大，但题目越复杂，干扰就越大。",
    "zhT": "結果顯示，在安靜的環境裡，參加的人平均答對了百分之八十五的題；有普通說話聲時，大約是百分之八十；而在噪音很大的環境裡，只有百分之六十左右。可見，噪音很大時，答對的題目會明顯減少。研究人員還發現，聲音對簡單的題目影響不大，但題目越複雜，干擾就越大。",
    "es": "Los resultados muestran que, en el ambiente silencioso, los participantes acertaron, en promedio, el 85 % de las preguntas; con voces normales fue de alrededor del 80 %; y en el ambiente con mucho ruido fue de solo alrededor del 60 %. Se ve, entonces, que con mucho ruido baja claramente la cantidad de respuestas correctas. Los investigadores también encontraron que el sonido casi no afecta las preguntas simples, pero cuanto más compleja es la pregunta, mayor es la interferencia."
   },
   {
    "zh": "研究人员认为，每个人的习惯并不相同，结果不一定适合所有人。不过，他们提出了几点建议：复杂的工作，最好选择安静的地方；做简单的事情时，有一点声音也没关系；如果只能在吵的地方，可以戴上耳机。",
    "zhT": "研究人員認為，每個人的習慣並不相同，結果不一定適合所有人。不過，他們提出了幾點建議：複雜的工作，最好選擇安靜的地方；做簡單的事情時，有一點聲音也沒關係；如果只能在吵的地方，可以戴上耳機。",
    "es": "Los investigadores creen que los hábitos de cada persona no son iguales y que el resultado no sirve necesariamente para todos. Aun así, hicieron algunas sugerencias: para un trabajo complejo, lo mejor es elegir un lugar silencioso; para hacer cosas simples, no importa que haya un poco de sonido; y si solo se puede estar en un lugar ruidoso, se pueden usar auriculares."
   }
  ],
  "largo": 347,
  "glosario": [
   {
    "zh": "噪音",
    "zhT": "噪音",
    "categoria": "sustantivo",
    "es": "ruido (sonido fuerte y molesto)",
    "nivelLista": 9,
    "fueraDeNivel": true
   },
   {
    "zh": "干扰",
    "zhT": "干擾",
    "categoria": "verbo",
    "es": "interferir, perturbar, estorbar",
    "nivelLista": 5,
    "fueraDeNivel": false
   },
   {
    "zh": "集中",
    "zhT": "集中",
    "categoria": "verbo",
    "es": "concentrar, centrar (la atención)",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "安静",
    "zhT": "安靜",
    "categoria": "adjetivo",
    "es": "silencioso, tranquilo",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "研究",
    "zhT": "研究",
    "categoria": "sustantivo",
    "es": "investigación (研究人员: investigadores)",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "志愿者",
    "zhT": "志願者",
    "categoria": "sustantivo",
    "es": "voluntario",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "实验",
    "zhT": "實驗",
    "categoria": "sustantivo",
    "es": "experimento",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "平均",
    "zhT": "平均",
    "categoria": "adverbio",
    "es": "en promedio, en término medio",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "减少",
    "zhT": "減少",
    "categoria": "verbo",
    "es": "disminuir, hacerse menos",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "反而",
    "zhT": "反而",
    "categoria": "adverbio",
    "es": "al contrario, en cambio (contra lo que se esperaba)",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "耳机",
    "zhT": "耳機",
    "categoria": "sustantivo",
    "es": "auriculares",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "建议",
    "zhT": "建議",
    "categoria": "sustantivo",
    "es": "sugerencia, recomendación",
    "nivelLista": 3,
    "fueraDeNivel": false
   }
  ],
  "comprension": [
   {
    "tipo": "idea",
    "qZh": "这篇文章主要介绍了什么？",
    "qZhT": "這篇文章主要介紹了什麼？",
    "es": "¿Qué presenta principalmente el artículo?",
    "opts": [
     "Un experimento sobre el efecto del sonido en la atención y recomendaciones",
     "Varios tipos de música tranquila que conviene escuchar mientras se estudia",
     "Por qué en la actualidad los sonidos de la ciudad son cada vez más fuertes",
     "La experiencia personal de los universitarios durante todo este experimento"
    ],
    "optsZh": [
     "声音如何影响注意力的实验和建议",
     "几种适合在学习的时候听的轻松音乐",
     "为什么现在城市里的声音越来越大",
     "大学生参加这次实验时的个人经历"
    ],
    "optsZhT": [
     "聲音如何影響注意力的實驗和建議",
     "幾種適合在學習的時候聽的輕鬆音樂",
     "為什麼現在城市裡的聲音越來越大",
     "大學生參加這次實驗時的個人經歷"
    ],
    "why": "El texto plantea la pregunta «声音到底会不会影响注意力», describe el experimento con sus resultados y termina con recomendaciones.",
    "whyNot": [
     "El texto no habla de música: trata de los sonidos en general (voces, ruido) y de su efecto en la atención.",
     "El texto no explica por qué hay más ruido en las ciudades: estudia qué efecto tiene el sonido.",
     "Los voluntarios son los participantes del experimento, pero el texto no cuenta sus vivencias: da promedios y porcentajes."
    ]
   },
   {
    "tipo": "detalle",
    "qZh": "在哪种环境里，答对的题最少？",
    "qZhT": "在哪種環境裡，答對的題最少？",
    "es": "¿En qué ambiente se respondieron bien menos preguntas?",
    "opts": [
     "En el ambiente con mucho ruido",
     "En el ambiente muy silencioso",
     "En el ambiente con voces normales",
     "Los tres ambientes fueron parecidos"
    ],
    "optsZh": [
     "声音非常大的环境",
     "非常安静的环境",
     "有普通说话声的环境",
     "三种环境都差不多"
    ],
    "optsZhT": [
     "聲音非常大的環境",
     "非常安靜的環境",
     "有普通說話聲的環境",
     "三種環境都差不多"
    ],
    "why": "El texto dice que «在噪音很大的环境里，只有百分之六十左右»: es el porcentaje más bajo de los tres.",
    "whyNot": [
     "En silencio fue donde más acertaron: alrededor del 85 %.",
     "Con voces normales acertaron alrededor del 80 %, casi lo mismo que en silencio.",
     "Sí hubo una diferencia clara: del 85 % al 60 %."
    ]
   },
   {
    "tipo": "inferencia",
    "qZh": "有两个人：一个要准备一场很难的考试，一个要整理自己的房间。根据文章，下面哪种做法最合适？",
    "qZhT": "有兩個人：一個要準備一場很難的考試，一個要整理自己的房間。根據文章，下面哪種做法最合適？",
    "es": "Una persona tiene que preparar un examen muy difícil y otra, ordenar su cuarto. Según el artículo, ¿qué conducta es la más adecuada?",
    "opts": [
     "Quien prepara el examen debería buscar un lugar silencioso; quien ordena el cuarto no necesariamente",
     "Los dos deberían ir a buscar el lugar más silencioso, porque cualquier sonido les hace mal para trabajar",
     "Los dos pueden hacerlo en un lugar bastante ruidoso, porque el sonido casi no tiene ninguna influencia",
     "Quien prepara el examen puede estar en un lugar ruidoso; quien ordena el cuarto debe buscar silencio"
    ],
    "optsZh": [
     "准备考试的人最好找安静的地方，整理房间的人不一定需要",
     "两个人都应该去找最安静的地方，因为任何声音都对做事不好",
     "两个人都可以在很吵的地方做事，因为声音没有什么影响",
     "准备考试的人可以在吵的地方，整理房间的人要找安静的地方"
    ],
    "optsZhT": [
     "準備考試的人最好找安靜的地方，整理房間的人不一定需要",
     "兩個人都應該去找最安靜的地方，因為任何聲音都對做事不好",
     "兩個人都可以在很吵的地方做事，因為聲音沒有什麼影響",
     "準備考試的人可以在吵的地方，整理房間的人要找安靜的地方"
    ],
    "why": "La regla del texto es «复杂的工作，最好选择安静的地方» y «做简单的事情时，有一点声音也没关系». El texto no menciona exámenes ni cuartos: hay que aplicar la regla a dos casos nuevos (un examen difícil es un trabajo complejo; ordenar el cuarto es algo simple).",
    "whyNot": [
     "El texto no dice que cualquier sonido sea malo: para lo simple, un poco de sonido no importa.",
     "Para lo complejo el texto recomienda un lugar silencioso: el sonido interfiere más cuanto más complejo es lo que se hace.",
     "Está al revés: lo complejo (el examen difícil) pide silencio y lo simple (ordenar el cuarto) tolera algo de sonido."
    ]
   },
   {
    "tipo": "vocabulario",
    "qZh": "文章说“题目越复杂，干扰就越大”，其中的“干扰”是什么意思？",
    "qZhT": "文章說“題目越複雜，干擾就越大”，其中的“干擾”是什麼意思？",
    "es": "El artículo dice «cuanto más compleja la pregunta, mayor la interferencia»; ¿qué significa «干扰» ahí?",
    "opts": [
     "Hace que las cosas no puedan salir bien",
     "Ayuda a terminar más rápido",
     "Hace que a uno le resulte muy interesante",
     "Baja el volumen del sonido"
    ],
    "optsZh": [
     "让事情不能顺利进行",
     "帮助人更快完成",
     "让人觉得很有意思",
     "把声音变小"
    ],
    "optsZhT": [
     "讓事情不能順利進行",
     "幫助人更快完成",
     "讓人覺得很有意思",
     "把聲音變小"
    ],
    "why": "En «题目越复杂，干扰就越大» el sonido estorba más cuanto más compleja es la pregunta: 干扰 es «interferir, perturbar».",
    "whyNot": [
     "Es lo contrario: el sonido perjudica, no ayuda.",
     "El texto no habla de interés ni de diversión.",
     "El sonido es la causa de la interferencia; 干扰 no significa bajar el volumen."
    ]
   },
   {
    "tipo": "vf",
    "qZh": "有普通说话声时，结果比安静时更好。",
    "qZhT": "有普通說話聲時，結果比安靜時更好。",
    "es": "Con voces normales el resultado fue mejor que en silencio.",
    "vf": false,
    "why": "Con voces normales el resultado fue de alrededor del 80 % («有普通说话声时，大约是百分之八十»), algo menos que el 85 % del ambiente silencioso."
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "第一种环境非常＿＿",
     "zhT": "第一種環境非常＿＿",
     "resp": "安静",
     "respT": "安靜"
    },
    {
     "zh": "根本没办法＿＿注意力",
     "zhT": "根本沒辦法＿＿注意力",
     "resp": "集中",
     "respT": "集中"
    },
    {
     "zh": "参加的人＿＿答对了百分之八十五的题",
     "zhT": "參加的人＿＿答對了百分之八十五的題",
     "resp": "平均",
     "respT": "平均"
    },
    {
     "zh": "答对的题目会明显＿＿",
     "zhT": "答對的題目會明顯＿＿",
     "resp": "减少",
     "respT": "減少"
    },
    {
     "zh": "他们提出了几点＿＿",
     "zhT": "他們提出了幾點＿＿",
     "resp": "建议",
     "respT": "建議"
    },
    {
     "zh": "可以戴上＿＿",
     "zhT": "可以戴上＿＿",
     "resp": "耳机",
     "respT": "耳機"
    }
   ],
   "palabras": [
    "安静",
    "集中",
    "平均",
    "减少",
    "建议",
    "耳机",
    "分散",
    "上升"
   ],
   "palabrasT": [
    "安靜",
    "集中",
    "平均",
    "減少",
    "建議",
    "耳機",
    "分散",
    "上升"
   ]
  },
  "parecidas": [
   {
    "zh": "声音太大，会＿＿我们的学习。",
    "zhT": "聲音太大，會＿＿我們的學習。",
    "opts": [
     "影响",
     "打扰",
     "帮助"
    ],
    "optsT": [
     "影響",
     "打擾",
     "幫助"
    ],
    "ok": [
     0,
     1
    ],
    "why": "影响 («afectar») y 打扰 («perturbar, molestar») sirven: un sonido demasiado fuerte perjudica el estudio. 帮助 («ayudar») dice lo contrario.",
    "delTexto": false
   },
   {
    "zh": "写报告的时候，最好＿＿一个安静的地方。",
    "zhT": "寫報告的時候，最好＿＿一個安靜的地方。",
    "opts": [
     "选择",
     "寻找",
     "忘记"
    ],
    "optsT": [
     "選擇",
     "尋找",
     "忘記"
    ],
    "ok": [
     0,
     1
    ],
    "why": "选择 («elegir») y 寻找 («buscar») encajan con «un lugar silencioso». 忘记 («olvidar») es gramatical pero no tiene sentido aquí: nadie recomienda olvidar un lugar tranquilo para escribir un informe.",
    "delTexto": false
   },
   {
    "zh": "在安静的环境里，事情往往做得更＿＿。",
    "zhT": "在安靜的環境裡，事情往往做得更＿＿。",
    "opts": [
     "顺利",
     "轻松",
     "热闹"
    ],
    "optsT": [
     "順利",
     "輕鬆",
     "熱鬧"
    ],
    "ok": [
     0,
     1
    ],
    "why": "顺利 («sin contratiempos») y 轻松 («con facilidad») describen cómo sale una tarea en silencio. 热闹 («animado, bullicioso») describe un lugar con gente y sonido, no cómo se hace algo.",
    "delTexto": false
   }
  ]
 },
 {
  "id": "rx-h5-langdu",
  "schema": 2,
  "tipo": "examen",
  "nivel": 5,
  "genero": "expositivo",
  "emoji": "📖",
  "revision": "pendiente",
  "titulo": {
   "zh": "朗读有什么用？",
   "zhT": "朗讀有什麼用？",
   "es": "¿Para qué sirve leer en voz alta?"
  },
  "parrafos": [
   {
    "zh": "很多学校都有朗读的传统：早上第一节课以前，教室里常常传出学生们读课文的声音。可是现在，也有人认为，朗读不过是一种形式。默读速度更快，效率更高，没有必要浪费时间大声读。",
    "zhT": "很多學校都有朗讀的傳統：早上第一節課以前，教室裡常常傳出學生們讀課文的聲音。可是現在，也有人認為，朗讀不過是一種形式。默讀速度更快，效率更高，沒有必要浪費時間大聲讀。",
    "es": "Muchas escuelas tienen la tradición de leer en voz alta: antes de la primera hora de la mañana, de las aulas suele salir el sonido de los alumnos leyendo sus textos. Pero hoy también hay quien piensa que leer en voz alta no es más que una formalidad: leer en silencio es más rápido y más eficiente, y no hace falta perder tiempo leyendo en voz alta."
   },
   {
    "zh": "其实，朗读和默读的作用并不一样。默读时，我们主要用眼睛；朗读时，眼睛、嘴巴和耳朵要同时工作。有研究发现，人们对大声读过的内容，往往记得更清楚。对学习外语的人来说，朗读还能帮助他们发现自己的发音问题，培养语感。",
    "zhT": "其實，朗讀和默讀的作用並不一樣。默讀時，我們主要用眼睛；朗讀時，眼睛、嘴巴和耳朵要同時工作。有研究發現，人們對大聲讀過的內容，往往記得更清楚。對學習外語的人來說，朗讀還能幫助他們發現自己的發音問題，培養語感。",
    "es": "En realidad, leer en voz alta y leer en silencio no cumplen la misma función. Cuando leemos en silencio usamos sobre todo los ojos; cuando leemos en voz alta, los ojos, la boca y los oídos tienen que trabajar a la vez. Hay estudios que muestran que la gente suele recordar mejor lo que leyó en voz alta. Para quien aprende un idioma extranjero, leer en voz alta también ayuda a descubrir sus propios problemas de pronunciación y a desarrollar la intuición del idioma."
   },
   {
    "zh": "当然，朗读也要讲究方法。首先，要先理解课文的意思，不能只是把字一个一个地读出来；其次，速度不要太快，该停的地方要停一下，还要注意语气；最后，可以把自己的声音录下来，听一听哪里读得不好。",
    "zhT": "當然，朗讀也要講究方法。首先，要先理解課文的意思，不能只是把字一個一個地讀出來；其次，速度不要太快，該停的地方要停一下，還要注意語氣；最後，可以把自己的聲音錄下來，聽一聽哪裡讀得不好。",
    "es": "Claro que leer en voz alta también requiere cuidar el método. Primero, hay que entender el sentido del texto; no alcanza con pronunciar los caracteres uno por uno. Segundo, no hay que ir demasiado rápido: hay que hacer una pausa donde corresponde y prestar atención a la entonación. Por último, uno puede grabarse y escuchar dónde no leyó bien."
   },
   {
    "zh": "总之，朗读并不是浪费时间。只要方法正确，每天花十分钟大声读一读，就会有明显的收获。",
    "zhT": "總之，朗讀並不是浪費時間。只要方法正確，每天花十分鐘大聲讀一讀，就會有明顯的收穫。",
    "es": "En resumen, leer en voz alta no es perder el tiempo. Mientras el método sea el correcto, leer en voz alta diez minutos por día da frutos claros."
   }
  ],
  "largo": 281,
  "glosario": [
   {
    "zh": "朗读",
    "zhT": "朗讀",
    "categoria": "verbo",
    "es": "leer en voz alta",
    "nivelLista": 5,
    "fueraDeNivel": false
   },
   {
    "zh": "传统",
    "zhT": "傳統",
    "categoria": "sustantivo",
    "es": "la tradición",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "不过是",
    "zhT": "不過是",
    "categoria": "expresión",
    "es": "no ser más que",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "形式",
    "zhT": "形式",
    "categoria": "sustantivo",
    "es": "la forma, la formalidad",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "默读",
    "zhT": "默讀",
    "categoria": "verbo",
    "es": "leer en silencio",
    "nivelLista": 8,
    "fueraDeNivel": true
   },
   {
    "zh": "效率",
    "zhT": "效率",
    "categoria": "sustantivo",
    "es": "la eficiencia",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "嘴巴",
    "zhT": "嘴巴",
    "categoria": "sustantivo",
    "es": "la boca",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "发音",
    "zhT": "發音",
    "categoria": "sustantivo",
    "es": "la pronunciación",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "语感",
    "zhT": "語感",
    "categoria": "sustantivo",
    "es": "la intuición del idioma",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "讲究",
    "zhT": "講究",
    "categoria": "verbo",
    "es": "cuidar, darle importancia a",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "语气",
    "zhT": "語氣",
    "categoria": "sustantivo",
    "es": "el tono, la entonación",
    "nivelLista": 9,
    "fueraDeNivel": true
   },
   {
    "zh": "收获",
    "zhT": "收穫",
    "categoria": "sustantivo",
    "es": "el fruto, el resultado",
    "nivelLista": 4,
    "fueraDeNivel": false
   }
  ],
  "comprension": [
   {
    "tipo": "idea",
    "qZh": "这篇文章主要想说明什么？",
    "qZhT": "這篇文章主要想說明什麼？",
    "es": "¿Qué quiere mostrar principalmente el texto?",
    "opts": [
     "Que leer en voz alta sirve, si se usa bien el método",
     "Que leer en silencio es más eficiente que en voz alta",
     "Que para aprender idiomas alcanza con escuchar mucho",
     "Que la primera hora de la mañana es la mejor para estudiar"
    ],
    "optsZh": [
     "朗读有用，但是要用对方法",
     "默读比朗读更有效率",
     "学外语只要多听就可以了",
     "早上第一节课最适合学习"
    ],
    "optsZhT": [
     "朗讀有用，但是要用對方法",
     "默讀比朗讀更有效率",
     "學外語只要多聽就可以了",
     "早上第一節課最適合學習"
    ],
    "why": "El texto termina diciendo «朗读并不是浪费时间。只要方法正确…就会有明显的收获», y en el medio explica el método.",
    "whyNot": [
     "Esa es la opinión de algunos («也有人认为»), y el texto la discute: «其实…并不一样».",
     "El texto no dice que alcance con escuchar: habla de leer en voz alta.",
     "La primera hora aparece solo como ejemplo de la tradición; el texto no la compara con otras horas."
    ]
   },
   {
    "tipo": "detalle",
    "qZh": "根据文章，朗读和默读有什么不同？",
    "qZhT": "根據文章，朗讀和默讀有什麼不同？",
    "es": "Según el texto, ¿en qué se diferencian leer en voz alta y en silencio?",
    "opts": [
     "En voz alta trabajan a la vez ojos, boca y oídos",
     "Leer en voz alta es mucho más rápido que en silencio",
     "En silencio hay que cuidar mucho el tono",
     "Leer en silencio ayuda a descubrir problemas de pronunciación"
    ],
    "optsZh": [
     "朗读时眼睛、嘴巴和耳朵同时工作",
     "朗读的速度比默读快得多",
     "默读时要特别注意语气",
     "默读能帮助人发现发音问题"
    ],
    "optsZhT": [
     "朗讀時眼睛、嘴巴和耳朵同時工作",
     "朗讀的速度比默讀快得多",
     "默讀時要特別注意語氣",
     "默讀能幫助人發現發音問題"
    ],
    "why": "El texto dice: «朗读时，眼睛、嘴巴和耳朵要同时工作».",
    "whyNot": [
     "Es al revés: «默读速度更快».",
     "El tono es parte del método para leer en voz alta, no en silencio.",
     "Descubrir problemas de pronunciación es una ventaja de leer en voz alta."
    ]
   },
   {
    "tipo": "inferencia",
    "qZh": "一个学生朗读时把字一个一个地读出来，可是不知道课文在说什么。根据文章，他的问题是什么？",
    "qZhT": "一個學生朗讀時把字一個一個地讀出來，可是不知道課文在說什麼。根據文章，他的問題是什麼？",
    "es": "Un alumno lee en voz alta pronunciando los caracteres uno por uno, pero no sabe de qué trata el texto. Según el artículo, ¿cuál es su problema?",
    "opts": [
     "No entendió primero el sentido del texto",
     "Lee demasiado despacio y con muchas pausas",
     "No se grabó para escucharse después",
     "Lee muy poco tiempo todos los días"
    ],
    "optsZh": [
     "他没有先理解课文的意思",
     "他读得太慢，停的地方太多",
     "他没有把声音录下来再听",
     "他每天读的时间太短"
    ],
    "optsZhT": [
     "他沒有先理解課文的意思",
     "他讀得太慢，停的地方太多",
     "他沒有把聲音錄下來再聽",
     "他每天讀的時間太短"
    ],
    "why": "El primer paso del método es «要先理解课文的意思，不能只是把字一个一个地读出来».",
    "whyNot": [
     "El texto pide no leer demasiado rápido; no dice que leer despacio sea el problema.",
     "Grabarse es el último paso, pero no explica por qué no entiende el texto.",
     "El problema no es el tiempo: aunque lea más, sin entender el texto sigue igual."
    ]
   },
   {
    "tipo": "vocabulario",
    "qZh": "文章说“朗读也要讲究方法”，“讲究”在这里是什么意思？",
    "qZhT": "文章說“朗讀也要講究方法”，“講究”在這裡是什麼意思？",
    "es": "El texto dice «leer en voz alta también requiere 讲究 el método»; ¿qué significa 讲究 ahí?",
    "opts": [
     "Darle importancia y hacerlo con cuidado",
     "Hacerlo de cualquier manera, sin que importe",
     "Discutirlo e intercambiar opiniones",
     "Criticarlo y señalar sus problemas"
    ],
    "optsZh": [
     "重视，认真对待",
     "随便，不在乎",
     "讨论，交换意见",
     "批评，指出问题"
    ],
    "optsZhT": [
     "重視，認真對待",
     "隨便，不在乎",
     "討論，交換意見",
     "批評，指出問題"
    ],
    "why": "En «朗读也要讲究方法» el texto pasa enseguida a explicar el método paso por paso: 讲究 es «cuidar, darle importancia a».",
    "whyNot": [
     "Es lo contrario: el texto pide cuidar el método.",
     "El texto no propone discutir el método con nadie.",
     "No se critica el método: se explica cómo seguirlo."
    ]
   },
   {
    "tipo": "vf",
    "qZh": "文章认为，朗读的时候速度越快越好。",
    "qZhT": "文章認為，朗讀的時候速度越快越好。",
    "es": "El texto dice que, al leer en voz alta, cuanto más rápido, mejor.",
    "vf": false,
    "why": "El texto dice lo contrario: «速度不要太快»."
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "教室里常常＿＿学生们读课文的声音",
     "zhT": "教室裡常常＿＿學生們讀課文的聲音",
     "resp": "传出",
     "respT": "傳出"
    },
    {
     "zh": "默读速度更快，＿＿更高",
     "zhT": "默讀速度更快，＿＿更高",
     "resp": "效率",
     "respT": "效率"
    },
    {
     "zh": "眼睛、嘴巴和耳朵要＿＿工作",
     "zhT": "眼睛、嘴巴和耳朵要＿＿工作",
     "resp": "同时",
     "respT": "同時"
    },
    {
     "zh": "＿＿记得更清楚",
     "zhT": "＿＿記得更清楚",
     "resp": "往往",
     "respT": "往往"
    },
    {
     "zh": "还要＿＿语气",
     "zhT": "還要＿＿語氣",
     "resp": "注意",
     "respT": "注意"
    },
    {
     "zh": "就会有明显的＿＿",
     "zhT": "就會有明顯的＿＿",
     "resp": "收获",
     "respT": "收穫"
    }
   ],
   "palabras": [
    "传出",
    "效率",
    "同时",
    "往往",
    "注意",
    "收获",
    "损失",
    "偶尔"
   ],
   "palabrasT": [
    "傳出",
    "效率",
    "同時",
    "往往",
    "注意",
    "收穫",
    "損失",
    "偶爾"
   ]
  },
  "parecidas": [
   {
    "zh": "朗读还能帮助他们＿＿自己的发音问题。",
    "zhT": "朗讀還能幫助他們＿＿自己的發音問題。",
    "opts": [
     "发现",
     "发明",
     "发展"
    ],
    "optsT": [
     "發現",
     "發明",
     "發展"
    ],
    "ok": [
     0
    ],
    "why": "发现 es «descubrir, darse cuenta de» algo que ya existe, como un problema. 发明 es «inventar» algo nuevo y 发展 es «desarrollar(se)»; ninguno va con 问题 en este sentido."
   },
   {
    "zh": "＿＿方法正确，每天花十分钟大声读一读，就会有明显的收获。",
    "zhT": "＿＿方法正確，每天花十分鐘大聲讀一讀，就會有明顯的收穫。",
    "opts": [
     "只要",
     "只有",
     "不管"
    ],
    "optsT": [
     "只要",
     "只有",
     "不管"
    ],
    "ok": [
     0
    ],
    "why": "只要…就… es «con tal de que…, entonces…»: una condición suficiente. 只有 va con 才 («solo si…, recién entonces…») y 不管 va con 都 o 也 («no importa…»). Con 就, solo 只要."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "首先，要先理解课文的意思；其次，速度不要太快；最后，可以把自己的声音录下来。",
     "zhT": "首先，要先理解課文的意思；其次，速度不要太快；最後，可以把自己的聲音錄下來。",
     "es": "首先 / 其次 / 最后 ordenan los pasos de una explicación. Sirven también para armar una redacción."
    }
   ],
   "colocaciones": [
    {
     "zh": "培养语感",
     "zhT": "培養語感",
     "es": "desarrollar la intuición del idioma"
    },
    {
     "zh": "讲究方法",
     "zhT": "講究方法",
     "es": "cuidar el método"
    }
   ]
  }
 },
 {
  "id": "rx-h5-gracias",
  "schema": 2,
  "tipo": "examen",
  "nivel": 5,
  "genero": "carta",
  "emoji": "✉️",
  "revision": "pendiente",
  "titulo": {
   "zh": "给王老师的一封信",
   "zhT": "給王老師的一封信",
   "es": "Carta a la maestra Wang"
  },
  "parrafos": [
   {
    "zh": "尊敬的王老师：",
    "zhT": "尊敬的王老師：",
    "es": "Estimada maestra Wang:"
   },
   {
    "zh": "您好！我是三年级二班刘小乐的妈妈。小乐上学期刚转到您的班上，那时候他性格内向，不爱说话，上课从来不敢举手回答问题。我和他爸爸都很着急，担心他交不到朋友。",
    "zhT": "您好！我是三年級二班劉小樂的媽媽。小樂上學期剛轉到您的班上，那時候他性格內向，不愛說話，上課從來不敢舉手回答問題。我和他爸爸都很著急，擔心他交不到朋友。",
    "es": "¡Hola! Soy la mamá de Liu Xiaole, de 3.º B. Xiaole se pasó a su grado recién el cuatrimestre pasado. En ese momento era introvertido, no le gustaba hablar y en clase nunca se animaba a levantar la mano para responder. Su papá y yo estábamos muy preocupados: temíamos que no hiciera amigos."
   },
   {
    "zh": "没想到，这个学期他变化很大。前几天吃晚饭的时候，他主动告诉我们，他在班上当了图书管理员，每天负责借书还书，还交了两个好朋友。",
    "zhT": "沒想到，這個學期他變化很大。前幾天吃晚飯的時候，他主動告訴我們，他在班上當了圖書管理員，每天負責借書還書，還交了兩個好朋友。",
    "es": "Para nuestra sorpresa, este cuatrimestre cambió muchísimo. Hace unos días, durante la cena, nos contó por iniciativa propia que lo nombraron encargado de la biblioteca del grado, que todos los días se ocupa de prestar y recibir libros, y que hizo dos buenos amigos."
   },
   {
    "zh": "后来我才知道，是您发现小乐喜欢看书，就特意请他帮忙管理班里的图书角。您还常常鼓励他：“说错了也没关系，你的想法很有意思。”慢慢地，他上课也开始举手了。",
    "zhT": "後來我才知道，是您發現小樂喜歡看書，就特意請他幫忙管理班裡的圖書角。您還常常鼓勵他：“說錯了也沒關係，你的想法很有意思。”慢慢地，他上課也開始舉手了。",
    "es": "Después me enteré de que fue usted quien notó que a Xiaole le gustaba leer y, a propósito, le pidió que la ayudara a cuidar el rincón de libros del grado. Además lo alienta seguido: «No importa si te equivocás; tus ideas son muy interesantes». De a poco, empezó a levantar la mano en clase."
   },
   {
    "zh": "作为家长，我真的很感谢您的耐心和用心。您不只是教给孩子知识，还让他找到了自信。祝您工作顺利，身体健康！",
    "zhT": "作為家長，我真的很感謝您的耐心和用心。您不只是教給孩子知識，還讓他找到了自信。祝您工作順利，身體健康！",
    "es": "Como madre, le agradezco de verdad su paciencia y su dedicación. Usted no solo le enseña conocimientos: también lo ayudó a encontrar confianza en sí mismo. ¡Le deseo mucho éxito en su trabajo y buena salud!"
   },
   {
    "zh": "刘小乐的妈妈　十二月十日",
    "zhT": "劉小樂的媽媽　十二月十日",
    "es": "La mamá de Liu Xiaole, 10 de diciembre"
   }
  ],
  "nombres": [
   {
    "zh": "刘小乐",
    "zhT": "劉小樂"
   },
   {
    "zh": "小乐",
    "zhT": "小樂"
   },
   {
    "zh": "王老师",
    "zhT": "王老師"
   }
  ],
  "largo": 250,
  "glosario": [
   {
    "zh": "尊敬",
    "zhT": "尊敬",
    "categoria": "adjetivo",
    "es": "estimado/a (al empezar una carta)",
    "nivelLista": 5,
    "fueraDeNivel": false
   },
   {
    "zh": "性格",
    "zhT": "性格",
    "categoria": "sustantivo",
    "es": "el carácter, la personalidad",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "内向",
    "zhT": "內向",
    "categoria": "adjetivo",
    "es": "introvertido",
    "nivelLista": 8,
    "fueraDeNivel": true
   },
   {
    "zh": "举手",
    "zhT": "舉手",
    "categoria": "verbo",
    "es": "levantar la mano",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "主动",
    "zhT": "主動",
    "categoria": "adverbio",
    "es": "por iniciativa propia",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "管理员",
    "zhT": "管理員",
    "categoria": "sustantivo",
    "es": "el encargado",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "负责",
    "zhT": "負責",
    "categoria": "verbo",
    "es": "estar a cargo de, ocuparse de",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "特意",
    "zhT": "特意",
    "categoria": "adverbio",
    "es": "a propósito, especialmente",
    "nivelLista": 6,
    "fueraDeNivel": true
   },
   {
    "zh": "图书角",
    "zhT": "圖書角",
    "categoria": "sustantivo",
    "es": "el rincón de libros",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "作为",
    "zhT": "作為",
    "categoria": "preposición",
    "es": "como, en calidad de",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "耐心",
    "zhT": "耐心",
    "categoria": "sustantivo",
    "es": "la paciencia",
    "nivelLista": 5,
    "fueraDeNivel": false
   },
   {
    "zh": "用心",
    "zhT": "用心",
    "categoria": "sustantivo",
    "es": "la dedicación, el esmero",
    "nivelLista": 6,
    "fueraDeNivel": true
   }
  ],
  "comprension": [
   {
    "tipo": "detalle",
    "qZh": "小乐刚转到王老师班上的时候是什么样子？",
    "qZhT": "小樂剛轉到王老師班上的時候是什麼樣子？",
    "es": "¿Cómo era Xiaole cuando recién se pasó al grado de la maestra Wang?",
    "opts": [
     "No hablaba mucho y no se animaba a levantar la mano",
     "Le encantaba responder todas las preguntas en clase",
     "Se peleaba muy seguido con los compañeros de grado",
     "Ya tenía muchos buenos amigos en el grado nuevo"
    ],
    "optsZh": [
     "不爱说话，上课不敢举手",
     "很喜欢在课上回答问题",
     "常常和班上的同学打架",
     "已经交了很多好朋友"
    ],
    "optsZhT": [
     "不愛說話，上課不敢舉手",
     "很喜歡在課上回答問題",
     "常常和班上的同學打架",
     "已經交了很多好朋友"
    ],
    "why": "La carta dice: «他性格内向，不爱说话，上课从来不敢举手回答问题».",
    "whyNot": [
     "Es lo contrario: nunca se animaba a responder.",
     "La carta no habla de peleas.",
     "Los padres temían justamente que no hiciera amigos; los dos amigos llegan este cuatrimestre."
    ]
   },
   {
    "tipo": "detalle",
    "qZh": "王老师为什么请小乐管理图书角？",
    "qZhT": "王老師為什麼請小樂管理圖書角？",
    "es": "¿Por qué la maestra Wang le pidió a Xiaole que cuidara el rincón de libros?",
    "opts": [
     "Porque notó que a Xiaole le gustaba leer",
     "Porque ningún otro alumno quería hacerlo",
     "Porque la mamá de Xiaole se lo pidió",
     "Porque Xiaole tenía las mejores notas del grado"
    ],
    "optsZh": [
     "因为她发现小乐喜欢看书",
     "因为班里没有别的同学愿意做",
     "因为小乐的妈妈请她这样做",
     "因为小乐的成绩是全班最好的"
    ],
    "optsZhT": [
     "因為她發現小樂喜歡看書",
     "因為班裡沒有別的同學願意做",
     "因為小樂的媽媽請她這樣做",
     "因為小樂的成績是全班最好的"
    ],
    "why": "La carta dice: «是您发现小乐喜欢看书，就特意请他帮忙管理班里的图书角».",
    "whyNot": [
     "La carta no dice nada de los otros alumnos.",
     "La mamá se enteró después: «后来我才知道».",
     "La carta no habla de sus notas."
    ]
   },
   {
    "tipo": "inferencia",
    "qZh": "这封信最主要的目的是什么？",
    "qZhT": "這封信最主要的目的是什麼？",
    "es": "¿Cuál es el propósito principal de la carta?",
    "opts": [
     "Agradecer la ayuda de la maestra",
     "Pedirle que le dé más tarea al chico",
     "Avisarle que el chico se cambia de escuela",
     "Preguntarle por las notas de los exámenes"
    ],
    "optsZh": [
     "感谢老师对孩子的帮助",
     "请老师多给孩子留作业",
     "告诉老师孩子要转学",
     "问老师孩子的考试成绩"
    ],
    "optsZhT": [
     "感謝老師對孩子的幫助",
     "請老師多給孩子留作業",
     "告訴老師孩子要轉學",
     "問老師孩子的考試成績"
    ],
    "why": "Al final la mamá escribe: «我真的很感谢您的耐心和用心».",
    "whyNot": [
     "La carta no pide más tarea.",
     "El cambio de grado ya ocurrió el cuatrimestre pasado; no anuncia otro.",
     "La carta no pregunta por notas."
    ]
   },
   {
    "tipo": "vocabulario",
    "qZh": "信里说“就特意请他帮忙”，“特意”是什么意思？",
    "qZhT": "信裡說“就特意請他幫忙”，“特意”是什麼意思？",
    "es": "La carta dice «a propósito (特意) le pidió que la ayudara»; ¿qué significa 特意?",
    "opts": [
     "Especialmente, con ese propósito",
     "Sin querer, de casualidad, por descuido",
     "Como de costumbre",
     "Muy rápidamente"
    ],
    "optsZh": [
     "专门为了这件事",
     "不小心地",
     "跟平时一样",
     "很快地"
    ],
    "optsZhT": [
     "專門為了這件事",
     "不小心地",
     "跟平時一樣",
     "很快地"
    ],
    "why": "En «就特意请他帮忙» la maestra eligió a Xiaole con una intención: que tuviera una tarea que le gustara. 特意 es «a propósito, especialmente».",
    "whyNot": [
     "Es lo contrario: lo hizo con intención.",
     "No era algo de costumbre: fue una decisión pensada para Xiaole.",
     "El texto no habla de rapidez."
    ]
   },
   {
    "tipo": "vf",
    "qZh": "现在小乐上课还是不敢举手。",
    "qZhT": "現在小樂上課還是不敢舉手。",
    "es": "Ahora Xiaole todavía no se anima a levantar la mano en clase.",
    "vf": false,
    "why": "La carta dice: «慢慢地，他上课也开始举手了»."
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "那时候他＿＿内向",
     "zhT": "那時候他＿＿內向",
     "resp": "性格",
     "respT": "性格"
    },
    {
     "zh": "我和他爸爸都很＿＿",
     "zhT": "我和他爸爸都很＿＿",
     "resp": "着急",
     "respT": "著急"
    },
    {
     "zh": "他＿＿告诉我们",
     "zhT": "他＿＿告訴我們",
     "resp": "主动",
     "respT": "主動"
    },
    {
     "zh": "每天＿＿借书还书",
     "zhT": "每天＿＿借書還書",
     "resp": "负责",
     "respT": "負責"
    },
    {
     "zh": "您还常常＿＿他",
     "zhT": "您還常常＿＿他",
     "resp": "鼓励",
     "respT": "鼓勵"
    },
    {
     "zh": "我真的很感谢您的＿＿和用心",
     "zhT": "我真的很感謝您的＿＿和用心",
     "resp": "耐心",
     "respT": "耐心"
    }
   ],
   "palabras": [
    "性格",
    "着急",
    "主动",
    "负责",
    "鼓励",
    "耐心",
    "批评",
    "放心"
   ],
   "palabrasT": [
    "性格",
    "著急",
    "主動",
    "負責",
    "鼓勵",
    "耐心",
    "批評",
    "放心"
   ]
  },
  "parecidas": [
   {
    "zh": "上课＿＿不敢举手回答问题。",
    "zhT": "上課＿＿不敢舉手回答問題。",
    "opts": [
     "从来",
     "从前",
     "后来"
    ],
    "optsT": [
     "從來",
     "從前",
     "後來"
    ],
    "ok": [
     0
    ],
    "why": "从来 + 不 es «nunca»: así era siempre en ese momento. 从前 es «antes, en otros tiempos» y va al principio de la oración, no entre 上课 y 不敢; 后来 es «después», y la carta cuenta que después sí empezó a levantar la mano."
   },
   {
    "zh": "＿＿家长，我真的很感谢您的耐心和用心。",
    "zhT": "＿＿家長，我真的很感謝您的耐心和用心。",
    "opts": [
     "作为",
     "成为",
     "认为"
    ],
    "optsT": [
     "作為",
     "成為",
     "認為"
    ],
    "ok": [
     0
    ],
    "why": "作为 es «como, en calidad de»: presenta el papel desde el que habla. 成为 es «llegar a ser» y 认为 es «opinar»; ninguno abre la frase así."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "您不只是教给孩子知识，还让他找到了自信。",
     "zhT": "您不只是教給孩子知識，還讓他找到了自信。",
     "es": "不只是……，还……: «no solo…, sino también…». La segunda parte suele ser la más importante."
    }
   ],
   "colocaciones": [
    {
     "zh": "举手回答问题",
     "zhT": "舉手回答問題",
     "es": "levantar la mano para responder"
    },
    {
     "zh": "交朋友",
     "zhT": "交朋友",
     "es": "hacerse amigos"
    }
   ]
  }
 },
 {
  "id": "rx-h5-evaluar",
  "schema": 2,
  "tipo": "examen",
  "nivel": 5,
  "genero": "artículo",
  "emoji": "📊",
  "revision": "pendiente",
  "titulo": {
   "zh": "只看分数够吗？",
   "zhT": "只看分數夠嗎？",
   "es": "¿Alcanza con mirar las notas?"
  },
  "parrafos": [
   {
    "zh": "一提到评价学生，很多人首先想到的就是考试分数。分数清楚、简单，便于比较，所以很长时间以来，不少学校和家长都把它当作判断学生学得好不好的主要标准。",
    "zhT": "一提到評價學生，很多人首先想到的就是考試分數。分數清楚、簡單，便於比較，所以很長時間以來，不少學校和家長都把它當作判斷學生學得好不好的主要標準。",
    "es": "Cuando se habla de evaluar a los alumnos, lo primero que mucha gente piensa es en las notas de los exámenes. Las notas son claras y simples, y facilitan la comparación; por eso, durante mucho tiempo, muchas escuelas y familias las tomaron como el criterio principal para juzgar si un alumno aprende bien o no."
   },
   {
    "zh": "然而，只看分数的评价方式是比较片面的。一次考试只能反映学生在某一个方面、某一天的情况，很难看出他们的合作能力、解决问题的能力和学习态度。有的学生考试成绩一般，但是在小组活动中很会组织大家，提出的想法也很有创意。",
    "zhT": "然而，只看分數的評價方式是比較片面的。一次考試只能反映學生在某一個方面、某一天的情況，很難看出他們的合作能力、解決問題的能力和學習態度。有的學生考試成績一般，但是在小組活動中很會組織大家，提出的想法也很有創意。",
    "es": "Sin embargo, evaluar solo con las notas es bastante parcial. Un examen solo refleja cómo está el alumno en un aspecto y en un día determinados; es difícil ver con él su capacidad de colaborar, de resolver problemas y su actitud frente al estudio. Hay alumnos con notas regulares que, en las actividades en grupo, saben organizar muy bien a los demás y proponen ideas muy creativas."
   },
   {
    "zh": "因此，近年来，越来越多的学校开始倡导综合评价。除了考试以外，老师还会参考学生的课堂表现、作业和小组报告等，从不同的角度了解学生。这样做，能让每个学生都有机会发挥自己的长处。",
    "zhT": "因此，近年來，越來越多的學校開始倡導綜合評價。除了考試以外，老師還會參考學生的課堂表現、作業和小組報告等，從不同的角度瞭解學生。這樣做，能讓每個學生都有機會發揮自己的長處。",
    "es": "Por eso, en los últimos años, cada vez más escuelas promueven la evaluación integral. Además de los exámenes, los docentes tienen en cuenta la participación en clase, las tareas, los informes grupales, etc., para conocer a los alumnos desde distintos ángulos. Así, cada alumno tiene la oportunidad de mostrar sus puntos fuertes."
   },
   {
    "zh": "当然，综合评价也有它的困难，比如老师的工作量会增加，评价的标准也不容易统一。不过，从长远来看，它更有利于学生全面发展。",
    "zhT": "當然，綜合評價也有它的困難，比如老師的工作量會增加，評價的標準也不容易統一。不過，從長遠來看，它更有利於學生全面發展。",
    "es": "Claro que la evaluación integral también tiene sus dificultades: por ejemplo, aumenta el trabajo de los docentes y no es fácil unificar los criterios. Aun así, a largo plazo favorece más el desarrollo integral de los alumnos."
   }
  ],
  "largo": 290,
  "glosario": [
   {
    "zh": "评价",
    "zhT": "評價",
    "categoria": "verbo",
    "es": "evaluar; la evaluación",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "分数",
    "zhT": "分數",
    "categoria": "sustantivo",
    "es": "la nota, el puntaje",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "便于",
    "zhT": "便於",
    "categoria": "verbo",
    "es": "facilitar, ser práctico para",
    "nivelLista": 5,
    "fueraDeNivel": false
   },
   {
    "zh": "当作",
    "zhT": "當作",
    "categoria": "verbo",
    "es": "tomar como, considerar",
    "nivelLista": 6,
    "fueraDeNivel": true
   },
   {
    "zh": "片面",
    "zhT": "片面",
    "categoria": "adjetivo",
    "es": "parcial, unilateral",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "反映",
    "zhT": "反映",
    "categoria": "verbo",
    "es": "reflejar",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "创意",
    "zhT": "創意",
    "categoria": "sustantivo",
    "es": "la creatividad, una idea original",
    "nivelLista": 6,
    "fueraDeNivel": true
   },
   {
    "zh": "倡导",
    "zhT": "倡導",
    "categoria": "verbo",
    "es": "promover, impulsar",
    "nivelLista": 5,
    "fueraDeNivel": false
   },
   {
    "zh": "综合",
    "zhT": "綜合",
    "categoria": "adjetivo",
    "es": "integral, global",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "发挥",
    "zhT": "發揮",
    "categoria": "verbo",
    "es": "desplegar, aprovechar (un talento)",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "统一",
    "zhT": "統一",
    "categoria": "verbo",
    "es": "unificar",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "从长远来看",
    "zhT": "從長遠來看",
    "categoria": "expresión",
    "es": "a largo plazo",
    "nivelLista": null,
    "fueraDeNivel": true
   }
  ],
  "comprension": [
   {
    "tipo": "idea",
    "qZh": "作者对“只看分数”的评价方式有什么看法？",
    "qZhT": "作者對“只看分數”的評價方式有什麼看法？",
    "es": "¿Qué opina el autor de evaluar «solo con las notas»?",
    "opts": [
     "Le parece bastante parcial",
     "Le parece la forma más justa de todas",
     "Cree que hay que eliminar los exámenes por completo",
     "Cree que a las familias no deberían importarles las notas"
    ],
    "optsZh": [
     "认为它比较片面",
     "认为它是最公平的方式",
     "认为应该完全不要考试",
     "认为家长不应该关心分数"
    ],
    "optsZhT": [
     "認為它比較片面",
     "認為它是最公平的方式",
     "認為應該完全不要考試",
     "認為家長不應該關心分數"
    ],
    "why": "El texto dice: «只看分数的评价方式是比较片面的».",
    "whyNot": [
     "El texto dice que las notas son claras y fáciles de comparar, pero no que sean lo más justo.",
     "La evaluación integral sigue usando exámenes: «除了考试以外».",
     "El texto no les dice a las familias qué deben pensar de las notas."
    ]
   },
   {
    "tipo": "detalle",
    "qZh": "根据文章，综合评价时老师不会参考下面哪一项？",
    "qZhT": "根據文章，綜合評價時老師不會參考下面哪一項？",
    "es": "Según el texto, ¿qué de lo siguiente NO tienen en cuenta los docentes en la evaluación integral?",
    "opts": [
     "La situación económica de la familia",
     "Cómo participa el alumno durante la clase",
     "Las tareas que entrega el alumno a lo largo del año",
     "Los informes que prepara con su grupo"
    ],
    "optsZh": [
     "学生家里的经济情况",
     "学生上课时的表现",
     "学生交的作业",
     "学生的小组报告"
    ],
    "optsZhT": [
     "學生家裡的經濟情況",
     "學生上課時的表現",
     "學生交的作業",
     "學生的小組報告"
    ],
    "why": "El texto enumera lo que se tiene en cuenta: «老师还会参考学生的课堂表现、作业和小组报告等»; la situación económica no aparece.",
    "whyNot": [
     "La participación en clase (课堂表现) sí está en la lista.",
     "Las tareas (作业) sí están en la lista.",
     "Los informes grupales (小组报告) sí están en la lista."
    ]
   },
   {
    "tipo": "inferencia",
    "qZh": "文章提到那位“考试成绩一般”的学生，是想说明什么？",
    "qZhT": "文章提到那位“考試成績一般”的學生，是想說明什麼？",
    "es": "¿Qué quiere mostrar el texto con el alumno de «notas regulares»?",
    "opts": [
     "Que las notas no reflejan del todo las capacidades de un alumno",
     "Que los alumnos con notas regulares no sirven para trabajar en grupo",
     "Que si uno sabe organizar actividades, no necesita exámenes",
     "Que las notas de ese alumno seguro van a mejorar en el futuro"
    ],
    "optsZh": [
     "分数不能完全反映一个学生的能力",
     "成绩一般的学生不适合参加小组活动",
     "只要会组织活动，就不需要考试",
     "这个学生以后的成绩一定会提高"
    ],
    "optsZhT": [
     "分數不能完全反映一個學生的能力",
     "成績一般的學生不適合參加小組活動",
     "只要會組織活動，就不需要考試",
     "這個學生以後的成績一定會提高"
    ],
    "why": "El ejemplo viene justo después de decir que un examen no muestra la capacidad de colaborar: «有的学生考试成绩一般，但是在小组活动中很会组织大家».",
    "whyNot": [
     "Es al revés: ese alumno se destaca en el trabajo en grupo.",
     "El texto no propone dejar los exámenes.",
     "El texto no dice nada de sus notas futuras."
    ]
   },
   {
    "tipo": "vocabulario",
    "qZh": "“倡导综合评价”中的“倡导”是什么意思？",
    "qZhT": "“倡導綜合評價”中的“倡導”是什麼意思？",
    "es": "En «倡导 la evaluación integral», ¿qué significa 倡导?",
    "opts": [
     "Proponer algo y animar a hacerlo",
     "Oponerse a algo y dejar de hacerlo",
     "Dudar de que sea correcto",
     "No saber nada de eso"
    ],
    "optsZh": [
     "提出并鼓励大家去做",
     "反对并且停止做",
     "怀疑是不是正确",
     "完全不了解"
    ],
    "optsZhT": [
     "提出並鼓勵大家去做",
     "反對並且停止做",
     "懷疑是不是正確",
     "完全不瞭解"
    ],
    "why": "En «越来越多的学校开始倡导综合评价» las escuelas impulsan la evaluación integral: 倡导 es «promover, impulsar».",
    "whyNot": [
     "Es lo contrario: las escuelas la promueven.",
     "El texto no dice que las escuelas duden.",
     "Las escuelas la conocen y la ponen en práctica."
    ]
   },
   {
    "tipo": "vf",
    "qZh": "文章认为综合评价完全没有缺点。",
    "qZhT": "文章認為綜合評價完全沒有缺點。",
    "es": "El texto dice que la evaluación integral no tiene ninguna desventaja.",
    "vf": false,
    "why": "El texto dice: «综合评价也有它的困难», y da dos ejemplos."
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "分数清楚、简单，＿＿比较",
     "zhT": "分數清楚、簡單，＿＿比較",
     "resp": "便于",
     "respT": "便於"
    },
    {
     "zh": "只看分数的评价方式是比较＿＿的",
     "zhT": "只看分數的評價方式是比較＿＿的",
     "resp": "片面",
     "respT": "片面"
    },
    {
     "zh": "一次考试只能＿＿学生在某一个方面",
     "zhT": "一次考試只能＿＿學生在某一個方面",
     "resp": "反映",
     "respT": "反映"
    },
    {
     "zh": "越来越多的学校开始＿＿综合评价",
     "zhT": "越來越多的學校開始＿＿綜合評價",
     "resp": "倡导",
     "respT": "倡導"
    },
    {
     "zh": "能让每个学生都有机会＿＿自己的长处",
     "zhT": "能讓每個學生都有機會＿＿自己的長處",
     "resp": "发挥",
     "respT": "發揮"
    },
    {
     "zh": "评价的标准也不容易＿＿",
     "zhT": "評價的標準也不容易＿＿",
     "resp": "统一",
     "respT": "統一"
    }
   ],
   "palabras": [
    "便于",
    "片面",
    "反映",
    "倡导",
    "发挥",
    "统一",
    "公平",
    "改变"
   ],
   "palabrasT": [
    "便於",
    "片面",
    "反映",
    "倡導",
    "發揮",
    "統一",
    "公平",
    "改變"
   ]
  },
  "parecidas": [
   {
    "zh": "＿＿，只看分数的评价方式是比较片面的。",
    "zhT": "＿＿，只看分數的評價方式是比較片面的。",
    "opts": [
     "然而",
     "因此",
     "于是"
    ],
    "optsT": [
     "然而",
     "因此",
     "於是"
    ],
    "ok": [
     0
    ],
    "why": "然而 («sin embargo») marca un contraste con el párrafo anterior, que presentaba las ventajas de las notas. 因此 y 于是 introducen una consecuencia, y acá no hay consecuencia sino una objeción."
   },
   {
    "zh": "一次考试只能＿＿学生在某一个方面、某一天的情况。",
    "zhT": "一次考試只能＿＿學生在某一個方面、某一天的情況。",
    "opts": [
     "反映",
     "反应",
     "反对"
    ],
    "optsT": [
     "反映",
     "反應",
     "反對"
    ],
    "ok": [
     0
    ],
    "why": "反映 es «reflejar, mostrar» una situación. 反应 es «reaccionar; la reacción» y 反对 es «oponerse». Suenan parecido, pero solo 反映 va con 情况."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "除了考试以外，老师还会参考学生的课堂表现。",
     "zhT": "除了考試以外，老師還會參考學生的課堂表現。",
     "es": "除了…以外，还…: «además de…, también…». Suma algo nuevo a lo que ya se nombró."
    }
   ],
   "colocaciones": [
    {
     "zh": "发挥长处",
     "zhT": "發揮長處",
     "es": "aprovechar los puntos fuertes"
    },
    {
     "zh": "全面发展",
     "zhT": "全面發展",
     "es": "el desarrollo integral"
    }
   ]
  }
 },
 {
  "id": "rx-h5-maestra",
  "schema": 2,
  "tipo": "examen",
  "nivel": 5,
  "genero": "narración",
  "emoji": "🧑‍🏫",
  "revision": "pendiente",
  "titulo": {
   "zh": "第一年教汉语",
   "zhT": "第一年教漢語",
   "es": "El primer año enseñando chino"
  },
  "parrafos": [
   {
    "zh": "去年九月，马丽大学毕业以后，来到一所双语学校教汉语。她原来以为，只要自己汉语好，就能当好老师。可是第一节课她就发现，事情没有她想的那么简单。",
    "zhT": "去年九月，馬麗大學畢業以後，來到一所雙語學校教漢語。她原來以為，只要自己漢語好，就能當好老師。可是第一節課她就發現，事情沒有她想的那麼簡單。",
    "es": "En septiembre del año pasado, después de recibirse en la universidad, Ma Li empezó a enseñar chino en una escuela bilingüe. Antes creía que, con tal de hablar bien chino, iba a ser una buena docente. Pero ya en la primera clase se dio cuenta de que las cosas no eran tan simples como pensaba."
   },
   {
    "zh": "她的学生只有八九岁，坐不了多久就开始说话、玩东西。她在黑板上写了很多字，认真地讲语法，可是孩子们根本不感兴趣。下课以后，她一个人坐在教室里，心里很难过，甚至想放弃。",
    "zhT": "她的學生只有八九歲，坐不了多久就開始說話、玩東西。她在黑板上寫了很多字，認真地講語法，可是孩子們根本不感興趣。下課以後，她一個人坐在教室裡，心裡很難過，甚至想放棄。",
    "es": "Sus alumnos tenían apenas ocho o nueve años: no aguantaban mucho rato sentados y enseguida se ponían a hablar o a jugar con cosas. Ella escribía muchos caracteres en el pizarrón y explicaba la gramática con cuidado, pero a los chicos no les interesaba para nada. Al terminar la clase se quedaba sola en el aula, muy triste, e incluso pensó en dejarlo."
   },
   {
    "zh": "一位有经验的老师知道以后，邀请她去听自己的课。马丽发现，那位老师很少长时间地讲，而是用唱歌、做游戏、讲故事的方式，让孩子们在活动中学习。每个活动都不长，但是目标很清楚。",
    "zhT": "一位有經驗的老師知道以後，邀請她去聽自己的課。馬麗發現，那位老師很少長時間地講，而是用唱歌、做遊戲、講故事的方式，讓孩子們在活動中學習。每個活動都不長，但是目標很清楚。",
    "es": "Una docente con experiencia se enteró y la invitó a observar sus clases. Ma Li vio que esa docente casi nunca hablaba mucho tiempo seguido: hacía que los chicos aprendieran con actividades como cantar, jugar y contar cuentos. Ninguna actividad era larga, pero todas tenían un objetivo claro."
   },
   {
    "zh": "从那以后，马丽开始改变自己的教学方法。她把每节课分成几个小活动，还根据孩子们的兴趣选择课文的题材。慢慢地，课堂变得热闹起来，孩子们也越来越喜欢汉语了。",
    "zhT": "從那以後，馬麗開始改變自己的教學方法。她把每節課分成幾個小活動，還根據孩子們的興趣選擇課文的題材。慢慢地，課堂變得熱鬧起來，孩子們也越來越喜歡漢語了。",
    "es": "Desde entonces, Ma Li empezó a cambiar su método de enseñanza. Dividió cada clase en varias actividades cortas y además elegía los temas de los textos según los intereses de los chicos. De a poco, la clase se fue animando y a los chicos les fue gustando cada vez más el chino."
   },
   {
    "zh": "一年过去了，马丽说：“会说汉语和会教汉语，完全是两回事。好老师不只要有知识，还要了解学生。”",
    "zhT": "一年過去了，馬麗說：“會說漢語和會教漢語，完全是兩回事。好老師不只要有知識，還要了解學生。”",
    "es": "Pasó un año, y Ma Li dice: «Saber hablar chino y saber enseñarlo son dos cosas completamente distintas. Un buen docente no solo tiene que saber: también tiene que conocer a sus alumnos»."
   }
  ],
  "nombres": [
   {
    "zh": "马丽",
    "zhT": "馬麗"
   }
  ],
  "largo": 314,
  "glosario": [
   {
    "zh": "双语学校",
    "zhT": "雙語學校",
    "categoria": "sustantivo",
    "es": "la escuela bilingüe",
    "nivelLista": null,
    "fueraDeNivel": true
   },
   {
    "zh": "以为",
    "zhT": "以為",
    "categoria": "verbo",
    "es": "creer (algo que resulta no ser así)",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "黑板",
    "zhT": "黑板",
    "categoria": "sustantivo",
    "es": "el pizarrón",
    "nivelLista": 2,
    "fueraDeNivel": false
   },
   {
    "zh": "语法",
    "zhT": "語法",
    "categoria": "sustantivo",
    "es": "la gramática",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "根本",
    "zhT": "根本",
    "categoria": "adverbio",
    "es": "(con negación) para nada, en absoluto",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "甚至",
    "zhT": "甚至",
    "categoria": "adverbio",
    "es": "incluso",
    "nivelLista": 4,
    "fueraDeNivel": false
   },
   {
    "zh": "放弃",
    "zhT": "放棄",
    "categoria": "verbo",
    "es": "dejar, abandonar",
    "nivelLista": 5,
    "fueraDeNivel": false
   },
   {
    "zh": "邀请",
    "zhT": "邀請",
    "categoria": "verbo",
    "es": "invitar",
    "nivelLista": 5,
    "fueraDeNivel": false
   },
   {
    "zh": "目标",
    "zhT": "目標",
    "categoria": "sustantivo",
    "es": "el objetivo",
    "nivelLista": 3,
    "fueraDeNivel": false
   },
   {
    "zh": "教学方法",
    "zhT": "教學方法",
    "categoria": "sustantivo",
    "es": "el método de enseñanza",
    "nivelLista": null,
    "fueraDeNivel": false
   },
   {
    "zh": "题材",
    "zhT": "題材",
    "categoria": "sustantivo",
    "es": "el tema (de un texto)",
    "nivelLista": 5,
    "fueraDeNivel": false
   },
   {
    "zh": "两回事",
    "zhT": "兩回事",
    "categoria": "expresión",
    "es": "dos cosas distintas",
    "nivelLista": null,
    "fueraDeNivel": false
   }
  ],
  "comprension": [
   {
    "tipo": "detalle",
    "qZh": "马丽第一节课以后为什么很难过？",
    "qZhT": "馬麗第一節課以後為什麼很難過？",
    "es": "¿Por qué Ma Li estaba triste después de su primera clase?",
    "opts": [
     "A los chicos no les interesaba su clase",
     "Los alumnos hablaban chino mejor que ella",
     "Otra docente de la escuela la criticó",
     "El aula no tenía pizarrón"
    ],
    "optsZh": [
     "孩子们对她的课不感兴趣",
     "学生的汉语比她还好",
     "学校的老师批评了她",
     "教室里没有黑板"
    ],
    "optsZhT": [
     "孩子們對她的課不感興趣",
     "學生的漢語比她還好",
     "學校的老師批評了她",
     "教室裡沒有黑板"
    ],
    "why": "El texto dice: «孩子们根本不感兴趣», y después «心里很难过».",
    "whyNot": [
     "El texto no compara el chino de los alumnos con el de ella.",
     "La docente con experiencia la invitó a sus clases; no la criticó.",
     "Sí había pizarrón: «她在黑板上写了很多字»."
    ]
   },
   {
    "tipo": "detalle",
    "qZh": "那位有经验的老师是怎么上课的？",
    "qZhT": "那位有經驗的老師是怎麼上課的？",
    "es": "¿Cómo daba clase la docente con experiencia?",
    "opts": [
     "Hacía que aprendieran con canciones, juegos y otras actividades",
     "Escribía mucho en el pizarrón y explicaba la gramática con detalle",
     "Dejaba que los chicos leyeran solos y casi no hablaba",
     "Hacía una sola actividad muy larga en cada clase"
    ],
    "optsZh": [
     "用唱歌、做游戏等活动让孩子们学习",
     "在黑板上写很多字，认真讲语法",
     "让学生自己看书，很少说话",
     "每节课都只做一个很长的活动"
    ],
    "optsZhT": [
     "用唱歌、做遊戲等活動讓孩子們學習",
     "在黑板上寫很多字，認真講語法",
     "讓學生自己看書，很少說話",
     "每節課都只做一個很長的活動"
    ],
    "why": "El texto dice: «用唱歌、做游戏、讲故事的方式，让孩子们在活动中学习».",
    "whyNot": [
     "Eso es lo que hacía Ma Li en su primera clase.",
     "El texto no dice que los chicos leyeran solos.",
     "Es al revés: «每个活动都不长»."
    ]
   },
   {
    "tipo": "inferencia",
    "qZh": "马丽最后说的话，主要是什么意思？",
    "qZhT": "馬麗最後說的話，主要是什麼意思？",
    "es": "¿Qué quiere decir principalmente Ma Li con sus palabras del final?",
    "opts": [
     "Hablar un idioma no garantiza saber enseñarlo",
     "Un docente de chino tiene que saber cantar",
     "Si uno conoce a los alumnos, no necesita saber",
     "Enseñar a chicos es más fácil que a adultos"
    ],
    "optsZh": [
     "会说一种语言，不一定会教这种语言",
     "汉语老师一定要会唱歌",
     "只要了解学生，就不需要知识",
     "教小孩子比教大人容易"
    ],
    "optsZhT": [
     "會說一種語言，不一定會教這種語言",
     "漢語老師一定要會唱歌",
     "只要瞭解學生，就不需要知識",
     "教小孩子比教大人容易"
    ],
    "why": "Dice: «会说汉语和会教汉语，完全是两回事».",
    "whyNot": [
     "Cantar es solo una de las actividades; no es lo que quiere decir.",
     "Dice que hacen falta las dos cosas: «不只要有知识，还要了解学生».",
     "No compara a chicos con adultos; su primer año fue difícil."
    ]
   },
   {
    "tipo": "vocabulario",
    "qZh": "“根据孩子们的兴趣选择课文的题材”，“题材”是什么意思？",
    "qZhT": "“根據孩子們的興趣選擇課文的題材”，“題材”是什麼意思？",
    "es": "En «elegía el 题材 de los textos según los intereses de los chicos», ¿qué significa 题材?",
    "opts": [
     "El tema de un texto",
     "Cuántas páginas y renglones tiene el texto",
     "El precio de los libros de la clase",
     "El tamaño de las letras impresas"
    ],
    "optsZh": [
     "文章的话题和内容",
     "课文有多长",
     "书的价格",
     "字的大小"
    ],
    "optsZhT": [
     "文章的話題和內容",
     "課文有多長",
     "書的價格",
     "字的大小"
    ],
    "why": "En «根据孩子们的兴趣选择课文的题材» lo que cambia según los intereses es de qué tratan los textos: 题材 es «el tema».",
    "whyNot": [
     "El largo no depende de los intereses; el texto habla de qué tratan.",
     "El precio no tiene que ver con los intereses de los chicos.",
     "El tamaño de las letras no aparece en el texto."
    ]
   },
   {
    "tipo": "vf",
    "qZh": "马丽一开始认为，汉语好就能当好老师。",
    "qZhT": "馬麗一開始認為，漢語好就能當好老師。",
    "es": "Al principio Ma Li pensaba que, si hablaba bien chino, iba a ser una buena docente.",
    "vf": true,
    "why": "El texto dice: «只要自己汉语好，就能当好老师»; eso era lo que ella creía al principio (她原来以为)."
   }
  ],
  "banco": {
   "huecos": [
    {
     "zh": "她原来＿＿",
     "zhT": "她原來＿＿",
     "resp": "以为",
     "respT": "以為"
    },
    {
     "zh": "坐不了＿＿就开始说话",
     "zhT": "坐不了＿＿就開始說話",
     "resp": "多久",
     "respT": "多久"
    },
    {
     "zh": "甚至想＿＿",
     "zhT": "甚至想＿＿",
     "resp": "放弃",
     "respT": "放棄"
    },
    {
     "zh": "＿＿她去听自己的课",
     "zhT": "＿＿她去聽自己的課",
     "resp": "邀请",
     "respT": "邀請"
    },
    {
     "zh": "但是＿＿很清楚",
     "zhT": "但是＿＿很清楚",
     "resp": "目标",
     "respT": "目標"
    },
    {
     "zh": "课堂变得＿＿起来",
     "zhT": "課堂變得＿＿起來",
     "resp": "热闹",
     "respT": "熱鬧"
    }
   ],
   "palabras": [
    "以为",
    "多久",
    "放弃",
    "邀请",
    "目标",
    "热闹",
    "坚持",
    "安静"
   ],
   "palabrasT": [
    "以為",
    "多久",
    "放棄",
    "邀請",
    "目標",
    "熱鬧",
    "堅持",
    "安靜"
   ]
  },
  "parecidas": [
   {
    "zh": "从那以后，马丽开始＿＿自己的教学方法。",
    "zhT": "從那以後，馬麗開始＿＿自己的教學方法。",
    "opts": [
     "改变",
     "改正",
     "改善",
     "变化"
    ],
    "optsT": [
     "改變",
     "改正",
     "改善",
     "變化"
    ],
    "ok": [
     0,
     2
    ],
    "why": "改变 («cambiar») y 改善 («mejorar») llevan como objeto un método. 改正 es «corregir» y se usa con errores (改正错误); 变化 es «cambiar(se), el cambio» y no lleva objeto."
   }
  ],
  "capa2": {
   "notas": [
    {
     "zh": "会说汉语和会教汉语，完全是两回事。",
     "zhT": "會說漢語和會教漢語，完全是兩回事。",
     "es": "A 和 B 是两回事: «A y B son cosas distintas». Sirve para contrastar dos ideas en una redacción."
    }
   ],
   "colocaciones": [
    {
     "zh": "改变教学方法",
     "zhT": "改變教學方法",
     "es": "cambiar el método de enseñanza"
    },
    {
     "zh": "选择题材",
     "zhT": "選擇題材",
     "es": "elegir el tema"
    }
   ]
  }
 }
]);
