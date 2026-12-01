// Renders public/icon.svg to the PNG sizes the PWA manifest needs.
// Usage: node scripts/make-icons.mjs   (uses the pre-installed Playwright Chromium)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from './pw.mjs';

const pub = fileURLToPath(new URL('../public/', import.meta.url));
const svg = readFileSync(pub + 'icon.svg', 'utf8');
const browser = await chromium.launch();
for (const size of [192, 512]) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<html><body style="margin:0;background:#101827">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
  await page.screenshot({ path: `${pub}icon-${size}.png`, omitBackground: false });
  await page.close();
}
await browser.close();
console.log('icons written');
