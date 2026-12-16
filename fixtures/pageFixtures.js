import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ShoppingPage } from '../pages/ShoppingPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { AdditionalFeaturesPage } from '../pages/AdditionalFeaturesPage.js';
import fs from 'node:fs';
import path from 'node:path';

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  shoppingPage: async ({ page }, use) => {
    await use(new ShoppingPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  additionalFeaturesPage: async ({ page }, use) => {
    await use(new AdditionalFeaturesPage(page));
  },

  autoScreenshotOnFailure: [
    async ({ page }, use, testInfo) => {
      await use();
      if (testInfo.status !== testInfo.expectedStatus) {
        fs.mkdirSync('screenshots', { recursive: true });
        const name = testInfo.title.replace(/[^a-z0-9-_]/gi, '_');
        await page.screenshot({
          path: path.join('screenshots', `${name}.png`),
          fullPage: true,
        });
      }
    },
    { auto: true },
  ],
});

export { expect };
