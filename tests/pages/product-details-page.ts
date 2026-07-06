import { Locator, Page } from '@playwright/test';
import { BasePage } from './base-page';

export class ProductDetailsPage extends BasePage {
    public constructor(page: Page) {
        super(page);
    }

    public get productTitle(): Locator {
        return this.page.locator('div.product-information h2');
    }

    public get productPrice(): Locator {
        return this.page.locator('div.product-information span', { hasText: 'Rs.' }).first();
    }

    public get addToCartButton(): Locator {
        return this.page.locator('button.cart');
    }

    public get productImage(): Locator {
        return this.page.locator('div.view-product img');
    }

    public get productCategory(): Locator {
        return this.page.locator('div.product-information p', { hasText: 'Category' });
    }

    public get productAvailability(): Locator {
        return this.page.locator('div.product-information p', { hasText: 'Availability' });
    }

    public async getProductTitle(): Promise<string> {
        await this.productTitle.waitFor({ state: 'visible', timeout: 15000 });
        return (await this.productTitle.innerText()).trim();
    }

    public async getProductPrice(): Promise<string> {
        await this.productPrice.waitFor({ state: 'visible', timeout: 15000 });
        return (await this.productPrice.innerText()).trim();
    }
}
