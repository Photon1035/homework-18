import { test, expect } from "@playwright/test";
import { SearchResultsPage } from "./pages/SearchResultsPage";

test.describe("Automation Exercise Product Search", () => {
  let searchResultsPage: SearchResultsPage;

  test.beforeEach(async ({ page }) => {
    searchResultsPage = new SearchResultsPage(page);
    await searchResultsPage.openProductsPage();
  });

  test("should display search input on products page", async () => {
    const isVisible = await searchResultsPage.isSearchInputVisible();
    expect(isVisible).toBe(true);
  });

  test("should show all products heading by default", async () => {
    const heading = await searchResultsPage.getHeadingText();
    expect(heading.toLowerCase()).toContain("all products");
  });

  test("should show results for valid query", async () => {
    await searchResultsPage.search("dress");

    const hasResults = await searchResultsPage.hasResults();
    expect(hasResults).toBe(true);
  });

  test("should show searched products heading after search", async () => {
    await searchResultsPage.search("tshirt");

    const heading = await searchResultsPage.getHeadingText();
    expect(heading.toLowerCase()).toContain("searched products");
  });

  test("should display more than one product card for broad query", async () => {
    await searchResultsPage.search("top");

    const count = await searchResultsPage.getProductCount();
    expect(count).toBeGreaterThan(1);
  });

  test("should display first product name as non-empty string", async () => {
    await searchResultsPage.search("jeans");

    const name = await searchResultsPage.getFirstProductName();
    expect(name.length).toBeGreaterThan(0);
  });

  test("should navigate to search results url", async ({ page }) => {
    await searchResultsPage.search("saree");

    expect(page.url()).toContain("/products?search=");
  });
});
