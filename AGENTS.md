# AGENTS.md · ESO Mates

App estática para practicar Matemáticas de 1º a 4º de ESO, alineada con los
saberes básicos de la LOMLOE. Proyecto de **El Círculo de las Mates**
(<https://sergarb1.github.io/elcirculodelasmates>) y app de la red de
aplicaciones de [Mejora tu Docencia](https://mejoratudocencia.es/aplicaciones.html).

## Stack

- HTML + CSS + JavaScript clásico. **Sin build, sin framework, sin backend.**
- KaTeX 0.16.11 copiado en `vendor/` para renderizar LaTeX **offline**.
- `localStorage` para progreso, tema y preferencias.
- Service Worker + `manifest.webmanifest` para PWA instalable.
- Node solo para validación y herramientas de contenido; no hay dependencias npm.

## Ejecutar

```bash
npm run serve      # http://localhost:8080  (python -m http.server)
npm run validate   # valida el banco de ejercicios
node scripts/verificar-latex.mjs  # renderiza todas las fórmulas con KaTeX
```

No abras `index.html` con doble clic para probar la PWA: usa el servidor local.
La app también funciona con `file://` (sin Service Worker ni instalación).

## Mapa

```
index.html                    shell, orden de carga de scripts
css/styles.css                sistema visual, responsive, temas claro/oscuro
js/app.js                     estado, vistas, corrección, simulacro, PWA
js/formulas.js                formularios por curso/bloque
js/data/<curso>/nivel-N.js    banco por curso (1eso..4eso) y nivel (1..3)
img/elcirculo-mates.png       foto del proyecto
tools/audit.html              auditoría interactiva del banco
vendor/katex...               KaTeX local + fuentes
sw.js                         caché offline
manifest.webmanifest          instalación PWA
icons/                        iconos PNG/SVG
scripts/validar-banco.mjs     comprobación del contenido
scripts/verificar-latex.mjs   renderiza todas las fórmulas con KaTeX
handsoff.md                   traspaso técnico y estado del proyecto
contextmp.md                  contexto para abrir un agente en este directorio
```

## Estado de la app

- Banco actual: **195 ejercicios** y **388 apartados** en 12 archivos (3 niveles
  por curso): 44 de 1º ESO, 49 de 2º ESO, 50 de 3º ESO y 52 de 4º ESO.
- **4 cursos**: `1eso`, `2eso`, `3eso`, `4eso`. Cada uno declara sus bloques en
  `MATERIAS` de `js/app.js`. **9 bloques temáticos**: `numeros`, `algebra`,
  `medida`, `geometria`, `funciones`, `estadistica`, `probabilidad`,
  `sucesiones`, `trigonometria`.
- Bloques por curso:
  - 1º ESO: numeros, algebra, medida, geometria, estadistica, probabilidad.
  - 2º ESO: + funciones.
  - 3º ESO: + sucesiones (sin trigonometria).
  - 4º ESO: numeros, algebra, sucesiones, funciones, trigonometria, geometria,
    estadistica, probabilidad (sin medida).
- Todas las preguntas son de **opción múltiple**; cada apartado tiene 4 opciones
  con distractores verosímiles y la solución se responde tocando. El banco usa
  siempre `partes`.
- La respuesta correcta está repartida entre los cuatro índices (≈99/97/96/96).
- Vistas por hash: `#/entrenar`, `#/pasos`, `#/simulacro`, `#/formulario`,
  `#/guia`, `#/progreso`.
- `js/app.js` define `MATERIAS`, `BLOQUES` y el `Store`. El banco se carga antes
  que `app.js` mediante `<script defer>` en `index.html`. El simulacro agrupa
  los bloques por curso en cuatro secciones con `definicionesSimulacro`.
- Datos globales: `window.ESO_DATA` (banco) y `window.ESO_FORMULAS`
  (formularios). Claves de `localStorage`: `esomates.progreso.v1`,
  `esomates.materia`, `esomates.tema`, `esomates.simulacro.v1`.
- Modos: práctica con filtros y selector directo de ejercicio; reordenar pasos de
  una solución; simulacro de 60 minutos con temporizador; formulario; guía;
  progreso. El simulacro usa ejercicios de opción múltiple.

## Ampliar contenido

1. Lee `js/data/README.md` (esquema completo).
2. Añade el ejercicio en `js/data/<curso>/nivel-<N>.js` según su nivel
   (1 básico, 2 medio, 3 reto), con un `id` nuevo con prefijo del curso
   (`1e-`, `2e-`, `3e-`, `4e-`) y bloque válido para ese curso.
3. `npm run validate`.
4. `node scripts/verificar-latex.mjs` y comprueba en el navegador que el
   enunciado y la solución se renderizan.
5. Si añades un archivo de datos nuevo, inclúyelo en `index.html` **antes** de
   `js/app.js`, en `sw.js` (sube `VERSION`), en `scripts/validar-banco.mjs` y en
   `ARCHIVOS` de `tools/audit.html`.
6. Si añades un recurso al shell, actualízalo también en `sw.js` y sube `VERSION`
   para invalidar la caché antigua.

## Reglas de trabajo

- Mantén el estilo existente: español, tono didáctico, sin dependencias nuevas.
- No cambies respuestas sin recalcularlas y comprobarlas (SymPy/Python es útil).
- No introduzcas `eval` para corregir respuestas.
- Respeta la ruta relativa (`./`): el sitio se puede publicar en un subdirectorio
  de GitHub Pages.
- No toques `vendor/` salvo actualización deliberada de KaTeX.
- Cita fuentes y aclara que el material es adaptado, no oficial.
- No añadas atribución de asistentes ni `Co-Authored-By` de herramientas: los
  commits quedan firmados solo por la autora. La autora del proyecto es
  **El Círculo de las Mates** (`sergarb1 <sergi.profesor@gmail.com>`).
- No hagas `git push` ni despliegues sin que lo pida el usuario.

## Contenido y fuentes

- **Real Decreto 217/2022 (BOE):** currículo básico de la ESO. Saberes básicos
  de Matemáticas organizados en seis sentidos: numérico, de la medida, espacial,
  algebraico, estocástico y socioafectivo.
- **Ministerio de Educación:** currículo LOMLOE de Matemáticas por curso.
- **CEICE (Generalitat Valenciana):** desarrollo autonómico del currículo.
- **Mejora tu Docencia:** red de aplicaciones educativas.

El reparto por cursos del banco sigue la secuenciación habitual LOMLOE:
1º números enteros/racionales, divisibilidad, fracciones, porcentajes,
geometría plana, estadística y probabilidad; 2º potencias, raíces,
proporcionalidad, polinomios, ecuaciones, sistemas, funciones lineales, cuerpos
y probabilidad; 3º reales, radicales, polinomios y factorización, ecuaciones de
2º grado, inecuaciones, sucesiones, funciones, semejanza, áreas y volúmenes,
estadística y probabilidad; 4º reales, logaritmos, álgebra, funciones,
trigonometría, geometría analítica, sucesiones, estadística y probabilidad.
