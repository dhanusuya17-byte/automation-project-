class RegistrationPage {
  constructor(page) {
    this.page = page;
    this.maleRadio = page.locator("#gender-male");
    this.firstNameInput = page.locator("#FirstName");
    this.lastNameInput = page.locator("#LastName");
    this.emailInput = page.locator("#Email");
    this.passwordInput = page.locator("#Password");
    this.confirmPasswordInput = page.locator("#ConfirmPassword");
    this.registerButton = page.locator("#register-button");
    this.result = page.locator(".result");
  }

  async open() {
    await this.page.goto("/register");
  }

  async register({ firstName, lastName, email, password }) {
    await this.maleRadio.check();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
    await this.registerButton.click();
  }
}

module.exports = { RegistrationPage };
