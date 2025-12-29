import { Locator, Page , expect } from "@playwright/test";

export class LoginPage  {

    readonly page: Page;
    readonly textFillUserName : Locator;
    readonly textFillPassword : Locator;
    readonly submitButton : Locator;


    constructor(page: Page){
        this.page = page;
        this.textFillUserName = page.getByTestId('login-field');
        this.textFillPassword = page.getByTestId('password-field');
        this.submitButton = page.getByTestId('submit-button');



    }

    async OpenODTWebsite() {
        await this.page.goto('https://merchandise-dev.odds.team/index.html');
    }
    async login(username: string , password: string) {
        await this.textFillUserName.fill(username);
        await this.textFillPassword.fill(password);
        await this.submitButton.click();

    }
    
    async VerrifyLoginSuccess() {
        await expect(this.page.getByTestId('shop-title')).toBeVisible();
    }
}


    