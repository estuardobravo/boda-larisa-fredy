/** localStorage con try/catch: en modo incógnito o con el almacenamiento bloqueado no truena. */
export const local = {
  get(clave) {
    try { return JSON.parse(localStorage.getItem(clave) ?? 'null'); } catch { return null; }
  },
  set(clave, valor) {
    try { localStorage.setItem(clave, JSON.stringify(valor)); } catch { /* sin almacenamiento */ }
  }
};
