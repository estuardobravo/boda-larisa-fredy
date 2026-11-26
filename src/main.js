import './styles/main.css';
import { boda } from './config/boda.js';

import Aviso from './components/aviso.js';
import Sobre from './components/sobre.js';
import Portada from './components/portada.js';
import Cuenta from './components/cuenta.js';
import Accesos from './components/accesos.js';
import Historia from './components/historia.js';
import GranDia from './components/gran-dia.js';
import Lugares from './components/lugares.js';
import Vestimenta from './components/vestimenta.js';
import Hospedaje from './components/hospedaje.js';
import Regalos from './components/regalos.js';
import Rsvp from './components/rsvp.js';
import Buzon from './components/buzon.js';
import Canciones from './components/canciones.js';
import Preguntas from './components/preguntas.js';
import Pie from './components/pie.js';
import Novios from './components/novios.js';
import { fotos } from './components/fotos.js';
import { activarEnlacesInternos } from './lib/desplazar.js';
import { dibujarRamitas } from './ui/rama.js';

/**
 * La invitación es una sola columna, como una tarjeta: secciones claras (papel)
 * y bandas verde olivo, con fotos de los novios entre secciones.
 * Para reordenar o quitar algo, solo se mueve esta lista.
 */
const invitacion = [
  Portada,
  Cuenta,
  Accesos,
  Historia,
  GranDia,
  fotos(['propuesta', 'anillo']),
  Lugares,
  fotos(['beso']),
  Vestimenta,
  Hospedaje,
  Regalos,
  fotos(['arco', 'sonrisa']),
  Rsvp,
  Buzon,
  Canciones,
  Preguntas,
  Pie
];

const app = document.querySelector('#app');
const esVistaNovios = new URLSearchParams(location.search).has('buzon');
if (!boda.mostrarPendientes) document.body.classList.add('sin-pendientes');

const pintar = lista => lista.map(c => c.render()).join('');

let montados;
if (esVistaNovios) {
  app.innerHTML = pintar([Novios]);
  montados = [Novios];
} else {
  // El contenido queda detrás del sobre hasta que el invitado lo abre
  app.innerHTML = `
    ${Aviso.render()}
    <div id="contenido">
      <div class="invitacion">${pintar(invitacion)}</div>
    </div>
    ${Sobre.render()}`;
  montados = [...invitacion, Sobre];
}

montados.forEach(c => c.montar?.());
dibujarRamitas();
activarEnlacesInternos();
