#!/usr/bin/env node
/* Valida el banco de ejercicios de ESO Mates sin dependencias.
   Uso: npm run validate */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const MATERIAS = {
  '1eso': ['numeros', 'algebra', 'medida', 'geometria', 'estadistica', 'probabilidad'],
  '2eso': ['numeros', 'algebra', 'medida', 'geometria', 'funciones', 'estadistica', 'probabilidad'],
  '3eso': ['numeros', 'sucesiones', 'algebra', 'geometria', 'funciones', 'estadistica', 'probabilidad'],
  '4eso': ['numeros', 'algebra', 'sucesiones', 'funciones', 'trigonometria', 'geometria', 'estadistica', 'probabilidad']
};
const PREFIJOS = { '1eso': '1e', '2eso': '2e', '3eso': '3e', '4eso': '4e' };
const TIPOS = ['opcion'];
const ERRORES = [];
const AVISOS = [];
const archivos = [];

for (const materia of Object.keys(MATERIAS)) {
  const dir = path.join(ROOT, 'js', 'data', materia);
  if (!fs.existsSync(dir)) {
    ERRORES.push(`Falta la carpeta js/data/${materia}`);
    continue;
  }
  const encontrados = fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort();
  if (encontrados.length !== 3) {
    ERRORES.push(`${materia}: se esperan 3 archivos nivel-1..3.js y hay ${encontrados.length}`);
  }
  for (const archivo of encontrados) {
    archivos.push({ materia, archivo, ruta: path.join(dir, archivo) });
  }
}

const contexto = { window: {} };
vm.createContext(contexto);
for (const item of archivos) {
  try {
    vm.runInContext(fs.readFileSync(item.ruta, 'utf8'), contexto, { filename: item.ruta });
  } catch (error) {
    ERRORES.push(`${item.ruta}: no se puede ejecutar (${error.message})`);
  }
}

const ejercicios = contexto.window.ESO_DATA ? contexto.window.ESO_DATA.ejercicios : [];
if (!ejercicios.length) {
  ERRORES.push('No se ha cargado ningún ejercicio');
}

const ids = new Set();
const control = /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/;
const posiciones = [0, 0, 0, 0];
let apartados = 0;

function texto(valor, campo, id) {
  if (typeof valor !== 'string' || !valor.trim()) {
    ERRORES.push(`${id}: «${campo}» debe ser un texto no vacío`);
    return;
  }
  if (control.test(valor)) {
    ERRORES.push(`${id}: «${campo}» contiene caracteres de control (revisa los backslashes de LaTeX)`);
  }
}

for (const ej of ejercicios) {
  const id = ej.id || '(sin id)';
  if (!ej.id || typeof ej.id !== 'string') {
    ERRORES.push(`${id}: falta el id`);
  } else if (ids.has(ej.id)) {
    ERRORES.push(`${id}: id duplicado`);
  } else {
    ids.add(ej.id);
  }
  if (!MATERIAS[ej.materia]) {
    ERRORES.push(`${id}: materia desconocida «${ej.materia}»`);
  } else {
    if (!MATERIAS[ej.materia].includes(ej.bloque)) {
      ERRORES.push(`${id}: bloque «${ej.bloque}» no válido para ${ej.materia}`);
    }
    if (typeof ej.id === 'string' && !ej.id.startsWith(PREFIJOS[ej.materia] + '-')) {
      ERRORES.push(`${id}: el id debe empezar por «${PREFIJOS[ej.materia]}-»`);
    }
  }
  if (![1, 2, 3].includes(ej.nivel)) {
    ERRORES.push(`${id}: nivel debe ser 1, 2 o 3`);
  }
  if (!TIPOS.includes(ej.tipo)) {
    ERRORES.push(`${id}: tipo «${ej.tipo}» no válido`);
  }
  texto(ej.titulo, 'titulo', id);
  texto(ej.fuente, 'fuente', id);
  texto(ej.enunciado, 'enunciado', id);
  texto(ej.pista, 'pista', id);
  texto(ej.truco, 'truco', id);
  texto(ej.errorTipico, 'errorTipico', id);

  if (!Array.isArray(ej.solucion) || ej.solucion.length < 2 || ej.solucion.length > 6) {
    ERRORES.push(`${id}: solucion debe tener entre 2 y 6 pasos`);
  } else {
    ej.solucion.forEach((paso, i) => {
      texto(paso.t, `solucion[${i}].t`, id);
      texto(paso.d, `solucion[${i}].d`, id);
    });
  }

  if (!Array.isArray(ej.partes)) {
    ERRORES.push(`${id}: el banco de ESO Mates usa siempre apartados (partes)`);
  } else {
    if (ej.partes.length < 1 || ej.partes.length > 4) {
      ERRORES.push(`${id}: partes debe tener entre 1 y 4 apartados`);
    }
    ej.partes.forEach((parte, i) => {
      texto(parte.etiqueta, `partes[${i}].etiqueta`, id);
      if ('respuesta' in parte || 'tolerancia' in parte) {
        ERRORES.push(`${id}: partes[${i}] es de opción y no debe tener respuesta ni tolerancia`);
      }
      if (!Array.isArray(parte.opciones) || parte.opciones.length !== 4) {
        ERRORES.push(`${id}: partes[${i}].opciones debe tener 4 elementos`);
      } else {
        parte.opciones.forEach((opcion, j) => texto(opcion, `partes[${i}].opciones[${j}]`, id));
        if (new Set(parte.opciones).size !== parte.opciones.length) {
          ERRORES.push(`${id}: partes[${i}].opciones tiene opciones duplicadas`);
        }
      }
      if (!Number.isInteger(parte.correcta) || !Array.isArray(parte.opciones) || parte.correcta < 0 || parte.correcta >= parte.opciones.length) {
        ERRORES.push(`${id}: partes[${i}].correcta debe ser un índice válido de opciones`);
      } else {
        apartados += 1;
        posiciones[parte.correcta] += 1;
      }
    });
  }

  const item = archivos.find((a) => ej.id && fs.readFileSync(a.ruta, 'utf8').includes(`"id": "${ej.id}"`));
  if (item) {
    const base = item.archivo.replace(/\.js$/, '');
    if (/^nivel-[123]$/.test(base)) {
      if (String(ej.nivel) !== base.replace('nivel-', '')) {
        ERRORES.push(`${id}: está en ${item.archivo} pero su nivel es ${ej.nivel}`);
      }
    }
    if (ej.materia !== item.materia) {
      ERRORES.push(`${id}: está en la carpeta ${item.materia} pero su materia es ${ej.materia}`);
    }
  }
}

/* Revisión de recursos precacheados por el Service Worker */
const swRuta = path.join(ROOT, 'sw.js');
if (fs.existsSync(swRuta)) {
  const sw = fs.readFileSync(swRuta, 'utf8');
  const bloque = sw.match(/const APP_SHELL = \[([\s\S]*?)\];/);
  if (!bloque) {
    ERRORES.push('sw.js: no se encuentra APP_SHELL');
  } else {
    for (const coincidencia of bloque[1].matchAll(/'([^']+)'/g)) {
      const recurso = coincidencia[1];
      if (recurso === './') continue;
      const ruta = path.join(ROOT, recurso.replace(/^\.\//, ''));
      if (!fs.existsSync(ruta)) ERRORES.push(`sw.js precachea un recurso inexistente: ${recurso}`);
    }
  }
} else {
  ERRORES.push('Falta sw.js');
}

/* Comprobar que todos los archivos de datos están en index.html y sw.js */
const index = fs.existsSync(path.join(ROOT, 'index.html')) ? fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8') : '';
const sw = fs.existsSync(swRuta) ? fs.readFileSync(swRuta, 'utf8') : '';
for (const a of archivos) {
  const rel = `./js/data/${a.materia}/${a.archivo}`;
  if (index && !index.includes(rel)) ERRORES.push(`index.html no carga ${rel}`);
  if (sw && !sw.includes(rel)) ERRORES.push(`sw.js no precachea ${rel}`);
}

/* Recuentos */
const porMateria = {};
const porBloque = {};
for (const ej of ejercicios) {
  porMateria[ej.materia] = porMateria[ej.materia] || { total: 0, niveles: {} };
  porMateria[ej.materia].total += 1;
  porMateria[ej.materia].niveles[ej.nivel] = (porMateria[ej.materia].niveles[ej.nivel] || 0) + 1;
  const clave = ej.materia + '/' + ej.bloque;
  porBloque[clave] = (porBloque[clave] || 0) + 1;
}

console.log('ESO Mates · validación del banco');
console.log(`Archivos: ${archivos.length} · Ejercicios: ${ejercicios.length} · Apartados: ${apartados} · IDs únicos: ${ids.size}`);
for (const [materia, datos] of Object.entries(porMateria)) {
  const niveles = Object.entries(datos.niveles).map(([n, c]) => `n${n}:${c}`).join(' ');
  console.log(`- ${materia.padEnd(5)} ${String(datos.total).padStart(3)}  ${niveles}`);
}
console.log('Posición de la correcta (índices 0-3): ' + posiciones.join(' / '));
if (Math.max(...posiciones) - Math.min(...posiciones) > Math.max(5, Math.ceil(apartados * 0.05))) {
  AVISOS.push('La posición de la respuesta correcta está desequilibrada (reparte entre los cuatro índices)');
}

for (const aviso of AVISOS) console.log('Aviso: ' + aviso);
if (ERRORES.length) {
  console.error(`\n${ERRORES.length} error(es):`);
  for (const error of ERRORES) console.error(' - ' + error);
  process.exit(1);
}
console.log('\nTodo correcto.');
