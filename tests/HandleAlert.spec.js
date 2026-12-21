const { test, expect } = require('@playwright/test')

test('Handle Alerts', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    console.log(page.title());


    page.on('dailog',async(d)=>{
        expect(d.type()).toContain("alert");
        expect(d.message()).toContain("I am a JS Alert")
         await d.accept()
    })


await page.locator("//button[text()='Click for JS Alert']").click();

})


test('Handle Confrim Alert', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on('dailog', async(ConfrimAlert)=> {
expect(ConfrimAlert.type()).toContain("confrim")
expect(ConfrimAlert.message()).toContain("I am a JS Confirm")
//await ConfrimAlert.accept();
await ConfrimAlert.dismiss();
    })
    await page.locator("//button[text()='Click for JS Confirm']").click();
})



test('Handle Prompt Box Alert', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on('dialog', async(promptAlert)=>{
        expect(promptAlert.type()).toContain('prompt')
       // await promptAlert.accept("Yatika")
        await promptAlert.dismiss()
    })
    await page.locator("//button[text()='Click for JS Prompt']").click()


})


test('Handle Simple Alert', async({page})=>{
    await page.goto('https://www.playwrightautomation.com/practice.html#section-text-inputs')
page.on('dailog',async(simpleAlert)=>{
    await expect(simpleAlert.message()).toContain('I am an alert box!')
  await simpleAlert.accept()
})
})