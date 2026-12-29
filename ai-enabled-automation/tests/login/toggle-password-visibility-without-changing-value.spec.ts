import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login page and controls', () => {
  test('Toggle password visibility without changing the entered value', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify the password is masked initially.
    await loginPage.goto();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

    // 2. Enter a non-sensitive test string, toggle visibility twice, and verify the value and form state.
    const testPassword = 'visibility-test-value';
    await loginPage.passwordInput.fill(testPassword);
    await loginPage.togglePasswordVisibility();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
    await expect(loginPage.passwordInput).toHaveValue(testPassword);

    await loginPage.togglePasswordVisibility();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.passwordInput).toHaveValue(testPassword);
    await expect(loginPage.form).toBeVisible();
  });
});
