import { boda } from '../config/boda.js';
import { esc, falta, $, invitado } from '../lib/html.js';
import { urlGoogleCalendar, descargarIcs } from '../ui/calendario.js';
import { botonFlotante } from '../ui/flotante.js';
import { musica } from '../ui/musica.js';
import { iconos } from '../ui/iconos.js';

const { novios, hashtag, calendario, fotos } = boda;

export default {
  render: () => `
    <footer class="pie papel">
      <p class="etiqueta">Esperamos contar con ${invitado && invitado.pases > 1 ? 'su' : 'tu'} presencia</p>
      <p class="pie-gracias">¡Muchas gracias!</p>
      <figure class="pie-foto">
        <img src="${esc(fotos.final.src)}" alt="${esc(fotos.final.alt)}" loading="lazy" decoding="async">
        <figcaption class="mono-foto">L<span></span>F</figcaption>
      </figure>
      <p class="pie-nombres">${esc(novios.ella)} &amp; ${esc(novios.el)}</p>
      <p class="hashtag">${esc(hashtag.texto)} ${falta(hashtag.pendiente)}</p>
      <div class="botones centrados">
        <a class="btn" href="${esc(urlGoogleCalendar(calendario))}" target="_blank" rel="noopener">Agregar a Google Calendar</a>
        <button class="btn" type="button" id="cal-ics">Agregar al calendario del iPhone</button>
      </div>
    </footer>
    <a class="flotante oculto" id="flotante" href="#confirmar">Confirmar asistencia</a>
    <button type="button" class="musica-flotante" id="musica-flotante" hidden aria-label="Pausar música">${iconos.musica}</button>`,

  montar() {
    $('#cal-ics').addEventListener('click', () => descargarIcs(calendario, 'boda-larisa-fredy.ics'));
    botonFlotante($('#flotante'), $('#inicio'), $('#confirmar'));

    const boton = $('#musica-flotante');
    let yaSono = false;
    boton.addEventListener('click', () => musica.alternar());
    musica.alCambiar(({ sonando, fallo }) => {
      if (sonando) yaSono = true;
      boton.hidden = fallo || !yaSono;
      boton.classList.toggle('sonando', sonando);
      boton.setAttribute('aria-label', sonando ? 'Pausar música' : 'Poner música');
    });
  }
};
