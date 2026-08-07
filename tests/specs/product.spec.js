const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/home/HomePage');
const { SearchPage } = require('../../pages/search/SearchPage');
const { ProductPage } = require('../../pages/product/ProductPage');
const user = require('../../data/user.json');

test.describe('Product details', () => {
  test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await homePage.search(user.searchKeywords.valid);
    await searchPage.openFirstProduct();
  });

  test('TC-23 - Product page shows Add to Cart button', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.expectAddToCartVisible();
  });

  test('TC-24 - Navigating to product updates URL to /products/', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.expectUrlIsProductPage();
  });

  test('TC-25 - Product page shows Buy Now button', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.expectBuyNowVisible();
  });
});
