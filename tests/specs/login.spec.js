const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/home/HomePage');
const { LoginPage } = require('../../pages/user/LoginPage');
const user = require('../../data/user.json');

test.describe('Login & language', () => {
  test('TC-01 - Successful login with valid credentials', async ({ page }) => {
    
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await homePage.open();
    await loginPage.login(user.valid.email, user.valid.password);

    await expect(homePage.loginLink).toHaveCount(0);
  });

  test('TC-02 - Multi-language UI (English/Sinhala)', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.switchLanguage('SI');
    await homePage.switchLanguage('EN');

    await homePage.expectHomePageLanded();
  });

  test('TC-17 - Switch language to Sinhala and back to English', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();

    await homePage.switchLanguage('SI');
    await homePage.switchLanguage('EN');

    await homePage.expectHomePageLanded();
  });
});
