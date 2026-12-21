const { test, expect } = require('@playwright/test')

test.describe('', () => {
    test('HAndle Multiple Window And Tab', async ({ browser }) => {


        const context = await browser.newContext();

        const page = await context.newPage();

        await page.goto("https://freelance-learn-automation.vercel.app/login");

        const [newTab] = await Promise.all(
            [

                context.waitForEvent("page"),

                page.locator("//a[contains(@href,'twitter')][1]").first().click()

            ]
        )


        await newTab.waitForLoadState();

        console.log(await newTab.title());
        console.log(newTab.url());

        await page.getByPlaceholder("Enter Email").fill("admin@email.com")
        console.log(page.url());
    })



    test('Handle Multiple Tabs', async ({ browser }) => {

        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto('https://www.centilytics.com/');

        const [newTab] = await Promise.all([
            context.waitForEvent('page'),
            page.locator("//a[contains(text(),'Log In')]").click()
        ]);

        await newTab.waitForLoadState();

        console.log(await newTab.title());
        console.log(newTab.url());

        console.log(page.url());

    });


    test.only('Handle Mutiple Window Scenario', async ({ browser }) => {

        const context = await browser.newContext();
        const page = await context.newPage();


        await page.goto('https://www.centilytics.com/')
        const [linkedinTab] = await Promise.all([
            context.waitForEvent('page'),
            page.locator("(//a[@class='social-media linkedin-icon'])[1]").click()
        ])


        const [facebookTab] = await Promise.all([
            context.waitForEvent('page'),
            page.locator("(//a[@class='social-media facebook-icon'])[1]").click()
        ])


        const [twitterTab] = await Promise.all([
            context.waitForEvent('page'),
            page.locator("(//a[@class='social-media twitter-icon'])[1]").click()
        ])

        const [youtubeTab] = await Promise.all(
            [context.waitForEvent('page'),
            page.locator("(//a[@class='social-media youtube-icon'])[1]").click()
            ]
        )

await Promise.all([
 linkedinTab.waitForLoadState(),
        facebookTab.waitForLoadState(),
        twitterTab.waitForLoadState(),
      //  youtubeTab.waitForLoadState()
])

       console.log(linkedinTab.url())
       console.log(facebookTab.url())
       console.log(twitterTab.url())
       console.log(youtubeTab.url())

       await linkedinTab.close()
       await facebookTab.close()
       await twitterTab.close()
      await youtubeTab.close()

       await expect(page).toHaveURL('https://www.centilytics.com/')
       console.log(page.url())


    })




})




