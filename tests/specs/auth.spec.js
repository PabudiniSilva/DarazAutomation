const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/home/HomePage');
const { LoginPage } = require('../../pages/user/LoginPage');
const { SettingPage } = require('../../pages/user/SettingPage');
const user = require('../../data/user.json');

test.describe('Authentication', () => {
  test('TC-14 - Login modal shows email and password fields', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await homePage.open();
    await loginPage.openLoginModal();
    await loginPage.expectLoginFieldsVisible();
  });

  test('TC-15 - Invalid credentials do not log user in', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await homePage.open();
    await loginPage.login(user.invalid.email, user.invalid.password);

    await loginPage.expectLoginFailed();
    await expect(homePage.loginLink).toBeVisible();
  });

  test('TC-16 - Logout returns user to guest state', async ({ page }) => {
    
    test.skip(
      user.valid.email.startsWith('REPLACE'),
      'No real test account configured yet in data/user.json'
    );

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const settingPage = new SettingPage(page);

    await homePage.open();
    await loginPage.login(user.valid.email, user.valid.password);
    await settingPage.logout();

    await expect(homePage.loginLink).toBeVisible();
  });
});
