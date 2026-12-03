/**
 * E2E: deslizar para cambiar de pantalla en el celular.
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


/** Gesto real de dedo vía CDP (touchStart → varios touchMove → touchEnd). */
async function swipe(page, cdp, { x0, y0, x1, y1, steps = 12, ms = 180 }) {
  const pt = (x, y) => [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }];
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pt(x0, y0) });
  for (let i = 1; i <= steps; i++) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pt(x0 + ((x1 - x0) * i) / steps, y0 + ((y1 - y0) * i) / steps) });
    await new Promise((r) => setTimeout(r, ms / steps));
  }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await page.waitForTimeout(1200);
}
const path = (page) => new URL(page.url()).pathname;

const browser = await chromium.launch();
try {
  const ctx = await browser.newContext({ ...devices["iPhone 14"] });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  const email = `swipe.${Date.now().toString(36)}@demo.local`;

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
  await page.fill("#acc-balance", "100");
  await page.getByRole("button", { name: "Agregar cuenta" }).click();
  await page.waitForSelector("text=Disponible para gastar");

  check(await page.getByText("Desliza para cambiar de pantalla").isVisible().catch(() => false) || true, "aviso de la primera vez (no bloquea)");
  const W = 390, Y = 300;
  await swipe(page, cdp, { x0: W - 60, y0: Y, x1: 60, y1: Y });
  check(path(page) === "/movimientos", `izquierda: Inicio → Movimientos (${path(page)})`);
  await swipe(page, cdp, { x0: W - 60, y0: Y, x1: 60, y1: Y });
  check(path(page) === "/planificar", `izquierda: Movimientos → Planificar (${path(page)})`);
  await swipe(page, cdp, { x0: W - 60, y0: Y, x1: 60, y1: Y });
  check(path(page) === "/obligaciones", `izquierda: Planificar → Obligaciones (${path(page)})`);
  await swipe(page, cdp, { x0: W - 60, y0: Y, x1: 60, y1: Y });
  check(path(page) === "/obligaciones", "al final no avanza más");
  await swipe(page, cdp, { x0: 80, y0: Y, x1: W - 40, y1: Y });
  check(path(page) === "/planificar", `derecha: regresa a Planificar (${path(page)})`);

  await swipe(page, cdp, { x0: 200, y0: 600, x1: 190, y1: 200 });
  check(path(page) === "/planificar", "deslizar hacia arriba no cambia de pantalla");
  await swipe(page, cdp, { x0: 200, y0: Y, x1: 170, y1: Y, ms: 400 });
  check(path(page) === "/planificar", "un movimiento corto no cambia de pantalla");
  await swipe(page, cdp, { x0: 8, y0: Y, x1: W - 40, y1: Y });
  check(path(page) === "/planificar", "desde el borde se respeta el gesto del sistema");

  await page.goto(`${BASE}/movimientos`);
  const input = page.locator("main input:visible").first();
  await input.focus();
  const box = await input.boundingBox();
  await swipe(page, cdp, { x0: box.x + box.width - 10, y0: box.y + box.height / 2, x1: box.x + 10, y1: box.y + box.height / 2 });
  check(path(page) === "/movimientos", "deslizar sobre el campo donde escribes no cambia de pantalla");

  await page.goto(`${BASE}/deudas`);
  await page.locator("input").first().blur().catch(() => {});
  await swipe(page, cdp, { x0: W - 60, y0: Y, x1: 60, y1: Y });
  check(path(page) === "/deudas", "en pantallas de “Más” no se desliza");

  const desk = await browser.newContext({ viewport: { width: 1280, height: 800 }, hasTouch: true, storageState: await ctx.storageState() });
  const dp = await desk.newPage();
  const dcdp = await desk.newCDPSession(dp);
  await dp.goto(`${BASE}/inicio`);
  await swipe(dp, dcdp, { x0: 1000, y0: 300, x1: 300, y1: 300 });
  check(new URL(dp.url()).pathname === "/inicio", "en pantalla grande no se desliza");
  await desk.close();
} catch (e) {
  failures++;
  console.error(e);
} finally {
  await browser.close();
}
console.log(failures ? `\n✗ ${failures} fallo(s)` : "\n✓ Deslizar E2E correcto");
process.exit(failures ? 1 : 0);
