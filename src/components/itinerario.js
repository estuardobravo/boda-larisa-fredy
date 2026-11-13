import { boda } from '../config/boda.js';
import { esc, falta, seccion } from '../lib/html.js';

export default {
  render: () =>
    seccion({
      id: 'itinerario',
      titulo: 'El gran día',
      intro: 'Así va a estar la celebración el sábado 9 de enero.',
      contenido: `
        <ol class="linea-tiempo">
          ${boda.itinerario.map(e => `
            <li>
              <span class="hora">${esc(e.hora)}</span>
              <div>
                <h3>${esc(e.titulo)}</h3>
                <p>${esc(e.detalle)} ${falta(e.pendiente)}</p>
              </div>
            </li>`).join('')}
        </ol>`
    })
};
