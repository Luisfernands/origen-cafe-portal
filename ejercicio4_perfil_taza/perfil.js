/**
 * @fileoverview EJ-04. Cálculos del perfil de taza (gráfico de radar).
 * Funciones puras (sin DOM) para poder probarlas con Node.
 * Responsable: Luis Fernando Samboni Molina.
 */

const ATRIBUTOS = ['Aroma', 'Acidez', 'Cuerpo', 'Dulzor', 'Balance'];
const PUNTAJE_MINIMO = 0;
const PUNTAJE_MAXIMO = 10;

/**
 * Valida que cada puntaje esté entre 0 y 10.
 * @param {number[]} puntajes - Un puntaje por atributo, en el orden de ATRIBUTOS.
 * @throws {Error} Si la cantidad o algún valor no es válido.
 */
function validarPuntajes(puntajes) {
  if (!Array.isArray(puntajes) || puntajes.length !== ATRIBUTOS.length) {
    throw new Error(`Se necesitan ${ATRIBUTOS.length} puntajes.`);
  }
  puntajes.forEach((valor, indice) => {
    if (typeof valor !== 'number' || Number.isNaN(valor) ||
        valor < PUNTAJE_MINIMO || valor > PUNTAJE_MAXIMO) {
      throw new Error(`${ATRIBUTOS[indice]} debe estar entre ${PUNTAJE_MINIMO} y ${PUNTAJE_MAXIMO}.`);
    }
  });
}

/**
 * Calcula el promedio del perfil, redondeado a un decimal.
 * @param {number[]} puntajes - Puntajes de los atributos.
 * @returns {number} Promedio.
 */
function calcularPromedio(puntajes) {
  validarPuntajes(puntajes);
  const suma = puntajes.reduce((acumulado, valor) => acumulado + valor, 0);
  return Math.round((suma / puntajes.length) * 10) / 10;
}

/**
 * Ubica puntos alrededor de un centro, sin validar los valores.
 * Se usa también para la cuadrícula y las etiquetas, que pueden quedar
 * más allá del puntaje máximo.
 * El primer punto queda arriba y los demás siguen en el sentido del reloj.
 * @param {number[]} valores - Valores en la escala de 0 a PUNTAJE_MAXIMO (o más).
 * @param {number} centroX - Coordenada x del centro.
 * @param {number} centroY - Coordenada y del centro.
 * @param {number} radio - Radio que corresponde al puntaje máximo.
 * @returns {{x: number, y: number}[]} Un punto por valor.
 */
function ubicarPuntos(valores, centroX, centroY, radio) {
  const paso = (2 * Math.PI) / valores.length;
  return valores.map((valor, indice) => {
    const angulo = indice * paso - Math.PI / 2;
    const distancia = (valor / PUNTAJE_MAXIMO) * radio;
    return {
      x: centroX + distancia * Math.cos(angulo),
      y: centroY + distancia * Math.sin(angulo)
    };
  });
}

/**
 * Calcula las coordenadas de cada vértice del perfil, validando los puntajes.
 * @param {number[]} puntajes - Puntajes de los atributos.
 * @param {number} centroX - Coordenada x del centro.
 * @param {number} centroY - Coordenada y del centro.
 * @param {number} radio - Radio que corresponde al puntaje máximo.
 * @returns {{x: number, y: number}[]} Un punto por atributo.
 */
function calcularPuntosRadar(puntajes, centroX, centroY, radio) {
  validarPuntajes(puntajes);
  return ubicarPuntos(puntajes, centroX, centroY, radio);
}

if (typeof module !== 'undefined') {
  module.exports = { ATRIBUTOS, validarPuntajes, calcularPromedio, ubicarPuntos, calcularPuntosRadar };
}
