/* ESO Mates — Matemáticas · 4º ESO — Nivel básico (nivel 1) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "4e-num-01",
    "materia": "4eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Números reales",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Clasifica cada número.",
    "pista": "Si la raíz es exacta, el número es racional; $\\pi$ tiene infinitas cifras sin periodo.",
    "partes": [
      {
        "etiqueta": "a) $\\sqrt{16}$",
        "opciones": [
          "Racional",
          "Irracional",
          "Entero negativo",
          "Complejo"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) $\\pi$",
        "opciones": [
          "Racional",
          "Irracional",
          "Entero",
          "Periódico puro"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\sqrt{16}=4$: es racional (y entero)."
      },
      {
        "t": "Apartado b",
        "d": "$\\pi$ no se puede escribir como fracción: es irracional."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "4e-alg-01",
    "materia": "4eso",
    "bloque": "algebra",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Factorización y raíces",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Factoriza $x^2-x-6$.",
    "pista": "Busca dos números que sumen $1$ y multipliquen $-6$ (cuidado con los signos).",
    "partes": [
      {
        "etiqueta": "a) Raíces",
        "opciones": [
          "$x=-3$ y $x=2$",
          "$x=3$ y $x=2$",
          "$x=3$ y $x=-2$",
          "$x=-3$ y $x=-2$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Factorización",
        "opciones": [
          "$(x+3)(x-2)$",
          "$(x-3)(x-2)$",
          "$(x+3)(x+2)$",
          "$(x-3)(x+2)$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Raíces",
        "d": "$3+(-2)=1$ y $3\\cdot(-2)=-6$."
      },
      {
        "t": "Factorización",
        "d": "$x^2-x-6=(x-3)(x+2)$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "4e-fun-01",
    "materia": "4eso",
    "bloque": "funciones",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Función afín",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Para $y=-2x+5$:",
    "pista": "En $y=mx+n$, la pendiente es $m$. Para el apartado b, sustituye $y=1$ y despeja.",
    "partes": [
      {
        "etiqueta": "a) Pendiente",
        "opciones": [
          "-2",
          "5",
          "2",
          "-5"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Valor de $x$ cuando $y=1$",
        "opciones": [
          "-2",
          "2",
          "3",
          "4"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Pendiente",
        "d": "$m=-2$, ordenada $n=5$."
      },
      {
        "t": "Valor de $x$",
        "d": "$1=-2x+5\\Rightarrow 2x=4\\Rightarrow x=2$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "4e-tri-01",
    "materia": "4eso",
    "bloque": "trigonometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Razones en un triángulo rectángulo",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "En un triángulo rectángulo, el cateto opuesto a $\\alpha$ mide $3$, el contiguo $4$ y la hipotenusa $5$.",
    "pista": "Seno $=$ opuesto/hipotenusa; tangente $=$ opuesto/contiguo.",
    "partes": [
      {
        "etiqueta": "a) $\\operatorname{sen}\\alpha$",
        "opciones": [
          "$\\frac{4}{5}$",
          "$\\frac{3}{4}$",
          "$\\frac{5}{3}$",
          "$\\frac{3}{5}$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) $\\operatorname{tg}\\alpha$",
        "opciones": [
          "$\\frac{3}{4}$",
          "$\\frac{4}{3}$",
          "$\\frac{3}{5}$",
          "$\\frac{5}{4}$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Seno",
        "d": "$\\operatorname{sen}\\alpha=\\frac{3}{5}$."
      },
      {
        "t": "Tangente",
        "d": "$\\operatorname{tg}\\alpha=\\frac{3}{4}$."
      }
    ],
    "truco": "Elige la razón que relaciona los datos con lo que buscas: seno, coseno o tangente.",
    "errorTipico": "Tener la calculadora en radianes o confundir el cateto opuesto con el contiguo."
  },
  {
    "id": "4e-tri-02",
    "materia": "4eso",
    "bloque": "trigonometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Razones de ángulos notables",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Calcula.",
    "pista": "Recuerda los valores de $30^\\circ, 45^\\circ$ y $60^\\circ$.",
    "partes": [
      {
        "etiqueta": "a) $\\operatorname{sen}30^\\circ$",
        "opciones": [
          "$\\frac{\\sqrt{3}}{2}$",
          "$\\frac{1}{2}$",
          "$\\frac{\\sqrt{2}}{2}$",
          "1"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) $\\operatorname{tg}45^\\circ$",
        "opciones": [
          "$\\frac{\\sqrt{2}}{2}$",
          "$\\sqrt{3}$",
          "1",
          "0"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\operatorname{sen}30^\\circ=\\frac{1}{2}$."
      },
      {
        "t": "Apartado b",
        "d": "$\\operatorname{tg}45^\\circ=1$."
      }
    ],
    "truco": "Elige la razón que relaciona los datos con lo que buscas: seno, coseno o tangente.",
    "errorTipico": "Tener la calculadora en radianes o confundir el cateto opuesto con el contiguo."
  },
  {
    "id": "4e-geo-01",
    "materia": "4eso",
    "bloque": "geometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Vectores y módulo",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Módulo $=\\sqrt{u_1^2+u_2^2}$; vector entre dos puntos $=B-A$.",
    "partes": [
      {
        "etiqueta": "a) Módulo de $\\vec u=(3,-4)$",
        "opciones": [
          "7",
          "5",
          "1",
          "25"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Vector $\\overrightarrow{AB}$ con $A(1,2)$ y $B(4,6)$",
        "opciones": [
          "$(5,8)$",
          "$(-3,-4)$",
          "$(3,4)$",
          "$(3,8)$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$|\\vec u|=\\sqrt{9+16}=5$."
      },
      {
        "t": "Apartado b",
        "d": "$\\overrightarrow{AB}=(4-1,6-2)=(3,4)$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "4e-geo-02",
    "materia": "4eso",
    "bloque": "geometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Punto medio y distancia",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Sean $A(1,2)$ y $B(7,10)$.",
    "pista": "Punto medio $=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$; distancia por Pitágoras.",
    "partes": [
      {
        "etiqueta": "a) Punto medio",
        "opciones": [
          "$(3,4)$",
          "$(8,12)$",
          "$(6,8)$",
          "$(4,6)$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Distancia entre $A$ y $B$",
        "opciones": [
          "10",
          "8",
          "6",
          "14"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Punto medio",
        "d": "$(\\frac{1+7}{2},\\frac{2+10}{2})=(4,6)$."
      },
      {
        "t": "Distancia",
        "d": "$\\sqrt{(7-1)^2+(10-2)^2}=\\sqrt{36+64}=10$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "4e-est-01",
    "materia": "4eso",
    "bloque": "estadistica",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Media y varianza",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Para los datos $1, 3, 5, 7, 9$:",
    "pista": "La media es $5$. Resta $5$ a cada dato, eleva al cuadrado, suma y divide entre $5$.",
    "partes": [
      {
        "etiqueta": "a) Media",
        "opciones": [
          "4",
          "5",
          "6",
          "25"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Varianza",
        "opciones": [
          "4",
          "16",
          "8",
          "2,83"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Media",
        "d": "$\\frac{1+3+5+7+9}{5}=5$."
      },
      {
        "t": "Varianza",
        "d": "$\\frac{16+4+0+4+16}{5}=\\frac{40}{5}=8$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "4e-suc-01",
    "materia": "4eso",
    "bloque": "sucesiones",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Sucesión aritmética",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Una sucesión aritmética tiene $a_1=7$ y diferencia $d=-2$.",
    "pista": "$a_n=a_1+(n-1)d$.",
    "partes": [
      {
        "etiqueta": "a) Término $a_{10}$",
        "opciones": [
          "-13",
          "25",
          "-11",
          "11"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Término general",
        "opciones": [
          "$7-2n$",
          "$2n+7$",
          "$9+2n$",
          "$9-2n$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Décimo término",
        "d": "$a_{10}=7+9\\cdot(-2)=7-18=-11$."
      },
      {
        "t": "Término general",
        "d": "$a_n=7-2(n-1)=7-2n+2=9-2n$."
      }
    ],
    "truco": "Comprueba la diferencia o el cociente entre términos consecutivos.",
    "errorTipico": "Confundir la razón con el primer término o usar n en vez de n−1."
  },
  {
    "id": "4e-num-10",
    "materia": "4eso",
    "bloque": "numeros",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Logaritmos: enciende motores",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Calcula sin calculadora. Sí, se puede.",
    "pista": "Pregúntate: ¿a qué número hay que elevar la base para que dé ese resultado?",
    "partes": [
      {
        "etiqueta": "a) $\\log_2 8$",
        "opciones": [
          "2",
          "4",
          "3",
          "8"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\log_{10} 1000$",
        "opciones": [
          "2",
          "10",
          "100",
          "3"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) $\\log_a 1$",
        "opciones": [
          "0",
          "1",
          "$a$",
          "No existe"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$2^3=8$, así que $\\log_2 8=3$."
      },
      {
        "t": "b",
        "d": "$10^3=1000$, así que $\\log_{10}1000=3$."
      },
      {
        "t": "c",
        "d": "Cualquier base elevada a $0$ da $1$: $\\log_a1=0$."
      }
    ],
    "truco": "$\\log_b x$ es el exponente al que elevas $b$ para obtener $x$.",
    "errorTipico": "Confundir base con resultado o pensar que $\\log 1$ no existe."
  },
  {
    "id": "4e-tri-06",
    "materia": "4eso",
    "bloque": "trigonometria",
    "nivel": 1,
    "tipo": "opcion",
    "titulo": "Trigonometría de bolsillo",
    "fuente": "LOMLOE · Matemáticas 4º ESO (adaptado)",
    "enunciado": "Triángulo rectángulo con hipotenusa $10$ y un ángulo de $30^\\circ$.",
    "pista": "SOH-CAH-TOA: seno = opuesto/hipotenusa, coseno = contiguo/hipotenusa, tangente = opuesto/contiguo.",
    "partes": [
      {
        "etiqueta": "a) $\\operatorname{sen} 30^\\circ$",
        "opciones": [
          "$\\frac{\\sqrt2}{2}$",
          "$\\frac{1}{2}$",
          "$\\frac{\\sqrt3}{2}$",
          "1"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Cateto opuesto al ángulo de $30^\\circ$",
        "opciones": [
          "$5\\sqrt3$",
          "10",
          "5",
          "3"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) Cateto contiguo al ángulo de $30^\\circ$",
        "opciones": [
          "5",
          "10",
          "$\\frac{10}{\\sqrt3}$",
          "$5\\sqrt3$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$\\operatorname{sen}30^\\circ=\\frac12$."
      },
      {
        "t": "b",
        "d": "Opuesto $=10\\cdot\\operatorname{sen}30^\\circ=10\\cdot\\frac12=5$."
      },
      {
        "t": "c",
        "d": "Contiguo $=10\\cdot\\cos30^\\circ=10\\cdot\\frac{\\sqrt3}{2}=5\\sqrt3$."
      }
    ],
    "truco": "Dibuja el triángulo y etiqueta opuesto, contiguo e hipotenusa antes de calcular.",
    "errorTipico": "Cambiar opuesto por contiguo o usar el ángulo en radianes sin querer."
  }
]
  );
})();
