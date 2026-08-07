const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/home/HomePage');
const { SearchPage } = require('../../pages/search/SearchPage');
const { ProductPage } = require('../../pages/product/ProductPage');
const { CartPage } = require('../../pages/cart/CartPage');
const user = require('../../data/user.json');

test.describe('Cart', () => {
  test('TC-07 - Add to cart and badge update', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);

    await homePage.open();
    await homePage.search(user.searchKeywords.valid);
    await searchPage.openFirstProduct();
    await productPage.addToCart();

    await homePage.open();
    const badgeText = await homePage.getCartBadgeText();
    expect(Number(badgeText)).toBeGreaterThan(0);
  });

  test('TC-08 - Cart persistence after reload', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await homePage.open();
    await homePage.search(user.searchKeywords.valid);
    await searchPage.openFirstProduct();
    await productPage.addToCart();

    await cartPage.open();
    await page.reload();
    await cartPage.expectItemCount(1);
  });

  test('TC-09 - Remove item and badge update', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    await homePage.open();
    await homePage.search(user.searchKeywords.valid);
    await searchPage.openFirstProduct();
    await productPage.addToCart();

    await cartPage.open();
    await cartPage.removeFirstItem();
    await cartPage.expectItemCount(0);
  });

  test('TC-26 - Cart badge increases after adding another product', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);
    const productPage = new ProductPage(page);

    await homePage.open();
    await homePage.search(user.searchKeywords.valid);
    await searchPage.openFirstProduct();
    await productPage.addToCart();

    await homePage.open();
    const firstBadge = Number(await homePage.getCartBadgeText());

    await homePage.search(user.searchKeywords.valid2);
    await searchPage.openFirstProduct();
    await productPage.addToCart();

    await homePage.open();
    const secondBadge = Number(await homePage.getCartBadgeText());

    expect(secondBadge).toBeGreaterThan(firstBadge);
  });
});
