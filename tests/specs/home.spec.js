const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/home/HomePage');

test.describe('Homepage', () => {
  test('TC-10 - Homepage loads with correct title and URL', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.expectHomePageLanded();
  });

  test('TC-11 - Key header elements visible', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();

    await expect(homePage.searchInput).toBeVisible();
    await expect(homePage.loginLink).toBeVisible();
    await expect(homePage.cartIcon).toBeVisible();
  });

  test('TC-12 - Guest cart badge is empty or zero', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();

    const badgeText = await homePage.getCartBadgeText();
    expect(['0', '']).toContain(badgeText.trim());
  });

  test('TC-13 - Logo navigates back to homepage from catalog', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.search('laptop');

    await homePage.logo.click();
    await homePage.expectHomePageLanded();
  });
});