/**
 * @fileoverview Catálogo: tarjetas de lotes, búsqueda con filtros y ficha
 * de trazabilidad con el perfil de taza.
 * Responsable: Luis Fernando Samboni Molina.
 */

const CLASE_REGION = { Huila: 'huila', 'Nariño': 'narino', Cauca: 'cauca', Tolima: 'tolima' };

/**
 * Construye el HTML de la tarjeta de un lote.
 * @param {Object} lote - Lote de café.
 * @returns {string} HTML de la tarjeta.
 */
function crearTarjeta(lote) {
  return `
    <article class="lote">
      <header class="lote__cabecera lote__cabecera--${CLASE_REGION[lote.region]}">
        <p class="lote__region">${lote.region} · ${lote.municipio}</p>
        <h3 class="lote__nombre">${lote.nombre}</h3>
        <span class="lote__puntaje" title="Puntaje SCA">${lote.puntaje.toFixed(1)}</span>
      </header>
      <div class="lote__cuerpo">
        <ul class="lote__datos">
          <li>Variedad: ${lote.variedad}</li>
          <li>Proceso: ${lote.proceso}</li>
          <li>Altitud: ${lote.altitud.toLocaleString('es-CO')} m s. n. m.</li>
          <li>Productor: ${lote.productor}</li>
        </ul>
        <p class="lote__notas">${lote.notas}</p>
      </div>
      <footer class="lote__pie">
        <span class="lote__precio">${FORMATO_COP.format(lote.precioLibra)} <small>/ lb</small></span>
        <span class="lote__acciones">
          <button class="boton boton--secundario boton--pequeno" data-ficha="${lote.id}">Ficha</button>
          <button class="boton boton--pequeno" data-agregar="${lote.id}">Agregar</button>
        </span>
      </footer>
    </article>`;
}

/** Lee los filtros, filtra los lotes y vuelve a dibujar el catálogo. */
function mostrarCatalogo() {
  const filtros = {
    texto: document.querySelector('#filtro-texto').value,
    region: document.querySelector('#filtro-region').value,
    proceso: document.querySelector('#filtro-proceso').value,
    puntajeMin: document.querySelector('#filtro-puntaje').value
  };
  document.querySelector('#valor-puntaje').textContent = Number(filtros.puntajeMin).toFixed(1);
  const lotes = filtrarLotes(LOTES_PORTAL, filtros);
  const lista = document.querySelector('#catalogo-lista');
  document.querySelector('#catalogo-conteo').textContent =
    `${lotes.length} de ${LOTES_PORTAL.length} lotes`;
  lista.innerHTML = lotes.length > 0
    ? lotes.map(crearTarjeta).join('')
    : '<p class="vacio">No hay lotes con esos filtros. Pruebe con otra región o un puntaje menor.</p>';
}

/**
 * Dibuja el perfil de taza de un lote en un canvas.
 * @param {HTMLCanvasElement} lienzo - Canvas donde se dibuja.
 * @param {number[]} perfil - Puntajes del perfil.
 */
function dibujarRadar(lienzo, perfil) {
  const contexto = lienzo.getContext('2d');
  const centro = lienzo.width / 2;
  const radio = centro - 55;
  const trazar = (puntos) => {
    contexto.beginPath();
    puntos.forEach((p, i) => (i === 0 ? contexto.moveTo(p.x, p.y) : contexto.lineTo(p.x, p.y)));
    contexto.closePath();
  };
  contexto.clearRect(0, 0, lienzo.width, lienzo.height);
  contexto.strokeStyle = '#e8ded5';
  for (let nivel = 2; nivel <= 10; nivel += 2) {
    trazar(ubicarPuntos(Array(5).fill(nivel), centro, centro, radio));
    contexto.stroke();
  }
  contexto.fillStyle = '#2a1810';
  contexto.font = '13px "Segoe UI", Arial, sans-serif';
  contexto.textAlign = 'center';
  ubicarPuntos(Array(5).fill(12.3), centro, centro, radio).forEach((p, i) => {
    contexto.fillText(`${ATRIBUTOS[i]} ${perfil[i]}`, p.x, p.y + 4);
  });
  trazar(calcularPuntosRadar(perfil, centro, centro, radio));
  contexto.fillStyle = 'rgba(214, 40, 57, 0.25)';
  contexto.strokeStyle = '#d62839';
  contexto.lineWidth = 3;
  contexto.fill();
  contexto.stroke();
  contexto.lineWidth = 1;
}

/**
 * Abre la ficha de trazabilidad de un lote.
 * @param {string} id - Identificador del lote.
 */
function abrirFicha(id) {
  const lote = LOTES_PORTAL.find((l) => l.id === id);
  abrirModal(`
    <div class="ficha">
      <div>
        <h3 class="ficha__titulo" id="modal-titulo">${lote.nombre}</h3>
        <p>Ficha de trazabilidad · ${lote.region}</p>
        <table class="ficha__tabla">
          <tr><th>Productor</th><td>${lote.productor}</td></tr>
          <tr><th>Municipio</th><td>${lote.municipio}, ${lote.region}</td></tr>
          <tr><th>Variedad</th><td>${lote.variedad}</td></tr>
          <tr><th>Proceso</th><td>${lote.proceso}</td></tr>
          <tr><th>Altitud</th><td>${lote.altitud.toLocaleString('es-CO')} m s. n. m.</td></tr>
          <tr><th>Puntaje SCA</th><td>${lote.puntaje.toFixed(1)}</td></tr>
          <tr><th>Notas de cata</th><td>${lote.notas}</td></tr>
          <tr><th>Promedio del perfil</th><td>${calcularPromedio(lote.perfil).toFixed(1)} / 10</td></tr>
        </table>
        <p><button class="boton" data-agregar="${lote.id}">Agregar 1 libra al carrito</button></p>
      </div>
      <canvas class="ficha__radar" id="ficha-radar" width="320" height="320"
        role="img" aria-label="Perfil de taza de ${lote.nombre}"></canvas>
    </div>`);
  dibujarRadar(document.querySelector('#ficha-radar'), lote.perfil);
}

document.querySelector('#form-filtros').addEventListener('input', mostrarCatalogo);
document.querySelector('#form-filtros').addEventListener('submit', (evento) => evento.preventDefault());
document.body.addEventListener('click', (evento) => {
  const ficha = evento.target.closest('[data-ficha]');
  const agregar = evento.target.closest('[data-agregar]');
  if (ficha) {
    abrirFicha(ficha.dataset.ficha);
  }
  if (agregar) {
    agregarDesdeCatalogo(agregar.dataset.agregar);
  }
});
mostrarCatalogo();
