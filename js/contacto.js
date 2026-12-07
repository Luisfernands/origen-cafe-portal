/**
 * @fileoverview Formulario de contacto y suscripción.
 * Responsable: Fabio Yesid Sánchez Estrada.
 */

const formularioContacto = document.querySelector('#form-contacto');
const validacionesContacto = {
  'contacto-nombre': (v) => validarTexto(v, 3, 'su nombre'),
  'contacto-correo': validarCorreo,
  'contacto-mensaje': (v) => validarTexto(v, 10, 'un mensaje')
};

Object.entries(validacionesContacto).forEach(([id, validar]) => {
  document.querySelector(`#${id}`).addEventListener('input', (e) => marcarCampo(e.target, validar(e.target.value)));
});

formularioContacto.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const validos = Object.entries(validacionesContacto)
    .map(([id, validar]) => marcarCampo(document.querySelector(`#${id}`), validar(document.querySelector(`#${id}`).value)))
    .every(Boolean);
  if (!validos) {
    mostrarAviso('Revise los campos marcados en rojo.', true);
    return;
  }
  const suscrito = document.querySelector('#contacto-suscripcion').checked;
  mostrarAviso(suscrito ? 'Mensaje enviado y suscripción activada.' : 'Mensaje enviado. Le responderemos pronto.');
  formularioContacto.reset();
  formularioContacto.querySelectorAll('.campo__control').forEach((c) => c.classList.remove('campo__control--valido'));
  formularioContacto.querySelectorAll('.campo__mensaje').forEach((m) => { m.textContent = ''; });
});
