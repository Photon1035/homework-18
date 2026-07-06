import { test, expect, Page } from '@playwright/test';
import { ProductsPage } from './pages/products-page';

test.describe('Automation Exercise Product Search', () => {
    let page: Page;
    let productsPage: ProductsPage;

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
        productsPage = new ProductsPage(page);
        await productsPage.open();
    });

    test.afterAll(async () => {
        await page.close();
    });

    test('should display search input and all products heading by default', async () => {
        await expect(productsPage.searchInput).toBeVisible();

        const heading = await productsPage.getHeadingText();
        expect(heading.toLowerCase()).toContain('all products');
    });

    test('should show results and searched products heading for valid query', async () => {
        await productsPage.search('dress');

        const heading = await productsPage.getHeadingText();
        expect(heading.toLowerCase()).toContain('searched products');

        const count = await productsPage.getProductCount();
        expect(count).toBeGreaterThan(0);
        expect(page.url()).toContain('/products?search=');
    });

    test('should display more than one product card for broad query', async () => {
        await productsPage.search('top');

        const count = await productsPage.getProductCount();
        expect(count).toBeGreaterThan(1);
    });

    test('should display first product name as non-empty string', async () => {
        await productsPage.search('jeans');

        const name = await productsPage.getFirstProductName();
        expect(name.length).toBeGreaterThan(0);
    });
});
