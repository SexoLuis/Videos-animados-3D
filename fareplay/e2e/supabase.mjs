// End-to-end test against the REAL Supabase backend.
// Two separate browsers (two phones): a rider and a driver, each with a real account.
// Usage: npm run build (with .env.local) && npx vite preview --port 4173 &  then  node e2e/supabase.mjs
// Test accounts use the domain in E2E_EMAIL_DOMAIN and are listed at the end for cleanup.
import { mkdirSync } from 'node:fs';
import { chromium, devices } from '../scripts/pw.mjs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173';
const DOMAIN = process.env.E2E_EMAIL_DOMAIN ?? 'gmail.com';
const OUT = new URL('./screens-live/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const stamp = Date.now().toString(36);
const riderEmail = `fareplay.qa.rider.${stamp}@${DOMAIN}`;
const driverEmail = `fareplay.qa.driver.${stamp}@${DOMAIN}`;
const PASSWORD = `Qa-${stamp}-Fareplay!`;

const browser = await chromium.launch();
const errors = [];
async function phone(name) {
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  // Netlify injects a promo badge on hosted sites that can cover bottom buttons.
  // Test-only: remove it so clicks reach the app (the published app is unchanged).
  if (process.env.E2E_HIDE_NETLIFY_BADGE) {
    await ctx.addInitScript(() => {
      new MutationObserver(() => document.getElementById('nl-badge-frame')?.remove())
        .observe(document, { childList: true, subtree: true });
    });
  }
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  p.on('console', (m) => m.type() === 'error' && errors.push(`${name} console: ${m.text()}`));
  p.on('dialog', (d) => d.accept());
  p.setDefaultTimeout(20000);
  return p;
}
const shot = (p, n) => p.screenshot({ path: `${OUT}${n}.png` });
const step = (s) => console.log('✓', s);

async function signUp(p, role, name, email) {
  await p.goto(BASE);
  await p.getByRole('link', { name: role === 'rider' ? 'Get a ride' : 'Drive with FAREPLAY' }).click();
  await p.getByLabel('Full name').fill(name);
  await p.getByLabel('Email').fill(email);
  await p.getByLabel('Password').fill(PASSWORD);
  await p.getByRole('button', { name: 'Continue' }).click();
}

try {
  const rider = await phone('rider');
  await signUp(rider, 'rider', 'Riley Rider', riderEmail);
  await rider.getByRole('button', { name: 'Where to?' }).waitFor();
  step('rider account created (real Supabase Auth)');

  const driver = await phone('driver');
  await signUp(driver, 'driver', 'Dana Driver', driverEmail);
  await driver.getByText('Your vehicle').waitFor();
  for (const [l, v] of [['Make', 'Honda'], ['Model', 'Civic'], ['Color', 'Blue'], ['License plate', 'qa2026']]) await driver.getByLabel(l).fill(v);
  await driver.getByRole('button', { name: /Save and continue/ }).click();
  await driver.getByRole('button', { name: 'Go online' }).click();
  await driver.getByRole('button', { name: /online — Go offline/ }).waitFor();
  step('driver onboarded and online (saved in database)');

  await rider.getByRole('button', { name: 'Where to?' }).click();
  await rider.getByRole('button', { name: /Carytown/ }).click();
  const shown = await rider.locator('.option-price').innerText();
  await rider.getByRole('button', { name: /Request FAREPLAY/ }).click();
  await rider.getByText('Finding your driver').waitFor();
  const stored = await rider.locator('.price-tag').innerText();
  if (shown !== stored) throw new Error(`price shown ${shown} != server price ${stored}`);
  step(`ride requested; server price ${stored} equals price shown`);

  await driver.getByText('You earn').waitFor();
  await shot(driver, '01-driver-request');
  step('driver received the request from another device');
  await driver.getByRole('button', { name: 'Accept' }).click();
  await rider.getByText('QA2026').waitFor();
  step('rider sees driver and plate');

  for (const [action, status] of [
    ['Start driving to pickup', 'Driver on the way'],
    ['Passenger picked up', 'Picked up'],
    ['Start trip', 'On the way to destination'],
  ]) {
    await driver.getByRole('button', { name: action }).click();
    await rider.getByRole('heading', { name: status }).waitFor();
    step(`driver "${action}" → rider "${status}"`);
  }
  await shot(rider, '02-rider-in-progress');
  await driver.getByRole('button', { name: 'Complete trip' }).click();
  await rider.getByText('Ride completed').waitFor();
  await rider.getByRole('button', { name: '$3.00' }).click();
  await rider.locator('.row-strong', { hasText: 'Total' }).filter({ hasText: '$' }).waitFor();
  await driver.getByText('Trip complete').waitFor();
  await driver.getByRole('button', { name: 'Back to driving' }).click();
  await driver.getByRole('link', { name: 'Earnings' }).click();
  await driver.locator('.row', { hasText: 'Tips' }).filter({ hasText: '$3.00' }).waitFor();
  await shot(driver, '03-driver-earnings');
  step('completed; $3 tip reached the driver (100%)');

  await rider.getByRole('button', { name: 'Done' }).click();
  await rider.getByRole('button', { name: 'Where to?' }).click();
  await rider.getByRole('button', { name: /Maymont/ }).click();
  await rider.getByRole('button', { name: /Request FAREPLAY/ }).click();
  await rider.getByRole('button', { name: 'Use simulated demo driver' }).click();
  await rider.getByText('Ride completed').waitFor({ timeout: 60000 });
  step('simulated driver ride completed via server');

  // Session survives reload
  await rider.reload();
  await rider.getByText('Ride completed').waitFor();
  await rider.getByRole('button', { name: 'Done' }).click();
  await rider.getByRole('link', { name: 'Activity' }).click();
  await rider.locator('.list-item').nth(1).waitFor();
  await shot(rider, '04-rider-activity');
  step('session persists after reload');
} finally {
  await browser.close();
  console.log(`\nTest accounts: ${riderEmail}, ${driverEmail}`);
}
if (errors.length) {
  console.error('Browser errors:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('All live Supabase e2e checks passed.');
