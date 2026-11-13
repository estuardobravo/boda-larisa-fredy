/**
 * Backend de la invitación de Larisa & Fredy.
 * Guarda confirmaciones, mensajes del buzón y canciones en este Google Sheet.
 * El buzón solo se puede leer con la clave y a partir del día de la boda.
 */

// ==== Configuración ====
const CLAVE_NOVIOS = 'cambiar-esta-clave';                 // cambiala y dásela solo a los novios
const ABRE_BUZON = new Date('2027-01-09T00:00:00-06:00');  // desde cuándo se pueden leer los mensajes

const HOJAS = {
  rsvp:    { nombre: 'Confirmaciones', columnas: ['nombre', 'asistencia', 'personas', 'acompanantes', 'restricciones', 'telefono', 'invitacion'] },
  mensaje: { nombre: 'Buzón',          columnas: ['nombre', 'mensaje'] },
  cancion: { nombre: 'Canciones',      columnas: ['cancion', 'nombre'] }
};

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const cfg = HOJAS[d.tipo];
    if (!cfg) return json({ ok: false, error: 'tipo' });
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sh = hoja(cfg);
      const datos = d.datos || {};
      sh.appendRow([new Date()].concat(cfg.columnas.map(c => limpiar(datos[c]))));
    } finally {
      lock.releaseLock();
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.accion !== 'mensajes') return json({ ok: true });
  if (p.clave !== CLAVE_NOVIOS) return json({ ok: false, error: 'clave' });
  if (new Date() < ABRE_BUZON) return json({ ok: false, bloqueado: true, abre: ABRE_BUZON.toISOString() });
  const filas = hoja(HOJAS.mensaje).getDataRange().getValues().slice(1);
  return json({ ok: true, mensajes: filas.map(r => ({ fecha: r[0], nombre: r[1], mensaje: r[2] })) });
}

function hoja(cfg) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(cfg.nombre);
  if (!sh) {
    sh = ss.insertSheet(cfg.nombre);
    sh.appendRow(['fecha'].concat(cfg.columnas));
    sh.setFrozenRows(1);
  }
  return sh;
}

// Recorta textos largos y evita que alguien meta fórmulas en el Sheet
function limpiar(v) {
  let s = v == null ? '' : String(v).slice(0, 1500);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
