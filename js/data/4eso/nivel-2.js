/* ESO Mates — Matemáticas · 4º ESO — Nivel medio (nivel 2) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "4e-num-02",
    "materia": "4eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Operar con radicales",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Simplifica.",
    "pista": "Simplifica cada raíz y racionaliza multiplicando por el conjugado $\\sqrt{3}+1$.",
    "partes": [
      {
        "etiqueta": "a) $\\sqrt{8}+\\sqrt{18}$",
        "opciones": [
          "$2\\sqrt{6}$",
          "$5\\sqrt{6}$",
          "$5\\sqrt{2}$",
          "$\\sqrt{26}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\dfrac{2}{\\sqrt{3}-1}$",
        "opciones": [
          "$\\sqrt{3}-1$",
          "$\\frac{2}{\\sqrt{3}}$",
          "$\\frac{\\sqrt{3}+1}{2}$",
          "$\\sqrt{3}+1$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$2\\sqrt{2}+3\\sqrt{2}=5\\sqrt{2}$."
      },
      {
        "t": "Apartado b",
        "d": "$\\frac{2(\\sqrt{3}+1)}{(\\sqrt{3}-1)(\\sqrt{3}+1)}=\\frac{2(\\sqrt{3}+1)}{2}=\\sqrt{3}+1$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "4e-num-03",
    "materia": "4eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Notación científica",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Calcula y expresa en notación científica.",
    "pista": "Multiplica o divide los coeficientes y suma o resta los exponentes. Deja el coeficiente entre $1$ y $10$.",
    "partes": [
      {
        "etiqueta": "a) $(6\\cdot 10^{-3})\\cdot(2\\cdot 10^5)$",
        "opciones": [
          "$1{,}2\\cdot 10^3$",
          "$1{,}2\\cdot 10^2$",
          "$12\\cdot 10^2$",
          "$1{,}2\\cdot 10^8$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $(8\\cdot 10^{-4}):(2\\cdot 10^{-7})$",
        "opciones": [
          "$4\\cdot 10^{-11}$",
          "$4\\cdot 10^3$",
          "$4\\cdot 10^4$",
          "$4\\cdot 10^{-3}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Producto",
        "d": "$6\\cdot 2\\cdot 10^{-3+5}=12\\cdot 10^2=1{,}2\\cdot 10^3$."
      },
      {
        "t": "División",
        "d": "$8:2=4$ y $10^{-4-(-7)}=10^3$: $4\\cdot 10^3$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "4e-num-04",
    "materia": "4eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Potencias de exponente fraccionario",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "$a^{m/n}=\\left(\\sqrt[n]{a}\\right)^m$.",
    "partes": [
      {
        "etiqueta": "a) $27^{2/3}$",
        "opciones": [
          "18",
          "6",
          "9",
          "27"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $16^{3/4}$",
        "opciones": [
          "12",
          "4",
          "32",
          "8"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$27^{2/3}=(\\sqrt[3]{27})^2=3^2=9$."
      },
      {
        "t": "Apartado b",
        "d": "$16^{3/4}=(\\sqrt[4]{16})^3=2^3=8$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "4e-num-05",
    "materia": "4eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Logaritmos",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "$\\log_a x=y\\iff a^y=x$; para una fracción, el resultado es negativo.",
    "partes": [
      {
        "etiqueta": "a) $\\log_2 8$",
        "opciones": [
          "3",
          "2",
          "4",
          "8"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $\\log_3 \\dfrac{1}{9}$",
        "opciones": [
          "2",
          "-2",
          "-3",
          "$\\frac{1}{2}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$2^3=8$, luego $\\log_2 8=3$."
      },
      {
        "t": "Apartado b",
        "d": "$3^{-2}=\\frac{1}{9}$, luego $\\log_3\\frac{1}{9}=-2$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "4e-num-06",
    "materia": "4eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Propiedades de los logaritmos",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Usa $\\log(a^n)=n\\log a$ y $\\log(ab)=\\log a+\\log b$.",
    "partes": [
      {
        "etiqueta": "a) Si $\\log 2\\approx 0{,}301$, ¿cuánto vale $\\log 8$?",
        "opciones": [
          "0,602",
          "2,408",
          "0,903",
          "0,301"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Si $\\log a=2$ y $\\log b=3$, $\\log(ab)$",
        "opciones": [
          "6",
          "1",
          "1,5",
          "5"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\log 8=\\log 2^3=3\\log 2\\approx 3\\cdot 0{,}301=0{,}903$."
      },
      {
        "t": "Apartado b",
        "d": "$\\log(ab)=\\log a+\\log b=2+3=5$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "4e-num-07",
    "materia": "4eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Interés compuesto",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Interés compuesto: $C_f=C(1+i)^n$, con $i$ el tanto por uno anual.",
    "partes": [
      {
        "etiqueta": "a) $1000$ € al $3\\%$ anual durante $2$ años",
        "opciones": [
          "1060,90 €",
          "1060 €",
          "1060,09 €",
          "1600 €"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $2000$ € al $5\\%$ anual durante $2$ años",
        "opciones": [
          "2200 €",
          "2205 €",
          "2100 €",
          "2205,50 €"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$1000\\cdot 1{,}03^2=1060{,}90$ €."
      },
      {
        "t": "Apartado b",
        "d": "$2000\\cdot 1{,}05^2=2205$ €."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "4e-num-08",
    "materia": "4eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Interés simple",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Se invierten $5000$ € al $3\\%$ anual simple durante $2$ años.",
    "pista": "$I=\\frac{C\\cdot r\\cdot t}{100}$.",
    "partes": [
      {
        "etiqueta": "a) Intereses obtenidos",
        "opciones": [
          "150 €",
          "30 €",
          "300 €",
          "3000 €"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Capital final",
        "opciones": [
          "5150 €",
          "5030 €",
          "8000 €",
          "5300 €"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Interés",
        "d": "$I=\\frac{5000\\cdot 3\\cdot 2}{100}=300$ €."
      },
      {
        "t": "Capital final",
        "d": "$5000+300=5300$ €."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "4e-alg-02",
    "materia": "4eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Factorizar con factor común",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Factoriza $x^3-4x$.",
    "pista": "Saca factor común $x$ y después aplica la diferencia de cuadrados.",
    "partes": [
      {
        "etiqueta": "a) Factorización completa",
        "opciones": [
          "$x(x-2)(x+2)$",
          "$x(x^2-4)$",
          "$x(x-4)(x+4)$",
          "$x(x-2)^2$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Raíces",
        "opciones": [
          "$x=0$ y $x=2$",
          "$x=0$, $x=2$ y $x=-2$",
          "$x=2$ y $x=-2$",
          "$x=0$, $x=4$ y $x=-4$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Factor común",
        "d": "$x(x^2-4)$."
      },
      {
        "t": "Diferencia de cuadrados",
        "d": "$x(x-2)(x+2)$; raíces $0, 2, -2$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "4e-alg-03",
    "materia": "4eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Fracciones algebraicas",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Simplifica.",
    "pista": "Factoriza numerador y denominador y cancela los factores comunes.",
    "partes": [
      {
        "etiqueta": "a) $\\dfrac{x^2-1}{x^2+x}$",
        "opciones": [
          "$\\frac{x+1}{x}$",
          "$\\frac{x-1}{x+1}$",
          "$\\frac{x-1}{x}$",
          "$\\frac{1}{x}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\dfrac{x^2+4x+4}{x+2}$",
        "opciones": [
          "$x-2$",
          "$\\frac{x+2}{x-2}$",
          "$x+4$",
          "$x+2$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\frac{(x-1)(x+1)}{x(x+1)}=\\frac{x-1}{x}$."
      },
      {
        "t": "Apartado b",
        "d": "$\\frac{(x+2)^2}{x+2}=x+2$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "4e-alg-04",
    "materia": "4eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Ecuaciones de segundo grado",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Toma raíces cuadradas en la primera (con $\\pm$); en la segunda multiplica por $2$ y factoriza.",
    "partes": [
      {
        "etiqueta": "a) $(x-3)^2=16$",
        "opciones": [
          "$x=7$ y $x=-1$",
          "$x=7$ y $x=1$",
          "$x=7$",
          "$x=-7$ y $x=1$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $\\dfrac{x^2}{2}-x-4=0$",
        "opciones": [
          "$x=-4$ y $x=2$",
          "$x=4$ y $x=-2$",
          "$x=4$ y $x=2$",
          "$x=-4$ y $x=-2$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$x-3=\\pm 4\\Rightarrow x=7$ o $x=-1$."
      },
      {
        "t": "Apartado b",
        "d": "$x^2-2x-8=0\\Rightarrow (x-4)(x+2)=0$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "4e-alg-05",
    "materia": "4eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Ecuación bicuadrada",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Resuelve $x^4-13x^2+36=0$.",
    "pista": "Cambia $t=x^2$: $t^2-13t+36=0$.",
    "partes": [
      {
        "etiqueta": "a) Valores de $t=x^2$",
        "opciones": [
          "$t=-4$ y $t=-9$",
          "$t=6$ y $t=6$",
          "$t=4$ y $t=9$",
          "$t=4$ y $t=-9$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Soluciones de $x$",
        "opciones": [
          "$x=\\pm 4$ y $x=\\pm 9$",
          "$x=2$ y $x=3$",
          "$x=\\pm 2$",
          "$x=\\pm 2$ y $x=\\pm 3$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Cambio",
        "d": "$(t-4)(t-9)=0\\Rightarrow t=4$ o $t=9$."
      },
      {
        "t": "Despejar $x$",
        "d": "$x=\\pm 2$ o $x=\\pm 3$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "4e-alg-06",
    "materia": "4eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Inecuaciones de primer grado",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Quita denominadores y agrupa; si divides entre un número negativo, gira la desigualdad.",
    "partes": [
      {
        "etiqueta": "a) $\\dfrac{x-1}{2}<2x+1$",
        "opciones": [
          "$x>-1$",
          "$x<-1$",
          "$x>-3$",
          "$x<1$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $3(x-2)\\ge 5x-8$",
        "opciones": [
          "$x\\ge 1$",
          "$x\\le 1$",
          "$x\\le -1$",
          "$x\\ge -1$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$x-1<4x+2\\Rightarrow -3<3x\\Rightarrow x>-1$."
      },
      {
        "t": "Apartado b",
        "d": "$3x-6\\ge 5x-8\\Rightarrow -2x\\ge -2\\Rightarrow x\\le 1$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "4e-alg-07",
    "materia": "4eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sistemas de ecuaciones",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Resuelve $\\begin{cases}2x+y=5\\\\ x+3y=10\\end{cases}$.",
    "pista": "Despeja $y=5-2x$ de la primera y sustituye en la segunda.",
    "partes": [
      {
        "etiqueta": "a) Valor de $x$",
        "opciones": [
          "x=2",
          "x=3",
          "$x=1$",
          "x=0"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Valor de $y$",
        "opciones": [
          "y=1",
          "y=2",
          "y=4",
          "$y=3$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Sustituir",
        "d": "$x+3(5-2x)=10\\Rightarrow x+15-6x=10\\Rightarrow -5x=-5\\Rightarrow x=1$."
      },
      {
        "t": "Hallar $y$",
        "d": "$y=5-2=3$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "4e-fun-02",
    "materia": "4eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Recta por dos puntos",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "La recta pasa por $A(-1,4)$ y $B(2,-2)$.",
    "pista": "$m=\\frac{y_2-y_1}{x_2-x_1}$ y después sustituye un punto.",
    "partes": [
      {
        "etiqueta": "a) Pendiente",
        "opciones": [
          "2",
          "-6",
          "-2",
          "$-\\frac{1}{2}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Ecuación",
        "opciones": [
          "$y=-2x-2$",
          "$y=2x+2$",
          "$y=-2x+4$",
          "$y=-2x+2$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Pendiente",
        "d": "$m=\\frac{-2-4}{2-(-1)}=\\frac{-6}{3}=-2$."
      },
      {
        "t": "Ecuación",
        "d": "$4=-2\\cdot(-1)+n\\Rightarrow n=2$: $y=-2x+2$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "4e-fun-03",
    "materia": "4eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Función cuadrática",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Para $y=x^2-6x+5$:",
    "pista": "El vértice está en $x=-\\frac{b}{2a}=3$; los cortes con el eje $x$ salen de $y=0$.",
    "partes": [
      {
        "etiqueta": "a) Vértice",
        "opciones": [
          "$(3,-4)$",
          "$(-3,4)$",
          "$(3,4)$",
          "$(6,-5)$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Cortes con el eje $x$",
        "opciones": [
          "$(-1,0)$ y $(-5,0)$",
          "$(1,0)$ y $(5,0)$",
          "$(0,5)$ y $(3,-4)$",
          "$(1,0)$ y $(6,0)$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Vértice",
        "d": "$x=3$, $y=9-18+5=-4$."
      },
      {
        "t": "Cortes",
        "d": "$x^2-6x+5=0\\Rightarrow x=1$ o $x=5$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "4e-fun-04",
    "materia": "4eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Dominio de funciones",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Halla el dominio.",
    "pista": "No se puede dividir entre cero y no existe la raíz cuadrada de un número negativo.",
    "partes": [
      {
        "etiqueta": "a) $f(x)=\\dfrac{1}{x-3}$",
        "opciones": [
          "$\\mathbb{R}$",
          "$\\mathbb{R}\\setminus\\{0\\}$",
          "$\\mathbb{R}\\setminus\\{3\\}$",
          "$[3,+\\infty)$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $f(x)=\\sqrt{2x-6}$",
        "opciones": [
          "$(3,+\\infty)$",
          "$(-\\infty,3]$",
          "$\\mathbb{R}$",
          "$[3,+\\infty)$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$x-3\\ne 0\\Rightarrow x\\ne 3$."
      },
      {
        "t": "Apartado b",
        "d": "$2x-6\\ge 0\\Rightarrow x\\ge 3$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "4e-fun-05",
    "materia": "4eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Función exponencial",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Para $f(x)=2^x$:",
    "pista": "Una potencia con base mayor que $1$ crece; un exponente negativo da la fracción inversa.",
    "partes": [
      {
        "etiqueta": "a) $f(3)$",
        "opciones": [
          "8",
          "6",
          "9",
          "4"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $f(-1)$",
        "opciones": [
          "-2",
          "$\\frac{1}{2}$",
          "2",
          "$-\\frac{1}{2}$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) ¿Es creciente o decreciente?",
        "opciones": [
          "Decreciente",
          "Constante",
          "Creciente",
          "Ni creciente ni decreciente"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$f(3)=2^3=8$."
      },
      {
        "t": "Apartado b",
        "d": "$f(-1)=2^{-1}=\\frac{1}{2}$."
      },
      {
        "t": "Apartado c",
        "d": "La base $2>1$, así que $f$ es creciente."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "4e-fun-06",
    "materia": "4eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Proporcionalidad inversa",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "La función $y=\\dfrac{k}{x}$ pasa por $(4,3)$.",
    "pista": "$k=x\\cdot y$; una fracción no se puede dividir entre $0$.",
    "partes": [
      {
        "etiqueta": "a) Valor de $k$",
        "opciones": [
          "7",
          "1,33",
          "3",
          "12"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Dominio",
        "opciones": [
          "$\\mathbb{R}\\setminus\\{0\\}$",
          "$\\mathbb{R}$",
          "$[0,+\\infty)$",
          "$(0,+\\infty)$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$k=4\\cdot 3=12$."
      },
      {
        "t": "Apartado b",
        "d": "El denominador $x$ no puede ser $0$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "4e-tri-03",
    "materia": "4eso",
    "bloque": "trigonometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Identidad fundamental",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Si $\\operatorname{sen}\\alpha=\\dfrac{3}{5}$ y $\\alpha$ es agudo:",
    "pista": "Usa $\\operatorname{sen}^2\\alpha+\\cos^2\\alpha=1$; como $\\alpha$ es agudo, el coseno es positivo.",
    "partes": [
      {
        "etiqueta": "a) $\\cos\\alpha$",
        "opciones": [
          "$\\frac{3}{5}$",
          "$\\frac{5}{4}$",
          "$\\frac{2}{5}$",
          "$\\frac{4}{5}$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) $\\operatorname{tg}\\alpha$",
        "opciones": [
          "$\\frac{3}{4}$",
          "$\\frac{4}{3}$",
          "$\\frac{5}{3}$",
          "$\\frac{3}{5}$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Coseno",
        "d": "$\\cos^2\\alpha=1-\\frac{9}{25}=\\frac{16}{25}\\Rightarrow\\cos\\alpha=\\frac{4}{5}$."
      },
      {
        "t": "Tangente",
        "d": "$\\operatorname{tg}\\alpha=\\frac{3/5}{4/5}=\\frac{3}{4}$."
      }
    ],
    "truco": "Elige la razón que relaciona los datos con lo que buscas: seno, coseno o tangente.",
    "errorTipico": "Tener la calculadora en radianes o confundir el cateto opuesto con el contiguo."
  },
  {
    "id": "4e-tri-04",
    "materia": "4eso",
    "bloque": "trigonometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Altura con un ángulo de elevación",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Desde un punto a $20$ m de la base de una torre se ve la cima con un ángulo de $45^\\circ$.",
    "pista": "$\\operatorname{tg}\\alpha=\\frac{\\text{altura}}{\\text{distancia}}$, luego altura $=d\\cdot\\operatorname{tg}\\alpha$.",
    "partes": [
      {
        "etiqueta": "a) Altura de la torre",
        "opciones": [
          "10 m",
          "20 m",
          "34,64 m",
          "28,28 m"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Si el ángulo fuera de $60^\\circ$ a $10$ m de la base, ¿altura?",
        "opciones": [
          "10 m",
          "20 m",
          "$10\\sqrt{3}\\approx 17{,}32$ m",
          "5 m"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$h=20\\cdot\\operatorname{tg}45^\\circ=20$ m."
      },
      {
        "t": "Apartado b",
        "d": "$h=10\\cdot\\operatorname{tg}60^\\circ=10\\sqrt{3}\\approx 17{,}32$ m."
      }
    ],
    "truco": "Elige la razón que relaciona los datos con lo que buscas: seno, coseno o tangente.",
    "errorTipico": "Tener la calculadora en radianes o confundir el cateto opuesto con el contiguo."
  },
  {
    "id": "4e-geo-03",
    "materia": "4eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Ecuación de una recta",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "La recta pasa por $P(2,5)$ y $Q(4,11)$.",
    "pista": "$m=\\frac{11-5}{4-2}$; después $y-y_P=m(x-x_P)$.",
    "partes": [
      {
        "etiqueta": "a) Pendiente",
        "opciones": [
          "6",
          "3",
          "2",
          "$1/3$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Ecuación",
        "opciones": [
          "$y=3x+1$",
          "$y=2x+1$",
          "$y=3x-1$",
          "$y=3x-5$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Pendiente",
        "d": "$m=\\frac{6}{2}=3$."
      },
      {
        "t": "Ecuación",
        "d": "$y-5=3(x-2)\\Rightarrow y=3x-1$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "4e-geo-04",
    "materia": "4eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Rectas paralelas y perpendiculares",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Considera la recta $r: y=2x+1$.",
    "pista": "Las paralelas tienen la misma pendiente; las perpendiculares, pendientes que multiplican $-1$.",
    "partes": [
      {
        "etiqueta": "a) Ecuación de la paralela a $r$ que pasa por $(1,-1)$",
        "opciones": [
          "$y=2x-1$",
          "$y=-2x+1$",
          "$y=2x+3$",
          "$y=2x-3$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Pendiente de una recta perpendicular a $y=3x-2$",
        "opciones": [
          "$-\\frac{1}{3}$",
          "$\\frac{1}{3}$",
          "$-3$",
          "3"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Paralela",
        "d": "Misma pendiente $2$: $-1=2\\cdot 1+n\\Rightarrow n=-3$."
      },
      {
        "t": "Perpendicular",
        "d": "$m\\cdot 3=-1\\Rightarrow m=-\\frac{1}{3}$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "4e-geo-05",
    "materia": "4eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "De general a explícita",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Para la recta $2x+3y-6=0$:",
    "pista": "Despeja $y$: $3y=-2x+6\\Rightarrow y=-\\frac{2}{3}x+2$.",
    "partes": [
      {
        "etiqueta": "a) Pendiente",
        "opciones": [
          "$\\frac{2}{3}$",
          "$-\\frac{2}{3}$",
          "$-\\frac{3}{2}$",
          "-2"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Ordenada en el origen",
        "opciones": [
          "-2",
          "6",
          "2",
          "-6"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Despejar",
        "d": "$y=-\\frac{2}{3}x+2$."
      },
      {
        "t": "Leer",
        "d": "Pendiente $m=-\\frac{2}{3}$ y ordenada $n=2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "4e-geo-06",
    "materia": "4eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Volumen y superficie de la esfera",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Con $\\pi\\approx 3{,}14$, una esfera de radio $6$ cm.",
    "pista": "$V=\\frac{4}{3}\\pi r^3$ y $S=4\\pi r^2$.",
    "partes": [
      {
        "etiqueta": "a) Volumen",
        "opciones": [
          "452,16 cm³",
          "288 cm³",
          "9043,2 cm³",
          "904,32 cm³"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Superficie",
        "opciones": [
          "452,16 cm²",
          "904,32 cm²",
          "113,04 cm²",
          "226,08 cm²"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Volumen",
        "d": "$V=\\frac{4}{3}\\cdot 3{,}14\\cdot 216=904{,}32\\text{ cm}^3$."
      },
      {
        "t": "Superficie",
        "d": "$S=4\\cdot 3{,}14\\cdot 36=452{,}16\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "4e-est-02",
    "materia": "4eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Coeficiente de variación",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Calcula el coeficiente de variación.",
    "pista": "$CV=\\frac{\\sigma}{\\bar x}$; multiplícalo por $100$ para darlo en porcentaje.",
    "partes": [
      {
        "etiqueta": "a) Media $20$ y desviación típica $4$",
        "opciones": [
          "$5\\%$",
          "$80\\%$",
          "$0{,}2\\%$",
          "$20\\%$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Media $50$ y desviación típica $5$",
        "opciones": [
          "$10\\%$",
          "$5\\%$",
          "$20\\%$",
          "$0{,}1\\%$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\frac{4}{20}=0{,}2=20\\%$."
      },
      {
        "t": "Apartado b",
        "d": "$\\frac{5}{50}=0{,}1=10\\%$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "4e-est-03",
    "materia": "4eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Interpretar la correlación",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Elige la interpretación correcta.",
    "pista": "El signo indica la dirección; el valor absoluto, la fuerza ($|r|$ cerca de $1$ es fuerte).",
    "partes": [
      {
        "etiqueta": "a) $r=0{,}9$",
        "opciones": [
          "Correlación negativa fuerte",
          "Correlación positiva fuerte",
          "Sin correlación",
          "Correlación positiva débil"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) $r=-0{,}2$",
        "opciones": [
          "Correlación positiva débil",
          "Correlación negativa fuerte",
          "Correlación negativa débil",
          "Sin correlación"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$r$ positivo y muy cercano a $1$: positiva fuerte."
      },
      {
        "t": "Apartado b",
        "d": "$r$ negativo y cercano a $0$: negativa débil."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "4e-est-04",
    "materia": "4eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Recta de regresión",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "La recta de regresión es $y=0{,}5x+3$.",
    "pista": "Sustituye el valor de $x$ en la ecuación.",
    "partes": [
      {
        "etiqueta": "a) Valor de $y$ cuando $x=0$",
        "opciones": [
          "0,5",
          "0",
          "8",
          "3"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Valor de $y$ cuando $x=10$",
        "opciones": [
          "8",
          "5",
          "53",
          "13"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$y=0{,}5\\cdot 0+3=3$."
      },
      {
        "t": "Apartado b",
        "d": "$y=0{,}5\\cdot 10+3=8$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "4e-est-05",
    "materia": "4eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Mediana y rango",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Para los datos $2, 4, 4, 5, 7, 9, 10, 12$:",
    "pista": "Ordena (ya lo están) y promedia los dos valores centrales: $5$ y $7$.",
    "partes": [
      {
        "etiqueta": "a) Mediana",
        "opciones": [
          "5",
          "6",
          "7",
          "6,5"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Rango",
        "opciones": [
          "8",
          "12",
          "10",
          "14"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Mediana",
        "d": "$\\frac{5+7}{2}=6$."
      },
      {
        "t": "Rango",
        "d": "$12-2=10$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "4e-pro-01",
    "materia": "4eso",
    "bloque": "probabilidad",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Combinatoria",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Colocar en fila son permutaciones ($5!$); elegir pareja sin importar el orden son combinaciones $\\binom{10}{2}$.",
    "partes": [
      {
        "etiqueta": "a) Formas de colocar $5$ personas en fila",
        "opciones": [
          "25",
          "120",
          "20",
          "60"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Parejas distintas que se pueden formar con $10$ personas",
        "opciones": [
          "90",
          "20",
          "45",
          "100"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$5!=5\\cdot 4\\cdot 3\\cdot 2\\cdot 1=120$."
      },
      {
        "t": "Apartado b",
        "d": "$\\binom{10}{2}=\\frac{10\\cdot 9}{2}=45$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "4e-pro-02",
    "materia": "4eso",
    "bloque": "probabilidad",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Probabilidad condicionada",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "En un grupo de $60$ personas, $40$ leen el periódico A, $25$ leen B y $10$ leen ambos.",
    "pista": "Usa $P(B\\mid A)=\\frac{P(A\\cap B)}{P(A)}$; trabaja con las personas de cada grupo.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de leer B sabiendo que lee A",
        "opciones": [
          "$\\frac{2}{5}$",
          "$\\frac{1}{6}$",
          "$\\frac{5}{8}$",
          "$\\frac{1}{4}$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Probabilidad de leer A sabiendo que lee B",
        "opciones": [
          "$\\frac{2}{5}$",
          "$\\frac{1}{4}$",
          "$\\frac{1}{6}$",
          "$\\frac{2}{3}$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "De $40$ lectores de A, $10$ leen también B: $\\frac{10}{40}=\\frac{1}{4}$."
      },
      {
        "t": "Apartado b",
        "d": "De $25$ lectores de B, $10$ leen también A: $\\frac{10}{25}=\\frac{2}{5}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "4e-pro-03",
    "materia": "4eso",
    "bloque": "probabilidad",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Probabilidad de la unión",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Sean $P(A)=0{,}4$, $P(B)=0{,}5$ y $P(A\\cap B)=0{,}2$.",
    "pista": "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$ y $P(\\overline A)=1-P(A)$.",
    "partes": [
      {
        "etiqueta": "a) $P(A\\cup B)$",
        "opciones": [
          "0,9",
          "0,7",
          "0,2",
          "0,5"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) $P(\\overline A)$",
        "opciones": [
          "0,4",
          "0,5",
          "0,6",
          "0,1"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$0{,}4+0{,}5-0{,}2=0{,}7$."
      },
      {
        "t": "Apartado b",
        "d": "$1-0{,}4=0{,}6$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "4e-pro-04",
    "materia": "4eso",
    "bloque": "probabilidad",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Probabilidad total",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Una fábrica tiene dos máquinas: la A produce el $60\\%$ de las piezas (con $2\\%$ defectuosas) y la B el $40\\%$ (con $5\\%$ defectuosas).",
    "pista": "Probabilidad total: $P(D)=P(A)\\cdot P(D\\mid A)+P(B)\\cdot P(D\\mid B)$.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de que una pieza sea defectuosa",
        "opciones": [
          "$7\\%$",
          "$1{,}2\\%$",
          "$3{,}5\\%$",
          "$3{,}2\\%$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Máquina A",
        "d": "$0{,}6\\cdot 0{,}02=0{,}012$."
      },
      {
        "t": "Máquina B",
        "d": "$0{,}4\\cdot 0{,}05=0{,}020$."
      },
      {
        "t": "Total",
        "d": "$0{,}012+0{,}020=0{,}032=3{,}2\\%$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "4e-suc-02",
    "materia": "4eso",
    "bloque": "sucesiones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sucesión geométrica",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "En una sucesión geométrica $a_1=2$ y $r=3$.",
    "pista": "$a_n=a_1r^{n-1}$ y $S_n=a_1\\frac{r^n-1}{r-1}$.",
    "partes": [
      {
        "etiqueta": "a) Término $a_5$",
        "opciones": [
          "162",
          "54",
          "81",
          "243"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Suma de los $5$ primeros términos",
        "opciones": [
          "162",
          "242",
          "364",
          "482"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Quinto término",
        "d": "$a_5=2\\cdot 3^4=2\\cdot 81=162$."
      },
      {
        "t": "Suma",
        "d": "$S_5=2\\cdot\\frac{3^5-1}{3-1}=2\\cdot\\frac{242}{2}=242$."
      }
    ],
    "truco": "Comprueba la diferencia o el cociente entre términos consecutivos.",
    "errorTipico": "Confundir la razón con el primer término o usar n en vez de n−1."
  }
]
  );
})();
