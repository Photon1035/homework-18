import { test, expect, Page } from '@playwright/test';
import { ProductsPage } from './pages/products-page';
import { ProductDetailsPage } from './pages/product-details-page';

test.describe('Automation Exercise Product Details Page', () => {
    let page: Page;
    let productDetailsPage: ProductDetailsPage;

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
        const productsPage = new ProductsPage(page);
        productDetailsPage = new ProductDetailsPage(page);

        await productsPage.open();
        await productsPage.openFirstProduct();
    });

    test.afterAll(async () => {
        await page.close();
    });

    test('should display product title', async () => {
        const title = await productDetailsPage.getProductTitle();
        expect(title.length).toBeGreaterThan(0);
    });

    test('should display product price', async () => {
        const price = await productDetailsPage.getProductPrice();
        expect(price).toContain('Rs.');
    });

    test('should show add to cart button', async () => {
        await expect(productDetailsPage.addToCartButton).toBeVisible();
    });

    test('should display product image', async () => {
        await expect(productDetailsPage.productImage).toBeVisible();
    });

    test('should display product category and availability', async () => {
        await expect(productDetailsPage.productCategory).toBeVisible();
        await expect(productDetailsPage.productAvailability).toBeVisible();
    });
});
