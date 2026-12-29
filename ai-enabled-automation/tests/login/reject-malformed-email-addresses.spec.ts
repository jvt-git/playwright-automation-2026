import { test, expect } from '@playwright/test';

test.describe('Login validation and submission', () => {
  test('Reject malformed email addresses', async ({ page }) => {
    // 1. Open the login page and verify the form is ready for malformed-email cases.
    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('store-login-form')).toBeVisible();

    // 2. Submit malformed email variants with a non-empty password and require clear feedback for each.
    const email = page.getByTestId('login-email');
    const password = page.getByTestId('login-password');
    const emailError = page.getByTestId('err-login-email');

    for (const invalidEmail of ['malformed-email', 'user@', 'user name@example.com']) {
      await email.fill(invalidEmail);
      await password.fill('non-sensitive-test-value');
      await page.getByTestId('login-submit-btn').click();
      await expect(emailError).toBeVisible();
      await expect(page.getByTestId('store-login-form')).toBeVisible();
      await expect(page).toHaveURL('http://localhost:3000/store/login');
    }
  });
});
