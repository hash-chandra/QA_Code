import { test , expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { USERS, ERROR_MESSAGES } from '../utils/testData';

const baseURL = 'https://www.saucedemo.com/';

test.describe(' all login related tests', () => 
    {
        let loginPage: LoginPage;

        test.beforeEach( async ({page}) => {
            loginPage = new LoginPage(page);

            await loginPage.goto(baseURL);
        })

    test(' user should login successfully ', async ({ page }) => 
    {
        await loginPage.enterUsername(USERS.VALID.username);
        await loginPage.enterPassword(USERS.VALID.password);
        await loginPage.clickLogin();

        expect(page.url()).toContain("inventory.html");


    });

     test('user should not be able to login', async ({ page }) => 
    {
        await loginPage.enterUsername(USERS.INVALID.username);
        await loginPage.enterPassword(USERS.INVALID.password);
        await loginPage.clickLogin();

        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toContain(ERROR_MESSAGES.INVALID_CREDS);

    });

});