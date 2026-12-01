# QuickHelp — Web (v0.1)

**Good people. Nearby.** Plataforma comunitaria local (Virginia, EE. UU.) para encontrar ayuda, servicios y artículos gratis.

## En vivo

https://quickhelp-va-z6r0.netlify.app (Netlify, proyecto `quickhelp-va-z6r0`). La compilación usa `netlify.toml`;
las variables `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` están configuradas en Netlify
(Netlify no sube el archivo `.env`). Las versiones de prueba (no producción) piden inicio de sesión del equipo.

## Ejecutar

```bash
cd quickhelp
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # versión de producción en dist/
```

Stack: **React 18 + Vite + Tailwind CSS v4 + Supabase** (cuentas, base de datos y fotos), tipografía **Sora** (self-hosted vía `@fontsource/sora`), iconos `lucide-react`.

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

## Backend (Supabase)

Proyecto Supabase **QuickHelp** (región us-east-1). La configuración pública está en `.env`
(`VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`; la clave publicable es pública por diseño,
la seguridad la dan las políticas RLS). **Nunca** pongas la clave `service_role`/secret en el frontend.

Esquema en `supabase/migrations/`:

| Tabla | Qué guarda | Quién puede |
|---|---|---|
| `profiles` | Nombre y ciudad de cada usuario (se crea sola al registrarse) | Todos leen; cada uno edita el suyo |
| `free_items` | Artículos gratis (foto en el bucket `item-photos`) | Todos leen; solo el dueño crea/edita/borra |
| `service_offers` | Servicios ofrecidos por categoría | Todos leen los activos; solo el dueño edita |
| `item_requests` | Pedidos de un artículo (+ mensaje) | Solo quien pide y el dueño del artículo |
| `service_requests` | Pedidos de ayuda a un vecino | Solo quien pide y quien ofrece |

Las fotos se guardan en `item-photos/<id-del-usuario>/...` (máx. 5 MB, JPG/PNG/WebP/HEIC).

**Datos de ejemplo:** mientras no exista ningún artículo o servicio real, la web muestra los ejemplos
de `src/data/` marcados como "Sample" (no se pueden pedir). Al publicarse el primero real, desaparecen.

### Configuración pendiente en el panel de Supabase (Authentication → URL Configuration)

Pon `https://quickhelp-va-z6r0.netlify.app` como **Site URL** y añade
`https://quickhelp-va-z6r0.netlify.app/**` a **Redirect URLs** (y el dominio propio cuando exista). El enlace del correo de confirmación lleva ahí. El correo integrado de Supabase
solo permite unos pocos envíos por hora: antes del lanzamiento conviene configurar un SMTP propio
(Authentication → Emails → SMTP Settings).

## Próximos pasos

- Mensajería entre vecinos (las tablas de pedidos ya existen como punto de partida)
- Panel "Mi actividad": mis artículos, pedidos recibidos, aceptar/rechazar, marcar como entregado
- Distancia real: guardar coordenadas y calcular cercanía
- Notificaciones (correo/push) cuando alguien pide tu artículo
- Recuperar contraseña y editar perfil
- Páginas About / Privacy / Terms (hoy muestran "coming soon")
