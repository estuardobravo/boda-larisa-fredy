import { boda } from '../config/boda.js';
import { seccion } from '../lib/html.js';
import { iconos } from '../ui/iconos.js';

/** Calendario del mes de la boda con un corazón en el día. */
const fecha = new Date(boda.fecha);
const anio = fecha.getFullYear();
const mes = fecha.getMonth();
const dia = fecha.getDate();
const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

function calendario() {
  const primero = (new Date(anio, mes, 1).getDay() + 6) % 7; // lunes = 0
  const total = new Date(anio, mes + 1, 0).getDate();
  const celdas = [
    ...DIAS.map(d => `<span class="cal-dia-semana" aria-hidden="true">${d}</span>`),
    ...Array.from({ length: primero }, () => '<span></span>'),
    ...Array.from({ length: total }, (_, i) => {
      const n = i + 1;
      return n === dia
        ? `<span class="cal-boda" aria-label="${n}, día de la boda">${iconos.corazon}<b>${n}</b></span>`
        : `<span>${n}</span>`;
    })
  ];
  return `<div class="calendario" role="img" aria-label="Calendario de enero de ${anio}, con el sábado ${dia} marcado">${celdas.join('')}</div>`;
}

export default {
  render: () =>
    seccion({
      id: 'gran-dia',
      clase: 'banda',
      etiqueta: 'El gran día',
      titulo: `Enero ${anio}`,
      contenido: calendario()
    })
};
