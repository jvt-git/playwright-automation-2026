import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login validation and submission', () => {
  test('Require a password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify the form is ready for input.
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();

    // 2. Submit with a valid-format email but no password and verify only password-required feedback is shown.
    await loginPage.emailInput.fill('password-required@example.test');
    await loginPage.submit();
    await expect(loginPage.passwordRequiredError).toBeVisible();
    await expect(loginPage.emailRequiredError).toBeHidden();
    await expect(loginPage.form).toBeVisible();
    await expect(loginPage.page).toHaveURL(LoginPage.url);
  });
});
