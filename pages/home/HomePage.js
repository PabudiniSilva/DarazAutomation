const { expect } = require('@playwright/test');
const { BasePage } = require('../BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);

    this.searchInput = page.getByPlaceholder(/search in daraz/i);
    this.searchButton = page.locator('button[type="submit"]').first();
    this.loginLink = page.getByRole('link', { name: 'Login' });
    this.cartIcon = page.locator('a[data-spm="dcart"]').first();
    this.cartBadge = page.locator('[class*="cart"] [class*="count"], [class*="cart-icon"] [class*="badge"]').first();
    this.logo = page.locator('a[href="/"] img, [class*="logo"] a').first();
    this.languageSwitcher = page.locator('[class*="lan"], [class*="language"]').first();
  }

  async open() {
    await this.goto('/');
    await this.closePopup();
  }

  async expectHomePageLanded() {

    await expect(this.page).toHaveURL(/daraz\.lk/);
    await expect(this.page).toHaveTitle(/Daraz/i);
  }

  async search(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchInput.press('Enter');
    await this.waitForPageReady();
  }

  async getCartBadgeText() {
    if (await this.isVisible(this.cartBadge, 3000)) {
      return (await this.cartBadge.innerText()).trim();
    }
    return '0';
  }

  async switchLanguage(labelText) {
    await this.languageSwitcher.click();
    await this.page.getByText(labelText, { exact: false }).click();
    await this.waitForPageReady();
  }
}

module.exports = { HomePage };
