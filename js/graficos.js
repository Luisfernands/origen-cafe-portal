/**
 * @fileoverview Gráficos del portal en Canvas: barras (precio promedio por
 * región) y torta (lotes por proceso), con animación, y panel de estadísticas.
 * Responsable: Luis Fernando Samboni Molina.
 */

const COLORES_REGION = ['#d62839', '#1f6f8b', '#1f9d55', '#f2a900'];
const COLORES_PROCESO = { Lavado: '#1f6f8b', Honey: '#f2a900', Natural: '#d62839' };

/**
 * Dibuja el gráfico de barras. El parámetro avance (0 a 1) permite animarlo.
 * @param {HTMLCanvasElement} lienzo - Canvas.
 * @param {{region: string, promedio: number}[]} datos - Promedio por región.
 * @param {number} avance - Fracción de la altura final (para la animación).
 */
function dibujarBarras(lienzo, datos, avance) {
  const ctx = lienzo.getContext('2d');
  const margen = { arriba: 30, abajo: 40, izquierda: 70, derecha: 20 };
  const alto = lienzo.height - margen.arriba - margen.abajo;
  const ancho = lienzo.width - margen.izquierda - margen.derecha;
  const maximo = 50000;
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  ctx.font = '13px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#6d5a4e';
  ctx.strokeStyle = '#e8ded5';
  ctx.textAlign = 'right';
  for (let valor = 0; valor <= maximo; valor += 10000) {
    const y = margen.arriba + alto - (valor / maximo) * alto;
    ctx.beginPath(); ctx.moveTo(margen.izquierda, y); ctx.lineTo(lienzo.width - margen.derecha, y); ctx.stroke();
    ctx.fillText(`$${valor / 1000}k`, margen.izquierda - 8, y + 4);
  }
  const anchoBarra = ancho / datos.length * 0.6;
  datos.forEach((dato, i) => {
    const x = margen.izquierda + (ancho / datos.length) * (i + 0.2);
    const altura = (dato.promedio / maximo) * alto * avance;
    const y = margen.arriba + alto - altura;
    ctx.fillStyle = COLORES_REGION[i % COLORES_REGION.length];
    ctx.fillRect(x, y, anchoBarra, altura);
    ctx.fillStyle = '#2a1810';
    ctx.textAlign = 'center';
    ctx.fillText(dato.region, x + anchoBarra / 2, lienzo.height - margen.abajo + 20);
    if (avance === 1) {
      ctx.font = 'bold 13px "Segoe UI", Arial, sans-serif';
      ctx.fillText(FORMATO_COP.format(dato.promedio), x + anchoBarra / 2, y - 8);
      ctx.font = '13px "Segoe UI", Arial, sans-serif';
    }
  });
}

/**
 * Dibuja el gráfico de torta con su leyenda.
 * @param {HTMLCanvasElement} lienzo - Canvas.
 * @param {{proceso: string, cantidad: number, porcentaje: number}[]} datos - Conteo por proceso.
 * @param {number} avance - Fracción del círculo dibujada (para la animación).
 */
function dibujarTorta(lienzo, datos, avance) {
  const ctx = lienzo.getContext('2d');
  const cx = 160;
  const cy = lienzo.height / 2;
  const radio = 120;
  const total = datos.reduce((s, d) => s + d.cantidad, 0);
  let inicio = -Math.PI / 2;
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  datos.forEach((dato) => {
    const angulo = (dato.cantidad / total) * Math.PI * 2 * avance;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radio, inicio, inicio + angulo);
    ctx.closePath();
    ctx.fillStyle = COLORES_PROCESO[dato.proceso];
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();
    inicio += angulo;
  });
  ctx.font = '15px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';
  datos.forEach((dato, i) => {
    const y = cy - 40 + i * 36;
    ctx.fillStyle = COLORES_PROCESO[dato.proceso];
    ctx.fillRect(320, y - 12, 18, 18);
    ctx.fillStyle = '#2a1810';
    ctx.fillText(`${dato.proceso}: ${dato.cantidad} (${String(dato.porcentaje).replace('.', ',')} %)`, 346, y + 2);
  });
}

/**
 * Anima un gráfico desde 0 hasta su tamaño final.
 * @param {Function} dibujar - Función que recibe el avance (0 a 1).
 */
function animar(dibujar) {
  const duracion = 900;
  const inicio = performance.now();
  const paso = (ahora) => {
    const avance = Math.min((ahora - inicio) / duracion, 1);
    dibujar(1 - Math.pow(1 - avance, 3));
    if (avance < 1) {
      requestAnimationFrame(paso);
    }
  };
  requestAnimationFrame(paso);
}

/** Llena el panel con la media, mediana, desviación y rango de precios. */
function mostrarPanel() {
  const precios = LOTES_PORTAL.map((lote) => lote.precioLibra);
  const items = [
    ['Precio medio', calcularMedia(precios)],
    ['Mediana', calcularMediana(precios)],
    ['Desviación estándar', calcularDesviacion(precios)],
    ['Rango', Math.max(...precios) - Math.min(...precios)]
  ];
  document.querySelector('#panel-estadisticas').innerHTML = items
    .map(([nombre, valor]) => `<li class="panel__item"><span class="panel__valor">${FORMATO_COP.format(valor)}</span>${nombre}</li>`)
    .join('');
}

const lienzoBarras = document.querySelector('#grafico-barras');
const lienzoTorta = document.querySelector('#grafico-torta');
const datosBarras = promedioPorRegion(LOTES_PORTAL);
const datosTorta = conteoPorProceso(LOTES_PORTAL);
dibujarBarras(lienzoBarras, datosBarras, 1);
dibujarTorta(lienzoTorta, datosTorta, 1);
if ('IntersectionObserver' in window) {
  const observadorGraficos = new IntersectionObserver((entradas) => {
    if (entradas[0].isIntersecting) {
      animar((a) => dibujarBarras(lienzoBarras, datosBarras, a));
      animar((a) => dibujarTorta(lienzoTorta, datosTorta, a));
      observadorGraficos.disconnect();
    }
  }, { threshold: 0.3 });
  observadorGraficos.observe(lienzoBarras);
}
mostrarPanel();
