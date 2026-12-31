const { test, expect } = require('@playwright/test');

test.describe('QA Brains Login Module', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://practice.qabrains.com/ecommerce/login');
  });

  test('allows login with valid credentials', {
    tag: ['@smoke', '@login'],
  }, async ({ page }) => {
    await page.getByLabel('Email').fill('test@qabrains.com');
    await page.getByLabel('Password').fill('Password123');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).not.toHaveURL(/\/ecommerce\/login/, { timeout: 10_000 });
  });

  test('shows an error for invalid credentials', {
    tag: ['@regression', '@login'],
  }, async ({ page }) => {
    await page.getByLabel('Email').fill('invalid@example.com');
    await page.getByLabel('Password').fill('wrongpassword');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Username is incorrect.')).toBeVisible();
  });

  test('shows validation when email is empty', {
    tag: ['@sanity', '@login'],
  }, async ({ page }) => {
    await page.getByLabel('Password').fill('Password123');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText(/email.*required|required.*email/i)).toBeVisible();
  });
});
