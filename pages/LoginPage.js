const {expect} = require('@playwright/test');

class LoginPage {

    constructor (page){
        this.page = page;
        this.header = "//h2[normalize-space()='Sign In']";
        this.username = "#email1";
        this.password = "//input[@placeholder='Enter Password']";
        this.loginButton = "//button[text()='Sign in']";
    }

    async verifySignIn(){
        await expect(this.page.locator(this.header)).toBeVisible();
    }

    async loginToApplication(user, password){
        await this.page.fill(this.username, user);
        await this.page.fill(this.password, password);
        await this.page.click(this.loginButton);
        await this.page.pause();

    }

}

module.exports =LoginPage;