import { chromium, FullConfig } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

/**
 * Runs once before all tests.
 * Logs in and saves the session to auth.json so every test
 * starts already authenticated.
 *
 * Confirmed selectors from live DOM inspection:
 *   - #username        → text input
 *   - #password        → password input
 *   - button[type="submit"]  → Sign in button
 *   - h2.font-medium   → sidebar project names (confirms login success)
 */
async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const username = process.env.ASANA_EMAIL!;
  const password = process.env.ASANA_PASSWORD!;

  if (!username || !password) {
    throw new Error('Missing credentials! Check your .env file.');
  }

  console.log('\n🔐 Logging in (global setup)...');

  await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
  await page.waitForSelector('#username', { state: 'visible' });
  await page.fill('#username', username);
  await page.fill('#password', password);
  await page.click('button[type="submit"]');

  // h2.font-medium = sidebar project names — confirms we are logged in
  await page.waitForSelector('h2.font-medium', { timeout: 15000 });

  console.log('✓ Login successful — saving session to auth.json\n');
  await page.context().storageState({ path: 'auth.json' });
  await browser.close();
}

export default globalSetup;
