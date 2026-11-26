import { boda } from '../config/boda.js';
import { esc, seccion } from '../lib/html.js';
import { iconos } from '../ui/iconos.js';

const r = boda.regalos;

export default {
  render: () =>
    seccion({
      id: 'regalos',
      clase: 'banda',
      icono: iconos.regalo,
      titulo: 'Mesa de regalos',
      contenido: `
        <div class="regalo">
          <p>${esc(r.texto)}</p>
          <p class="tienda">${esc(r.tienda)}</p>
          <a class="btn claro" href="${esc(r.url)}" target="_blank" rel="noopener">Ver la lista en Cemaco</a>
          <p class="regalo-codigo">Lista: ${esc(r.lista)}</p>
        </div>`
    })
};
