/**
 * @fileoverview EJ-02. Validación en tiempo real de los campos del formulario.
 */
const VALIDADORES = {
  correo: validarCorreo,
  telefono: validarTelefono,
  peso: validarPeso
};

/**
 * Muestra el resultado de validar un campo.
 * @param {HTMLInputElement} campo - Campo del formulario.
 * @returns {boolean} true si el campo es válido.
 */
function mostrarValidacion(campo) {
  const resultado = VALIDADORES[campo.id](campo.value);
  const mensaje = document.querySelector(`#mensaje-${campo.id}`);
  campo.classList.toggle('formulario__control--valido', resultado.valido);
  campo.classList.toggle('formulario__control--invalido', !resultado.valido);
  campo.setAttribute('aria-invalid', String(!resultado.valido));
  mensaje.textContent = resultado.mensaje;
  mensaje.className = 'formulario__mensaje ' +
    (resultado.valido ? 'formulario__mensaje--ok' : 'formulario__mensaje--error');
  return resultado.valido;
}

const campos = document.querySelectorAll('.formulario__control');
campos.forEach((campo) => {
  campo.addEventListener('input', () => mostrarValidacion(campo));
});

document.querySelector('#form-pedido').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const todosValidos = [...campos].map(mostrarValidacion).every(Boolean);
  const resultado = document.querySelector('#resultado');
  resultado.hidden = false;
  resultado.className = todosValidos ? 'resultado' : 'resultado resultado--error';
  resultado.textContent = todosValidos
    ? 'Datos guardados. Ya puede continuar con el pago.'
    : 'Revise los campos marcados en rojo.';
});
