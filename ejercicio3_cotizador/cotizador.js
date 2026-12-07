/**
 * @fileoverview EJ-03. Cotizador de pedidos: precio del lote, molienda,
 * descuento por volumen y flete según ciudad.
 * Funciones puras (sin DOM) para poder probarlas con Node.
 * Responsable: Erika Serna Marín.
 *
 * Nota: los precios y tarifas son valores de ejemplo del proyecto,
 * no tarifas reales de transportadoras.
 */

const LOTES = {
  huila: { nombre: 'Huila – Caturra lavado', precioLibra: 32000 },
  narino: { nombre: 'Nariño – Castillo honey', precioLibra: 38000 },
  cauca: { nombre: 'Cauca – Geisha natural', precioLibra: 52000 }
};
const COSTO_MOLIENDA_LIBRA = 1500;
const FLETES = {
  bogota: { nombre: 'Bogotá', base: 9000, porKg: 1200 },
  medellin: { nombre: 'Medellín', base: 11000, porKg: 1400 },
  cali: { nombre: 'Cali', base: 10000, porKg: 1300 },
  barranquilla: { nombre: 'Barranquilla', base: 15000, porKg: 1800 }
};
const KG_POR_LIBRA = 0.4536;
const LIBRAS_MAXIMAS = 100;

/**
 * Devuelve el porcentaje de descuento según la cantidad de libras.
 * 10 a 19 libras: 5 %; 20 libras o más: 10 %.
 * @param {number} libras - Cantidad de libras.
 * @returns {number} Porcentaje como fracción (0.05 = 5 %).
 */
function obtenerDescuento(libras) {
  if (libras >= 20) {
    return 0.10;
  }
  if (libras >= 10) {
    return 0.05;
  }
  return 0;
}

/**
 * Calcula el flete según la ciudad y el peso en kilogramos.
 * @param {string} ciudad - Clave de la ciudad (por ejemplo, 'bogota').
 * @param {number} pesoKg - Peso del pedido en kg.
 * @returns {number} Valor del flete en COP, redondeado al peso.
 */
function calcularFlete(ciudad, pesoKg) {
  const tarifa = FLETES[ciudad];
  if (!tarifa) {
    throw new Error('Seleccione una ciudad de destino.');
  }
  return Math.round(tarifa.base + tarifa.porKg * pesoKg);
}

/**
 * Calcula la cotización completa de un pedido.
 * @param {{lote: string, libras: number, molido: boolean, ciudad: string}} pedido
 * @returns {{subtotal: number, molienda: number, descuento: number,
 *   flete: number, total: number, pesoKg: number}} Detalle de la cotización en COP.
 * @throws {Error} Si algún dato del pedido no es válido.
 */
function cotizarPedido(pedido) {
  const lote = LOTES[pedido.lote];
  if (!lote) {
    throw new Error('Seleccione un lote de café.');
  }
  const libras = Number(pedido.libras);
  if (!Number.isInteger(libras) || libras < 1 || libras > LIBRAS_MAXIMAS) {
    throw new Error(`La cantidad debe ser un número entero entre 1 y ${LIBRAS_MAXIMAS} libras.`);
  }
  const subtotal = lote.precioLibra * libras;
  const molienda = pedido.molido ? COSTO_MOLIENDA_LIBRA * libras : 0;
  const descuento = Math.round((subtotal + molienda) * obtenerDescuento(libras));
  const pesoKg = libras * KG_POR_LIBRA;
  const flete = calcularFlete(pedido.ciudad, pesoKg);
  const total = subtotal + molienda - descuento + flete;
  return { subtotal, molienda, descuento, flete, total, pesoKg };
}

if (typeof module !== 'undefined') {
  module.exports = {
    LOTES, FLETES, COSTO_MOLIENDA_LIBRA, KG_POR_LIBRA, LIBRAS_MAXIMAS,
    obtenerDescuento, calcularFlete, cotizarPedido
  };
}
