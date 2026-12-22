/* ESO Mates — Matemáticas · 4º ESO — Nivel reto (nivel 3) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "4e-num-09",
    "materia": "4eso",
    "bloque": "numeros",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Intervalos y valor absoluto",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "$|x-a|<r\\iff a-r<x<a+r$; en la inecuación cuadrática, mira cuándo el cuadrado es grande.",
    "partes": [
      {
        "etiqueta": "a) $|x-3|<2$",
        "opciones": [
          "$(1,5)$",
          "$(-1,5)$",
          "$(1,5]$",
          "$[-2,2]$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $x^2\\ge 9$",
        "opciones": [
          "$[-3,3]$",
          "$(-\\infty,-3]\\cup[3,+\\infty)$",
          "$(-3,3)$",
          "$(-\\infty,-3)\\cup(3,+\\infty)$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$3-2<x<3+2\\Rightarrow 1<x<5$."
      },
      {
        "t": "Apartado b",
        "d": "$x^2\\ge 9\\iff x\\le -3$ o $x\\ge 3$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "4e-alg-08",
    "materia": "4eso",
    "bloque": "algebra",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Ecuación con radicales",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Resuelve $\\sqrt{x+7}=x+1$.",
    "pista": "Eleva al cuadrado, resuelve y comprueba siempre las soluciones en la ecuación original.",
    "partes": [
      {
        "etiqueta": "a) Soluciones posibles al elevar al cuadrado",
        "opciones": [
          "$x=2$ y $x=-3$",
          "$x=2$ y $x=3$",
          "$x=-2$ y $x=3$",
          "$x=2$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Solución válida",
        "opciones": [
          "x=-3",
          "$x=2$",
          "x=2 y x=-3",
          "Ninguna"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Elevar al cuadrado",
        "d": "$x+7=(x+1)^2\\Rightarrow x^2+x-6=0\\Rightarrow x=2$ o $x=-3$."
      },
      {
        "t": "Comprobar",
        "d": "$x=2$: $\\sqrt{9}=3=2+1$ vale. $x=-3$: $\\sqrt{4}=2$, pero $-3+1=-2$; no vale."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "No comprobar las soluciones: al elevar al cuadrado pueden aparecer soluciones falsas."
  },
  {
    "id": "4e-alg-09",
    "materia": "4eso",
    "bloque": "algebra",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Problema de mezclas",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Se mezclan $20$ L de aceite a $4$ €/L con $30$ L de aceite a $6$ €/L.",
    "pista": "Coste total $=20\\cdot 4+30\\cdot 6$; divide entre los litros totales.",
    "partes": [
      {
        "etiqueta": "a) Precio medio del litro de mezcla",
        "opciones": [
          "5 €",
          "4,80 €",
          "5,20 €",
          "5,50 €"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Coste total de la mezcla",
        "opciones": [
          "250 €",
          "240 €",
          "300 €",
          "260 €"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Coste total",
        "d": "$20\\cdot 4+30\\cdot 6=80+180=260$ €."
      },
      {
        "t": "Precio medio",
        "d": "$260:50=5{,}20$ €/L."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "4e-fun-07",
    "materia": "4eso",
    "bloque": "funciones",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Problema de tarifa",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Un aparcamiento cobra $2$ € la primera hora y $1{,}50$ € por cada hora adicional o fracción.",
    "pista": "Plantea $C=2+1{,}5(x-1)$ para $x\\ge 1$.",
    "partes": [
      {
        "etiqueta": "a) Coste de $4$ horas",
        "opciones": [
          "8 €",
          "6,50 €",
          "6 €",
          "5,50 €"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Horas completas si se pagan $8$ €",
        "opciones": [
          "4 h",
          "6 h",
          "5 h",
          "3 h"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$2+1{,}5\\cdot 3=6{,}50$ €."
      },
      {
        "t": "Apartado b",
        "d": "$2+1{,}5(x-1)=8\\Rightarrow 1{,}5(x-1)=6\\Rightarrow x-1=4\\Rightarrow x=5$ h."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "4e-tri-05",
    "materia": "4eso",
    "bloque": "trigonometria",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Resolver un triángulo rectángulo",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Un triángulo rectángulo tiene hipotenusa $10$ cm y un ángulo agudo de $30^\\circ$.",
    "pista": "Cateto opuesto $=10\\cdot\\operatorname{sen}30^\\circ$; contiguo $=10\\cdot\\cos30^\\circ$.",
    "partes": [
      {
        "etiqueta": "a) Cateto opuesto al ángulo de $30^\\circ$",
        "opciones": [
          "8,66 cm",
          "10 cm",
          "2,5 cm",
          "5 cm"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Cateto contiguo al ángulo de $30^\\circ$",
        "opciones": [
          "$5\\sqrt{3}\\approx 8{,}66$ cm",
          "5 cm",
          "10 cm",
          "5,77 cm"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Opuesto",
        "d": "$10\\cdot\\frac{1}{2}=5$ cm."
      },
      {
        "t": "Contiguo",
        "d": "$10\\cdot\\frac{\\sqrt{3}}{2}=5\\sqrt{3}\\approx 8{,}66$ cm."
      }
    ],
    "truco": "Elige la razón que relaciona los datos con lo que buscas: seno, coseno o tangente.",
    "errorTipico": "Tener la calculadora en radianes o confundir el cateto opuesto con el contiguo."
  },
  {
    "id": "4e-geo-07",
    "materia": "4eso",
    "bloque": "geometria",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Intersección de dos rectas",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Halla el punto de corte de $y=2x-1$ y $y=-x+5$.",
    "pista": "Iguala las dos expresiones de $y$ y despeja $x$.",
    "partes": [
      {
        "etiqueta": "a) Coordenada $x$",
        "opciones": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Coordenada $y$",
        "opciones": [
          "1",
          "5",
          "3",
          "2"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Igualar",
        "d": "$2x-1=-x+5\\Rightarrow 3x=6\\Rightarrow x=2$."
      },
      {
        "t": "Hallar $y$",
        "d": "$y=2\\cdot 2-1=3$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "4e-geo-08",
    "materia": "4eso",
    "bloque": "geometria",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Posición relativa de dos rectas",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Estudia la posición relativa.",
    "pista": "Compara las pendientes: iguales y distinta ordenada significa paralelas; distintas, secantes.",
    "partes": [
      {
        "etiqueta": "a) $y=2x+1$ y $y=2x-3$",
        "opciones": [
          "Secantes",
          "Coincidentes",
          "Perpendiculares",
          "Paralelas"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) $y=2x+1$ y $y=-x+4$",
        "opciones": [
          "Secantes",
          "Paralelas",
          "Coincidentes",
          "Perpendiculares"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "Misma pendiente $2$ y distinta ordenada: paralelas."
      },
      {
        "t": "Apartado b",
        "d": "Pendientes $2$ y $-1$, distintas: secantes."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "4e-est-06",
    "materia": "4eso",
    "bloque": "estadistica",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Media ponderada",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Un alumno obtiene $6$ en la 1ª evaluación (30%), $8$ en la 2ª (30%) y $7$ en la 3ª (40%).",
    "pista": "Multiplica cada nota por su peso y suma; para el apartado b, plantea $1{,}8+2{,}4+0{,}4x=7{,}5$.",
    "partes": [
      {
        "etiqueta": "a) Nota final ponderada",
        "opciones": [
          "7,1",
          "6,7",
          "7,2",
          "7"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Nota que necesita en la 3ª para obtener $7{,}5$",
        "opciones": [
          "8,25",
          "8",
          "8,5",
          "7,75"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$6\\cdot 0{,}3+8\\cdot 0{,}3+7\\cdot 0{,}4=1{,}8+2{,}4+2{,}8=7$."
      },
      {
        "t": "Apartado b",
        "d": "$1{,}8+2{,}4+0{,}4x=7{,}5\\Rightarrow 0{,}4x=3{,}3\\Rightarrow x=8{,}25$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "4e-pro-05",
    "materia": "4eso",
    "bloque": "probabilidad",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Probabilidad condicionada con dados",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Se lanzan dos dados de seis caras y se sabe que la suma es $6$.",
    "pista": "Si la suma es $6$, los casos posibles son $(1,5),(2,4),(3,3),(4,2),(5,1)$.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de que alguno de los dados sea un $2$",
        "opciones": [
          "$\\frac{2}{5}$",
          "$\\frac{1}{6}$",
          "$\\frac{2}{6}$",
          "$\\frac{5}{36}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Probabilidad de obtener suma $6$ sin condición",
        "opciones": [
          "$\\frac{1}{6}$",
          "$\\frac{5}{36}$",
          "$\\frac{2}{5}$",
          "$\\frac{1}{36}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "Dos casos favorables de cinco: $\\frac{2}{5}$."
      },
      {
        "t": "Apartado b",
        "d": "Hay $5$ parejas de $36$: $\\frac{5}{36}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "4e-suc-03",
    "materia": "4eso",
    "bloque": "sucesiones",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Límite de una sucesión",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Calcula el límite cuando $n\\to\\infty$.",
    "pista": "Si $|r|<1$, $r^n\\to 0$; y $\\frac{1}{n}\\to 0$.",
    "partes": [
      {
        "etiqueta": "a) $a_n=3\\cdot\\left(\\dfrac{1}{2}\\right)^n$",
        "opciones": [
          "3",
          "$\\infty$",
          "0",
          "$\\frac{1}{2}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $a_n=2+\\dfrac{1}{n}$",
        "opciones": [
          "0",
          "$\\infty$",
          "1",
          "2"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\left(\\frac{1}{2}\\right)^n\\to 0$, luego el límite es $0$."
      },
      {
        "t": "Apartado b",
        "d": "$\\frac{1}{n}\\to 0$, luego el límite es $2$."
      }
    ],
    "truco": "Comprueba la diferencia o el cociente entre términos consecutivos.",
    "errorTipico": "Confundir la razón con el primer término o usar n en vez de n−1."
  },
  {
    "id": "4e-num-11",
    "materia": "4eso",
    "bloque": "numeros",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Logaritmos e interés compuesto",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "El nivel jefe final de números. Demuestra lo que vales.",
    "pista": "Usa $\\log(ab)=\\log a+\\log b$ y $\\log(a^n)=n\\log a$.",
    "partes": [
      {
        "etiqueta": "a) $\\log 20+\\log 5$",
        "opciones": [
          "1",
          "4",
          "10",
          "2"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) $\\log_3 81$",
        "opciones": [
          "4",
          "3",
          "9",
          "27"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "c) $1000$ € al $10\\%$ anual compuesto durante $2$ años",
        "opciones": [
          "1100 €",
          "1210 €",
          "1200 €",
          "1331 €"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$\\log20+\\log5=\\log100=2$."
      },
      {
        "t": "b",
        "d": "$3^4=81$, así que el logaritmo es $4$."
      },
      {
        "t": "c",
        "d": "$1000\\cdot 1,1^2=1210$ €."
      }
    ],
    "truco": "Suma de logaritmos = logaritmo del producto. Te ahorra calcular números gigantes.",
    "errorTipico": "Pensar que $\\log a+\\log b=\\log(a+b)$ o calcular interés simple en vez de compuesto."
  },
  {
    "id": "4e-pro-06",
    "materia": "4eso",
    "bloque": "probabilidad",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Probabilidad condicionada",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "En una clase, $60\\%$ aprueba lengua, $30\\%$ aprueba mates y $20\\%$ aprueba ambas.",
    "pista": "$P(A\\cap B)$ ya está dentro de $P(A)$: divide entre $P(A)$.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de aprobar mates si ya apruebas lengua",
        "opciones": [
          "$20\\%$",
          "$30\\%$",
          "$33,3\\%$",
          "$50\\%$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Probabilidad de aprobar lengua o mates",
        "opciones": [
          "0,5",
          "0,6",
          "0,8",
          "0,7"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) Probabilidad de suspender lengua",
        "opciones": [
          "0,4",
          "0,2",
          "0,3",
          "0,6"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$P(\\text{mates}|\\text{lengua})=\\frac{0,2}{0,6}=\\frac13\\approx33,3\\%$."
      },
      {
        "t": "b",
        "d": "$0,6+0,3-0,2=0,7$."
      },
      {
        "t": "c",
        "d": "$1-0,6=0,4$."
      }
    ],
    "truco": "Condicionada: $P(A|B)=\\frac{P(A\\cap B)}{P(B)}$. Abajo va el suceso que ya ha pasado.",
    "errorTipico": "Intercambiar $P(A|B)$ con $P(B|A)$ o sumar la intersección dos veces."
  },
  {
    "id": "4e-suc-04",
    "materia": "4eso",
    "bloque": "sucesiones",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Sucesiones al límite",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Series y límites sin piedad.",
    "pista": "En una geométrica con $|r|<1$, la suma infinita es $\\frac{a_1}{1-r}$.",
    "partes": [
      {
        "etiqueta": "a) Límite de $\\frac1n$ cuando $n\\to\\infty$",
        "opciones": [
          "1",
          "0",
          "$\\infty$",
          "No existe"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Suma infinita de $1+\\frac12+\\frac14+\\dots$",
        "opciones": [
          "1",
          "4",
          "2",
          "$\\infty$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) Diferencia de $5,8,11,14,\\dots$",
        "opciones": [
          "2",
          "5",
          "14",
          "3"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "Al crecer $n$, $1/n$ se acerca a $0$."
      },
      {
        "t": "b",
        "d": "$a_1=1$, $r=\\frac12$: suma $=\\frac{1}{1-\\frac12}=2$."
      },
      {
        "t": "c",
        "d": "Cada término sube $3$: diferencia $d=3$."
      }
    ],
    "truco": "Si la razón está entre $-1$ y $1$, la suma infinita converge. Si no, explota.",
    "errorTipico": "Usar $a_1/(1+r)$ en vez de $a_1/(1-r)$ o confundir diferencia con razón."
  },
  {
    "id": "4e-tri-08",
    "materia": "4eso",
    "bloque": "trigonometria",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Ecuación trigonométrica",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Resuelve entre $0^\\circ$ y $360^\\circ$. Hay más de una solución, no te dejes ninguna.",
    "pista": "Dibuja la circunferencia goniométrica: el seno es la altura y el coseno el avance horizontal.",
    "partes": [
      {
        "etiqueta": "a) Soluciones de $\\operatorname{sen}x=\\frac12$",
        "opciones": [
          "$60^\\circ$ y $120^\\circ$",
          "$30^\\circ$ y $210^\\circ$",
          "$30^\\circ$ y $150^\\circ$",
          "$150^\\circ$ y $210^\\circ$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Soluciones de $\\cos x=0$",
        "opciones": [
          "$0^\\circ$ y $180^\\circ$",
          "$90^\\circ$ y $180^\\circ$",
          "$45^\\circ$ y $315^\\circ$",
          "$90^\\circ$ y $270^\\circ$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) Ángulo agudo con $\\tan x=1$",
        "opciones": [
          "$45^\\circ$",
          "$30^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "Seno positivo en cuadrantes I y II: $30^\\circ$ y $180^\\circ-30^\\circ=150^\\circ$."
      },
      {
        "t": "b",
        "d": "Coseno cero en el eje Y: $90^\\circ$ y $270^\\circ$."
      },
      {
        "t": "c",
        "d": "$\\tan45^\\circ=1$."
      }
    ],
    "truco": "Con la circunferencia delante, las soluciones salen solas. Y el seno tiene el mismo valor en dos cuadrantes.",
    "errorTipico": "Quedarte solo con la solución del primer cuadrante y olvidar la del segundo."
  }
]
  );
})();
