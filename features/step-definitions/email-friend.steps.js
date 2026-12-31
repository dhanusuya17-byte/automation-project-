const { When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");

When("I email {string} to a friend", async function (productName) {
  await this.booksPage.open();
  await this.booksPage.openProduct(productName);
  await this.emailFriendPage.openForm();
  await this.emailFriendPage.send(
    `friend.${Date.now()}@example.com`,
    `I thought you might like ${productName}.`
  );
});

Then("I should see the email-a-friend confirmation", async function () {
  await expect(this.emailFriendPage.result).toContainText(/your message has been sent/i);
});
