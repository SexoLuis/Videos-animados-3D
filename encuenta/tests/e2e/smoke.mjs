/**
 * Prueba de humo E2E de la Fase 1 contra un Supabase LOCAL (npx supabase start).
 * Recorre: registro → confirmación por correo (Mailpit) → panel → cuentas → perfil
 * → aislamiento entre usuarios → recuperación de contraseña → cierre de sesión.
 *
 * Uso:  BASE_URL=http://localhost:3000 MAILPIT_URL=http://127.0.0.1:54324 npm run test:e2e
 * Todos los datos que crea están marcados como DEMO y usan correos @demo.local.
 */
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";

const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const MAILPIT = process.env.MAILPIT_URL ?? "http://127.0.0.1:54324";
const SHOTS = process.env.SHOTS_DIR ?? "";
const run = Date.now().toString(36);
const PASSWORD = "DemoClave2026";

let failures = 0;
function check(cond, label) {
  if (cond) console.log("  ✓", label);
  else {
    failures++;
    console.log("  ✗", label);
  }
}

async function waitForEmailLink(to, subjectHint) {
  for (let i = 0; i < 30; i++) {
    const res = await fetch(`${MAILPIT}/api/v1/search?query=${encodeURIComponent(`to:"${to}"`)}`);
    const json = await res.json();
    const msg = (json.messages ?? []).find((m) => !subjectHint || m.Subject.toLowerCase().includes(subjectHint));
    if (msg) {
      const full = await (await fetch(`${MAILPIT}/api/v1/message/${msg.ID}`)).json();
      const html = full.HTML || full.Text;
      const link = html.match(/href="([^"]+)"/)?.[1] ?? html.match(/https?:\/\/\S+/)?.[0];
      if (link) return link.replace(/&amp;/g, "&");
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`No llegó el correo para ${to}`);
}

/** Espera hasta 10 s a que un texto aparezca dentro del contenido de la página. */
async function seen(page, text) {
  return page
    .locator("body > *:not(#__next-route-announcer__)")
    .getByText(text)
    .first()
    .waitFor({ timeout: 10000 })
    .then(() => true)
    .catch(() => false);
}

async function shot(page, name) {
  if (!SHOTS) return;
  await mkdir(SHOTS, { recursive: true });
  await page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true });
}

async function register(page, name, email) {
  await page.goto(`${BASE}/registro`);
  await page.fill("#fullName", name);
  await page.fill("#email", email);
  await page.fill("#password", PASSWORD);
  await page.fill("#confirm", PASSWORD);
  await page.click("button[type=submit]");
  await page.getByRole("heading", { name: "Revisa tu correo" }).waitFor();
  const link = await waitForEmailLink(email, "confirm");
  await page.goto(link);
  await page.waitForURL(/\/inicio/);
}

async function addAccount(page, name, currency, balance) {
  if (!(await page.locator("#acc-name").isVisible())) await page.getByText("+ Agregar otra cuenta").click();
  await page.fill("#acc-name", name);
  await page.selectOption("#acc-currency", currency);
  await page.fill("#acc-balance", balance);
  await page.getByRole("button", { name: "Agregar cuenta" }).click();
  await seen(page, `Cuenta “${name}” agregada.`);
}

const browser = await chromium.launch();
try {
  const emailA = `ana.${run}@demo.local`;
  const emailB = `beto.${run}@demo.local`;

  console.log("1. Rutas protegidas");
  {
    const page = await browser.newPage();
    await page.goto(`${BASE}/inicio`);
    check(page.url().includes("/ingresar?next=%2Finicio"), "sin sesión, /inicio redirige a /ingresar");
    await page.close();
  }

  console.log("2. Registro con validación");
  const ctxA = await browser.newContext({ ...devices["iPhone 14"] });
  const pageA = await ctxA.newPage();
  {
    await pageA.goto(`${BASE}/registro`);
    await shot(pageA, "movil-registro");
    await pageA.fill("#fullName", "Ana DEMO");
    await pageA.fill("#email", emailA);
    await pageA.fill("#password", "corta");
    await pageA.fill("#confirm", "corta");
    await pageA.click("button[type=submit]");
    check(await seen(pageA, "Usa al menos 10 caracteres."), "rechaza contraseña débil");
    await register(pageA, "Ana DEMO", emailA);
    check(pageA.url().includes("/inicio"), "confirmación por correo inicia sesión y abre /inicio");
    check(await seen(pageA, "¿Dónde está tu dinero hoy?"), "usuario nuevo ve el primer paso");
    await shot(pageA, "movil-inicio-vacio");
  }

  console.log("3. Cuentas y panel");
  {
    await addAccount(pageA, "Banco DEMO", "USD", "1,250.50");
    await pageA.waitForSelector("text=Disponible para gastar");
    const hero = await pageA.locator("section[aria-label='Resumen en USD']").innerText();
    check(hero.includes("1,250.50"), "Disponible = $1,250.50 USD (sin reservas)");
    await pageA.goto(`${BASE}/configuracion`);
    await addAccount(pageA, "Efectivo DEMO", "MXN", "3500");
    await pageA.goto(`${BASE}/configuracion`);
    await pageA.getByText("+ Agregar otra cuenta").click();
    await pageA.fill("#acc-name", "banco demo");
    await pageA.fill("#acc-balance", "10");
    await pageA.getByRole("button", { name: "Agregar cuenta" }).click();
    check(await seen(pageA, "Ya tienes una cuenta con ese nombre."), "rechaza cuenta duplicada");
    await pageA.fill("#acc-name", "Decimales DEMO");
    await pageA.fill("#acc-balance", "10.123");
    await pageA.getByRole("button", { name: "Agregar cuenta" }).click();
    check(await seen(pageA, "Máximo 2 decimales para USD."), "rechaza más de 2 decimales");

    // Ajuste de saldo
    await pageA.getByRole("button", { name: "Ajustar saldo de Banco DEMO" }).click();
    const balInput = pageA.locator("input[name=balance][id^=bal-]");
    await balInput.fill("1000");
    await pageA.locator("form:has(input[id^=bal-])").getByRole("button", { name: "Guardar" }).click();
    await pageA.waitForTimeout(1200);

    await pageA.goto(`${BASE}/inicio`);
    await seen(pageA, "Actividad reciente");
    await pageA.waitForTimeout(900);
    const page = await pageA.locator("main").innerText();
    check(page.includes("1,000.00"), "saldo ajustado a $1,000.00 USD");
    check(page.includes("3,500.00") && page.includes("MXN"), "MXN se muestra por separado");
    check(page.includes("Ajustaste el saldo de “Banco DEMO”"), "el ajuste aparece en la actividad");
    await shot(pageA, "movil-inicio");
  }

  console.log("4. Perfil y tema");
  {
    await pageA.goto(`${BASE}/configuracion`);
    await pageA.selectOption("#theme", "dark");
    await pageA.selectOption("#timezone", "America/Mexico_City");
    await pageA.getByRole("button", { name: "Guardar cambios" }).click();
    check(await seen(pageA, "Perfil actualizado."), "perfil guardado");
    await pageA.goto(`${BASE}/inicio`);
    await seen(pageA, "Actividad reciente");
    await pageA.waitForTimeout(900);
    check((await pageA.locator("html").getAttribute("data-theme")) === "dark", "tema oscuro aplicado desde el perfil");
    await shot(pageA, "movil-inicio-oscuro");
    await pageA.getByRole("button", { name: "Más" }).click();
    await shot(pageA, "movil-menu-mas");
    check(await pageA.locator("#mas-menu").getByRole("link", { name: "Transferencias" }).isVisible(), "menú Más muestra todas las secciones");
  }

  console.log("5. Aislamiento entre usuarios");
  {
    const ctxB = await browser.newContext();
    const pageB = await ctxB.newPage();
    await register(pageB, "Beto DEMO", emailB);
    await seen(pageB, "¿Dónde está tu dinero hoy?");
    const text = await pageB.locator("main").innerText();
    check(!text.includes("Banco DEMO") && text.includes("¿Dónde está tu dinero hoy?"), "B no ve las cuentas de A");
    await ctxB.close();
  }

  console.log("6. Recuperación de contraseña y cierre de sesión");
  {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await page.goto(`${BASE}/recuperar`);
    await page.fill("#email", emailA);
    await page.click("button[type=submit]");
    check(await seen(page, "Si existe una cuenta"), "solicitud de recuperación aceptada");
    const link = await waitForEmailLink(emailA, "reset");
    await page.goto(link);
    await page.waitForURL(/\/restablecer/);
    await page.fill("#password", "OtraClave2027");
    await page.fill("#confirm", "OtraClave2027");
    await page.click("button[type=submit]");
    await page.waitForURL(/\/inicio/);
    check(await seen(page, "Tu contraseña se actualizó"), "contraseña cambiada");
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.getByRole("button", { name: "Cerrar sesión" }).first().click();
    await page.waitForURL(/\/ingresar/);
    check(true, "cierre de sesión");
    await page.goto(`${BASE}/inicio`);
    check(page.url().includes("/ingresar"), "tras cerrar sesión /inicio vuelve a pedir acceso");

    await page.fill("#email", emailA);
    await page.fill("#password", PASSWORD);
    await page.click("button[type=submit]");
    check(await seen(page, "Correo o contraseña incorrectos."), "la contraseña anterior ya no funciona");
    await page.fill("#password", "OtraClave2027");
    await page.click("button[type=submit]");
    await page.waitForURL(/\/inicio/);
    check(page.url().includes("/inicio"), "ingresa con la contraseña nueva y respeta ?next");
    await page.emulateMedia({ colorScheme: "light" });
    await seen(page, "Actividad reciente");
    await page.waitForTimeout(900);
    await shot(page, "escritorio-inicio");
    await page.goto(`${BASE}/configuracion`);
    await seen(page, "Preferencias financieras");
    await shot(page, "escritorio-configuracion");
    await ctx.close();
  }

  console.log("7. Páginas públicas");
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/`);
    await shot(page, "escritorio-landing");
    await page.goto(`${BASE}/ingresar`);
    await shot(page, "escritorio-ingresar");
    const manifest = await (await fetch(`${BASE}/manifest.webmanifest`)).json();
    check(manifest.name === "EnCuenta" && manifest.icons.length === 3, "manifest PWA válido");
    await ctx.close();
  }
  await ctxA.close();
} catch (err) {
  failures++;
  console.error("ERROR:", err.message);
} finally {
  await browser.close();
}

console.log(failures ? `\n✗ ${failures} comprobación(es) fallaron` : "\n✓ Fase 1: todas las comprobaciones E2E pasaron");
process.exit(failures ? 1 : 0);
