const { expect } = require("allure-playwright")

class LoginPage {
  //class file have locators and Methods


  // parametrized constructor
  constructor(page) {
    this.page = page
    this.pageHeader="//h2[normalize-space()='Sign In']"
    this.username = "#email1"
    this.password = "#password1"
    this.loginBtn = "//button[@class='submit-btn']"

  }

  async loginToApplication(user,pass) {

    await this.page.fill(this.username, user)
    await this.page.fill(this.password, pass)
    await this.page.click(this.loginBtn)
  }




  async verifyLoginPageHeadder(page){
    await expect(this.page.locator(this.pageHeader)).toBeVisible();
  }
}
module.exports = LoginPage
