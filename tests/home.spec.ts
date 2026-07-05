import { test, expect } from "@playwright/test";
import { HomePage } from "./pages/HomePage";

test.describe("Automation Exercise Home Page", () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.open();
  });

  test("should display the logo", async () => {
    const isVisible = await homePage.isLogoVisible();
    expect(isVisible).toBe(true);
  });

  test("should display the navigation menu", async () => {
    const isVisible = await homePage.isNavigationMenuVisible();
    expect(isVisible).toBe(true);
  });

  test("should display the products link", async () => {
    const isVisible = await homePage.isProductsLinkVisible();
    expect(isVisible).toBe(true);
  });

  test("should display the cart link", async () => {
    const isVisible = await homePage.isCartLinkVisible();
    expect(isVisible).toBe(true);
  });

  test("should have correct page title", async () => {
    const title = await homePage.getTitle();
    expect(title).toContain("Automation Exercise");
  });
});
