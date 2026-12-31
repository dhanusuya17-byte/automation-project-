const { test, expect } = require('@playwright/test');

test('displays mocked fruits without using the backend response', async ({ page }) => {
  const mockFruits = [
    { name: 'mockApple', id: 101 },
    { name: 'mockMango', id: 102 },
  ];

  await page.route('**/api/v1/fruits', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockFruits),
    });
  });

  await page.goto('https://demo.playwright.dev/api-mocking/');

  await expect(page.getByText('mockApple')).toBeVisible();
  await expect(page.getByText('mockMango')).toBeVisible();

  await page.screenshot({ path: 'network-mocking-success.png', fullPage: true });
});
