import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export interface SignUpData {
  firstName: string;
  email: string;
  password: string;
}

/** The /signup page. Locators and actions only. */
export class SignUpPage extends BasePage {
  readonly path = '/signup';

  get firstNameInput(): Locator {
    return this.page.getByLabel('First name');
  }

  get emailInput(): Locator {
    return this.page.getByLabel('Email');
  }

  get passwordInput(): Locator {
    return this.page.getByLabel('Password');
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: 'Create account' });
  }

  get alert(): Locator {
    return this.page.getByRole('alert');
  }

  async open(): Promise<void> {
    await this.goto(this.path);
  }

  async fill(data: SignUpData): Promise<void> {
    await this.firstNameInput.fill(data.firstName);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async signUp(data: SignUpData): Promise<void> {
    await this.fill(data);
    await this.submit();
  }
}
