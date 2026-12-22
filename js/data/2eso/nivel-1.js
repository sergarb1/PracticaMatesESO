/* ESO Mates — Matemáticas · 2º ESO — Nivel básico (nivel 1) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "2e-num-01",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Enteros y potencias",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Primero potencias (ojo con el signo) y luego productos y restas.",
    "partes": [
      {
        "etiqueta": "a) $(-3)^2-2\\cdot(-5)$",
        "opciones": [
          "19",
          "-1",
          "4",
          "-19"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $4-(-2)^3$",
        "opciones": [
          "-4",
          "12",
          "4",
          "-12"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$(-3)^2=9$, $2\\cdot(-5)=-10$, luego $9-(-10)=19$."
      },
      {
        "t": "Apartado b",
        "d": "$(-2)^3=-8$, luego $4-(-8)=12$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "2e-num-02",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Operaciones con fracciones",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Calcula y simplifica.",
    "pista": "Busca el común denominador en la suma; para dividir, multiplica por la fracción inversa.",
    "partes": [
      {
        "etiqueta": "a) $\\dfrac{2}{3}-\\dfrac{1}{4}+\\dfrac{1}{2}$",
        "opciones": [
          "$\\frac{5}{6}$",
          "$\\frac{1}{4}$",
          "$\\frac{11}{12}$",
          "$\\frac{9}{12}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\dfrac{2}{5}:\\dfrac{4}{15}$",
        "opciones": [
          "$\\frac{8}{75}$",
          "$\\frac{2}{3}$",
          "$\\frac{5}{2}$",
          "$\\frac{3}{2}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Suma",
        "d": "$\\frac{8-3+6}{12}=\\frac{11}{12}$."
      },
      {
        "t": "División",
        "d": "$\\frac{2}{5}\\cdot\\frac{15}{4}=\\frac{30}{20}=\\frac{3}{2}$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "2e-num-03",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Fracción generatriz",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Transforma en fracción irreducible.",
    "pista": "Un decimal exacto se escribe con denominador $10, 100, \\dots$; uno periódico puro, con $9$ o $99$.",
    "partes": [
      {
        "etiqueta": "a) $0{,}4$",
        "opciones": [
          "$\\frac{2}{5}$",
          "$\\frac{4}{10}$",
          "$\\frac{4}{5}$",
          "$\\frac{2}{10}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $0{,}333\\ldots$",
        "opciones": [
          "$\\frac{3}{10}$",
          "$\\frac{1}{3}$",
          "$\\frac{1}{9}$",
          "$\\frac{3}{9}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Decimal exacto",
        "d": "$0{,}4=\\frac{4}{10}=\\frac{2}{5}$."
      },
      {
        "t": "Periódico puro",
        "d": "$0{,}333\\ldots=\\frac{3}{9}=\\frac{1}{3}$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "2e-alg-01",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Polinomios: suma y valor",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Sean $P(x)=2x^2-3x+1$ y $Q(x)=x^2+x-4$.",
    "pista": "Suma los coeficientes de términos semejantes; para el valor numérico sustituye $x$ por $2$.",
    "partes": [
      {
        "etiqueta": "a) $P(x)+Q(x)$",
        "opciones": [
          "$3x^2-4x-3$",
          "$3x^2-2x+3$",
          "$3x^2-2x-3$",
          "$2x^2-2x-3$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $P(2)$",
        "opciones": [
          "9",
          "-1",
          "5",
          "3"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Suma",
        "d": "$(2+1)x^2+(-3+1)x+(1-4)=3x^2-2x-3$."
      },
      {
        "t": "Valor",
        "d": "$P(2)=2\\cdot 4-3\\cdot 2+1=3$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "2e-alg-02",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Producto de polinomios",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Multiplica.",
    "pista": "Aplica la propiedad distributiva y agrupa términos semejantes.",
    "partes": [
      {
        "etiqueta": "a) $(x+2)(x-3)$",
        "opciones": [
          "$x^2-x-6$",
          "$x^2+x-6$",
          "$x^2-5x-6$",
          "$x^2-6$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $(2x-1)(x+4)$",
        "opciones": [
          "$2x^2-7x-4$",
          "$2x^2+7x-4$",
          "$2x^2+9x-4$",
          "$2x^2+8x-4$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$x^2-3x+2x-6=x^2-x-6$."
      },
      {
        "t": "Apartado b",
        "d": "$2x^2+8x-x-4=2x^2+7x-4$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "2e-alg-03",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Identidades notables",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Desarrolla.",
    "pista": "Recuerda $(a\\pm b)^2=a^2\\pm 2ab+b^2$ y $(a-b)(a+b)=a^2-b^2$.",
    "partes": [
      {
        "etiqueta": "a) $(x+3)^2$",
        "opciones": [
          "$x^2+9$",
          "$x^2+3x+9$",
          "$x^2+6x+9$",
          "$x^2+6x+6$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $(x-5)(x+5)$",
        "opciones": [
          "$x^2+25$",
          "$x^2-10x+25$",
          "$x^2-10$",
          "$x^2-25$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$x^2+2\\cdot x\\cdot 3+3^2=x^2+6x+9$."
      },
      {
        "t": "Apartado b",
        "d": "Diferencia de cuadrados: $x^2-5^2=x^2-25$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "2e-alg-04",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Sacar factor común",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Factoriza.",
    "pista": "Busca el máximo común divisor de los coeficientes y el menor exponente de cada letra.",
    "partes": [
      {
        "etiqueta": "a) $6x^2-9x$",
        "opciones": [
          "$3x(2x-3)$",
          "$3x(2x-9)$",
          "$x(6x-9)$",
          "$3(2x^2-3x)$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $x^3+2x^2$",
        "opciones": [
          "$x^2(x+2x)$",
          "$x^2(x+2)$",
          "$x(x^2+2)$",
          "$x^3(1+2)$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\operatorname{mcd}(6,9)=3$ y factor común $x$: $3x(2x-3)$."
      },
      {
        "t": "Apartado b",
        "d": "Factor común $x^2$: $x^2(x+2)$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "2e-med-01",
    "materia": "2eso",
    "bloque": "medida",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Unidades de capacidad",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Completa.",
    "pista": "$1\\text{ L}=1000\\text{ mL}$.",
    "partes": [
      {
        "etiqueta": "a) $2{,}5$ L en mL",
        "opciones": [
          "250 mL",
          "25000 mL",
          "2500 mL",
          "25 mL"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $750$ mL en litros",
        "opciones": [
          "7,5 L",
          "0,075 L",
          "75 L",
          "0,75 L"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Litros a mililitros",
        "d": "$2{,}5\\cdot 1000=2500$ mL."
      },
      {
        "t": "Mililitros a litros",
        "d": "$750:1000=0{,}75$ L."
      }
    ],
    "truco": "Antes de operar, pasa todas las cantidades a la misma unidad.",
    "errorTipico": "Multiplicar o dividir por 10 en vez de por 100 o 1000 al cambiar de unidad."
  },
  {
    "id": "2e-med-02",
    "materia": "2eso",
    "bloque": "medida",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Volumen y capacidad",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Completa.",
    "pista": "$1\\text{ m}^3=1\\text{ dm}^3\\cdot 1000=1000$ L.",
    "partes": [
      {
        "etiqueta": "a) $1$ m$^3$ en litros",
        "opciones": [
          "1000 L",
          "100 L",
          "10 L",
          "1 000 000 L"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $2$ m$^3$ en litros",
        "opciones": [
          "200 L",
          "2000 L",
          "20 L",
          "2 000 000 L"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$1\\text{ m}^3=1000\\text{ dm}^3=1000$ L."
      },
      {
        "t": "Apartado b",
        "d": "$2\\cdot 1000=2000$ L."
      }
    ],
    "truco": "Antes de operar, pasa todas las cantidades a la misma unidad.",
    "errorTipico": "Multiplicar o dividir por 10 en vez de por 100 o 1000 al cambiar de unidad."
  },
  {
    "id": "2e-geo-01",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Diagonal del rectángulo",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Calcula la diagonal.",
    "pista": "Usa el teorema de Pitágoras: la diagonal es la hipotenusa de los dos lados.",
    "partes": [
      {
        "etiqueta": "a) Rectángulo de $6$ cm y $8$ cm",
        "opciones": [
          "12 cm",
          "14 cm",
          "10 cm",
          "48 cm"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Cuadrado de $5$ cm de lado",
        "opciones": [
          "$5$ cm",
          "$10$ cm",
          "$25$ cm",
          "$5\\sqrt{2}$ cm"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Rectángulo",
        "d": "$d=\\sqrt{6^2+8^2}=\\sqrt{100}=10$ cm."
      },
      {
        "t": "Cuadrado",
        "d": "$d=\\sqrt{5^2+5^2}=\\sqrt{50}=5\\sqrt{2}$ cm."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "2e-geo-02",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Semejanza",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Dos triángulos son semejantes con razón de semejanza $2:3$ (del pequeño al grande).",
    "pista": "Multiplica por $\\frac{3}{2}$ las longitudes del pequeño.",
    "partes": [
      {
        "etiqueta": "a) Si un lado del pequeño mide $6$ cm, ¿cuánto mide el homólogo del grande?",
        "opciones": [
          "9 cm",
          "4 cm",
          "12 cm",
          "8 cm"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Si el perímetro del pequeño es $16$ cm, ¿cuál es el del grande?",
        "opciones": [
          "10,7 cm",
          "24 cm",
          "32 cm",
          "20 cm"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$6\\cdot\\frac{3}{2}=9$ cm."
      },
      {
        "t": "Apartado b",
        "d": "$16\\cdot\\frac{3}{2}=24$ cm."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "2e-fun-01",
    "materia": "2eso",
    "bloque": "funciones",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Interpretar una tabla",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "El coste de $x$ entradas es $y$, con los datos: $(1,5)$, $(2,10)$, $(3,15)$.",
    "pista": "Divide el coste entre el número de entradas para ver cuánto vale cada una.",
    "partes": [
      {
        "etiqueta": "a) Expresión de la función",
        "opciones": [
          "$y=5x$",
          "$y=x+5$",
          "$y=x/5$",
          "$y=5+x^2$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Coste de $6$ entradas",
        "opciones": [
          "11 €",
          "30 €",
          "25 €",
          "60 €"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Relación",
        "d": "Cada entrada cuesta $5$ €: $y=5x$."
      },
      {
        "t": "Valor",
        "d": "$y=5\\cdot 6=30$ €."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "2e-fun-02",
    "materia": "2eso",
    "bloque": "funciones",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Función afín",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Para $y=2x+1$:",
    "pista": "En $y=mx+n$, la pendiente es $m$ y la ordenada en el origen es $n$.",
    "partes": [
      {
        "etiqueta": "a) Pendiente",
        "opciones": [
          "1",
          "-2",
          "2",
          "$1/2$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Valor de $y$ cuando $x=3$",
        "opciones": [
          "5",
          "6",
          "9",
          "7"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Pendiente",
        "d": "$m=2$ y ordenada $n=1$."
      },
      {
        "t": "Valor",
        "d": "$y=2\\cdot 3+1=7$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "2e-est-01",
    "materia": "2eso",
    "bloque": "estadistica",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Media, moda y mediana",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Para los datos $3, 5, 5, 6, 8$:",
    "pista": "Ordena los datos, suma para la media y localiza el central para la mediana.",
    "partes": [
      {
        "etiqueta": "a) Media",
        "opciones": [
          "5",
          "4,5",
          "5,4",
          "6"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Moda",
        "opciones": [
          "3",
          "6",
          "5,4",
          "5"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) Mediana",
        "opciones": [
          "5",
          "6",
          "5,4",
          "4"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Media",
        "d": "$\\frac{3+5+5+6+8}{5}=\\frac{27}{5}=5{,}4$."
      },
      {
        "t": "Moda y mediana",
        "d": "La moda es $5$ (se repite dos veces) y la mediana el tercer dato ordenado: $5$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "2e-est-02",
    "materia": "2eso",
    "bloque": "estadistica",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Frecuencia relativa",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Calcula la frecuencia relativa y el porcentaje.",
    "pista": "Frecuencia relativa $= \\frac{\\text{frecuencia}}{\\text{total}}$; multiplica por $100$ para el porcentaje.",
    "partes": [
      {
        "etiqueta": "a) $8$ sobre $40$",
        "opciones": [
          "$0{,}8=80\\%$",
          "$0{,}2=20\\%$",
          "$0{,}4=40\\%$",
          "$0{,}02=2\\%$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) $15$ sobre $60$",
        "opciones": [
          "$0{,}15=15\\%$",
          "$0{,}5=50\\%$",
          "$0{,}25=25\\%$",
          "$0{,}4=40\\%$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$8/40=0{,}2=20\\%$."
      },
      {
        "t": "Apartado b",
        "d": "$15/60=0{,}25=25\\%$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "2e-pro-01",
    "materia": "2eso",
    "bloque": "probabilidad",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Laplace con una baraja",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Se extrae una carta de una baraja española de $40$ cartas.",
    "pista": "Casos favorables entre $40$ cartas posibles.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de que sea un rey",
        "opciones": [
          "$\\frac{1}{4}$",
          "$\\frac{4}{10}$",
          "$\\frac{1}{40}$",
          "$\\frac{1}{10}$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Probabilidad de que sea de copas",
        "opciones": [
          "$\\frac{1}{4}$",
          "$\\frac{1}{10}$",
          "$\\frac{1}{40}$",
          "$\\frac{4}{40}$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Rey",
        "d": "Hay $4$ reyes: $\\frac{4}{40}=\\frac{1}{10}$."
      },
      {
        "t": "Copas",
        "d": "Hay $10$ cartas de copas: $\\frac{10}{40}=\\frac{1}{4}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "2e-pro-02",
    "materia": "2eso",
    "bloque": "probabilidad",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Bolas sin reemplazo",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "En una bolsa hay $3$ bolas rojas y $2$ verdes. Se saca una bola.",
    "pista": "Hay $5$ bolas en total.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de que sea roja",
        "opciones": [
          "$\\frac{2}{5}$",
          "$\\frac{3}{5}$",
          "$\\frac{3}{2}$",
          "$\\frac{1}{5}$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Probabilidad de que sea verde",
        "opciones": [
          "$\\frac{3}{5}$",
          "$\\frac{2}{3}$",
          "$\\frac{2}{5}$",
          "$\\frac{1}{2}$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Roja",
        "d": "$3$ de $5$: $\\frac{3}{5}$."
      },
      {
        "t": "Verde",
        "d": "$2$ de $5$: $\\frac{2}{5}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "2e-num-12",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Potencias sin piedad",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Calienta motores con potencias y raíces.",
    "pista": "Exponente negativo: dale la vuelta a la base. Potencia de potencia: multiplica exponentes.",
    "partes": [
      {
        "etiqueta": "a) $2^{-3}$",
        "opciones": [
          "$-8$",
          "$-6$",
          "$\\frac{1}{8}$",
          "$8$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $(-3)^2$",
        "opciones": [
          "$-9$",
          "$6$",
          "$-6$",
          "$9$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) $\\sqrt{81}+2^3$",
        "opciones": [
          "17",
          "15",
          "25",
          "35"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$2^{-3}=\\frac{1}{2^3}=\\frac{1}{8}$."
      },
      {
        "t": "b",
        "d": "$(-3)^2=9$."
      },
      {
        "t": "c",
        "d": "$9+8=17$."
      }
    ],
    "truco": "Potencia negativa no es número negativo: es «uno dividido entre».",
    "errorTipico": "Creer que $(-3)^2=-9$ o que $2^{-3}=-8$."
  },
  {
    "id": "2e-med-06",
    "materia": "2eso",
    "bloque": "medida",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Longitud, masa y tiempo: nivel básico",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Cambios de unidades de los que caen seguro.",
    "pista": "De km a m se multiplica por $1000$; de g a kg se divide entre $1000$. Una hora tiene $60$ minutos.",
    "partes": [
      {
        "etiqueta": "a) $1,5$ km en metros",
        "opciones": [
          "1500 m",
          "150 m",
          "15000 m",
          "0,15 m"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $750$ g en kilogramos",
        "opciones": [
          "0,075 kg",
          "0,75 kg",
          "7,5 kg",
          "75 kg"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) $2$ h $30$ min en minutos",
        "opciones": [
          "120 min",
          "130 min",
          "150 min",
          "230 min"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$1,5\\cdot 1000=1500$ m."
      },
      {
        "t": "b",
        "d": "$750:1000=0,75$ kg."
      },
      {
        "t": "c",
        "d": "$2\\cdot 60+30=150$ min."
      }
    ],
    "truco": "Longitud y masa van de $1000$ en $1000$. El tiempo va de $60$ en $60$, y ahí no perdona.",
    "errorTipico": "Mover la coma al revés o contar $100$ minutos en una hora y media."
  }
]
  );
})();
