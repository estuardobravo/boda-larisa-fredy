import { boda } from '../config/boda.js';
import { esc, falta, seccion } from '../lib/html.js';

const v = boda.vestimenta;

export default {
  render: () =>
    seccion({
      id: 'vestimenta',
      titulo: 'Código de vestimenta',
      contenido: `
        <div class="centro">
          <h3>${esc(v.codigo)}</h3>
          <p class="suave">${esc(v.detalle)}</p>
          <div class="paleta" aria-label="Colores de la boda">
            ${v.paleta.map(c => `<figure><i style="background:${esc(c.hex)}"></i>${esc(c.nombre)}</figure>`).join('')}
          </div>
          <p class="suave">${esc(v.nota)}</p>
          ${falta(v.pendiente)}
        </div>`
    })
};
