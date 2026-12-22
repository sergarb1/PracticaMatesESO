/* ESO Mates — Matemáticas · 1º ESO — Nivel básico (nivel 1) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "1e-num-01",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "MCM y MCD",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula el mínimo común múltiplo y el máximo común divisor de $12$ y $18$.",
    "pista": "Descompón $12$ y $18$ en factores primos.",
    "partes": [
      {
        "etiqueta": "a) $\\operatorname{mcm}(12,18)$",
        "opciones": [
          "36",
          "6",
          "54",
          "72"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $\\operatorname{mcd}(12,18)$",
        "opciones": [
          "3",
          "6",
          "12",
          "36"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Factoriza",
        "d": "$12=2^2\\cdot 3$ y $18=2\\cdot 3^2$."
      },
      {
        "t": "MCM",
        "d": "Factores comunes y no comunes al mayor exponente: $2^2\\cdot 3^2=36$."
      },
      {
        "t": "MCD",
        "d": "Factores comunes al menor exponente: $2\\cdot 3=6$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "1e-num-02",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Factorización y divisores",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Descompón $84$ en factores primos y calcula cuántos divisores tiene.",
    "pista": "Divide por primos en orden: $2$, $3$, $5$, $7$…",
    "partes": [
      {
        "etiqueta": "a) Descomposición de $84$",
        "opciones": [
          "$2\\cdot 3\\cdot 7$",
          "$2^3\\cdot 7$",
          "$2^2\\cdot 3\\cdot 7$",
          "$2^2\\cdot 3\\cdot 5$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Número de divisores",
        "opciones": [
          "6",
          "8",
          "10",
          "12"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Descomposición",
        "d": "$84=2^2\\cdot 3\\cdot 7$."
      },
      {
        "t": "Número de divisores",
        "d": "Multiplica los exponentes aumentados en uno: $(2+1)(1+1)(1+1)=12$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "1e-num-03",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Operaciones con enteros",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula respetando la prioridad de operaciones.",
    "pista": "Primero potencias y productos; después sumas y restas.",
    "partes": [
      {
        "etiqueta": "a) $5-3\\cdot(-2)+(-4)$",
        "opciones": [
          "7",
          "-5",
          "3",
          "15"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $(-2)^3\\cdot(-1)$",
        "opciones": [
          "-8",
          "8",
          "-6",
          "6"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Producto y potencia",
        "d": "$5+6-4$ y $(-8)\\cdot(-1)=8$."
      },
      {
        "t": "Resultado",
        "d": "$5-3\\cdot(-2)+(-4)=5+6-4=7$ y $(-2)^3\\cdot(-1)=8$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Equivocar el signo de $(-2)^3$: un número negativo elevado a exponente impar sigue siendo negativo."
  },
  {
    "id": "1e-num-04",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Simplificar y sumar fracciones",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Simplifica la fracción y calcula la suma.",
    "pista": "Divide numerador y denominador por su máximo común divisor; para sumar usa el mínimo común múltiplo de los denominadores.",
    "partes": [
      {
        "etiqueta": "a) $\\dfrac{18}{24}$ irreducible",
        "opciones": [
          "$\\frac{2}{3}$",
          "$\\frac{6}{8}$",
          "$\\frac{3}{4}$",
          "$\\frac{9}{12}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\dfrac{1}{2}+\\dfrac{1}{3}$",
        "opciones": [
          "$\\frac{2}{5}$",
          "$\\frac{1}{6}$",
          "$\\frac{3}{5}$",
          "$\\frac{5}{6}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Simplificar",
        "d": "$\\operatorname{mcd}(18,24)=6$, luego $\\frac{18}{24}=\\frac{3}{4}$."
      },
      {
        "t": "Sumar",
        "d": "$\\frac{1}{2}+\\frac{1}{3}=\\frac{3}{6}+\\frac{2}{6}=\\frac{5}{6}$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "1e-num-05",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Fracción de una cantidad",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Divide entre el denominador y multiplica por el numerador.",
    "partes": [
      {
        "etiqueta": "a) $\\dfrac{3}{5}$ de $45$",
        "opciones": [
          "27",
          "15",
          "30",
          "45"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $\\dfrac{4}{9}$ de $36$",
        "opciones": [
          "9",
          "16",
          "12",
          "18"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Reparte en partes",
        "d": "$45:5=9$ y $9\\cdot 3=27$."
      },
      {
        "t": "Segundo caso",
        "d": "$36:9=4$ y $4\\cdot 4=16$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "1e-num-06",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Decimales y fracciones",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Transforma la fracción en decimal o el decimal en fracción.",
    "pista": "$0{,}75=\\frac{75}{100}$ y simplifica; para $\\frac{2}{5}$, divide $2:5$.",
    "partes": [
      {
        "etiqueta": "a) $0{,}75$ en fracción irreducible",
        "opciones": [
          "$\\frac{75}{10}$",
          "$\\frac{4}{3}$",
          "$\\frac{3}{4}$",
          "$\\frac{7}{5}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\dfrac{2}{5}$ en decimal",
        "opciones": [
          "0,25",
          "0,5",
          "2,5",
          "0,4"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Decimal a fracción",
        "d": "$\\frac{75}{100}=\\frac{3}{4}$."
      },
      {
        "t": "Fracción a decimal",
        "d": "$2:5=0{,}4$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "1e-num-11",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Raíces cuadradas exactas",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Busca el número que, multiplicado por sí mismo, da el radicando.",
    "partes": [
      {
        "etiqueta": "a) $\\sqrt{144}$",
        "opciones": [
          "12",
          "14",
          "16",
          "72"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $\\sqrt{196}$",
        "opciones": [
          "12",
          "14",
          "16",
          "98"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Primera raíz",
        "d": "$12^2=144$, luego $\\sqrt{144}=12$."
      },
      {
        "t": "Segunda raíz",
        "d": "$14^2=196$, luego $\\sqrt{196}=14$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "1e-alg-01",
    "materia": "1eso",
    "bloque": "algebra",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Lenguaje algebraico",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Escribe en lenguaje algebraico.",
    "pista": "Llama $x$ al número y traduce palabra por palabra.",
    "partes": [
      {
        "etiqueta": "a) El doble de un número más $3$",
        "opciones": [
          "$2x+3$",
          "$2(x+3)$",
          "$x^2+3$",
          "$3x+2$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) La mitad de un número menos $5$",
        "opciones": [
          "$\\frac{x-5}{2}$",
          "$\\frac{x}{2}-5$",
          "$2x-5$",
          "$\\frac{5-x}{2}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "El doble",
        "d": "El doble de $x$ es $2x$; añadir $3$ da $2x+3$."
      },
      {
        "t": "La mitad",
        "d": "La mitad de $x$ es $\\frac{x}{2}$; restar $5$ da $\\frac{x}{2}-5$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "1e-alg-02",
    "materia": "1eso",
    "bloque": "algebra",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Valor numérico",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula el valor numérico.",
    "pista": "Sustituye cada letra por su valor y opera respetando los signos.",
    "partes": [
      {
        "etiqueta": "a) $3x-2y$ con $x=4$, $y=-1$",
        "opciones": [
          "10",
          "12",
          "14",
          "-14"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $x^2-2x+1$ con $x=3$",
        "opciones": [
          "2",
          "6",
          "16",
          "4"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Primero",
        "d": "$3\\cdot 4-2\\cdot(-1)=12+2=14$."
      },
      {
        "t": "Segundo",
        "d": "$3^2-2\\cdot 3+1=9-6+1=4$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "1e-alg-03",
    "materia": "1eso",
    "bloque": "algebra",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Operaciones con monomios",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Simplifica.",
    "pista": "Solo se suman monomios semejantes; en el producto se multiplican coeficientes y se suman exponentes.",
    "partes": [
      {
        "etiqueta": "a) $3x^2+5x^2$",
        "opciones": [
          "$8x^2$",
          "$8x^4$",
          "$15x^2$",
          "$8x$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $2x^3\\cdot 4x^2$",
        "opciones": [
          "$8x^6$",
          "$8x^5$",
          "$6x^5$",
          "$8x$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Suma",
        "d": "$3x^2+5x^2=(3+5)x^2=8x^2$."
      },
      {
        "t": "Producto",
        "d": "$2\\cdot 4\\,x^{3+2}=8x^5$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "1e-alg-04",
    "materia": "1eso",
    "bloque": "algebra",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Ecuaciones de primer grado",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Deja las incógnitas en un miembro y los números en el otro, cambiando el signo al pasar.",
    "partes": [
      {
        "etiqueta": "a) $2x+5=17$",
        "opciones": [
          "x=11",
          "x=12",
          "$x=6$",
          "x=5"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $4x-3=2x+7$",
        "opciones": [
          "x=2",
          "x=10",
          "x=4",
          "$x=5$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Primera",
        "d": "$2x=17-5=12\\Rightarrow x=6$."
      },
      {
        "t": "Segunda",
        "d": "$4x-2x=7+3\\Rightarrow 2x=10\\Rightarrow x=5$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "1e-alg-08",
    "materia": "1eso",
    "bloque": "algebra",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Patrones y sucesiones",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Observa la secuencia $3, 7, 11, 15, \\dots$",
    "pista": "Fíjate en que cada término se obtiene sumando siempre lo mismo al anterior.",
    "partes": [
      {
        "etiqueta": "a) Siguiente término",
        "opciones": [
          "18",
          "20",
          "19",
          "23"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Término general",
        "opciones": [
          "$3n+4$",
          "$4n+1$",
          "$n+4$",
          "$4n-1$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Diferencia",
        "d": "La diferencia es $4$, así que el término general es $4n+b$."
      },
      {
        "t": "Hallar $b$",
        "d": "Con $n=1$: $4\\cdot 1+b=3\\Rightarrow b=-1$. Término general: $4n-1$."
      },
      {
        "t": "Siguiente",
        "d": "$15+4=19$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "1e-med-01",
    "materia": "1eso",
    "bloque": "medida",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Unidades de longitud",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Completa.",
    "pista": "$1\\text{ km}=1000\\text{ m}$.",
    "partes": [
      {
        "etiqueta": "a) $2{,}5$ km en metros",
        "opciones": [
          "250 m",
          "25000 m",
          "2500 m",
          "25 m"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $4500$ m en kilómetros",
        "opciones": [
          "45 km",
          "0,45 km",
          "450 km",
          "4,5 km"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Kilómetros a metros",
        "d": "$2{,}5\\cdot 1000=2500$ m."
      },
      {
        "t": "Metros a kilómetros",
        "d": "$4500:1000=4{,}5$ km."
      }
    ],
    "truco": "Antes de operar, pasa todas las cantidades a la misma unidad.",
    "errorTipico": "Multiplicar o dividir por 10 en vez de por 100 o 1000 al cambiar de unidad."
  },
  {
    "id": "1e-med-02",
    "materia": "1eso",
    "bloque": "medida",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Unidades de masa",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Completa.",
    "pista": "$1\\text{ kg}=1000\\text{ g}$.",
    "partes": [
      {
        "etiqueta": "a) $3{,}2$ kg en gramos",
        "opciones": [
          "3200 g",
          "320 g",
          "32 g",
          "32000 g"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $750$ g en kilogramos",
        "opciones": [
          "7,5 kg",
          "0,75 kg",
          "0,075 kg",
          "75 kg"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Kilogramos a gramos",
        "d": "$3{,}2\\cdot 1000=3200$ g."
      },
      {
        "t": "Gramos a kilogramos",
        "d": "$750:1000=0{,}75$ kg."
      }
    ],
    "truco": "Antes de operar, pasa todas las cantidades a la misma unidad.",
    "errorTipico": "Multiplicar o dividir por 10 en vez de por 100 o 1000 al cambiar de unidad."
  },
  {
    "id": "1e-geo-01",
    "materia": "1eso",
    "bloque": "geometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Ángulos complementarios y suplementarios",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Dos ángulos complementarios suman $90^\\circ$; dos suplementarios, $180^\\circ$.",
    "partes": [
      {
        "etiqueta": "a) Complementario de $35^\\circ$",
        "opciones": [
          "$145^\\circ$",
          "$65^\\circ$",
          "$55^\\circ$",
          "$35^\\circ$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Suplementario de $120^\\circ$",
        "opciones": [
          "$30^\\circ$",
          "$240^\\circ$",
          "$70^\\circ$",
          "$60^\\circ$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Complementario",
        "d": "$90^\\circ-35^\\circ=55^\\circ$."
      },
      {
        "t": "Suplementario",
        "d": "$180^\\circ-120^\\circ=60^\\circ$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "1e-geo-02",
    "materia": "1eso",
    "bloque": "geometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Rectángulo: perímetro y área",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Un rectángulo mide $8$ cm de base y $5$ cm de altura.",
    "pista": "Perímetro: suma de los cuatro lados. Área: base por altura.",
    "partes": [
      {
        "etiqueta": "a) Perímetro",
        "opciones": [
          "26 cm",
          "13 cm",
          "40 cm",
          "21 cm"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Área",
        "opciones": [
          "26 cm²",
          "40 cm²",
          "13 cm²",
          "80 cm²"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Perímetro",
        "d": "$2(8+5)=26$ cm."
      },
      {
        "t": "Área",
        "d": "$8\\cdot 5=40\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "1e-geo-03",
    "materia": "1eso",
    "bloque": "geometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Área del triángulo",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula el área de un triángulo de base $10$ cm y altura $6$ cm.",
    "pista": "El área del triángulo es base por altura dividido entre $2$.",
    "partes": [
      {
        "etiqueta": "a) Área",
        "opciones": [
          "60 cm²",
          "16 cm²",
          "30 cm²",
          "15 cm²"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Área de otro triángulo de base $7$ cm y altura $4$ cm",
        "opciones": [
          "28 cm²",
          "11 cm²",
          "22 cm²",
          "14 cm²"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Primer triángulo",
        "d": "$\\frac{10\\cdot 6}{2}=30\\text{ cm}^2$."
      },
      {
        "t": "Segundo triángulo",
        "d": "$\\frac{7\\cdot 4}{2}=14\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "1e-est-01",
    "materia": "1eso",
    "bloque": "estadistica",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Media aritmética",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula la media de los datos $4, 6, 8, 10, 12$.",
    "pista": "Suma los datos y divide entre el número de datos.",
    "partes": [
      {
        "etiqueta": "Media",
        "opciones": [
          "6",
          "9",
          "8",
          "10"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Sumar",
        "d": "$4+6+8+10+12=40$."
      },
      {
        "t": "Dividir",
        "d": "$40:5=8$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "1e-est-02",
    "materia": "1eso",
    "bloque": "estadistica",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Moda y mediana",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Para los datos $2, 3, 3, 5, 7$:",
    "pista": "La moda es el valor que más se repite; la mediana, el valor central al ordenar.",
    "partes": [
      {
        "etiqueta": "a) Moda",
        "opciones": [
          "2",
          "5",
          "3 y 5",
          "3"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Mediana",
        "opciones": [
          "3",
          "2",
          "5",
          "4"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Moda",
        "d": "El $3$ aparece dos veces; los demás, una."
      },
      {
        "t": "Mediana",
        "d": "Con $5$ datos ordenados, la mediana es el tercero: $3$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "1e-est-03",
    "materia": "1eso",
    "bloque": "estadistica",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Rango",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Halla el rango de los datos $12, 7, 9, 15, 8$.",
    "pista": "Rango = valor máximo − valor mínimo.",
    "partes": [
      {
        "etiqueta": "Rango",
        "opciones": [
          "7",
          "8",
          "15",
          "5"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Extremos",
        "d": "Máximo $=15$ y mínimo $=7$."
      },
      {
        "t": "Rango",
        "d": "$15-7=8$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "1e-pro-01",
    "materia": "1eso",
    "bloque": "probabilidad",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Probabilidad con un dado",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Se lanza un dado de seis caras. Calcula la probabilidad.",
    "pista": "Aplica la regla de Laplace: casos favorables entre casos posibles.",
    "partes": [
      {
        "etiqueta": "a) Salir número par",
        "opciones": [
          "$\\frac{1}{2}$",
          "$\\frac{1}{3}$",
          "$\\frac{2}{3}$",
          "$\\frac{1}{6}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Salir un número mayor que $4$",
        "opciones": [
          "$\\frac{1}{2}$",
          "$\\frac{1}{3}$",
          "$\\frac{2}{3}$",
          "$\\frac{1}{6}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Par",
        "d": "Casos favorables $2, 4, 6$: $\\frac{3}{6}=\\frac{1}{2}$."
      },
      {
        "t": "Mayor que 4",
        "d": "Casos favorables $5, 6$: $\\frac{2}{6}=\\frac{1}{3}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "1e-pro-02",
    "materia": "1eso",
    "bloque": "probabilidad",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Probabilidad con una moneda",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Se lanza una moneda. Calcula.",
    "pista": "Escribe el espacio muestral de dos lanzamientos: $CC, CX, XC, XX$.",
    "partes": [
      {
        "etiqueta": "a) Salir cara",
        "opciones": [
          "$\\frac{1}{4}$",
          "$\\frac{1}{3}$",
          "$\\frac{1}{2}$",
          "$1$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Sacar dos caras al lanzar dos monedas",
        "opciones": [
          "$\\frac{1}{2}$",
          "$\\frac{1}{3}$",
          "$\\frac{3}{4}$",
          "$\\frac{1}{4}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Un lanzamiento",
        "d": "La mitad de los resultados posibles: $\\frac{1}{2}$."
      },
      {
        "t": "Dos lanzamientos",
        "d": "Hay $4$ resultados y solo uno es $CC$: $\\frac{1}{4}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "1e-pro-03",
    "materia": "1eso",
    "bloque": "probabilidad",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Bolas en una urna",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "En una urna hay $5$ bolas rojas y $3$ azules. Se saca una bola al azar.",
    "pista": "Hay $8$ bolas en total y todas tienen la misma probabilidad.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de que sea roja",
        "opciones": [
          "$\\frac{5}{8}$",
          "$\\frac{3}{8}$",
          "$\\frac{5}{3}$",
          "$\\frac{1}{8}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Probabilidad de que no sea roja",
        "opciones": [
          "$\\frac{5}{8}$",
          "$\\frac{3}{8}$",
          "$\\frac{3}{5}$",
          "$\\frac{1}{3}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Roja",
        "d": "$5$ casos favorables de $8$: $\\frac{5}{8}$."
      },
      {
        "t": "No roja",
        "d": "La contraria de roja: $1-\\frac{5}{8}=\\frac{3}{8}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "1e-num-13",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Divisibilidad: examen sorpresa",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "En el examen sorpresa de hoy toca mcm, mcd y divisores. Calienta dedos.",
    "pista": "Piensa en los factores comunes. El mcm es un múltiplo (más grande); el mcd, un divisor (más pequeño).",
    "partes": [
      {
        "etiqueta": "a) $\\operatorname{mcm}(15,20)$",
        "opciones": [
          "60",
          "30",
          "120",
          "300"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $\\operatorname{mcd}(15,20)$",
        "opciones": [
          "1",
          "5",
          "10",
          "15"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) Número de divisores de $18$",
        "opciones": [
          "4",
          "5",
          "6",
          "8"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Factoriza",
        "d": "$15=3\\cdot 5$ y $20=2^2\\cdot 5$."
      },
      {
        "t": "MCM",
        "d": "Factores comunes y no comunes al mayor exponente: $2^2\\cdot 3\\cdot 5=60$."
      },
      {
        "t": "MCD",
        "d": "Factores comunes al menor exponente: $5$."
      },
      {
        "t": "Divisores de 18",
        "d": "$18=2\\cdot 3^2$, así que hay $(1+1)(2+1)=6$ divisores."
      }
    ],
    "truco": "Antes de calcular, pregunta: ¿me piden múltiplo o divisor? El mcm nunca es menor que el mayor de los números.",
    "errorTipico": "Cambiar mcm por mcd o contar los divisores sin sumar $1$ a los exponentes."
  },
  {
    "id": "1e-geo-09",
    "materia": "1eso",
    "bloque": "geometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Ángulos de examen",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Tres preguntas de ángulos que caen casi siempre. No las falles.",
    "pista": "Complementarios suman $90^\\circ$; suplementarios, $180^\\circ$. Y un triángulo siempre suma $180^\\circ$.",
    "partes": [
      {
        "etiqueta": "a) Complementario de $35^\\circ$",
        "opciones": [
          "65",
          "145",
          "35",
          "55"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Suplementario de $120^\\circ$",
        "opciones": [
          "60",
          "30",
          "70",
          "240"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "c) Tercer ángulo si los otros dos miden $50^\\circ$ y $60^\\circ$",
        "opciones": [
          "60",
          "70",
          "80",
          "170"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Complementario",
        "d": "$90-35=55^\\circ$."
      },
      {
        "t": "Suplementario",
        "d": "$180-120=60^\\circ$."
      },
      {
        "t": "Triángulo",
        "d": "$180-50-60=70^\\circ$."
      }
    ],
    "truco": "Piensa en parejas: 90 para complementarios y 180 para suplementarios. Y no te lies: la suma del triángulo también es 180.",
    "errorTipico": "Confundir complementario con suplementario o restar de $360$ sin motivo."
  },
  {
    "id": "1e-geo-11",
    "materia": "1eso",
    "bloque": "geometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Coordenadas: encuentra el tesoro",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Preguntas fáciles del plano cartesiano. No las regales.",
    "pista": "Cuadrantes: I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$. Si una coordenada es $0$, el punto está en un eje.",
    "partes": [
      {
        "etiqueta": "a) Cuadrante de $(3,-2)$",
        "opciones": [
          "I",
          "II",
          "III",
          "IV"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Cuadrante de $(-1,4)$",
        "opciones": [
          "II",
          "I",
          "III",
          "IV"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "c) ¿Dónde está el punto $(0,-5)$?",
        "opciones": [
          "Eje X",
          "Eje Y",
          "Origen",
          "Cuadrante III"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$x>0$, $y<0$: cuadrante IV."
      },
      {
        "t": "b",
        "d": "$x<0$, $y>0$: cuadrante II."
      },
      {
        "t": "c",
        "d": "La $x=0$: está sobre el eje Y."
      }
    ],
    "truco": "Cuadrantes en orden antihorario desde arriba a la derecha. Y si una coordenada vale $0$, el punto está en un eje.",
    "errorTipico": "Contar los cuadrantes en sentido horario o creer que un punto con $x=0$ está en el eje X."
  }
]
  );
})();
