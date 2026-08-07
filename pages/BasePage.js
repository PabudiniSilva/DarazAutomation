class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(path = '/') {
    await this.page.goto(path);
    await this.waitForPageReady();
  }

  async waitForPageReady() {
    await this.page.waitForLoadState('load');
  }

  async closePopup() {
    try {
      const closeBtn = this.page.locator('.popup-close, .close-btn').first();

      if (await closeBtn.isVisible({ timeout: 5000 })) {
        await closeBtn.click();
      } else {
        console.log('No popup to dismiss');
      }
    } catch (error) {
      console.log(`No popup to dismiss (${error.message})`);
    }
  }

  // Helper: returns false instead of throwing when locator never appears
  async isVisible(locator, timeout = 5000) {
    try {
      return await locator.isVisible({ timeout });
    } catch {
      return false;
    }
  }
}

module.exports = { BasePage };
