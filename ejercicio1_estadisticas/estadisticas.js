/**
 * @fileoverview EJ-01. Cálculos estadísticos sobre precios de café.
 * Funciones puras (sin DOM) para poder probarlas con Node.
 * Responsable: Luis Fernando Samboni Molina.
 */

/**
 * Verifica que la lista de precios sea válida.
 * @param {number[]} precios - Lista de precios en COP.
 * @throws {Error} Si la lista está vacía o tiene valores no numéricos o negativos.
 */
function validarPrecios(precios) {
  if (!Array.isArray(precios) || precios.length === 0) {
    throw new Error('Ingrese al menos un precio.');
  }
  for (const precio of precios) {
    if (typeof precio !== 'number' || Number.isNaN(precio) || precio < 0) {
      throw new Error('Todos los precios deben ser números positivos.');
    }
  }
}

/**
 * Calcula la media (promedio).
 * @param {number[]} precios - Lista de precios.
 * @returns {number} Media aritmética.
 */
function calcularMedia(precios) {
  validarPrecios(precios);
  const suma = precios.reduce((acumulado, precio) => acumulado + precio, 0);
  return suma / precios.length;
}

/**
 * Calcula la mediana (valor del centro de la lista ordenada).
 * @param {number[]} precios - Lista de precios.
 * @returns {number} Mediana.
 */
function calcularMediana(precios) {
  validarPrecios(precios);
  const ordenados = [...precios].sort((a, b) => a - b);
  const mitad = Math.floor(ordenados.length / 2);
  if (ordenados.length % 2 === 0) {
    return (ordenados[mitad - 1] + ordenados[mitad]) / 2;
  }
  return ordenados[mitad];
}

/**
 * Calcula la desviación estándar poblacional.
 * @param {number[]} precios - Lista de precios.
 * @returns {number} Desviación estándar.
 */
function calcularDesviacion(precios) {
  const media = calcularMedia(precios);
  const sumaCuadrados = precios.reduce(
    (acumulado, precio) => acumulado + (precio - media) ** 2, 0);
  return Math.sqrt(sumaCuadrados / precios.length);
}

/**
 * Convierte el texto escrito por el usuario en una lista de números.
 * Acepta precios separados por comas, punto y coma o saltos de línea,
 * y permite el punto como separador de miles (28.000).
 * @param {string} texto - Texto del área de precios.
 * @returns {number[]} Lista de precios.
 */
function convertirTextoAPrecios(texto) {
  return texto
    .split(/[,;\n]+/)
    .map((parte) => parte.trim())
    .filter((parte) => parte !== '')
    .map((parte) => Number(parte.replace(/\./g, '')));
}

if (typeof module !== 'undefined') {
  module.exports = {
    validarPrecios, calcularMedia, calcularMediana, calcularDesviacion, convertirTextoAPrecios
  };
}
