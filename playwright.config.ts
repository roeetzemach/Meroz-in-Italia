import { defineConfig } from '@playwright/test';

// BASE_URL set → run against that site (preview or production). Unset → build output on localhost.
const baseURL = process.env.BASE_URL ?? 'http://localhost:3100';

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  retries: process.env.BASE_URL ? 1 : 0,
  reporter: [['list']],
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'mobile-390', use: { browserName: 'chromium', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: 'desktop-1280', use: { browserName: 'chromium', viewport: { width: 1280, height: 800 } } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: 'npx next start -p 3100',
        url: 'http://localhost:3100/he',
        reuseExistingServer: false,
        timeout: 60_000,
        // Valid call-back submissions must not write to the production database during tests.
        env: { CALLBACK_DRY_RUN: '1', AUTH_EMAIL_DRY_RUN: '1', E2E_ERROR_ROUTE: '1' },
      },
});
