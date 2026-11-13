import { boda } from '../config/boda.js';
import { esc, seccion } from '../lib/html.js';

const { fotos, novios } = boda;

const cuadros = () =>
  fotos.lista.length
    ? fotos.lista.map(f => `<div class="foto"><img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy"></div>`)
    : Array.from({ length: fotos.espacios }, (_, i) => `<div class="foto">Foto ${i + 1}</div>`);

export default {
  render: () =>
    seccion({
      id: 'fotos',
      titulo: 'Nosotros',
      clase: 'alt',
      ancho: true,
      pendiente: fotos.lista.length ? '' : fotos.pendiente,
      contenido: `<div class="galeria" aria-label="Fotos de ${esc(novios.ella)} y ${esc(novios.el)}">${cuadros().join('')}</div>`
    })
};
