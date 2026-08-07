const { expect } = require('@playwright/test');
const { BasePage } = require('../BasePage');

class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.addToCartButton = page.getByRole('button', { name: /add to cart/i });
    this.buyNowButton = page.getByRole('button', { name: /buy now/i });
    this.productTitle = page.locator('[class*="pdp-mod-product-badge-title"], h1').first();
  }

  async expectAddToCartVisible() {
    await expect(this.addToCartButton).toBeVisible({ timeout: 10000 });
  }

  async expectBuyNowVisible() {
    await expect(this.buyNowButton).toBeVisible({ timeout: 10000 });
  }

  async expectUrlIsProductPage() {
    await expect(this.page).toHaveURL(/\/products\//);
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}

module.exports = { ProductPage };
