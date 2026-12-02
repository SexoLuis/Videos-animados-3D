/**
 * E2E Fase 4: deudas, ahorros, tipo de cambio y reportes.
 * Datos DEMO con correos @demo.local contra Supabase LOCAL.
 */
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";

const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const MAILPIT = process.env.MAILPIT_URL ?? "http://127.0.0.1:54324";
const SHOTS = process.env.SHOTS_DIR ?? "";
const PASSWORD = "DemoClave2026";
let failures = 0;
const check = (c, l) => (c ? console.log("  ✓", l) : (failures++, console.log("  ✗", l)));
const seen = (page, text) => page.locator("main").getByText(text).first().waitFor({ timeout: 10000 }).then(() => true).catch(() => false);
const shot = async (page, name) => {
  if (!SHOTS) return;
  await mkdir(SHOTS, { recursive: true });
  await page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true });
};

async function emailLink(to) {
  for (let i = 0; i < 30; i++) {
    const j = await (await fetch(`${MAILPIT}/api/v1/search?query=${encodeURIComponent(`to:"${to}"`)}`)).json();
    if (j.messages?.[0]) {
      const full = await (await fetch(`${MAILPIT}/api/v1/message/${j.messages[0].ID}`)).json();
      return (full.HTML || full.Text).match(/href="([^"]+)"/)[1].replace(/&amp;/g, "&");
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("sin correo");
}

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ ...devices["iPhone 14"] });
  const page = await ctx.newPage();
  const email = `fase4.${Date.now().toString(36)}@demo.local`;

  console.log("1. Preparación: cuenta USD y cuenta MXN");
  await page.goto(`${BASE}/registro`);
  await page.fill("#fullName", "Rosa DEMO");
  await page.fill("#email", email);
  await page.fill("#password", PASSWORD);
  await page.fill("#confirm", PASSWORD);
  await page.click("button[type=submit]");
  await page.getByRole("heading", { name: "Revisa tu correo" }).waitFor();
  await page.goto(await emailLink(email));
  await page.waitForURL(/\/inicio/);
  await page.fill("#acc-name", "Banco DEMO");
  await page.selectOption("#acc-currency", "USD");
  await page.fill("#acc-balance", "1000");
  await page.getByRole("button", { name: "Agregar cuenta" }).click();
  await page.waitForSelector("text=Disponible para gastar");
  await page.goto(`${BASE}/configuracion`);
  await page.getByText("+ Agregar otra cuenta").click();
  await page.fill("#acc-name", "Pesos DEMO");
  await page.selectOption("#acc-currency", "MXN");
  await page.fill("#acc-balance", "5000");
  await page.getByRole("button", { name: "Agregar cuenta" }).click();
  check(await seen(page, "Pesos DEMO"), "cuenta en pesos creada");

  console.log("2. Tipo de cambio");
  await page.goto(`${BASE}/inicio`);
  const auto = await page.getByTestId("combined-total").isVisible().catch(() => false);
  if (!auto) check(await seen(page, "La suma está pendiente"), "sin tipo de cambio: dice pendiente, no inventa");
  else console.log("  · hay tipo de cambio automático disponible");
  await page.goto(`${BASE}/configuracion`);
  await page.fill("#fx-rate", "17.50");
  await page.fill("#fx-note", "Casa de cambio DEMO");
  await page.getByRole("button", { name: "Guardar mi tipo de cambio" }).click();
  check(await seen(page, "Ahora se usa el tuyo"), "tipo de cambio propio guardado");
  check(await seen(page, "Usando:"), "muestra cuál se usa");
  await page.goto(`${BASE}/inicio`);
  const comb = await page.getByTestId("combined-total").innerText().catch(() => "");
  check(comb.includes("1,285.71"), `total junto 1000 USD + 5000 MXN ÷ 17.50 = 1,285.71 USD (vio: ${comb.replace(/\s+/g, " ")})`);
  check(await seen(page, "Ingresado por ti"), "muestra la fuente del tipo de cambio");
  await shot(page, "f4-inicio");

  console.log("3. Deudas");
  await page.goto(`${BASE}/deudas`);
  await page.fill("#d-new-name", "Tarjeta DEMO");
  await page.fill("#d-new-balance", "1000");
  await page.fill("#d-new-apr", "24");
  await page.fill("#d-new-min", "50");
  await page.fill("#d-new-day", "15");
  await page.getByRole("button", { name: "Agregar deuda" }).click();
  check(await seen(page, "Su pago mínimo ya está en tus obligaciones"), "deuda creada con pago mínimo en obligaciones");
  check(await seen(page, "terminas en"), "estima cuándo termina");
  await page.getByRole("button", { name: "Registrar pago" }).click();
  await page.locator("[data-testid=debt-row] input[name=amount]").fill("200");
  await page.getByRole("button", { name: "Guardar pago" }).click();
  check(await seen(page, "Pago de $200.00 USD registrado."), "pago registrado");
  const row = await page.getByTestId("debt-row").innerText();
  check(row.includes("800.00") && row.includes("20%"), "la deuda baja a 800 y va 20% pagada");
  await shot(page, "f4-deudas");
  await page.goto(`${BASE}/obligaciones`);
  check(await seen(page, "Pago Tarjeta DEMO"), "el pago mínimo aparece en obligaciones");
  await page.goto(`${BASE}/movimientos`);
  check(await seen(page, "Pago Tarjeta DEMO"), "el pago aparece en movimientos");

  console.log("4. Ahorros");
  await page.goto(`${BASE}/ahorros`);
  await page.fill("#g-name", "Viaje DEMO");
  await page.fill("#g-target", "1000");
  await page.selectOption("#g-account", { label: "Banco DEMO · USD" });
  await page.getByRole("button", { name: "Crear meta" }).click();
  check(await seen(page, "Meta “Viaje DEMO” creada."), "meta creada");
  await page.getByRole("button", { name: "Apartar dinero" }).click();
  await page.locator("[data-testid=goal-row] input[name=amount]").fill("300");
  await page.getByRole("button", { name: "Apartar", exact: true }).click();
  check(await seen(page, "Apartaste $300.00 USD para tu meta."), "aporte guardado");
  check((await page.getByTestId("goal-row").innerText()).includes("30%"), "meta al 30%");
  await page.getByRole("button", { name: "Apartar dinero" }).click();
  await page.locator("[data-testid=goal-row] input[name=amount]").fill("600");
  await page.getByRole("button", { name: "Apartar", exact: true }).click();
  check(await seen(page, "Puedes usar hasta $500.00 USD"), "no deja apartar más de lo libre (800 − 300 = 500)");
  await shot(page, "f4-ahorros");
  await page.goto(`${BASE}/inicio`);
  const hero = await page.locator("section[aria-label='Resumen en USD']").innerText();
  check(hero.includes("500.00") && hero.includes("800.00"), "Inicio: total 800, disponible 500 (los ahorros no se gastan)");

  console.log("5. Reportes");
  await page.goto(`${BASE}/reportes`);
  check(await seen(page, "Lo que tienes menos lo que debes"), "patrimonio visible");
  check(await seen(page, "Deudas"), "gasto por categoría Deudas");
  check(await seen(page, "Todo junto ≈"), "patrimonio combinado con tipo de cambio");
  await shot(page, "f4-reportes");

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  check(!overflow, "sin desbordamiento horizontal en móvil");
} catch (e) {
  failures++;
  console.error(e);
} finally {
  await browser.close();
}
console.log(failures ? `\n✗ ${failures} fallo(s)` : "\n✓ Fase 4 E2E correcto");
process.exit(failures ? 1 : 0);
