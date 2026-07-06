import { Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';

export class ProductsPage extends BasePage {
    public constructor(page: Page) {
        super(page);
    }

    public get searchInput(): Locator {
        return this.page.locator('input#search_product');
    }

    public get searchButton(): Locator {
        return this.page.locator('button#submit_search');
    }

    public get productCards(): Locator {
        return this.page.locator('div.product-image-wrapper');
    }

    public get productNames(): Locator {
        return this.page.locator('div.productinfo p');
    }

    public get viewProductLinks(): Locator {
        return this.page.locator('a[href*=\'/product_details/\']');
    }

    public get pageHeading(): Locator {
        return this.page.locator('h2.title');
    }

    public async open(): Promise<void> {
        await this.navigateTo('https://automationexercise.com/products');
    }

    public async search(query: string): Promise<void> {
        await this.searchInput.fill(query);
        await this.searchButton.click();
        await this.pageHeading.waitFor({ state: 'visible', timeout: 15000 });
    }

    public async openFirstProduct(): Promise<void> {
        await this.viewProductLinks.first().click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    public async getProductCount(): Promise<number> {
        return this.productCards.count();
    }

    public async getFirstProductName(): Promise<string> {
        await this.productNames.first().waitFor({ state: 'visible', timeout: 10000 });
        return (await this.productNames.first().innerText()).trim();
    }

    public async getHeadingText(): Promise<string> {
        await this.pageHeading.waitFor({ state: 'visible', timeout: 10000 });
        return (await this.pageHeading.innerText()).trim();
    }
}
