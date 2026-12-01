import { boda } from '../config/boda.js';
import { esc, $ } from '../lib/html.js';
import { leerMensajes } from '../lib/api.js';
import { sello } from '../ui/sello.js';

/** Vista privada de los novios: tupagina.com/?buzon */
export default {
  render: () => `
    <section class="buzon vista-novios">
      <div class="ancho">
        ${sello(boda.novios.iniciales, 'sello-final', 'olivo')}
        <div class="cabeza">
          <h2>Su buzón</h2>
          <p id="novios-intro">Escriban la clave para abrir los mensajes de sus invitados.</p>
        </div>
        <form id="form-clave" class="col angosto" novalidate>
          <div>
            <label for="clave">Clave</label>
            <input type="password" id="clave" autocomplete="off" required>
          </div>
          <button class="btn lleno" type="submit">Abrir buzón</button>
          <p class="estado" role="status"></p>
        </form>
        <div class="mensajes" id="mensajes"></div>
      </div>
    </section>`,

  montar() {
    const form = $('#form-clave');
    const estado = $('.estado', form);
    const contenedor = $('#mensajes');

    const pintar = lista => {
      contenedor.replaceChildren(...lista.map(m => {
        const tarjeta = document.createElement('article');
        tarjeta.className = 'mensaje';
        const texto = Object.assign(document.createElement('p'), { textContent: m.mensaje });
        const firma = Object.assign(document.createElement('p'), { className: 'firma', textContent: m.nombre });
        tarjeta.append(texto, firma);
        return tarjeta;
      }));
      form.hidden = true;
      $('#novios-intro').textContent = lista.length
        ? `${lista.length} ${lista.length === 1 ? 'mensaje' : 'mensajes'} de sus invitados.`
        : 'Todavía no hay mensajes en el buzón.';
    };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      estado.textContent = 'Abriendo…';
      try {
        const r = await leerMensajes($('#clave').value.trim());
        if (r.ok) {
          estado.textContent = '';
          pintar(r.mensajes || []);
          if (r.demo) $('#novios-intro').textContent += ' (Modo demo: mensajes guardados en este navegador.)';
        } else if (r.bloqueado) {
          estado.textContent = `El buzón sigue sellado. Se abre el ${boda.buzon.abreTexto}.`;
        } else {
          estado.textContent = 'La clave no es correcta.';
        }
      } catch {
        estado.textContent = 'No se pudo abrir el buzón. Revisen la conexión.';
      }
    });
  }
};
