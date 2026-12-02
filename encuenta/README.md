# EnCuenta

Plataforma de organización financiera personal: ingresos, obligaciones, reservas, deudas, ahorros
y comparación de envíos de dinero. Español, USD y MXN.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Supabase (Auth + PostgreSQL con RLS) · Vercel · PWA.

## Estado: Fase 1 · Fundación ✅

| Funciona | Detalle |
|---|---|
| Registro, confirmación por correo, inicio y cierre de sesión | Supabase Auth con cookies SSR (`@supabase/ssr`) |
| Recuperación de contraseña | Enlace por correo → `/restablecer` |
| Rutas protegidas | `src/proxy.ts` + verificación en cada página y Server Action (`requireUser`) |
| Perfil | Nombre, país, zona horaria, moneda principal, preferencia de planificación, ventana de próximos pagos, tema |
| Cuentas de dinero | Alta, ajuste de saldo y archivado, por moneda |
| Panel principal | Dinero total / comprometido / disponible por moneda (sin mezclar USD y MXN), cuentas, actividad |
| Bitácora | Cada alta/ajuste/archivo queda registrado por trigger, con saldo anterior |
| Seguridad | RLS en todas las tablas, bitácora de solo lectura, cabeceras de seguridad, validación con zod |
| PWA | Manifest, iconos, service worker que **no** guarda datos financieros |
| Modo claro / oscuro | Automático o elegido en el perfil |

Las secciones de las fases 2–5 existen en la navegación y explican lo que harán; no muestran datos ficticios.

## Puesta en marcha

```bash
cd encuenta
npm install
cp .env.example .env.local   # y rellena los valores
npm run dev
```

### Supabase (producción)

1. Crea un proyecto en https://supabase.com.
2. **SQL:** aplica `supabase/migrations/*.sql` en orden (SQL Editor, o `npx supabase link --project-ref <ref> && npx supabase db push`).
3. **Project Settings → API Keys:** copia la URL y la *publishable key* a `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
   La `service_role`/*secret key* **no** se usa en el frontend ni se guarda en el repositorio.
4. **Authentication → URL Configuration:**
   - *Site URL:* tu dominio (p. ej. `https://encuenta.vercel.app`).
   - *Redirect URLs:* `https://TU-DOMINIO/auth/confirm` y `http://localhost:3000/auth/confirm`.
5. **Authentication → Providers → Email:** activa *Confirm email*. Contraseña mínima 10, requisitos “letters and digits”.
6. **Authentication → SMTP:** configura un SMTP propio antes de lanzar (el de Supabase tiene un límite muy bajo de correos por hora).

### Vercel

Importa el repositorio, define *Root Directory* = `encuenta`, y agrega las tres variables de `.env.example`
(`NEXT_PUBLIC_SITE_URL` = tu dominio de producción).

## Pruebas

```bash
npm run check     # tipos + lint + pruebas unitarias (dinero y cálculos)
npm run test:db   # migraciones + RLS en un PostgreSQL efímero local
# E2E completo contra Supabase local (requiere Docker):
npx supabase start
npm run build && npm start &
npm run test:e2e
```

## Decisiones clave

- **Dinero en enteros:** columnas `*_minor bigint` (centavos). En TypeScript, `src/lib/money` convierte texto a centavos sin floats,
  reparte sin perder centavos (`splitEvenly`) y lanza error si se mezclan monedas.
- **Reserva ≠ gasto:** `src/lib/finance/snapshot.ts` — una reserva reduce lo *disponible* pero no el *total*; cada reserva se cuenta una vez.
- **Multimoneda:** cada registro conserva su moneda; nunca se suman USD y MXN sin tipo de cambio con fuente y fecha (Fase 4).
- **Idiomas:** textos en `src/i18n`; las monedas se agregan en `public.currencies` + `src/lib/money/currencies.ts`.

## Estructura

```
src/
  app/(auth)/        ingresar, registro, recuperar + Server Actions de auth
  app/(app)/         secciones privadas (inicio, configuración, …)
  app/auth/confirm/  destino de los enlaces de correo
  lib/money/         aritmética monetaria exacta
  lib/finance/       cálculos financieros deterministas
  lib/supabase/      clientes SSR y refresco de sesión
  proxy.ts           protección de rutas
supabase/migrations/ esquema, RLS y triggers
supabase/tests/      pruebas SQL de aislamiento
tests/               unitarias (vitest) y E2E (Playwright)
```
