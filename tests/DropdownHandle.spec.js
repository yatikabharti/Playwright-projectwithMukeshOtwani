const { test, expect } = require('@playwright/test')


test(' Single Select Dropdwon',async({page})=>{

    await page.goto('https://freelance-learn-automation.vercel.app/signup')
// using label
    await page.locator('#state').selectOption({lable:'Tamil Nadu'})
// using value
    await page.locator('#state').selectOption({value:'Puducherry'})
    //using index
await page.locator('#state').selectOption({index:9})

})


test.skip('Dropdown Handle',async({page})=>{

    await page.goto('https://rahulshettyacademy.com/dropdownsPractise/')


    let drop = await page.locator('#ctl00_mainContent_ddl_originStation1').textContent()
   
    console.log(drop)


   await expect(drop.includes('Colombo')).toBeTruthy()

})




