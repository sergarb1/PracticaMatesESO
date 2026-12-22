# handsoff · ESO Mates

Traspaso técnico y estado del proyecto. Fecha: 22 de diciembre de 2026.

## Qué es

App estática (HTML + CSS + JS clásico, sin build ni backend) para practicar
Matemáticas de 1º a 4º de ESO. Es un proyecto hermano de **PAU Mates CV**
(`sergarb1/PracticaMatesPAU`), con la misma base técnica, adaptado a los
saberes básicos de la LOMLOE.

Repositorio: <https://github.com/sergarb1/PracticaMatesESO>
App publicada: <https://sergarb1.github.io/PracticaMatesESO/>
Rama `main`, carpeta raíz, en GitHub Pages.

## Estado actual

- **247 ejercicios · 544 apartados · 12 archivos de datos**:
  - 1º ESO: 57 ejercicios · 125 apartados · 6 bloques
  - 2º ESO: 62 ejercicios · 136 apartados · 7 bloques
  - 3º ESO: 63 ejercicios · 140 apartados · 7 bloques
  - 4º ESO: 65 ejercicios · 143 apartados · 8 bloques
- Niveles de dificultad internos: 1 Básico, 2 Medio, 3 Reto.
- Posición de la correcta equilibrada: 138/136/135/135.
- Vistas: Entrenar, Pasos, Simulacro (60 min), Formulario, Guía, Progreso.
- PWA offline con KaTeX local (`VERSION = 'v1.1.0'` en `sw.js`).
- `npm run validate` → **Todo correcto.**
- `node scripts/verificar-latex.mjs` → **2983 fórmulas · 0 errores.**
- `node --check` correcto en `js/app.js`, `js/formulas.js`, `sw.js`,
  `scripts/validar-banco.mjs`.

## Archivos clave

- `index.html`: shell; carga KaTeX, `js/formulas.js`, los 12 archivos de datos
  (en orden 1eso → 4eso, nivel 1 → 3) y `js/app.js`.
- `js/app.js`: motor. Define `MATERIAS` (4 cursos con sus bloques), `BLOQUES`
  (9), `NIVELES`, `Store` (localStorage `esomates.*`), vistas y simulacro.
  `definicionesSimulacro(materia)` agrupa los bloques de cada curso en 4
  secciones de 2,5 puntos.
- `js/formulas.js`: `window.ESO_FORMULAS`, un array de grupos por bloque para
  cada curso.
- `js/data/<curso>/nivel-N.js`: banco. Cada archivo ejecuta
  `window.ESO_DATA = window.ESO_DATA || { ejercicios: [] }` y hace
  `window.ESO_DATA.ejercicios.push(...[...])`.
- `scripts/validar-banco.mjs`: validador propio de ESO Mates. Comprueba
  estructura, ids con prefijo, coherencia curso/nivel/archivo, 4 opciones por
  apartado, recursos de `APP_SHELL`, que los datos estén en `index.html` y
  `sw.js`, y el equilibrio de la correcta.
- `scripts/verificar-latex.mjs`: renderiza con KaTeX todas las fórmulas.
- `tools/audit.html`: auditoría interactiva; usa `ESO_DATA` y `ARCHIVOS` con
  los 12 archivos.
- `sw.js`: precachea shell, banco y KaTeX; `CACHE = 'eso-mates-' + VERSION`.

## Banco: resumen por curso y bloque

| Curso | Números | Álgebra | Medida | Geometría | Funciones | Estadística | Probabilidad | Sucesiones | Trigonometría |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1º ESO | 12 | 9 | 4 | 8 | — | 6 | 5 | — | — |
| 2º ESO | 11 | 9 | 4 | 9 | 5 | 6 | 5 | — | — |
| 3º ESO | 11 | 10 | — | 8 | 6 | 6 | 5 | 4 | — |
| 4º ESO | 9 | 9 | — | 8 | 7 | 6 | 5 | 3 | 5 |

## Cómo seguir

1. Para añadir ejercicios, usa `js/data/<curso>/nivel-<N>.js` con el esquema de
   `js/data/README.md`. Comprueba los cálculos con SymPy/Python antes de fijar
   la opción correcta y los distractores.
2. Valida con `npm run validate` y `node scripts/verificar-latex.mjs`.
3. Si añades archivos o recursos cacheados, actualiza `index.html`, `sw.js`
   (sube `VERSION`), validador y auditoría.
4. Prueba la app con `npm run serve` en `http://localhost:8080`.

## Pendiente / ideas

- Se comprobó la portada con Chrome headless: muestra los 247 ejercicios, el
  curso por defecto (1º ESO) y 0 errores de KaTeX. No se ha hecho una revisión
  visual completa; recomendable probar con `npm run serve` en escritorio y móvil.
- El banco incluye 52 ejercicios nuevos tipo prueba y con tono desenfadado,
  con pista, truco y error típico propios, y cubre huecos del temario
  (fracciones, coordenadas, IVA, esfera, prismas y pirámides, inecuación de
  2º grado, contingencia, logarítmica, ecuación trigonométrica y circunferencia).
- Separar Matemáticas A/B de 4º ESO si se quiere distinguir itinerarios.
- Generador del banco: se usó un script temporal en `/tmp/eso` (no está en el
  repositorio). Para trazabilidad, conviene crear en `scripts/` una herramienta
  de ampliación similar a las de PAU Mates CV.
- Repo creado y publicado en GitHub Pages (rama `main`, raíz).

## Reglas

- No añadir atribución de asistentes ni `Co-Authored-By` de herramientas en
  commits; firmar solo como la autora.
- No hacer `git push` sin petición explícita.
- Mantener rutas relativas `./` y no añadir dependencias npm.
