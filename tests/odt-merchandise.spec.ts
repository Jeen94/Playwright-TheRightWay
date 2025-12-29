import {test , expect} from '@playwright/test'
import { LoginPage } from '../pages/login-page';
import { OddsMerchandisePage } from '../pages/odt-merchandise-page';
import { MailPage } from '../pages/mail-page';


test.describe('ODT Merchadise Website' , () => {
   let loginPage : LoginPage;
   let merchandise : OddsMerchandisePage;
   let mail : MailPage;
    test.beforeEach('Open Website' , async({page}) =>{
      loginPage = new LoginPage(page);
      await loginPage.OpenODTWebsite();

    });

test('buy Merchandise 1 ea Success', async({page}) => {
     
    merchandise = new OddsMerchandisePage(page);
    
        await loginPage.login('customer1' , 'password');

    
    
        await merchandise.addMerchandiseToCart();
        await merchandise.GoToCart();
        await merchandise.ClickCheckOut();
        await merchandise.fillInformation('nit' , 'ch' , 'jnn@mailinator.com', '10400')
        await merchandise.clickConfirmToBuy();
        await merchandise.verifyComfirmToBuy();

});
test('buy Merchandise 1 ea and Check email Success and check email', async({page}) => {
     
    merchandise = new OddsMerchandisePage(page);
    mail = new MailPage(page);
    
        await loginPage.login('customer1' , 'password');

    
    
        await merchandise.addMerchandiseToCart();
        await merchandise.GoToCart();
        await merchandise.ClickCheckOut();
        await merchandise.fillInformation('nit' , 'ch' , 'jnn@mailinator.com', '10400')
        await merchandise.clickConfirmToBuy();
        await merchandise.verifyComfirmToBuy();
        await mail.mailBrowser();
        await mail.verifyEmailConfirmOrder('jnn@mailinator.com');
        

});
});