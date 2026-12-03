import { test, expect } from '@playwright/test';

test('la tienda carga', async ({ page }) => {
  await page.goto('https://orvexia.store');
  await expect(page).toHaveTitle(/ORVEXIA/i);
});
