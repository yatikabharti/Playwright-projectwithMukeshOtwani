const{test, expect} = require('@playwright/test');
const LoginPage=require('../pages/loginPage')// import class into test spec file
const HomePage=require('../pages/homepage')

test.describe('', ()=>{
test('Login with Vaild Creds',async({page})=>{
    await page.goto('https://freelance-learn-automation.vercel.app/login')
const loginpage=new LoginPage(page)
await loginpage.loginToApplication("admin@email.com", "admin@123")

const homepage=new HomePage(page)
await homepage.VerifyManageOption()
await homepage.LogoutFromApplication()

await loginpage.verifyLoginPageHeadder();
})
})
