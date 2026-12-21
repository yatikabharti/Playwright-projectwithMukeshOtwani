const { test, expect } = require('@playwright/test');
const { text } = require('stream/consumers');

test.describe('Practice Webstie', ()=>{

    test('Handle New Tab Open', async({browser})=>{

        const context= await browser.newContext();

        const page= await context.newPage();

        await page.goto("https://rahulshettyacademy.com/")

        const [newTab]= await Promise.all(
            [

            context.waitForEvent("page"),

            page.locator("//a[text()='Sign Up']").click()
        ]);

        await newTab.waitForLoadState();
           console.log(await newTab.title());
    console.log(newTab.url());

    })

    test('Handle Alert Pop Up', async({page})=>{

        await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

        page.on('dailog', async(alertPopUp)=>{
            expect(alertPopUp.type()).toContain('alert')
            expect(alertPopUp.message()).toContain('Hello , share this practice page and share your knowledge')
            alertPopUp.accept();
        })
        console.log(await page.title())


    })

    test('Handle Confrim PopUP', async({page})=>{

        await page.goto('https://rahulshettyacademy.com/AutomationPractice/')

        page.on('dailog', async(confrimPopUP)=>{
expect(confrimPopUP.type()).toContain('confrim')
expect(confrimPopUP.message()).toContain('Hello , Are you sure you want to confirm?')
await confrimPopUP.dismiss();

        })



    })



    test.only('Text Inputs', async({page})=>{
 await page.goto('https://www.playwrightautomation.com/practice.html#section-text-inputs')
await page.getByRole('textbox',{name:'Name'}).fill('Yatika')
await page.getByPlaceholder('Enter your email').fill('yatikas4@gmail.com')
await page.getByLabel('Address').first().fill('Rohini Sector-18')
await page.getByRole('button', {name:'Submit'}).click();
   })






})