/* ESO Mates — Matemáticas · 2º ESO — Nivel medio (nivel 2) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "2e-num-04",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Potencias de exponente entero",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Un exponente negativo invierte la base: $a^{-n}=\\left(\\frac{1}{a}\\right)^n$.",
    "partes": [
      {
        "etiqueta": "a) $2^{-3}$",
        "opciones": [
          "-8",
          "$\\frac{1}{6}$",
          "$\\frac{1}{8}$",
          "-6"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $(-3)^{-2}$",
        "opciones": [
          "-9",
          "$-\\frac{1}{9}$",
          "$\\frac{1}{6}$",
          "$\\frac{1}{9}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$2^{-3}=\\frac{1}{2^3}=\\frac{1}{8}$."
      },
      {
        "t": "Apartado b",
        "d": "$(-3)^{-2}=\\frac{1}{(-3)^2}=\\frac{1}{9}$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "2e-num-05",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Propiedades de las potencias",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Simplifica.",
    "pista": "En el producto se suman exponentes; en la potencia de potencia se multiplican; en el cociente se restan.",
    "partes": [
      {
        "etiqueta": "a) $\\dfrac{x^2\\cdot x^3}{x^4}$",
        "opciones": [
          "$x$",
          "$x^5$",
          "$x^2$",
          "$x^9$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $(2^3)^2:2^4$",
        "opciones": [
          "8",
          "4",
          "16",
          "2"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$x^{2+3-4}=x^1=x$."
      },
      {
        "t": "Apartado b",
        "d": "$2^6:2^4=2^2=4$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "2e-num-06",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Radicales sencillos",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Extrae factores de la raíz.",
    "pista": "Descompón el radicando y saca fuera las parejas de factores iguales.",
    "partes": [
      {
        "etiqueta": "a) $\\sqrt{50}$",
        "opciones": [
          "$2\\sqrt{5}$",
          "$25\\sqrt{2}$",
          "$5\\sqrt{2}$",
          "$10$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\sqrt{72}$",
        "opciones": [
          "$2\\sqrt{6}$",
          "$8\\sqrt{2}$",
          "$36\\sqrt{2}$",
          "$6\\sqrt{2}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\sqrt{50}=\\sqrt{25\\cdot 2}=5\\sqrt{2}$."
      },
      {
        "t": "Apartado b",
        "d": "$\\sqrt{72}=\\sqrt{36\\cdot 2}=6\\sqrt{2}$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "2e-num-07",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Notación científica y operaciones",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Multiplica los números y suma los exponentes. Para números pequeños el exponente es negativo.",
    "partes": [
      {
        "etiqueta": "a) $(3\\cdot 10^5)\\cdot(2\\cdot 10^3)$",
        "opciones": [
          "$6\\cdot 10^8$",
          "$6\\cdot 10^15$",
          "$5\\cdot 10^8$",
          "$6\\cdot 10^2$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $0{,}00045$ en notación científica",
        "opciones": [
          "$4{,}5\\cdot 10^4$",
          "$4{,}5\\cdot 10^{-4}$",
          "$45\\cdot 10^{-5}$",
          "$4{,}5\\cdot 10^{-5}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Producto",
        "d": "$3\\cdot 2\\cdot 10^{5+3}=6\\cdot 10^8$."
      },
      {
        "t": "Número pequeño",
        "d": "$0{,}00045=4{,}5\\cdot 10^{-4}$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "2e-num-08",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Proporcionalidad inversa",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "En la proporcionalidad inversa, el producto de las dos magnitudes es constante.",
    "partes": [
      {
        "etiqueta": "a) $4$ obreros tardan $6$ días. ¿Cuánto tardan $6$ obreros?",
        "opciones": [
          "9 días",
          "6 días",
          "4 días",
          "3 días"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $6$ máquinas hacen un trabajo en $10$ h. ¿Cuánto tardan $15$ máquinas?",
        "opciones": [
          "25 h",
          "6 h",
          "2,5 h",
          "4 h"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$4\\cdot 6=24$; $24:6=4$ días."
      },
      {
        "t": "Apartado b",
        "d": "$6\\cdot 10=60$; $60:15=4$ h."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "2e-num-09",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Porcentajes encadenados",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Aplica cada porcentaje sobre el resultado anterior multiplicando por el factor correspondiente.",
    "partes": [
      {
        "etiqueta": "a) Un precio de $100$ € sube un $10\\%$ y después baja un $10\\%$. ¿Precio final?",
        "opciones": [
          "99 €",
          "100 €",
          "101 €",
          "90 €"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Un precio de $200$ € sube un $25\\%$. ¿Precio final?",
        "opciones": [
          "225 €",
          "250 €",
          "250,50 €",
          "175 €"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$100\\cdot 1{,}10\\cdot 0{,}90=99$ €."
      },
      {
        "t": "Apartado b",
        "d": "$200\\cdot 1{,}25=250$ €."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "2e-num-10",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Interés simple",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Se ingresan $1000$ € al $4\\%$ anual durante $2$ años.",
    "pista": "Interés simple: $I=C\\cdot r\\cdot t/100$, con $r$ en porcentaje y $t$ en años.",
    "partes": [
      {
        "etiqueta": "a) Intereses producidos",
        "opciones": [
          "40 €",
          "8 €",
          "80 €",
          "400 €"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Capital final",
        "opciones": [
          "1040 €",
          "1008 €",
          "2080 €",
          "1080 €"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Interés",
        "d": "$I=\\frac{1000\\cdot 4\\cdot 2}{100}=80$ €."
      },
      {
        "t": "Capital final",
        "d": "$1000+80=1080$ €."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "2e-alg-05",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Ecuación con denominadores",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Resuelve $\\dfrac{x+1}{2}=\\dfrac{x-2}{3}+3$.",
    "pista": "Multiplica toda la ecuación por el mínimo común múltiplo de $2$ y $3$, que es $6$.",
    "partes": [
      {
        "etiqueta": "a) Valor de $x$",
        "opciones": [
          "x=5",
          "x=7",
          "$x=11$",
          "x=13"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Quitar denominadores",
        "d": "$3(x+1)=2(x-2)+18$."
      },
      {
        "t": "Resolver",
        "d": "$3x+3=2x-4+18\\Rightarrow 3x-2x=14-3\\Rightarrow x=11$."
      },
      {
        "t": "Comprobar",
        "d": "$\\frac{12}{2}=6$ y $\\frac{9}{3}+3=6$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "2e-alg-06",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Ecuaciones de segundo grado",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "En la primera factoriza o usa la fórmula; en la segunda despeja $x^2$.",
    "partes": [
      {
        "etiqueta": "a) $x^2-7x+10=0$",
        "opciones": [
          "$x=-2$ y $x=-5$",
          "$x=1$ y $x=10$",
          "$x=2$ y $x=-5$",
          "$x=2$ y $x=5$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) $2x^2-8=0$",
        "opciones": [
          "$x=\\pm 2$",
          "$x=2$",
          "$x=\\pm 4$",
          "$x=\\pm 8$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$(x-2)(x-5)=0\\Rightarrow x=2$ o $x=5$."
      },
      {
        "t": "Apartado b",
        "d": "$x^2=4\\Rightarrow x=\\pm 2$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "2e-alg-07",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sistemas por reducción",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Resuelve $\\begin{cases}2x+y=7\\\\ x-y=2\\end{cases}$.",
    "pista": "Suma las dos ecuaciones para eliminar la $y$.",
    "partes": [
      {
        "etiqueta": "a) Valor de $x$",
        "opciones": [
          "x=2",
          "$x=3$",
          "x=1",
          "x=4"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Valor de $y$",
        "opciones": [
          "y=2",
          "y=-1",
          "$y=1$",
          "y=3"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Sumar",
        "d": "$3x=9\\Rightarrow x=3$."
      },
      {
        "t": "Sustituir",
        "d": "$3-y=2\\Rightarrow y=1$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "2e-alg-08",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Raíces de un polinomio",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Resuelve $x^2+2x-3=0$.",
    "pista": "Busca dos números que sumen $2$ y multipliquen $-3$.",
    "partes": [
      {
        "etiqueta": "a) Raíces",
        "opciones": [
          "$x=-1$ y $x=3$",
          "$x=1$ y $x=3$",
          "$x=-1$ y $x=-3$",
          "$x=1$ y $x=-3$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Factorización",
        "opciones": [
          "$(x-1)(x+3)$",
          "$(x+1)(x-3)$",
          "$(x-1)(x-3)$",
          "$(x+1)(x+3)$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Raíces",
        "d": "Buscamos dos números con suma $-2$ y producto $-3$: son $1$ y $-3$."
      },
      {
        "t": "Factorización",
        "d": "$x^2+2x-3=(x-1)(x+3)$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Confundir el signo de las raíces al pasar a los factores: si $x=1$ es raíz, el factor es $(x-1)$."
  },
  {
    "id": "2e-med-03",
    "materia": "2eso",
    "bloque": "medida",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Volumen y capacidad",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Completa.",
    "pista": "$1\\text{ dm}^3=1$ L $=1000\\text{ cm}^3$.",
    "partes": [
      {
        "etiqueta": "a) $3$ dm$^3$ en centímetros cúbicos",
        "opciones": [
          "300 cm³",
          "30 cm³",
          "3000 cm³",
          "30000 cm³"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $2500$ cm$^3$ en litros",
        "opciones": [
          "25 L",
          "0,25 L",
          "250 L",
          "2,5 L"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$3\\text{ dm}^3=3\\cdot 1000=3000\\text{ cm}^3$."
      },
      {
        "t": "Apartado b",
        "d": "$2500:1000=2{,}5$ L."
      }
    ],
    "truco": "Antes de operar, pasa todas las cantidades a la misma unidad.",
    "errorTipico": "Multiplicar o dividir por 10 en vez de por 100 o 1000 al cambiar de unidad."
  },
  {
    "id": "2e-med-04",
    "materia": "2eso",
    "bloque": "medida",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Unidades de superficie",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Completa.",
    "pista": "$1\\text{ km}^2=1\\,000\\,000\\text{ m}^2$ y $1\\text{ ha}=10\\,000\\text{ m}^2$.",
    "partes": [
      {
        "etiqueta": "a) $0{,}5$ km$^2$ en m$^2$",
        "opciones": [
          "500000 m²",
          "5000 m²",
          "50000 m²",
          "5 000 000 m²"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $30000$ m$^2$ en hectáreas",
        "opciones": [
          "30 ha",
          "3 ha",
          "0,3 ha",
          "300 ha"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$0{,}5\\cdot 1\\,000\\,000=500\\,000\\text{ m}^2$."
      },
      {
        "t": "Apartado b",
        "d": "$30\\,000:10\\,000=3$ ha."
      }
    ],
    "truco": "Antes de operar, pasa todas las cantidades a la misma unidad.",
    "errorTipico": "Multiplicar o dividir por 10 en vez de por 100 o 1000 al cambiar de unidad."
  },
  {
    "id": "2e-geo-03",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Áreas de figuras",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Trapecio: $(B+b)\\cdot h/2$. Rombo: $D\\cdot d/2$.",
    "partes": [
      {
        "etiqueta": "a) Trapecio de bases $8$ cm y $12$ cm y altura $5$ cm",
        "opciones": [
          "100 cm²",
          "30 cm²",
          "50 cm²",
          "260 cm²"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Rombo de diagonales $10$ cm y $8$ cm",
        "opciones": [
          "80 cm²",
          "18 cm²",
          "20 cm²",
          "40 cm²"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Trapecio",
        "d": "$\\frac{(8+12)\\cdot 5}{2}=50\\text{ cm}^2$."
      },
      {
        "t": "Rombo",
        "d": "$\\frac{10\\cdot 8}{2}=40\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "2e-geo-04",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Círculo: área y longitud",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Con $\\pi\\approx 3{,}14$, un círculo de radio $6$ cm.",
    "pista": "$A=\\pi r^2$ y $L=2\\pi r$.",
    "partes": [
      {
        "etiqueta": "a) Área",
        "opciones": [
          "113,04 cm²",
          "37,68 cm²",
          "18,84 cm²",
          "113,4 cm²"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Longitud de la circunferencia",
        "opciones": [
          "113,04 cm",
          "37,68 cm",
          "75,36 cm",
          "18,84 cm"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Área",
        "d": "$A=3{,}14\\cdot 36=113{,}04\\text{ cm}^2$."
      },
      {
        "t": "Longitud",
        "d": "$L=2\\cdot 3{,}14\\cdot 6=37{,}68$ cm."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "2e-geo-05",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Volumen del ortoedro y del cubo",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Volumen del ortoedro: $a\\cdot b\\cdot c$. Volumen del cubo: $a^3$.",
    "partes": [
      {
        "etiqueta": "a) Ortoedro de $3$ cm, $4$ cm y $5$ cm",
        "opciones": [
          "12 cm³",
          "47 cm³",
          "60 cm³",
          "120 cm³"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Cubo de $5$ cm de arista",
        "opciones": [
          "25 cm³",
          "75 cm³",
          "150 cm³",
          "125 cm³"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Ortoedro",
        "d": "$V=3\\cdot 4\\cdot 5=60\\text{ cm}^3$."
      },
      {
        "t": "Cubo",
        "d": "$V=5^3=125\\text{ cm}^3$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "2e-geo-06",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Cilindro y cono",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Con $\\pi\\approx 3{,}14$:",
    "pista": "$V_{\\text{cilindro}}=\\pi r^2 h$ y $V_{\\text{cono}}=\\frac{1}{3}\\pi r^2 h$.",
    "partes": [
      {
        "etiqueta": "a) Cilindro de radio $3$ cm y altura $10$ cm",
        "opciones": [
          "282,6 cm³",
          "94,2 cm³",
          "90 cm³",
          "2826 cm³"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Cono de radio $3$ cm y altura $7$ cm",
        "opciones": [
          "197,82 cm³",
          "65,94 cm³",
          "63 cm³",
          "21 cm³"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Cilindro",
        "d": "$V=3{,}14\\cdot 3^2\\cdot 10=282{,}6\\text{ cm}^3$."
      },
      {
        "t": "Cono",
        "d": "$V=\\frac{1}{3}\\cdot 3{,}14\\cdot 9\\cdot 7=65{,}94\\text{ cm}^3$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "2e-geo-07",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Pirámide y área del cubo",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Volumen de la pirámide: $\\frac{1}{3}\\cdot\\text{área de la base}\\cdot\\text{altura}$.",
    "partes": [
      {
        "etiqueta": "a) Pirámide de base cuadrada de lado $6$ cm y altura $9$ cm",
        "opciones": [
          "324 cm³",
          "54 cm³",
          "108 cm³",
          "18 cm³"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Área total de un cubo de $4$ cm de arista",
        "opciones": [
          "64 cm²",
          "48 cm²",
          "16 cm²",
          "96 cm²"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Pirámide",
        "d": "$V=\\frac{1}{3}\\cdot 6^2\\cdot 9=108\\text{ cm}^3$."
      },
      {
        "t": "Cubo",
        "d": "$A=6\\cdot 4^2=96\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "2e-fun-03",
    "materia": "2eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Pendiente y ecuación de la recta",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "La recta pasa por $A(1,2)$ y $B(3,8)$.",
    "pista": "$m=\\frac{y_2-y_1}{x_2-x_1}$; después sustituye uno de los puntos para hallar $n$.",
    "partes": [
      {
        "etiqueta": "a) Pendiente",
        "opciones": [
          "3",
          "2",
          "6",
          "$1/3$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Ecuación",
        "opciones": [
          "$y=3x+1$",
          "$y=3x-1$",
          "$y=2x-1$",
          "$y=3x-5$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Pendiente",
        "d": "$m=\\frac{8-2}{3-1}=\\frac{6}{2}=3$."
      },
      {
        "t": "Ordenada",
        "d": "$2=3\\cdot 1+n\\Rightarrow n=-1$. Recta: $y=3x-1$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "2e-fun-04",
    "materia": "2eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Tipo de función",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Indica qué tipo de función es cada expresión.",
    "pista": "Mira el exponente de $x$ y si aparece o no la variable.",
    "partes": [
      {
        "etiqueta": "a) $y=3$",
        "opciones": [
          "Lineal",
          "Cuadrática",
          "Constante",
          "Proporcionalidad inversa"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $y=x^2$",
        "opciones": [
          "Lineal",
          "Constante",
          "Proporcionalidad inversa",
          "Cuadrática"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$y=3$ no depende de $x$: función constante."
      },
      {
        "t": "Apartado b",
        "d": "El exponente es $2$: función cuadrática."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "2e-est-03",
    "materia": "2eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Media con tabla de frecuencias",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Valores y frecuencias: $1$ (3 veces), $2$ (5 veces), $3$ (2 veces).",
    "pista": "Multiplica cada valor por su frecuencia, suma y divide entre el total.",
    "partes": [
      {
        "etiqueta": "a) Número total de datos",
        "opciones": [
          "6",
          "8",
          "12",
          "10"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Media",
        "opciones": [
          "1,9",
          "2",
          "1,8",
          "2,1"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Total",
        "d": "$3+5+2=10$ datos."
      },
      {
        "t": "Media",
        "d": "$\\frac{1\\cdot 3+2\\cdot 5+3\\cdot 2}{10}=\\frac{19}{10}=1{,}9$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "2e-est-04",
    "materia": "2eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Interpretar un gráfico de barras",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Un gráfico muestra $5$ alumnos que eligen fútbol, $8$ baloncesto, $4$ tenis y $3$ natación.",
    "pista": "Suma las frecuencias y divide la de baloncesto entre el total.",
    "partes": [
      {
        "etiqueta": "a) Total de alumnos",
        "opciones": [
          "16",
          "20",
          "12",
          "24"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Porcentaje que elige baloncesto",
        "opciones": [
          "$8\\%$",
          "$25\\%$",
          "$40\\%$",
          "$50\\%$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Total",
        "d": "$5+8+4+3=20$."
      },
      {
        "t": "Porcentaje",
        "d": "$\\frac{8}{20}=0{,}4=40\\%$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "2e-est-05",
    "materia": "2eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Mediana y rango",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Datos: $12, 15, 11, 18, 14, 10$.",
    "pista": "Ordena los datos: hay $6$ valores, así que la mediana es la media de los dos centrales.",
    "partes": [
      {
        "etiqueta": "a) Mediana",
        "opciones": [
          "12",
          "14",
          "14,5",
          "13"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Rango",
        "opciones": [
          "8",
          "7",
          "18",
          "6"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Ordenar",
        "d": "$10, 11, 12, 14, 15, 18$."
      },
      {
        "t": "Mediana",
        "d": "$\\frac{12+14}{2}=13$."
      },
      {
        "t": "Rango",
        "d": "$18-10=8$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "2e-pro-03",
    "materia": "2eso",
    "bloque": "probabilidad",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sucesos compatibles con un dado",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Se lanza un dado de seis caras.",
    "pista": "Cuenta los resultados favorables: pares $\\{2,4,6\\}$ y múltiplos de $5$ $\\{5\\}$, sin repetir.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de que sea par o múltiplo de $5$",
        "opciones": [
          "$\\frac{1}{2}$",
          "$\\frac{5}{6}$",
          "$\\frac{1}{3}$",
          "$\\frac{2}{3}$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Probabilidad de que no sea par ni múltiplo de $5$",
        "opciones": [
          "$\\frac{1}{3}$",
          "$\\frac{2}{3}$",
          "$\\frac{1}{2}$",
          "$\\frac{1}{6}$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "Favorables $\\{2,4,5,6\\}$: $\\frac{4}{6}=\\frac{2}{3}$."
      },
      {
        "t": "Apartado b",
        "d": "Contrario del anterior: $1-\\frac{2}{3}=\\frac{1}{3}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "2e-pro-04",
    "materia": "2eso",
    "bloque": "probabilidad",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Dos monedas",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Se lanzan dos monedas al aire.",
    "pista": "Espacio muestral: $CC, CX, XC, XX$.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de obtener al menos una cara",
        "opciones": [
          "$\\frac{1}{2}$",
          "$\\frac{3}{4}$",
          "$\\frac{1}{4}$",
          "$\\frac{2}{3}$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Probabilidad de obtener exactamente una cara",
        "opciones": [
          "$\\frac{1}{4}$",
          "$\\frac{3}{4}$",
          "$\\frac{1}{2}$",
          "$\\frac{2}{3}$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Al menos una cara",
        "d": "Tres casos de $4$: $\\frac{3}{4}$."
      },
      {
        "t": "Exactamente una cara",
        "d": "$CX$ y $XC$: $\\frac{2}{4}=\\frac{1}{2}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "2e-num-13",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Notación científica: nivel friki",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Pasa a notación científica o vuelve al número de siempre.",
    "pista": "La mantisa va entre $1$ y $10$. Cuenta los saltos de la coma.",
    "partes": [
      {
        "etiqueta": "a) $0,00045$",
        "opciones": [
          "$4,5\\cdot 10^{4}$",
          "$4,5\\cdot 10^{-4}$",
          "$45\\cdot 10^{-5}$",
          "$4,5\\cdot 10^{-5}$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) $(2\\cdot 10^3)\\cdot(3\\cdot 10^5)$",
        "opciones": [
          "$6\\cdot 10^{15}$",
          "$6\\cdot 10^{2}$",
          "$6\\cdot 10^{8}$",
          "$5\\cdot 10^{8}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) $\\frac{3\\cdot 10^6}{6\\cdot 10^2}$",
        "opciones": [
          "$2\\cdot 10^{4}$",
          "$5\\cdot 10^{4}$",
          "$0,5\\cdot 10^{3}$",
          "$5\\cdot 10^{3}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "Cuatro saltos a la derecha: $4,5\\cdot 10^{-4}$."
      },
      {
        "t": "b",
        "d": "Multiplica mantisas y suma exponentes: $6\\cdot 10^{8}$."
      },
      {
        "t": "c",
        "d": "Divide mantisas y resta exponentes: $0,5\\cdot 10^{4}=5\\cdot 10^{3}$."
      }
    ],
    "truco": "Multiplicar: suma exponentes. Dividir: réstalos. Y deja la mantisa entre $1$ y $10$.",
    "errorTipico": "Dejar la mantisa como $45\\cdot 10^{-5}$ o restar donde toca sumar."
  },
  {
    "id": "2e-alg-10",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Sistema en pareja",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Resuelve el sistema a la vieja usanza: $x+y=10$ y $x-y=4$.",
    "pista": "Suma las dos ecuaciones: las $y$ desaparecen.",
    "partes": [
      {
        "etiqueta": "a) Valor de $x$",
        "opciones": [
          "7",
          "3",
          "6",
          "8"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Valor de $y$",
        "opciones": [
          "4",
          "3",
          "6",
          "7"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) Valor de $2x+y$",
        "opciones": [
          "10",
          "14",
          "17",
          "20"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Suma",
        "d": "$(x+y)+(x-y)=10+4\\Rightarrow 2x=14\\Rightarrow x=7$."
      },
      {
        "t": "Sustituye",
        "d": "$7+y=10\\Rightarrow y=3$."
      },
      {
        "t": "Comprueba",
        "d": "$2\\cdot 7+3=17$."
      }
    ],
    "truco": "Si una ecuación tiene $+y$ y la otra $-y$, sumarlas es el camino corto.",
    "errorTipico": "Restar mal los signos al sumar ecuaciones o mezclar $x$ con $y$."
  },
  {
    "id": "2e-med-05",
    "materia": "2eso",
    "bloque": "medida",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Volumen y capacidad (la típica trampa)",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Un garrafón tiene $5$ litros de agua. Un cubo tiene $20$ cm de arista.",
    "pista": "$1$ L $= 1$ dm$^3$ $= 1000$ cm$^3$.",
    "partes": [
      {
        "etiqueta": "a) Volumen del cubo",
        "opciones": [
          "400 cm³",
          "6000 cm³",
          "8000 cm³",
          "4000 cm³"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Capacidad del cubo en litros",
        "opciones": [
          "8 L",
          "0,8 L",
          "80 L",
          "800 L"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "c) ¿Caben dos garrafones en el cubo?",
        "opciones": [
          "Sí, caben justos",
          "No, faltan 2 L",
          "Sí, y sobra 1 L",
          "No, faltan 4 L"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Volumen",
        "d": "$20^3=8000\\ \\text{cm}^3$."
      },
      {
        "t": "Capacidad",
        "d": "$8000:1000=8$ L."
      },
      {
        "t": "Dos garrafones",
        "d": "Necesitas $10$ L y caben $8$ L: faltan $2$ L."
      }
    ],
    "truco": "De cm$^3$ a litros se divide entre $1000$; de litros a cm$^3$, se multiplica.",
    "errorTipico": "Confundir $1$ L con $1$ cm$^3$ o multiplicar $20\\cdot 3$ en vez de $20^3$."
  },
  {
    "id": "2e-geo-10",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Círculos y semejanzas",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Un círculo tiene radio $5$ cm ($\\pi\\approx 3,14$). Dos triángulos semejantes tienen razón $2:3$.",
    "pista": "Longitudes van con la razón; áreas, con la razón al cuadrado.",
    "partes": [
      {
        "etiqueta": "a) Área del círculo",
        "opciones": [
          "$31,4\\ \\text{cm}^2$",
          "$157\\ \\text{cm}^2$",
          "$78,5\\ \\text{cm}^2$",
          "$25\\ \\text{cm}^2$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Longitud de la circunferencia",
        "opciones": [
          "$15,7$ cm",
          "$78,5$ cm",
          "$62,8$ cm",
          "$31,4$ cm"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) Razón de las áreas",
        "opciones": [
          "$4:9$",
          "$2:3$",
          "$8:27$",
          "$3:2$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Área",
        "d": "$\\pi r^2\\approx 3,14\\cdot 25=78,5\\ \\text{cm}^2$."
      },
      {
        "t": "Longitud",
        "d": "$2\\pi r\\approx 2\\cdot 3,14\\cdot 5=31,4$ cm."
      },
      {
        "t": "Semejanza",
        "d": "Al elevar los lados al cuadrado: $2^2:3^2=4:9$."
      }
    ],
    "truco": "En semejanza, si los lados van por $k$, el área va por $k^2$ y el volumen por $k^3$.",
    "errorTipico": "Pensar que las áreas siguen la misma razón que los lados."
  },
  {
    "id": "2e-fun-06",
    "materia": "2eso",
    "bloque": "funciones",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "La recta más buscada",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Una recta pasa por $(1,3)$ y $(3,7)$.",
    "pista": "Pendiente: cuánto sube la $y$ por cada paso de $x$.",
    "partes": [
      {
        "etiqueta": "a) Pendiente",
        "opciones": [
          "1",
          "2",
          "3",
          "4"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Ordenada en el origen",
        "opciones": [
          "0",
          "2",
          "1",
          "3"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) Valor de $y$ en $x=5$",
        "opciones": [
          "9",
          "10",
          "13",
          "11"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Pendiente",
        "d": "$m=\\frac{7-3}{3-1}=\\frac{4}{2}=2$."
      },
      {
        "t": "Ordenada",
        "d": "$3=2\\cdot 1+b\\Rightarrow b=1$."
      },
      {
        "t": "Valor",
        "d": "$y=2\\cdot 5+1=11$."
      }
    ],
    "truco": "Pendiente = subida entre avance. Si sale negativa, la recta baja.",
    "errorTipico": "Invertir la fracción ($\\Delta x/\\Delta y$) u olvidar la ordenada en el origen."
  },
  {
    "id": "2e-est-07",
    "materia": "2eso",
    "bloque": "estadistica",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Media con tabla (que no te engañen)",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Notas de un grupo: $0$ (2 alumnos), $5$ (3 alumnos), $8$ (4 alumnos) y $10$ (1 alumno).",
    "pista": "Multiplica cada valor por su frecuencia. Para la mediana, acumula frecuencias.",
    "partes": [
      {
        "etiqueta": "a) Media",
        "opciones": [
          "5,7",
          "5",
          "6",
          "6,5"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Moda",
        "opciones": [
          "5",
          "8",
          "5,7",
          "10"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) Mediana",
        "opciones": [
          "5",
          "5,5",
          "6,5",
          "8"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Media",
        "d": "Total de alumnos: $10$. Suma: $0\\cdot 2+5\\cdot 3+8\\cdot 4+10\\cdot 1=57$. Media $=57:10=5,7$."
      },
      {
        "t": "Moda",
        "d": "El valor más repetido es $8$ (4 alumnos)."
      },
      {
        "t": "Mediana",
        "d": "Posiciones $5$ y $6$: una es $5$ y otra $8$. Mediana $=\\frac{5+8}{2}=6,5$."
      }
    ],
    "truco": "Con tabla, cada valor pesa lo que dice su frecuencia. Nada de media simple.",
    "errorTipico": "Hacer la media de los valores sin mirar cuántas veces se repiten."
  },
  {
    "id": "2e-geo-12",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 2,
    "tipo": "opcion",
    "titulo": "Esfera: la última redonda",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Una esfera tiene radio $3$ cm. Preguntas de examen de las de siempre.",
    "pista": "Superficie: $4\\pi r^2$. Volumen: $\\frac43\\pi r^3$.",
    "partes": [
      {
        "etiqueta": "a) Superficie de la esfera",
        "opciones": [
          "$9\\pi\\ \\text{cm}^2$",
          "$36\\pi\\ \\text{cm}^2$",
          "$18\\pi\\ \\text{cm}^2$",
          "$27\\pi\\ \\text{cm}^2$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Volumen de la esfera",
        "opciones": [
          "$12\\pi\\ \\text{cm}^3$",
          "$27\\pi\\ \\text{cm}^3$",
          "$36\\pi\\ \\text{cm}^3$",
          "$108\\pi\\ \\text{cm}^3$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) Si el radio se duplica, ¿en cuánto se multiplica el volumen?",
        "opciones": [
          "$\\times2$",
          "$\\times4$",
          "$\\times6$",
          "$\\times8$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$4\\pi\\cdot 3^2=36\\pi\\ \\text{cm}^2$."
      },
      {
        "t": "b",
        "d": "$\\frac43\\pi\\cdot 3^3=36\\pi\\ \\text{cm}^3$."
      },
      {
        "t": "c",
        "d": "El volumen va con el cubo del radio: $2^3=8$."
      }
    ],
    "truco": "Superficie con $r^2$, volumen con $r^3$. Si el radio va por $k$, el volumen va por $k^3$.",
    "errorTipico": "Olvidar el $\\frac43$ en el volumen o pensar que duplicar el radio duplica el volumen."
  }
]
  );
})();
