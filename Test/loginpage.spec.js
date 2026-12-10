// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Login Page Tests', () => {
  test('test case 01: navigate to this url', async ({ page }) => {
    await page.goto('https://accounts.konfhub.com/login?redirect=KonfhubEvent&redirectToRoute=/');
    
    // Wait for page to load
    await page.waitForLoadState('networkidle');
  });
});
