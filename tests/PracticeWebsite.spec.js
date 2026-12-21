const{test, expect}=require('@playwright/test')

test.describe('Website Automation', ()=>{

test.only('Form Control', async({page})=>{
 await page.goto('https://www.playwrightautomation.com/practice.html#section-text-inputs')
await page.getByRole('textbox',{name:'Name'}).fill('Yatika')
await page.getByPlaceholder('Enter your email').fill('yatikas4@gmail.com')
await page.getByLabel('Address').first().fill('Rohini Sector-18')
await page.getByRole('button', {name:'Submit'}).click();

// Radio Buutons
await page.locator('#gender-male').check();
await expect(page.locator('#gender-male')).toBeChecked()
await expect(page.getByLabel('Non-binary / Prefer not to say')).not.toBeChecked(); 

// Select All Checkboxes

await page.getByLabel('Select All').click();




   })

   test.only('Select Only Even Number Checkboxes', async({page})=>{
      await page.goto('https://www.playwrightautomation.com/practice.html#section-text-inputs')

      const checkBoxes= page.locator('//input[@name="days"]')

      const count =await checkBoxes.count()
      console.log(count);

      for(let i=0; i<count; i++){

           const checkbox=checkBoxes.nth(i);
            const value = await checkbox.getAttribute('value');
if(i%2==1){
       await checkbox.check();
         await expect(checkBoxes.nth(i)).toBeChecked()
         console.log(`Even Checkbox: ${i+1} : ${value} - checked`)
      }
      else{
         
         expect(checkBoxes.nth(i)).not.toBeChecked()
         console.log(`Odd Checkbo: ${i+1} : ${value} - Unchecked`)
      }
   }


   })

})