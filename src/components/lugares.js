import { boda } from '../config/boda.js';
import { esc, falta, seccion, ramita } from '../lib/html.js';
import { iconos } from '../ui/iconos.js';
import { urlMaps, urlWaze } from '../lib/mapas.js';

/** Ceremonia y recepción: hora, lugar y botones para llegar. */
const ICONOS = [iconos.iglesia, iconos.copas];

const lugar = (l, i) => `
  <article class="lugar">
    <span class="lugar-icono">${ICONOS[i] ?? iconos.lugar}</span>
    <h3 class="lugar-evento">${esc(l.evento)}</h3>
    <p class="lugar-hora">${esc(l.hora)}</p>
    <p class="lugar-nombre">${esc(l.nombre)}</p>
    ${falta(l.pendiente)}
    <p class="lugar-dir">${esc(l.direccion)}</p>
    ${l.notas?.length ? `<p class="lugar-notas">${l.notas.map(esc).join('<br>')}</p>` : ''}
    <div class="botones centrados">
      <a class="btn lleno" href="${esc(urlMaps(l))}" target="_blank" rel="noopener">${iconos.lugar}Ver en Maps</a>
      <a class="btn" href="${esc(urlWaze(l))}" target="_blank" rel="noopener">Waze</a>
    </div>
  </article>`;

export default {
  render: () =>
    seccion({
      id: 'lugares',
      titulo: '¿Dónde?',
      intro: 'Sábado 9 de enero en San Marcos',
      contenido: `<div class="lugares">${boda.lugares.map(lugar).join(ramita('ramita-separador'))}</div>`
    })
};
