import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('standard user can log in', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('standard_user', 'secret_sauce'); 

    await expect(page).toHaveURL(/inventory/);
});
// both tests 2 and 3 are somewahat similar to 1 just little changes as wanted
test('locked user cant log in', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('locked_out_user', 'secret_sauce'); 

    await expect(loginPage.errorMessage).toContainText('locked out');

});

test('empty username cant log in', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('', 'secret_sauce'); 

    await expect(loginPage.errorMessage).toContainText('Username is required');

});
