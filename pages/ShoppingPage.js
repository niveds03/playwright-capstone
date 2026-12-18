export class ShoppingPage {
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('.shop-card');
    this.cartCount = page.locator('#shopCartCount');
  }

  async goto() {
    await this.page.goto('/#shopping');
    await this.page.locator('#shopProducts').waitFor({ state: 'visible' });
  }

  getProductCard(slug) {
    return this.page.locator(`.shop-card:has(button[data-product="${slug}"])`);
  }

  async addToCart(slug) {
    await this.page
      .locator(`button.shop-add-cart[data-product="${slug}"]`)
      .click();
  }

  async buyNow(slug) {
    await this.page
      .locator(`button.shop-buy-now[data-product="${slug}"]`)
      .click();
  }
}
