const { test, expect } = require('@playwright/test');

test.use({viewport: { width: 1920, height: 1080 }});

//command to do retires in cli : npx playwright test viewport.spec.js --headed --retries=2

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
    test('test', async ({ page }) => {
        await page.goto('https://practicetestautomation.com/practice-test-login/');
        await page.getByRole('textbox', { name: 'Username' }).click();
        await page.getByRole('textbox', { name: 'Username' }).fill('student');
        await page.getByRole('textbox', { name: 'Password' }).click();
        await page.getByRole('textbox', { name: 'Password' }).fill('Password12');
        await page.getByRole('button', { name: 'Submit' }).click();
        await page.getByRole('link', { name: 'Log out' }).click();
        await page.getByText('Home Practice Courses Blog Contact open menu Test login This is a simple Login').click();
        await page.locator('#site-title').click();
});
});