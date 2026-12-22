# ESO Mates

**Practica Matemáticas de 1º a 4º de ESO.** Ejercicios interactivos, pistas, trucos, soluciones paso a paso y simulacros cronometrados. Sin backend, sin cuentas y con funcionamiento sin conexión.

Proyecto de [El Círculo de las Mates](https://sergarb1.github.io/elcirculodelasmates) y app de la red de [Mejora tu Docencia](https://mejoratudocencia.es/aplicaciones.html).

## Qué incluye

- **4 cursos seleccionables:** 1º, 2º, 3º y 4º de ESO. Cada curso muestra solo los bloques que le corresponden.
- **195 ejercicios** repartidos en 9 bloques temáticos y tres niveles (básico, medio y reto), todos de opción múltiple y pensados para responder tocando en el móvil:
  - corrección automática de opción múltiple, sin escribir resultados,
  - **pista** antes de la solución,
  - **solución paso a paso**,
  - **truco** y **error típico**,
  - fuente del ejercicio (LOMLOE · Matemáticas · curso).
- **Modo Pasos:** reordena las fases de una solución.
- **Simulacro:** 60 minutos, cuatro preguntas por bloques (2,5 puntos cada una) y corrección al entregar.
- **Formulario** por curso y bloque, listo para imprimir.
- **Guía ESO** con los bloques de la LOMLOE, contenidos por curso, consejos, instalación y fuentes.
- **Progreso local:** ejercicios dominados, precisión, racha, marcados para repaso e historial de simulacros.
- **PWA instalable** y offline. KaTeX va incluido en el repositorio (`vendor/`), así que las fórmulas también se renderizan sin conexión.

## Contenido

| Curso | Ejercicios | Apartados | Bloques |
|---|---:|---:|---|
| 1º ESO | 44 | 82 | Números, Álgebra, Medida, Geometría, Estadística, Probabilidad |
| 2º ESO | 49 | 98 | Números, Álgebra, Medida, Geometría, Funciones, Estadística, Probabilidad |
| 3º ESO | 50 | 106 | Números, Sucesiones, Álgebra, Geometría, Funciones, Estadística, Probabilidad |
| 4º ESO | 52 | 102 | Números, Álgebra, Sucesiones, Funciones, Trigonometría, Geometría, Estadística, Probabilidad |

Los datos están separados por curso y nivel: `js/data/<curso>/nivel-1.js`, `nivel-2.js` y `nivel-3.js`. El esquema completo está en [`js/data/README.md`](js/data/README.md).

## Estructura

```
index.html                     Shell y orden de carga de scripts
css/styles.css                 Sistema visual responsive, tema claro/oscuro
js/app.js                      Estado, vistas, corrección, simulacro y PWA
js/formulas.js                 Formularios por curso
js/data/1eso/nivel-N.js        Banco de 1º ESO por nivel
js/data/2eso/nivel-N.js        Banco de 2º ESO por nivel
js/data/3eso/nivel-N.js        Banco de 3º ESO por nivel
js/data/4eso/nivel-N.js        Banco de 4º ESO por nivel
img/elcirculo-mates.png        Foto del proyecto
tools/audit.html               Auditoría interactiva del banco
vendor/                        KaTeX local (CSS, JS, auto-render y fuentes)
icons/                         Iconos de la PWA
sw.js                          Service Worker (offline)
manifest.webmanifest           Manifest de instalación
scripts/validar-banco.mjs      Validación del contenido
scripts/verificar-latex.mjs    Renderiza todas las fórmulas con KaTeX
handsoff.md                    Traspaso técnico y estado del proyecto
contextmp.md                   Contexto para abrir un agente en este directorio
```

## Uso local

No hay instalación ni build. Solo necesitas un servidor estático para probar la PWA:

```bash
npm run serve
# http://localhost:8080
```

También puedes abrir `index.html` con doble clic: la práctica funciona, pero el Service Worker y la instalación requieren `http(s)`.

### Validar el banco

```bash
npm run validate
node scripts/verificar-latex.mjs
```

`npm run validate` comprueba ids, campos, niveles, coherencia carpeta/curso/nivel, respuestas, opciones, pasos y que todos los recursos precacheados existan. `verificar-latex.mjs` renderiza todas las fórmulas con KaTeX.

### Auditoría interactiva

La página [`tools/audit.html`](tools/audit.html) valida el banco en el navegador: estructura, respuestas, opciones, coherencia de archivos, LaTeX y recuentos. Expone el resultado en `window.__audit` y permite descargar un informe JSON. Para probarla: `npm run serve` y abrir `http://localhost:8080/tools/audit.html`.

## Añadir ejercicios

1. Elige el archivo: `js/data/<curso>/nivel-<N>.js` según el nivel de dificultad.
2. Copia la estructura de un ejercicio existente (ver esquema en `js/data/README.md`).
3. Incluye siempre `pista`, `solucion`, `truco` y `errorTipico`.
4. Reparte la posición de la respuesta correcta entre los cuatro índices.
5. Ejecuta `npm run validate` y prueba en el navegador.

## PWA y funcionamiento sin conexión

- El manifest usa rutas relativas, así que funciona en un subdirectorio de GitHub Pages.
- El Service Worker precachea el shell, los datos, KaTeX y los iconos; las fuentes de KaTeX se cachean al usarse.
- El progreso se guarda en `localStorage` del dispositivo (`esomates.progreso.v1`, `esomates.materia`, `esomates.tema`, `esomates.simulacro.v1`). No se envía nada a ningún servidor.
- Instalación: botón **Instalar app** en la cabecera (Chrome/Edge) o **Compartir → Añadir a pantalla de inicio** en Safari/iOS.

## Publicación

El sitio está pensado para servirse desde una rama `main`, carpeta raíz, en GitHub Pages. El repositorio local está en `~/Escritorio/PracticaMatesESO`; todavía no tiene remoto en GitHub.

## Fuentes y criterios

- **Real Decreto 217/2022 (BOE):** currículo básico de la Educación Secundaria Obligatoria. <https://www.boe.es/buscar/act.php?id=BOE-A-2022-4975>
- **Ministerio de Educación:** currículo LOMLOE de Matemáticas. <https://educagob.educacionfpydeportes.gob.es/curriculo/curriculo-lomloe/menu-curriculos-basicos/ed-secundaria-obligatoria/materias/matematicas.html>
- **Generalitat Valenciana · CEICE:** desarrollo autonómico del currículo. <https://ceice.gva.es/>
- **Mejora tu Docencia:** red de aplicaciones educativas. <https://mejoratudocencia.es/aplicaciones.html>

Los ejercicios son **material propio adaptado** a los saberes básicos de la LOMLOE, no enunciados oficiales ni reproducciones literales de materiales editoriales. El currículo autonómico y la programación del centro prevalecen sobre esta app.

## Licencia

MIT © 2026 El Círculo de las Mates. KaTeX se distribuye con licencia MIT; consulta `vendor/README.txt`.
