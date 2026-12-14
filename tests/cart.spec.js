import { test, expect } from '@playwright/test';
import { ShoppingPage } from '../pages/ShoppingPage.js';
import { CartPage } from '../pages/CartPage.js';
import productData from '../test-data/products.json' with { type: 'json' };

test.describe('Cart and Coupon Functionality', () => {
  let shoppingPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    shoppingPage = new ShoppingPage(page);
    cartPage = new CartPage(page);
    await shoppingPage.goto();
  });

  test('empty cart state is shown initially', async () => {
    await expect(cartPage.cartEmptyMsg).toBeVisible();
    await expect(cartPage.cartSummary).toBeHidden();
  });

  test('add and remove item updates cart', async () => {
    await shoppingPage.addToCart('seiko');
    await expect(cartPage.getCartItem('seiko')).toBeVisible();
    await expect(cartPage.subtotal).toContainText('32,500');

    await cartPage.removeItem('seiko');
    await expect(cartPage.cartEmptyMsg).toBeVisible();
    await expect(cartPage.cartCount).toHaveText('0');
  });

  //
  test('applies valid coupons and rejects invalid or under-minimum coupons', async () => {
    await shoppingPage.addToCart('seiko'); // ₹32,500

    // Test invalid coupon
    await cartPage.applyCoupon(productData.coupons.invalid);
    await expect(cartPage.couponMsg).toHaveText('Invalid coupon code.');

    // Test FLAT10 below minimum order value
    await cartPage.applyCoupon(productData.coupons.flat10);
    await expect(cartPage.couponMsg).toHaveText(
      'Minimum order of ₹50,000 required.'
    );

    // Test FIRST500
    await cartPage.applyCoupon(productData.coupons.first500);
    await expect(cartPage.couponMsg).toContainText('FIRST500');
    await expect(cartPage.total).toContainText('32,000');

    // Add another Seiko
    await shoppingPage.addToCart('seiko');

    // Cart total = ₹65,000
    // FLAT10 = 10% discount = ₹6,500
    // Final total = ₹58,500

    await cartPage.applyCoupon(productData.coupons.flat10);
    await expect(cartPage.couponMsg).toContainText('FLAT10');
    await expect(cartPage.total).toContainText('58,500');
  });

  test('SPEED20 applies only to automobiles, not watches', async () => {
    await shoppingPage.addToCart('seiko');
    await shoppingPage.addToCart('lamborghini');
    await cartPage.applyCoupon(productData.coupons.speed20);

    await expect(cartPage.couponMsg).toContainText('20% off automobiles');
    await expect(cartPage.discount).toContainText('64,20,000');
  });
  //   test('applies valid coupons and rejects invalid or under-minimum coupons', async () => {
  //     await shoppingPage.addToCart('seiko'); // ₹32,500

  //     await cartPage.applyCoupon(productData.coupons.invalid);
  //     await expect(cartPage.couponMsg).toHaveText('Invalid coupon code.');

  //     // FLAT10 fails when order is below ₹50,000
  //     await cartPage.applyCoupon(productData.coupons.flat10);
  //     await expect(cartPage.couponMsg).toHaveText(
  //       'Minimum order of ₹50,000 required.'
  //     );

  //     // FIRST500 works on ₹32,500 -> ₹32,000
  //     await cartPage.applyCoupon(productData.coupons.first500);
  //     await expect(cartPage.couponMsg).toContainText('FIRST500');
  //     await expect(cartPage.total).toContainText('32,000');

  //     // Add a second Seiko (total ₹65,000 >= ₹50,000) so FLAT10 succeeds -> ₹58,500
  //     await shoppingPage.addToCart('seiko');
  //     await cartPage.applyCoupon(productData.coupons.flat10);
  //     await expect(cartPage.couponMsg).toContainText('FLAT10');
  //     await expect(cartPage.total).toContainText('58,500');
  //   });
});
