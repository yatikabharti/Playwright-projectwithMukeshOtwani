const { test, expect } = require('@playwright/test')

test.skip('Sign Up On Website', async ({ page }) => {

    await page.goto("https://freelance-learn-automation.vercel.app/signup")

    const name = page.getByPlaceholder('Name')
    await name.fill('Yatika')

    const email = page.getByPlaceholder('Email')
    await email.fill('Yatika@56.gmail.com')

    const password = page.getByPlaceholder('Password')
    password.fill('Test@23456')

    // select checkbox

    // await page.locator('.interest').nth(3).click()

      const interestCheckbox = ['JavaScript', 'Playwright', 'SQL'];

    for (const val of interestCheckbox) {

        await page.getByLabel(val).check();

        console.log(`${val} checkbox selected`);
    }

    // Verify all checkboxes
    for (const val of interestCheckbox) {

        await expect(page.getByLabel(val)).toBeChecked();

        console.log(`${val} checkbox verified`);
    }


// Select value from the drop down

    await page.locator('#state').selectOption({index:6})


    await page.locator("#hobbies").selectOption(['Playing', 'Dancing'])

    //await page.waitForTimeout(30000)

    await page.locator(".submit-btn").click

    await page.locator(".subLink").click();

    console.log('Login page')



})



test('Login test', async({page})=>{
await page.goto('https://freelance-learn-automation.vercel.app/login')

await page.locator('#email1').fill('admin@email.com')
await page.locator('#password1').fill('admin@123')

await page.locator('.submit-btn').click()



})






