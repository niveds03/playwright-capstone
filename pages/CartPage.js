export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartPanel = page.getByTestId('shop-cart-panel');
    this.cartCount = page.getByTestId('shop-cart-count');
    this.cartEmptyMsg = page.locator('#shopCartEmpty');
    this.cartSummary = page.getByTestId('shop-cart-summary');
    this.couponInput = page.getByTestId('shop-coupon-input');
    this.applyCouponBtn = page.getByTestId('shop-apply-coupon');
    this.couponMsg = page.getByTestId('shop-coupon-msg');
    this.subtotal = page.getByTestId('shop-subtotal');
    this.discount = page.getByTestId('shop-discount');
    this.total = page.getByTestId('shop-total');
    this.checkoutBtn = page.getByTestId('shop-checkout-btn');
  }

  getCartItem(slug) {
    return this.page.getByTestId(`cart-item-${slug}`);
  }

  async removeItem(slug) {
    await this.page.getByTestId(`remove-${slug}`).click();
  }

  async applyCoupon(code) {
    await this.couponInput.fill(code);
    await this.applyCouponBtn.click();
  }

  async proceedToCheckout() {
    await this.checkoutBtn.click();
  }
}
