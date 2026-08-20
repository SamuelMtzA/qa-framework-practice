import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  // The UI and accessibility projects exercise a shared public demo instance.
  // A single retry absorbs brief network/server interruptions in CI while still
  // reporting a persistent failure.
  retries: process.env.CI ? 1 : 0,
  workers: 3,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
    ignoreHTTPSErrors: true,
  },

  timeout: 60000,

  projects: [
    {
      name: 'ui',
      // Do not send several concurrent login requests to the public demo.
      fullyParallel: false,
      use: {
        browserName: 'chromium',
        baseURL: 'https://opensource-demo.orangehrmlive.com',
      },
      testMatch: /ui\.spec\.ts/,
    },
    {
      name: 'api',
      use: {
        baseURL: 'https://jsonplaceholder.typicode.com',
      },
      testMatch: /api\.spec\.ts/,
    },
    {
      name: 'a11y',
      // These tests log in to the same public demo instance as the UI tests.
      fullyParallel: false,
      use: {
        browserName: 'chromium',
        baseURL: 'https://opensource-demo.orangehrmlive.com',
      },
      testMatch: /accessibility\.spec\.ts/,
    },
    {
      name: 'cms',
      use: {
        browserName: 'chromium',
        baseURL: 'https://demo.dotcms.com',
      },
      testMatch: /cms\.spec\.ts/,
    },
  ],
});
