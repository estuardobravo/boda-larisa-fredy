const UNIDADES = [
  ['d', 864e5],
  ['h', 36e5],
  ['m', 6e4],
  ['s', 1e3]
];

/** Actualiza cada segundo los <b data-u="d|h|m|s"> dentro del contenedor. */
export function iniciarCuenta(contenedor, fechaISO) {
  const fin = new Date(fechaISO).getTime();
  const nodos = Object.fromEntries([...contenedor.querySelectorAll('[data-u]')].map(n => [n.dataset.u, n]));

  const tick = () => {
    let restante = Math.max(0, fin - Date.now());
    for (const [u, ms] of UNIDADES) {
      const valor = Math.floor(restante / ms);
      restante -= valor * ms;
      if (nodos[u].textContent !== String(valor)) nodos[u].textContent = valor;
    }
  };
  tick();
  return setInterval(tick, 1000);
}
