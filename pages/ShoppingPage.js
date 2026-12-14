export class ShoppingPage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('.shop-card');
    this.cartCount = page.getByTestId('shop-cart-count');
  }

  async goto() {
    await this.page.goto('/#shopping');
    await this.page.getByTestId('shop-products').waitFor({ state: 'visible' });
  }

  getProductCard(slug) {
    return this.page.getByTestId(`product-${slug}`);
  }

  async addToCart(slug) {
    await this.page.getByTestId(`add-cart-${slug}`).click();
  }

  async buyNow(slug) {
    await this.page.getByTestId(`buy-now-${slug}`).click();
  }
}
