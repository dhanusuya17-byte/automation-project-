const { test, expect } = require('@playwright/test');
const { HomePage } = require('./pages/homepages');

test('searches for a product', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.open();
    await homePage.searchFor('perfume');

    await homePage.expectSearchUrl();
    await expect(homePage.searchHeading).toBeVisible();
});