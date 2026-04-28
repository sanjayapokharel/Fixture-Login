import {Locator, Page, expect} from '@playwright/test'

export class logoutSession{
readonly page: Page;    
readonly logoutButton:Locator;
readonly loginPage: Locator;


constructor(page:Page){
    this.page=page;
    this.logoutButton = page.getByRole('link', { name: 'Logout' })
    this.loginPage = page.locator('div[class="login-form"] h2')
}

async logout(){
await (this.logoutButton).click();
await expect (this.loginPage).toBeVisible();
}

}
