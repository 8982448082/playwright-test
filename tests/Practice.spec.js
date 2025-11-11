const { chromium } = require('playwright');

(async () => {
  // Launch Chrome browser (visible)
  const browser = await chromium.launch({
    headless: false,  // 👈 shows Chrome window
    slowMo: 500       // 👈 optional, slows down steps so you can see them
  });

  // Create a new browser tab
  const page = await browser.newPage();

  // Open the website
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Keep browser open for a few seconds to view
  await page.waitForTimeout(5000);

  // Close browser
  await page.fill('#username', 'student');
await page.fill('#password', 'Password123');
await page.click('#submit');
page.waitForTimeout(5000);

await page.screenshot({ path: 'HomePageLogin1.png' });
page.waitForTimeout(10000);

await page.click('#menu-item-18 > a');

await page.waitForEvent('close');

})();