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
  },
  {
    "id": "2e-alg-11",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Ecuación de 2º grado y producto notable",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Aquí se caen las prisas. Respira y factoriza.",
    "pista": "Para $x^2-5x+6=0$, busca dos números que sumen $5$ y multipliquen $6$.",
    "partes": [
      {
        "etiqueta": "a) Soluciones de $x^2-5x+6=0$",
        "opciones": [
          "$-2$ y $-3$",
          "1 y 6",
          "$-1$ y 6",
          "2 y 3"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Desarrollo de $(x+3)^2$",
        "opciones": [
          "$x^2+6x+9$",
          "$x^2+9$",
          "$x^2-6x+9$",
          "$x^2+3x+9$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "c) Soluciones de $x^2=16$",
        "opciones": [
          "Solo 4",
          "4 y $-4$",
          "Solo $-4$",
          "16 y $-16$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "(x-2)(x-3)=0\\Rightarrow x=2$ o $x=3$."
      },
      {
        "t": "b",
        "d": "$(x+3)^2=x^2+6x+9$."
      },
      {
        "t": "c",
        "d": "$x=\\pm 4$."
      }
    ],
    "truco": "Producto notable: el cuadrado de una suma siempre lleva el doble del producto en medio.",
    "errorTipico": "Pensar que $(x+3)^2=x^2+9$ o quedarte con una sola solución de $x^2=16$."
  },
  {
    "id": "2e-geo-11",
    "materia": "2eso",
    "bloque": "geometria",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Cilindro y diagonal del ortoedro",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Un cilindro tiene radio $3$ cm y altura $10$ cm ($\\pi\\approx 3,14$). Un ortoedro mide $3$, $4$ y $12$ cm.",
    "pista": "Volumen del cilindro: $\\pi r^2h$. Diagonal del ortoedro: Pitágoras en 3D.",
    "partes": [
      {
        "etiqueta": "a) Volumen del cilindro",
        "opciones": [
          "$94,2\\ \\text{cm}^3$",
          "$188,4\\ \\text{cm}^3$",
          "$282,6\\ \\text{cm}^3$",
          "$90\\ \\text{cm}^3$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Diagonal del ortoedro",
        "opciones": [
          "11 cm",
          "15 cm",
          "19 cm",
          "13 cm"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) Área lateral del cilindro",
        "opciones": [
          "$188,4\\ \\text{cm}^2$",
          "$94,2\\ \\text{cm}^2$",
          "$282,6\\ \\text{cm}^2$",
          "$60\\ \\text{cm}^2$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Volumen",
        "d": "$\\pi\\cdot 3^2\\cdot 10\\approx 282,6\\ \\text{cm}^3$."
      },
      {
        "t": "Diagonal",
        "d": "$\\sqrt{3^2+4^2+12^2}=\\sqrt{169}=13$ cm."
      },
      {
        "t": "Área lateral",
        "d": "$2\\pi rh\\approx 2\\cdot 3,14\\cdot 3\\cdot 10=188,4\\ \\text{cm}^2$."
      }
    ],
    "truco": "En 3D, la diagonal es $\\sqrt{a^2+b^2+c^2}$: Pitágoras dos veces.",
    "errorTipico": "Usar el diámetro como radio o sumar $a+b+c$ para la diagonal."
  },
  {
    "id": "2e-pro-06",
    "materia": "2eso",
    "bloque": "probabilidad",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Urna sin reemplazo",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Una urna tiene $4$ bolas rojas y $6$ azules. Sacas dos sin devolver la primera.",
    "pista": "Después de la primera extracción quedan $9$ bolas, no $10$.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de dos rojas",
        "opciones": [
          "$\\frac{1}{6}$",
          "$\\frac{2}{15}$",
          "$\\frac{4}{25}$",
          "$\\frac{1}{5}$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Probabilidad de una roja y una azul (en cualquier orden)",
        "opciones": [
          "$\\frac{4}{15}$",
          "$\\frac{4}{25}$",
          "$\\frac{8}{15}$",
          "$\\frac{2}{5}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) Probabilidad de al menos una roja",
        "opciones": [
          "$\\frac{1}{3}$",
          "$\\frac{4}{15}$",
          "$\\frac{3}{5}$",
          "$\\frac{2}{3}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$\\frac{4}{10}\\cdot\\frac{3}{9}=\\frac{12}{90}=\\frac{2}{15}$."
      },
      {
        "t": "b",
        "d": "$2\\cdot\\frac{4}{10}\\cdot\\frac{6}{9}=\\frac{48}{90}=\\frac{8}{15}$."
      },
      {
        "t": "c",
        "d": "Contrario (dos azules): $\\frac{6}{10}\\cdot\\frac{5}{9}=\\frac{1}{3}$. Entonces $1-\\frac{1}{3}=\\frac{2}{3}$."
      }
    ],
    "truco": "Sin reemplazo, el denominador baja: $10$ y luego $9$. Si te olvidas, fallo seguro.",
    "errorTipico": "Multiplicar por $4/10$ las dos veces como si devolvieras la bola."
  },
  {
    "id": "2e-alg-12",
    "materia": "2eso",
    "bloque": "algebra",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "El examen de las compras",
    "fuente": "LOMLOE · Matemáticas 2º ESO (adaptado)",
    "enunciado": "Tres sándwiches y dos refrescos cuestan $11$ €. Dos sándwiches y dos refrescos cuestan $8$ €.",
    "pista": "Resta las dos ecuaciones: los refrescos desaparecen y queda solo el precio del sándwich.",
    "partes": [
      {
        "etiqueta": "a) Precio de un sándwich",
        "opciones": [
          "2 €",
          "4 €",
          "5 €",
          "3 €"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Precio de un refresco",
        "opciones": [
          "1 €",
          "1,5 €",
          "2 €",
          "2,5 €"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "c) Precio de $4$ sándwiches y $3$ refrescos",
        "opciones": [
          "13 €",
          "15 €",
          "14 €",
          "16 €"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "Restando: $(3s+2r)-(2s+2r)=11-8\\Rightarrow s=3$ €."
      },
      {
        "t": "b",
        "d": "$2\\cdot3+2r=8\\Rightarrow 2r=2\\Rightarrow r=1$ €."
      },
      {
        "t": "c",
        "d": "$4\\cdot3+3\\cdot1=15$ €."
      }
    ],
    "truco": "Cuando la misma incógnita aparece con el mismo coeficiente en las dos ecuaciones, réstalas y te la cargas de un golpe.",
    "errorTipico": "Sumar las ecuaciones cuando conviene restar o no comprobar el resultado con los datos del enunciado."
  }
]
  );
})();
