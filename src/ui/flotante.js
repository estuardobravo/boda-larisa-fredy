/** Muestra el botón flotante solo cuando no se ve ni el inicio ni la sección de confirmar. */
export function botonFlotante(boton, inicio, destino) {
  const visibles = new Map([[inicio, true], [destino, false]]);
  const actualizar = () => boton.classList.toggle('oculto', [...visibles.values()].some(Boolean));
  const observar = (el, threshold = 0) =>
    new IntersectionObserver(([e]) => { visibles.set(el, e.isIntersecting); actualizar(); }, { threshold }).observe(el);
  observar(inicio);
  observar(destino, 0.15);
}
