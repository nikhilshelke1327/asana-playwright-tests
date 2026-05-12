import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  timeout: 60000,
  retries: 1,
  workers: 1,
  reporter: 'html',
  globalSetup: require.resolve('./global-setup'),
  use: {
    baseURL: 'https://animated-gingersnap-8cf7f2.netlify.app',
    storageState: 'auth.json',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    viewport: { width: 1280, height: 720 },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
