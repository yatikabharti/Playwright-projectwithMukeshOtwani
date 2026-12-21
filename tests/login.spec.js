const {test, expect}=require('@playwright/test')

test('first', async({page})=>{
expect(200).toBe(200)

})

test('UI', async({page})=>{

    await page.goto('https://javascript.info/')

   const pageTitle= await page.title();
   console.log(pageTitle)
})