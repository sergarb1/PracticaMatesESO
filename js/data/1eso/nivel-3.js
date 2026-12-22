/* ESO Mates — Matemáticas · 1º ESO — Nivel reto (nivel 3) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "1e-num-12",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Jerarquía con fracciones",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Calcula paso a paso.",
    "pista": "Resuelve primero los paréntesis y busca el común denominador.",
    "partes": [
      {
        "etiqueta": "a) $\\left(\\dfrac{1}{2}+\\dfrac{1}{3}\\right)\\cdot\\dfrac{3}{5}$",
        "opciones": [
          "$\\frac{5}{6}$",
          "$\\frac{2}{5}$",
          "$\\frac{1}{2}$",
          "$\\frac{1}{5}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $1-\\left(\\dfrac{2}{3}-\\dfrac{1}{4}\\right)$",
        "opciones": [
          "$\\frac{5}{12}$",
          "$\\frac{11}{12}$",
          "$\\frac{1}{12}$",
          "$\\frac{7}{12}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Paréntesis",
        "d": "$\\frac{1}{2}+\\frac{1}{3}=\\frac{5}{6}$ y $\\frac{2}{3}-\\frac{1}{4}=\\frac{8-3}{12}=\\frac{5}{12}$."
      },
      {
        "t": "Operación final",
        "d": "$\\frac{5}{6}\\cdot\\frac{3}{5}=\\frac{15}{30}=\\frac{1}{2}$ y $1-\\frac{5}{12}=\\frac{7}{12}$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "1e-alg-09",
    "materia": "1eso",
    "bloque": "algebra",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Problema de edades",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "El perímetro de un rectángulo mide $26$ cm y el largo mide $3$ cm más que el ancho. Halla sus dimensiones.",
    "pista": "Llama $x$ al ancho y escribe el largo como $x+3$. Usa que el perímetro es $2(\\text{largo}+\\text{ancho})$.",
    "partes": [
      {
        "etiqueta": "a) Ancho",
        "opciones": [
          "$5$ cm",
          "4 cm",
          "6 cm",
          "8 cm"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Largo",
        "opciones": [
          "6 cm",
          "$8$ cm",
          "7 cm",
          "10 cm"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Plantear",
        "d": "$2\\big(x+(x+3)\\big)=26$."
      },
      {
        "t": "Resolver",
        "d": "$2(2x+3)=26\\Rightarrow 2x+3=13\\Rightarrow 2x=10\\Rightarrow x=5$."
      },
      {
        "t": "Interpretar",
        "d": "Ancho $=5$ cm y largo $=5+3=8$ cm."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "1e-geo-08",
    "materia": "1eso",
    "bloque": "geometria",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Volumen y superficie del cubo",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Un cubo tiene $4$ cm de arista.",
    "pista": "En un cubo, $V=a^3$ y el área total es $6a^2$.",
    "partes": [
      {
        "etiqueta": "a) Volumen",
        "opciones": [
          "64 cm³",
          "16 cm³",
          "48 cm³",
          "12 cm³"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Área total",
        "opciones": [
          "64 cm²",
          "96 cm²",
          "48 cm²",
          "16 cm²"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Volumen",
        "d": "$V=4^3=64\\text{ cm}^3$."
      },
      {
        "t": "Área",
        "d": "$A=6\\cdot 4^2=96\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "1e-est-06",
    "materia": "1eso",
    "bloque": "estadistica",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Media y datos nuevos",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Usa que suma de datos $=$ media $\\times$ número de datos.",
    "partes": [
      {
        "etiqueta": "a) La media de $4$ números es $7$. Si se añade un $12$, ¿cuál es la nueva media?",
        "opciones": [
          "7,5",
          "9",
          "8",
          "6"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) La media de $5$ datos es $6$ y la suma de $4$ de ellos es $25$. ¿Cuál es el quinto?",
        "opciones": [
          "6",
          "1",
          "11",
          "5"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "La suma inicial es $4\\cdot 7=28$. Con el nuevo dato: $(28+12):5=8$."
      },
      {
        "t": "Apartado b",
        "d": "La suma total es $5\\cdot 6=30$; el quinto dato es $30-25=5$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "1e-pro-05",
    "materia": "1eso",
    "bloque": "probabilidad",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Suma de dos dados",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Se lanzan dos dados de seis caras y se suma el resultado.",
    "pista": "Hay $36$ resultados equiprobables. Cuenta las parejas que suman $7$: $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de suma $7$",
        "opciones": [
          "$\\frac{1}{6}$",
          "$\\frac{7}{36}$",
          "$\\frac{1}{12}$",
          "$\\frac{5}{36}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Probabilidad de suma $12$",
        "opciones": [
          "$\\frac{1}{6}$",
          "$\\frac{1}{36}$",
          "$\\frac{1}{12}$",
          "$\\frac{2}{36}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Suma 7",
        "d": "Son $6$ parejas de $36$: $\\frac{6}{36}=\\frac{1}{6}$."
      },
      {
        "t": "Suma 12",
        "d": "Solo sirve la pareja $(6,6)$: $\\frac{1}{36}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  }
]
  );
})();
