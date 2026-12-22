/* ESO Mates — Matemáticas · 2º ESO — Nivel reto (nivel 3) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "2e-num-11",
    "materia": "2eso",
    "bloque": "numeros",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "MCD y MCM en contexto",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Coincidir en el tiempo es un mínimo común múltiplo; repartir en grupos iguales, un máximo común divisor.",
    "partes": [
      {
        "etiqueta": "a) Un autobús sale cada $12$ min y otro cada $18$ min. Si coinciden a las 8:00, ¿cada cuánto vuelven a coincidir?",
        "opciones": [
          "36 min",
          "6 min",
          "30 min",
          "54 min"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Se reparten $24$ y $36$ objetos en grupos iguales lo más grandes posible. ¿Cuántos objetos tiene cada grupo?",
        "opciones": [
          "6",
          "12",
          "72",
          "18"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\operatorname{mcm}(12,18)=36$ min."
      },
      {
        "t": "Apartado b",
        "d": "$\\operatorname{mcd}(24,36)=12$ objetos."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "2e-alg-09",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Problema de edades con ecuación",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Un padre tiene $42$ años y su hijo $12$. ¿Cuántos años deben pasar para que la edad del padre sea el doble que la del hijo?",
    "pista": "Llama $x$ a los años que pasan y plantea $42+x=2(12+x)$.",
    "partes": [
      {
        "etiqueta": "a) Años que deben pasar",
        "opciones": [
          "12",
          "18",
          "20",
          "30"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Plantear",
        "d": "$42+x=2(12+x)$."
      },
      {
        "t": "Resolver",
        "d": "$42+x=24+2x\\Rightarrow 42-24=2x-x\\Rightarrow x=18$."
      },
      {
        "t": "Comprobar",
        "d": "Dentro de $18$ años: padre $60$, hijo $30$, y $60=2\\cdot 30$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "2e-geo-08",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Semejanza y áreas",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Dos figuras son semejantes con razón de semejanza $2:3$.",
    "pista": "Si las longitudes se multiplican por $k$, las áreas se multiplican por $k^2$.",
    "partes": [
      {
        "etiqueta": "a) Si el área de la pequeña es $20\\text{ cm}^2$, ¿cuál es el área de la grande?",
        "opciones": [
          "45 cm²",
          "30 cm²",
          "80 cm²",
          "60 cm²"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Razón entre sus áreas (pequeña/grande)",
        "opciones": [
          "$\\frac{2}{3}$",
          "$\\frac{4}{9}$",
          "$\\frac{8}{27}$",
          "$\\frac{9}{4}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Razón de áreas",
        "d": "$\\left(\\frac{2}{3}\\right)^2=\\frac{4}{9}$."
      },
      {
        "t": "Área grande",
        "d": "$20\\cdot\\frac{9}{4}=45\\text{ cm}^2$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "2e-geo-09",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Teorema de Pitágoras en contexto",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Una escalera de $5$ m está apoyada en una pared, con la base a $3$ m del muro.",
    "pista": "La escalera es la hipotenusa; la distancia al muro y la altura son los catetos.",
    "partes": [
      {
        "etiqueta": "a) Altura que alcanza en la pared",
        "opciones": [
          "3 m",
          "5,8 m",
          "4 m",
          "2 m"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Diagonal de un rectángulo de $12$ cm y $5$ cm",
        "opciones": [
          "17 cm",
          "60 cm",
          "15 cm",
          "13 cm"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Escalera",
        "d": "$h=\\sqrt{5^2-3^2}=\\sqrt{16}=4$ m."
      },
      {
        "t": "Diagonal",
        "d": "$d=\\sqrt{12^2+5^2}=\\sqrt{169}=13$ cm."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "2e-fun-05",
    "materia": "2eso",
    "bloque": "funciones",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Problema de tarifa",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Un taxi cobra $3$ € de bajada de bandera y $1{,}50$ € por kilómetro.",
    "pista": "El precio fijo es el término independiente y el precio por km es la pendiente.",
    "partes": [
      {
        "etiqueta": "a) Expresión del coste para $x$ km",
        "opciones": [
          "$y=3+1{,}5x$",
          "$y=1{,}5+3x$",
          "$y=3x$",
          "$y=1{,}5x$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Coste de un trayecto de $10$ km",
        "opciones": [
          "15 €",
          "18 €",
          "13,50 €",
          "30 €"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Expresión",
        "d": "$y=3+1{,}5x$."
      },
      {
        "t": "Valor",
        "d": "$y=3+1{,}5\\cdot 10=18$ €."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "2e-est-06",
    "materia": "2eso",
    "bloque": "estadistica",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Media con datos nuevos",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Resuelve.",
    "pista": "Suma total $=$ media $\\times$ número de datos.",
    "partes": [
      {
        "etiqueta": "a) La media de $5$ datos es $8$. Si añadimos $14$, ¿cuál es la nueva media?",
        "opciones": [
          "8,5",
          "9",
          "10",
          "7"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) La media de $3$ números es $10$ y dos de ellos son $8$ y $13$. ¿Cuál es el tercero?",
        "opciones": [
          "10",
          "5",
          "9",
          "12"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "Suma inicial $=5\\cdot 8=40$; nueva media $=\\frac{40+14}{6}=9$."
      },
      {
        "t": "Apartado b",
        "d": "Suma total $=3\\cdot 10=30$; el tercero es $30-8-13=9$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "2e-pro-05",
    "materia": "2eso",
    "bloque": "probabilidad",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Al menos un seis",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Se lanzan dos dados de seis caras.",
    "pista": "Usa el suceso contrario: «ningún 6» significa que los dos dados muestran del $1$ al $5$.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de obtener al menos un $6$",
        "opciones": [
          "$\\frac{1}{6}$",
          "$\\frac{1}{36}$",
          "$\\frac{10}{36}$",
          "$\\frac{11}{36}$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Probabilidad de no obtener ningún $6$",
        "opciones": [
          "$\\frac{25}{36}$",
          "$\\frac{11}{36}$",
          "$\\frac{5}{6}$",
          "$\\frac{1}{36}$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Ningún 6",
        "d": "$5\\cdot 5=25$ casos de $36$: $\\frac{25}{36}$."
      },
      {
        "t": "Al menos un 6",
        "d": "$1-\\frac{25}{36}=\\frac{11}{36}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  }
]
  );
})();
