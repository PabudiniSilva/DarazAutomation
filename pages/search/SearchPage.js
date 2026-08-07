const { expect } = require('@playwright/test');
const { BasePage } = require('../BasePage');

class SearchPage extends BasePage {
  constructor(page) {
    super(page);
   
    this.productItems = page.locator('[data-qa-locator="product-item"]');
    this.suggestionList = page.locator('[class*="suggestion"]');
    this.minPriceInput = page.locator('input[placeholder="Min"]');
    this.maxPriceInput = page.locator('input[placeholder="Max"]');
    this.applyPriceButton = page.getByRole('button', { name: /ok|apply/i });
    this.brandFilterCheckbox = page.locator('[class*="brand"] input[type="checkbox"]').first();
    this.noResultsMessage = page.getByText(/no results found/i);
  }

  async expectResultsUrlContains(keyword) {
    await expect(this.page).toHaveURL(new RegExp(`q=${encodeURIComponent(keyword)}`, 'i'));
  }

  async expectProductsVisible() {
    await expect(this.productItems.first()).toBeVisible({ timeout: 10000 });
  }

  async filterByPriceRange(min, max) {
    await this.minPriceInput.fill(String(min));
    await this.maxPriceInput.fill(String(max));
    await this.applyPriceButton.click();
    await this.waitForPageReady();
  }

  async filterByFirstBrand() {
    await this.brandFilterCheckbox.check();
    await this.waitForPageReady();
  }

  async openFirstProduct() {
    await this.productItems.first().click();
    await this.waitForPageReady();
  }
}

module.exports = { SearchPage };
