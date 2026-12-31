class WishlistPage {
  constructor(page) {
    this.page = page;
    this.addToWishlistButton = page.locator("input.add-to-wishlist-button");
    this.items = page.locator(".wishlist-content");
  }

  async addCurrentProduct() {
    await this.addToWishlistButton.click();
  }

  async open() {
    await this.page.goto("/wishlist");
  }
}

module.exports = { WishlistPage };
