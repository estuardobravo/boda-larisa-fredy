import { boda } from '../config/boda.js';
import { esc, $ } from '../lib/html.js';
import { enviar } from '../lib/api.js';
import { manejarFormulario, alternar } from '../lib/formulario.js';
import { sello } from '../ui/sello.js';

const MAX = 800;
const { novios, buzon } = boda;

export default {
  render: () => `
    <section class="buzon" id="buzon">
      <div class="col">
        <div class="cabeza">
          <h2>Buzón para los novios</h2>
          <p>Escríbales unas palabras. Su mensaje queda sellado y ${esc(novios.ella)} y ${esc(novios.el)} lo van a abrir hasta el día de la boda.</p>
        </div>
        <div class="buzon-carta">
          ${sello(novios.iniciales, 'sello', 'olivo')}
          <div id="buzon-hecho" class="hecho" hidden>
            <h3>Mensaje sellado</h3>
            <p>Los novios lo van a leer el ${esc(buzon.abreTexto.replace(/ de \d{4}$/, ''))}. ¡Gracias por tomarse el tiempo!</p>
            <button class="btn" type="button" id="buzon-otro">Escribir otro mensaje</button>
          </div>
          <form id="form-buzon" novalidate>
            <div>
              <label for="b-nombre">Firmado por</label>
              <input type="text" id="b-nombre" name="nombre" maxlength="120" required>
            </div>
            <div>
              <label for="b-mensaje">Su mensaje</label>
              <textarea id="b-mensaje" name="mensaje" maxlength="${MAX}" required
                placeholder="Un deseo, un consejo para el matrimonio, un recuerdo con ellos…"></textarea>
              <p class="contador"><span id="b-cuenta">0</span> / ${MAX}</p>
            </div>
            <button class="btn lleno" type="submit">Sellar mensaje</button>
            <p class="estado" role="status"></p>
          </form>
        </div>
      </div>
    </section>`,

  montar() {
    const form = $('#form-buzon');
    const hecho = $('#buzon-hecho');
    const texto = $('#b-mensaje');
    const cuenta = $('#b-cuenta');
    const elSello = $('#buzon .sello');

    texto.addEventListener('input', () => { cuenta.textContent = texto.value.length; });

    $('#buzon-otro').addEventListener('click', () => {
      form.reset();
      cuenta.textContent = '0';
      alternar(form, hecho, false);
    });

    manejarFormulario(form, {
      enviando: 'Sellando…',
      validar: d => (!d.nombre || !d.mensaje ? 'Escriba su nombre y su mensaje antes de sellarlo.' : null),
      accion: d => enviar('mensaje', d),
      exito: () => {
        alternar(form, hecho, true);
        elSello.classList.remove('sellando');
        void elSello.getBoundingClientRect(); // reinicia la animación
        elSello.classList.add('sellando');
      },
      errorRed: 'No se pudo sellar el mensaje. Revise su conexión e intente de nuevo.'
    });
  }
};
