import { boda } from '../config/boda.js';
import { esc, falta, seccion } from '../lib/html.js';

const { historia, cancion } = boda;

export default {
  render: () =>
    seccion({
      id: 'historia',
      titulo: 'Nuestra historia',
      pendiente: historia.pendiente,
      contenido: `
        <div class="historia">
          ${historia.parrafos.map(p => `<p>${esc(p)}</p>`).join('')}
          <div class="cancion">
            <small>Nuestra canción</small>
            <span class="titulo-cancion">${esc(cancion.titulo)}</span>
            <small>${esc(cancion.artista)}</small><br>
            ${falta(cancion.pendiente)}
          </div>
        </div>`
    })
};
