const { createLoginLocators } = require("./locators/login locators");

class LoginPage {
  constructor(page) {
    this.page = page;
    Object.assign(this, createLoginLocators(page));
  }

  async open() {
    await this.page.goto("/login");
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async logout() {
    await this.logoutLink.click();
  }
}

module.exports = { LoginPage };
