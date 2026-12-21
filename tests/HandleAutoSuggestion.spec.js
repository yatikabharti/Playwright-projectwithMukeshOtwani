const { test, expect } = require('@playwright/test')

test('Handle AutoSuggestions', async({page})=>{

 await page.goto("https://www.amazon.in/");

 await page.locator("//input[@name='field-keywords']").fill("birthday gift")

 await page.waitForSelector('//div[@class="left-pane-results-container"]')

 await page.keyboard.press('ArrowDown')

 await page.keyboard.press('ArrowDown')

 await page.keyboard.press('Enter')



})

test('Handle AutoSuggestions with Loop', async({page})=>{

 await page.goto("https://www.amazon.in/");

 await page.locator("//input[@name='field-keywords']").fill("Noise")

 await page.waitForSelector('//div[@class="s-suggestion-container"]')

 const elements=await page.$$("//div[@class='left-pane-results-container']//div[@role='button']")


for(let i=0; i<elements.length; i++){

    const value=await elements[i].textContent()
    console.log(value)

   if(value.toLowerCase().includes('noise rep')){

        await elements[i].click()
        break;
    }


}
})


