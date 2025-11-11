import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.getByRole('link', { name: 'Mobiles & Tablets' }).click();
  await page.getByRole('link', { name: 'sd sd' }).first().click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'CMF by Nothing Phone 2 Pro (Orange, 128 GB) Add to Compare CMF by Nothing Phone' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('button', { name: 'Add to cart', exact: true }).click();
});