import { boda } from '../config/boda.js';
import { esc, seccion } from '../lib/html.js';

const r = boda.regalos;

export default {
  render: () =>
    seccion({
      id: 'regalos',
      titulo: 'Mesa de regalos',
      clase: 'alt',
      pendiente: r.pendiente,
      contenido: `
        <div class="regalo">
          <p>${esc(r.texto)}</p>
          <p class="tienda">${esc(r.tienda)}</p>
          <p class="suave">${esc(r.numero)}</p>
        </div>`
    })
};
