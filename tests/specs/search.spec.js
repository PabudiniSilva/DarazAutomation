const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/home/HomePage');
const { SearchPage } = require('../../pages/search/SearchPage');
const user = require('../../data/user.json');

test.describe('Search', () => {
  test('TC-03 - Product search by keyword', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await homePage.search(user.searchKeywords.valid);
    await searchPage.expectProductsVisible();
  });

  test('TC-04 - Search auto-suggestion visibility', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await homePage.searchInput.fill('lap');
    await expect(searchPage.suggestionList.first()).toBeVisible({ timeout: 5000 });
  });

  test('TC-05 - Price range filter (Min/Max)', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await homePage.search(user.searchKeywords.valid);
    await searchPage.filterByPriceRange(1000, 50000);
    await searchPage.expectProductsVisible();
  });

  test('TC-06 - Brand filter on search results', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await homePage.search(user.searchKeywords.valid);
    await searchPage.filterByFirstBrand();
    await searchPage.expectProductsVisible();
  });

  test('TC-18 - Search URL contains query parameter', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await homePage.search(user.searchKeywords.valid);
    await searchPage.expectResultsUrlContains(user.searchKeywords.valid);
  });

  test('TC-19 - Search results display product listing items', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await homePage.search(user.searchKeywords.valid);
    await expect(searchPage.productItems.first()).toBeVisible();
  });

  test('TC-20 - Invalid search shows zero results', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await homePage.search(user.searchKeywords.invalid);
    await expect(searchPage.noResultsMessage).toBeVisible({ timeout: 10000 });
  });

  test('TC-21 - Suggestion list includes typed keyword', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await homePage.searchInput.fill(user.searchKeywords.suggestion);
    await expect(searchPage.suggestionList.first()).toContainText(
      new RegExp(user.searchKeywords.suggestion, 'i')
    );
  });

  test('TC-22 - Run consecutive searches with different keywords', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    for (const keyword of [user.searchKeywords.valid, user.searchKeywords.valid2, 'shoes']) {
      await homePage.search(keyword);
      await searchPage.expectProductsVisible();
    }
  });
});
