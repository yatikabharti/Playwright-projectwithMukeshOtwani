const {expect}=require('@playwright/test')

class HomePage{

constructor(page){
this.page=page
this.menu="//img[@alt='menu']"
this.manageOption="//span[normalize-space()='Manage']"
this.logoutBtn="//button[normalize-space()='Sign out']"

}


    async VerifyManageOption(){
         await expect(this.page.locator(this.manageOption)).toBeVisible()
    }
    async LogoutFromApplication(){
        await this.page.locator(this.menu).click()
       
                await this.page.locator(this.logoutBtn).click()
    
}
}
module.exports=HomePage