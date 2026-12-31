import { test, expect } from '@playwright/test';

/* TEST 6
1. Log in
2. Choose "Price (low to high)" in the sort dropdown
Expected: the first product has the lowest price
*/
test('Sort Products', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');

    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByTestId('product-sort-container').selectOption('Price (low to high)');

    await expect(page.getByTestId('inventory-item-price').first()).toHaveText('$7.99');
});