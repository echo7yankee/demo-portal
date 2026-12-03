import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/** The /welcome page. Locators and actions only. */
export class WelcomePage extends BasePage {
  readonly path = '/welcome';

  get signOutButton(): Locator {
    return this.page.getByRole('button', { name: 'Sign out' });
  }

  async open(): Promise<void> {
    await this.goto(this.path);
  }

  async signOut(): Promise<void> {
    await this.signOutButton.click();
  }
}
