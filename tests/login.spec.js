//  test ("Test successful login", async function({page}){
//     await page.goto("https://practicetestautomation.com/practice-test-login/");
//     await page.locator("//input[@id='username']").fill("student");
//     await page.locator("//input[@id='password']").fill("Password123");
//     await page.locator("//button[@id='submit']").click();
//     const url = page.url();
//     await expect (url).toContain("/practicetestautomation.com/logged-in-successfully/");
//     await expect (page.locator("//h1")).toHaveText("Logged In Successfully");
//     await expect (page.locator("//a[@class='wp-block-button__link has-text-color has-background has-very-dark-gray-background-color']")).toBeVisible();
//  });
 const { test, expect } = require('@playwright/test');

test.describe("Login Tests", () => {
    
    // This runs before every test, saving you lines of code
    test.beforeEach(async ({ page }) => {
        await page.goto("https://practicetestautomation.com/practice-test-login/");
    });

    test("Test successful login", async ({ page }) => {
        // Use getByLabel for cleaner code
        await page.getByLabel("Username").fill("student");
        await page.getByLabel("Password").fill("Password123");
        await page.getByRole("button", { name: "Submit" }).click();

        await expect(page).toHaveURL(/logged-in-successfully/);
        await expect(page.getByRole("heading", { name: "Logged In Successfully" })).toBeVisible();
        await expect(page.getByRole("link", { name: "Log out" })).toBeVisible();
    });

    test("Test unsuccessful with negative username", async ({ page }) => {
        await page.getByLabel("Username").fill("incorrectUser");
        await page.getByLabel("Password").fill("Password123");
        await page.getByRole("button", { name: "Submit" }).click();

        const errorMessage = page.locator("#error");
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toContainText("Your username is invalid!");
    });

    test("Negative Password test", async ({ page }) => {
        await page.getByLabel("Username").fill("student");
        await page.getByLabel("Password").fill("incorrectPassword");
        await page.getByRole("button", { name: "Submit" }).click();

        // Using simple CSS selector #error is better than XPath
        await expect(page.locator("#error")).toContainText("Your password is invalid!");
    });
    test("logout test", async ({ page }) => {
        await page.getByLabel("Username").fill("student");
        await page.getByLabel("Password").fill("Password123");
        await page.getByRole("button", { name: "Submit" }).click();
        await page.getByRole("link", { name: "Log out" }).click();
        await expect(page).toHaveURL(/practice-test-login/);
    });
});
