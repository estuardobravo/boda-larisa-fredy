import { boda } from '../config/boda.js';
import { esc, seccion } from '../lib/html.js';

const { historia } = boda;

export default {
  render: () =>
    seccion({
      id: 'historia',
      titulo: 'Nuestra historia',
      pendiente: historia.pendiente,
      contenido: `
        <div class="historia">
          ${historia.parrafos.map(p => `<p>${esc(p)}</p>`).join('')}
        </div>`
    })
};
