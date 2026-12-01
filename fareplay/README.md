# FAREPLAY

**Fair rides. Fair play.** Plataforma de transporte tipo rideshare: el conductor conserva la tarifa completa del viaje y el 100 % de las propinas; FAREPLAY cobra una tarifa fija de **$1 por viaje**.

> Estado: **Etapa 3 (backend real con Supabase)**. Todo lo que no está conectado a un servicio real está marcado en la app con la etiqueta **DEMO**: mapa, GPS, búsqueda de direcciones, pagos, verificación de conductores y despacho. No se realizan viajes ni cobros reales.

## Enlaces

- **App publicada (conectada a Supabase):** https://fareplay-app.netlify.app — Netlify la vuelve a publicar sola con cada cambio en la rama `claude/trusting-tesla-ienksy` (carpeta base `fareplay`).
- **Demo sin conexión (un solo archivo):** `npx vite build --mode artifact && node scripts/make-artifact.mjs <salida.html>`.

Nota: Netlify añade a los sitios nuevos una insignia publicitaria ("Powered by Netlify") abajo a la derecha que puede tapar botones.

## Probarlo

```bash
cd fareplay
npm install
npm run dev          # http://localhost:5173  (accesible desde el teléfono en la misma red Wi-Fi)
```

Abre en el móvil o en el navegador con vista móvil. Para el flujo completo:

1. **Pestaña 1 – pasajero:** "Get a ride" → nombre y email → "Where to?" → elige destino → revisa precio y desglose → "Request".
2. **Pestaña 2 – conductor:** "Drive with FAREPLAY" → datos del vehículo → "Go online" → aparece la solicitud en tiempo real → "Accept" → avanza los estados (rumbo al pasajero, recogido, en curso, completado).
3. El pasajero ve cada cambio al instante, puede dejar propina (100 % al conductor) y ambos ven el historial.

Con un solo dispositivo: en la pantalla de espera pulsa **"Use simulated demo driver"** y el viaje avanza solo.

Instalar como app: en iPhone (Safari) *Compartir → Añadir a pantalla de inicio*; en Android (Chrome) *Instalar app*. Requiere servirse por HTTPS (p. ej. al desplegarla).

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm test` | Pruebas unitarias (precios, ciclo de viaje, reglas) |
| `npm run build` | Compilación de producción en `dist/` (sitio estático) |
| `npm run e2e` | Prueba end-to-end en iPhone emulado (requiere `npx vite preview --port 4173` corriendo) |

## Arquitectura

- **Vite + React + TypeScript**, como **PWA** instalable (manifest + service worker). Sin costos, se despliega como sitio estático.
- **`src/services/rideService.ts`** — única API de datos. Hoy es un *backend de demo local* (localStorage; las pestañas se sincronizan en tiempo real). En la Etapa 3 se sustituye por Supabase (Postgres + Auth + Realtime) manteniendo los mismos métodos.
- **`src/config/pricing.ts`** — único lugar con las reglas de tarifa ($1 de plataforma, tarifas por milla/minuto provisionales).
- **`src/lib/`** — lógica pura y probada: precios, estimación de ruta de demo, máquina de estados del viaje, posición simulada del conductor.
- **`src/components/DemoMap.tsx`** — mapa ilustrativo en SVG de Richmond, VA (no es un mapa real).
- **`src/screens/`** — pantallas de pasajero (`rider/`), conductor (`driver/`) y compartidas.

Estados del viaje: `requested → accepted → driver_en_route → picked_up → in_progress → completed` (o `cancelled`).

## Modo Supabase (Etapa 3)

La app funciona en dos modos, elegidos automáticamente:

- **Demo local** (por defecto): sin backend, datos en el navegador.
- **Supabase**: si `.env.local` define `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (ver `.env.example`). Cuentas reales con email y contraseña, base de datos Postgres y actualizaciones en tiempo real entre dispositivos.

El esquema está en `supabase/migrations/0001_init.sql`:
- El **servidor calcula el precio** (tarifa fija de $1 en `pricing_config`) y aplica la máquina de estados del viaje; la app nunca decide montos ni estados.
- **Row Level Security** en todas las tablas: cada pasajero ve solo sus viajes; un conductor ve sus viajes y, si está en línea, las solicitudes abiertas. Nadie escribe tablas directamente: solo mediante funciones que validan permisos.
- Cuentas suspendidas no pueden operar.

**Proyecto conectado:** `ngznglefvvhyoknauvoc` (región us-east-1, plan gratuito). La URL y la clave pública van en `.env.local` (no se sube al repositorio; ver `.env.example`). La confirmación de email está **desactivada para las pruebas internas**: reactivarla antes del lanzamiento público (Supabase → Authentication → Sign In / Providers → Confirm email).

Prueba de punta a punta contra Supabase real (dos teléfonos, pasajero y conductor):

```bash
npm run build && npx vite preview --port 4173 &
node e2e/supabase.mjs
```

Crea cuentas `fareplay.qa.*@gmail.com` (sin enviar correos); bórralas después desde el editor SQL de Supabase.

Pruebas del esquema en Postgres local (incluye que el precio del servidor y el de la app coincidan al centavo):

```bash
bash supabase/tests/run.sh
```

## Pendiente (siguientes etapas)

- Publicar la app (HTTPS) para instalarla en teléfonos reales.
- Etapa 4: despacho y realtime entre dispositivos distintos.
- Etapa 5: proveedor de mapas/rutas y GPS real (evaluar costos antes).
- Etapa 6: pagos (p. ej. Stripe Connect) — requiere aprobación del fundador.
- Panel administrativo con control de acceso.
- Antes de cualquier viaje real: requisitos TNC de Virginia, seguros, verificación de conductores, soporte e incidentes.
