import { $ } from './html.js';

/** Convierte un formulario en objeto { campo: valor } con los textos ya recortados. */
export function datosDe(form) {
  const datos = {};
  new FormData(form).forEach((v, k) => { datos[k] = String(v).trim(); });
  return datos;
}

/**
 * Maneja el ciclo completo de un formulario: validar, enviar, mostrar estado y error.
 * - validar(datos) devuelve un texto de error o nada.
 * - accion(datos) hace el envío y debe lanzar error si falla.
 * - exito(datos, respuesta) se ejecuta cuando todo salió bien.
 */
export function manejarFormulario(form, { validar, accion, exito, enviando = 'Enviando…', errorRed }) {
  const estado = $('.estado', form);
  const boton = $('button[type=submit]', form);

  const mostrar = (texto, tipo = '') => {
    estado.textContent = texto;
    estado.className = `estado ${tipo}`.trim();
  };

  form.addEventListener('submit', async evento => {
    evento.preventDefault();
    const datos = datosDe(form);
    const error = validar?.(datos);
    if (error) return mostrar(error, 'error');

    boton.disabled = true;
    mostrar(enviando);
    try {
      const respuesta = await accion(datos);
      if (!respuesta?.ok) throw new Error(respuesta?.error || 'sin respuesta');
      mostrar('');
      exito?.(datos, respuesta);
    } catch {
      mostrar(errorRed, 'error');
    } finally {
      boton.disabled = false;
    }
  });
}

/** Alterna entre el formulario y el mensaje de "listo". */
export function alternar(form, hecho, mostrarHecho) {
  form.hidden = mostrarHecho;
  hecho.hidden = !mostrarHecho;
}
