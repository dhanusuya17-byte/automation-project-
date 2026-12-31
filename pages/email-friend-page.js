class EmailFriendPage {
  constructor(page) {
    this.page = page;
    this.emailFriendButton = page.locator("input.email-a-friend-button");
    this.friendEmailInput = page.locator("#FriendEmail");
    this.personalMessageInput = page.locator("#PersonalMessage");
    this.sendButton = page.locator("input.send-email-a-friend-button");
    this.result = page.locator(".result");
  }

  async openForm() {
    await this.emailFriendButton.click();
  }

  async send(email, message) {
    await this.friendEmailInput.fill(email);
    await this.personalMessageInput.fill(message);
    await this.sendButton.click();
  }
}

module.exports = { EmailFriendPage };
