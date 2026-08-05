const { defineConfig, devices } = require('@playwright/test');
const { loadEnvFile } = require('./util/helper');

const envName = process.env.TEST_ENV || 'qa';
loadEnvFile(envName);

const baseURL = process.env.BASE_URL || 'https://www.daraz.lk';

/** @type {import('@playwright/test').PlaywrightTestConfig['use']} */
const sharedUse = {
  baseURL,
  locale: 'en-US',
  timezoneId: 'Asia/Colombo',
  viewport: null,
  launchOptions: {
    args: ['--start-maximized'],
  },
  trace: 'retain-on-failure',
  screenshot: 'on',
  video: 'retain-on-failure',
};

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : undefined,
  timeout: 60000,
  reporter: [['html'], ['list']],
  use: sharedUse,
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
