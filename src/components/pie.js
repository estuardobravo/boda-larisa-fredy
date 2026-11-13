import { boda } from '../config/boda.js';
import { esc, falta, $ } from '../lib/html.js';
import { sello } from '../ui/sello.js';
import { urlGoogleCalendar, descargarIcs } from '../ui/calendario.js';
import { botonFlotante } from '../ui/flotante.js';

const { novios, hashtag, calendario } = boda;

export default {
  render: () => `
    <footer>
      ${sello(novios.iniciales, 'sello-final')}
      <p class="nombres">${esc(novios.ella)} &amp; ${esc(novios.el)}</p>
      <p>${esc(boda.fechaTexto.replace(/^\S+ /, ''))}</p>
      <p class="hashtag">${esc(hashtag.texto)} ${falta(hashtag.pendiente)}</p>
      <div class="botones centrados">
        <a class="btn" href="${esc(urlGoogleCalendar(calendario))}" target="_blank" rel="noopener">Agregar a Google Calendar</a>
        <button class="btn" type="button" id="cal-ics">Agregar al calendario del iPhone</button>
      </div>
    </footer>
    <a class="flotante oculto" id="flotante" href="#confirmar">Confirmar asistencia</a>`,

  montar() {
    $('#cal-ics').addEventListener('click', () => descargarIcs(calendario, 'boda-larisa-fredy.ics'));
    botonFlotante($('#flotante'), $('#inicio'), $('#confirmar'));
  }
};
