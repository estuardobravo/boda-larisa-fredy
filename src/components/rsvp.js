import { boda } from '../config/boda.js';
import { esc, $, invitado, clave } from '../lib/html.js';
import { enviar } from '../lib/api.js';
import { local } from '../lib/storage.js';
import { manejarFormulario, alternar } from '../lib/formulario.js';
import { boletoHTML, guardarBoleto } from '../ui/boleto.js';
import { urlGoogleCalendar } from '../ui/calendario.js';

/**
 * Confirmación de asistencia.
 * - La invitación ya trae sus pases: si confirman que sí, van todos los lugares asignados.
 * - Al confirmar que sí, les sale un comprobante tipo boleto que pueden guardar como imagen.
 */
const { rsvp, calendario } = boda;
const pases = invitado?.pases ?? 1;
const nombreInvitacion = () => invitado?.nombre ?? '';
const cerrado = () => Date.now() > new Date(rsvp.limite).getTime();

function saludo() {
  if (!invitado) {
    return { titulo: '¡Lo esperamos!', detalle: 'Si le llegó un link personal, úselo para confirmar a todos los de su invitación.' };
  }
  return {
    titulo: `¡Hola, ${invitado.nombre}!`,
    detalle: pases === 1 ? 'Tenemos 1 lugar reservado para usted.' : `Tenemos ${pases} lugares reservados para ustedes.`
  };
}

export default {
  render() {
    const { titulo, detalle } = saludo();
    return `
      <section id="confirmar" class="papel">
        <div class="col">
          <div class="cabeza"><p class="etiqueta">Confirmación</p><h2>¿Nos acompaña?</h2></div>
          <p class="saludo">${esc(titulo)}</p>
          <p class="pases">${esc(detalle)}</p>

          <div id="rsvp-cerrado" class="hecho" hidden>
            <p>Las confirmaciones cerraron el ${esc(rsvp.limiteTexto)}. Si necesita hacer un cambio, escríbales directamente a los novios.</p>
          </div>

          <div id="rsvp-hecho" class="hecho" hidden>
            <div id="rsvp-resultado"></div>
            <button class="btn" type="button" id="rsvp-otra">Cambiar mi respuesta</button>
          </div>

          <form id="form-rsvp" novalidate>
            <div>
              <label for="r-nombre">Su nombre completo</label>
              <input type="text" id="r-nombre" name="nombre" autocomplete="name" maxlength="120" required
                     value="${invitado?.pases === 1 ? esc(invitado.nombre) : ''}">
            </div>

            <fieldset class="sin-borde">
              <legend>¿Nos va a acompañar?</legend>
              <div class="opciones">
                <label><input type="radio" name="asistencia" value="Sí" required><span>${pases > 1 ? 'Sí, ahí estaremos' : 'Sí, ahí estaré'}</span></label>
                <label><input type="radio" name="asistencia" value="No"><span>No podré ir</span></label>
              </div>
            </fieldset>

            <div id="bloque-si">
              <label for="r-restricciones">¿Alguna alergia o restricción de comida?</label>
              <input type="text" id="r-restricciones" name="restricciones" maxlength="300"
                     placeholder="Por ejemplo: vegetariano, alergia al maní">
            </div>

            <div>
              <label for="r-telefono">Su WhatsApp</label>
              <input type="tel" id="r-telefono" name="telefono" autocomplete="tel" inputmode="tel" maxlength="30">
              <p class="ayuda">Opcional. Solo para avisarle si hay algún cambio.</p>
            </div>

            <button class="btn lleno" type="submit">Confirmar asistencia</button>
            <p class="estado" role="status"></p>
          </form>
          <p class="limite">Fecha límite para confirmar: ${esc(rsvp.limiteTexto)}</p>
        </div>
      </section>`;
  },

  montar() {
    const form = $('#form-rsvp');
    const hecho = $('#rsvp-hecho');
    const resultado = $('#rsvp-resultado');
    const bloqueSi = $('#bloque-si');

    if (cerrado()) {
      form.hidden = true;
      $('#rsvp-cerrado').hidden = false;
      return;
    }

    form.addEventListener('change', e => {
      if (e.target.name === 'asistencia') bloqueSi.hidden = e.target.value === 'No';
    });

    const mostrarHecho = info => {
      if (info.asistencia === 'No') {
        resultado.innerHTML = `
          <h3>Gracias por avisarnos</h3>
          <p>Lamentamos que no pueda acompañarnos. Lo vamos a extrañar.</p>`;
      } else {
        resultado.innerHTML = `
          <h3>¡Gracias por confirmar!</h3>
          <p>Su confirmación ya les llegó a los novios. Este comprobante es para usted: descárguelo y téngalo a mano el día de la boda.</p>
          ${boletoHTML({ nombre: info.nombre, pases: info.pases })}
          <div class="botones centrados">
            <button class="btn lleno" type="button" id="guardar-boleto">Descargar mi comprobante</button>
            <a class="btn" href="${esc(urlGoogleCalendar(calendario))}" target="_blank" rel="noopener">Agregar al calendario</a>
          </div>`;
        $('#guardar-boleto').addEventListener('click', async e => {
          const b = e.currentTarget;
          b.disabled = true;
          b.textContent = 'Preparando imagen…';
          try { await guardarBoleto(info); } finally {
            b.disabled = false;
            b.textContent = 'Descargar mi comprobante';
          }
        });
      }
      alternar(form, hecho, true);
    };

    // Si ya confirmó antes en este celular, le mostramos su comprobante
    const anterior = local.get('rsvp-enviado');
    if (anterior && typeof anterior === 'object' && anterior.clave === (clave || '')) mostrarHecho(anterior);

    $('#rsvp-otra').addEventListener('click', () => {
      form.reset();
      bloqueSi.hidden = false;
      alternar(form, hecho, false);
    });

    manejarFormulario(form, {
      validar: d => {
        if (!d.nombre) return 'Escriba su nombre para confirmar.';
        if (!d.asistencia) return 'Elija si va a poder ir.';
      },
      accion: d =>
        enviar('rsvp', {
          nombre: d.nombre,
          asistencia: d.asistencia,
          personas: String(d.asistencia === 'No' ? 0 : pases),
          acompanantes: '',
          restricciones: d.asistencia === 'No' ? '' : d.restricciones || '',
          telefono: d.telefono || '',
          invitacion: invitado
            ? `${invitado.nombre} (${pases} ${pases === 1 ? 'pase' : 'pases'}) · de parte de ${invitado.lado}`
            : 'Link general'
        }),
      exito: d => {
        const info = {
          clave: clave || '',
          asistencia: d.asistencia,
          nombre: nombreInvitacion() || d.nombre,
          pases
        };
        local.set('rsvp-enviado', info);
        mostrarHecho(info);
      },
      errorRed: 'No se pudo enviar. Revise su conexión e intente de nuevo.'
    });
  }
};
