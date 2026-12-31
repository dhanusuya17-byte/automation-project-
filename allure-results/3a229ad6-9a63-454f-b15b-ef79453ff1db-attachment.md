# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: saucedemo.spec.js >> SauceDemo manual-plan scenarios >> End-to-end >> [SD-E2E-03] product details can be opened and added to the cart
- Location: tests\saucedemo.spec.js:39:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Add to cart' }) resolved to 6 elements:
    1) <button id="add-to-cart-sauce-labs-backpack" name="add-to-cart-sauce-labs-backpack" data-test="add-to-cart-sauce-labs-backpack" class="btn btn_primary btn_small btn_inventory ">Add to cart</button> aka locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    2) <button id="add-to-cart-sauce-labs-bike-light" name="add-to-cart-sauce-labs-bike-light" data-test="add-to-cart-sauce-labs-bike-light" class="btn btn_primary btn_small btn_inventory ">Add to cart</button> aka locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
    3) <button id="add-to-cart-sauce-labs-bolt-t-shirt" name="add-to-cart-sauce-labs-bolt-t-shirt" data-test="add-to-cart-sauce-labs-bolt-t-shirt" class="btn btn_primary btn_small btn_inventory ">Add to cart</button> aka locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]')
    4) <button id="add-to-cart-sauce-labs-fleece-jacket" name="add-to-cart-sauce-labs-fleece-jacket" class="btn btn_primary btn_small btn_inventory " data-test="add-to-cart-sauce-labs-fleece-jacket">Add to cart</button> aka locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]')
    5) <button id="add-to-cart-sauce-labs-onesie" name="add-to-cart-sauce-labs-onesie" data-test="add-to-cart-sauce-labs-onesie" class="btn btn_primary btn_small btn_inventory ">Add to cart</button> aka locator('[data-test="add-to-cart-sauce-labs-onesie"]')
    6) <button class="btn btn_primary btn_small btn_inventory " id="add-to-cart-test.allthethings()-t-shirt-(red)" name="add-to-cart-test.allthethings()-t-shirt-(red)" data-test="add-to-cart-test.allthethings()-t-shirt-(red)">Add to cart</button> aka locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]')

Call log:
  - waiting for getByRole('button', { name: 'Add to cart' })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, empty" [ref=e13]
      - button "Back to products" [ref=e16] [cursor=pointer]
    - main [ref=e17]:
      - generic [ref=e19]:
        - img "Sauce Labs Backpack" [ref=e21]
        - generic [ref=e22]:
          - generic [ref=e23]: Sauce Labs Backpack
          - generic [ref=e24]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
          - generic [ref=e25]: $29.99
          - button "Add to cart" [ref=e26] [cursor=pointer]
  - contentinfo [ref=e27]:
    - list [ref=e28]:
      - listitem [ref=e29]:
        - link "X" [ref=e30] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e31]:
        - link "Facebook" [ref=e32] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e33]:
        - link "LinkedIn" [ref=e34] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e35]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | 
  3   | test.use({ baseURL: 'https://www.saucedemo.com' });
  4   | 
  5   | const standardUser = {
  6   |   username: 'standard_user',
  7   |   password: 'secret_sauce',
  8   | };
  9   | 
  10  | async function login(page, username = standardUser.username, password = standardUser.password) {
  11  |   await page.goto('/');
  12  |   await page.locator('#user-name').fill(username);
  13  |   await page.locator('#password').fill(password);
  14  |   await page.locator('#login-button').click();
  15  | }
  16  | 
  17  | test.describe('SauceDemo manual-plan scenarios', () => {
  18  |   test.describe('End-to-end', () => {
  19  |     test('[SD-E2E-01] standard user can log in and log out', async ({ page }) => {
  20  |       await login(page);
  21  |       await expect(page).toHaveURL(/inventory\.html$/);
  22  |       await expect(page.getByText('Products', { exact: true })).toBeVisible();
  23  | 
  24  |       await page.locator('#react-burger-menu-btn').click();
  25  |       await page.locator('#logout_sidebar_link').click();
  26  |       await expect(page).toHaveURL(/\/$/);
  27  |       await expect(page.locator('#login-button')).toBeVisible();
  28  |     });
  29  | 
  30  |     test('[SD-E2E-02] products can be sorted by price from low to high', async ({ page }) => {
  31  |       await login(page);
  32  |       await page.getByRole('combobox', { name: 'Sort products' }).selectOption('lohi');
  33  | 
  34  |       const displayedPrices = await page.locator('.inventory_item_price').allTextContents();
  35  |       const prices = displayedPrices.map((price) => Number(price.replace('$', '')));
  36  |       expect(prices).toEqual([...prices].sort((left, right) => left - right));
  37  |     });
  38  | 
  39  |     test('[SD-E2E-03] product details can be opened and added to the cart', async ({ page }) => {
  40  |       await login(page);
  41  |       await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' })
  42  |         .locator('.inventory_item_name').click();
  43  |       await expect(page).toHaveURL(/inventory-item\.html\?id=4$/);
  44  |       await expect(page.getByText('carry.allTheThings()', { exact: false })).toBeVisible();
> 45  |       await page.getByRole('button', { name: 'Add to cart' }).click();
      |                                                               ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Add to cart' }) resolved to 6 elements:
  46  | 
  47  |       await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  48  |       await page.locator('.shopping_cart_link').click();
  49  |       await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack');
  50  |     });
  51  | 
  52  |     test('[SD-E2E-04] a selected cart item can be removed', async ({ page }) => {
  53  |       await login(page);
  54  |       await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' })
  55  |         .getByRole('button', { name: 'Add to cart' }).click();
  56  |       await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' })
  57  |         .getByRole('button', { name: 'Add to cart' }).click();
  58  |       await page.locator('.shopping_cart_link').click();
  59  | 
  60  |       await page.locator('.cart_item').filter({ hasText: 'Sauce Labs Backpack' })
  61  |         .getByRole('button', { name: 'Remove' }).click();
  62  |       await expect(page.locator('.cart_item')).toHaveCount(1);
  63  |       await expect(page.locator('.cart_item')).toContainText('Sauce Labs Bike Light');
  64  |     });
  65  | 
  66  |     test('[SD-E2E-05] standard user can complete a purchase', async ({ page }) => {
  67  |       await login(page);
  68  |       await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' })
  69  |         .getByRole('button', { name: 'Add to cart' }).click();
  70  |       await page.locator('.shopping_cart_link').click();
  71  |       await page.getByRole('button', { name: 'Checkout' }).click();
  72  | 
  73  |       await page.locator('[data-test="firstName"]').fill('Taylor');
  74  |       await page.locator('[data-test="lastName"]').fill('Tester');
  75  |       await page.locator('[data-test="postalCode"]').fill('12345');
  76  |       await page.getByRole('button', { name: 'Continue' }).click();
  77  |       await expect(page).toHaveURL(/checkout-step-two\.html$/);
  78  |       await expect(page.locator('.summary_subtotal_label')).toContainText('$29.99');
  79  |       await page.getByRole('button', { name: 'Finish' }).click();
  80  | 
  81  |       await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  82  |       await expect(page.locator('.complete-text')).toContainText('dispatched');
  83  |     });
  84  |   });
  85  | 
  86  |   test.describe('Integration', () => {
  87  |     test('[SD-INT-01] inventory selections stay in sync with cart badge and cart contents', async ({ page }) => {
  88  |       await login(page);
  89  |       await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' })
  90  |         .getByRole('button', { name: 'Add to cart' }).click();
  91  |       await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Bike Light' })
  92  |         .getByRole('button', { name: 'Add to cart' }).click();
  93  | 
  94  |       await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
  95  |       await page.locator('.shopping_cart_link').click();
  96  |       await expect(page.locator('.cart_item')).toHaveCount(2);
  97  |       await expect(page.locator('.cart_item').nth(0)).toContainText('Sauce Labs Backpack');
  98  |       await expect(page.locator('.cart_item').nth(1)).toContainText('Sauce Labs Bike Light');
  99  |     });
  100 |   });
  101 | 
  102 |   test.describe('Component', () => {
  103 |     test('[SD-COMP-01] login form shows required-field validation', async ({ page }) => {
  104 |       await page.goto('/');
  105 |       await expect(page.locator('#user-name')).toBeVisible();
  106 |       await expect(page.locator('#password')).toHaveAttribute('type', 'password');
  107 |       await page.locator('#login-button').click();
  108 | 
  109 |       await expect(page.getByRole('alert')).toContainText('Username is required');
  110 |       await expect(page).toHaveURL(/\/$/);
  111 |     });
  112 |   });
  113 | 
  114 |   test.describe('Negative', () => {
  115 |     test('[SD-NEG-01] locked-out user is prevented from logging in', async ({ page }) => {
  116 |       await login(page, 'locked_out_user');
  117 | 
  118 |       await expect(page.getByRole('alert')).toContainText('locked out');
  119 |       await expect(page).toHaveURL(/\/$/);
  120 |       await expect(page.locator('#login-button')).toBeVisible();
  121 |     });
  122 |   });
  123 | });
  124 | 
```