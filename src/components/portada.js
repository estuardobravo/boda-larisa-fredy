import { boda } from '../config/boda.js';
import { esc, $, invitado, textoPases } from '../lib/html.js';
import { iconos } from '../ui/iconos.js';
import { musica, formatoTiempo } from '../ui/musica.js';

/** Portada: nombres, saludo personalizado, foto principal y reproductor de "nuestra canción". */
const { novios, fotos, cancion } = boda;

function saludo() {
  if (!invitado) {
    return `<p class="saludo-texto">Nos complace anunciar nuestro matrimonio y queremos compartir con usted este momento tan especial.</p>`;
  }
  return `
    <p class="saludo-nombre">${esc(invitado.nombre)}</p>
    <p class="saludo-texto">Con mucho cariño los invitamos a celebrar nuestro matrimonio.</p>
    <p class="saludo-pases">${iconos.corazon}<span>${esc(textoPases(invitado.pases))}</span></p>`;
}

export default {
  render: () => `
    <header class="portada papel" id="inicio">
      <div class="portada-cabecera">
        <img class="portada-logo" src="${esc(boda.logo.olivo)}" alt="${esc(boda.logo.alt)}">
        <h1 class="nombres">${esc(novios.ella)} <span class="y">&amp;</span> ${esc(novios.el)}</h1>
        <p class="fecha-corta">Sábado 9 de enero de 2027</p>
        <div class="portada-saludo">${saludo()}</div>
      </div>

      <figure class="foto-portada con-logo">
        <img src="${esc(fotos.portada.src)}" alt="${esc(fotos.portada.alt)}" fetchpriority="high">
        <figcaption>¡Nos casamos!</figcaption>
        <img class="foto-logo" src="${esc(boda.logo.crema)}" alt="" aria-hidden="true">
      </figure>

      <div class="reproductor" id="reproductor">
        <p class="rep-titulo">Dele play a nuestra canción</p>
        <p class="rep-cancion">${esc(cancion.titulo)} · ${esc(cancion.artista)}</p>
        <div class="rep-barra" aria-hidden="true"><span id="rep-avance"></span></div>
        <div class="rep-tiempos" aria-hidden="true"><span id="rep-actual">0:00</span><span id="rep-total">0:00</span></div>
        <button type="button" class="rep-play" id="rep-play" aria-label="Reproducir canción">${iconos.play}</button>
      </div>
    </header>`,

  montar() {
    const rep = $('#reproductor');
    const boton = $('#rep-play');
    boton.addEventListener('click', () => musica.alternar());
    musica.alCambiar(({ sonando, fallo, actual, duracion }) => {
      rep.hidden = fallo;
      boton.innerHTML = sonando ? iconos.pausa : iconos.play;
      boton.setAttribute('aria-label', sonando ? 'Pausar canción' : 'Reproducir canción');
      $('#rep-actual').textContent = formatoTiempo(actual);
      if (duracion) $('#rep-total').textContent = formatoTiempo(duracion);
      $('#rep-avance').style.width = duracion ? `${(actual / duracion) * 100}%` : '0';
    });
  }
};
