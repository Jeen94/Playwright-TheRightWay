import { expect, Locator, Page } from "@playwright/test";

export class OddsMerchandisePage {
    readonly page: Page;
    readonly addMerchandise : Locator;
    readonly cart : Locator;
    readonly checkOutButton : Locator;
    readonly filedFirstName : Locator;
    readonly filedLastName : Locator;
    readonly filedEmail : Locator;
    readonly filedZipCode : Locator;
    readonly confirmButton : Locator;
    readonly verifyToBuy : Locator;
    
    constructor(page:Page) {
        this.page = page;
        this.addMerchandise = page.getByTestId('add-to-cart-button').first()
        this.cart = page.getByTestId('cart')
        this.checkOutButton = page.getByTestId('checkout-button')
        this.filedFirstName = page.getByTestId('firstname-field')
        this.filedLastName = page.getByTestId('lastname-field')
        this.filedEmail = page.getByTestId('email-field')
        this.filedZipCode = page.getByTestId('zipcode-field')
        this.confirmButton = page.getByTestId('confirm-payment-button')
        this.verifyToBuy = page.getByText('Thank you for your order.')


    }

    async addMerchandiseToCart() {
       await this.addMerchandise.click();
        
    }

    async GoToCart(){
        await this.cart.click();
    }

    async ClickCheckOut(){
        await this.checkOutButton.click();
        

    }
    
    async fillInformation(firstname: string , lastname: string , email: string, zipcode: string){
            await this.filedFirstName.fill(firstname);
            await this.filedLastName.fill(lastname);
            await this.filedEmail.fill(email);
            await this.filedZipCode.fill(zipcode)
        }

    async clickConfirmToBuy(){
        await this.confirmButton.click();
    }
    async verifyComfirmToBuy(){
        await expect(this.verifyToBuy).toBeVisible();
    }
}



    
