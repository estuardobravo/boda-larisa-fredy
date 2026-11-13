import './styles/main.css';
import { boda } from './config/boda.js';

import Aviso from './components/aviso.js';
import Hero from './components/hero.js';
import Accesos from './components/accesos.js';
import Historia from './components/historia.js';
import Galeria from './components/galeria.js';
import Itinerario from './components/itinerario.js';
import Lugares from './components/lugares.js';
import Vestimenta from './components/vestimenta.js';
import Clima from './components/clima.js';
import Hospedaje from './components/hospedaje.js';
import Regalos from './components/regalos.js';
import Rsvp from './components/rsvp.js';
import Buzon from './components/buzon.js';
import Canciones from './components/canciones.js';
import Preguntas from './components/preguntas.js';
import Pie from './components/pie.js';
import Novios from './components/novios.js';
import { activarEnlacesInternos } from './lib/desplazar.js';

/**
 * Cada componente tiene render() que devuelve su HTML
 * y opcionalmente montar() para conectar eventos cuando ya está en la página.
 * Para reordenar o quitar secciones, solo se mueve esta lista.
 */
const invitacion = {
  arriba: [Aviso, Hero],
  secciones: [Accesos, Historia, Galeria, Itinerario, Lugares, Vestimenta, Clima, Hospedaje, Regalos, Rsvp, Buzon, Canciones, Preguntas],
  abajo: [Pie]
};

const app = document.querySelector('#app');
const esVistaNovios = new URLSearchParams(location.search).has('buzon');

if (!boda.mostrarPendientes) document.body.classList.add('sin-pendientes');

const pintar = lista => lista.map(c => c.render()).join('');

let montados;
if (esVistaNovios) {
  app.innerHTML = pintar([Novios]);
  montados = [Novios];
} else {
  app.innerHTML = `
    ${pintar(invitacion.arriba)}
    <main>${pintar(invitacion.secciones)}</main>
    ${pintar(invitacion.abajo)}`;
  montados = [...invitacion.arriba, ...invitacion.secciones, ...invitacion.abajo];
}

montados.forEach(c => c.montar?.());
activarEnlacesInternos();
