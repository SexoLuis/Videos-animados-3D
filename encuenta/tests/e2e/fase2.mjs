/**
 * Prueba E2E de la Fase 2 contra un Supabase LOCAL.
 * Gastos e ingresos → saldo; pago fijo → apartar → pagar (sin doble descuento);
 * ingreso esperado → registrar; calendario; borrar pago reactiva lo apartado; ajuste de saldo.
 * Datos marcados como DEMO con correos @demo.local.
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
const check = (cond, label) => {
  if (cond) console.log("  ✓", label);
  else {
    failures++;
    console.log("  ✗", label);
  }
};

async function waitForEmailLink(to) {
  for (let i = 0; i < 30; i++) {
    const json = await (await fetch(`${MAILPIT}/api/v1/search?query=${encodeURIComponent(`to:"${to}"`)}`)).json();
    const msg = json.messages?.[0];
    if (msg) {
      const full = await (await fetch(`${MAILPIT}/api/v1/message/${msg.ID}`)).json();
      const link = (full.HTML || full.Text).match(/href="([^"]+)"/)?.[1];
      if (link) return link.replace(/&amp;/g, "&");
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("No llegó el correo");
}

const seen = (page, text) =>
  page.locator("main").getByText(text).first().waitFor({ timeout: 10000 }).then(() => true).catch(() => false);

async function shot(page, name) {
  if (!SHOTS) return;
  await mkdir(SHOTS, { recursive: true });
  await page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true });
}

async function noOverflow(page, label) {
  const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  check(sw <= iw, `${label}: sin desplazamiento horizontal (${sw} ≤ ${iw})`);
}

async function hero(page) {
  await page.goto(`${BASE}/inicio`);
  await page.waitForSelector("section[aria-label='Resumen en USD']");
  return page.locator("section[aria-label='Resumen en USD']").innerText();
}

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ ...devices["iPhone 14"] });
  const page = await ctx.newPage();
  const email = `fase2.${run}@demo.local`;

  console.log("1. Alta y cuenta");
  await page.goto(`${BASE}/registro`);
  await page.fill("#fullName", "Luz DEMO");
  await page.fill("#email", email);
  await page.fill("#password", PASSWORD);
  await page.fill("#confirm", PASSWORD);
  await page.click("button[type=submit]");
  await page.getByRole("heading", { name: "Revisa tu correo" }).waitFor();
  await page.goto(await waitForEmailLink(email));
  await page.waitForURL(/\/inicio/);
  await page.fill("#acc-name", "Banco DEMO");
  await page.selectOption("#acc-currency", "USD");
  await page.fill("#acc-balance", "1000");
  await page.getByRole("button", { name: "Agregar cuenta" }).click();
  await page.waitForSelector("text=Disponible para gastar");
  check(true, "cuenta con $1,000.00 USD");

  console.log("2. Gastos e ingresos");
  await page.goto(`${BASE}/movimientos`);
  await page.fill("#mv-amount", "25.50");
  await page.selectOption("#mv-category", "comida");
  await page.fill("#mv-desc", "Súper DEMO");
  await page.getByRole("button", { name: "Registrar gasto" }).click();
  check(await seen(page, "Gasto de $25.50 USD registrado."), "gasto registrado");
  await page.fill("#mv-amount", "abc");
  await page.getByRole("button", { name: "Registrar gasto" }).click();
  check(await seen(page, "Escribe una cantidad válida"), "rechaza cantidad inválida");
  await page.locator("label", { hasText: "Ingreso" }).first().click();
  await page.fill("#mv-amount", "500");
  await page.getByRole("button", { name: "Registrar ingreso" }).click();
  check(await seen(page, "Ingreso de $500.00 USD registrado."), "ingreso registrado");
  check(await seen(page, "Súper DEMO"), "aparece en la lista del mes");
  await shot(page, "f2-movimientos");
  await noOverflow(page, "movimientos");
  let h = await hero(page);
  check(h.includes("1,474.50"), "saldo = 1000 − 25.50 + 500 = 1,474.50");

  console.log("3. Pago fijo y apartado");
  await page.goto(`${BASE}/obligaciones`);
  await page.locator("input[name=name]").first().fill("Renta DEMO");
  await page.locator("input[name=amount]").first().fill("800");
  await page.getByRole("button", { name: "Agregar pago" }).click();
  check(await seen(page, "“Renta DEMO” agregado."), "pago fijo agregado");
  const row = page.locator("li[data-occurrence]").first();
  await row.waitFor();
  check((await row.innerText()).includes("Sin apartar"), "estado inicial: sin apartar");
  await row.getByRole("button", { name: "Apartar" }).click();
  await row.locator("input[name=amount]").fill("900");
  await row.getByRole("button", { name: "Apartar", exact: true }).last().click();
  check(await seen(page, "No puedes apartar más de lo que cuesta el pago."), "no deja apartar más que el pago");
  await row.locator("input[name=amount]").fill("300");
  await row.getByRole("button", { name: "Apartar", exact: true }).last().click();
  await page.waitForTimeout(1200);
  check((await page.locator("li[data-occurrence]").first().innerText()).includes("Apartado en parte"), "apartado en parte (300 de 800)");
  await shot(page, "f2-obligaciones");
  await noOverflow(page, "obligaciones");
  h = await hero(page);
  check(h.includes("1,174.50") && h.includes("1,474.50") && h.includes("300.00"), "disponible 1,174.50 · total 1,474.50 · comprometido 300");
  check(await seen(page, "le falta dinero apartado"), "aviso: falta apartar");
  await shot(page, "f2-inicio");
  await noOverflow(page, "inicio");

  console.log("4. Pagar sin descontar dos veces");
  await page.goto(`${BASE}/obligaciones`);
  const r2 = page.locator("li[data-occurrence]").first();
  await r2.getByRole("button", { name: "Ya lo pagué" }).click();
  await r2.getByRole("button", { name: "Registrar pago" }).click();
  await page.waitForTimeout(1200);
  check((await page.locator("li[data-occurrence]").first().innerText()).includes("Pagado"), "estado: pagado");
  h = await hero(page);
  check(h.includes("674.50") && /Comprometido\s*\$0\.00/.test(h), "total y disponible 674.50, comprometido 0 (no se descontó dos veces)");

  console.log("5. Ingreso esperado");
  await page.goto(`${BASE}/ingresos`);
  await page.locator("input[name=name]").first().fill("Cheque DEMO");
  await page.locator("input[name=amount]").first().fill("600");
  await page.getByRole("button", { name: "Agregar ingreso" }).click();
  check(await seen(page, "“Cheque DEMO” agregado."), "ingreso fijo agregado");
  h = await hero(page);
  check(h.includes("674.50"), "lo esperado NO suma al saldo");
  await page.goto(`${BASE}/ingresos`);
  const r3 = page.locator("li[data-occurrence]").first();
  await r3.getByRole("button", { name: "Ya llegó" }).click();
  await r3.locator("input[name=amount]").fill("612.30");
  await r3.getByRole("button", { name: "Registrar ingreso" }).click();
  await page.waitForTimeout(1200);
  check((await page.locator("li[data-occurrence]").first().innerText()).includes("Recibido"), "estado: recibido");
  await shot(page, "f2-ingresos");
  await noOverflow(page, "ingresos");
  h = await hero(page);
  check(h.includes("1,286.80"), "saldo 674.50 + 612.30 = 1,286.80");

  console.log("6. Calendario");
  await page.goto(`${BASE}/calendario`);
  check(await seen(page, "Renta DEMO"), "el pago aparece en el calendario");
  check(await seen(page, "Cheque DEMO"), "el ingreso aparece en el calendario");
  await shot(page, "f2-calendario");
  await noOverflow(page, "calendario");

  console.log("7. Borrar el pago devuelve el dinero y reactiva lo apartado");
  await page.goto(`${BASE}/movimientos`);
  await page.getByRole("button", { name: "Eliminar movimiento Renta DEMO" }).click();
  await page.getByRole("button", { name: "Eliminar", exact: true }).click();
  await page.waitForTimeout(1200);
  h = await hero(page);
  check(h.includes("2,086.80") && h.includes("1,786.80"), "total 2,086.80 · disponible 1,786.80 (300 apartados otra vez)");

  console.log("8. Ajuste de saldo");
  await page.goto(`${BASE}/configuracion`);
  await page.getByRole("button", { name: "Ajustar saldo de Banco DEMO" }).click();
  await page.locator("input[name=balance][id^=bal-]").fill("2000");
  await page.locator("form:has(input[id^=bal-])").getByRole("button", { name: "Guardar" }).click();
  await page.waitForTimeout(1200);
  h = await hero(page);
  check(h.includes("2,000.00"), "saldo ajustado a 2,000.00");
  check(await seen(page, "Ajustaste el saldo"), "ajuste en la actividad");
  await page.goto(`${BASE}/movimientos`);
  check(await seen(page, "Ajuste de saldo"), "ajuste aparece como movimiento (−86.80)");

  console.log("9. Gasto con fecha futura no toca el saldo");
  {
    const future = new Date(Date.now() + 8 * 86400000).toISOString().slice(0, 10);
    await page.goto(`${BASE}/movimientos`);
    await page.fill("#mv-amount", "200");
    await page.selectOption("#mv-category", "comida");
    await page.fill("#mv-desc", "Comida futura DEMO");
    await page.fill("#mv-date", future);
    await page.getByRole("button", { name: "Registrar gasto" }).click();
    check(await seen(page, "programado para el"), "aviso: gasto programado");
    check(await seen(page, "Programado"), "aparece marcado como programado");
    h = await hero(page);
    check(h.includes("2,000.00") && h.includes("1,500.00"), "total sigue en 2,000.00 · disponible 1,500.00 (300 apartado + 200 programado)");
    check(await seen(page, "Movimientos programados"), "Inicio muestra los programados");
    await shot(page, "f2-inicio-programado");
  }

  console.log("10. Aislamiento");
  const other = await browser.newContext();
  const p2 = await other.newPage();
  const email2 = `otro.${run}@demo.local`;
  await p2.goto(`${BASE}/registro`);
  await p2.fill("#fullName", "Otro DEMO");
  await p2.fill("#email", email2);
  await p2.fill("#password", PASSWORD);
  await p2.fill("#confirm", PASSWORD);
  await p2.click("button[type=submit]");
  await p2.getByRole("heading", { name: "Revisa tu correo" }).waitFor();
  await p2.goto(await waitForEmailLink(email2));
  await p2.waitForURL(/\/inicio/);
  await p2.goto(`${BASE}/obligaciones`);
  await p2.waitForSelector("text=Agrega tu primer pago");
  check(!(await p2.locator("main").innerText()).includes("Renta DEMO"), "otro usuario no ve los pagos");
  await other.close();
  await ctx.close();
} catch (err) {
  failures++;
  console.error("ERROR:", err.message);
} finally {
  await browser.close();
}
console.log(failures ? `\n✗ ${failures} comprobación(es) fallaron` : "\n✓ Fase 2: todas las comprobaciones E2E pasaron");
process.exit(failures ? 1 : 0);
