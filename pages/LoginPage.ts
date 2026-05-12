import { Page } from '@playwright/test';

/**
 * LoginPage — handles login for the Project Board demo app.
 *
 * Confirmed selectors from live DOM inspection:
 *   - #username              → text input
 *   - #password              → password input
 *   - button[type="submit"]  → "Sign in" button
 *   - h2.font-medium         → sidebar projects (confirms login success)
 */
export class LoginPage {
  constructor(private page: Page) {}

  async login(username: string, password: string): Promise<void> {
    await this.page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
    await this.page.waitForSelector('#username', { state: 'visible' });
    await this.page.fill('#username', username);
    await this.page.fill('#password', password);
    await this.page.click('button[type="submit"]');
    await this.page.waitForSelector('h2.font-medium', { timeout: 15000 });
    console.log('✓ Login successful');
  }
}
