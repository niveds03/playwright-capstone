import { test, expect } from '../fixtures/pageFixtures.js';
import { ShoppingPage } from '../pages/ShoppingPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import productData from '../test-data/products.json' with { type: 'json' };

test.describe('Shopping Section', () => {
  let shoppingPage;

  test.beforeEach(async ({ page }) => {
    shoppingPage = new ShoppingPage(page);
    await shoppingPage.goto();
  });

  test('displays all 4 products', async () => {
    await expect(shoppingPage.productCards).toHaveCount(4);
    for (const item of productData.products) {
      await expect(shoppingPage.getProductCard(item.slug)).toBeVisible();
      await expect(shoppingPage.getProductCard(item.slug)).toContainText(
        item.name
      );
    }
  });

  test('Add to Cart increments cart count', async () => {
    await shoppingPage.addToCart('seiko');
    await expect(shoppingPage.cartCount).toHaveText('1');

    await shoppingPage.addToCart('triumph');
    await expect(shoppingPage.cartCount).toHaveText('2');
  });

  test('Buy Now replaces cart and opens checkout modal', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await shoppingPage.addToCart('seiko');
    await shoppingPage.buyNow('lamborghini');

    await expect(shoppingPage.cartCount).toHaveText('1');
    await expect(checkoutPage.overlay).toBeVisible();
    await expect(checkoutPage.stepAddress).toBeVisible();
  });
});
