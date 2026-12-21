const { test, expect } = require('@playwright/test')

test.only('Testing E2E page', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/locatorspractice/")
    const url = await page.url();
    const title = await page.title();
    console.log("Website Url is ", url)
    console.log("Website Title is ", title)

    const pageTitle = await page.locator("//h1").first().textContent()
    console.log(pageTitle)

    const userName = page.getByPlaceholder("Username")
    await userName.fill("Test@123gmail.com")
    const password = page.getByPlaceholder("Password")
    await password.fill("rahulshettyacademy")
    const signInBtn = page.getByRole('button', { name: 'Sign In' })
    await signInBtn.click()

    const testHeading=page.locator('p').first().textContent()
   //await expect(testHeading).toHaveText('You are successfully logged in')
    console.log(await testHeading);

    const logoutBtn= page.locator("//button[@class='logout-btn']")
    await logoutBtn.click()



})