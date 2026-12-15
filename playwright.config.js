// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  reporter: [
    ['html'],
    ['allure-playwright', { outputFolder: 'allure-results' }],
  ],

  use: {
    baseURL: 'https://playwrightlab.github.io/',
    headless: false,
    launchOptions: {
      slowMo: 1000,
    },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    viewport: { width: 1366, height: 768 },
  },

  projects: [
    {
      name: '1-login',
      testMatch: /login\.spec\.js/,
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: '2-shopping',
      testMatch: /shopping\.spec\.js/,
      dependencies: ['1-login'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: '3-cart',
      testMatch: /cart\.spec\.js/,
      dependencies: ['2-shopping'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: '4-checkout',
      testMatch: /checkout\.spec\.js/,
      dependencies: ['3-cart'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: '5-additional',
      testMatch: /additionalFeatures\.spec\.js/,
      dependencies: ['4-checkout'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: '6-api',
      testMatch: /api\.spec\.js/,
      dependencies: ['5-additional'],
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
