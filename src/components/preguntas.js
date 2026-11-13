import { boda } from '../config/boda.js';
import { esc, seccion } from '../lib/html.js';

export default {
  render: () =>
    seccion({
      id: 'preguntas',
      titulo: 'Preguntas frecuentes',
      clase: 'alt',
      pendiente: boda.faq.pendiente,
      contenido: boda.faq.lista
        .map(f => `<details><summary>${esc(f.pregunta)}</summary><p>${esc(f.respuesta)}</p></details>`)
        .join('')
    })
};
