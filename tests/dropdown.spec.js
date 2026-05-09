const {test, expect} = require('@playwright/test');
const { stat } = require('node:fs');

test("Test dropdown functionality", async ({page}) => {
    await page.goto("https://freelance-learn-automation.vercel.app/signup");

    await page.locator("#state").selectOption({label: "Goa"});

    await page.waitForTimeout(2000);

    await page.locator("//select[@id='state']").selectOption({value: "Maharashtra"});

    await page.waitForTimeout(2000);

    await page.locator('#state').selectOption({index: 5});

    await page.waitForTimeout(2000);
    // verify drpdown contains kerala or not
    const content = await page.locator('#state').textContent();
    console.log(content);
    await expect(content).toContain("Kerala");
    await expect(content.includes("Kerala")).toBeTruthy();

    //how to run a loop in palywright
    let states = await page.$('#state');
    let allElements = await states.$$('option');
    let dbstatus = false;

    for (let i=0; i<allElements.length; i++){
        let element = allElements[i];
        let value =await element.textContent();
        if (value.includes("Rajasthan")){
            dbstatus = true;
            break;
        }
        console.log("value from dropdown " + value);

    }
    await expect(dbstatus).toBeTruthy();
//how to select multi select dropdown
 await page.locator("#hobbies").selectOption(['playing', 'Swimming']);
 await page.waitForTimeout(2000);


});