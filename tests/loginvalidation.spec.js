//testcase 1:EMPTY LOGIN ATTEMPT
//import{test,expect}from'@playwright/test';
//test.describe('Login From Validation',()=>{
    //test('should show validation errors on empty login attempt',async({page})=>{
       // await page.goto('https://freelance-learn-automation.vercel.app/login')
      // await page .click('button[type="submit"]');

      // await expect(usernameError).toBeVisible();
     // await expect (usernameError).toHaveText(/required/i);
     // await expect (passwordError).toBeVisible();
     // await expect(passwordError).toHaveText(/required/i);
    // await expect(page).toHaveURL(/login/);
        
   // })

//})
























//testcase 2:LOGIN WITH Email Only
//import {test,expect}from'@playwright/test';
//test.describe('Login From Validation',()=>{
 // test('should show error when logging in with email only',async({page})=>{
   // await page.goto('https://freelance-learn-automation.vercel.app/login')
   // await page.fill('#email','sibi@gmail.com');
    //await page.fill('#password','');
   // await page.click('#loginbutton'); 
   // const errormessage =await page.locator('.error-message')
   // await expect(errorMessage).toBEVisible();
   // await expect(errorMessage).toHaveText(/password is required/i);
 // })
//})

//testcase3:LOGIN WITH PASSWORD ONLY
//import {test,expect}from'@playwright/test';
//test.describe('Login From Validation',()=>{
 // test('Login with password only(empty user field)',async({page})=>{
    ////await page.goto('https://freelance-learn-automation.vercel.app/login')
   // await page.fill('#username','');
    //await page.fill('#password','sibi@gmail.com');
   // await page.click('#loginbutton');
  //  await expect(page).toHaveURL(/login/);

  //})
//})

//Testcase4:LOGIN WITH INVALID CREDENTIALS
import{test,expect}from'@playwright/test';
test('login with invalid credentials triggers error',async({page})=>{
  await page.goto('https://freelance-learn-automation.vercel.app/login');
  await page.locator('[data-testid="email-input"]').fill('invalid@example.com');
  await page.locator('[data-testid="password"]').fill('wrongpassword');
  await page.locator('role=button[name-"Sig In"]').click();
  await expect(page.locator('.error-message')).toBeVisible();
})



