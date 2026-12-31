const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");
const { loadAccountData } = require("../../support/test-user");

Given("I am on the Demo Web Shop registration page", async function () {
  await this.registrationPage.open();
});

When("I submit the registration form for Excel data set {string}", async function (dataSet) {
  this.account = loadAccountData(dataSet);
  await this.registrationPage.register(this.account);
});

Then("I should see the registration confirmation", async function () {
  await expect(this.registrationPage.result).toContainText(/registration completed/i);
});
