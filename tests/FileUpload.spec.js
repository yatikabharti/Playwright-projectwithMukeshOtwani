const { test, expect } = require('@playwright/test')

test.skip('File Upload', async({page})=>{
await page.goto('https://the-internet.herokuapp.com/upload')

await page.locator('#fileinput').setInputFiles("C:\Users\Johney\Downloads\SQT-MT-Q&A.docx");
})