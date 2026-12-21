const{test, expect} =require('@playwright/test')

test.describe('', ()=>{
test('Select Odd Number Checkboxes', async({page})=>{
await page.goto('https://www.playwrightautomation.com/practice.html#section-text-inputs')
const checkBoxes= page.locator('//input[@name="days"]');
const count= await checkBoxes.count();
console.log(count)
for(let i=0; i<count; i++){
const checkBox=checkBoxes.nth(i)
const value= await checkBox.getAttribute('value')
if(i%2==1){
    await checkBox.check()
   await expect(checkBoxes.nth(i)).toBeChecked();
   console.log(`Odd: ${i+1}: ${value} - checked`)
}
}
})


test('Select Even places dropdown', async({page})=>{
    await page.goto('https://www.playwrightautomation.com/practice.html#section-text-inputs')
const checkBoxes=page.locator('//input[@name="days"]')
const count =await checkBoxes.count();
console.log(count)

for(let i=0; i<count.length; i++){
    const checkbox=checkBoxes.nth(i);

    const value=await checkbox.getAttribute('value');
    console.log(value)

if(i%2==0){
    await checkbox.check();
    await expect(checkBoxes.nth(i)).toBeChecked()
    console.log(`Even Values: ${i+1}: ${value} - checked`)
}}
})






test('Select Even Number checkboxes With AutoSuggestion List', async({page})=>{
await page.goto('https://www.amazon.in/')
await page.locator('#twotabsearchtextbox').fill('iPohne 15 Pro max')
const resList=page.locator("//div[@class='left-pane-results-container']//div[@role='button']")
for(let i =0; i<resList.length; i++){
    const value= await resList[i].textContent(); 
    console.log(value)
    if(value.toLowerCase().includes('18')){
        await resList[i].click();
        break; 
    }
}







})



test('Select Even Checkboxex and Print uncheck values', async({page})=>{
    await page.goto('https://www.playwrightautomation.com/practice.html#section-text-inputs')
const checkBoxes=await page.locator('//input[@name="days"]')
const count =await checkBoxes.count();

console.log(count)

for(let i=0; i<count; i++){

    if((i+1)%2===0){
        await checkBoxes.nth(i).check();

        const value= await checkBoxes.nth(i).getAttribute('value')
        console.log(`Even Checkbox ${i+1}: ${value}`)
    }
    else{
        await checkBoxes.nth(i).uncheck()
            const value= await checkBoxes.nth(i).getAttribute('value')
        console.log(`Even Checkbox ${i+1}: ${value} - unchecked`)
    }
}

})

})