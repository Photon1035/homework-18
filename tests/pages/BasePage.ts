import { Page } from "@playwright/test";

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(path: string): Promise<void> {
    await this.page.goto(path, { waitUntil: "domcontentloaded" });
    await this.dismissConsentIfPresent();
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async dismissConsentIfPresent(): Promise<void> {
    const consentButton = this.page.locator("button.fc-cta-consent, .fc-button.fc-cta-consent");
    try {
      await consentButton.waitFor({ state: "visible", timeout: 4000 });
      await consentButton.click();
    } catch {
      return;
    }
  }
}
