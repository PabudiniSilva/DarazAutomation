const { expect } = require('@playwright/test');
const { BasePage } = require('../BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.loginTrigger = page.getByRole('link', { name: 'Login' });
    this.emailInput = page.getByRole('textbox', { name: 'Please enter your Phone or' });
    this.passwordInput = page.getByRole('textbox', { name: 'Please enter your password' });
    this.loginButton = page.getByRole('button', { name: 'LOGIN' });
    this.errorMessage = page.locator('[class*="error"], [class*="alert"]').first();
  }

  async openLoginModal() {
    await this.loginTrigger.click();
    await expect(this.emailInput).toBeVisible({ timeout: 10000 });
  }

  async login(email, password) {
    await this.openLoginModal();
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectLoginFieldsVisible() {
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
  }

  async expectLoginFailed() {
     await expect(this.loginButton).toBeVisible();
  }
}

module.exports = { LoginPage };
