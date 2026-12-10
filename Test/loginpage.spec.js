// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Login Page Tests', () => {
  test('test case 01: navigate to this url', async ({ page }) => {
    await page.goto('https://accounts.konfhub.com/login?redirect=KonfhubEvent&redirectToRoute=/');
    
    // Wait for page to load
    await page.waitForLoadState('networkidle');
    
    // Enter email
    await page.fill('input[placeholder="Enter your email"]', 'qa@konfhub.com');
    
    // Enter password
    await page.fill('input[placeholder="Enter your password"]', 'QaTest@1234');
    
    // Check "I am not a robot" checkbox
    await page.check('input[type="checkbox"]');
    
    // Wait for reCAPTCHA to process
    await page.waitForTimeout(3000);
    
    // Click sign in button
    await page.click('button:has-text("Sign In")');
    
    await page.waitForTimeout(5000);
  });
});
