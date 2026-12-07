/**
 * @fileoverview EJ-02. Validaciones del formulario de pedido.
 * Funciones puras (sin DOM) para poder probarlas con Node.
 * Responsable: Fabio Yesid Sánchez Estrada.
 */

/** Correo: usuario@dominio; admite dominios compuestos como .com.co */
const PATRON_CORREO = /^[\w.+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i;
/** Celular colombiano: 10 dígitos que empiezan por 3. */
const PATRON_CELULAR = /^3\d{9}$/;
/** Fijo colombiano: 60 + indicativo de 1 dígito + 7 dígitos. */
const PATRON_FIJO = /^60\d{8}$/;
const PESO_MINIMO_KG = 0.25;
const PESO_MAXIMO_KG = 50;

/**
 * Valida un correo electrónico.
 * @param {string} correo - Correo escrito por el usuario.
 * @returns {{valido: boolean, mensaje: string}} Resultado de la validación.
 */
function validarCorreo(correo) {
  const limpio = String(correo).trim();
  if (limpio === '') {
    return { valido: false, mensaje: 'Escriba su correo.' };
  }
  if (!PATRON_CORREO.test(limpio)) {
    return { valido: false, mensaje: 'El correo debe tener la forma nombre@dominio.com.' };
  }
  return { valido: true, mensaje: 'Correo válido.' };
}

/**
 * Valida un teléfono colombiano (celular o fijo). Ignora espacios y guiones.
 * @param {string} telefono - Teléfono escrito por el usuario.
 * @returns {{valido: boolean, mensaje: string}} Resultado de la validación.
 */
function validarTelefono(telefono) {
  const digitos = String(telefono).replace(/[\s-]/g, '');
  if (digitos === '') {
    return { valido: false, mensaje: 'Escriba un teléfono de contacto.' };
  }
  if (PATRON_CELULAR.test(digitos) || PATRON_FIJO.test(digitos)) {
    return { valido: true, mensaje: 'Teléfono válido.' };
  }
  return { valido: false, mensaje: 'Use un celular de 10 dígitos (3xx) o un fijo 60x de 10 dígitos.' };
}

/**
 * Valida el peso del pedido en kilogramos (máximo dos decimales).
 * @param {string} peso - Peso escrito por el usuario; admite coma o punto decimal.
 * @returns {{valido: boolean, mensaje: string}} Resultado de la validación.
 */
function validarPeso(peso) {
  const texto = String(peso).trim().replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(texto)) {
    return { valido: false, mensaje: 'Escriba el peso en kg, con máximo dos decimales.' };
  }
  const valor = parseFloat(texto);
  if (valor < PESO_MINIMO_KG || valor > PESO_MAXIMO_KG) {
    return { valido: false, mensaje: `El peso debe estar entre ${PESO_MINIMO_KG} y ${PESO_MAXIMO_KG} kg.` };
  }
  return { valido: true, mensaje: 'Peso válido.' };
}

if (typeof module !== 'undefined') {
  module.exports = { validarCorreo, validarTelefono, validarPeso };
}
