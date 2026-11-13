/** Escapa texto para meterlo de forma segura dentro de HTML. */
export const esc = (valor = '') =>
  String(valor).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Aviso amarillo de información pendiente. Si no hay texto, no pinta nada. */
export const falta = texto => (texto ? `<span class="falta">${esc(texto)}</span>` : '');

export const $ = (selector, raiz = document) => raiz.querySelector(selector);
export const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];

/** Estructura común de todas las secciones: título, intro, aviso y contenido. */
export function seccion({ id, titulo, intro = '', pendiente = '', clase = '', ancho = false, contenido }) {
  return `
    <section id="${id}" class="${clase}">
      <div class="${ancho ? 'ancho' : 'col'}">
        <div class="cabeza">
          <h2>${esc(titulo)}</h2>
          ${intro ? `<p>${esc(intro)}</p>` : ''}
          ${falta(pendiente)}
        </div>
        ${contenido}
      </div>
    </section>`;
}
