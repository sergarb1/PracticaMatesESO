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
  },
  {
    "id": "1e-num-15",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "La operación combinada del diablo",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Ponte el casco. Aquí caen potencias, paréntesis y fracciones.",
    "pista": "Orden: paréntesis, potencias, multiplicaciones y divisiones, y al final sumas y restas.",
    "partes": [
      {
        "etiqueta": "a) $(-2)^2-3\\cdot(4-6)$",
        "opciones": [
          "-2",
          "-10",
          "10",
          "4"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\frac{2}{3}+\\frac{1}{6}$",
        "opciones": [
          "$\\frac{3}{9}$",
          "$\\frac{1}{2}$",
          "$\\frac{2}{9}$",
          "$\\frac{5}{6}$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) $\\left(\\frac{1}{2}\\right)^2\\cdot 8$",
        "opciones": [
          "2",
          "$\\frac{1}{4}$",
          "4",
          "16"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "Paréntesis: $4-6=-2$. Potencia: $(-2)^2=4$. Entonces $4-3\\cdot(-2)=4+6=10$."
      },
      {
        "t": "Apartado b",
        "d": "Común denominador $6$: $\\frac{4}{6}+\\frac{1}{6}=\\frac{5}{6}$."
      },
      {
        "t": "Apartado c",
        "d": "$\\frac{1}{4}\\cdot 8=2$."
      }
    ],
    "truco": "Subraya la operación que va primero antes de calcular. Si lo haces todo a la vez, pum.",
    "errorTipico": "Operar de izquierda a derecha sin prioridad o creer que $(-2)^2=-4$."
  },
  {
    "id": "1e-alg-11",
    "materia": "1eso",
    "bloque": "algebra",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "El problema de las edades (sin drama)",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Marta tiene $x$ años. Su hermano tiene $3$ años más. Dentro de $5$ años sumarán $29$ años entre los dos.",
    "pista": "Apunta cuántos años tendrá cada uno dentro de $5$ años y suma.",
    "partes": [
      {
        "etiqueta": "a) Edad actual de Marta",
        "opciones": [
          "6",
          "8",
          "7",
          "13"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Edad actual de su hermano",
        "opciones": [
          "9",
          "10",
          "11",
          "14"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) Edad de Marta dentro de $5$ años",
        "opciones": [
          "12",
          "14",
          "15",
          "13"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Plantea",
        "d": "Dentro de $5$ años: $(x+5)+(x+3+5)=29$."
      },
      {
        "t": "Resuelve",
        "d": "$2x+13=29\\Rightarrow 2x=16\\Rightarrow x=8$."
      },
      {
        "t": "Comprueba",
        "d": "Marta tiene $8$ y su hermano $11$. Dentro de $5$ años: $13+16=29$. ✓"
      }
    ],
    "truco": "Prueba con números. Si Marta tiene $8$, comprueba que la suma cuadra y ganas tiempo.",
    "errorTipico": "Olvidar sumar los $5$ años a los dos hermanos o poner mal la diferencia de edades."
  },
  {
    "id": "1e-geo-10",
    "materia": "1eso",
    "bloque": "geometria",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Pitágoras y áreas: nivel jefe final",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Un rectángulo mide $8$ cm de base y $6$ cm de altura. Un rombo tiene diagonales de $10$ cm y $6$ cm. Un círculo tiene radio $3$ cm.",
    "pista": "Pitágoras para la diagonal. En el rombo, multiplica diagonales y divide entre $2$. En el círculo, $\\pi r^2$ con $\\pi\\approx 3,14$.",
    "partes": [
      {
        "etiqueta": "a) Diagonal del rectángulo",
        "opciones": [
          "10 cm",
          "8 cm",
          "12 cm",
          "14 cm"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Área del rombo",
        "opciones": [
          "15 cm²",
          "25 cm²",
          "30 cm²",
          "60 cm²"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) Área del círculo",
        "opciones": [
          "$9,42\\ \\text{cm}^2$",
          "$18,84\\ \\text{cm}^2$",
          "$28,26\\ \\text{cm}^2$",
          "$37,68\\ \\text{cm}^2$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Diagonal",
        "d": "$d=\\sqrt{8^2+6^2}=\\sqrt{100}=10$ cm."
      },
      {
        "t": "Rombo",
        "d": "$\\frac{10\\cdot 6}{2}=30\\ \\text{cm}^2$."
      },
      {
        "t": "Círculo",
        "d": "$\\pi\\cdot 3^2\\approx 3,14\\cdot 9=28,26\\ \\text{cm}^2$."
      }
    ],
    "truco": "El área del rombo es la mitad del rectángulo que lo envuelve. Dibújalo y lo ves.",
    "errorTipico": "Multiplicar las diagonales del rombo y olvidar dividir entre $2$."
  },
  {
    "id": "1e-pro-06",
    "materia": "1eso",
    "bloque": "probabilidad",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Apuesta gamberra",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Lanzas un dado de $6$ caras y una moneda. Sin trampas, ¿qué probabilidad hay de...?",
    "pista": "Cuenta casos favorables y todos los posibles. Con el dado y la moneda hay $6\\cdot 2=12$ casos.",
    "partes": [
      {
        "etiqueta": "a) Cara y número par",
        "opciones": [
          "$\\frac{1}{2}$",
          "$\\frac{1}{3}$",
          "$\\frac{1}{12}$",
          "$\\frac{1}{4}$"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Que NO salga un $6$",
        "opciones": [
          "$\\frac{5}{6}$",
          "$\\frac{1}{6}$",
          "$\\frac{1}{2}$",
          "$\\frac{1}{3}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "c) Que salga $3$ en el dado o cruz en la moneda",
        "opciones": [
          "$\\frac{1}{4}$",
          "$\\frac{7}{12}$",
          "$\\frac{5}{12}$",
          "$\\frac{1}{2}$"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "Caras pares: $2,4,6$ (3 casos) y moneda cara (1): $\\frac{3}{12}=\\frac{1}{4}$."
      },
      {
        "t": "Apartado b",
        "d": "Casos que no son $6$: $5$ de $6$, $\\frac{5}{6}$."
      },
      {
        "t": "Apartado c",
        "d": "Contrario: no $3$ y no cruz $=\\frac{5}{6}\\cdot\\frac{1}{2}=\\frac{5}{12}$. Entonces $1-\\frac{5}{12}=\\frac{7}{12}$."
      }
    ],
    "truco": "Si ves «al menos» o «NO», tira por el suceso contrario: $1-P(A)$. Suele ser más corto.",
    "errorTipico": "Sumar probabilidades de sucesos que se solapan sin restar lo repetido."
  },
  {
    "id": "1e-num-17",
    "materia": "1eso",
    "bloque": "numeros",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Compra gamberra: IVA y cambio",
    "fuente": "LOMLOE · Matemáticas 1º ESO (adaptado)",
    "enunciado": "Una camiseta cuesta $20$ € sin IVA. El IVA es del $21\\%$. Pagas con un billete de $50$ €.",
    "pista": "El IVA del $21\\%$ es multiplicar por $1,21$. Para el cambio, resta al billete.",
    "partes": [
      {
        "etiqueta": "a) Precio final con IVA",
        "opciones": [
          "22,10 €",
          "24 €",
          "24,20 €",
          "25,20 €"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Cambio si pagas con $50$ €",
        "opciones": [
          "25,20 €",
          "26,00 €",
          "26,80 €",
          "25,80 €"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "c) Cuánto es el IVA en euros",
        "opciones": [
          "4,20 €",
          "3,20 €",
          "4,00 €",
          "4,80 €"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$20\\cdot 1,21=24,20$ €."
      },
      {
        "t": "b",
        "d": "$50-24,20=25,80$ €."
      },
      {
        "t": "c",
        "d": "$24,20-20=4,20$ €."
      }
    ],
    "truco": "Para quitar el IVA de un precio final, divide entre $1,21$. No le restes el $21\\%$ a lo bruto.",
    "errorTipico": "Calcular el $21\\%$ sobre el precio que ya lleva IVA o sumar $21$ céntimos en vez de $21$ de cada $100$."
  }
]
  );
})();
