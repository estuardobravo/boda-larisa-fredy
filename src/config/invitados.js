/**
 * Invitaciones personalizadas.
 * La clave es lo que va en el link: https://estuardobravo.github.io/boda-larisa-fredy/?i=clave
 *
 * - nombre: cómo aparece en el sobre y en el saludo
 * - pases: cuántas personas pueden ir con esa invitación
 * - lado: de parte de quién es la invitación (sale en el Sheet al confirmar)
 *
 * Usá solo minúsculas, números y guiones en las claves.
 * Si cambiás una clave, el link anterior deja de funcionar.
 */
export const invitados = {
  // ---- De parte de Larisa (20 invitaciones, 39 pases) ----
  'eduardo-solorzano': { nombre: 'Eduardo Solórzano y Anabelly de León', pases: 2, lado: 'Larisa' },
  'rocio-solorzano': { nombre: 'Rocío Solórzano y familia', pases: 3, lado: 'Larisa' },
  'anna-solorzano': { nombre: 'Anna Solórzano y familia', pases: 4, lado: 'Larisa' },
  'sonia-leon': { nombre: 'Sonia de León, Alaide Solórzano y Anaite', pases: 3, lado: 'Larisa' },
  'jorge-solorzano': { nombre: 'Jorge Solórzano', pases: 1, lado: 'Larisa' },
  'estephany-lopez': { nombre: 'Estephany López y familia', pases: 4, lado: 'Larisa' },
  'tatiana-lopez': { nombre: 'Tatiana López y Naty López', pases: 2, lado: 'Larisa' },
  'mirian-leon': { nombre: 'Mirian de León y José de León', pases: 2, lado: 'Larisa' },
  'mario-solorzano': { nombre: 'Mario Solórzano y esposa', pases: 2, lado: 'Larisa' },
  'melisa-solorzano': { nombre: 'Melisa Solórzano', pases: 1, lado: 'Larisa' },
  'danilo-solorzano': { nombre: 'Danilo Solórzano', pases: 1, lado: 'Larisa' },
  'luis-solorzano': { nombre: 'Luis Solórzano y esposa', pases: 2, lado: 'Larisa' },
  'edna-solorzano': { nombre: 'Edna Solórzano y Ángeles Meoño', pases: 2, lado: 'Larisa' },
  'amabelly-solorzano': { nombre: 'Amabelly Solórzano y Andrea Solórzano', pases: 2, lado: 'Larisa' },
  'karen-solorzano': { nombre: 'Karen Solórzano y esposo', pases: 2, lado: 'Larisa' },
  'lucia-rodriguez': { nombre: 'Lucía Rodríguez y Henry Cruz', pases: 2, lado: 'Larisa' },
  'david-arana': { nombre: 'David Arana', pases: 1, lado: 'Larisa' },
  'sergio-gonzalez': { nombre: 'Sergio González', pases: 1, lado: 'Larisa' },
  'cesar-lopez': { nombre: 'César López', pases: 1, lado: 'Larisa' },
  'fernando-solorzano': { nombre: 'Fernando Solórzano', pases: 1, lado: 'Larisa' },

  // ---- De parte de Fredy (39 invitaciones, 99 pases) ----
  'mama-icha': { nombre: 'Osberto Bravo, Alicia Barrios y familia', pases: 5, lado: 'Fredy' },
  'papi-mami': { nombre: 'Fredy Bravo y Silvia Juárez', pases: 2, lado: 'Fredy' },
  'diego-marilyn': { nombre: 'Familia Bravo Reyna', pases: 6, lado: 'Fredy' },
  'angelica-jony': { nombre: 'Angélica Bravo y familia', pases: 3, lado: 'Fredy' },
  'miguel-xiomy': { nombre: 'Miguel Bravo y Xiomara Jerez', pases: 2, lado: 'Fredy' },
  'rosario-denis': { nombre: 'Familia Ortiz Bravo', pases: 5, lado: 'Fredy' },
  'leo-ligia': { nombre: 'Familia Bravo Meléndez', pases: 5, lado: 'Fredy' },
  'aury-juarez': { nombre: 'Aury Juárez', pases: 1, lado: 'Fredy' },
  'hugo-godinez': { nombre: 'Hugo Godínez y Leydi Pérez', pases: 2, lado: 'Fredy' },
  'silvia-godinez': { nombre: 'Silvia Godínez y Renata Ángel', pases: 2, lado: 'Fredy' },
  'leonela-godinez': { nombre: 'Leonela Godínez y Marco Mérida', pases: 2, lado: 'Fredy' },
  'otto-juarez': { nombre: 'Otto Juárez y Aracely Merida de Juárez', pases: 2, lado: 'Fredy' },
  'garcia-juarez': { nombre: 'Familia García Juárez', pases: 3, lado: 'Fredy' },
  'juarez-dominguez': { nombre: 'Familia Domínguez Juárez', pases: 4, lado: 'Fredy' },
  'roberto-juarez': { nombre: 'Roberto Juárez y familia', pases: 3, lado: 'Fredy' },
  'elias-castillo': { nombre: 'Elías Castillo', pases: 1, lado: 'Fredy' },
  'jose-lopez': { nombre: 'José López y acompañante', pases: 2, lado: 'Fredy' },
  'darwin-juarez': { nombre: 'Darwin Juárez', pases: 1, lado: 'Fredy' },
  'alejandro-leon': { nombre: 'Alejandro de León', pases: 1, lado: 'Fredy' },
  'jorge-fuentes': { nombre: 'Jorge Fuentes y Elby Vásquez', pases: 2, lado: 'Fredy' },
  'juarez-ardeano': { nombre: 'Familia Juárez Ardeano', pases: 4, lado: 'Fredy' },
  'lopez-maldonado': { nombre: 'Familia López Maldonado', pases: 3, lado: 'Fredy' },
  'godinez-roblero': { nombre: 'Familia Godínez Roblero', pases: 3, lado: 'Fredy' },
  'galindo-juarez': { nombre: 'Familia Galindo Juárez', pases: 4, lado: 'Fredy' },
  'allan-miranda': { nombre: 'Allan Miranda y esposa', pases: 2, lado: 'Fredy' },
  'darwin-miranda': { nombre: 'Darwin Miranda y familia', pases: 4, lado: 'Fredy' },
  'marco-godinez': { nombre: 'Marco Godínez y esposa', pases: 2, lado: 'Fredy' },
  'dani-escalante': { nombre: 'Dani Escalante', pases: 1, lado: 'Fredy' },
  'jorge-gonzalez': { nombre: 'Jorge González', pases: 1, lado: 'Fredy' },
  'maribel-escobar': { nombre: 'Maribel Escobar', pases: 1, lado: 'Fredy' },
  'douglas-barrios': { nombre: 'Douglas Barrios', pases: 1, lado: 'Fredy' },
  'fredy-vasquez': { nombre: 'Fredy Vásquez y acompañante', pases: 2, lado: 'Fredy' },
  'nando-vasquez': { nombre: 'Nando Vásquez y Julia Juárez', pases: 2, lado: 'Fredy' },
  'ariel-sindy': { nombre: 'Ariel y Sindy Vásquez', pases: 2, lado: 'Fredy' },
  'julio-juarez': { nombre: 'Julio Juárez y Karina López', pases: 2, lado: 'Fredy' },
  'oscar-juarez': { nombre: 'Oscar Juárez y acompañante', pases: 2, lado: 'Fredy' },
  'mercy-juarez': { nombre: 'Mercy Juárez y Lucy Juárez', pases: 4, lado: 'Fredy' },
  'wug-miranda': { nombre: 'Familia Wug Miranda', pases: 3, lado: 'Fredy' },
  'robinson-ramirez': { nombre: 'Robinson Ramírez y Patricia Godínez', pases: 2, lado: 'Fredy' },
};
