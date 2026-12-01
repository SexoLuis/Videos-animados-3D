# QuickHelp — Web (v0.1)

**Good people. Nearby.** Plataforma comunitaria local (Virginia, EE. UU.) para encontrar ayuda, servicios y artículos gratis.

## Ejecutar

```bash
cd quickhelp
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # versión de producción en dist/
```

Stack: **React 18 + Vite + Tailwind CSS v4**, tipografía **Sora** (self-hosted vía `@fontsource/sora`), iconos `lucide-react`.

## Estructura

```
src/
  App.jsx                 Orden de secciones + registro de modales
  index.css               Tokens de marca (colores, fuente, sombras)
  context/AppContext.jsx  Estado global: modales, avisos, búsqueda (aquí irá la sesión del usuario)
  services/api.js         ÚNICA capa de datos. Hoy devuelve datos de ejemplo; mañana, la API real
  data/                   Datos de ejemplo (freeItems.js, services.js) con el formato documentado
  sections/               Una sección por archivo: Hero, Categories, FreeStuff, Services, HowItWorks, PostCTA
  components/
    layout/               Navbar, Footer
    cards/                ItemCard
    modals/               AuthModal, PostModal, ItemModal, ServiceModal
    ui/                   Logo, Button, Modal, Field, SmartImage, StatusBadge, Toast, Icon
  hooks/useReveal.js      Animación sutil al hacer scroll (respeta "reduce motion")
```

## Marca

| Token | Color | Uso |
|---|---|---|
| `navy` | `#0A1F44` | Color principal |
| `lime` | `#B8F36B` | Botones, acentos, iconos |
| `white` | `#FFFFFF` | Fondos |
| `mist` | `#F2F5F7` | Fondos suaves |

El logo (`components/ui/Logo.jsx` y `public/favicon.svg`) es una **versión vectorial provisional**. Al tener el SVG original, reemplazar los `path` de `LogoMark`.

## Próximos pasos (preparado, no implementado)

Todo pasa por `services/api.js`, así que conectar un backend (p. ej. Supabase) no requiere tocar la interfaz:

- Registro / inicio de sesión → `signUp`, `signIn` (formularios ya en `AuthModal`)
- Publicar artículos y servicios + subida de fotos → `createFreeItem`, `createServiceOffer` (`PostModal` ya tiene selector de foto)
- Reclamar artículos → `requestItem`; solicitar ayuda → `requestHelp`
- Ubicación real → `Hero.jsx` (geolocalización del navegador ya funciona; falta geocodificación)
- Perfiles, mensajería, notificaciones → nuevas funciones en `api.js`
- Páginas About / Privacy / Terms → hoy muestran "coming soon" (`Footer.jsx`)

Las fotos de ejemplo vienen de Unsplash; si alguna no carga, se muestra un ícono de respaldo con los colores de la marca.
