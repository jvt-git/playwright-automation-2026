import { test, expect } from '@playwright/test';

test.describe('Authentication and session behavior', () => {
  test('Reject credentials for an unknown account without account enumeration', async ({ page }) => {
    // 1. Open the login page for a fresh, logged-out context.
    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('store-login-form')).toBeVisible();

    // 2. Submit a unique unregistered email and verify the generic rejection response.
    const unknownEmail = `unknown-${Date.now()}@example.test`;
    await page.getByTestId('login-email').fill(unknownEmail);
    await page.getByTestId('login-password').fill('non-sensitive-test-value');
    await page.getByTestId('login-submit-btn').click();

    await expect(page.getByTestId('login-error-msg')).toHaveText('Invalid email or password.');
    await expect(page.getByTestId('store-login-form')).toBeVisible();
    await expect(page).toHaveURL('http://localhost:3000/store/login');
  });
});
