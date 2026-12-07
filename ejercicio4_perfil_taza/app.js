/**
 * @fileoverview EJ-04. Dibuja el perfil de taza en un <canvas> y lo
 * actualiza cuando el usuario mueve los controles.
 */
const lienzo = document.querySelector('#radar');
const contexto = lienzo.getContext('2d');
const CENTRO = lienzo.width / 2;
const RADIO = CENTRO - 70;
const controles = [...document.querySelectorAll('.formulario__control')];

/**
 * Dibuja una figura cerrada a partir de una lista de puntos.
 * @param {{x: number, y: number}[]} puntos - Vértices de la figura.
 */
function trazarFigura(puntos) {
  contexto.beginPath();
  puntos.forEach((punto, indice) => {
    if (indice === 0) {
      contexto.moveTo(punto.x, punto.y);
    } else {
      contexto.lineTo(punto.x, punto.y);
    }
  });
  contexto.closePath();
}

/** Lee los controles y vuelve a dibujar el radar completo. */
function dibujarPerfil() {
  const puntajes = controles.map((control) => Number(control.value));
  contexto.clearRect(0, 0, lienzo.width, lienzo.height);

  contexto.strokeStyle = '#e2dcd6';
  for (let nivel = 2; nivel <= 10; nivel += 2) {
    trazarFigura(ubicarPuntos(Array(5).fill(nivel), CENTRO, CENTRO, RADIO));
    contexto.stroke();
  }

  contexto.fillStyle = '#2b1d14';
  contexto.font = '14px "Segoe UI", Arial, sans-serif';
  contexto.textAlign = 'center';
  ubicarPuntos(Array(5).fill(12), CENTRO, CENTRO, RADIO).forEach((punto, indice) => {
    contexto.fillText(ATRIBUTOS[indice], punto.x, punto.y + 5);
  });

  trazarFigura(calcularPuntosRadar(puntajes, CENTRO, CENTRO, RADIO));
  contexto.fillStyle = 'rgba(214, 40, 57, 0.25)';
  contexto.strokeStyle = '#d62839';
  contexto.lineWidth = 3;
  contexto.fill();
  contexto.stroke();
  contexto.lineWidth = 1;

  controles.forEach((control) => {
    document.querySelector(`#valor-${control.id}`).textContent = control.value;
  });
  document.querySelector('#promedio').textContent = calcularPromedio(puntajes).toFixed(1);
}

controles.forEach((control) => control.addEventListener('input', dibujarPerfil));
dibujarPerfil();
