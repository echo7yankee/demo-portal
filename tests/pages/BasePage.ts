import type { Locator, Page } from '@playwright/test';

/** Base page object: locators and actions only. Assertions live in the spec files. */
export class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  heading(name: string): Locator {
    return this.page.getByRole('heading', { name, level: 1 });
  }
}
