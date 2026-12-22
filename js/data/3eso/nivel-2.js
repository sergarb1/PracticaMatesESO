/* ESO Mates — Matemáticas · 3º ESO — Nivel medio (nivel 2) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "3e-num-03",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Simplificar radicales",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Simplifica.",
    "pista": "Factoriza el radicando y saca fuera cuadrados perfectos; para multiplicar raíces, junta los radicandos.",
    "partes": [
      {
        "etiqueta": "a) $\\sqrt{72}$",
        "opciones": [
          "$6\\sqrt{2}$",
          "$2\\sqrt{6}$",
          "$8\\sqrt{2}$",
          "$36\\sqrt{2}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $\\sqrt{2}\\cdot\\sqrt{8}$",
        "opciones": [
          "$2\\sqrt{2}$",
          "4",
          "16",
          "$\\sqrt{10}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\sqrt{72}=\\sqrt{36\\cdot 2}=6\\sqrt{2}$."
      },
      {
        "t": "Apartado b",
        "d": "$\\sqrt{2\\cdot 8}=\\sqrt{16}=4$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "3e-num-04",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Potencias de exponente fraccionario",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "$a^{1/n}=\\sqrt[n]{a}$: busca el número que elevado a $n$ da $a$.",
    "partes": [
      {
        "etiqueta": "a) $8^{1/3}$",
        "opciones": [
          "4",
          "3",
          "2",
          "$\\frac{8}{3}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $16^{1/2}$",
        "opciones": [
          "8",
          "2",
          "$\\frac{16}{2}$",
          "4"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$2^3=8$, luego $8^{1/3}=2$."
      },
      {
        "t": "Apartado b",
        "d": "$4^2=16$, luego $16^{1/2}=4$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "3e-num-05",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Notación científica",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Divide los números y resta los exponentes. Para números pequeños el exponente es negativo.",
    "partes": [
      {
        "etiqueta": "a) $(4\\cdot 10^6):(2\\cdot 10^2)$",
        "opciones": [
          "$2\\cdot 10^4$",
          "$2\\cdot 10^3$",
          "$2\\cdot 10^8$",
          "$2\\cdot 10^{12}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $0{,}00032$ en notación científica",
        "opciones": [
          "$3{,}2\\cdot 10^4$",
          "$3{,}2\\cdot 10^{-4}$",
          "$32\\cdot 10^{-5}$",
          "$3{,}2\\cdot 10^{-5}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "División",
        "d": "$4:2=2$ y $10^{6-2}=10^4$: $2\\cdot 10^4$."
      },
      {
        "t": "Número pequeño",
        "d": "$0{,}00032=3{,}2\\cdot 10^{-4}$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "3e-num-07",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Porcentajes",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Multiplica por el factor de cada variación: subir un $20\\%$ es multiplicar por $1{,}20$.",
    "partes": [
      {
        "etiqueta": "a) Un precio de $100$ € sube primero un $20\\%$ y después un $30\\%$. ¿Precio final?",
        "opciones": [
          "156 €",
          "150 €",
          "152 €",
          "130 €"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Precio final de $80$ € con un $15\\%$ de rebaja",
        "opciones": [
          "65 €",
          "68 €",
          "12 €",
          "92 €"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$100\\cdot 1{,}20\\cdot 1{,}30=156$ €."
      },
      {
        "t": "Apartado b",
        "d": "$80\\cdot 0{,}85=68$ €."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "3e-alg-02",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "División de polinomios",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Divide $x^3+2x^2-5x+2$ entre $x-1$.",
    "pista": "Usa la regla de Ruffini con $x=1$ o la división larga.",
    "partes": [
      {
        "etiqueta": "a) Cociente",
        "opciones": [
          "$x^2+3x-2$",
          "$x^2+3x+2$",
          "$x^2-x+2$",
          "$x^2+2x-2$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Resto",
        "opciones": [
          "1",
          "0",
          "2",
          "-2"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Ruffini",
        "d": "Coeficientes $1, 2, -5, 2$; bajamos $1$, multiplicamos por $1$ y sumamos."
      },
      {
        "t": "Cociente y resto",
        "d": "Cociente $x^2+3x-2$ y resto $0$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "3e-alg-03",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Teorema del resto",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Calcula el resto de dividir $P(x)=x^3-2x+5$ entre $x-2$.",
    "pista": "El resto de dividir entre $x-a$ es $P(a)$; un factor anula el polinomio.",
    "partes": [
      {
        "etiqueta": "a) Resto",
        "opciones": [
          "5",
          "1",
          "9",
          "7"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) ¿Es $x-1$ un factor de $P(x)$?",
        "opciones": [
          "Sí, porque $P(1)=0$",
          "Sí, porque el resto es 1",
          "No, porque $P(1)=1$",
          "No, porque $P(1)=4\\ne 0$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$P(2)=8-4+5=9$."
      },
      {
        "t": "Apartado b",
        "d": "$P(1)=1-2+5=4\\neq 0$, luego $x-1$ no es factor."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "3e-alg-04",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Factorización de polinomios",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Factoriza $x^3-6x^2+11x-6$.",
    "pista": "Prueba divisores del término independiente con el teorema del resto.",
    "partes": [
      {
        "etiqueta": "a) Raíces",
        "opciones": [
          "$x=1$, $x=2$ y $x=3$",
          "$x=-1$, $x=-2$ y $x=-3$",
          "$x=1$, $x=2$ y $x=-3$",
          "$x=1$, $x=3$ y $x=6$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Factorización",
        "opciones": [
          "$(x+1)(x+2)(x+3)$",
          "$(x-1)(x-2)(x-3)$",
          "$(x-1)(x-2)(x+3)$",
          "$(x-1)(x-3)(x-6)$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Raíces",
        "d": "$P(1)=0$, $P(2)=0$ y $P(3)=0$."
      },
      {
        "t": "Factores",
        "d": "$x^3-6x^2+11x-6=(x-1)(x-2)(x-3)$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "3e-alg-05",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Fracciones algebraicas",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Simplifica.",
    "pista": "Factoriza numerador y denominador y cancela los factores comunes.",
    "partes": [
      {
        "etiqueta": "a) $\\dfrac{x^2-9}{x^2+3x}$",
        "opciones": [
          "$\\frac{x-9}{x}$",
          "$\\frac{x+3}{x}$",
          "$\\frac{x-3}{x}$",
          "$\\frac{x-3}{x+3}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\dfrac{x^2-4x+4}{x-2}$",
        "opciones": [
          "$x+2$",
          "$\\frac{x-2}{x+2}$",
          "$x-4$",
          "$x-2$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\frac{(x-3)(x+3)}{x(x+3)}=\\frac{x-3}{x}$."
      },
      {
        "t": "Apartado b",
        "d": "$\\frac{(x-2)^2}{x-2}=x-2$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "3e-alg-06",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Ecuación de segundo grado",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Resuelve $2x^2-7x+3=0$.",
    "pista": "Usa $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$ con $a=2$, $b=-7$, $c=3$.",
    "partes": [
      {
        "etiqueta": "a) Discriminante",
        "opciones": [
          "25",
          "49",
          "7",
          "-25"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Soluciones",
        "opciones": [
          "$x=-3$ y $x=-\\frac{1}{2}$",
          "$x=3$ y $x=\\frac{1}{2}$",
          "$x=3$ y $x=2$",
          "$x=1$ y $x=\\frac{3}{2}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Discriminante",
        "d": "$\\Delta=(-7)^2-4\\cdot 2\\cdot 3=49-24=25$."
      },
      {
        "t": "Soluciones",
        "d": "$x=\\frac{7\\pm 5}{4}$: $x=3$ y $x=\\frac{1}{2}$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "3e-alg-07",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Ecuación bicuadrada",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Resuelve $x^4-5x^2+4=0$.",
    "pista": "Haz el cambio $t=x^2$, resuelve la ecuación de segundo grado y despeja $x$.",
    "partes": [
      {
        "etiqueta": "a) Valores de $t=x^2$",
        "opciones": [
          "$t=-1$ y $t=-4$",
          "$t=2$ y $t=3$",
          "$t=1$ y $t=4$",
          "$t=1$ y $t=5$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Soluciones de $x$",
        "opciones": [
          "$x=\\pm 1$ y $x=\\pm 4$",
          "$x=1$ y $x=2$",
          "$x=\\pm 2$",
          "$x=\\pm 1$ y $x=\\pm 2$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Cambio",
        "d": "$t^2-5t+4=0\\Rightarrow t=1$ o $t=4$."
      },
      {
        "t": "Despejar $x$",
        "d": "$x^2=1\\Rightarrow x=\\pm 1$; $x^2=4\\Rightarrow x=\\pm 2$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "3e-alg-08",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Inecuaciones de primer grado",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Despeja la incógnita; si divides por un número negativo, cambia el sentido de la desigualdad.",
    "partes": [
      {
        "etiqueta": "a) $3x-5<7$",
        "opciones": [
          "$x<4$",
          "$x>4$",
          "$x<2$",
          "$x>-4$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $-2x+4\\ge 0$",
        "opciones": [
          "$x\\ge 2$",
          "$x\\le 2$",
          "$x\\le -2$",
          "$x>-2$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$3x<12\\Rightarrow x<4$."
      },
      {
        "t": "Apartado b",
        "d": "$-2x\\ge -4\\Rightarrow x\\le 2$ (al dividir por $-2$ cambia el signo)."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "3e-alg-09",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sistemas de ecuaciones",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Resuelve $\\begin{cases}3x+2y=16\\\\ x-y=2\\end{cases}$.",
    "pista": "Despeja $x=y+2$ de la segunda y sustituye en la primera.",
    "partes": [
      {
        "etiqueta": "a) Valor de $x$",
        "opciones": [
          "x=2",
          "x=3",
          "$x=4$",
          "x=5"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Valor de $y$",
        "opciones": [
          "y=4",
          "y=1",
          "y=3",
          "$y=2$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Sustituir",
        "d": "$3(y+2)+2y=16\\Rightarrow 5y+6=16\\Rightarrow y=2$."
      },
      {
        "t": "Hallar $x$",
        "d": "$x=2+2=4$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "3e-geo-02",
    "materia": "3eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Semejanza de triángulos",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Dos triángulos son semejantes. Los lados del pequeño miden $6, 8$ y $10$ cm y la razón de semejanza es $1{,}5$.",
    "pista": "Multiplica cada longitud por la razón de semejanza.",
    "partes": [
      {
        "etiqueta": "a) Lado homólogo del lado de $8$ cm en el grande",
        "opciones": [
          "9 cm",
          "10,5 cm",
          "16 cm",
          "12 cm"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Perímetro del triángulo grande",
        "opciones": [
          "36 cm",
          "24 cm",
          "32 cm",
          "54 cm"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$8\\cdot 1{,}5=12$ cm."
      },
      {
        "t": "Apartado b",
        "d": "Perímetro pequeño $=24$ cm; $24\\cdot 1{,}5=36$ cm."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "3e-geo-03",
    "materia": "3eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Área de figuras planas",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Triángulo: $b\\cdot h/2$. Trapecio: $(B+b)\\cdot h/2$.",
    "partes": [
      {
        "etiqueta": "a) Triángulo de base $14$ cm y altura $9$ cm",
        "opciones": [
          "126 cm²",
          "63 cm²",
          "23 cm²",
          "31,5 cm²"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Trapecio de bases $6$ cm y $10$ cm y altura $7$ cm",
        "opciones": [
          "112 cm²",
          "42 cm²",
          "56 cm²",
          "70 cm²"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Triángulo",
        "d": "$\\frac{14\\cdot 9}{2}=63\\text{ cm}^2$."
      },
      {
        "t": "Trapecio",
        "d": "$\\frac{(6+10)\\cdot 7}{2}=56\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "3e-geo-04",
    "materia": "3eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Círculo: longitud y área",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Con $\\pi\\approx 3{,}14$ y radio $7$ cm:",
    "pista": "$L=2\\pi r$ y $A=\\pi r^2$.",
    "partes": [
      {
        "etiqueta": "a) Longitud de la circunferencia",
        "opciones": [
          "21,98 cm",
          "153,86 cm",
          "87,92 cm",
          "43,96 cm"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Área del círculo",
        "opciones": [
          "153,86 cm²",
          "43,96 cm²",
          "100,8 cm²",
          "1538,6 cm²"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Longitud",
        "d": "$L=2\\cdot 3{,}14\\cdot 7=43{,}96$ cm."
      },
      {
        "t": "Área",
        "d": "$A=3{,}14\\cdot 49=153{,}86\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "3e-geo-05",
    "materia": "3eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Volumen y superficie de la esfera",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Con $\\pi\\approx 3{,}14$, una esfera de radio $5$ cm.",
    "pista": "$V=\\frac{4}{3}\\pi r^3$ y $S=4\\pi r^2$.",
    "partes": [
      {
        "etiqueta": "a) Volumen",
        "opciones": [
          "314 cm³",
          "523,33 cm³",
          "157 cm³",
          "5233,3 cm³"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Superficie",
        "opciones": [
          "523,33 cm²",
          "157 cm²",
          "314 cm²",
          "78,5 cm²"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Volumen",
        "d": "$V=\\frac{4}{3}\\cdot 3{,}14\\cdot 125\\approx 523{,}33\\text{ cm}^3$."
      },
      {
        "t": "Superficie",
        "d": "$S=4\\cdot 3{,}14\\cdot 25=314\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "3e-geo-06",
    "materia": "3eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Cilindro y cono",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Con $\\pi\\approx 3{,}14$:",
    "pista": "Cilindro: $\\pi r^2h$. Cono: un tercio del cilindro con la misma base y altura.",
    "partes": [
      {
        "etiqueta": "a) Volumen de un cilindro de radio $4$ cm y altura $9$ cm",
        "opciones": [
          "113,04 cm³",
          "150,72 cm³",
          "4521,6 cm³",
          "452,16 cm³"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Volumen del cono con el mismo radio y altura",
        "opciones": [
          "150,72 cm³",
          "452,16 cm³",
          "37,68 cm³",
          "301,44 cm³"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Cilindro",
        "d": "$V=3{,}14\\cdot 16\\cdot 9=452{,}16\\text{ cm}^3$."
      },
      {
        "t": "Cono",
        "d": "$V=\\frac{452{,}16}{3}=150{,}72\\text{ cm}^3$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "3e-fun-02",
    "materia": "3eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Recta por dos puntos",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "La recta pasa por $A(2,1)$ y $B(4,7)$.",
    "pista": "Primero la pendiente con los dos puntos; luego sustituye uno para hallar la ordenada.",
    "partes": [
      {
        "etiqueta": "a) Pendiente",
        "opciones": [
          "2",
          "6",
          "$1/3$",
          "3"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Ecuación",
        "opciones": [
          "$y=3x-5$",
          "$y=3x+5$",
          "$y=2x-3$",
          "$y=3x-1$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Pendiente",
        "d": "$m=\\frac{7-1}{4-2}=\\frac{6}{2}=3$."
      },
      {
        "t": "Ecuación",
        "d": "$1=3\\cdot 2+n\\Rightarrow n=-5$: $y=3x-5$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "3e-fun-03",
    "materia": "3eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Vértice de una parábola",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Para $y=x^2-4x+3$:",
    "pista": "El vértice está en $x=-\\frac{b}{2a}$; los cortes con el eje $x$ resuelven $y=0$.",
    "partes": [
      {
        "etiqueta": "a) Vértice",
        "opciones": [
          "$(-2,-1)$",
          "$(2,-1)$",
          "$(2,1)$",
          "$(4,3)$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Eje de simetría",
        "opciones": [
          "$x=-2$",
          "$y=2$",
          "$x=2$",
          "$x=4$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) Cortes con el eje $x$",
        "opciones": [
          "$(-1,0)$ y $(-3,0)$",
          "$(0,3)$ y $(2,-1)$",
          "$(1,0)$ y $(4,0)$",
          "$(1,0)$ y $(3,0)$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Vértice",
        "d": "$x=\\frac{4}{2}=2$, $y=2^2-4\\cdot 2+3=-1$."
      },
      {
        "t": "Cortes",
        "d": "$x^2-4x+3=0\\Rightarrow x=1$ o $x=3$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "3e-fun-04",
    "materia": "3eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Dominio y recorrido",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Para $f(x)=\\sqrt{x-2}$:",
    "pista": "Una raíz cuadrada exige que lo de dentro sea mayor o igual que cero, y su resultado nunca es negativo.",
    "partes": [
      {
        "etiqueta": "a) Dominio",
        "opciones": [
          "$[2,+\\infty)$",
          "$(-\\infty,2]$",
          "$(2,+\\infty)$",
          "$\\mathbb{R}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Recorrido",
        "opciones": [
          "$(-\\infty,0]$",
          "$[0,+\\infty)$",
          "$[2,+\\infty)$",
          "$\\mathbb{R}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Dominio",
        "d": "$x-2\\ge 0\\Rightarrow x\\ge 2$: $[2,+\\infty)$."
      },
      {
        "t": "Recorrido",
        "d": "La raíz da valores $\\ge 0$: $[0,+\\infty)$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "3e-fun-05",
    "materia": "3eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Proporcionalidad inversa",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "La función $y=\\dfrac{k}{x}$ pasa por el punto $(2,6)$.",
    "pista": "Sustituye el punto para hallar $k$: $k=x\\cdot y$.",
    "partes": [
      {
        "etiqueta": "a) Valor de $k$",
        "opciones": [
          "3",
          "8",
          "12",
          "6"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Valor de $y$ cuando $x=3$",
        "opciones": [
          "6",
          "36",
          "2",
          "4"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Constante",
        "d": "$k=2\\cdot 6=12$."
      },
      {
        "t": "Valor",
        "d": "$y=\\frac{12}{3}=4$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "3e-suc-02",
    "materia": "3eso",
    "bloque": "sucesiones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sucesión geométrica",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Observa $3, 6, 12, 24, \\dots$",
    "pista": "Cada término se obtiene multiplicando por $2$: $a_n=a_1\\cdot r^{n-1}$.",
    "partes": [
      {
        "etiqueta": "a) Razón",
        "opciones": [
          "3",
          "2",
          "6",
          "$1/2$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Término $a_6$",
        "opciones": [
          "48",
          "192",
          "96",
          "64"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Razón",
        "d": "$6:3=2$."
      },
      {
        "t": "Sexto término",
        "d": "$a_6=3\\cdot 2^5=96$."
      }
    ],
    "truco": "Comprueba la diferencia o el cociente entre términos consecutivos.",
    "errorTipico": "Confundir la razón con el primer término o usar n en vez de n−1."
  },
  {
    "id": "3e-suc-03",
    "materia": "3eso",
    "bloque": "sucesiones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sucesión por recurrencia",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "$a_1=2$ y $a_{n+1}=2a_n+1$.",
    "pista": "Calcula término a término empezando por $a_1=2$.",
    "partes": [
      {
        "etiqueta": "a) Tercer término",
        "opciones": [
          "9",
          "7",
          "5",
          "11"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Cuarto término",
        "opciones": [
          "23",
          "21",
          "15",
          "11"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Tercer término",
        "d": "$a_2=2\\cdot 2+1=5$; $a_3=2\\cdot 5+1=11$."
      },
      {
        "t": "Cuarto término",
        "d": "$a_4=2\\cdot 11+1=23$."
      }
    ],
    "truco": "Comprueba la diferencia o el cociente entre términos consecutivos.",
    "errorTipico": "Confundir la razón con el primer término o usar n en vez de n−1."
  },
  {
    "id": "3e-est-03",
    "materia": "3eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Tabla de frecuencias",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Valores $x_i$: $0$ (frecuencia $2$), $1$ ($5$), $2$ ($3$).",
    "pista": "Multiplica cada valor por su frecuencia; el que más se repite es la moda.",
    "partes": [
      {
        "etiqueta": "a) Número total de datos",
        "opciones": [
          "6",
          "8",
          "10",
          "12"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Media",
        "opciones": [
          "1",
          "1,2",
          "1,5",
          "1,1"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) Moda",
        "opciones": [
          "1",
          "0",
          "2",
          "1,1"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Total",
        "d": "$2+5+3=10$."
      },
      {
        "t": "Media",
        "d": "$\\frac{0\\cdot 2+1\\cdot 5+2\\cdot 3}{10}=\\frac{11}{10}=1{,}1$."
      },
      {
        "t": "Moda",
        "d": "El valor $1$ tiene la frecuencia mayor ($5$)."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "3e-est-04",
    "materia": "3eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Varianza y desviación típica",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Para los datos $1, 2, 3, 4, 5$:",
    "pista": "La media es $3$; resta la media a cada dato, eleva al cuadrado, suma y divide entre $5$.",
    "partes": [
      {
        "etiqueta": "a) Varianza",
        "opciones": [
          "2,5",
          "2",
          "10",
          "$\\sqrt{2}$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Desviación típica",
        "opciones": [
          "2",
          "4",
          "$\\sqrt{2}\\approx 1{,}41$",
          "1,5"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Media",
        "d": "$\\bar x=3$."
      },
      {
        "t": "Varianza",
        "d": "$\\sigma^2=\\frac{(1-3)^2+(2-3)^2+0^2+1^2+2^2}{5}=\\frac{10}{5}=2$."
      },
      {
        "t": "Desviación típica",
        "d": "$\\sigma=\\sqrt{2}\\approx 1{,}41$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "3e-est-05",
    "materia": "3eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Gráfico de sectores",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "En un gráfico de sectores de $360^\\circ$:",
    "pista": "$360^\\circ$ corresponden al $100\\%$, luego $1\\%$ son $3{,}6^\\circ$.",
    "partes": [
      {
        "etiqueta": "a) ¿Qué porcentaje representa un sector de $90^\\circ$?",
        "opciones": [
          "$90\\%$",
          "$30\\%$",
          "$20\\%$",
          "$25\\%$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) ¿Cuántos grados mide un sector del $20\\%$?",
        "opciones": [
          "$72^\\circ$",
          "$20^\\circ$",
          "$36^\\circ$",
          "$90^\\circ$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\frac{90}{360}\\cdot 100=25\\%$."
      },
      {
        "t": "Apartado b",
        "d": "$0{,}20\\cdot 360=72^\\circ$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "3e-pro-01",
    "materia": "3eso",
    "bloque": "probabilidad",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sucesos incompatibles",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "$A$ y $B$ son incompatibles, con $P(A)=0{,}3$ y $P(B)=0{,}45$.",
    "pista": "Si son incompatibles, no pueden ocurrir a la vez.",
    "partes": [
      {
        "etiqueta": "a) $P(A\\cup B)$",
        "opciones": [
          "0,135",
          "0,15",
          "0,7",
          "0,75"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) $P(A\\cap B)$",
        "opciones": [
          "0",
          "0,135",
          "0,15",
          "0,3"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Intersección",
        "d": "$P(A\\cap B)=0$."
      },
      {
        "t": "Unión",
        "d": "$P(A\\cup B)=0{,}3+0{,}45=0{,}75$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "3e-pro-02",
    "materia": "3eso",
    "bloque": "probabilidad",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sucesos independientes",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "$A$ y $B$ son independientes, con $P(A)=0{,}5$ y $P(B)=0{,}4$.",
    "pista": "Si son independientes, $P(A\\cap B)=P(A)\\cdot P(B)$; después usa $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.",
    "partes": [
      {
        "etiqueta": "a) $P(A\\cap B)$",
        "opciones": [
          "0,9",
          "0,2",
          "0,1",
          "0,45"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) $P(A\\cup B)$",
        "opciones": [
          "0,9",
          "0,2",
          "0,7",
          "0,45"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Intersección",
        "d": "$P(A\\cap B)=0{,}5\\cdot 0{,}4=0{,}2$."
      },
      {
        "t": "Unión",
        "d": "$0{,}5+0{,}4-0{,}2=0{,}7$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "3e-pro-03",
    "materia": "3eso",
    "bloque": "probabilidad",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Extracciones sin reemplazo",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "En una urna hay $4$ bolas rojas y $3$ azules. Se extraen dos bolas sin devolver la primera.",
    "pista": "Después de sacar una bola quedan $6$ bolas; usa el diagrama de árbol.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de que las dos sean rojas",
        "opciones": [
          "$\\frac{4}{7}$",
          "$\\frac{16}{49}$",
          "$\\frac{1}{2}$",
          "$\\frac{2}{7}$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Probabilidad de que la primera sea roja y la segunda azul",
        "opciones": [
          "$\\frac{2}{7}$",
          "$\\frac{12}{49}$",
          "$\\frac{3}{7}$",
          "$\\frac{4}{7}$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Dos rojas",
        "d": "$\\frac{4}{7}\\cdot\\frac{3}{6}=\\frac{12}{42}=\\frac{2}{7}$."
      },
      {
        "t": "Roja y azul",
        "d": "$\\frac{4}{7}\\cdot\\frac{3}{6}=\\frac{2}{7}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "3e-pro-04",
    "materia": "3eso",
    "bloque": "probabilidad",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Probabilidad experimental",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Se lanza una moneda $50$ veces y salen $15$ caras.",
    "pista": "Frecuencia relativa $= \\frac{\\text{veces que sale}}{\\text{total de lanzamientos}}$.",
    "partes": [
      {
        "etiqueta": "a) Frecuencia relativa de cara",
        "opciones": [
          "0,15",
          "0,3",
          "0,5",
          "0,35"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Si se lanza $200$ veces, ¿cuántas caras se esperan según esta frecuencia?",
        "opciones": [
          "15",
          "100",
          "60",
          "80"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\frac{15}{50}=0{,}3$."
      },
      {
        "t": "Apartado b",
        "d": "$0{,}3\\cdot 200=60$ caras."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "3e-num-13",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Radicales y fracciones",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Operaciones de nivel medio. Sin miedo.",
    "pista": "Para sumar radicales tienen que ser semejantes: mismo índice y mismo radicando.",
    "partes": [
      {
        "etiqueta": "a) $\\sqrt{8}+\\sqrt{18}$",
        "opciones": [
          "$\\sqrt{26}$",
          "$6\\sqrt{2}$",
          "$5\\sqrt{2}$",
          "$2\\sqrt{5}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\frac{2}{\\sqrt{3}}$ racionalizado",
        "opciones": [
          "$2\\sqrt{3}$",
          "$\\frac{\\sqrt{3}}{3}$",
          "$\\frac{3}{2\\sqrt{3}}$",
          "$\\frac{2\\sqrt{3}}{3}$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) $(\\sqrt{5})^2+(\\sqrt{3})^2$",
        "opciones": [
          "8",
          "2",
          "15",
          "16"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$\\sqrt8=2\\sqrt2$ y $\\sqrt{18}=3\\sqrt2$; suma: $5\\sqrt2$."
      },
      {
        "t": "b",
        "d": "Multiplica arriba y abajo por $\\sqrt3$: $\\frac{2\\sqrt3}{3}$."
      },
      {
        "t": "c",
        "d": "$5+3=8$."
      }
    ],
    "truco": "Antes de sumar radicales, saca factores fuera de la raíz. Y para quitar una raíz de abajo, multiplica arriba y abajo.",
    "errorTipico": "Sumar radicandos ($\\sqrt8+\\sqrt{18}=\\sqrt{26}$) o no multiplicar arriba y abajo al racionalizar."
  },
  {
    "id": "3e-alg-11",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Ecuación de 2º grado e inecuación",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Resuelve sin que se te escape ninguna solución.",
    "pista": "Si no hay dos números que sumen y multipliquen, usa la fórmula de la ecuación de 2º grado.",
    "partes": [
      {
        "etiqueta": "a) Soluciones de $x^2-7x+10=0$",
        "opciones": [
          "$-2$ y $-5$",
          "2 y 5",
          "1 y 10",
          "$-1$ y $-10$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Soluciones de $x^2-4x=0$",
        "opciones": [
          "Solo 4",
          "Solo 0",
          "0 y 4",
          "0 y $-4$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) Solución de $2x-6>0$",
        "opciones": [
          "$x<3$",
          "$x>-3$",
          "$x>6$",
          "$x>3$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$(x-2)(x-5)=0\\Rightarrow x=2$ o $x=5$."
      },
      {
        "t": "b",
        "d": "Saca factor común: $x(x-4)=0\\Rightarrow x=0$ o $x=4$."
      },
      {
        "t": "c",
        "d": "$2x>6\\Rightarrow x>3$."
      }
    ],
    "truco": "En inecuaciones, si divides o multiplicas por un negativo, cambia el signo de la desigualdad.",
    "errorTipico": "Perder la solución $x=0$ al dividir por $x$ sin pensarlo."
  },
  {
    "id": "3e-geo-09",
    "materia": "3eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Semejanza y esfera",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Dos triángulos semejantes y una esfera de radio $3$ cm.",
    "pista": "Escala de longitud $k$, de área $k^2$, de volumen $k^3$.",
    "partes": [
      {
        "etiqueta": "a) En un triángulo de lados $3,4,5$, el homólogo del lado $3$ mide $9$ en el otro. ¿Cuánto mide el homólogo de $4$?",
        "opciones": [
          "12 cm",
          "8 cm",
          "10 cm",
          "15 cm"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Razón de áreas si la de longitud es $k=3$",
        "opciones": [
          "3",
          "9",
          "6",
          "27"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) Volumen de la esfera de radio $3$ cm",
        "opciones": [
          "$12\\pi\\ \\text{cm}^3$",
          "$27\\pi\\ \\text{cm}^3$",
          "$36\\pi\\ \\text{cm}^3$",
          "$108\\pi\\ \\text{cm}^3$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "La razón es $9:3=3$; el homólogo de $4$ mide $4\\cdot 3=12$ cm."
      },
      {
        "t": "b",
        "d": "Área: $k^2=3^2=9$."
      },
      {
        "t": "c",
        "d": "$V=\\frac{4}{3}\\pi\\cdot 3^3=36\\pi\\ \\text{cm}^3$."
      }
    ],
    "truco": "Antes de tocar el volumen, pregunta: ¿longitud, área o volumen? Cada uno va con su potencia de $k$.",
    "errorTipico": "Multiplicar el área por $k$ en vez de por $k^2$ u olvidar el $\\frac{4}{3}$ en la esfera."
  },
  {
    "id": "3e-suc-05",
    "materia": "3eso",
    "bloque": "sucesiones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sucesiones en racha",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Observa los patrones y no pierdas la cuenta.",
    "pista": "En una aritmética se suma siempre lo mismo; en una geométrica se multiplica.",
    "partes": [
      {
        "etiqueta": "a) Término $20$ de $4,7,10,13,\\dots$",
        "opciones": [
          "58",
          "60",
          "64",
          "61"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Término general de $3,6,12,24,\\dots$",
        "opciones": [
          "$3\\cdot 2^{n-1}$",
          "$3\\cdot 2^{n}$",
          "$2\\cdot 3^{n-1}$",
          "$3^n$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "c) Suma de los $10$ primeros de $2,4,6,8,\\dots$",
        "opciones": [
          "100",
          "110",
          "120",
          "90"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "Diferencia $3$: $a_{20}=4+19\\cdot 3=61$."
      },
      {
        "t": "b",
        "d": "Primero $3$ y razón $2$: $a_n=3\\cdot 2^{n-1}$."
      },
      {
        "t": "c",
        "d": "$2+4+\\dots+20=2(1+2+\\dots+10)=2\\cdot 55=110$."
      }
    ],
    "truco": "En aritmética: $a_n=a_1+(n-1)d$. El término $n$ cuenta desde $1$, no desde $0$.",
    "errorTipico": "Usar $n$ en vez de $n-1$ o sumar sin fijarte en cuántos términos hay."
  },
  {
    "id": "3e-fun-07",
    "materia": "3eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Parábola en su punto",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Estudia la parábola $y=x^2-4x+3$.",
    "pista": "El vértice está en $x=-\\frac{b}{2a}$.",
    "partes": [
      {
        "etiqueta": "a) Coordenada $x$ del vértice",
        "opciones": [
          "$-2$",
          "1",
          "2",
          "4"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Coordenada $y$ del vértice",
        "opciones": [
          "0",
          "1",
          "3",
          "$-1$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) Cortes con el eje $x$",
        "opciones": [
          "$x=1$ y $x=3$",
          "$x=-1$ y $x=-3$",
          "$x=0$ y $x=4$",
          "$x=2$ y $x=3$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Vértice en x",
        "d": "$x=\\frac{4}{2}=2$."
      },
      {
        "t": "Vértice en y",
        "d": "$y=2^2-4\\cdot 2+3=-1$."
      },
      {
        "t": "Cortes",
        "d": "$x^2-4x+3=0\\Rightarrow(x-1)(x-3)=0\\Rightarrow x=1,3$."
      }
    ],
    "truco": "El eje de simetría parte las raíces justo por la mitad: la media de las raíces te da el vértice.",
    "errorTipico": "Olvidar el signo menos en $-\\frac{b}{2a}$ o confundir la $y$ del vértice."
  },
  {
    "id": "3e-geo-10",
    "materia": "3eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Prismas y pirámides",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Un prisma y una pirámide tienen base de $12\\ \\text{cm}^2$ y altura $5$ cm.",
    "pista": "Volumen del prisma: área de la base por altura. Pirámide: un tercio de eso.",
    "partes": [
      {
        "etiqueta": "a) Volumen del prisma",
        "opciones": [
          "$30\\ \\text{cm}^3$",
          "$120\\ \\text{cm}^3$",
          "$60\\ \\text{cm}^3$",
          "$15\\ \\text{cm}^3$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Volumen de la pirámide",
        "opciones": [
          "$30\\ \\text{cm}^3$",
          "$60\\ \\text{cm}^3$",
          "$15\\ \\text{cm}^3$",
          "$20\\ \\text{cm}^3$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) Superficie total de un cubo de arista $4$ cm",
        "opciones": [
          "$96\\ \\text{cm}^2$",
          "$16\\ \\text{cm}^2$",
          "$48\\ \\text{cm}^2$",
          "$64\\ \\text{cm}^2$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$V=12\\cdot5=60\\ \\text{cm}^3$."
      },
      {
        "t": "b",
        "d": "$V=\\frac{12\\cdot5}{3}=20\\ \\text{cm}^3$."
      },
      {
        "t": "c",
        "d": "Seis caras de $4^2=16$: $6\\cdot16=96\\ \\text{cm}^2$."
      }
    ],
    "truco": "Prisma: base por altura. Pirámide: un tercio. Si dudas, la pirámide siempre pierde un tercio.",
    "errorTipico": "Usar la fórmula del prisma para la pirámide u olvidar las seis caras en la superficie del cubo."
  }
]
  );
})();
