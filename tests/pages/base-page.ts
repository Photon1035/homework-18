import { Locator, Page } from '@playwright/test';

export class BasePage {
    protected readonly page: Page;

    protected constructor(page: Page) {
        this.page = page;
    }

    private get consentButton(): Locator {
        return this.page.locator('button.fc-cta-consent');
    }

    private get header(): Locator {
        return this.page.locator('#header');
    }

    public async navigateTo(path: string): Promise<void> {
        await this.page.goto(path, { waitUntil: 'domcontentloaded' });
        await this.header.waitFor({ state: 'visible', timeout: 15000 });
        if (await this.consentButton.isVisible()) {
            await this.consentButton.click();
        }
    }

    public async getTitle(): Promise<string> {
        return this.page.title();
    }
}
