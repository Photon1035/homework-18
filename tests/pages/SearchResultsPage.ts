import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SearchResultsPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly viewProductLinks: Locator;
  readonly pageHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator("input#search_product");
    this.searchButton = page.locator("button#submit_search");
    this.productCards = page.locator("div.product-image-wrapper");
    this.productNames = page.locator("div.productinfo p");
    this.viewProductLinks = page.locator("a[href*='/product_details/']");
    this.pageHeading = page.locator("h2.title");
  }

  async openProductsPage(): Promise<void> {
    await this.navigateTo("https://automationexercise.com/products");
  }

  async search(query: string): Promise<void> {
    await this.searchInput.waitFor({ state: "visible", timeout: 15000 });
    await this.searchInput.fill(query);
    await this.searchButton.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async getProductCount(): Promise<number> {
    return this.productCards.count();
  }

  async getFirstProductName(): Promise<string> {
    await this.productNames.first().waitFor({ state: "visible", timeout: 10000 });
    return (await this.productNames.first().innerText()).trim();
  }

  async openFirstProduct(): Promise<void> {
    await this.viewProductLinks.first().waitFor({ state: "visible", timeout: 10000 });
    await this.viewProductLinks.first().click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async hasResults(): Promise<boolean> {
    try {
      await this.productCards.first().waitFor({ state: "visible", timeout: 10000 });
      return (await this.productCards.count()) > 0;
    } catch {
      return false;
    }
  }

  async getHeadingText(): Promise<string> {
    await this.pageHeading.waitFor({ state: "visible", timeout: 10000 });
    return (await this.pageHeading.innerText()).trim();
  }

  async isSearchInputVisible(): Promise<boolean> {
    return this.searchInput.isVisible();
  }
}
