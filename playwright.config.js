// // @ts-check
// import { defineConfig, devices } from '@playwright/test';

// export default defineConfig({
//   testDir: './tests',

//   fullyParallel: false,

//   reporter: 'html',

//   use: {
//     baseURL: 'https://playwrightlab.github.io/',

//     // Display the browser while running tests
//     headless: false,

//     // Slow down each Playwright action by 1000 milliseconds
//     launchOptions: {
//       slowMo: 1000,
//     },

//     // Take screenshot when a test fails
//     screenshot: 'only-on-failure',

//     // Record trace when a test fails
//     trace: 'on-first-retry',

//     // Browser window size
//     viewport: { width: 1366, height: 768 },
//   },

//   projects: [
//     {
//       name: 'chromium',
//       use: { ...devices['Desktop Chrome'] },
//     },
//   ],
// });

// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1, // Opens 1 browser window at a time (best for demos)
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
  ],
});
