# Invitación web · Larisa & Fredy

Invitación para la boda de Larisa & Fredy (9 de enero de 2027), con confirmación de asistencia,
buzón de mensajes sellado hasta el día de la boda y sugerencias de canciones para el DJ.

## Tecnologías

- **Vite** para desarrollo local y el build de producción
- **JavaScript (ES Modules)** sin frameworks, organizado por componentes
- **CSS** con variables (design tokens) y soporte para modo oscuro
- **Google Apps Script + Google Sheets** como backend y base de datos
- **GitHub Actions + GitHub Pages** para publicar automáticamente

## Estructura

```
├── index.html                 Punto de entrada
├── src/
│   ├── main.js                Arma la página con los componentes
│   ├── config/
│   │   ├── boda.js            ← TODA la información de la boda
│   │   └── invitados.js       ← Lista de invitados y pases
│   ├── components/            Una sección de la invitación por archivo
│   ├── lib/                   API, formularios, utilidades
│   ├── ui/                    Rama de olivo, sello, cuenta regresiva, calendario
│   └── styles/                CSS separado por área
├── public/fotos/              Fotos de los novios
├── apps-script/Codigo.gs      Backend que se pega en Google Apps Script
└── .github/workflows/         Publicación automática
```

## Correr en tu compu

```bash
npm install
cp .env.example .env    # y pegá la URL de Apps Script
npm run dev
```

## Links útiles

| Qué | Link |
| --- | --- |
| Invitación general | `https://USUARIO.github.io/REPO/` |
| Invitación personalizada | `https://USUARIO.github.io/REPO/?i=familia-lopez` |
| Buzón de los novios | `https://USUARIO.github.io/REPO/?buzon` |

## Cuando lleguen datos nuevos

1. Cambiá el dato en `src/config/boda.js` y borrá su `pendiente`.
2. Hacé commit y push a `main`. GitHub la publica sola en uno o dos minutos.
3. Cuando ya esté todo, poné `mostrarPendientes: false`.
