const { test, expect } = require('@playwright/test')

test('Test Auto Suggestions', async ({ page }) => {
    await page.goto('https://www.google.com');
    const searchBox = page.locator("input[name='q']");
    await searchBox.click();
    await searchBox.fill('Mukesh Otwani');

    const suggestions = page.locator("li[role='presentation']");
    await suggestions.first().waitFor();

    const count = await suggestions.count();
    for (let i = 0; i < count; i++) {
        const suggestion = suggestions.nth(i);
        const text = await suggestion.innerText();
        if (text.toLowerCase().includes('playwright')) {
            await suggestion.click();
            break;
        }
    }
});