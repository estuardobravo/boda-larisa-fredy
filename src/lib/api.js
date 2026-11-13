import { local } from './storage.js';

/**
 * Conexión con Google Apps Script (el "backend" que escribe en el Google Sheet).
 * La URL viene del archivo .env (VITE_SCRIPT_URL). Sin URL, todo corre en modo demo.
 */
const URL_API = import.meta.env.VITE_SCRIPT_URL || '';
export const modoDemo = !URL_API;

const esperar = ms => new Promise(r => setTimeout(r, ms));

/** Guarda una respuesta. tipo: 'rsvp' | 'mensaje' | 'cancion' */
export async function enviar(tipo, datos) {
  if (modoDemo) {
    const lista = local.get(`demo-${tipo}`) || [];
    lista.push({ fecha: new Date().toISOString(), ...datos });
    local.set(`demo-${tipo}`, lista);
    await esperar(500);
    return { ok: true };
  }
  // Se manda como text/plain para que el navegador no haga preflight (Apps Script no lo soporta)
  const res = await fetch(URL_API, { method: 'POST', body: JSON.stringify({ tipo, datos }) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/** Lee los mensajes del buzón. El servidor solo los entrega con la clave y desde el día de la boda. */
export async function leerMensajes(clave) {
  if (modoDemo) return { ok: true, demo: true, mensajes: local.get('demo-mensaje') || [] };
  const res = await fetch(`${URL_API}?accion=mensajes&clave=${encodeURIComponent(clave)}`);
  return res.json();
}
