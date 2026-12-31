const { When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");

When("I add {string} from Books to my wishlist", async function (productName) {
  await this.booksPage.open();
  await this.booksPage.openProduct(productName);
  await this.wishlistPage.addCurrentProduct();
});

Then("the wishlist should contain {string}", async function (productName) {
  await this.wishlistPage.open();
  await expect(this.wishlistPage.items).toContainText(productName);
});
