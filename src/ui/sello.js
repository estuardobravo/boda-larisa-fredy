import { esc } from '../lib/html.js';

const TONOS = {
  burdeos: { base: '#561519', aro: '#7A2C31', centro: '#3E0D10', letra: '#EADCC4' },
  olivo: { base: '#4D4A2A', aro: '#6E6A43', centro: '#35321B', letra: '#EADCC4' }
};

/** Sello de lacre con las iniciales. Borde irregular para que se vea hecho a mano. */
export function sello(iniciales, clase = 'sello', tono = 'burdeos') {
  const c = TONOS[tono] ?? TONOS.burdeos;
  const puntos = [];
  const N = 46;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const r = 54 + Math.sin(i * 2.7) * 2.6 + Math.cos(i * 1.3) * 1.8;
    puntos.push(`${(60 + Math.cos(a) * r).toFixed(1)},${(60 + Math.sin(a) * r).toFixed(1)}`);
  }
  return `
    <svg class="${clase}" viewBox="0 0 120 120" aria-hidden="true">
      <polygon points="${puntos.join(' ')}" fill="${c.base}"/>
      <circle cx="60" cy="60" r="41" fill="none" stroke="${c.aro}" stroke-width="2"/>
      <circle cx="60" cy="60" r="36" fill="${c.centro}" opacity=".45"/>
      <text x="60" y="71" text-anchor="middle" font-family="'Bodoni Moda',Georgia,serif"
            font-style="italic" font-size="30" fill="${c.letra}">${esc(iniciales)}</text>
    </svg>`;
}
