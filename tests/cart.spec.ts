import { test, expect } from '@playwright/test';

test('user can add the Backpack to the cart', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');

    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    const backpack = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Backpack' });

    await backpack.getByRole('button', { name: 'Add to cart' }).click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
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
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');

    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    const backpack = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Backpack' });

    await backpack.getByRole('button', { name: 'Add to cart' }).click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    await page.getByTestId('remove-sauce-labs-backpack').click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
});

