import { $ } from '../lib/html.js';
import { enviar } from '../lib/api.js';
import { manejarFormulario, alternar } from '../lib/formulario.js';

export default {
  render: () => `
    <section id="canciones" class="papel">
      <div class="col">
        <div class="cabeza">
          <h2>¿Qué quiere bailar?</h2>
          <p class="cabeza-intro">Sugiera una canción y se la pasamos al DJ.</p>
        </div>
        <div id="cancion-hecho" class="hecho" hidden>
          <h3>¡Anotada!</h3>
          <p>Si suena en la fiesta, ya sabe que fue por usted.</p>
          <button class="btn" type="button" id="cancion-otra">Sugerir otra</button>
        </div>
        <form id="form-cancion" novalidate>
          <div>
            <label for="c-cancion">Canción y artista</label>
            <input type="text" id="c-cancion" name="cancion" maxlength="200" required
                   placeholder="Por ejemplo: Vivir mi vida, Marc Anthony">
          </div>
          <div>
            <label for="c-nombre">Su nombre</label>
            <input type="text" id="c-nombre" name="nombre" maxlength="120">
            <p class="ayuda">Opcional.</p>
          </div>
          <button class="btn lleno" type="submit">Enviar canción</button>
          <p class="estado" role="status"></p>
        </form>
      </div>
    </section>`,

  montar() {
    const form = $('#form-cancion');
    const hecho = $('#cancion-hecho');
    $('#cancion-otra').addEventListener('click', () => { form.reset(); alternar(form, hecho, false); });

    manejarFormulario(form, {
      validar: d => (!d.cancion ? 'Escriba la canción que quiere escuchar.' : null),
      accion: d => enviar('cancion', d),
      exito: () => alternar(form, hecho, true),
      errorRed: 'No se pudo enviar. Intente de nuevo.'
    });
  }
};
