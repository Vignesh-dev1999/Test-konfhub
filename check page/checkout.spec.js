// checkout.spec.js
const { test, expect } = require('@playwright/test');

// Test URL
const TEST_URL = 'https://dev.konfhub.com/viki-testing-7-dec';

test.describe('Checkout Page Tests', () => {

    test.describe.configure({ mode: 'serial' });

    let page;

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
    });

    test.afterAll(async () => {
        await page.close();
    });

    test('TC-01: Navigate to event page and verify page loads', async () => {
      // this the second for 1min
        test.setTimeout(60000);


    console.log('  Navigating to event page...');
    await page.goto(TEST_URL, {
        waitUntil: 'domcontentloaded',
        // this the second for 1min
        timeout: 30000
    });
    await page.waitForTimeout(2000);

    // Verify URL
    const currentUrl = page.url();
    console.log(`  Current URL: ${currentUrl}`);
    expect(currentUrl).toContain('viki-testing-7-dec');

    // Verify page title or header exists
    const pageTitle = await page.title();
    console.log(`  Page Title: ${pageTitle}`);
    expect(pageTitle).toBeTruthy();

    await page.waitForTimeout(2000);

    console.log('  Looking for Register button...');
    const registerButton = page.getByRole('button', { name: 'Register' }).first();
    await expect(registerButton).toBeVisible({ timeout: 10000 });

    console.log('  Clicking Register button...');
    await registerButton.click();
    await page.waitForTimeout(7000);

    console.log('✓ PASS - TC-01: Page loaded successfully');
    });

});