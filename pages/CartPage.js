export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartPanel = page.locator('#shopCartPanel');
    this.cartCount = page.locator('#shopCartCount');
    this.cartEmptyMsg = page.locator('#shopCartEmpty');
    this.cartSummary = page.locator('#shopCartSummary');
    this.couponInput = page.locator('#shopCouponInput');
    this.applyCouponBtn = page.locator('#shopApplyCoupon');
    this.couponMsg = page.locator('#shopCouponMsg');
    this.subtotal = page.locator('#shopSubtotal');
    this.discount = page.locator('#shopDiscount');
    this.total = page.locator('#shopTotal');
    this.checkoutBtn = page.locator('#shopCheckoutBtn');
  }

  getCartItem(slug) {
    return this.page.locator(`[data-testid="cart-item-${slug}"]`);
  }

  async removeItem(slug) {
    await this.page.locator(`[data-testid="remove-${slug}"]`).click();
  }

  async applyCoupon(code) {
    await this.couponInput.fill(code);
    await this.applyCouponBtn.click();
  }

  async proceedToCheckout() {
    await this.checkoutBtn.click();
  }
}
