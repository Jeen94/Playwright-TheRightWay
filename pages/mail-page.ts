import { expect, Locator, Page } from "@playwright/test";

export class MailPage {
    readonly page : Page;
    readonly verifyEmailComfirm : Locator;



constructor(page:Page){
    this.page = page;
    this.verifyEmailComfirm = page.locator('#message-page');

}

async mailBrowser() {
    await  this.page.goto('https://mailpit.odds.team/');
}

async verifyEmailConfirmOrder(email : string) {
    await expect(this.verifyEmailComfirm).toContainText(email);

}

}

