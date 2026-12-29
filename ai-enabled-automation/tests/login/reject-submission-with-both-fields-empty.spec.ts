import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login validation and submission', () => {
  test('Reject submission with both fields empty', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify both credential fields are empty.
    await loginPage.goto();
    await expect(loginPage.emailInput).toBeEmpty();
    await expect(loginPage.passwordInput).toBeEmpty();

    // 2. Submit without values and verify required feedback with no navigation or authentication.
    await loginPage.submit();
    await expect(loginPage.emailRequiredError).toBeVisible();
    await expect(loginPage.passwordRequiredError).toBeVisible();
    await expect(loginPage.form).toBeVisible();
    await expect(loginPage.page).toHaveURL(LoginPage.url);
  });
});
