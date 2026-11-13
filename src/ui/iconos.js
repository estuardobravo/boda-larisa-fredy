/** Íconos de línea propios (24×24), dibujados con el color del texto. */
const trazo = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

export const iconos = {
  confirmar: trazo('<rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M4 9.5h16M8.5 3v4M15.5 3v4"/><path d="m9 14.5 2 2 4-4"/>'),
  lugar: trazo('<path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.8" r="2.3"/>'),
  horario: trazo('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  vestimenta: trazo('<path d="M12 6.5a1.8 1.8 0 1 1 1.8-1.8c0 1.2-1.8 1.4-1.8 2.6"/><path d="M12 7.3 3.5 14.2c-.8.7-.3 1.8.7 1.8h15.6c1 0 1.5-1.1.7-1.8L12 7.3Z"/>'),
  mensaje: trazo('<rect x="3.5" y="6" width="17" height="12.5" rx="1.2"/><path d="m4 7 8 6.3L20 7"/><circle cx="12" cy="15.6" r="1.6"/>'),
  musica: trazo('<path d="M9 18V6.5l10-2V16"/><circle cx="6.8" cy="18" r="2.2"/><circle cx="16.8" cy="16" r="2.2"/><path d="m9 9.5 10-2"/>'),
  regalo: trazo('<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18M12 9v11"/><path d="M12 9c-1.5-3.5-5.5-4-5.5-1.5S10 9 12 9Zm0 0c1.5-3.5 5.5-4 5.5-1.5S14 9 12 9Z"/>'),
  hotel: trazo('<path d="M3.5 18.5V7M3.5 14h17v4.5M20.5 14v-2.5a2.5 2.5 0 0 0-2.5-2.5h-7v5"/><circle cx="7.3" cy="11.3" r="1.6"/>'),
  preguntas: trazo('<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.3 2.4c-.6.2-.9.7-.9 1.3v.5"/><path d="M12 16.6h.01"/>')
};
