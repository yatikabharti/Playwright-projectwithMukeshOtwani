const{test, expect}=require('@playwright/test')

test('Handle Multiple Links and Tabs using loop', async({browser})=>{

const context = await browser.newContext();
const page= await context.newPage();

await page.goto("https://www.centilytics.com/")

const links= page.locator("(//div[@class='follow-us-section'])[1]//a")
const count= await links.count();
console.log(count)


for(let i=0; i<count; i++){
    const link= links.nth(i)
    const [newPage] = await Promise.all([

       context.waitForEvent('page'),
       link.click()
    ])
    await newPage.waitForLoadState();
    console.log(await newPage.url())
    console.log(await newPage.title())
}
})