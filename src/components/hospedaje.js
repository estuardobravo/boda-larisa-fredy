import { boda } from '../config/boda.js';
import { esc, seccion } from '../lib/html.js';

const h = boda.hoteles;

export default {
  render: () =>
    seccion({
      id: 'hospedaje',
      titulo: 'Dónde quedarte',
      intro: 'Si venís de fuera, estas opciones quedan cerca de la recepción.',
      pendiente: h.pendiente,
      contenido: `
        <div class="hoteles">
          ${h.lista.map(o => `
            <div class="hotel">
              <h3>${esc(o.nombre)}</h3>
              <span class="meta">${esc(o.distancia)}</span>
              <span class="precio">${esc(o.precio)}</span>
            </div>`).join('')}
        </div>`
    })
};
