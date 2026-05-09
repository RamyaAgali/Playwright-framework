const {test, expect} = require('@playwright/test');
const { beforeEach } = require('node:test');

// beforeEach(async ({ page }) => {
//     await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
// });
test("Test to handle Alerts", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    await page.locator("button[onclick='jsAlert()']").click();
    page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
        await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");

    });
});
test('test', async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await page.getByText('You clicked: Cancel').click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
});
//  const {test, expect} = require('@playwright/test');

//  test.describe("Alert Handling Tests", () => {
//      test.beforeEach(async ({ page }) => {
//          await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
//      });

//      test("Test to handle Alerts", async ({ page }) => {
//     await page.locator("button[onclick='jsAlert()']").click();
//     page.on('dialog', async dialog => {
//         console.log(`Dialog message: ${dialog.message()}`);
//         await dialog.accept();
//         await expect(page.locator("#result")).toHaveText("You successfully clicked an alert");

//         });
//     });
//     test('test', async ({ page }) => {
//       page.once('dialog', dialog => {
//         console.log(`Dialog message: ${dialog.message()}`);
//         dialog.dismiss().catch(() => {});
//       });
//       await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
//       await page.getByText('You clicked: Cancel').click();
//       page.once('dialog', dialog => {
//         console.log(`Dialog message: ${dialog.message()}`);
//         dialog.dismiss().catch(() => {});
//       });
//       await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

//     });