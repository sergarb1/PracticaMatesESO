/* ESO Mates — Matemáticas · 3º ESO — Nivel reto (nivel 3) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
  {
    "id": "3e-num-06",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Fracción generatriz de periódico mixto",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Halla la fracción generatriz irreducible.",
    "pista": "Resta la parte no periódica y divide entre tantos $9$ como cifras del periodo y $0$ como cifras del anteperiodo.",
    "partes": [
      {
        "etiqueta": "a) $0{,}1666\\ldots$",
        "opciones": [
          "$\\frac{1}{3}$",
          "$\\frac{16}{100}$",
          "$\\frac{1}{6}$",
          "$\\frac{1}{16}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $0{,}8333\\ldots$",
        "opciones": [
          "$\\frac{8}{10}$",
          "$\\frac{5}{9}$",
          "$\\frac{3}{4}$",
          "$\\frac{5}{6}$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$\\frac{16-1}{90}=\\frac{15}{90}=\\frac{1}{6}$."
      },
      {
        "t": "Apartado b",
        "d": "$\\frac{83-8}{90}=\\frac{75}{90}=\\frac{5}{6}$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "3e-num-08",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Error absoluto y relativo",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Al aproximar $\\pi$ por $3{,}14$:",
    "pista": "Error absoluto $=|valor real-valor aproximado|$; error relativo $=$\\frac{error absoluto}{valor real}$.",
    "partes": [
      {
        "etiqueta": "a) Error absoluto (con $\\pi\\approx 3{,}1416$)",
        "opciones": [
          "0,0001",
          "0,01",
          "0,0016",
          "0,16"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) Error relativo aproximado",
        "opciones": [
          "$0{,}5\\%$",
          "$5\\%$",
          "$0{,}005\\%$",
          "$0{,}05\\%$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Error absoluto",
        "d": "$|3{,}1416-3{,}14|=0{,}0016$."
      },
      {
        "t": "Error relativo",
        "d": "$\\frac{0{,}0016}{3{,}14}\\approx 0{,}00051=0{,}05\\%$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "3e-num-10",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Operaciones con radicales",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Simplifica.",
    "pista": "Simplifica cada raíz por separado para poder sumar; en el producto multiplica los radicandos.",
    "partes": [
      {
        "etiqueta": "a) $\\sqrt{50}-\\sqrt{18}$",
        "opciones": [
          "$8\\sqrt{2}$",
          "$\\sqrt{32}$",
          "$2\\sqrt{2}$",
          "$4\\sqrt{2}$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "b) $\\sqrt{12}\\cdot\\sqrt{3}$",
        "opciones": [
          "$3\\sqrt{4}$",
          "36",
          "$6\\sqrt{3}$",
          "6"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$5\\sqrt{2}-3\\sqrt{2}=2\\sqrt{2}$."
      },
      {
        "t": "Apartado b",
        "d": "$\\sqrt{36}=6$."
      }
    ],
    "truco": "Haz una estimación rápida antes de calcular y comprueba que el resultado tiene un orden de magnitud razonable.",
    "errorTipico": "Error de cálculo con signos, paréntesis o prioridad de operaciones."
  },
  {
    "id": "3e-alg-10",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Problema de edades",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Un padre tiene $50$ años y su hijo $20$. ¿Cuántos años deben pasar para que la edad del padre sea el doble que la del hijo?",
    "pista": "Plantea $50+x=2(20+x)$.",
    "partes": [
      {
        "etiqueta": "a) Años que deben pasar",
        "opciones": [
          "10",
          "5",
          "15",
          "30"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Ecuación",
        "d": "$50+x=40+2x$."
      },
      {
        "t": "Resolver",
        "d": "$50-40=2x-x\\Rightarrow x=10$."
      },
      {
        "t": "Comprobar",
        "d": "Dentro de $10$ años: $60$ y $30$, y $60=2\\cdot 30$."
      }
    ],
    "truco": "Sustituye la solución en la ecuación o expresión original para comprobar que se cumple.",
    "errorTipico": "Olvidar cambiar el signo al pasar un término al otro lado o no aplicar la propiedad distributiva."
  },
  {
    "id": "3e-geo-07",
    "materia": "3eso",
    "bloque": "geometria",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Teorema de Tales",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Dos rectas cortadas por paralelas forman segmentos proporcionales.",
    "pista": "En el apartado b, reparte el total en $2+3=5$ partes iguales.",
    "partes": [
      {
        "etiqueta": "a) $\\dfrac{3}{4}=\\dfrac{x}{8}$: valor de $x$",
        "opciones": [
          "4",
          "6",
          "8",
          "12"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Un segmento de $12$ cm se divide en razón $2:3$. ¿Cuánto mide la parte menor?",
        "opciones": [
          "7,2 cm",
          "6 cm",
          "4,8 cm",
          "4 cm"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Apartado a",
        "d": "$x=\\frac{3\\cdot 8}{4}=6$."
      },
      {
        "t": "Apartado b",
        "d": "Cada parte mide $12:5=2{,}4$ cm; la menor mide $2\\cdot 2{,}4=4{,}8$ cm."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "3e-geo-08",
    "materia": "3eso",
    "bloque": "geometria",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Geometría en coordenadas",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Sean $A(0,0)$, $B(4,0)$ y $C(0,3)$.",
    "pista": "La base $AB$ mide $4$ y la altura es $3$; para la distancia, usa Pitágoras.",
    "partes": [
      {
        "etiqueta": "a) Área del triángulo $ABC$",
        "opciones": [
          "12",
          "7",
          "3",
          "6"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Distancia entre $B$ y $C$",
        "opciones": [
          "5",
          "7",
          "3",
          "4"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Área",
        "d": "$\\frac{4\\cdot 3}{2}=6$ unidades cuadradas."
      },
      {
        "t": "Distancia",
        "d": "$d=\\sqrt{4^2+3^2}=5$."
      }
    ],
    "truco": "Dibuja la figura, anota los datos y escribe la fórmula antes de sustituir.",
    "errorTipico": "Confundir perímetro con área o mezclar unidades de longitud y de superficie."
  },
  {
    "id": "3e-fun-06",
    "materia": "3eso",
    "bloque": "funciones",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Máximo de una parábola",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Para $y=-x^2+6x-5$:",
    "pista": "Como $a=-1<0$, la parábola abre hacia abajo y el vértice es un máximo.",
    "partes": [
      {
        "etiqueta": "a) Coordenada $x$ del vértice",
        "opciones": [
          "3",
          "-3",
          "6",
          "2"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Valor máximo",
        "opciones": [
          "-4",
          "4",
          "5",
          "13"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "Vértice",
        "d": "$x=-\\frac{6}{2\\cdot(-1)}=3$."
      },
      {
        "t": "Máximo",
        "d": "$y=-3^2+6\\cdot 3-5=-9+18-5=4$."
      }
    ],
    "truco": "Haz una tabla de valores o mira los puntos de corte para comprobar la gráfica.",
    "errorTipico": "Confundir la pendiente con la ordenada en el origen o intercambiar las variables."
  },
  {
    "id": "3e-suc-04",
    "materia": "3eso",
    "bloque": "sucesiones",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Suma de los términos de una geométrica",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Calcula la suma $3+6+12+\\cdots+192$.",
    "pista": "$192=3\\cdot 2^{n-1}$, luego $n=7$. Usa $S_n=a_1\\frac{r^n-1}{r-1}$.",
    "partes": [
      {
        "etiqueta": "a) Número de términos",
        "opciones": [
          "6",
          "7",
          "8",
          "5"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Suma",
        "opciones": [
          "384",
          "189",
          "381",
          "765"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Número de términos",
        "d": "$2^{n-1}=64\\Rightarrow n-1=6\\Rightarrow n=7$."
      },
      {
        "t": "Suma",
        "d": "$S_7=3\\cdot\\frac{2^7-1}{2-1}=3\\cdot 127=381$."
      }
    ],
    "truco": "Comprueba la diferencia o el cociente entre términos consecutivos.",
    "errorTipico": "Confundir la razón con el primer término o usar n en vez de n−1."
  },
  {
    "id": "3e-est-06",
    "materia": "3eso",
    "bloque": "estadistica",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Cambiar un dato",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Para los datos $3, 5, 5, 7, 10$:",
    "pista": "La media original es $6$. Al añadir $12$ hay $6$ datos; para la mediana ordena y promedia los centrales.",
    "partes": [
      {
        "etiqueta": "a) Nueva media si se añade un $12$",
        "opciones": [
          "6",
          "7",
          "7,5",
          "6,5"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Nueva mediana si se añade un $12$",
        "opciones": [
          "5",
          "7",
          "6",
          "6,5"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Media nueva",
        "d": "$\\frac{30+12}{6}=7$."
      },
      {
        "t": "Mediana nueva",
        "d": "Datos ordenados: $3,5,5,7,10,12$; media de $5$ y $7$: $6$."
      }
    ],
    "truco": "Ordena los datos antes de calcular mediana, moda o rango.",
    "errorTipico": "Dividir por n−1 en lugar de n o confundir frecuencia absoluta con relativa."
  },
  {
    "id": "3e-pro-05",
    "materia": "3eso",
    "bloque": "probabilidad",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Combinaciones y probabilidad",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "En un grupo hay $3$ chicas y $2$ chicos. Se eligen dos personas al azar.",
    "pista": "Hay $\\binom{5}{2}=10$ parejas; las formadas por dos chicas son $\\binom{3}{2}=3$.",
    "partes": [
      {
        "etiqueta": "a) Número de parejas posibles",
        "opciones": [
          "5",
          "20",
          "6",
          "10"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Probabilidad de que las dos sean chicas",
        "opciones": [
          "$\\frac{3}{10}$",
          "$\\frac{3}{5}$",
          "$\\frac{1}{5}$",
          "$\\frac{3}{20}$"
        ],
        "correcta": 0
      }
    ],
    "solucion": [
      {
        "t": "Parejas",
        "d": "$\\binom{5}{2}=\\frac{5\\cdot 4}{2}=10$."
      },
      {
        "t": "Dos chicas",
        "d": "$\\binom{3}{2}=3$ parejas favorables de $10$: $\\frac{3}{10}$."
      }
    ],
    "truco": "Escribe el espacio muestral o calcula el suceso contrario si es más corto.",
    "errorTipico": "Contar dos veces los casos favorables o aplicar Laplace con sucesos que no son equiprobables."
  },
  {
    "id": "3e-num-14",
    "materia": "3eso",
    "bloque": "numeros",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Racionalizar y errores",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Preguntas que separan al aprobado del notable.",
    "pista": "Para quitar una raíz del denominador, multiplica arriba y abajo por el conjugado.",
    "partes": [
      {
        "etiqueta": "a) $\\frac{1}{\\sqrt5-2}$",
        "opciones": [
          "$\\sqrt5-2$",
          "$\\sqrt5+2$",
          "$\\frac{\\sqrt5+2}{9}$",
          "$5+2$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Error absoluto al tomar $12,5$ en vez de $12,3$",
        "opciones": [
          "$0,02$",
          "2",
          "$0,2$",
          "20"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) Error relativo del apartado anterior",
        "opciones": [
          "$0,16\\%$",
          "$16,3\\%$",
          "$0,016\\%$",
          "$1,63\\%$"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "Multiplica por $\\sqrt5+2$: queda $\\frac{\\sqrt5+2}{5-4}=\\sqrt5+2$."
      },
      {
        "t": "b",
        "d": "$|12,5-12,3|=0,2$."
      },
      {
        "t": "c",
        "d": "$\\frac{0,2}{12,3}\\approx 0,0163=1,63\\%$."
      }
    ],
    "truco": "Error absoluto: resta en positivo. Error relativo: divide entre el valor real y pásalo a porcentaje.",
    "errorTipico": "Dividir el error relativo entre el valor aproximado o dejarlo en decimal sin porcentaje."
  },
  {
    "id": "3e-alg-12",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Bicuadrada y sistema: modo difícil",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Modo difícil activado. Aquí se demuestra quién manda.",
    "pista": "En la bicuadrada, haz $t=x^2$. Después deshaz el cambio y no olvides las soluciones negativas.",
    "partes": [
      {
        "etiqueta": "a) Soluciones de $x^4-5x^2+4=0$",
        "opciones": [
          "$-1$, $1$, $-2$ y $2$",
          "Solo 1 y 2",
          "$-1$ y $-2$",
          "0, 1, 2 y 4"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Soluciones del sistema $x+y=7$, $xy=12$",
        "opciones": [
          "2 y 5",
          "3 y 4",
          "1 y 12",
          "$-3$ y $-4$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) Factorización de $x^2-9$",
        "opciones": [
          "$(x-3)^2$",
          "$(x+9)(x-1)$",
          "$(x-3)(x+3)$",
          "$x(x-9)$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$t^2-5t+4=0\\Rightarrow t=1$ o $t=4$. Entonces $x=\\pm1$ o $x=\\pm2$."
      },
      {
        "t": "b",
        "d": "Dos números que suman $7$ y multiplican $12$: $3$ y $4$."
      },
      {
        "t": "c",
        "d": "Diferencia de cuadrados: $(x-3)(x+3)$."
      }
    ],
    "truco": "Si solo hay $x^4$, $x^2$ y número, es bicuadrada: ataca con $t=x^2$.",
    "errorTipico": "Quedarse solo con las raíces positivas de $x^2=t$ y perder las negativas."
  },
  {
    "id": "3e-pro-07",
    "materia": "3eso",
    "bloque": "probabilidad",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Combinatoria y azar",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Cuenta bien antes de apostar. El azar no perdona las prisas.",
    "pista": "Si el orden no importa, divide entre las permutaciones.",
    "partes": [
      {
        "etiqueta": "a) Formas de elegir 2 delegados entre 6 personas",
        "opciones": [
          "12",
          "30",
          "36",
          "15"
        ],
        "correcta": 3
      },
      {
        "etiqueta": "b) Probabilidad de sacar 2 cruces al lanzar 2 monedas",
        "opciones": [
          "$\\frac{1}{4}$",
          "$\\frac{1}{3}$",
          "$\\frac{1}{2}$",
          "$\\frac{3}{4}$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "c) $P(A\\cup B)$ si $P(A)=0,4$, $P(B)=0,3$ y $P(A\\cap B)=0,1$",
        "opciones": [
          "0,5",
          "0,6",
          "0,7",
          "0,8"
        ],
        "correcta": 1
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "$\\binom{6}{2}=\\frac{6\\cdot5}{2}=15$."
      },
      {
        "t": "b",
        "d": "Casos: CC, CX, XC, XX. Solo uno tiene dos cruces: $\\frac14$."
      },
      {
        "t": "c",
        "d": "$0,4+0,3-0,1=0,6$."
      }
    ],
    "truco": "Incompatibles: suma directamente. Si se solapan, resta la intersección.",
    "errorTipico": "Sumar sin restar la intersección o contar combinaciones donde el orden no importa."
  },
  {
    "id": "3e-alg-13",
    "materia": "3eso",
    "bloque": "algebra",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Inecuación de 2º grado",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "Nivel reto. Aquí se decide quién entra al examen con nota.",
    "pista": "Resuelve primero la ecuación (=$0$), dibuja la parábola y mira dónde queda por encima o por debajo del eje.",
    "partes": [
      {
        "etiqueta": "a) Solución de $x^2-4>0$",
        "opciones": [
          "$-2<x<2$",
          "$x<-2$ o $x>2$",
          "$x>2$",
          "$x<-2$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "b) Solución de $x^2-4x+3\\le0$",
        "opciones": [
          "$x\\le1$ o $x\\ge3$",
          "$x\\le3$",
          "$1\\le x\\le3$",
          "$x\\ge1$"
        ],
        "correcta": 2
      },
      {
        "etiqueta": "c) Solución de $x^2+1>0$",
        "opciones": [
          "Solo $x>0$",
          "Ningún número real",
          "$x\\ne0$",
          "Todos los números reales"
        ],
        "correcta": 3
      }
    ],
    "solucion": [
      {
        "t": "a",
        "d": "Raíces $x=\\pm2$. La parábola abre hacia arriba y es negativa entre ellas: $x<-2$ o $x>2$."
      },
      {
        "t": "b",
        "d": "Raíces $1$ y $3$. La parábola está por debajo del eje entre ellas: $1\\le x\\le3$."
      },
      {
        "t": "c",
        "d": "$x^2+1$ siempre es positivo: todos los reales."
      }
    ],
    "truco": "Dibuja la parábola. Con la forma de U se ve al momento si la solución es «entre» o «fuera».",
    "errorTipico": "Dar la región al revés: confundir el intervalo entre las raíces con el exterior."
  },
  {
    "id": "3e-pro-08",
    "materia": "3eso",
    "bloque": "probabilidad",
    "nivel": 3,
    "tipo": "opcion",
    "titulo": "Tabla de contingencia",
    "fuente": "LOMLOE · Matemáticas 3º ESO (adaptado)",
    "enunciado": "En una escuela de música hay $50$ alumnos: $30$ tocan la guitarra. De los que tocan la guitarra, $12$ son chicas; de los que no tocan, $8$ son chicas.",
    "pista": "Dibuja la tabla de $2\\times2$: filas guitarra sí/no, columnas chica/chico. Para la condicionada, mira solo la fila que toca.",
    "partes": [
      {
        "etiqueta": "a) Probabilidad de que un alumno sea chica",
        "opciones": [
          "$0,4$",
          "$0,3$",
          "$0,5$",
          "$0,6$"
        ],
        "correcta": 0
      },
      {
        "etiqueta": "b) Probabilidad de que sea chica si toca la guitarra",
        "opciones": [
          "$0,24$",
          "$0,4$",
          "$0,3$",
          "$0,6$"
        ],
        "correcta": 1
      },
      {
        "etiqueta": "c) Probabilidad de que toque la guitarra y sea chica",
        "opciones": [
          "$0,4$",
          "$0,3$",
          "$0,24$",
          "$0,12$"
        ],
        "correcta": 2
      }
    ],
    "solucion": [
      {
        "t": "Tabla",
        "d": "Guitarra: $12$ chicas y $18$ chicos. No guitarra: $8$ chicas y $12$ chicos. Total de chicas: $20$."
      },
      {
        "t": "a",
        "d": "$P(\\text{chica})=\\frac{20}{50}=0,4$."
      },
      {
        "t": "b",
        "d": "$P(\\text{chica}|\\text{guitarra})=\\frac{12}{30}=0,4$."
      },
      {
        "t": "c",
        "d": "$P(\\text{guitarra}\\cap\\text{chica})=\\frac{12}{50}=0,24$."
      }
    ],
    "truco": "Para la condicionada, reduce el mundo a la fila o columna del suceso que ya ha pasado.",
    "errorTipico": "Confundir $P(A\\cap B)$ con $P(A|B)$ o leer mal la tabla."
  }
]
  );
})();
