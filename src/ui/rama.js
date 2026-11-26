/**
 * Dibuja la rama de olivo del inicio sobre una curva (bezier cuadrática).
 * Cada hoja se coloca siguiendo la dirección del tallo y se anima con stroke-dashoffset.
 */
const NS = 'http://www.w3.org/2000/svg';
const P0 = [14, 92], P1 = [190, 6], P2 = [406, 64];

const punto = t => [0, 1].map(i => (1 - t) ** 2 * P0[i] + 2 * (1 - t) * t * P1[i] + t * t * P2[i]);
const tangente = t => [0, 1].map(i => 2 * (1 - t) * (P1[i] - P0[i]) + 2 * t * (P2[i] - P1[i]));

function crear(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

export function dibujarRama(svg, hojas = 15) {
  const tallo = crear('path', { d: `M${P0} Q${P1} ${P2}`, class: 'tallo' });
  svg.appendChild(tallo);
  tallo.style.setProperty('--len', Math.ceil(tallo.getTotalLength()));

  for (let i = 1; i <= hojas; i++) {
    const t = i / (hojas + 1);
    const [x, y] = punto(t);
    const [dx, dy] = tangente(t);
    const angulo = (Math.atan2(dy, dx) * 180) / Math.PI;
    const lado = i % 2 ? -1 : 1;
    const largo = 30 - Math.abs(t - 0.5) * 18;

    const hoja = crear('path', {
      d: `M0 0 Q${largo * 0.5} ${-largo * 0.22} ${largo} 0 Q${largo * 0.5} ${largo * 0.22} 0 0 M2 0 L${largo - 3} 0`,
      class: 'hoja',
      transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(angulo + lado * 42).toFixed(1)})`
    });
    hoja.style.setProperty('--len', Math.ceil(largo * 3.2));
    hoja.style.animationDelay = `${(0.5 + t * 1.4).toFixed(2)}s`;
    svg.appendChild(hoja);

    if ([4, 9, 13].includes(i)) {
      const aceituna = crear('ellipse', {
        cx: (x + lado * 6).toFixed(1), cy: (y + 9).toFixed(1), rx: 4.2, ry: 5.6, class: 'aceituna'
      });
      aceituna.style.animationDelay = `${(1.6 + t).toFixed(2)}s`;
      svg.appendChild(aceituna);
    }
  }
}

/** Dibuja todas las ramitas decorativas de la página (sin animación). */
export function dibujarRamitas(raiz = document) {
  raiz.querySelectorAll('svg.ramita:not(.lista)').forEach(svg => {
    dibujarRama(svg, 11);
    svg.classList.add('lista');
  });
}
