/**
 * @fileoverview EJ-03. Llena las listas desplegables y muestra la cotización.
 */
const FORMATO_COP = new Intl.NumberFormat('es-CO', {
  style: 'currency', currency: 'COP', maximumFractionDigits: 0
});

/**
 * Agrega opciones a un <select> a partir de un objeto de datos.
 * @param {HTMLSelectElement} select - Lista desplegable.
 * @param {Object<string, {nombre: string}>} datos - Opciones a mostrar.
 */
function llenarOpciones(select, datos) {
  Object.entries(datos).forEach(([clave, valor]) => {
    const opcion = document.createElement('option');
    opcion.value = clave;
    opcion.textContent = valor.nombre;
    select.append(opcion);
  });
}

llenarOpciones(document.querySelector('#lote'), LOTES);
llenarOpciones(document.querySelector('#ciudad'), FLETES);

document.querySelector('#form-cotizador').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const resultado = document.querySelector('#resultado');
  resultado.hidden = false;
  try {
    const cotizacion = cotizarPedido({
      lote: document.querySelector('#lote').value,
      libras: document.querySelector('#libras').value,
      molido: document.querySelector('#molido').checked,
      ciudad: document.querySelector('#ciudad').value
    });
    resultado.className = 'resultado';
    resultado.innerHTML = `
      <ol class="resultado__lista">
        <li>Café: ${FORMATO_COP.format(cotizacion.subtotal)}</li>
        <li>Molienda: ${FORMATO_COP.format(cotizacion.molienda)}</li>
        <li>Descuento por volumen: −${FORMATO_COP.format(cotizacion.descuento)}</li>
        <li>Envío (${cotizacion.pesoKg.toFixed(2)} kg): ${FORMATO_COP.format(cotizacion.flete)}</li>
        <li><strong>Total: ${FORMATO_COP.format(cotizacion.total)}</strong></li>
      </ol>`;
  } catch (error) {
    resultado.className = 'resultado resultado--error';
    resultado.textContent = error.message;
  }
});
