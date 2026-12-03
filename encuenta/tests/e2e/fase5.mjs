/**
 * E2E Fase 5: comparador de envíos.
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


async function addQuote(page, provider, pay, receive, fee) {
  await page.fill("#q-provider", provider);
  await page.fill("#q-pay", pay);
  await page.fill("#q-receive", receive);
  if (fee) await page.fill("#q-fee", fee);
  await page.getByRole("button", { name: "Guardar cotización" }).click();
  return seen(page, `Cotización de ${provider} guardada.`);
}

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ ...devices["iPhone 14"] });
  const page = await ctx.newPage();
  const email = `fase5.${Date.now().toString(36)}@demo.local`;

  console.log("1. Preparación");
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
  await page.fill("#fx-rate", "17.50");
  await page.getByRole("button", { name: "Guardar mi tipo de cambio" }).click();
  await seen(page, "Ahora se usa el tuyo");

  console.log("2. Sin acceso autorizado no hay precios");
  await page.goto(`${BASE}/transferencias`);
  check(await seen(page, "Pendiente de integración"), "servicios sin integración marcados como pendientes");
  check((await page.getByTestId("quote-row").count()) === 0, "no aparece ninguna cifra inventada");

  console.log("3. Cotizaciones copiadas por el usuario");
  check(await addQuote(page, "Servicio A DEMO", "504.99", "8600", "4.99"), "cotización A guardada");
  check(await addQuote(page, "Servicio B DEMO", "500", "8700"), "cotización B guardada");
  const rows = page.getByTestId("quote-row");
  const first = await rows.nth(0).innerText();
  check(first.includes("Servicio B DEMO") && first.includes("Más pesos por dólar"), "la de más pesos por dólar va primero");
  check(first.includes("17.4") && first.includes("50.00") && first.includes("0.57%"), `B: 1 USD → 17.40 MXN, cuesta 50 MXN (0.57%) (vio: ${first.replace(/\s+/g, " ").slice(0, 200)})`);
  const second = await rows.nth(1).innerText();
  check(second.includes("2.69%"), "A: costo 2.69% (comisión + tipo de cambio)");
  check(await seen(page, "cotiza el mismo monto"), "avisa que los montos son distintos");
  const ticker = await page.locator("section[aria-label='Tipo de cambio del dólar']").innerText();
  if (process.env.EXPECT_LIVE) check(ticker.includes("EN VIVO") && /\d{2}\.\d{4}/.test(ticker), "dólar en vivo con número y hora");
  if (ticker.includes("vs. día anterior")) check(/[+−]\d\.\d{4}/.test(ticker) && ticker.includes("Fuente:"), "dólar hoy: cambio con signo y fuente");
  else check(ticker.includes("pendiente"), "sin fuente: historial pendiente, sin números");
  await shot(page, "f5-transferencias");

  console.log("4. Ya lo envié");
  await rows.nth(0).getByRole("button", { name: "Ya lo envié" }).click();
  await page.getByRole("button", { name: "Registrar gasto" }).click();
  check(await seen(page, "Registrado: envío de $500.00 USD por Servicio B DEMO."), "gasto registrado");
  await page.goto(`${BASE}/inicio`);
  const hero = await page.locator("section[aria-label='Resumen en USD']").innerText();
  check(hero.includes("500.00"), "el saldo baja a 500");

  console.log("5. Validación");
  await page.goto(`${BASE}/transferencias`);
  await page.fill("#q-provider", "X");
  await page.fill("#q-pay", "10");
  await page.fill("#q-receive", "100");
  await page.fill("#q-fee", "10");
  await page.getByRole("button", { name: "Guardar cotización" }).click();
  check(await seen(page, "La comisión debe ser menor"), "rechaza comisión igual al total");

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  check(!overflow, "sin desbordamiento horizontal en móvil");
} catch (e) {
  failures++;
  console.error(e);
} finally {
  await browser.close();
}
console.log(failures ? `\n✗ ${failures} fallo(s)` : "\n✓ Fase 5 E2E correcto");
process.exit(failures ? 1 : 0);
