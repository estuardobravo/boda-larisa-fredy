/** Escapa texto para meterlo de forma segura dentro de HTML. */
export const esc = (valor = '') =>
  String(valor).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Aviso amarillo de información pendiente. Si no hay texto, no pinta nada. */
export const falta = texto => (texto ? `<span class="falta">${esc(texto)}</span>` : '');

export const $ = (selector, raiz = document) => raiz.querySelector(selector);
export const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];

/**
 * Estructura común de todas las secciones: ícono, etiqueta, título, intro, aviso y contenido.
 * clase: 'papel' (fondo claro) o 'banda' (fondo verde olivo).
 */
export function seccion({ id, titulo, etiqueta = '', intro = '', pendiente = '', icono = '', clase = 'papel', contenido }) {
  return `
    <section id="${id}" class="${clase}">
      <div class="cabeza">
        ${icono ? `<span class="cabeza-icono">${icono}</span>` : ''}
        ${etiqueta ? `<p class="etiqueta">${esc(etiqueta)}</p>` : ''}
        <h2>${esc(titulo)}</h2>
        ${intro ? `<p class="cabeza-intro">${esc(intro)}</p>` : ''}
        ${falta(pendiente)}
      </div>
      ${contenido}
    </section>`;
}

/** Ramita de olivo decorativa (se dibuja al montar con dibujarRamitas). */
export const ramita = (clase = '') => `<svg class="ramita ${clase}" viewBox="0 0 420 120" aria-hidden="true"></svg>`;

/** Invitado según el link (?i=clave), compartido por toda la página. */
import { invitados } from '../config/invitados.js';
export const clave = new URLSearchParams(location.search).get('i');
export const invitado = clave && Object.hasOwn(invitados, clave) ? invitados[clave] : null;
export const textoPases = p => (p === 1 ? '1 lugar reservado para usted' : `${p} lugares reservados para ustedes`);
