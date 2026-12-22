# contextmp.md · Contexto completo de ESO Mates

> Documento de traspaso para abrir un agente en este directorio
> (`~/Escritorio/PracticaMatesESO`). Lee esto antes de tocar nada.

## 1. Qué es este proyecto

**ESO Mates** es una app web estática para practicar Matemáticas de **1º a 4º
de ESO**, alineada con los saberes básicos de la **LOMLOE** (Real Decreto
217/2022 y desarrollo autonómico; se toma como referencia la Comunitat
Valenciana). Es un proyecto hermano de *PAU Mates CV*
(`sergarb1/PracticaMatesPAU`, en `~/Escritorio/PracticaMatesPAU` o
`~/Desktop/...`): reutiliza la misma base técnica y el mismo enfoque didáctico,
pero el banco, los cursos, los formularios y la guía están adaptados a la ESO.

- **Autoría:** El Círculo de las Mates
  (<https://sergarb1.github.io/elcirculodelasmates>), autor `sergarb1
  <sergi.profesor@gmail.com>`.
- **Red:** app de la red de aplicaciones de Mejora tu Docencia
  (<https://mejoratudocencia.es/aplicaciones.html>).
- **Ubicación:** `~/Escritorio/PracticaMatesESO` (repositorio git local; **sin
  remoto en GitHub** todavía).
- **Fecha de creación:** 22 de diciembre de 2026.

## 2. Reglas no negociables

1. **Sin build, sin framework, sin backend, sin dependencias npm.** HTML + CSS +
   JavaScript clásico. Node solo para validación/herramientas.
2. **Idioma:** español, tono didáctico. Textos visibles en español.
3. **Autoría:** no añadir atribución de asistentes ni `Co-Authored-By` de
   herramientas. Los commits deben ir firmados solo por la autora
   (`sergarb1 <sergi.profesor@gmail.com>`). No hacer `git push` ni desplegar sin
   petición explícita del usuario.
4. **Rutas relativas `./`** en HTML, JS, manifest y Service Worker (el sitio
   puede publicarse en un subdirectorio de GitHub Pages).
5. **No tocar `vendor/`** salvo actualización deliberada de KaTeX (0.16.11).
6. **No usar `eval`** para corregir respuestas.
7. **No cambiar respuestas sin recalcularlas** (Python/SymPy está disponible:
   `python3 -c "import sympy"` funciona).
8. **Material adaptado, no oficial:** los ejercicios son propios y se basan en
   los saberes básicos de la LOMLOE; indicar en la guía/README que no son
   enunciados oficiales ni copias literales.
9. **Si se añade un recurso cacheado o un archivo de datos**, actualizar
   `index.html`, `sw.js` (subir `VERSION`), `scripts/validar-banco.mjs` y
   `ARCHIVOS` de `tools/audit.html`.

## 3. Stack y comandos

- HTML5 + CSS3 + JS clásico (`<script defer>`), sin módulos ES en el front.
- **KaTeX 0.16.11** local en `vendor/` (CSS, JS, auto-render y fuentes).
- **localStorage** para progreso, tema y simulacro.
- **Service Worker + manifest** para PWA instalable y offline.

```bash
cd ~/Escritorio/PracticaMatesESO
npm run serve                      # python -m http.server 8080
npm run validate                   # node scripts/validar-banco.mjs
node scripts/verificar-latex.mjs   # comprueba todas las fórmulas con KaTeX
```

Abrir `index.html` con doble clic funciona para practicar, pero la PWA y el
Service Worker requieren `http(s)` (`npm run serve`).

## 4. Mapa de archivos

```
index.html                     Shell; carga KaTeX, formulas.js, los 12 datos y app.js
manifest.webmanifest           Manifest PWA (nombre ESO Mates, rutas relativas)
sw.js                          Service Worker; VERSION = 'v1.0.0'; APP_SHELL
css/styles.css                 Estilos (reutilizados de PAU Mates CV) + badges nuevos
js/app.js                      Motor completo: estado, vistas, corrección, simulacro, PWA
js/formulas.js                 window.ESO_FORMULAS: formularios por curso y bloque
js/data/1eso/nivel-{1,2,3}.js  Banco de 1º ESO (44 ejercicios)
js/data/2eso/nivel-{1,2,3}.js  Banco de 2º ESO (49 ejercicios)
js/data/3eso/nivel-{1,2,3}.js  Banco de 3º ESO (50 ejercicios)
js/data/4eso/nivel-{1,2,3}.js  Banco de 4º ESO (52 ejercicios)
js/data/README.md              Esquema y reglas del banco
scripts/validar-banco.mjs      Validador del banco y de APP_SHELL
scripts/verificar-latex.mjs    Renderiza todas las fórmulas con KaTeX
tools/audit.html               Auditoría interactiva (window.__audit)
img/elcirculo-mates.png        Logo/foto del proyecto
icons/                         Iconos PWA (reutilizados)
vendor/                        KaTeX local (no tocar)
README.md                      Presentación del proyecto
AGENTS.md                      Instrucciones para agentes
handsoff.md                    Traspaso técnico resumido
contextmp.md                   Este documento
LICENSE                        MIT © 2026 El Círculo de las Mates
package.json                   Scripts serve/validate (sin dependencias)
.gitignore                     .tmp/, .chrome-perfil/, node_modules/, *.log...
```

No existen en este repo los scripts históricos `ampliar-*.mjs`, ni
`scripts/prueba-ui.mjs`, ni `js/formulas.js` de PAU. El generador del banco
actual fue un script temporal en `/tmp/eso` (base.py, c1.py, c2.py, c3.py,
c4.py, build.py) que **no está versionado**; si se necesita trazabilidad,
conviene portarlo a `scripts/` más adelante.

## 5. Arquitectura de la app (`js/app.js`)

- Datos globales: `window.ESO_DATA = { ejercicios: [] }` y
  `window.ESO_FORMULAS = { ... }`.
- `DATA = (window.ESO_DATA && window.ESO_DATA.ejercicios) || []`.
- `MATERIAS`: `1eso`, `2eso`, `3eso`, `4eso`, cada una con `nombre`, `corto`,
  `curso`, `ciclo` (Primer/Segundo ciclo), `rama: 'ESO'`, `desc`, `bloques`.
- `BLOQUES` (9): `numeros` 🧮, `algebra` 🔢, `medida` 📏, `geometria` 📐,
  `funciones` 📈, `estadistica` 📊, `probabilidad` 🎲, `sucesiones` 🔗,
  `trigonometria` 🔺.
- `NIVELES = { 1: 'Básico', 2: 'Medio', 3: 'Reto' }`.
- `Store` y `state` usan localStorage con prefijo **`esomates.`**:
  - `esomates.progreso.v1` (objeto con `ejercicios`, `marcados`, `historial`,
    `racha`, `simulacros`),
  - `esomates.materia` (curso activo; por defecto `1eso`),
  - `esomates.tema` (`claro`/`oscuro`),
  - `esomates.simulacro.v1` (simulacro en curso).
- `definicionesSimulacro(materia)`: planes por curso, todos con 4 secciones de
  **2,5 puntos** (total 10) y **60 minutos**:
  - 1eso: Números y medida / Álgebra / Geometría / Estadística y probabilidad.
  - 2eso: Números y medida / Álgebra / Geometría y funciones / Estadística y probabilidad.
  - 3eso: Números y sucesiones / Álgebra / Geometría / Funciones y estocástica.
  - 4eso: Números y sucesiones / Álgebra / Funciones y trigonometría / Geometría y estocástica.
- `construirSimulacro`: elige un ejercicio por sección (prefiere nivel ≥ 2),
  sin repetir; `fin = Date.now() + 60*60*1000`.
- Vistas (hash): `#/entrenar`, `#/pasos`, `#/simulacro`, `#/formulario`,
  `#/guia`, `#/progreso`.
- Corrección: `comprobarPractica()` para opción múltiple con `partes` (y
  código heredado para `opcion` sin apartados, que el banco no usa). Feedback,
  registro en Store y apertura de la solución al acertar.
- La guía (`renderGuia`) incluye los bloques LOMLOE, contenidos por curso,
  cómo usar la app, consejos, instalación y fuentes (BOE, Ministerio, CEICE,
  Mejora tu Docencia) + autoría de El Círculo de las Mates.
- El formulario (`renderFormulario`) lee `FORMULAS[state.materia]` y pinta
  grupos con `$...$` renderizado por KaTeX.
- PWA: botón “Instalar app”, tema claro/oscuro, aviso offline, registro de
  `./sw.js` solo en `http(s)`.

## 6. Banco de ejercicios

### Formato

Cada archivo `js/data/<curso>/nivel-N.js`:

```js
/* ESO Mates — Matemáticas · 1º ESO — Nivel básico (nivel 1) */
(function () {
  window.ESO_DATA = window.ESO_DATA || { ejercicios: [] };
  window.ESO_DATA.ejercicios.push(
    ...[
      { /* ejercicio */ }
    ]
  );
})();
```

Cada ejercicio (esquema completo en `js/data/README.md`):

```js
{
  id: '1e-num-01', materia: '1eso', bloque: 'numeros', nivel: 1,
  tipo: 'opcion', titulo: '...', fuente: 'LOMLOE · Matemáticas 1º ESO (adaptado)',
  enunciado: '...', pista: '...',
  partes: [{ etiqueta: 'a) $...$', opciones: ['...','...','...','...'], correcta: 0 }],
  solucion: [{ t: '...', d: '...' }, { t: '...', d: '...' }],
  truco: '...', errorTipico: '...'
}
```

- **Siempre `partes`** (1–4 apartados por ejercicio), 4 opciones por apartado,
  sin campos de respuesta numérica.
- `correcta` 0–3 repartido; estado actual: **99 / 97 / 96 / 96**.
- `id` = `<prefijo>-<abreviatura bloque>-<NN>` con prefijos `1e`, `2e`, `3e`,
  `4e` y abreviaturas `num`, `alg`, `med`, `geo`, `fun`, `est`, `pro`, `suc`, `tri`.
- `solucion`: 2–6 pasos; el modo Pasos usa ejercicios con ≥ 3 pasos.
- LaTeX inline con `$...$`, destacado `$$...$$`; usar `\lt`, `\gt`, `\\` en
  matrices; comas decimales en español (`0,75`). Evitar escapes problemáticos en
  cadenas Python no raw (se corrigió el banco con un saneador de caracteres de
  control).
- Bloque `medida` solo en 1º y 2º; `trigonometria` solo en 4º; `sucesiones` en
  3º y 4º; `funciones` en 2º–4º.

### Recuentos actuales

Total: **195 ejercicios · 388 apartados**.

| Curso | Total | Números | Álgebra | Medida | Geometría | Funciones | Estadística | Probabilidad | Sucesiones | Trigonometría |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1º ESO (`1eso`) | 44 | 12 | 9 | 4 | 8 | — | 6 | 5 | — | — |
| 2º ESO (`2eso`) | 49 | 11 | 9 | 4 | 9 | 5 | 6 | 5 | — | — |
| 3º ESO (`3eso`) | 50 | 11 | 10 | — | 8 | 6 | 6 | 5 | 4 | — |
| 4º ESO (`4eso`) | 52 | 9 | 9 | — | 8 | 7 | 6 | 5 | 3 | 5 |

Por nivel de dificultad: 1eso 23/16/5 · 2eso 17/25/7 · 3eso 10/30/10 ·
4eso 9/33/10 (n1/n2/n3).

### Cobertura temática (LOMLOE)

- **1º ESO:** divisibilidad (mcm/mcd, factorización), enteros, fracciones,
  decimales, potencias, porcentajes, proporcionalidad directa, notación
  científica, raíces; lenguaje algebraico, valor numérico, monomios, ecuaciones
  1º grado (con y sin denominadores), 2º grado sencilla, sistemas, patrones;
  unidades de longitud/masa/superficie/tiempo; ángulos, perímetro y área,
  triángulo, Pitágoras, circunferencia/círculo, escalas, rombo/trapecio, cubo;
  media, moda, mediana, rango, tabla de frecuencias, gráfico de sectores; dado,
  moneda, urnas, suceso contrario, suma de dos dados.
- **2º ESO:** enteros y potencias, fracciones, fracción generatriz, potencias
  de exponente entero, propiedades, radicales sencillos, notación científica,
  proporcionalidad inversa, porcentajes encadenados, interés simple, mcm/mcd en
  contexto; polinomios, producto, identidades notables, factor común, ecuaciones
  1º grado con denominadores, 2º grado, sistemas, raíces; capacidad/volumen,
  superficie; diagonal, Pitágoras, semejanza, áreas, círculo, ortoedro/cubo,
  cilindro/cono, pirámide/superficie cubo, semejanza y áreas; tablas, función
  afín, pendiente/recta, tipos de función, tarifa; media/moda/mediana,
  frecuencia relativa, media con tabla, barras, mediana/rango, media con datos
  nuevos; baraja, urnas, sucesos compatibles, dos monedas, al menos un 6.
- **3º ESO:** clasificación de números, potencias, radicales, exponente
  fraccionario, notación científica, fracción generatriz de periódico mixto,
  porcentajes, error absoluto/relativo, intervalos, operaciones con radicales,
  comparar fracciones; polinomios, división/Ruffini, teorema del resto,
  factorización, fracciones algebraicas, 2º grado, bicuadrada, inecuaciones,
  sistemas, edades; Pitágoras, semejanza, áreas, círculo, esfera, cilindro/cono,
  Tales, coordenadas; función afín, recta por dos puntos, parábola, dominio y
  recorrido, proporcionalidad inversa, máximo; aritmética, geométrica,
  recurrencia, suma geométrica; tipos de variable, media, tabla de frecuencias,
  varianza/desviación, sectores, cambiar un dato; incompatibles,
  independientes, sin reemplazo, frecuencia experimental, combinatoria.
- **4º ESO:** reales, radicales/racionalizar, notación científica, exponente
  fraccionario, logaritmos, propiedades, interés compuesto/simple, intervalos
  y valor absoluto; factorización, fracciones algebraicas, 2º grado,
  bicuadrada, inecuaciones, sistemas, ecuación con radicales, mezclas; afín,
  recta por dos puntos, cuadrática, dominio, exponencial, proporcionalidad
  inversa, tarifa; trigonometría (razones, notables, identidad, altura, resolver
  triángulo); vectores, punto medio/distancia, recta, paralelas/perpendiculares,
  general→explícita, esfera, intersección, posición relativa; media/varianza,
  CV, correlación, regresión, mediana/rango, media ponderada; combinatoria,
  condicionada, unión, probabilidad total, dados condicionados; aritmética,
  geométrica, límite.

### Añadir o corregir ejercicios

1. Edita `js/data/<curso>/nivel-<N>.js` (mismo nivel que el `nivel` del
   ejercicio; el validador lo comprueba).
2. Añade el objeto con `id` único. Mantén `partes` con 4 opciones y
   distractores plausibles; coloca la correcta en un índice que equilibre
   (contadores actuales 99/97/96/96).
3. Recalcula todo con Python/SymPy si tocas matemáticas.
4. `npm run validate` → debe decir «Todo correcto.» sin errores.
5. `node scripts/verificar-latex.mjs` → 0 errores.
6. Prueba en navegador (`npm run serve`).

## 7. Verificación hecha y resultados

- `npm run validate` → `Archivos: 12 · Ejercicios: 195 · Apartados: 388 · IDs
  únicos: 195`, reparto por curso y `Todo correcto.`
- `node scripts/verificar-latex.mjs` → `Fórmulas comprobadas: 2071 · errores: 0`.
- `node --check` correcto en `js/app.js`, `js/formulas.js`, `sw.js`,
  `scripts/validar-banco.mjs`.
- Se hizo una **prueba de humo con Chrome headless** de la portada
  (`--dump-dom`): renderiza 195 ejercicios, el curso por defecto 1º ESO y
  0 elementos `katex-error`. No se ha hecho revisión visual completa ni se ha
  ejecutado la auditoría `tools/audit.html`; pendiente hacerlo con
  `npm run serve`.
- No se ha hecho `git push` ni publicado en GitHub Pages.

## 8. Fuentes curriculares

- **Real Decreto 217/2022** (BOE, currículo básico ESO):
  <https://www.boe.es/buscar/act.php?id=BOE-A-2022-4975>. Los saberes de
  Matemáticas se organizan en seis sentidos: numérico, de la medida, espacial,
  algebraico, estocástico y socioafectivo.
- **Ministerio de Educación**, currículo LOMLOE de Matemáticas:
  <https://educagob.educacionfpydeportes.gob.es/curriculo/curriculo-lomloe/menu-curriculos-basicos/ed-secundaria-obligatoria/materias/matematicas.html>
- **CEICE Generalitat Valenciana**: <https://ceice.gva.es/>
- **Mejora tu Docencia**: <https://mejoratudocencia.es/aplicaciones.html>
- Revisión de saberes por curso (consulta de trabajo): páginas públicas de
  currículo LOMLOE por comunidad; se contrastó el reparto 1º–4º con
  `corrigiendo.es/lomloe/matematicas/` y la propuesta del Ministerio.
- En 4º ESO conviven Matemáticas A y B; la app reúne los saberes comunes y
  básicos de ambos itinerarios (indicado en la guía). Si se quiere separar A/B,
  crear materias o itinerarios nuevos.

## 9. Ideado / próximos pasos recomendados

1. **Probar en navegador** escritorio y móvil: vista Entrenar, selector de
   curso, filtros, Pasos, Simulacro de 60 min, Formulario, Guía, Progreso e
   instalación PWA; y `tools/audit.html`.
2. **Ampliar banco** (el usuario pidió «muchos»): se puede duplicar la cobertura
   con más nivel Reto en 1º/2º y más ejercicios por bloque; recordar validar
   con SymPy y reequilibrar el índice de la correcta.
3. **Crear remoto GitHub** cuando el usuario lo pida
   (`gh auth status` está autenticado como `sergarb1`), publicar en GitHub
   Pages (rama `main`, raíz) y actualizar README con la URL.
4. **Portar el generador** a `scripts/` para trazabilidad del banco (hoy está
   solo en `/tmp/eso`, no versionado).
5. **Revisar textos y fórmulas** de ejercicios dudosos o con errores típicos;
   el banco está validado estructuralmente, pero conviene una revisión
   matemática humana/agente adicional (por ejemplo con SymPy) ejercicio a
   ejercicio.
6. Posible mejora: separar Matemáticas A/B en 4º; añadir más trigonometría
   (3º/4º) o medida en 3º si se adapta el currículo autonómico.

## 10. Notas de estilo

- Títulos de ejercicios: cortos, en español, sin punto final.
- Tono de pistas: ayuda sin revelar el resultado.
- Trucos: atajo o idea clave; `errorTipico`: fallo frecuente y por qué.
- En la interfaz: “Entrenar”, “Pasos”, “Simulacro”, “Formulario”, “Guía”,
  “Progreso”; marca **ESO Mates**; pie con autoría de El Círculo de las Mates y
  mención a Mejora tu Docencia.
- No hay fecha límite ni calendario: el proyecto está preparado para que un
  agente lo retome desde este directorio.
