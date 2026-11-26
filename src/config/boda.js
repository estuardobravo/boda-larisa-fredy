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
    // Quien abre el link general (sin ?i=...) solo puede confirmarse a sí mismo.
    // A cada familia se le manda su link personal con sus pases.
    maxAcompanantesGeneral: 0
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
    artista: 'Elvis Presley'
  },

  // Música de fondo: suena bajito cuando el invitado abre el sobre.
  // Poné el archivo en public/musica/cancion.mp3. Si no existe, el botón de música no aparece.
  musica: {
    archivo: './musica/cancion.mp3',
    volumen: 0.25 // de 0 a 1
  },

  // Fotos en public/fotos/ (ya optimizadas). Cada una sale en un lugar distinto de la invitación.
  fotos: {
    portada: { src: './fotos/portada.jpg', alt: 'Larisa y Fredy abrazados frente al arco de flores' },
    propuesta: { src: './fotos/propuesta.jpg', alt: 'Fredy de rodillas pidiéndole matrimonio a Larisa' },
    anillo: { src: './fotos/anillo.jpg', alt: 'La mano de Larisa con el anillo de compromiso' },
    beso: { src: './fotos/beso.jpg', alt: 'Larisa y Fredy a punto de besarse' },
    arco: { src: './fotos/arco.jpg', alt: 'Larisa y Fredy abrazados en el jardín' },
    sonrisa: { src: './fotos/sonrisa.jpg', alt: 'Larisa sonriendo mientras muestra su anillo' },
    final: { src: './fotos/manos.jpg', alt: 'Larisa y Fredy tomados de la mano frente a la mesa decorada' }
  },

  // El gran día: horario y lugar juntos (sin cena, baile ni cierre para no saturar)
  lugares: [
    {
      hora: '4:00 p. m.',
      evento: 'Santa misa',
      nombre: 'Iglesia de Santa Rosalía',
      direccion: 'El Calvario, San Marcos',
      notas: ['Frente a la estatua de Justo Rufino Barrios.', 'Te recomendamos llegar 15 minutos antes.'],
      lat: 14.9643066, lng: -91.7902347,
      placeId: 'ChIJkdy_WUqBjoURKCJVABcILa4'
    },
    {
      hora: '5:30 p. m.',
      evento: 'Recepción',
      nombre: 'Casa del Llano',
      direccion: '6a. calle 15-56, San Marcos',
      notas: ['Salón y jardín de eventos.', 'Hay parqueo en el lugar.'],
      lat: 14.9641354, lng: -91.8051338,
      placeId: 'ChIJi-2uobuBjoURSXiUbsKmQLM'
    }
  ],

  vestimenta: {
    codigo: 'Formal',
    detalle: 'Traje oscuro para ellos. Vestido largo o de cóctel elegante para ellas.',
    nota: 'Te pedimos evitar el blanco, que es para la novia.'
  },

  hoteles: {
    intro: 'Si venís de fuera, estos hoteles quedan en el centro de San Marcos, a pasos de la iglesia y a unos 5 minutos en carro de Casa del Llano.',
    lista: [
      {
        nombre: 'Hotel Villa Astúr',
        direccion: '9a. calle 2-25, San Marcos',
        distancia: 'A media cuadra de la iglesia',
        telefono: '+502 7760 2346',
        lat: 14.9641667, lng: -91.7897222,
        placeId: 'ChIJ_3dP9hyBjoURyQabM8hKfAs'
      },
      {
        nombre: 'Hotel Madelyn',
        direccion: '9a. calle 4-06, San Marcos',
        distancia: 'A dos cuadras de la iglesia',
        telefono: '+502 7760 9776',
        lat: 14.9644763, lng: -91.7919121,
        placeId: 'ChIJsebYWQCBjoURHn7SEWA4Hp0'
      },
      {
        nombre: 'Hotel Pérez',
        direccion: 'San Marcos',
        distancia: '',
        telefono: '',
        mapsUrl: '', // pegar aquí el link de Maps cuando lo tengamos
        pendiente: 'Falta: ubicación del Hotel Pérez'
      }
    ]
  },

  regalos: {
    texto: 'Tu presencia es nuestro mejor regalo. Si además querés tener un detalle con nosotros, tenemos una lista de regalos en Cemaco.',
    tienda: 'Cemaco',
    url: 'https://www.cemaco.com/list/BodaBravoSol%C3%B3rzano09012027',
    lista: 'BodaBravoSolórzano09012027'
  },

  faq: {
    pendiente: 'Respuestas de ejemplo, confirmar con los novios',
    lista: [
      { pregunta: '¿Cuántas personas pueden ir conmigo?', respuesta: 'Tu invitación indica cuántos lugares tenemos reservados para vos y tu familia, contando a los niños. Te pedimos respetar ese número.' },
      { pregunta: '¿Hay parqueo?', respuesta: 'Sí, Casa del Llano tiene parqueo para los invitados.' },
      { pregunta: '¿Hace frío en la noche?', respuesta: 'Sí, en enero las noches en San Marcos son frías. Llevá un saco o abrigo para la recepción.' },
      { pregunta: '¿Hasta cuándo puedo confirmar?', respuesta: 'Hasta el 15 de diciembre de 2026. Después de esa fecha ya no podremos garantizar tu lugar.' },
      { pregunta: '¿Se pueden tomar fotos durante la misa?', respuesta: 'Te pedimos que durante la ceremonia guardes el celular y dejés el trabajo a nuestro fotógrafo.' }
    ]
  },

  calendario: {
    titulo: 'Boda de Larisa & Fredy',
    inicio: '20270109T220000Z', // 4:00 p. m. hora de Guatemala, en UTC
    fin: '20270110T070000Z',
    lugar: 'Iglesia de Santa Rosalía, San Marcos, Guatemala',
    detalles: 'Santa misa 4:00 p. m. en la Iglesia de Santa Rosalía. Recepción 5:30 p. m. en Casa del Llano (6a. calle 15-56, San Marcos). Código de vestimenta: formal.'
  }
};
