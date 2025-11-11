import { test, expect } from '@playwright/test';

const { chromium } = require('playwright');

(async () => {
  // Launch Chrome browser (visible)
  const browser = await chromium.launch({
    headless: false,  // 👈 shows Chrome window
         // 👈 optional, slows down steps so you can see them
  });

  // Create a new browser tab
  const page = await browser.newPage();


  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('This is first test ');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
})();
