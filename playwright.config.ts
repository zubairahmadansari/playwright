import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Retry failed tests once
  retries: 1,

  // HTML Report always, never, on-failure 
  reporter: [['html', { open: 'never' }]],

  use: {
    baseURL: 'https://automationexercise.com',
    headless: true,

    // Screenshot on failure
    screenshot: 'only-on-failure',

    // Video on failure
    video: 'retain-on-failure',

    // Trace Viewer on failure
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});