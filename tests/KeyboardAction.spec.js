const { test, expect } = require('@playwright/test')

test('Keyboard Actions', async({page})=>{


    await page.goto("https://www.google.com/")

    await page.locator("//textarea[@name='q']").fill("Mukesh Otwani") 
    await page.waitForTimeout(2000)

  
      await page.keyboard.press('Control+C')

  

   
     await page.keyboard.press('Control+V')

       await page.keyboard.press("ArrowDown")


    await page.keyboard.press("Enter")

  
})


test('UI Keyboard Actions', async({page})=>{

    await page.goto('https://www.google.com/')

    await page.locator("//textarea[@name='q']").focus()

    await page.keyboard.type('Yatika Bharti')

    await page.keyboard.press('ArrowLeft')

    await page.keyboard.press('Shift')

    for(let i=0; i<'Bharti'.length; i++)
        {
        await page.keyboard.press('ArrowLeft')
        break;
    }
    await page.keyboard.press("Enter")
    
})