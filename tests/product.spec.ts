import { test, expect } from "@playwright/test";
import { SearchResultsPage } from "./pages/SearchResultsPage";
import { ProductPage } from "./pages/ProductPage";

test.describe("Automation Exercise Product Page", () => {
  let productPage: ProductPage;

  test.beforeEach(async ({ page }) => {
    const searchResultsPage = new SearchResultsPage(page);
    productPage = new ProductPage(page);

    await searchResultsPage.openProductsPage();
    await searchResultsPage.openFirstProduct();
  });

  test("should display product title", async () => {
    const title = await productPage.getProductTitle();
    expect(title.length).toBeGreaterThan(0);
  });

  test("should display product price", async () => {
    const price = await productPage.getProductPrice();
    expect(price).toContain("Rs.");
  });

  test("should show Add to Cart button", async () => {
    const isVisible = await productPage.isAddToCartButtonVisible();
    expect(isVisible).toBe(true);
  });

  test("should display product image", async () => {
    const isVisible = await productPage.isProductImageVisible();
    expect(isVisible).toBe(true);
  });

  test("should display product category", async () => {
    const isVisible = await productPage.isCategoryVisible();
    expect(isVisible).toBe(true);
  });

  test("should display product availability", async () => {
    const isVisible = await productPage.isAvailabilityVisible();
    expect(isVisible).toBe(true);
  });
});
