/**
 * E2E Fase 6: privacidad, descargar datos y eliminar cuenta.
 * Datos DEMO con correos @demo.local contra Supabase LOCAL.
 */
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const MAILPIT = process.env.MAILPIT_URL ?? "http://127.0.0.1:54324";
const PASSWORD = "DemoClave2026";
let failures = 0;
const check = (c, l) => (c ? console.log("  ✓", l) : (failures++, console.log("  ✗", l)));
const seen = (page, text) => page.locator("main").getByText(text).first().waitFor({ timeout: 10000 }).then(() => true).catch(() => false);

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
  const ctx = await browser.newContext({ ...devices["iPhone 14"], acceptDownloads: true });
  const page = await ctx.newPage();
  const email = `fase6.${Date.now().toString(36)}@demo.local`;

  console.log("1. Páginas públicas");
  await page.goto(`${BASE}/`);
  await page.getByRole("link", { name: "Privacidad" }).click();
  check(await seen(page, "Qué datos guardamos"), "aviso de privacidad visible sin sesión");
  await page.goto(`${BASE}/terminos`);
  check(await seen(page, "no es asesoría financiera"), "términos visibles sin sesión");
  await page.goto(`${BASE}/registro`);
  check(await page.getByRole("link", { name: "aviso de privacidad" }).isVisible(), "registro enlaza el aviso");

  console.log("2. Registro y datos");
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
  await page.fill("#acc-balance", "123.45");
  await page.getByRole("button", { name: "Agregar cuenta" }).click();
  await page.waitForSelector("text=Disponible para gastar");

  console.log("3. Descargar mis datos");
  await page.goto(`${BASE}/configuracion`);
  const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "Descargar mis datos" }).click()]);
  const json = JSON.parse(await (await import("node:fs/promises")).readFile(await dl.path(), "utf8"));
  check(json.email === email, "el archivo es de este usuario");
  check(json.financial_accounts?.length === 1 && json.financial_accounts[0].opening_balance_minor === 12345, "incluye la cuenta con su saldo exacto");
  check(Array.isArray(json.remittance_quotes) && Array.isArray(json.debts), "incluye todas las secciones");

  console.log("4. Eliminar cuenta");
  await page.getByRole("button", { name: "Eliminar mi cuenta" }).click();
  await page.fill("#del-confirm", "si");
  await page.getByRole("button", { name: "Eliminar todo" }).click();
  check(await seen(page, "Escribe ELIMINAR"), "sin la palabra exacta no borra");
  // React limpia el formulario al terminar la acción; esperar a que lo haga antes de escribir.
  await page.waitForFunction(() => document.querySelector("#del-confirm")?.value === "", null, { timeout: 5000 }).catch(() => {});
  await page.fill("#del-confirm", "ELIMINAR");
  await page.getByRole("button", { name: "Eliminar todo" }).click();
  await page.waitForURL((u) => u.pathname === "/", { timeout: 15000 });
  check(await page.getByText("Tu cuenta y todos tus datos fueron eliminados.").isVisible(), "confirma la eliminación");
  await page.goto(`${BASE}/inicio`);
  check(/\/ingresar/.test(page.url()), "ya no hay sesión");
  await page.fill("#email", email);
  await page.fill("#password", PASSWORD);
  await page.click("button[type=submit]");
  await page.waitForTimeout(2000);
  check(!/\/inicio/.test(page.url()), "no se puede volver a entrar con esa cuenta");
} catch (e) {
  failures++;
  console.error(e);
} finally {
  await browser.close();
}
console.log(failures ? `\n✗ ${failures} fallo(s)` : "\n✓ Fase 6 E2E correcto");
process.exit(failures ? 1 : 0);
