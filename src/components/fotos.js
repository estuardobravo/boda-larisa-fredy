import { boda } from '../config/boda.js';
import { esc } from '../lib/html.js';

/** Fotos entre secciones. fotos(['propuesta', 'anillo']) arma un par; fotos(['beso']) una foto a lo ancho. */
export const fotos = (claves, id = '') => ({
  render: () => `
    <div class="fotos fotos-${claves.length}" ${id ? `id="${id}"` : ''}>
      ${claves.map(k => {
        const f = boda.fotos[k];
        return `<figure><img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" decoding="async"></figure>`;
      }).join('')}
    </div>`
});
