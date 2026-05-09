// const { test, expect } = require('@playwright/test');
// // Use the array-based file for iteration
// const testdata = require("../data/testdata.json"); 

// // 1. REMOVE 'async' from describe. Describe blocks must be synchronous.
// test.describe('Data Driven Testing', () => {

//     for (const data of testdata) {
//         // 2. Pass { page } fixture into the test function
//         test(`Login with users ${data.id}`, async ({ page }) => {
            
//             // 3. REMOVE the nested test.describe. 
//             // You cannot put a describe block inside a test block.
//             await page.goto("https://freelance-learn-automation.vercel.app/login");

//             // Using standard CSS selectors instead of XPath for better stability
//             await page.locator('input[name="email1"]').fill(data.username);
//             await page.locator('input[name="password1"]').fill(data.password);
            
//             // Optional: Click the submit button
//             await page.locator('button[type="submit"]').click();
//         });
//     }
// });