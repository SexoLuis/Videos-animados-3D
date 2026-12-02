/**
 * E2E Fase 3: planificar cheque (poco a poco / todo / prioridades) y simulador.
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
const plusDays = (n) => {
  // "Hoy" en America/Chicago (zona por defecto del perfil).
  const t = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date());
  const d = new Date(t + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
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

async function addPlanned(page, path, { name, amount, frequency, start, priority, flexible }) {
  await page.goto(`${BASE}${path}`);
  await page.locator("input[name=name]").first().fill(name);
  await page.locator("input[name=amount]").first().fill(amount);
  await page.locator("select[name=frequency]").first().selectOption(frequency);
  await page.locator("input[name=startOn]").first().fill(start);
  if (priority) await page.locator("select[name=priority]").first().selectOption(priority);
  if (flexible) await page.locator("input[name=isEssential]").first().uncheck();
  await page.locator("form button[type=submit]").filter({ hasText: /Agregar (pago|ingreso)/ }).first().click();
  await seen(page, `“${name}” agregado.`);
}

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ ...devices["iPhone 14"] });
  const page = await ctx.newPage();
  const email = `fase3.${Date.now().toString(36)}@demo.local`;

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
  await addPlanned(page, "/ingresos", { name: "Cheque DEMO", amount: "600", frequency: "cada_2_semanas", start: plusDays(7) });
  await addPlanned(page, "/obligaciones", { name: "Renta DEMO", amount: "800", frequency: "mensual", start: plusDays(20), priority: "alta" });
  await addPlanned(page, "/obligaciones", { name: "Luz DEMO", amount: "90", frequency: "unica", start: plusDays(5) });
  await addPlanned(page, "/obligaciones", { name: "Netflix DEMO", amount: "15.99", frequency: "mensual", start: plusDays(10), priority: "baja", flexible: true });
  check(true, "cuenta, cheque y 3 pagos creados");

  console.log("2. Poco a poco");
  await page.goto(`${BASE}/planificar?modo=progresivo`);
  await page.waitForSelector("[data-plan-line]");
  const order = await page.locator("[data-plan-line]").evaluateAll((els) => els.map((e) => e.getAttribute("data-plan-line")));
  check(JSON.stringify(order) === JSON.stringify(["Renta DEMO", "Luz DEMO", "Netflix DEMO", "Netflix DEMO"]), `orden por prioridad: ${order.join(", ")}`);
  const val = (n, i = 0) => page.locator(`[data-plan-line="${n}"] input`).nth(i).inputValue();
  check((await val("Renta DEMO")) === "400.00", "renta: 800 ÷ 2 cheques = 400.00");
  check((await val("Luz DEMO")) === "90.00", "luz vence antes del próximo cheque: completa 90.00");
  check((await val("Netflix DEMO")) === "8.00", "netflix flexible: 15.99 ÷ 2 = 8.00 (centavo sobrante primero)");
  check((await val("Netflix DEMO", 1)) === "4.00", "netflix de enero: 15.99 ÷ 4 cheques = 4.00");
  check(await seen(page, "498.00"), "te queda libre 498.00");
  await shot(page, "f3-planificar");
  const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  check(sw <= iw, "sin desplazamiento horizontal");
  await page.getByRole("button", { name: "Apartar este plan" }).click();
  check(await seen(page, "apartaste $502.00 USD para 4 pagos"), "plan aplicado");
  await page.goto(`${BASE}/inicio`);
  const hero = await page.locator("section[aria-label='Resumen en USD']").innerText();
  check(hero.includes("498.00") && hero.includes("1,000.00") && hero.includes("502.00"), "disponible 498 · total 1,000 · comprometido 502");

  console.log("3. Todo de una vez con poco dinero");
  await page.goto(`${BASE}/planificar?modo=completo&monto=200`);
  await page.waitForSelector("[data-plan-line]");
  check((await val("Renta DEMO")) === "200.00", "lo poco que hay va a la renta (prioridad alta)");
  check(await seen(page, "No alcanza para todo"), "avisa que no alcanza");
  await page.locator('[data-plan-line="Renta DEMO"] input').fill("999");
  check(await seen(page, "Máximo $400.00 USD"), "no deja apartar más de lo que falta");

  console.log("4. Simulador");
  await page.goto(`${BASE}/simulador?gasto=2000&que=Carro&fecha=${plusDays(3)}`);
  check(await seen(page, "No te alcanza para “Carro”"), "carro de 2,000: no alcanza");
  await shot(page, "f3-simulador-no");
  await page.goto(`${BASE}/simulador?gasto=50&que=Zapatos`);
  check(await seen(page, "Sí te alcanza"), "zapatos de 50: sí alcanza");
  // 1000 − 50 − 90 (luz) − 15.99 + 600 (cheque) − 800 (renta) = 644.01 antes del 2º cheque.
  check(await seen(page, "644.01"), "cálculo exacto del saldo proyectado (644.01)");
  await shot(page, "f3-simulador-si");
  await page.goto(`${BASE}/simulador?ingresos=-50&dias=30`);
  check(await seen(page, "con tus supuestos"), "simula ingresos −50%");
  await ctx.close();
} catch (e) {
  failures++;
  console.error("ERROR:", e.message);
} finally {
  await browser.close();
}
console.log(failures ? `\n✗ ${failures} fallaron` : "\n✓ Fase 3: todas las comprobaciones E2E pasaron");
process.exit(failures ? 1 : 0);
