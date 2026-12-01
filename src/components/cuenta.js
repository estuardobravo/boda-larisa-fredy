import { boda } from '../config/boda.js';
import { esc, $, ramita } from '../lib/html.js';
import { sello } from '../ui/sello.js';
import { iniciarCuenta } from '../ui/cuenta-regresiva.js';

/** Banda verde: bendición, fecha grande, cuenta regresiva y botón para confirmar. */
const { frase, novios, rsvp } = boda;

export default {
  render: () => `
    <section class="cuenta banda" id="cuenta-regresiva" aria-label="Fecha y cuenta regresiva">
      <p class="cuenta-frase">${esc(frase)}, los invitamos a celebrar nuestra unión.</p>

      <div class="fecha-grande">
        <p class="fecha-mes">Enero</p>
        <div class="fecha-fila">
          <span class="fecha-lado">Sábado</span>
          <span class="fecha-dia">9</span>
          <span class="fecha-lado">2027</span>
        </div>
      </div>

      <p class="etiqueta">Faltan</p>
      <div class="cuenta-numeros" id="contador">
        <div><b data-u="d">0</b><span>días</span></div>
        <i>:</i>
        <div><b data-u="h">00</b><span>horas</span></div>
        <i>:</i>
        <div><b data-u="m">00</b><span>minutos</span></div>
        <i>:</i>
        <div><b data-u="s">00</b><span>segundos</span></div>
      </div>

      <a class="cta-sello" href="#confirmar">
        ${sello(novios.iniciales, 'cta-icono')}
        <span class="cta-texto">
          <b>Confirmar asistencia</b>
          <small>Antes del ${esc(rsvp.limiteTexto.replace(/ de \d{4}$/, ''))}</small>
        </span>
      </a>
      ${ramita('ramita-banda')}
    </section>`,

  montar() {
    iniciarCuenta($('#contador'), boda.fecha);
  }
};
