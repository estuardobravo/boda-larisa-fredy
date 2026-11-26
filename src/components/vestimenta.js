import { boda } from '../config/boda.js';
import { esc, seccion } from '../lib/html.js';
import { iconos } from '../ui/iconos.js';

const v = boda.vestimenta;

export default {
  render: () =>
    seccion({
      id: 'vestimenta',
      titulo: 'Código de vestimenta',
      etiqueta: v.codigo,
      contenido: `
        <div class="vestimenta">
          <div class="vest-figura">${iconos.traje}<p><b>Ellos</b>Traje oscuro</p></div>
          <div class="vest-figura">${iconos.vestido}<p><b>Ellas</b>Vestido largo o de cóctel elegante</p></div>
        </div>
        <p class="vest-nota">${esc(v.nota)}</p>`
    })
};
