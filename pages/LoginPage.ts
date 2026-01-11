import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

   readonly usernameInput:Locator;
   readonly passwordInput:Locator;
   readonly loginButton:Locator;
   readonly  errroMessage:Locator;

    constructor(page: Page){
        super(page);

          this.usernameInput = page.locator('[data-test="username"]');
          this.passwordInput =  page.locator('[data-test="username"]');
          this.loginButton =   page.locator('[data-test="login-button"]');
          this.errroMessage =   page.locator('[data-test="error-button"]');
    }

  

    async enterUsername(username: string){
        await this.fillInput(this.usernameInput, username);
    }

     async enterPassword(password: string){
        await this.fillInput(this.passwordInput, password);
    }

    async clickLogin(){
        await this.clickElement(this.loginButton);
    }

    async getErrorMessage(){
        return await this.getTextContext(this.errroMessage);
    }
}