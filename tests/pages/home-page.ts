import { Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';

export class HomePage extends BasePage {
    public constructor(page: Page) {
        super(page);
    }

    public get logo(): Locator {
        return this.page.locator('div.logo img');
    }

    public get navigationMenu(): Locator {
        return this.page.locator('ul.navbar-nav');
    }

    public get productsLink(): Locator {
        return this.page.locator('a[href=\'/products\']');
    }

    public get cartLink(): Locator {
        return this.page.locator('a[href=\'/view_cart\']').first();
    }

    public async open(): Promise<void> {
        await this.navigateTo('https://automationexercise.com/');
    }
}
