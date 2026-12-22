/* ESO Mates — Matemáticas · 1º ESO — Nivel medio (nivel 2) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "1e-num-07",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Potencias",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula el valor de estas potencias.",
    "pista": "En un producto de potencias con la misma base se suman los exponentes; el exponente par hace positivo el resultado de una base negativa.",
    "partes": [
      {
        "etiqueta": "a) $2^3\\cdot 2^2$",
        "opciones": [
          "32",
          "64",
          "16",
          "128"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $(-2)^4$",
        "opciones": [
          "-16",
          "16",
          "8",
          "-8"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Base 2",
        "d": "$2^3\\cdot 2^2=2^{3+2}=2^5=32$."
      },
      {
        "t": "Base negativa",
        "d": "$(-2)^4=2^4=16$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "1e-num-08",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Porcentajes",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "El porcentaje se calcula con una regla de tres o como decimal: $15\\%=0{,}15$. Para un descuento, multiplica por $0{,}80$.",
    "partes": [
      {
        "etiqueta": "a) $15\\%$ de $240$",
        "opciones": [
          "24",
          "32",
          "36",
          "45"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Precio final de $80$ € con un $20\\%$ de descuento",
        "opciones": [
          "60 €",
          "76 €",
          "96 €",
          "64 €"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Porcentaje",
        "d": "$240\\cdot 0{,}15=36$."
      },
      {
        "t": "Descuento",
        "d": "$80\\cdot 0{,}80=64$ €."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "1e-num-09",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Proporcionalidad directa",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Completa los valores usando proporcionalidad directa.",
    "pista": "Halla el precio de una unidad dividiendo y multiplica por las unidades pedidas.",
    "partes": [
      {
        "etiqueta": "a) $3$ kg de manzanas cuestan $7{,}50$ €. ¿Cuánto cuestan $5$ kg?",
        "opciones": [
          "12,50 €",
          "10,50 €",
          "11,50 €",
          "15,00 €"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Si $4$ libros cuestan $24$ €, ¿cuánto cuestan $7$ libros?",
        "opciones": [
          "36 €",
          "42 €",
          "40 €",
          "48 €"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Precio unitario",
        "d": "$7{,}50:3=2{,}50$ €/kg y $2{,}50\\cdot 5=12{,}50$ €."
      },
      {
        "t": "Segundo caso",
        "d": "$24:4=6$ €/libro y $6\\cdot 7=42$ €."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "1e-num-10",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Notación científica",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Escribe en notación científica.",
    "pista": "Coloca la coma para que quede un número entre $1$ y $10$ y cuenta los saltos.",
    "partes": [
      {
        "etiqueta": "a) $3\\,000\\,000$",
        "opciones": [
          "$3\\cdot 10^5$",
          "$30\\cdot 10^5$",
          "$3\\cdot 10^6$",
          "$3\\cdot 10^7$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $450\\,000$",
        "opciones": [
          "$45\\cdot 10^5$",
          "$4{,}5\\cdot 10^4$",
          "$4{,}5\\cdot 10^6$",
          "$4{,}5\\cdot 10^5$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Primer número",
        "d": "$3\\,000\\,000=3\\cdot 10^6$."
      },
      {
        "t": "Segundo número",
        "d": "$450\\,000=4{,}5\\cdot 10^5$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "1e-alg-05",
    "materia": "1eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Ecuaciones con denominadores",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Multiplica toda la ecuación por el mínimo común múltiplo de los denominadores.",
    "partes": [
      {
        "etiqueta": "a) $\\dfrac{x}{2}+1=5$",
        "opciones": [
          "$x=8$",
          "x=4",
          "x=12",
          "x=10"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $\\dfrac{x}{3}=2+\\dfrac{x}{6}$",
        "opciones": [
          "x=6",
          "$x=12$",
          "x=4",
          "x=18"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Primera",
        "d": "$\\frac{x}{2}=4\\Rightarrow x=8$."
      },
      {
        "t": "Segunda",
        "d": "Multiplica por $6$: $2x=12+x\\Rightarrow x=12$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "1e-alg-06",
    "materia": "1eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Ecuaciones de segundo grado",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "En la primera, una raíz cuadrada tiene dos soluciones. En la segunda, factoriza o usa la fórmula.",
    "partes": [
      {
        "etiqueta": "a) $x^2=49$",
        "opciones": [
          "$x=7$",
          "$x=-7$",
          "$x=\\pm 7$",
          "$x=\\pm 49$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $x^2-5x+6=0$",
        "opciones": [
          "$x=-2$ y $x=-3$",
          "$x=1$ y $x=6$",
          "$x=-1$ y $x=6$",
          "$x=2$ y $x=3$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Primera",
        "d": "$x=\\pm\\sqrt{49}=\\pm 7$."
      },
      {
        "t": "Segunda",
        "d": "$(x-2)(x-3)=0\\Rightarrow x=2$ o $x=3$."
      }
    ],
    "truco": "Comprueba con la suma y el producto de raíces: $2+3=5$ y $2\\cdot 3=6$.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "1e-alg-07",
    "materia": "1eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sistemas de ecuaciones",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Resuelve el sistema $\\begin{cases}x+y=10\\\\ x-y=2\\end{cases}$.",
    "pista": "Suma las dos ecuaciones para eliminar la $y$.",
    "partes": [
      {
        "etiqueta": "a) Valor de $x$",
        "opciones": [
          "$x=6$",
          "x=4",
          "x=8",
          "x=5"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Valor de $y$",
        "opciones": [
          "y=6",
          "$y=4$",
          "y=2",
          "y=8"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Sumar",
        "d": "$2x=12\\Rightarrow x=6$."
      },
      {
        "t": "Sustituir",
        "d": "$6+y=10\\Rightarrow y=4$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "1e-med-03",
    "materia": "1eso",
    "bloque": "medida",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Unidades de superficie",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Completa.",
    "pista": "Cada salto en superficie es multiplicar o dividir por $100$. Una hectárea son $10\\,000$ m$^2$.",
    "partes": [
      {
        "etiqueta": "a) $3$ m$^2$ en cm$^2$",
        "opciones": [
          "300 cm²",
          "3000 cm²",
          "30000 cm²",
          "300000 cm²"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $2{,}5$ ha en m$^2$",
        "opciones": [
          "2500 m²",
          "250000 m²",
          "250 m²",
          "25000 m²"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Superficie",
        "d": "$1\\text{ m}^2=100\\cdot 100\\text{ cm}^2=10\\,000\\text{ cm}^2$, luego $3\\text{ m}^2=30\\,000\\text{ cm}^2$."
      },
      {
        "t": "Hectáreas",
        "d": "$2{,}5\\cdot 10\\,000=25\\,000\\text{ m}^2$."
      }
    ],
    "truco": "Antes de operar, pasa todas las cantidades a la misma unidad.",
    "errorTipico": "Multiplicar o dividir por 10 en vez de por 100 o 1000 al cambiar de unidad."
  },
  {
    "id": "1e-med-04",
    "materia": "1eso",
    "bloque": "medida",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Unidades de tiempo",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Completa.",
    "pista": "$1\\text{ h}=60\\text{ min}$.",
    "partes": [
      {
        "etiqueta": "a) $2$ h $45$ min en minutos",
        "opciones": [
          "165 min",
          "145 min",
          "245 min",
          "120 min"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $150$ min en horas y minutos",
        "opciones": [
          "1 h 50 min",
          "2 h 30 min",
          "2 h 50 min",
          "3 h 30 min"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Horas a minutos",
        "d": "$2\\cdot 60+45=165$ min."
      },
      {
        "t": "Minutos a horas",
        "d": "$150:60=2$ con resto $30$, luego $2$ h $30$ min."
      }
    ],
    "truco": "Antes de operar, pasa todas las cantidades a la misma unidad.",
    "errorTipico": "Multiplicar o dividir por 10 en vez de por 100 o 1000 al cambiar de unidad."
  },
  {
    "id": "1e-geo-04",
    "materia": "1eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Teorema de Pitágoras",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula el lado que falta.",
    "pista": "$a^2=b^2+c^2$, donde $a$ es la hipotenusa.",
    "partes": [
      {
        "etiqueta": "a) Catetos $6$ cm y $8$ cm, hipotenusa",
        "opciones": [
          "10 cm",
          "12 cm",
          "14 cm",
          "9 cm"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Hipotenusa $13$ cm y cateto $5$ cm, otro cateto",
        "opciones": [
          "8 cm",
          "12 cm",
          "10 cm",
          "11 cm"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Hipotenusa",
        "d": "$a=\\sqrt{6^2+8^2}=\\sqrt{100}=10$ cm."
      },
      {
        "t": "Cateto",
        "d": "$c=\\sqrt{13^2-5^2}=\\sqrt{144}=12$ cm."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "1e-geo-05",
    "materia": "1eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Circunferencia y círculo",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Con $\\pi\\approx 3{,}14$, un círculo de radio $5$ cm.",
    "pista": "$L=2\\pi r$ y $A=\\pi r^2$.",
    "partes": [
      {
        "etiqueta": "a) Longitud de la circunferencia",
        "opciones": [
          "15,7 cm",
          "78,5 cm",
          "31,4 cm",
          "62,8 cm"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Área del círculo",
        "opciones": [
          "31,4 cm²",
          "157 cm²",
          "25 cm²",
          "78,5 cm²"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Longitud",
        "d": "$L=2\\cdot 3{,}14\\cdot 5=31{,}4$ cm."
      },
      {
        "t": "Área",
        "d": "$A=3{,}14\\cdot 5^2=78{,}5\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "1e-geo-06",
    "materia": "1eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Escalas",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Un plano está dibujado a escala.",
    "pista": "Multiplica la medida del plano por el denominador de la escala y pasa a metros.",
    "partes": [
      {
        "etiqueta": "a) Escala $1:100$. ¿Cuánto mide en la realidad un segmento de $3$ cm?",
        "opciones": [
          "3 m",
          "30 m",
          "300 m",
          "0,3 m"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Escala $1:50$. ¿Cuánto mide en la realidad un segmento de $4$ cm?",
        "opciones": [
          "20 m",
          "2 m",
          "200 m",
          "0,2 m"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Escala 1:100",
        "d": "$3\\cdot 100=300$ cm $=3$ m."
      },
      {
        "t": "Escala 1:50",
        "d": "$4\\cdot 50=200$ cm $=2$ m."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "1e-geo-07",
    "materia": "1eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Área del rombo y del trapecio",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Área del rombo: $D\\cdot d/2$. Área del trapecio: $(B+b)\\cdot h/2$.",
    "partes": [
      {
        "etiqueta": "a) Rombo de diagonales $8$ cm y $6$ cm",
        "opciones": [
          "48 cm²",
          "28 cm²",
          "24 cm²",
          "12 cm²"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Trapecio de bases $8$ cm y $12$ cm y altura $5$ cm",
        "opciones": [
          "100 cm²",
          "30 cm²",
          "260 cm²",
          "50 cm²"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Rombo",
        "d": "$A=\\frac{8\\cdot 6}{2}=24\\text{ cm}^2$."
      },
      {
        "t": "Trapecio",
        "d": "$A=\\frac{(8+12)\\cdot 5}{2}=50\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "1e-est-04",
    "materia": "1eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Tabla de frecuencias",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "En una encuesta sobre número de hermanos, $4$ alumnos tienen $1$ hermano, $6$ tienen $2$ y $2$ tienen $3$.",
    "pista": "Multiplica cada valor por su frecuencia, suma y divide entre el total.",
    "partes": [
      {
        "etiqueta": "a) Número de alumnos encuestados",
        "opciones": [
          "10",
          "6",
          "12",
          "8"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Número medio de hermanos",
        "opciones": [
          "$\\frac{2}{1}$",
          "$\\frac{6}{4}$",
          "$\\frac{12}{5}$",
          "$\\frac{11}{6}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Total",
        "d": "$4+6+2=12$ alumnos."
      },
      {
        "t": "Media",
        "d": "$\\frac{1\\cdot 4+2\\cdot 6+3\\cdot 2}{12}=\\frac{4+12+6}{12}=\\frac{22}{12}=\\frac{11}{6}$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "1e-est-05",
    "materia": "1eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Gráfico de sectores",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "En un gráfico de sectores de $360^\\circ$, ¿qué ángulo corresponde a cada porcentaje?",
    "pista": "Un porcentaje $p$ ocupa $\\frac{p}{100}\\cdot 360^\\circ$.",
    "partes": [
      {
        "etiqueta": "a) $25\\%$",
        "opciones": [
          "$90^\\circ$",
          "$45^\\circ$",
          "$180^\\circ$",
          "$25^\\circ$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $60\\%$",
        "opciones": [
          "$120^\\circ$",
          "$216^\\circ$",
          "$180^\\circ$",
          "$240^\\circ$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "25%",
        "d": "$\\frac{25}{100}\\cdot 360=90^\\circ$."
      },
      {
        "t": "60%",
        "d": "$\\frac{60}{100}\\cdot 360=216^\\circ$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "1e-pro-04",
    "materia": "1eso",
    "bloque": "probabilidad",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Suceso contrario",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Se lanza un dado de seis caras.",
    "pista": "Para el apartado a usa $1-P(\\text{sacar }6)$; para el b, mira qué números son múltiplos de $3$.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de no sacar un $6$",
        "opciones": [
          "$\\frac{1}{6}$",
          "$\\frac{2}{3}$",
          "$\\frac{5}{6}$",
          "$\\frac{1}{2}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Probabilidad de sacar un múltiplo de $3$",
        "opciones": [
          "$\\frac{1}{2}$",
          "$\\frac{1}{6}$",
          "$\\frac{2}{3}$",
          "$\\frac{1}{3}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "No sacar 6",
        "d": "$1-\\frac{1}{6}=\\frac{5}{6}$."
      },
      {
        "t": "Múltiplo de 3",
        "d": "Los casos son $3$ y $6$: $\\frac{2}{6}=\\frac{1}{3}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "1e-num-14",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Rebajas gamberras",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Unas zapatillas de $80$ € con un $25\\%$ de descuento. Una sudadera de $50$ € que sube un $20\\%$.",
    "pista": "Calcula primero el porcentaje y luego súmalo o réstalo al precio inicial.",
    "partes": [
      {
        "etiqueta": "a) Precio rebajado de las zapatillas",
        "opciones": [
          "55 €",
          "65 €",
          "60 €",
          "75 €"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Precio final de la sudadera",
        "opciones": [
          "55 €",
          "58 €",
          "70 €",
          "60 €"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) Descuento total si sobre las zapatillas rebajadas aplican otro $10\\%$",
        "opciones": [
          "$32,5\\%$",
          "$30\\%$",
          "$35\\%$",
          "$40\\%$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Zapatillas",
        "d": "$80\\cdot 0,75=60$ €."
      },
      {
        "t": "Sudadera",
        "d": "$50\\cdot 1,20=60$ €."
      },
      {
        "t": "Doble descuento",
        "d": "Sobre $60$ €, el $10\\%$ deja $54$ €. Respecto a $80$ €, el descuento es $\\frac{26}{80}=0,325=32,5\\%$."
      }
    ],
    "truco": "Subir o bajar un porcentaje es multiplicar por $1\\pm$ el porcentaje en decimal. Directo y sin dramas.",
    "errorTipico": "Sumar porcentajes sin mirar la base: $25\\%+10\\%$ no es $35\\%$."
  },
  {
    "id": "1e-alg-10",
    "materia": "1eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Ecuaciones en modo examen",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Despeja con calma. Los signos son traicioneros.",
    "pista": "Lo que pasa al otro lado cambia de operación. Y no olvides multiplicar todo el paréntesis.",
    "partes": [
      {
        "etiqueta": "a) $2x+7=19$",
        "opciones": [
          "5",
          "6",
          "12",
          "13"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) $3(x-2)=18$",
        "opciones": [
          "4",
          "5",
          "8",
          "6"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) $\\frac{x}{3}+2=5$",
        "opciones": [
          "3",
          "21",
          "7",
          "9"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Primera",
        "d": "$2x=12\\Rightarrow x=6$."
      },
      {
        "t": "Segunda",
        "d": "Reparte: $3x-6=18\\Rightarrow 3x=24\\Rightarrow x=8$."
      },
      {
        "t": "Tercera",
        "d": "$\\frac{x}{3}=3\\Rightarrow x=9$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación. Si cuadra a la primera, no te rayes más.",
    "errorTipico": "Pasar un término sin cambiar el signo o multiplicar solo parte del paréntesis."
  },
  {
    "id": "1e-med-05",
    "materia": "1eso",
    "bloque": "medida",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Cambio de unidades: que no te timen",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "En el mercado y en la pista de atletismo pasan cosas así.",
    "pista": "Longitud y masa van de $1000$ en $1000$. La superficie, de $100$ en $100$.",
    "partes": [
      {
        "etiqueta": "a) $2,5$ km en metros",
        "opciones": [
          "2500 m",
          "250 m",
          "25000 m",
          "250000 m"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $3,2$ kg en gramos",
        "opciones": [
          "32 g",
          "3200 g",
          "320 g",
          "32000 g"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) $4500\\ \\text{cm}^2$ en metros cuadrados",
        "opciones": [
          "$0,045\\ \\text{m}^2$",
          "$4,5\\ \\text{m}^2$",
          "$0,45\\ \\text{m}^2$",
          "$45\\ \\text{m}^2$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Longitud",
        "d": "$2,5\\cdot 1000=2500$ m."
      },
      {
        "t": "Masa",
        "d": "$3,2\\cdot 1000=3200$ g."
      },
      {
        "t": "Superficie",
        "d": "$1\\ \\text{m}^2=10000\\ \\text{cm}^2$, así que $4500:10000=0,45\\ \\text{m}^2$."
      }
    ],
    "truco": "Dibuja la escalera de unidades. En superficie cada escalón se recorre dos veces.",
    "errorTipico": "Mover la coma tres posiciones en superficie: son dos, porque $1\\ \\text{m}^2=100\\ \\text{dm}^2$."
  },
  {
    "id": "1e-est-07",
    "materia": "1eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Las notas del trimestre",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Cinco colegas sacan estas notas: $3, 5, 6, 6, 10$.",
    "pista": "Para la media, suma y divide. Para la mediana, ordena primero.",
    "partes": [
      {
        "etiqueta": "a) Media",
        "opciones": [
          "5",
          "5,5",
          "6,5",
          "6"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Mediana",
        "opciones": [
          "6",
          "5",
          "7",
          "10"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "c) Rango",
        "opciones": [
          "4",
          "7",
          "6",
          "10"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Media",
        "d": "$(3+5+6+6+10):5=30:5=6$."
      },
      {
        "t": "Mediana",
        "d": "Ordenadas: $3,5,6,6,10$; el valor central es $6$."
      },
      {
        "t": "Rango",
        "d": "$10-3=7$."
      }
    ],
    "truco": "Media: reparto. Mediana: el del medio. Moda: el que más sale. No los mezcles.",
    "errorTipico": "Calcular la mediana sin ordenar los datos o confundir media con mediana."
  },
  {
    "id": "1e-num-16",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Fracciones: multiplicar y dividir",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Operaciones con fracciones de las que caen en el examen. Sin piedad con los que multiplican en cruz al dividir.",
    "pista": "Multiplicar: numerador por numerador y denominador por denominador. Dividir: dale la vuelta a la segunda fracción.",
    "partes": [
      {
        "etiqueta": "a) $\\frac{2}{3}\\cdot\\frac{3}{4}$",
        "opciones": [
          "$\\frac{1}{2}$",
          "$\\frac{5}{7}$",
          "$\\frac{6}{7}$",
          "$\\frac{2}{3}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $\\frac{4}{5}:\\frac{2}{3}$",
        "opciones": [
          "$\\frac{8}{15}$",
          "$\\frac{6}{5}$",
          "$\\frac{5}{6}$",
          "$\\frac{2}{5}$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) $\\frac{3}{4}$ de $20$",
        "opciones": [
          "12",
          "16",
          "15",
          "18"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$\\frac{2\\cdot 3}{3\\cdot 4}=\\frac{6}{12}=\\frac{1}{2}$."
      },
      {
        "t": "b",
        "d": "$\\frac{4}{5}\\cdot\\frac{3}{2}=\\frac{12}{10}=\\frac{6}{5}$."
      },
      {
        "t": "c",
        "d": "$20:4\\cdot 3=15$."
      }
    ],
    "truco": "Antes de multiplicar, simplifica: si un número de arriba y otro de abajo comparten factor, táchalos y respira.",
    "errorTipico": "Multiplicar en cruz cuando toca dividir o dividir el numerador y dejar el denominador igual."
  }
]
  );
})();
