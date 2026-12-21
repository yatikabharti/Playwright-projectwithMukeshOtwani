const{test, expect} =require('@playwright/test')

test.use({viewport:{width:1920,height:1080}})
test('Orange HRM Login with valid creds', async({page})=>{
 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

 const page_url= await page.url();
 const page_title= await page.title();

 const username= page.getByPlaceholder('Username')
 await username.fill('Admin')

 const password= page.getByPlaceholder('Password')
 await password.fill('admin123')

 const loginBtn= page.getByRole('button', {name:'Login'})
 await loginBtn.click(); 


 await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')


await page.getByAltText('profile picture').click()
  await page.getByText('Logout').click();

  await expect(page).toHaveURL(page_url)
})

test('Orange HRM Login with Invalid creds', async({page})=>{

 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

 console.log(await page.viewportSize()?.width);
 console.log(await page.viewportSize()?.height);


 await page.getByPlaceholder('Username').fill('hjhghjghh',{delay:200})
await page.getByPlaceholder('Password').fill('erty', {delay:100})
await page.getByRole('button', {name:'Login'}).click()


const errorMsg= await page.locator("//div[@role='alert']").textContent()
console.log(errorMsg)
})

