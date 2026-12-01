# FAREPLAY

**Fair rides. Fair play.** Plataforma de transporte tipo rideshare: el conductor conserva la tarifa completa del viaje y el 100 % de las propinas; FAREPLAY cobra una tarifa fija de **$1 por viaje**.

> Estado: **Etapa 1–2 (base + prototipo navegable)**. Todo lo que no está conectado a un servicio real está marcado en la app con la etiqueta **DEMO**: mapa, GPS, búsqueda de direcciones, pagos, verificación de conductores y despacho. No se realizan viajes ni cobros reales.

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

## Pendiente (siguientes etapas)

- Etapa 3: Supabase (cuentas reales, base de datos, reglas de acceso por fila).
- Etapa 4: despacho y realtime entre dispositivos distintos.
- Etapa 5: proveedor de mapas/rutas y GPS real (evaluar costos antes).
- Etapa 6: pagos (p. ej. Stripe Connect) — requiere aprobación del fundador.
- Panel administrativo con control de acceso.
- Antes de cualquier viaje real: requisitos TNC de Virginia, seguros, verificación de conductores, soporte e incidentes.
