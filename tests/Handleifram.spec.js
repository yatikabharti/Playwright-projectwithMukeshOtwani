const{test, expect}=require('@playwright/test')

test.describe('',()=>{

test('Handle iframe', async({page})=>{

    await page.goto('https://www.playwrightautomation.com/practice.html#section-frame-counting')

    // Count iframe elements
    const frames = await page.locator('iframe').count();

    console.log(`Iframe count: ${frames}`);

    // Get all frames including main frame
    const allFrames = page.frames();

    console.log(`Total frames: ${allFrames.length}`);

    // Print frame name and URL
    for (const frame of allFrames) {

        console.log('Frame Name:', frame.name());
        console.log('Frame URL:', frame.url());

    }
})


test('Handle iframe in Website',async({page})=>{
await page.goto('https://docs.oracle.com/javase/8/docs/api/index.html?overview-summary.html')
 const frames=await page.frameLocator('//frame[@name="packageFrame"]')
// console.log(frames)
 await frames.locator("//span[text()='AbstractDocument.AttributeContext']").click();

})





})