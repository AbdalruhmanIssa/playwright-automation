import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
/* TEST 6
1. Log in
2. Choose "Price (low to high)" in the sort dropdown
Expected: the first product has the lowest price
*/
test('Sort Products', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('standard_user', 'secret_sauce');
    const productsPage = new ProductsPage(page);


    await productsPage.sort('Price (low to high)');

    await expect(productsPage.itemPrices.first()).toHaveText('$7.99');
});