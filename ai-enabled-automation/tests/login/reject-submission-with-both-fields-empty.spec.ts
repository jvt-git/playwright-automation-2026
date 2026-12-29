import { test, expect } from '@playwright/test';

test.describe('Login validation and submission', () => {
  test('Reject submission with both fields empty', async ({ page }) => {
    // 1. Open the login page and verify both credential fields are empty.
    await page.goto('http://localhost:3000/store/login');
    const email = page.getByTestId('login-email');
    const password = page.getByTestId('login-password');
    await expect(email).toBeEmpty();
    await expect(password).toBeEmpty();

    // 2. Submit without values and verify required feedback with no navigation or authentication.
    await page.getByTestId('login-submit-btn').click();
    await expect(page.getByTestId('err-login-email')).toBeVisible();
    await expect(page.getByTestId('err-login-password')).toBeVisible();
    await expect(page.getByTestId('store-login-form')).toBeVisible();
    await expect(page).toHaveURL('http://localhost:3000/store/login');
  });
});
