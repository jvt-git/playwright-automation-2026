import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Resilience and credential safety', () => {
  test('Keep password input masked and credentials out of browser navigation', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify password input is masked by default.
    await loginPage.goto();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

    // 2. Fill non-sensitive credentials and verify they remain masked and out of the URL.
    const email = 'security-check@example.test';
    const testPassword = 'security-check-password';
    await loginPage.fillCredentials(email, testPassword);

    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.passwordInput).toHaveValue(testPassword);
    await expect(loginPage.page).toHaveURL(LoginPage.url);
    await expect(loginPage.page).not.toHaveURL(new RegExp(encodeURIComponent(email)));
    await expect(loginPage.page).not.toHaveURL(new RegExp(encodeURIComponent(testPassword)));
  });
});
