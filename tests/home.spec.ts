import { test, expect, Page } from '@playwright/test';
import { HomePage } from './pages/home-page';

test.describe('Automation Exercise Home Page', () => {
    let page: Page;
    let homePage: HomePage;

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
        homePage = new HomePage(page);
        await homePage.open();
    });

    test.afterAll(async () => {
        await page.close();
    });

    test('should display all main home page elements and correct title', async () => {
        await expect(homePage.logo).toBeVisible();
        await expect(homePage.navigationMenu).toBeVisible();
        await expect(homePage.productsLink).toBeVisible();
        await expect(homePage.cartLink).toBeVisible();

        const title = await homePage.getTitle();
        expect(title).toContain('Automation Exercise');
    });
});
