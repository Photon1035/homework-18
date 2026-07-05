import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  readonly logo: Locator;
  readonly navigationMenu: Locator;
  readonly productsLink: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.logo = page.locator("div.logo img");
    this.navigationMenu = page.locator("ul.navbar-nav");
    this.productsLink = page.locator("a[href='/products']");
    this.cartLink = page.locator("a[href='/view_cart']").first();
  }

  async open(): Promise<void> {
    await this.navigateTo("https://automationexercise.com/");
  }

  async isLogoVisible(): Promise<boolean> {
    return this.logo.isVisible();
  }

  async isNavigationMenuVisible(): Promise<boolean> {
    return this.navigationMenu.isVisible();
  }

  async isProductsLinkVisible(): Promise<boolean> {
    return this.productsLink.isVisible();
  }

  async isCartLinkVisible(): Promise<boolean> {
    return this.cartLink.isVisible();
  }
}
