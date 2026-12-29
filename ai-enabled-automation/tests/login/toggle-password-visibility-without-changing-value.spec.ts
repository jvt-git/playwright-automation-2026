import { test, expect } from '@playwright/test';

test.describe('Login page and controls', () => {
  test('Toggle password visibility without changing the entered value', async ({ page }) => {
    // 1. Open the login page and verify the password is masked initially.
    await page.goto('http://localhost:3000/store/login');
    const password = page.getByTestId('login-password');
    await expect(password).toHaveAttribute('type', 'password');

    // 2. Enter a non-sensitive test string, toggle visibility twice, and verify the value and form state.
    const testPassword = 'visibility-test-value';
    await password.fill(testPassword);
    await page.getByTestId('toggle-login-password').click();
    await expect(password).toHaveAttribute('type', 'text');
    await expect(password).toHaveValue(testPassword);

    await page.getByTestId('toggle-login-password').click();
    await expect(password).toHaveAttribute('type', 'password');
    await expect(password).toHaveValue(testPassword);
    await expect(page.getByTestId('store-login-form')).toBeVisible();
  });
});
