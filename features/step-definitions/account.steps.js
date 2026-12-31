const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");
const { loadAccountData } = require("../../support/test-user");

Given("I have a registered customer from Excel data set {string}", async function (dataSet) {
  this.account = loadAccountData(dataSet);
  await this.registrationPage.open();
  await this.registrationPage.register(this.account);
  await expect(this.registrationPage.result).toContainText(/registration completed/i);
  await this.loginPage.logout();
});

Given("I am logged in with Excel credentials for {string}", async function (dataSet) {
  this.account = loadAccountData(dataSet);
  await this.registrationPage.open();
  await this.registrationPage.register(this.account);
  await expect(this.registrationPage.result).toContainText(/registration completed/i);
  await this.loginPage.logout();
  await this.loginPage.open();
  await this.loginPage.login(this.account.email, this.account.password);
  await expect(this.loginPage.logoutLink).toBeVisible();
});

When("I log in with the Excel credentials for {string}", async function (dataSet) {
  const loginData = require("../../test-data/read-test-data").readTestData("Login", dataSet);
  if (loginData.password !== this.account.password) {
    throw new Error(`Excel login credentials do not match the registered data for "${dataSet}".`);
  }
  await this.loginPage.open();
  await this.loginPage.login(this.account.email, loginData.password);
});

Then("I should be logged in as that customer", async function () {
  await expect(this.loginPage.logoutLink).toBeVisible();
  await expect(this.loginPage.accountEmail).toHaveText(this.account.email);
});
