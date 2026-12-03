import type { Page } from '@playwright/test';

/** Reads and clears the app's localStorage. No assertions here. */
export class BrowserStorage {
  constructor(private readonly page: Page) {}

  async read(key: string): Promise<string | null> {
    return this.page.evaluate((storageKey) => localStorage.getItem(storageKey), key);
  }

  /** Parsed JSON value for a key, or null when the key is missing. */
  async readJson(key: string): Promise<unknown> {
    const raw = await this.read(key);
    return raw === null ? null : (JSON.parse(raw) as unknown);
  }

  async clear(): Promise<void> {
    await this.page.evaluate(() => localStorage.clear());
  }
}
