/**
 * Desplazamiento suave hecho a mano (en vez del scroll nativo) para controlar
 * la curva y la duración, y marcar la sección al llegar.
 */
const reducirMovimiento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Arranca despacio, acelera y frena suave al final
const curva = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let animacion = null;

function llegar(destino) {
  history.replaceState(null, '', `${location.pathname}${location.search}#${destino.id}`);
  destino.classList.remove('llegada');
  void destino.offsetWidth; // reinicia la animación si ya se había usado
  destino.classList.add('llegada');
  // Para lectores de pantalla y teclado: el foco pasa a la sección
  destino.setAttribute('tabindex', '-1');
  destino.focus({ preventScroll: true });
}

export function irA(destino) {
  cancelAnimationFrame(animacion);
  const inicio = window.scrollY;
  const fin = destino.getBoundingClientRect().top + window.scrollY;
  const distancia = fin - inicio;

  if (reducirMovimiento() || Math.abs(distancia) < 4) {
    window.scrollTo({ top: fin, behavior: 'instant' });
    return llegar(destino);
  }

  const duracion = Math.min(1600, 650 + Math.abs(distancia) * 0.2);
  let t0;
  const paso = ahora => {
    t0 ??= ahora;
    const p = Math.min(1, (ahora - t0) / duracion);
    window.scrollTo({ top: inicio + distancia * curva(p), behavior: 'instant' });
    if (p < 1) animacion = requestAnimationFrame(paso);
    else llegar(destino);
  };
  animacion = requestAnimationFrame(paso);

  // Si la persona mueve la página mientras baja, se respeta y se detiene
  const detener = () => cancelAnimationFrame(animacion);
  ['wheel', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, detener, { once: true, passive: true }));
}

/** Todos los links internos (href="#seccion") usan el desplazamiento suave. */
export function activarEnlacesInternos() {
  document.addEventListener('click', e => {
    const enlace = e.target.closest('a[href^="#"]');
    if (!enlace) return;
    const destino = document.getElementById(enlace.getAttribute('href').slice(1));
    if (!destino) return;
    e.preventDefault();
    irA(destino);
  });
}
