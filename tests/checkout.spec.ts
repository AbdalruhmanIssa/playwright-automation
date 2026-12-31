import { test, expect } from '@playwright/test';

test('Buy one product, from login to finish', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');

    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    const backpack = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Backpack' });

    await backpack.getByRole('button', { name: 'Add to cart' }).click();

    await page.getByTestId('shopping-cart-link').click();

    await page.getByRole('button', { name: 'Checkout' }).click();

    await page.getByPlaceholder('First Name').fill('Randy');

    await page.getByPlaceholder('Last Name').fill('Orton');

    await page.getByPlaceholder('Postal Code').fill('6769');

    await page.getByRole('button', { name: 'Continue' }).click();

    await page.getByRole('button', { name: 'Finish' }).click();

    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
});

test('checkout with no first name', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');

    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button', { name: 'Login' }).click();

    const backpack = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Backpack' });

    await backpack.getByRole('button', { name: 'Add to cart' }).click();

    await page.getByTestId('shopping-cart-link').click();

    await page.getByRole('button', { name: 'Checkout' }).click();

    await page.getByPlaceholder('First Name').fill('');

    await page.getByPlaceholder('Last Name').fill('Orton');

    await page.getByPlaceholder('Postal Code').fill('6769');

    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByTestId('error')).toContainText('First Name is required');
});