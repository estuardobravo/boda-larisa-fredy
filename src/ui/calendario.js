/** Link para agregar el evento a Google Calendar. */
export function urlGoogleCalendar({ titulo, inicio, fin, lugar, detalles }) {
  const p = new URLSearchParams({ action: 'TEMPLATE', text: titulo, dates: `${inicio}/${fin}`, details: detalles, location: lugar });
  return `https://calendar.google.com/calendar/render?${p}`;
}

/** Descarga un archivo .ics (lo abre el calendario de iPhone, Outlook, etc.). */
export function descargarIcs({ titulo, inicio, fin, lugar, detalles }, nombreArchivo = 'boda.ics') {
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Boda//ES', 'BEGIN:VEVENT',
    `UID:${inicio}-${titulo.replace(/\W+/g, '-')}`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, '')}`,
    `DTSTART:${inicio}`, `DTEND:${fin}`,
    `SUMMARY:${titulo}`, `LOCATION:${lugar}`, `DESCRIPTION:${detalles}`,
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');

  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: nombreArchivo });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
