const { expect } = require('@playwright/test');
const { BasePage } = require('../BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartItems = page.locator('[class*="cart-item"], [data-qa-locator="cart-item"]');
    this.removeButtons = page.getByText(/remove/i);
  }

  async open() {
    await this.goto('/cart');
  }

  async expectItemCount(count) {
    await expect(this.cartItems).toHaveCount(count);
  }

  async removeFirstItem() {
    await this.removeButtons.first().click();
    await this.waitForPageReady();
  }
}

module.exports = { CartPage };
