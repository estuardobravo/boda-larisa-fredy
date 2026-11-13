import { boda } from '../config/boda.js';
import { esc, falta, seccion } from '../lib/html.js';

const c = boda.clima;

export default {
  render: () =>
    seccion({
      id: 'clima',
      titulo: 'El clima',
      clase: 'alt',
      contenido: `
        <div class="clima">
          <div class="grados">${esc(c.grados)}<small>${esc(c.gradosNota)}</small></div>
          <div>
            <p>${esc(c.texto)}</p>
            <p class="suave">${esc(c.consejo)}</p>
            ${falta(c.pendiente)}
          </div>
        </div>`
    })
};
