import { defineConfig } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  fullyParallel: !isCI,
  retries: isCI ? 1 : 0,
  workers: isCI ? 1 : 3,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    actionTimeout: 15000,
  },

  timeout: 60000,

  projects: [
    {
      name: 'ui',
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
