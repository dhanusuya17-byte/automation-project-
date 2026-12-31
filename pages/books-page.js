class BooksPage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto("/books");
  }

  async openProduct(productName) {
    await this.page.getByRole("link", { name: productName, exact: true }).first().click();
  }
}

module.exports = { BooksPage };
