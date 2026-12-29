import { test, expect } from '@playwright/test';

test.describe('Resilience and credential safety', () => {
  test('Show a recoverable error when authentication service is unavailable', async ({ page }) => {
    // 1. Open the login page and verify the form is available before simulating an outage.
    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('store-login-form')).toBeVisible();

    // 2. Abort the login POST, submit non-sensitive credentials, and verify recovery without credential exposure.
    await page.route('**/store/login', async (route) => {
      if (route.request().method() === 'POST') {
        await route.abort('failed');
      } else {
        await route.continue();
      }
    });

    const password = 'non-sensitive-test-value';
    await page.getByTestId('login-email').fill('outage-check@example.test');
    await page.getByTestId('login-password').fill(password);
    await page.getByTestId('login-submit-btn').click();

    const error = page.getByRole('alert');
    await expect(error).toBeVisible();
    await expect(error).not.toContainText(password);
    await expect(page).not.toHaveURL(new RegExp(encodeURIComponent(password)));

    await page.unroute('**/store/login');
    await expect(page.getByTestId('store-login-form')).toBeVisible();
  });
});
