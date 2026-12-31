const { test, expect } = require('@playwright/test');

test.use({ baseURL: 'https://www.saucedemo.com' });

const standardUser = {
  username: 'standard_user',
  password: 'secret_sauce',
};

async function login(page, username = standardUser.username, password = standardUser.password) {
  await page.goto('/');
  await page.locator('#user-name').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('#login-button').click();
}

test.describe('SauceDemo manual-plan scenarios', () => {
  test.describe('End-to-end', () => {
    test('[SD-E2E-01] standard user can log in and log out', async ({ page }) => {
      await login(page);
      await expect(page).toHaveURL(/inventory\.html$/);
      await expect(page.getByText('Products', { exact: true })).toBeVisible();

      await page.locator('#react-burger-menu-btn').click();
      await page.locator('#logout_sidebar_link').click();
      await expect(page).toHaveURL(/\/$/);
      await expect(page.locator('#login-button')).toBeVisible();
    });

    test('[SD-E2E-02] products can be sorted by price from low to high', async ({ page }) => {
      await login(page);
      await page.getByRole('combobox', { name: 'Sort products' }).selectOption('lohi');

      const displayedPrices = await page.locator('.inventory_item_price').allTextContents();
      const prices = displayedPrices.map((price) => Number(price.replace('$', '')));
      expect(prices).toEqual([...prices].sort((left, right) => left - right));
    });

    test('[SD-E2E-03] product details can be opened and added to the cart', async ({ page }) => {
      await login(page);
      await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' })
        .locator('.inventory_item_name').click();
      await expect(page).toHaveURL(/inventory-item\.html\?id=4$/);
      await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();
      await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');
      await expect(page.getByText('carry.allTheThings()', { exact: false })).toBeVisible();
      await page.getByRole('button', { name: 'Add to cart' }).click();

      await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
      await page.locator('.shopping_cart_link').click();
      await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack');
    });

    test('[SD-E2E-04] a selected cart item can be removed', async ({ page }) => {
      await login(page);
      await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' })
        .getByRole('button', { name: 'Add to cart' }).click();
      await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' })
        .getByRole('button', { name: 'Add to cart' }).click();
      await page.locator('.shopping_cart_link').click();

      await page.locator('.cart_item').filter({ hasText: 'Sauce Labs Backpack' })
        .getByRole('button', { name: 'Remove' }).click();
      await expect(page.locator('.cart_item')).toHaveCount(1);
      await expect(page.locator('.cart_item')).toContainText('Sauce Labs Bike Light');
    });

    test('[SD-E2E-05] standard user can complete a purchase', async ({ page }) => {
      await login(page);
      await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' })
        .getByRole('button', { name: 'Add to cart' }).click();
      await page.locator('.shopping_cart_link').click();
      await page.getByRole('button', { name: 'Checkout' }).click();

      await page.locator('[data-test="firstName"]').fill('Taylor');
      await page.locator('[data-test="lastName"]').fill('Tester');
      await page.locator('[data-test="postalCode"]').fill('12345');
      await page.getByRole('button', { name: 'Continue' }).click();
      await expect(page).toHaveURL(/checkout-step-two\.html$/);
      await expect(page.locator('.summary_subtotal_label')).toContainText('$29.99');
      await page.getByRole('button', { name: 'Finish' }).click();

      await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
      await expect(page.locator('.complete-text')).toContainText('dispatched');
    });
  });

  test.describe('Integration', () => {
    test('[SD-INT-01] inventory selections stay in sync with cart badge and cart contents', async ({ page }) => {
      await login(page);
      await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' })
        .getByRole('button', { name: 'Add to cart' }).click();
      await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' })
        .getByRole('button', { name: 'Add to cart' }).click();

      await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
      await page.locator('.shopping_cart_link').click();
      await expect(page.locator('.cart_item')).toHaveCount(2);
      await expect(page.locator('.cart_item').nth(0)).toContainText('Sauce Labs Backpack');
      await expect(page.locator('.cart_item').nth(1)).toContainText('Sauce Labs Bike Light');
    });
  });

  test.describe('Component', () => {
    test('[SD-COMP-01] login form shows required-field validation', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('#user-name')).toBeVisible();
      await expect(page.locator('#password')).toHaveAttribute('type', 'password');
      await page.locator('#login-button').click();

      await expect(page.getByRole('alert')).toContainText('Username is required');
      await expect(page).toHaveURL(/\/$/);
    });
  });

  test.describe('Negative', () => {
    test('[SD-NEG-01] locked-out user is prevented from logging in', async ({ page }) => {
      await login(page, 'locked_out_user');

      await expect(page.getByRole('alert')).toContainText('locked out');
      await expect(page).toHaveURL(/\/$/);
      await expect(page.locator('#login-button')).toBeVisible();
    });
  });
});
