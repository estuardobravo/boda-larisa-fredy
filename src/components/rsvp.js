import { boda } from '../config/boda.js';
import { invitados } from '../config/invitados.js';
import { esc, $ } from '../lib/html.js';
import { enviar } from '../lib/api.js';
import { local } from '../lib/storage.js';
import { manejarFormulario, alternar } from '../lib/formulario.js';

const { rsvp } = boda;

/** Invitado según el link (?i=clave). Si no viene o no existe, es el link general. */
function invitadoDelLink() {
  const clave = new URLSearchParams(location.search).get('i');
  return clave && Object.hasOwn(invitados, clave) ? invitados[clave] : null;
}

const invitado = invitadoDelLink();
// Con link personalizado: pases menos la persona que confirma. Con link general: el máximo configurado.
const maxAcompanantes = invitado ? Math.max(0, invitado.pases - 1) : rsvp.maxAcompanantesGeneral;
const cerrado = () => Date.now() > new Date(rsvp.limite).getTime();

function saludo() {
  if (!invitado) return { titulo: '¡Te esperamos!', detalle: '' };
  const { nombre, pases } = invitado;
  return {
    titulo: `¡Hola, ${nombre}!`,
    detalle: pases === 1 ? 'Tenemos 1 lugar reservado para vos.' : `Tenemos ${pases} lugares reservados para ustedes.`
  };
}

const textoTotal = n =>
  n === 0 ? 'Solo vos.' : `En total van ${n + 1} personas, contándote a vos.`;

function bloqueAcompanantes() {
  if (maxAcompanantes === 0) {
    return `<p class="ayuda">Tu invitación es personal, para 1 persona.</p>`;
  }
  return `
    <div>
      <span class="etiqueta" id="r-acomp-etiqueta">¿Cuántos acompañantes llevás?</span>
      <div class="contador-personas" role="group" aria-labelledby="r-acomp-etiqueta">
        <button type="button" class="paso" data-paso="-1" aria-label="Quitar un acompañante" disabled>−</button>
        <output id="r-acomp-num" aria-live="polite">0</output>
        <button type="button" class="paso" data-paso="1" aria-label="Agregar un acompañante">+</button>
      </div>
      <input type="hidden" name="numAcompanantes" value="0">
      <p class="ayuda" id="r-total">${textoTotal(0)} Podés llevar hasta ${maxAcompanantes} ${maxAcompanantes === 1 ? 'acompañante' : 'acompañantes'}.</p>
    </div>
    <div id="bloque-nombres" hidden>
      <label for="r-acompanantes">Nombres de tus acompañantes</label>
      <input type="text" id="r-acompanantes" name="acompanantes" maxlength="300" placeholder="Separados por coma">
    </div>`;
}

export default {
  render() {
    const { titulo, detalle } = saludo();
    return `
      <section id="confirmar">
        <div class="col">
          <div class="cabeza"><h2>Confirmá tu asistencia</h2></div>
          <p class="saludo">${esc(titulo)}</p>
          <p class="pases">${esc(detalle)}</p>

          <div id="rsvp-cerrado" class="hecho" hidden>
            <p>Las confirmaciones cerraron el ${esc(rsvp.limiteTexto)}. Si necesitás hacer un cambio, escribile directamente a los novios.</p>
          </div>

          <div id="rsvp-hecho" class="hecho" hidden>
            <h3>¡Gracias por confirmar!</h3>
            <p id="rsvp-hecho-texto"></p>
            <button class="btn" type="button" id="rsvp-otra">Enviar otra confirmación</button>
          </div>

          <form id="form-rsvp" novalidate>
            <div>
              <label for="r-nombre">Tu nombre completo</label>
              <input type="text" id="r-nombre" name="nombre" autocomplete="name" maxlength="120" required
                     value="${invitado && !invitado.nombre.startsWith('Familia') ? esc(invitado.nombre) : ''}">
            </div>

            <fieldset class="sin-borde">
              <legend>¿Vas a acompañarnos?</legend>
              <div class="opciones">
                <label><input type="radio" name="asistencia" value="Sí" required><span>Sí, ahí estaré</span></label>
                <label><input type="radio" name="asistencia" value="No"><span>No podré ir</span></label>
              </div>
            </fieldset>

            <div id="bloque-si" class="grupo">
              ${bloqueAcompanantes()}
              <div>
                <label for="r-restricciones">¿Alguna alergia o restricción de comida?</label>
                <input type="text" id="r-restricciones" name="restricciones" maxlength="300"
                       placeholder="Por ejemplo: vegetariano, alergia al maní">
              </div>
            </div>

            <div>
              <label for="r-telefono">Tu WhatsApp</label>
              <input type="tel" id="r-telefono" name="telefono" autocomplete="tel" maxlength="30">
              <p class="ayuda">Opcional. Solo para avisarte si hay algún cambio.</p>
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
    const bloqueSi = $('#bloque-si');

    if (cerrado()) {
      form.hidden = true;
      $('#rsvp-cerrado').hidden = false;
      return;
    }

    // ---- Contador de acompañantes (0 a maxAcompanantes) ----
    const campoNum = form.elements.numAcompanantes;
    const fijarAcompanantes = n => {
      if (!campoNum) return;
      const valor = Math.min(maxAcompanantes, Math.max(0, n));
      campoNum.value = valor;
      $('#r-acomp-num').textContent = valor;
      $('[data-paso="-1"]', form).disabled = valor === 0;
      $('[data-paso="1"]', form).disabled = valor === maxAcompanantes;
      $('#r-total').textContent = `${textoTotal(valor)} Podés llevar hasta ${maxAcompanantes} ${maxAcompanantes === 1 ? 'acompañante' : 'acompañantes'}.`;
      $('#bloque-nombres').hidden = valor === 0;
    };
    form.querySelectorAll('.paso').forEach(b =>
      b.addEventListener('click', () => fijarAcompanantes(Number(campoNum.value) + Number(b.dataset.paso)))
    );

    form.addEventListener('change', e => {
      if (e.target.name === 'asistencia') bloqueSi.hidden = e.target.value === 'No';
    });

    const mostrarHecho = asistencia => {
      $('#rsvp-hecho-texto').textContent = asistencia === 'No'
        ? 'Lamentamos que no puedas acompañarnos. Te vamos a extrañar.'
        : 'Ya te tenemos en la lista. Nos vemos el 9 de enero.';
      alternar(form, hecho, true);
    };

    const anterior = local.get('rsvp-enviado');
    if (anterior) mostrarHecho(anterior);

    $('#rsvp-otra').addEventListener('click', () => {
      form.reset();
      fijarAcompanantes(0);
      bloqueSi.hidden = false;
      alternar(form, hecho, false);
    });

    manejarFormulario(form, {
      validar: d => {
        if (!d.nombre) return 'Escribí tu nombre para confirmar.';
        if (!d.asistencia) return 'Elegí si vas a poder ir.';
      },
      accion: d => {
        const acompanantes = Number(d.numAcompanantes || 0);
        const datos = {
          nombre: d.nombre,
          asistencia: d.asistencia,
          personas: String(d.asistencia === 'No' ? 0 : acompanantes + 1),
          acompanantes: d.asistencia === 'No' || acompanantes === 0 ? '' : d.acompanantes || '',
          restricciones: d.asistencia === 'No' ? '' : d.restricciones || '',
          telefono: d.telefono || '',
          invitacion: invitado ? `${invitado.nombre} (${invitado.pases} pases)` : 'Link general'
        };
        return enviar('rsvp', datos);
      },
      exito: d => {
        local.set('rsvp-enviado', d.asistencia);
        mostrarHecho(d.asistencia);
      },
      errorRed: 'No se pudo enviar. Revisá tu conexión e intentá de nuevo.'
    });
  }
};
