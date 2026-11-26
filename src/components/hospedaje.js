import { boda } from '../config/boda.js';
import { esc, falta, seccion } from '../lib/html.js';
import { urlMaps, urlWaze, urlTel } from '../lib/mapas.js';

const h = boda.hoteles;
const tieneUbicacion = o => o.mapsUrl || o.placeId;

const hotel = o => `
  <article class="hotel">
    <h3>${esc(o.nombre)}</h3>
    ${falta(o.pendiente)}
    <p class="meta">${esc([o.direccion, o.distancia].filter(Boolean).join('. '))}</p>
    <div class="botones">
      ${tieneUbicacion(o) ? `<a class="btn" href="${esc(urlMaps(o))}" target="_blank" rel="noopener">Ver en Maps</a>` : ''}
      ${o.lat ? `<a class="btn" href="${esc(urlWaze(o))}" target="_blank" rel="noopener">Waze</a>` : ''}
      ${o.telefono ? `<a class="btn" href="${esc(urlTel(o.telefono))}">Llamar</a>` : ''}
    </div>
  </article>`;

export default {
  render: () =>
    seccion({
      id: 'hospedaje',
      titulo: 'Dónde quedarte',
      intro: h.intro,
      contenido: `<div class="hoteles">${h.lista.map(hotel).join('')}</div>`
    })
};
