import { boda } from '../config/boda.js';
import { esc } from '../lib/html.js';

/** Fotos entre secciones. fotos(['propuesta', 'anillo']) arma un par; fotos(['beso']) una foto a lo ancho. */
export const fotos = (claves, id = '') => ({
  render: () => `
    <div class="fotos fotos-${claves.length}" ${id ? `id="${id}"` : ''}>
      ${claves.map(k => {
        const f = boda.fotos[k];
        return `<figure class="con-logo"><img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" decoding="async"><img class="foto-logo" src="${esc(boda.logo.crema)}" alt="" aria-hidden="true"></figure>`;
      }).join('')}
    </div>`
});
