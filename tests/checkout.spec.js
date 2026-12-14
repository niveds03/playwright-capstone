import { test, expect } from '@playwright/test';
import { ShoppingPage } from '../pages/ShoppingPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import {
  generateShippingData,
  generatePaymentData,
} from '../utils/testDataGenerator.js';

test.describe('Checkout Flow', () => {
  let shoppingPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    shoppingPage = new ShoppingPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    await shoppingPage.goto();
    await shoppingPage.addToCart('seiko');
    await cartPage.proceedToCheckout();
  });

  test('navigates between shipping address and payment steps', async () => {
    const shipping = generateShippingData();

    await expect(checkoutPage.stepAddress).toBeVisible();
    await checkoutPage.fillShippingAddress(shipping);
    await checkoutPage.continueToPayment();

    await expect(checkoutPage.stepPayment).toBeVisible();

    await checkoutPage.backToAddressBtn.click();
    await expect(checkoutPage.stepAddress).toBeVisible();
    await expect(checkoutPage.fullName).toHaveValue(shipping.fullName);
  });

  test('switches payment method fields (Card, UPI, COD)', async () => {
    const shipping = generateShippingData();
    const payment = generatePaymentData();

    await checkoutPage.fillShippingAddress(shipping);
    await checkoutPage.continueToPayment();

    // Default: Card
    await expect(checkoutPage.cardFields).toBeVisible();
    await checkoutPage.fillCardDetails(payment);

    // UPI
    await checkoutPage.payOptionUpi.click();
    await expect(checkoutPage.upiField).toBeVisible();
    await expect(checkoutPage.cardFields).toBeHidden();
    await checkoutPage.upiId.fill(payment.upiId);

    // Cash on Delivery
    await checkoutPage.payOptionCod.click();
    await expect(checkoutPage.upiField).toBeHidden();
    await expect(checkoutPage.cardFields).toBeHidden();
  });
});
