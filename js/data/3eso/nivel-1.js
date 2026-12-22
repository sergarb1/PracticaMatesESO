/* ESO Mates — Matemáticas · 3º ESO — Nivel básico (nivel 1) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "3e-num-01",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Clasificar números",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Clasifica cada número como racional o irracional.",
    "pista": "Un número racional se puede escribir como fracción; un decimal periódico, por ejemplo, siempre lo es.",
    "partes": [
      {
        "etiqueta": "a) $\\sqrt{2}$",
        "opciones": [
          "Irracional",
          "Racional",
          "Entero",
          "Periódico puro"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $0{,}333\\ldots$",
        "opciones": [
          "Irracional",
          "Racional",
          "Entero",
          "Natural"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\sqrt{2}$ no se puede expresar como fracción: es irracional."
      },
      {
        "t": "Apartado b",
        "d": "$0{,}333\\ldots=\\frac{1}{3}$: es racional."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "3e-num-02",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Potencias con exponente entero",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "$a^{-n}=\\left(\\frac{1}{a}\\right)^n$; con una fracción, se invierte y se eleva.",
    "partes": [
      {
        "etiqueta": "a) $3^{-2}$",
        "opciones": [
          "-9",
          "$\\frac{1}{6}$",
          "$\\frac{1}{9}$",
          "-6"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\left(\\dfrac{2}{3}\\right)^{-2}$",
        "opciones": [
          "$\\frac{4}{9}$",
          "$-\\frac{9}{4}$",
          "$-\\frac{4}{9}$",
          "$\\frac{9}{4}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$3^{-2}=\\frac{1}{3^2}=\\frac{1}{9}$."
      },
      {
        "t": "Apartado b",
        "d": "$\\left(\\frac{2}{3}\\right)^{-2}=\\left(\\frac{3}{2}\\right)^2=\\frac{9}{4}$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "3e-num-09",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Intervalos en la recta real",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Escribe con notación de intervalos.",
    "pista": "Los corchetes indican que el extremo está incluido; los paréntesis, que no.",
    "partes": [
      {
        "etiqueta": "a) $-2\\le x<3$",
        "opciones": [
          "$[-2,3)$",
          "$(-2,3]$",
          "$[-2,3]$",
          "$(-2,3)$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $x>5$",
        "opciones": [
          "$[5,+\\infty)$",
          "$(5,+\\infty)$",
          "$(-\\infty,5)$",
          "$[5,+\\infty]$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$x$ puede valer $-2$ pero no $3$: $[-2,3)$."
      },
      {
        "t": "Apartado b",
        "d": "$x$ es estrictamente mayor que $5$: $(5,+\\infty)$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "3e-num-11",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Comparar y ordenar fracciones",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Indica qué fracción es mayor.",
    "pista": "Pasa a denominador común o a decimal: $3/4=0{,}75$ y $4/5=0{,}8$.",
    "partes": [
      {
        "etiqueta": "a) $\\dfrac{3}{4}$ y $\\dfrac{4}{5}$",
        "opciones": [
          "$\\frac{4}{5}$",
          "$\\frac{3}{4}$",
          "Son iguales",
          "No se pueden comparar"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $\\dfrac{2}{3}$ y $\\dfrac{5}{8}$",
        "opciones": [
          "$\\frac{5}{8}$",
          "$\\frac{2}{3}$",
          "Son iguales",
          "No se pueden comparar"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$0{,}75<0{,}8$, luego $\\frac{4}{5}$ es mayor."
      },
      {
        "t": "Apartado b",
        "d": "$0{,}666\\ldots>0{,}625$, luego $\\frac{2}{3}$ es mayor."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "3e-alg-01",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Operaciones con polinomios",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Agrupa términos semejantes; en la resta, cambia el signo de todos los términos del segundo polinomio.",
    "partes": [
      {
        "etiqueta": "a) $(3x^2-2x+1)+(x^2+4x-3)$",
        "opciones": [
          "$4x^2-2x+2$",
          "$4x^2+2x-4$",
          "$4x^2+2x-2$",
          "$3x^2+2x-2$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $(5x^2+x)-(2x^2-3x)$",
        "opciones": [
          "$3x^2-2x$",
          "$3x^2+2x$",
          "$7x^2-2x$",
          "$3x^2+4x$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$(3+1)x^2+(-2+4)x+(1-3)=4x^2+2x-2$."
      },
      {
        "t": "Apartado b",
        "d": "$3x^2+(1+3)x=3x^2+4x$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "3e-geo-01",
    "materia": "3eso",
    "bloque": "geometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Teorema de Pitágoras",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "$c=\\sqrt{a^2-b^2}$ para un cateto y $d=a\\sqrt{2}$ para la diagonal de un cuadrado.",
    "partes": [
      {
        "etiqueta": "a) Hipotenusa $25$ cm y un cateto $7$ cm. ¿El otro cateto?",
        "opciones": [
          "18 cm",
          "24 cm",
          "20 cm",
          "26 cm"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Diagonal de un cuadrado de $8$ cm de lado",
        "opciones": [
          "$8$ cm",
          "$16$ cm",
          "$8\\sqrt{2}$ cm",
          "$4\\sqrt{2}$ cm"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\sqrt{25^2-7^2}=\\sqrt{625-49}=\\sqrt{576}=24$ cm."
      },
      {
        "t": "Apartado b",
        "d": "$d=\\sqrt{8^2+8^2}=\\sqrt{128}=8\\sqrt{2}$ cm."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "3e-fun-01",
    "materia": "3eso",
    "bloque": "funciones",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Función afín",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Para $y=3x-2$:",
    "pista": "En $y=mx+n$, la pendiente es $m$ y la ordenada en el origen es $n$.",
    "partes": [
      {
        "etiqueta": "a) Pendiente",
        "opciones": [
          "-2",
          "3",
          "2",
          "-3"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Valor de $y$ cuando $x=4$",
        "opciones": [
          "12",
          "9",
          "10",
          "14"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Pendiente",
        "d": "$m=3$ y ordenada $n=-2$."
      },
      {
        "t": "Valor",
        "d": "$y=3\\cdot 4-2=10$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "3e-suc-01",
    "materia": "3eso",
    "bloque": "sucesiones",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Sucesión aritmética",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Observa $5, 8, 11, 14, \\dots$",
    "pista": "Cada término se obtiene sumando $3$: $a_n=a_1+(n-1)d$.",
    "partes": [
      {
        "etiqueta": "a) Diferencia",
        "opciones": [
          "5",
          "2",
          "3",
          "4"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Término general",
        "opciones": [
          "$3n+5$",
          "$5n+3$",
          "$n+3$",
          "$3n+2$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) Término $a_{10}$",
        "opciones": [
          "32",
          "30",
          "35",
          "29"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Diferencia y término general",
        "d": "$d=3$; $a_n=5+3(n-1)=3n+2$."
      },
      {
        "t": "Décimo término",
        "d": "$a_{10}=3\\cdot 10+2=32$."
      }
    ],
    "truco": "Comprueba la diferencia o el cociente entre términos consecutivos.",
    "errorTipico": "Confundir la razón con el primer término o usar n en vez de n−1."
  },
  {
    "id": "3e-est-01",
    "materia": "3eso",
    "bloque": "estadistica",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Tipos de variable",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Clasifica cada variable estadística.",
    "pista": "Si es un número, es cuantitativa; si toma cualquier valor de un intervalo, continua; si se cuenta, discreta.",
    "partes": [
      {
        "etiqueta": "a) Altura de los alumnos de una clase",
        "opciones": [
          "Cualitativa",
          "Cuantitativa discreta",
          "Cualitativa ordinal",
          "Cuantitativa continua"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Número de hermanos",
        "opciones": [
          "Cuantitativa discreta",
          "Cualitativa",
          "Cuantitativa continua",
          "Cualitativa nominal"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "La altura se mide y puede tomar cualquier valor en un intervalo: cuantitativa continua."
      },
      {
        "t": "Apartado b",
        "d": "El número de hermanos se cuenta con números naturales: cuantitativa discreta."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "3e-est-02",
    "materia": "3eso",
    "bloque": "estadistica",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Media aritmética",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Calcula la media de los datos $3, 7, 5, 9, 4, 8$.",
    "pista": "Suma los datos y divide entre $6$.",
    "partes": [
      {
        "etiqueta": "Media",
        "opciones": [
          "5,5",
          "6",
          "6,5",
          "36"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Sumar",
        "d": "$3+7+5+9+4+8=36$."
      },
      {
        "t": "Dividir",
        "d": "$36:6=6$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "3e-num-12",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Radicales y notación: calentamiento",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Preguntas de calentamiento antes del examen.",
    "pista": "$\\sqrt{a\\cdot b}=\\sqrt a\\cdot\\sqrt b$. Exponente fraccionario: $a^{m/n}=\\sqrt[n]{a^m}$.",
    "partes": [
      {
        "etiqueta": "a) $\\sqrt{50}$",
        "opciones": [
          "$5\\sqrt{2}$",
          "$2\\sqrt{5}$",
          "$25\\sqrt{2}$",
          "$10\\sqrt{5}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $8^{2/3}$",
        "opciones": [
          "2",
          "4",
          "8",
          "16"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) $0,00032$ en notación científica",
        "opciones": [
          "$3,2\\cdot 10^{4}$",
          "$32\\cdot 10^{-5}$",
          "$3,2\\cdot 10^{-4}$",
          "$3,2\\cdot 10^{-5}$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$\\sqrt{50}=\\sqrt{25\\cdot 2}=5\\sqrt2$."
      },
      {
        "t": "b",
        "d": "$8^{2/3}=(\\sqrt[3]{8})^2=2^2=4$."
      },
      {
        "t": "c",
        "d": "$0,00032=3,2\\cdot 10^{-4}$."
      }
    ],
    "truco": "Si dudas con el exponente fraccionario, piensa «raíz de abajo, potencia de arriba».",
    "errorTipico": "Simplificar $\\sqrt{50}$ a $25\\sqrt2$ o confundir $8^{2/3}$ con $8^{3/2}$."
  },
  {
    "id": "3e-pro-06",
    "materia": "3eso",
    "bloque": "probabilidad",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Probabilidad de andar por casa",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Una bolsa tiene $5$ caramelos de fresa y $3$ de limón.",
    "pista": "Casos favorables entre casos posibles.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de fresa",
        "opciones": [
          "$\\frac{3}{8}$",
          "$\\frac{1}{2}$",
          "$\\frac{5}{3}$",
          "$\\frac{5}{8}$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Probabilidad de que NO sea de fresa",
        "opciones": [
          "$\\frac{3}{8}$",
          "$\\frac{5}{8}$",
          "$\\frac{1}{8}$",
          "$\\frac{3}{5}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "c) Probabilidad de fresa o limón",
        "opciones": [
          "0",
          "1",
          "$\\frac{5}{8}$",
          "$\\frac{3}{8}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "Favorables $5$, posibles $8$: $\\frac{5}{8}$."
      },
      {
        "t": "b",
        "d": "$1-\\frac{5}{8}=\\frac{3}{8}$, o directamente $3$ de $8$."
      },
      {
        "t": "c",
        "d": "Todos los caramelos son de uno de los dos sabores: suceso seguro, $1$."
      }
    ],
    "truco": "Probabilidad y su contrario siempre suman $1$. Compruébalo y no te lías.",
    "errorTipico": "Escribir probabilidades mayores que $1$ o intercambiar favorables y posibles."
  }
]
  );
})();
