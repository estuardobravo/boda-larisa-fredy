import { boda } from '../config/boda.js';
import { esc, falta, seccion } from '../lib/html.js';

const mapsUrl = l => l.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.busqueda)}`;
const wazeUrl = l => `https://waze.com/ul?q=${encodeURIComponent(l.direccion !== 'Dirección pendiente' ? l.direccion : l.busqueda)}&navigate=yes`;

const tarjeta = l => `
  <article class="lugar">
    <p class="cuando">${esc(l.cuando)}</p>
    <h3>${esc(l.nombre)}</h3>
    ${falta(l.pendiente)}
    <p class="dir">${esc(l.direccion)}</p>
    ${l.notas.length ? `<ul>${l.notas.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
    <div class="botones">
      <a class="btn" href="${esc(mapsUrl(l))}" target="_blank" rel="noopener">Google Maps</a>
      <a class="btn" href="${esc(wazeUrl(l))}" target="_blank" rel="noopener">Waze</a>
    </div>
  </article>`;

export default {
  render: () =>
    seccion({
      id: 'lugares',
      titulo: 'Dónde',
      intro: 'Tocá los botones para abrir la ruta en tu celular.',
      clase: 'alt',
      ancho: true,
      contenido: `<div class="lugares">${boda.lugares.map(tarjeta).join('')}</div>`
    })
};
