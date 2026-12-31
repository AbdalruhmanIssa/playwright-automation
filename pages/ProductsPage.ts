import { type Locator, type Page } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly cartBadge: Locator;//type of
    readonly sortDropdown: Locator;
    readonly itemPrices: Locator;


    constructor(page: Page) {
        this.page = page;
        this.cartBadge = page.getByTestId('shopping-cart-badge');
        this.sortDropdown = page.getByTestId('product-sort-container');
        this.itemPrices = page.getByTestId('inventory-item-price');
    }
    //actions


    findProductCardByName(product: string): Locator {
        return this.page.getByTestId('inventory-item').filter({ hasText: product });
    }

    async addToCart(product: string) {
        const card = this.findProductCardByName(product);
        await card.getByRole('button', { name: 'Add to cart' }).click();
    }

    async removeFromCart(product: string) {
        const card = this.findProductCardByName(product);
        await card.getByRole('button', { name: 'Remove' }).click();
    }

    async sort(text:string) {
        await this.sortDropdown.selectOption(text);

    }


}