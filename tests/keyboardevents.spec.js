const {test, expect} = require('@playwright/test')

test("Test Keyboard Events", async ({page}) => {
    await page.goto("https://www.google.com");
    await page.locator("textarea[name='q']").type("Playwright Testing");
    await page.keyboard.press("Enter");
    
});