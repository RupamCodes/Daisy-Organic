import { defineConfig, devices } from '@playwright/test';

/**
 * Runs against the Daisy Organic dev server on port 3019.
 * If a server is already listening (the working dev server is kept running),
 * it is reused; otherwise one is started.
 */
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60_000,
  retries: 1,
  use: {
    baseURL: 'http://127.0.0.1:3019',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['iPhone 12'], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: 'pnpm dev -p 3019',
    url: 'http://127.0.0.1:3019',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
