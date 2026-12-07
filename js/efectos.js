/**
 * @fileoverview Efectos de interfaz del portal: menú adaptable, aparición al
 * desplazarse, avisos emergentes y ventana emergente.
 * Responsable: Fabio Yesid Sánchez Estrada.
 */

const FORMATO_COP = new Intl.NumberFormat('es-CO', {
  style: 'currency', currency: 'COP', maximumFractionDigits: 0
});

/** Abre y cierra el menú en celular y tableta. */
function iniciarMenu() {
  const boton = document.querySelector('#menu-boton');
  const menu = document.querySelector('#menu');
  boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('menu--abierto');
    boton.setAttribute('aria-expanded', String(abierto));
  });
  menu.querySelectorAll('.menu__enlace').forEach((enlace) => {
    enlace.addEventListener('click', () => {
      menu.classList.remove('menu--abierto');
      boton.setAttribute('aria-expanded', 'false');
    });
  });
}

/** Hace aparecer los bloques con una animación cuando entran en pantalla. */
function iniciarAparicion() {
  const elementos = document.querySelectorAll('.aparecer');
  if (!('IntersectionObserver' in window)) {
    elementos.forEach((elemento) => elemento.classList.add('aparecer--visible'));
    return;
  }
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('aparecer--visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });
  elementos.forEach((elemento) => observador.observe(elemento));
}

let temporizadorAviso = null;

/**
 * Muestra un aviso breve en la parte inferior de la pantalla.
 * @param {string} texto - Mensaje del aviso.
 * @param {boolean} [esError=false] - true para mostrarlo en rojo.
 */
function mostrarAviso(texto, esError = false) {
  const aviso = document.querySelector('#aviso');
  aviso.textContent = texto;
  aviso.classList.toggle('aviso--error', esError);
  aviso.classList.add('aviso--visible');
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => aviso.classList.remove('aviso--visible'), 2600);
}

/**
 * Abre la ventana emergente con el contenido recibido.
 * @param {string} html - Contenido de la ventana.
 */
function abrirModal(html) {
  document.querySelector('#modal-contenido').innerHTML = html;
  document.querySelector('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
  document.querySelector('.modal__cerrar').focus();
}

/** Cierra la ventana emergente. */
function cerrarModal() {
  document.querySelector('#modal').hidden = true;
  document.body.style.overflow = '';
}

/**
 * Marca un campo como válido o inválido y muestra su mensaje.
 * @param {HTMLElement} campo - Campo del formulario.
 * @param {{valido: boolean, mensaje: string}} resultado - Resultado de la validación.
 * @returns {boolean} true si el campo es válido.
 */
function marcarCampo(campo, resultado) {
  const mensaje = document.querySelector(`#mensaje-${campo.id}`);
  campo.classList.toggle('campo__control--valido', resultado.valido);
  campo.classList.toggle('campo__control--invalido', !resultado.valido);
  campo.setAttribute('aria-invalid', String(!resultado.valido));
  mensaje.textContent = resultado.mensaje;
  mensaje.className = 'campo__mensaje ' + (resultado.valido ? 'campo__mensaje--ok' : 'campo__mensaje--error');
  return resultado.valido;
}

/**
 * Valida que un texto tenga un mínimo de caracteres.
 * @param {string} valor - Texto escrito.
 * @param {number} minimo - Cantidad mínima de caracteres.
 * @param {string} nombre - Nombre del campo para el mensaje.
 * @returns {{valido: boolean, mensaje: string}} Resultado.
 */
function validarTexto(valor, minimo, nombre) {
  const limpio = String(valor).trim();
  if (limpio.length < minimo) {
    return { valido: false, mensaje: `Escriba ${nombre} (mínimo ${minimo} caracteres).` };
  }
  return { valido: true, mensaje: 'Correcto.' };
}

document.querySelectorAll('[data-cerrar]').forEach((elemento) => elemento.addEventListener('click', cerrarModal));
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape') {
    cerrarModal();
  }
});
iniciarMenu();
iniciarAparicion();
