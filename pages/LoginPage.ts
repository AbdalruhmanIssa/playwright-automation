import { type Locator, type Page } from '@playwright/test';
export class LoginPage {
    readonly page: Page;
    readonly username: Locator;//type of
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {//req constructor
        this.page = page;
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.getByTestId('error');
    }
    //actions
    async open() {
        await this.page.goto('/');
    }

    async login(username: string, password: string) {
        await this.username.fill(username);

        await this.password.fill(password);

        await this.loginButton.click();
    }

}