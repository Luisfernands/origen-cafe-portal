/**
 * @fileoverview Lógica del portal Origen Café: filtros del catálogo,
 * datos para los gráficos y carrito de compras.
 * Funciones puras (sin DOM) para poder probarlas con Node.
 * Reutiliza el cotizador del ejercicio EJ-03.
 * Responsables: Luis Samboni (catálogo y gráficos) y Erika Serna (carrito).
 */

const Cotizador = (typeof module !== 'undefined')
  ? require('../../ejercicio3_cotizador/cotizador.js')
  : {
    FLETES, COSTO_MOLIENDA_LIBRA, KG_POR_LIBRA, LIBRAS_MAXIMAS, obtenerDescuento, calcularFlete
  };

/**
 * Filtra los lotes según el texto buscado, la región, el proceso y el puntaje mínimo.
 * @param {Object[]} lotes - Lista de lotes.
 * @param {{texto?: string, region?: string, proceso?: string, puntajeMin?: number}} filtros
 * @returns {Object[]} Lotes que cumplen todos los filtros.
 */
function filtrarLotes(lotes, filtros) {
  const texto = (filtros.texto || '').trim().toLowerCase();
  const puntajeMin = Number(filtros.puntajeMin) || 0;
  return lotes.filter((lote) => {
    const enTexto = texto === '' ||
      [lote.nombre, lote.municipio, lote.variedad, lote.notas, lote.productor]
        .join(' ').toLowerCase().includes(texto);
    const enRegion = !filtros.region || lote.region === filtros.region;
    const enProceso = !filtros.proceso || lote.proceso === filtros.proceso;
    return enTexto && enRegion && enProceso && lote.puntaje >= puntajeMin;
  });
}

/**
 * Calcula el precio promedio por libra de cada región (datos del gráfico de barras).
 * @param {Object[]} lotes - Lista de lotes.
 * @returns {{region: string, promedio: number}[]} Una entrada por región, en orden de aparición.
 */
function promedioPorRegion(lotes) {
  const regiones = [...new Set(lotes.map((lote) => lote.region))];
  return regiones.map((region) => {
    const precios = lotes.filter((lote) => lote.region === region).map((lote) => lote.precioLibra);
    const suma = precios.reduce((acumulado, precio) => acumulado + precio, 0);
    return { region, promedio: Math.round(suma / precios.length) };
  });
}

/**
 * Cuenta los lotes de cada proceso de beneficio (datos del gráfico de torta).
 * @param {Object[]} lotes - Lista de lotes.
 * @returns {{proceso: string, cantidad: number, porcentaje: number}[]} Porcentaje con un decimal.
 */
function conteoPorProceso(lotes) {
  const procesos = [...new Set(lotes.map((lote) => lote.proceso))];
  return procesos.map((proceso) => {
    const cantidad = lotes.filter((lote) => lote.proceso === proceso).length;
    return { proceso, cantidad, porcentaje: Math.round((cantidad / lotes.length) * 1000) / 10 };
  });
}

/**
 * Agrega libras de un lote al carrito. Si el lote ya está, suma las libras.
 * @param {{id: string, libras: number}[]} carrito - Carrito actual (no se modifica).
 * @param {string} id - Identificador del lote.
 * @param {number} libras - Libras a agregar (entero positivo).
 * @returns {{id: string, libras: number}[]} Carrito nuevo.
 * @throws {Error} Si las libras no son válidas o se supera el máximo por pedido.
 */
function agregarAlCarrito(carrito, id, libras) {
  const cantidad = Number(libras);
  if (!Number.isInteger(cantidad) || cantidad < 1) {
    throw new Error('La cantidad debe ser un número entero de libras.');
  }
  const total = totalLibras(carrito) + cantidad;
  if (total > Cotizador.LIBRAS_MAXIMAS) {
    throw new Error(`El pedido no puede superar ${Cotizador.LIBRAS_MAXIMAS} libras.`);
  }
  const existe = carrito.some((item) => item.id === id);
  if (existe) {
    return carrito.map((item) => (item.id === id ? { id, libras: item.libras + cantidad } : item));
  }
  return [...carrito, { id, libras: cantidad }];
}

/**
 * Cambia las libras de un lote del carrito. Con 0 libras el lote se quita.
 * @param {{id: string, libras: number}[]} carrito - Carrito actual.
 * @param {string} id - Identificador del lote.
 * @param {number} libras - Nueva cantidad (entero de 0 en adelante).
 * @returns {{id: string, libras: number}[]} Carrito nuevo.
 * @throws {Error} Si la cantidad no es válida o se supera el máximo por pedido.
 */
function cambiarCantidad(carrito, id, libras) {
  const cantidad = Number(libras);
  if (!Number.isInteger(cantidad) || cantidad < 0) {
    throw new Error('La cantidad debe ser un número entero de libras.');
  }
  if (cantidad === 0) {
    return carrito.filter((item) => item.id !== id);
  }
  const otros = totalLibras(carrito.filter((item) => item.id !== id));
  if (otros + cantidad > Cotizador.LIBRAS_MAXIMAS) {
    throw new Error(`El pedido no puede superar ${Cotizador.LIBRAS_MAXIMAS} libras.`);
  }
  return carrito.map((item) => (item.id === id ? { id, libras: cantidad } : item));
}

/**
 * Suma las libras del carrito.
 * @param {{libras: number}[]} carrito - Carrito.
 * @returns {number} Total de libras.
 */
function totalLibras(carrito) {
  return carrito.reduce((acumulado, item) => acumulado + item.libras, 0);
}

/**
 * Calcula el resumen del pedido: subtotal, molienda, descuento, envío y total.
 * @param {{id: string, libras: number}[]} carrito - Carrito.
 * @param {Object[]} lotes - Lista de lotes (para consultar precios).
 * @param {{molido: boolean, ciudad: string}} opciones - Molienda y ciudad de destino.
 * @returns {{lineas: Object[], libras: number, subtotal: number, molienda: number,
 *   descuento: number, porcentajeDescuento: number, pesoKg: number, flete: number, total: number}}
 */
function calcularResumen(carrito, lotes, opciones) {
  const lineas = carrito.map((item) => {
    const lote = lotes.find((l) => l.id === item.id);
    return { id: item.id, nombre: lote.nombre, region: lote.region, libras: item.libras,
      precioLibra: lote.precioLibra, valor: lote.precioLibra * item.libras };
  });
  const libras = totalLibras(carrito);
  const subtotal = lineas.reduce((acumulado, linea) => acumulado + linea.valor, 0);
  const molienda = opciones.molido ? Cotizador.COSTO_MOLIENDA_LIBRA * libras : 0;
  const porcentajeDescuento = Cotizador.obtenerDescuento(libras);
  const descuento = Math.round((subtotal + molienda) * porcentajeDescuento);
  const pesoKg = libras * Cotizador.KG_POR_LIBRA;
  const flete = (libras > 0 && opciones.ciudad) ? Cotizador.calcularFlete(opciones.ciudad, pesoKg) : 0;
  const total = subtotal + molienda - descuento + flete;
  return { lineas, libras, subtotal, molienda, descuento, porcentajeDescuento, pesoKg, flete, total };
}

if (typeof module !== 'undefined') {
  module.exports = {
    filtrarLotes, promedioPorRegion, conteoPorProceso,
    agregarAlCarrito, cambiarCantidad, totalLibras, calcularResumen
  };
}
