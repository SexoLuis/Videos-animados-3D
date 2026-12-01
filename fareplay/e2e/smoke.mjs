// End-to-end smoke test on an emulated iPhone.
// Rider and driver run in two tabs of the same browser (real-time sync via localStorage).
// Usage: npm run build && npx vite preview --port 4173 &  then  npm run e2e
import { mkdirSync } from 'node:fs';
import { chromium, devices } from '../scripts/pw.mjs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173';
const OUT = new URL('./screens/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices['iPhone 13'] });
const errors = [];
const watch = (p, name) => {
  p.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  p.on('console', (m) => m.type() === 'error' && errors.push(`${name} console: ${m.text()}`));
  p.on('dialog', (d) => d.accept());
};
const shot = (p, n) => p.screenshot({ path: `${OUT}${n}.png` });
const step = (s) => console.log('✓', s);

const rider = await ctx.newPage();
watch(rider, 'rider');
await rider.goto(BASE);
await rider.getByText('Fair rides.').waitFor();
await shot(rider, '01-welcome');
await rider.getByRole('link', { name: 'Get a ride' }).click();
await rider.getByRole('button', { name: 'Continue' }).click();
await rider.getByRole('alert').waitFor();
step('sign-in validation shows an error');
await rider.getByLabel('Full name').fill('Riley Rider');
await rider.getByLabel('Email').fill('riley@example.com');
await rider.getByRole('button', { name: 'Continue' }).click();
await rider.getByRole('button', { name: 'Where to?' }).waitFor();
await shot(rider, '02-rider-home');
step('rider signed in, home with Where to?');

await rider.getByRole('button', { name: 'Where to?' }).click();
await rider.getByLabel('Where to?').fill('cary');
await shot(rider, '03-search');
await rider.getByRole('button', { name: /Carytown/ }).click();
await rider.getByText('FAREPLAY fee').waitFor();
const total = await rider.locator('.option-price').innerText();
await shot(rider, '04-confirm');
step(`quote shown with $1 fee, total ${total}`);
await rider.getByRole('button', { name: /Request FAREPLAY/ }).click();
await rider.getByText('Finding your driver').waitFor();
await shot(rider, '05-requested');
step('ride requested');

const driver = await ctx.newPage();
watch(driver, 'driver');
await driver.goto(BASE);
await driver.getByRole('link', { name: 'Drive with FAREPLAY' }).click();
await driver.getByLabel('Full name').fill('Dana Driver');
await driver.getByLabel('Email').fill('dana@example.com');
await driver.getByRole('button', { name: 'Continue' }).click();
await driver.getByText('Your vehicle').waitFor();
await shot(driver, '06-driver-onboarding');
for (const [l, v] of [['Make', 'Honda'], ['Model', 'Civic'], ['Color', 'Blue'], ['License plate', 'vfp2026']]) {
  await driver.getByLabel(l).fill(v);
}
await driver.getByRole('button', { name: /Save and continue/ }).click();
await driver.getByRole('button', { name: 'Go online' }).click();
await driver.getByText('You earn').waitFor();
await driver.waitForTimeout(400);
await shot(driver, '07-driver-request');
step('driver online and sees the request in real time');
await driver.getByRole('button', { name: 'Accept' }).click();
await driver.getByText('Ride accepted').waitFor();

await rider.bringToFront();
await rider.getByText('Driver accepted').waitFor();
await rider.getByText('VFP2026').waitFor();
step('rider sees driver + plate after acceptance');

const flow = [
  ['Start driving to pickup', 'Driver on the way'],
  ['Passenger picked up', 'Picked up'],
  ['Start trip', 'On the way to destination'],
];
for (const [action, riderStatus] of flow) {
  await driver.getByRole('button', { name: action }).click();
  await rider.getByRole('heading', { name: riderStatus }).waitFor();
  step(`driver: "${action}" → rider: "${riderStatus}"`);
  if (action === 'Start driving to pickup') { await shot(rider, '08-rider-driver-en-route'); await shot(driver, '09-driver-trip'); }
}
await driver.getByRole('button', { name: 'Complete trip' }).click();
await rider.getByText('Ride completed').waitFor();
await rider.getByRole('button', { name: '$3.00' }).click();
await rider.getByText('Add a tip').waitFor();
await shot(rider, '10-rider-receipt');
step('ride completed, rider tipped $3');
await driver.getByText('Trip complete').waitFor();
await shot(driver, '11-driver-complete');
await driver.getByRole('button', { name: 'Back to driving' }).click();
await driver.getByRole('link', { name: 'Earnings' }).click();
await driver.getByText('Tips').waitFor();
const tipsRow = await driver.locator('.row', { hasText: 'Tips' }).innerText();
if (!tipsRow.includes('$3.00')) throw new Error('Driver did not receive 100% of tip: ' + tipsRow);
await shot(driver, '12-driver-earnings');
step('driver earnings include 100% of tip');

// Second ride with the simulated demo driver (single-device testing).
await rider.getByRole('button', { name: 'Done' }).click();
await rider.getByRole('button', { name: 'Where to?' }).click();
await rider.getByRole('button', { name: /Maymont/ }).click();
await rider.getByRole('button', { name: /Request FAREPLAY/ }).click();
await rider.getByRole('button', { name: 'Use simulated demo driver' }).click();
await rider.getByText('Jordan (demo driver)').waitFor({ timeout: 10000 });
step('simulated driver assigned');
await rider.getByRole('heading', { name: 'Driver on the way' }).waitFor({ timeout: 10000 });
await shot(rider, '13-sim-en-route');
await rider.getByText('Ride completed').waitFor({ timeout: 40000 });
step('simulated ride completed automatically');
await rider.getByRole('button', { name: 'Done' }).click();
await rider.getByRole('link', { name: 'Activity' }).click();
await rider.locator('.list-item').nth(1).waitFor();
const count = await rider.locator('.list-item').count();
if (count !== 2) throw new Error(`expected 2 rides in activity, got ${count}`);
await shot(rider, '14-activity');
await rider.getByRole('link', { name: 'Wallet' }).click();
await shot(rider, '15-wallet');
step('activity history and wallet');

await browser.close();
if (errors.length) {
  console.error('Browser errors:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('\nAll e2e checks passed. Screenshots in e2e/screens/');
