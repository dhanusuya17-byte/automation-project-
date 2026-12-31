function createLoginLocators(page) {
  return {
    emailInput: page.locator("#Email"),
    passwordInput: page.locator("#Password"),
    loginButton: page.locator("input.login-button"),
    logoutLink: page.getByRole("link", { name: "Log out" }),
    accountEmail: page.locator(".header-links .account"),
  };
}

module.exports = { createLoginLocators };