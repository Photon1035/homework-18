import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductPage extends BasePage {
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly productImage: Locator;
  readonly productCategory: Locator;
  readonly productAvailability: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.locator("div.product-information h2");
    this.productPrice = page.locator("div.product-information span", { hasText: "Rs." }).first();
    this.addToCartButton = page.locator("button.cart");
    this.productImage = page.locator("div.view-product img");
    this.productCategory = page.locator("div.product-information p", { hasText: "Category" });
    this.productAvailability = page.locator("div.product-information p", { hasText: "Availability" });
  }

  async getProductTitle(): Promise<string> {
    await this.productTitle.waitFor({ state: "visible", timeout: 15000 });
    return (await this.productTitle.innerText()).trim();
  }

  async getProductPrice(): Promise<string> {
    await this.productPrice.waitFor({ state: "visible", timeout: 15000 });
    return (await this.productPrice.innerText()).trim();
  }

  async isAddToCartButtonVisible(): Promise<boolean> {
    return this.addToCartButton.isVisible();
  }

  async isProductImageVisible(): Promise<boolean> {
    return this.productImage.isVisible();
  }

  async isCategoryVisible(): Promise<boolean> {
    return this.productCategory.isVisible();
  }

  async isAvailabilityVisible(): Promise<boolean> {
    return this.productAvailability.isVisible();
  }
}
