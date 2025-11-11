import { test, expect } from '@playwright/test';

test('ThinkBridge website test', async ({ page }) => {
  test.setTimeout(60000);

  await page.goto('https://www.thinkbridge.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });

  // Wait for link to appear
  await page.waitForSelector('text=Explore Opportunities', { timeout: 30000 });

  // Debug screenshot
  await page.screenshot({ path: 'before_click.png', fullPage: true });

  // Click using text locator
  await page.getByText('Explore Opportunities', { exact: false }).click();

  await page.waitForSelector('text=Read more');
  await page.getByText('Read more', { exact: false }).first().click();

  const page1Promise = page.waitForEvent('popup');
  await page.getByText('Apply now', { exact: false }).click();
  const page1 = await page1Promise;

  await expect(page1).toHaveURL(/apply/);
});