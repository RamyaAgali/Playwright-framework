//How to perform testing on uploading a file in any application or website
const {test, expect}  = require ('@playwright/test');

 test("File Upload Test", async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/upload");
    //upload file using setinputfiles method
    await page.locator('#file-upload').setInputFiles('./upload/error-context.md');
    await page.locator('#file-submit').click();
    //assertion to verify file is uploaded successfully
    await expect(await page.locator("//h3")).toHaveText("File Uploaded!");

 });