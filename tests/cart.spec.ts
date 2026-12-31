import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';


test('user can add the Backpack to the cart', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('standard_user', 'secret_sauce');

    const productsPage = new ProductsPage(page);

    await productsPage.addToCart('Sauce Labs Backpack');



    await expect(productsPage.cartBadge).toHaveText('1');
});
/*
TEST 5
1. login
2. creating product
3. add it to cart
4. DELETE
5. check if its really deletd
*/
test('user deletes a product', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login('standard_user', 'secret_sauce');

    const productsPage = new ProductsPage(page);

    await productsPage.addToCart('Sauce Labs Backpack');



    await expect(productsPage.cartBadge).toHaveText('1');

    await productsPage.removeFromCart('Sauce Labs Backpack');

    await expect(productsPage.cartBadge).toHaveCount(0);
});

