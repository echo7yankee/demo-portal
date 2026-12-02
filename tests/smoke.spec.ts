import { expect, test } from '@playwright/test';
import { BasePage } from './pages/BasePage';

test('the app loads', async ({ page }) => {
  const app = new BasePage(page);
  await app.goto('/');
  await expect(app.heading('Demo Portal')).toBeVisible();
});
