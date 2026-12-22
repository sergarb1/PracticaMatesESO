# Banco de ejercicios

Contenido separado por **curso** (`1eso`, `2eso`, `3eso`, `4eso`) y, dentro de
cada uno, por **nivel de dificultad**. Cada archivo es un script clásico que
añade sus ejercicios a `window.ESO_DATA.ejercicios`; no hay que compilar nada.

```
js/data/
├── 1eso/
│   ├── nivel-1.js   básico
│   ├── nivel-2.js   medio
│   └── nivel-3.js   reto
├── 2eso/
├── 3eso/
└── 4eso/
```

## Niveles (`nivel`)

| `nivel` | Etiqueta | Para qué sirve |
|---|---|---|
| `1` | Básico | afianzar el concepto, primer contacto |
| `2` | Medio | ejercicios de clase y deberes |
| `3` | Reto | dificultad alta y problemas con varios pasos |

## Esquema de un ejercicio

Todos los ejercicios del banco son de opción múltiple con apartados (`partes`).
La app solo admite `tipo: 'opcion'` y el validador exige 4 opciones por
apartado, para que todas las preguntas se respondan tocando y quepan en móvil.

```js
{
  id: '1e-num-01',              // único; prefijo: 1e- | 2e- | 3e- | 4e-
  materia: '1eso',              // 1eso | 2eso | 3eso | 4eso
  bloque: 'numeros',            // ver tabla de bloques por curso
  nivel: 1,                     // 1 | 2 | 3
  tipo: 'opcion',
  titulo: 'MCM y MCD',          // título corto para la tarjeta
  fuente: 'LOMLOE · Matemáticas 1º ESO (adaptado)',
  enunciado: '...',             // texto; LaTeX entre $...$ o $$...$$
  pista: '...',                 // ayuda sin revelar la solución
  partes: [                     // 1–4 apartados
    {
      etiqueta: 'a) $...$',
      opciones: ['...', '...', '...', '...'],
      correcta: 0               // índice 0–3
    }
  ],
  solucion: [                   // 2–6 pasos; también alimenta el modo Pasos
    { t: 'Título del paso', d: 'Desarrollo con LaTeX' }
  ],
  truco: '...',                 // atajo o idea clave
  errorTipico: '...'            // error frecuente y por qué
}
```

## Reglas de respuesta

- Cada apartado lleva **exactamente 4 opciones** y `correcta` es el índice
  (0–3). `npm run validate` falla si hay menos o más.
- Las opciones deben ser distintas y los distractores deben corresponder a
  errores reales (signo cambiado, confundir una razón, olvidar un coeficiente…).
- Escribe los números con coma decimal (`0,2965`) en los textos y usa LaTeX
  (`$\frac{3}{4}$`) cuando convenga.
- Si el ejercicio tiene varios resultados, usa un apartado por resultado.
- Reparte la posición de la correcta entre los cuatro índices. El banco actual
  está equilibrado (99/97/96/96 apartados). No dejes siempre la respuesta en la
  primera opción.
- No uses `eval` para corregir.

### LaTeX

- Inline: `$...$`; destacado: `$$...$$`.
- Escapa `\\` para saltos de matriz y `\lt`, `\gt` en lugar de `<`, `>`.
- No uses backticks dentro de las cadenas.
- Los archivos actuales guardan las cadenas como JSON (barras dobladas). Si
  añades ejercicios a mano, puedes usar `String.raw` en un archivo nuevo, pero
  mantén el formato del archivo que edites.

## Bloques válidos por curso

| Curso | Bloques |
|---|---|
| `1eso` | `numeros`, `algebra`, `medida`, `geometria`, `estadistica`, `probabilidad` |
| `2eso` | `numeros`, `algebra`, `medida`, `geometria`, `funciones`, `estadistica`, `probabilidad` |
| `3eso` | `numeros`, `sucesiones`, `algebra`, `geometria`, `funciones`, `estadistica`, `probabilidad` |
| `4eso` | `numeros`, `algebra`, `sucesiones`, `funciones`, `trigonometria`, `geometria`, `estadistica`, `probabilidad` |

Los bloques temáticos son 9: `numeros`, `algebra`, `medida`, `geometria`,
`funciones`, `estadistica`, `probabilidad`, `sucesiones`, `trigonometria`.
Al añadir un bloque nuevo hay que declararlo en `MATERIAS` y `BLOQUES` de
`js/app.js`, en el validador, en la auditoría, en los estilos de las insignias
(`css/styles.css`) y en esta tabla. El simulacro agrupa los bloques por curso en
cuatro secciones mediante `definicionesSimulacro` (en `js/app.js`).

## Añadir ejercicios

1. Elige el archivo `js/data/<curso>/nivel-<N>.js` según el nivel.
2. Añade un objeto al array con un `id` nuevo.
3. Incluye siempre `pista`, `solucion`, `truco` y `errorTipico`: la app los usa.
4. Comprueba los cálculos con SymPy/Python antes de fijar opciones y correcta.
5. Ejecuta `npm run validate` y `node scripts/verificar-latex.mjs`.
6. Abre la app y verifica que el ejercicio se renderiza y corrige bien.

## Criterios de calidad

- Una sola idea matemática por ejercicio, con apartados claros.
- La respuesta debe poder comprobarse sin ambigüedad.
- Los distractores deben corresponder a errores reales, no ser absurdos.
- La solución desarrolla el razonamiento; el truco es un atajo, no otra solución.
- El contenido sigue los saberes básicos de la LOMLOE para la ESO; cita la
  fuente si adaptas un material oficial y no copies enunciados literales sin
  indicarlo.

## Verificación

```bash
npm run validate
node scripts/verificar-latex.mjs
```

El validador comprueba ids duplicados y prefijos, campos obligatorios, tipos,
niveles, índices de opción, opciones duplicadas, coherencia con el archivo,
recursos del Service Worker y recuentos por curso. Falla con código distinto de
0 si algo no cuadra.
