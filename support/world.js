const { setWorldConstructor, World } = require("@cucumber/cucumber");
const { RegistrationPage } = require("../pages/registration-page");
const { LoginPage } = require("../pages/login-page");
const { BooksPage } = require("../pages/books-page");
const { WishlistPage } = require("../pages/wishlist-page");
const { EmailFriendPage } = require("../pages/email-friend-page");

class DemoWebShopWorld extends World {
  initializePages() {
    this.registrationPage = new RegistrationPage(this.page);
    this.loginPage = new LoginPage(this.page);
    this.booksPage = new BooksPage(this.page);
    this.wishlistPage = new WishlistPage(this.page);
    this.emailFriendPage = new EmailFriendPage(this.page);
  }
}

setWorldConstructor(DemoWebShopWorld);
