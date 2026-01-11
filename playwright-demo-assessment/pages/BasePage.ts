import { Page, Locator } from '@playwright/test';


export class BasePage {

    readonly page: Page;

    constructor(page: Page)
    {
        this.page = page;
    }

    async goto(url: string)
    {
        await this.page.goto(url);
    }

   async waitForElement(locator: Locator, timeout  = 10000)
   {
        await locator.waitFor({state: 'visible', timeout});
    }


    async getCurrentUrl() {
        return this.page.url();
    }

    async fillInput(locator: Locator, text: string){
        await locator.waitFor({state: 'visible'});
        await locator.clear();
        await locator.fill(text);
    }

    async clickElement(locator: Locator){
        await locator.waitFor({state: 'visible'});
        await locator.click();
    }


    async getTextContext(locator: Locator){
        await locator.waitFor({state: 'visible'});
        return await locator.textContent() || "";
    }

}