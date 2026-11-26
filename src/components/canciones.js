import { boda } from '../config/boda.js';
import { esc, falta, $ } from '../lib/html.js';
import { enviar } from '../lib/api.js';
import { manejarFormulario, alternar } from '../lib/formulario.js';

const { spotify } = boda;

/** Saca el ID de un link como https://open.spotify.com/playlist/37i9dQZF1DX...?si=... */
const idPlaylist = url => url.match(/playlist\/([A-Za-z0-9]+)/)?.[1] ?? '';

function playlist() {
  const id = idPlaylist(spotify.playlistUrl);
  if (!id) {
    return `
      <div class="playlist vacia">
        <p class="playlist-titulo">Playlist de la boda</p>
        <p class="suave">Aquí va a aparecer la playlist para que la escuchés y la guardés en tu Spotify.</p>
        ${falta(spotify.pendiente)}
      </div>`;
  }
  return `
    <div class="playlist">
      <iframe title="Playlist de la boda en Spotify" loading="lazy"
        src="https://open.spotify.com/embed/playlist/${esc(id)}?utm_source=generator"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
      <a class="btn lleno" href="https://open.spotify.com/playlist/${esc(id)}" target="_blank" rel="noopener">Guardar en mi Spotify</a>
    </div>`;
}

export default {
  render: () => `
    <section id="canciones" class="papel">
      <div class="col">
        <div class="cabeza">
          <h2>La música</h2>
          <p>Escuchá la playlist de la boda y sugerí lo que querés bailar. Se la pasamos al DJ.</p>
        </div>
        ${playlist()}
        <div id="cancion-hecho" class="hecho" hidden>
          <h3>¡Anotada!</h3>
          <p>Si suena en la fiesta, ya sabés que fue por vos.</p>
          <button class="btn" type="button" id="cancion-otra">Sugerir otra</button>
        </div>
        <form id="form-cancion" novalidate>
          <div>
            <label for="c-cancion">Canción y artista</label>
            <input type="text" id="c-cancion" name="cancion" maxlength="200" required
                   placeholder="Por ejemplo: Vivir mi vida, Marc Anthony">
          </div>
          <div>
            <label for="c-nombre">Tu nombre</label>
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
      validar: d => (!d.cancion ? 'Escribí la canción que querés escuchar.' : null),
      accion: d => enviar('cancion', d),
      exito: () => alternar(form, hecho, true),
      errorRed: 'No se pudo enviar. Intentá de nuevo.'
    });
  }
};
