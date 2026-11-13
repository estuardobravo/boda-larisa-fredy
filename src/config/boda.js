/**
 * Toda la información de la boda vive aquí.
 * Cuando los novios manden un dato, se cambia en este archivo y listo.
 *
 * Cualquier campo "pendiente" muestra un aviso amarillo ⚠ en la página.
 * Cuando ya tengás el dato real, borrá esa línea (o ponela en '').
 * Para quitar TODOS los avisos de una vez: mostrarPendientes: false
 */
export const boda = {
  mostrarPendientes: true,

  novios: { ella: 'Larisa', el: 'Fredy', iniciales: 'L&F' },
  frase: 'Con la bendición de Dios y de nuestras familias',

  fecha: '2027-01-09T16:00:00-06:00',
  fechaTexto: 'Sábado 9 de enero de 2027',

  rsvp: {
    limite: '2026-12-15T23:59:59-06:00',
    limiteTexto: '15 de diciembre de 2026',
    // Máximo de acompañantes para quien abre el link general (sin ?i=...)
    maxAcompanantesGeneral: 4
  },

  buzon: { abreTexto: '9 de enero de 2027' },

  spotify: {
    // Pegá aquí el link de la playlist (Spotify → Compartir → Copiar enlace)
    playlistUrl: '',
    pendiente: 'Falta: crear la playlist en Spotify'
  },

  hashtag: { texto: '#LarisaYFredy', pendiente: 'Confirmar hashtag' },

  historia: {
    pendiente: 'Falta: historia real de los novios',
    parrafos: [
      'Nos conocimos sin buscarnos, en una de esas tardes que parecían iguales a todas. Una plática que iba a durar cinco minutos se convirtió en horas, y esas horas en años.',
      'Entre risas, viajes cortos y muchos cafés, entendimos que lo que teníamos valía la pena para toda la vida. Un día él se armó de valor, ella dijo que sí, y aquí estamos.',
      'Queremos celebrar este paso con las personas que han sido parte de nuestro camino. Nos encantaría que estés ahí.'
    ]
  },

  cancion: {
    titulo: 'Can’t Help Falling in Love',
    artista: 'Elvis Presley',
    pendiente: 'Confirmar que es esta canción'
  },

  fotos: {
    pendiente: 'Faltan las fotos (de 5 a 15)',
    // Poné las fotos en public/fotos/ y agregalas así:
    // { src: './fotos/1.jpg', alt: 'Larisa y Fredy en Antigua' },
    lista: [],
    espacios: 5 // cuántos cuadros vacíos mostrar mientras no hay fotos
  },

  itinerario: [
    { hora: '4:00', titulo: 'Santa misa', detalle: 'Ceremonia religiosa. Te recomendamos llegar 15 minutos antes.' },
    { hora: '5:30', titulo: 'Recepción', detalle: 'Casa del Llano. Cóctel de bienvenida.' },
    { hora: '7:00', titulo: 'Cena', detalle: 'Brindis y palabras de los novios.', pendiente: 'Hora por confirmar' },
    { hora: '8:00', titulo: 'Primer baile y fiesta', detalle: 'A bailar hasta que el cuerpo aguante.', pendiente: 'Hora por confirmar' },
    { hora: '1:00', titulo: 'Cierre', detalle: 'Despedida de los novios.', pendiente: 'Hora de cierre por confirmar' }
  ],

  lugares: [
    {
      id: 'ceremonia',
      cuando: 'Ceremonia, 4:00 p. m.',
      nombre: 'Parroquia por confirmar',
      direccion: 'Dirección pendiente',
      mapsUrl: '', // pegar aquí el link de Google Maps que manden
      busqueda: 'Parroquia Guatemala',
      notas: [],
      pendiente: 'Falta: lugar de la ceremonia'
    },
    {
      id: 'recepcion',
      cuando: 'Recepción, 5:30 p. m.',
      nombre: 'Casa del Llano',
      direccion: 'Dirección pendiente',
      mapsUrl: '',
      busqueda: 'Casa del Llano Guatemala',
      notas: ['Hay parqueo en el lugar.'],
      pendiente: 'Falta: link de Maps y dirección exacta'
    }
  ],

  vestimenta: {
    codigo: 'Formal',
    detalle: 'Traje oscuro para ellos, vestido largo o de cóctel elegante para ellas.',
    paleta: [
      { nombre: 'Verde olivo', hex: '#4D4A2A' },
      { nombre: 'Burgundy', hex: '#561519' },
      { nombre: 'Crema', hex: '#D3C2AA' }
    ],
    nota: 'Estos son los colores de nuestra boda. Te pedimos evitar el blanco, que es para la novia.',
    pendiente: 'Confirmar qué colores pueden usar o evitar los invitados'
  },

  clima: {
    grados: '22°',
    gradosNota: 'de día, aprox.',
    texto: 'Enero es temporada seca en Guatemala: días soleados y noches frescas que pueden bajar de los 14 °C.',
    consejo: 'Como la fiesta sigue en la noche, llevá un saco, chal o abrigo ligero.',
    pendiente: 'Estimado general, se ajusta cuando tengamos la ubicación'
  },

  hoteles: {
    pendiente: 'Hoteles de ejemplo: se investigan cuando esté la ubicación exacta',
    lista: [
      { nombre: 'Hotel opción 1', distancia: 'A 5 min de Casa del Llano', precio: 'Desde Q 650' },
      { nombre: 'Hotel opción 2', distancia: 'A 10 min de Casa del Llano', precio: 'Desde Q 900' },
      { nombre: 'Hotel opción 3', distancia: 'A 15 min de Casa del Llano', precio: 'Desde Q 450' }
    ]
  },

  regalos: {
    texto: 'Tu presencia es nuestro mejor regalo. Si además querés tener un detalle con nosotros, tenemos una lista de regalos en:',
    tienda: 'Tienda por confirmar',
    numero: 'Número de lista: 00000',
    pendiente: 'Falta: tienda y número de lista'
  },

  faq: {
    pendiente: 'Respuestas de ejemplo, confirmar con los novios',
    lista: [
      { pregunta: '¿Pueden ir niños?', respuesta: 'Queremos que todos disfruten, por eso esta celebración será solo para adultos.' },
      { pregunta: '¿Puedo llevar a alguien más?', respuesta: 'Tu invitación indica cuántos lugares tenemos reservados para vos. Si tenés dudas, escribinos.' },
      { pregunta: '¿Hay parqueo?', respuesta: 'Sí, Casa del Llano tiene parqueo para los invitados.' },
      { pregunta: '¿Hasta cuándo puedo confirmar?', respuesta: 'Hasta el 15 de diciembre de 2026. Después de esa fecha ya no podremos garantizar tu lugar.' },
      { pregunta: '¿Se pueden tomar fotos durante la misa?', respuesta: 'Te pedimos que durante la ceremonia guardes el celular y dejés el trabajo a nuestro fotógrafo.' }
    ]
  },

  calendario: {
    titulo: 'Boda de Larisa & Fredy',
    inicio: '20270109T220000Z', // 4:00 p. m. hora de Guatemala, en UTC
    fin: '20270110T070000Z',
    lugar: 'Casa del Llano, Guatemala',
    detalles: 'Misa 4:00 p. m. Recepción 5:30 p. m. en Casa del Llano. Código de vestimenta: formal.'
  }
};
