import { boda } from '../config/boda.js';

/**
 * Música de fondo (una sola para toda la página).
 * - Arranca cuando el invitado toca el sello: los navegadores no dejan sonar audio sin un toque.
 * - El volumen se controla con Web Audio, porque en iPhone audio.volume no se puede cambiar.
 * - Si el archivo no existe o no carga, se esconden los controles y la página sigue normal.
 * - La controlan el sobre, el reproductor de la portada y el botón flotante.
 */
const { archivo, volumen = 0.25 } = boda.musica;

const audio = new Audio();
audio.loop = true;
audio.preload = 'none';

let ctx = null;
let ganancia = null;
let quiereSonar = false;
let fallo = false;
const oyentes = new Set();

const estado = () => ({
  sonando: !audio.paused,
  fallo,
  actual: audio.currentTime || 0,
  duracion: Number.isFinite(audio.duration) ? audio.duration : 0
});
const avisar = () => oyentes.forEach(fn => fn(estado()));

['play', 'pause', 'timeupdate', 'loadedmetadata'].forEach(ev => audio.addEventListener(ev, avisar));
audio.addEventListener('error', () => {
  fallo = true;
  avisar();
});

function prepararVolumen() {
  if (!audio.src) audio.src = archivo;
  if (ctx) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) {
    audio.volume = volumen;
    return;
  }
  ctx = new Ctx();
  ganancia = ctx.createGain();
  ganancia.gain.value = 0;
  ctx.createMediaElementSource(audio).connect(ganancia).connect(ctx.destination);
}

function subir(segundos) {
  if (!ganancia) return;
  const t = ctx.currentTime;
  ganancia.gain.cancelScheduledValues(t);
  ganancia.gain.setValueAtTime(ganancia.gain.value, t);
  ganancia.gain.linearRampToValueAtTime(volumen, t + segundos);
}

async function sonar(segundos = 0.4) {
  if (fallo) return;
  try {
    prepararVolumen();
    await ctx?.resume();
    await audio.play();
    subir(segundos);
    quiereSonar = true;
  } catch {
    avisar();
  }
}

function pausar() {
  quiereSonar = false;
  audio.pause();
}

// Si el invitado cambia de app o de pestaña, la música se pausa y vuelve al regresar
document.addEventListener('visibilitychange', () => {
  if (document.hidden) audio.pause();
  else if (quiereSonar) sonar();
});

export const musica = {
  /** Primer arranque, con el volumen subiendo poco a poco. Llamarlo dentro de un toque. */
  iniciar: () => sonar(3),
  alternar: () => (audio.paused ? sonar() : pausar()),
  /** fn recibe { sonando, fallo, actual, duracion } cada vez que algo cambia */
  alCambiar(fn) {
    oyentes.add(fn);
    fn(estado());
  }
};

export const formatoTiempo = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
