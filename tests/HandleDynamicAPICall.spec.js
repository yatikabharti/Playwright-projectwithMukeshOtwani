const{test, expect} =require('@playwright/test');
const { count } = require('node:console');

test.describe('',()=>{

test('Handle API Dynamic Call', async({page})=>{
 await page.goto('https://freelance-learn-automation.vercel.app/login')

 await page.locator("//a[@class='subLink']").click();

 await page.waitForLoadState("networkidle")
const count = await page.locator("//input[@type='checkbox']").count()

//Asserstions
expect(count).toBe(5)




    })

})