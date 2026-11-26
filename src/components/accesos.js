import { esc } from '../lib/html.js';
import { iconos } from '../ui/iconos.js';

/** Atajos justo después del inicio para no tener que bajar toda la página. */
const ATAJOS = [
  { destino: 'confirmar', texto: 'Confirmar asistencia', icono: 'confirmar', principal: true },
  { destino: 'lugares', texto: 'Horario y lugares', icono: 'lugar' },
  { destino: 'vestimenta', texto: 'Vestimenta', icono: 'vestimenta' },
  { destino: 'historia', texto: 'Nuestra historia', icono: 'corazon' },
  { destino: 'buzon', texto: 'Mensaje a los novios', icono: 'mensaje' },
  { destino: 'canciones', texto: 'Música y playlist', icono: 'musica' },
  { destino: 'regalos', texto: 'Mesa de regalos', icono: 'regalo' },
  { destino: 'hospedaje', texto: 'Hospedaje', icono: 'hotel' },
  { destino: 'preguntas', texto: 'Preguntas', icono: 'preguntas' }
];

export default {
  render: () => `
    <nav class="accesos papel" id="accesos" aria-label="Secciones de la invitación">
      <div class="ancho">
        <h2>¿Qué estás buscando?</h2>
        <ul>
          ${ATAJOS.map(a => `
            <li${a.principal ? ' class="principal"' : ''}>
              <a href="#${a.destino}">
                ${iconos[a.icono]}
                <span>${esc(a.texto)}</span>
              </a>
            </li>`).join('')}
        </ul>
      </div>
    </nav>`
};
