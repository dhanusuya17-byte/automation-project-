# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginvalidation.spec.js >> login with invalid credentials triggers error
- Location: tests\loginvalidation.spec.js:70:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[data-testid="email-input"]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6] [cursor=pointer]:
        - img "logo" [ref=e7]
        - heading "Learn Automation Courses" [level=1] [ref=e8]
      - generic [ref=e9]:
        - img "menu" [ref=e10] [cursor=pointer]
        - generic [ref=e11]:
          - generic [ref=e12]:
            - text: Learn Automation Courses
            - img "delete" [ref=e13] [cursor=pointer]
          - generic [ref=e14]:
            - link "Home" [ref=e15] [cursor=pointer]:
              - /url: /
            - link "Practise" [ref=e17] [cursor=pointer]:
              - /url: /practise
  - generic [ref=e20]:
    - img "Login" [ref=e22]
    - generic [ref=e23]:
      - generic [ref=e25]:
        - heading "Sign In" [level=2] [ref=e26]
        - textbox "Enter Email" [ref=e27]
        - textbox "Enter Password" [ref=e28]
        - button "Sign in" [ref=e29] [cursor=pointer]
        - link "New user? Signup" [ref=e30] [cursor=pointer]:
          - /url: /signup
      - generic [ref=e31]:
        - heading "Connect with us" [level=2] [ref=e32]
        - generic [ref=e33] [cursor=pointer]:
          - link [ref=e34]:
            - /url: https://youtube.com/MukeshOtwani
          - link [ref=e38]:
            - /url: https://twitter.com/MukeshOtwani
          - link [ref=e41]:
            - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
          - link [ref=e44]:
            - /url: https://www.facebook.com/groups/256655817858291
          - link [ref=e47]:
            - /url: https://learn-automation/reddit
  - generic [ref=e62]:
    - generic [ref=e63]:
      - heading "Learn Automation By Mukesh Otwani" [level=3] [ref=e64]
      - heading "©2023 All rights reserved" [level=2] [ref=e65]
    - generic [ref=e66] [cursor=pointer]:
      - link [ref=e67]:
        - /url: https://youtube.com/MukeshOtwani
      - link [ref=e71]:
        - /url: https://twitter.com/MukeshOtwani
      - link [ref=e74]:
        - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
      - link [ref=e77]:
        - /url: https://www.facebook.com/groups/256655817858291
```

# Test source

```ts
  1  | //testcase 1:EMPTY LOGIN ATTEMPT
  2  | //import{test,expect}from'@playwright/test';
  3  | //test.describe('Login From Validation',()=>{
  4  |     //test('should show validation errors on empty login attempt',async({page})=>{
  5  |        // await page.goto('https://freelance-learn-automation.vercel.app/login')
  6  |       // await page .click('button[type="submit"]');
  7  | 
  8  |       // await expect(usernameError).toBeVisible();
  9  |      // await expect (usernameError).toHaveText(/required/i);
  10 |      // await expect (passwordError).toBeVisible();
  11 |      // await expect(passwordError).toHaveText(/required/i);
  12 |     // await expect(page).toHaveURL(/login/);
  13 |         
  14 |    // })
  15 | 
  16 | //})
  17 | 
  18 | 
  19 | 
  20 | 
  21 | 
  22 | 
  23 | 
  24 | 
  25 | 
  26 | 
  27 | 
  28 | 
  29 | 
  30 | 
  31 | 
  32 | 
  33 | 
  34 | 
  35 | 
  36 | 
  37 | 
  38 | 
  39 | 
  40 | 
  41 | //testcase 2:LOGIN WITH Email Only
  42 | //import {test,expect}from'@playwright/test';
  43 | //test.describe('Login From Validation',()=>{
  44 |  // test('should show error when logging in with email only',async({page})=>{
  45 |    // await page.goto('https://freelance-learn-automation.vercel.app/login')
  46 |    // await page.fill('#email','sibi@gmail.com');
  47 |     //await page.fill('#password','');
  48 |    // await page.click('#loginbutton'); 
  49 |    // const errormessage =await page.locator('.error-message')
  50 |    // await expect(errorMessage).toBEVisible();
  51 |    // await expect(errorMessage).toHaveText(/password is required/i);
  52 |  // })
  53 | //})
  54 | 
  55 | //testcase3:LOGIN WITH PASSWORD ONLY
  56 | //import {test,expect}from'@playwright/test';
  57 | //test.describe('Login From Validation',()=>{
  58 |  // test('Login with password only(empty user field)',async({page})=>{
  59 |     ////await page.goto('https://freelance-learn-automation.vercel.app/login')
  60 |    // await page.fill('#username','');
  61 |     //await page.fill('#password','sibi@gmail.com');
  62 |    // await page.click('#loginbutton');
  63 |   //  await expect(page).toHaveURL(/login/);
  64 | 
  65 |   //})
  66 | //})
  67 | 
  68 | //Testcase4:LOGIN WITH INVALID CREDENTIALS
  69 | import{test,expect}from'@playwright/test';
  70 | test('login with invalid credentials triggers error',async({page})=>{
  71 |   await page.goto('https://freelance-learn-automation.vercel.app/login');
> 72 |   await page.locator('[data-testid="email-input"]').fill('invalid@example.com');
     |                                                     ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  73 |   await page.locator('[data-testid="password"]').fill('wrongpassword');
  74 |   await page.locator('role=button[name-"Sig In"]').click();
  75 |   await expect(page.locator('.error-message')).toBeVisible();
  76 | })
  77 | 
  78 | 
  79 | 
  80 | 
```