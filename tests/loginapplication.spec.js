const {test, expect} = require('@playwright/test');
const LoginPage = require('../pages/loginpage');
const HomePage = require('../pages/homepage');


test.describe("Login Application Tests", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("https://freelance-learn-automation.vercel.app/login");
    });

    test("Login To Application using POM", async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.loginToApplication("admin@email.com", "admin@123");

        const homePage = new HomePage(page);

        await homePage.verifymanageoption();

        await homePage.logoutFromApplication(page);

        await loginPage.verifySignIn();

    });

});