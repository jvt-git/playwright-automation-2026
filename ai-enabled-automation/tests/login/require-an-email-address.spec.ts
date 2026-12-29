import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login validation and submission', () => {
  test('Require an email address', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify the form is ready for input.
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();

    // 2. Submit with a password but no email and verify only email-required feedback is shown.
    await loginPage.passwordInput.fill('non-sensitive-test-value');
    await loginPage.submit();
    await expect(loginPage.emailRequiredError).toBeVisible();
    await expect(loginPage.passwordRequiredError).toBeHidden();
    await expect(loginPage.form).toBeVisible();
    await expect(loginPage.page).toHaveURL(LoginPage.url);
  });
});
