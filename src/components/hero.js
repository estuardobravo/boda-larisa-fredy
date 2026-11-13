import { boda } from '../config/boda.js';
import { esc, $ } from '../lib/html.js';
import { dibujarRama } from '../ui/rama.js';
import { iniciarCuenta } from '../ui/cuenta-regresiva.js';
import { sello } from '../ui/sello.js';

const { novios, frase, fechaTexto, rsvp } = boda;

export default {
  render: () => `
    <header class="hero" id="inicio">
      <div>
        <svg class="rama" id="rama" viewBox="0 0 420 120" aria-hidden="true"></svg>
        <div class="hero-texto">
          <p class="intro">${esc(frase)}</p>
          <h1 class="nombres">${esc(novios.ella)}<span class="y">&amp;</span>${esc(novios.el)}</h1>
          <p class="fecha-hero">${esc(fechaTexto)}</p>
          <div class="cuenta" id="cuenta">
            <div><b data-u="d">0</b><span>días</span></div>
            <div><b data-u="h">0</b><span>horas</span></div>
            <div><b data-u="m">0</b><span>minutos</span></div>
            <div><b data-u="s">0</b><span>segundos</span></div>
          </div>
          <a class="cta-sello" href="#confirmar">
            ${sello(novios.iniciales, 'cta-icono')}
            <span class="cta-texto">
              <b>Confirmar asistencia</b>
              <small>Antes del ${esc(rsvp.limiteTexto.replace(/ de \d{4}$/, ''))}</small>
            </span>
          </a>
          <a class="ver-mas" href="#accesos">Ver toda la información</a>
        </div>
      </div>
    </header>`,

  montar() {
    dibujarRama($('#rama'));
    iniciarCuenta($('#cuenta'), boda.fecha);
  }
};
