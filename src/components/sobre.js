import { boda } from '../config/boda.js';
import { esc, $, invitado, textoPases } from '../lib/html.js';
import { sello } from '../ui/sello.js';
import { musica } from '../ui/musica.js';

/**
 * Sobre de bienvenida: lo primero que ve el invitado, con su nombre y sus pases.
 * Al tocar el sello: se quiebra el sello, se abre la solapa, sale la carta y arranca la música.
 */
const { novios } = boda;
const reducirMovimiento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function destinatario() {
  if (!invitado) {
    return `<p class="para-nombre">Nuestra familia y amigos</p>`;
  }
  return `
    <p class="para-nombre">${esc(invitado.nombre)}</p>
    <p class="para-pases">${esc(textoPases(invitado.pases))}</p>`;
}

export default {
  render: () => `
    <div class="intro" id="intro" role="dialog" aria-modal="true" aria-labelledby="intro-titulo">
      <div class="intro-arriba">
        <img class="intro-logo" src="${esc(boda.logo.olivo)}" alt="">
        <p class="intro-nombres" id="intro-titulo">${esc(novios.ella)} <span>&amp;</span> ${esc(novios.el)}</p>
      </div>

      <div class="sobre">
        <div class="sobre-fondo"></div>
        <div class="sobre-carta" aria-hidden="true">
          <img class="carta-logo" src="${esc(boda.logo.olivo)}" alt="">
          <p class="carta-titulo">¡Nos casamos!</p>
        </div>
        <div class="sobre-frente">
          <div class="sobre-para">
            <p class="para-etiqueta">Para</p>
            ${destinatario()}
          </div>
        </div>
        <div class="sobre-solapa"></div>
        <button type="button" class="sobre-sello" id="abrir-sobre" aria-label="Abrir invitación">
          ${sello(novios.iniciales, 'sello-boton')}
        </button>
      </div>

      <p class="intro-pista">Toque el sello para abrir su invitación</p>
    </div>`,

  montar() {
    const capa = $('#intro');
    const contenido = $('#contenido');
    contenido.inert = true;
    document.body.classList.add('con-sobre');

    $('#abrir-sobre').addEventListener('click', () => {
      musica.iniciar(); // dentro del toque, para que el navegador deje sonar el audio

      const terminar = () => {
        capa.remove();
        contenido.inert = false;
        document.body.classList.remove('con-sobre');
        document.body.classList.add('abierta');
        window.scrollTo(0, 0);
      };

      if (reducirMovimiento()) return terminar();
      capa.classList.add('abriendo');
      setTimeout(terminar, 2600);
    }, { once: true });
  }
};
