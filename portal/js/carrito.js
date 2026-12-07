/**
 * @fileoverview Carrito de compras, resumen del pedido y formulario de entrega.
 * Responsables: Erika Serna Marín (carrito) y Fabio Yesid Sánchez Estrada (formulario).
 */

let carrito = [];

/**
 * Agrega una libra del lote al carrito desde el catálogo o la ficha.
 * @param {string} id - Identificador del lote.
 */
function agregarDesdeCatalogo(id) {
  try {
    carrito = agregarAlCarrito(carrito, id, 1);
    const lote = LOTES_PORTAL.find((l) => l.id === id);
    mostrarAviso(`Se agregó 1 lb de ${lote.nombre} al carrito`);
    const insignia = document.querySelector('#insignia-carrito');
    insignia.classList.add('insignia--salto');
    setTimeout(() => insignia.classList.remove('insignia--salto'), 200);
    mostrarCarrito();
  } catch (error) {
    mostrarAviso(error.message, true);
  }
}

/** Dibuja la lista del carrito y los totales. */
function mostrarCarrito() {
  const opciones = {
    molido: document.querySelector('#opcion-molido').checked,
    ciudad: document.querySelector('#opcion-ciudad').value
  };
  const resumen = calcularResumen(carrito, LOTES_PORTAL, opciones);
  document.querySelector('#insignia-carrito').textContent = resumen.libras;
  const lista = document.querySelector('#carrito-lista');
  if (carrito.length === 0) {
    lista.innerHTML = '<p class="vacio">El carrito está vacío. Agregue lotes desde el catálogo.</p>';
  } else {
    lista.innerHTML = `<ol class="carrito__lista">${resumen.lineas.map((linea) => `
      <li class="carrito__item">
        <div class="carrito__fila">
          <span><strong>${linea.nombre}</strong> (${linea.region})</span>
          <span>${FORMATO_COP.format(linea.valor)}</span>
        </div>
        <div class="carrito__fila">
          <label>Libras
            <input class="campo__control carrito__cantidad" type="number" min="0" max="100" step="1"
              value="${linea.libras}" data-cantidad="${linea.id}">
          </label>
          <button class="carrito__quitar" data-quitar="${linea.id}">Quitar</button>
        </div>
      </li>`).join('')}</ol>`;
  }
  const descuento = resumen.porcentajeDescuento > 0
    ? `Descuento por volumen (${resumen.porcentajeDescuento * 100} %)` : 'Descuento por volumen';
  document.querySelector('#totales').innerHTML = `
    <dt>Café (${resumen.libras} lb)</dt><dd>${FORMATO_COP.format(resumen.subtotal)}</dd>
    <dt>Molienda</dt><dd>${FORMATO_COP.format(resumen.molienda)}</dd>
    <dt>${descuento}</dt><dd>−${FORMATO_COP.format(resumen.descuento)}</dd>
    <dt>Envío (${resumen.pesoKg.toFixed(2).replace(".", ",")} kg)</dt>
    <dd>${opciones.ciudad ? FORMATO_COP.format(resumen.flete) : 'Elija una ciudad'}</dd>
    <dt class="totales__total">Total</dt><dd class="totales__total">${FORMATO_COP.format(resumen.total)}</dd>`;
}

/** Valida y confirma el pedido. */
function confirmarPedido(evento) {
  evento.preventDefault();
  const campos = {
    'pedido-nombre': (v) => validarTexto(v, 5, 'su nombre completo'),
    'pedido-correo': validarCorreo,
    'pedido-telefono': validarTelefono,
    'pedido-direccion': (v) => validarTexto(v, 8, 'la dirección')
  };
  const validos = Object.entries(campos)
    .map(([id, validar]) => marcarCampo(document.querySelector(`#${id}`), validar(document.querySelector(`#${id}`).value)))
    .every(Boolean);
  const ciudad = document.querySelector('#opcion-ciudad').value;
  const confirmacion = document.querySelector('#confirmacion');
  if (carrito.length === 0) {
    mostrarAviso('Agregue al menos un lote al carrito.', true);
    return;
  }
  if (!ciudad) {
    mostrarAviso('Elija la ciudad de destino.', true);
    return;
  }
  if (!validos) {
    mostrarAviso('Revise los campos marcados en rojo.', true);
    return;
  }
  const resumen = calcularResumen(carrito, LOTES_PORTAL, {
    molido: document.querySelector('#opcion-molido').checked, ciudad
  });
  confirmacion.hidden = false;
  confirmacion.innerHTML = `
    <strong>¡Pedido confirmado!</strong> Resumen:
    <ol>
      ${resumen.lineas.map((l) => `<li>${l.libras} lb de ${l.nombre}: ${FORMATO_COP.format(l.valor)}</li>`).join('')}
      <li>Envío a ${FLETES[ciudad].nombre}: ${FORMATO_COP.format(resumen.flete)}</li>
      <li><strong>Total pagado: ${FORMATO_COP.format(resumen.total)}</strong></li>
    </ol>`;
  mostrarAviso('Pedido confirmado. ¡Gracias por comprar directo al productor!');
}

const selectorCiudad = document.querySelector('#opcion-ciudad');
Object.entries(FLETES).forEach(([clave, valor]) => {
  const opcion = document.createElement('option');
  opcion.value = clave;
  opcion.textContent = valor.nombre;
  selectorCiudad.append(opcion);
});

document.querySelector('#carrito-lista').addEventListener('change', (evento) => {
  const id = evento.target.dataset.cantidad;
  if (!id) {
    return;
  }
  try {
    carrito = cambiarCantidad(carrito, id, evento.target.value);
  } catch (error) {
    mostrarAviso(error.message, true);
  }
  mostrarCarrito();
});
document.querySelector('#carrito-lista').addEventListener('click', (evento) => {
  const id = evento.target.dataset.quitar;
  if (id) {
    carrito = cambiarCantidad(carrito, id, 0);
    mostrarCarrito();
  }
});
document.querySelector('#opcion-molido').addEventListener('change', mostrarCarrito);
selectorCiudad.addEventListener('change', mostrarCarrito);
document.querySelector('#form-pedido').addEventListener('submit', confirmarPedido);
['pedido-correo', 'pedido-telefono'].forEach((id) => {
  const validar = id === 'pedido-correo' ? validarCorreo : validarTelefono;
  document.querySelector(`#${id}`).addEventListener('input', (e) => marcarCampo(e.target, validar(e.target.value)));
});
mostrarCarrito();
