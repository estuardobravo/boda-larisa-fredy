import { boda } from '../config/boda.js';
import { esc, seccion } from '../lib/html.js';
import { iconos } from '../ui/iconos.js';

/** Historia de los novios: su relato y una línea del tiempo con las fechas importantes. */
const { historia } = boda;

export default {
  render: () =>
    seccion({
      id: 'historia',
      titulo: 'Nuestra historia',
      contenido: `
        <div class="historia">
          ${historia.parrafos.map(p => `<p>${esc(p)}</p>`).join('')}
        </div>
        <ol class="hitos">
          ${historia.hitos.map((h, i, todos) => `
            <li class="${i === todos.length - 1 ? 'hito-boda' : ''}">
              <span class="hito-punto" aria-hidden="true">${i === todos.length - 1 ? iconos.corazon : ''}</span>
              <span class="hito-fecha">${esc(h.fecha)}</span>
              <span class="hito-texto">${esc(h.texto)}</span>
            </li>`).join('')}
        </ol>`
    })
};
