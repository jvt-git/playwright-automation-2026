import { test, expect } from '@playwright/test';

test.describe('Login validation and submission', () => {
  test('Require an email address', async ({ page }) => {
    // 1. Open the login page and verify the form is ready for input.
    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('store-login-form')).toBeVisible();

    // 2. Submit with a password but no email and verify only email-required feedback is shown.
    await page.getByTestId('login-password').fill('non-sensitive-test-value');
    await page.getByTestId('login-submit-btn').click();
    await expect(page.getByTestId('err-login-email')).toBeVisible();
    await expect(page.getByText('Please enter your password')).toBeHidden();
    await expect(page.getByTestId('store-login-form')).toBeVisible();
    await expect(page).toHaveURL('http://localhost:3000/store/login');
  });
});
