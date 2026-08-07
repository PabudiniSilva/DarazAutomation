const { BasePage } = require('../BasePage');

class SettingPage extends BasePage {
  constructor(page) {
    super(page);
    this.userAvatar = page.locator('[class*="user"], [class*="account"]').first();
    this.logoutLink = page.getByText(/logout/i);
  }

  async logout() {
    await this.userAvatar.hover();
    await this.logoutLink.click();
    await this.waitForPageReady();
  }
}