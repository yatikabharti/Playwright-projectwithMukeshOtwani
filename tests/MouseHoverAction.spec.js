const { test, expect } = require('@playwright/test')

test('Login test', async({page})=>{
await page.goto('https://freelance-learn-automation.vercel.app/login')

await page.locator('#email1').fill('admin@email.com')
await page.locator('#password1').fill('admin@123')

await page.locator('.submit-btn').click()

await page.locator('.nav-menu-item-manage').hover();


await page.getByRole('link',{name:'manage course'}).click()




})