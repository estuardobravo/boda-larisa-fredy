import { boda } from '../config/boda.js';
import { esc } from '../lib/html.js';

/**
 * Comprobante de confirmación ("boleto"): se muestra en pantalla
 * y se puede guardar como imagen para tenerlo en el celular.
 */
const { novios, lugares } = boda;
const textoLugares = p => (p === 1 ? '1 lugar reservado' : `${p} lugares reservados`);

export function boletoHTML({ nombre, pases }) {
  return `
    <div class="boleto" id="boleto">
      <div class="boleto-cabeza">
        <p class="boleto-novios">${esc(novios.ella)} &amp; ${esc(novios.el)}</p>
        <p class="boleto-fecha">Sábado 9 de enero de 2027</p>
      </div>
      <div class="boleto-cuerpo">
        <p class="boleto-sello">Asistencia confirmada</p>
        <p class="boleto-nombre">${esc(nombre)}</p>
        <p class="boleto-pases">${esc(textoLugares(pases))}</p>
        <div class="boleto-lugares">
          ${lugares.map(l => `
            <div>
              <span class="boleto-hora">${esc(l.hora)}</span>
              <span class="boleto-evento">${esc(l.evento)}</span>
              <span class="boleto-lugar">${esc(l.nombre)}</span>
            </div>`).join('')}
        </div>
        <p class="boleto-nota">Código de vestimenta: formal</p>
      </div>
    </div>`;
}

// ---- Imagen del boleto (dibujada en canvas para que se vea igual en cualquier celular) ----
const C = { fondo: '#bec092', papel: '#fcfdea', olivo: '#54582f', oscuro: '#272b00', suave: '#464a20', crema: '#f8fbca', vino: '#561519', linea: '#d3d6a3' };

function partirTexto(ctx, texto, ancho) {
  const palabras = texto.split(' ');
  const lineas = [];
  let actual = '';
  for (const p of palabras) {
    const prueba = actual ? `${actual} ${p}` : p;
    if (ctx.measureText(prueba).width > ancho && actual) {
      lineas.push(actual);
      actual = p;
    } else actual = prueba;
  }
  if (actual) lineas.push(actual);
  return lineas;
}

function rectRedondo(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

async function dibujar({ nombre, pases }) {
  const fuentes = ['96px "Great Vibes"', 'italic 64px "Bodoni Moda"', '500 40px "Bodoni Moda"', '400 34px Jost', '500 34px Jost'];
  await Promise.all(fuentes.map(f => document.fonts.load(f).catch(() => null)));

  const W = 1080, H = 1350;
  const cv = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const ctx = cv.getContext('2d');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = C.fondo;
  ctx.fillRect(0, 0, W, H);

  // Tarjeta
  const x = 70, y = 70, w = W - 140, h = H - 140;
  ctx.save();
  ctx.shadowColor = 'rgba(39,43,0,.35)';
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 20;
  ctx.fillStyle = C.papel;
  rectRedondo(ctx, x, y, w, h, 18);
  ctx.fill();
  ctx.restore();

  // Cabeza verde
  ctx.save();
  rectRedondo(ctx, x, y, w, h, 18);
  ctx.clip();
  ctx.fillStyle = C.olivo;
  ctx.fillRect(x, y, w, 300);
  ctx.restore();
  ctx.fillStyle = C.crema;
  ctx.font = '110px "Great Vibes", cursive';
  ctx.fillText(`${novios.ella} & ${novios.el}`, W / 2, y + 170);
  ctx.font = '400 34px Jost, sans-serif';
  ctx.fillText('Sábado 9 de enero de 2027', W / 2, y + 240);

  // Cuerpo
  let cy = y + 400;
  ctx.fillStyle = C.vino;
  ctx.font = '500 30px Jost, sans-serif';
  ctx.letterSpacing = '8px';
  ctx.fillText('ASISTENCIA CONFIRMADA', W / 2, cy);
  ctx.letterSpacing = '0px';

  cy += 100;
  ctx.font = 'italic 66px "Bodoni Moda", Georgia, serif';
  ctx.fillStyle = C.oscuro;
  for (const linea of partirTexto(ctx, nombre, w - 140)) {
    ctx.fillText(linea, W / 2, cy);
    cy += 80;
  }

  cy += 10;
  const txtPases = textoLugares(pases);
  ctx.font = '500 34px Jost, sans-serif';
  const anchoPill = ctx.measureText(txtPases).width + 80;
  ctx.fillStyle = C.olivo;
  rectRedondo(ctx, W / 2 - anchoPill / 2, cy - 48, anchoPill, 70, 35);
  ctx.fill();
  ctx.fillStyle = C.crema;
  ctx.fillText(txtPases, W / 2, cy);

  // Horarios
  cy += 90;
  for (const l of lugares) {
    ctx.strokeStyle = C.linea;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 90, cy);
    ctx.lineTo(x + w - 90, cy);
    ctx.stroke();
    cy += 70;
    ctx.fillStyle = C.vino;
    ctx.font = '500 44px "Bodoni Moda", Georgia, serif';
    ctx.fillText(`${l.hora}  ·  ${l.evento}`, W / 2, cy);
    cy += 52;
    ctx.fillStyle = C.suave;
    ctx.font = '400 34px Jost, sans-serif';
    ctx.fillText(l.nombre, W / 2, cy);
    cy += 46;
  }

  ctx.fillStyle = C.olivo;
  ctx.font = '400 30px Jost, sans-serif';
  ctx.fillText('Código de vestimenta: formal', W / 2, y + h - 70);

  return new Promise(res => cv.toBlob(res, 'image/png'));
}

/** Genera la imagen y la comparte (celular) o la descarga (compu). */
export async function guardarBoleto(info) {
  const blob = await dibujar(info);
  const archivo = new File([blob], 'confirmacion-boda-larisa-fredy.png', { type: 'image/png' });
  if (navigator.canShare?.({ files: [archivo] })) {
    try {
      await navigator.share({ files: [archivo], title: 'Confirmación · Boda de Larisa & Fredy' });
      return;
    } catch (e) {
      if (e?.name === 'AbortError') return; // la persona cerró el menú de compartir
    }
  }
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: archivo.name });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}
