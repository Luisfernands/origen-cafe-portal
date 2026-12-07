/**
 * @fileoverview EJ-01. Conecta el formulario con las funciones estadísticas.
 */
const FORMATO_COP = new Intl.NumberFormat('es-CO', {
  style: 'currency', currency: 'COP', maximumFractionDigits: 0
});

const formulario = document.querySelector('#form-estadisticas');
const resultado = document.querySelector('#resultado');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const texto = document.querySelector('#precios').value;
  try {
    const precios = convertirTextoAPrecios(texto);
    const media = calcularMedia(precios);
    const mediana = calcularMediana(precios);
    const desviacion = calcularDesviacion(precios);
    resultado.className = 'resultado';
    resultado.innerHTML = `
      <ul class="resultado__lista">
        <li>Precios analizados: ${precios.length}</li>
        <li>Media: ${FORMATO_COP.format(media)}</li>
        <li>Mediana: ${FORMATO_COP.format(mediana)}</li>
        <li>Desviación estándar: ${FORMATO_COP.format(desviacion)}</li>
      </ul>`;
  } catch (error) {
    resultado.className = 'resultado resultado--error';
    resultado.textContent = error.message;
  }
  resultado.hidden = false;
});
