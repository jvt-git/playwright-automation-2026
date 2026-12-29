import { test, expect } from '@playwright/test';

test.describe('Login validation and submission', () => {
  test('Require a password', async ({ page }) => {
    // 1. Open the login page and verify the form is ready for input.
    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('store-login-form')).toBeVisible();

    // 2. Submit with a valid-format email but no password and verify only password-required feedback is shown.
    await page.getByTestId('login-email').fill('password-required@example.test');
    await page.getByTestId('login-submit-btn').click();
    await expect(page.getByTestId('err-login-password')).toBeVisible();
    await expect(page.getByText('Please enter your email')).toBeHidden();
    await expect(page.getByTestId('store-login-form')).toBeVisible();
    await expect(page).toHaveURL('http://localhost:3000/store/login');
  });
});
