import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login validation and submission', () => {
  test('Reject malformed email addresses', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify the form is ready for malformed-email cases.
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();

    // 2. Submit malformed email variants with a non-empty password and require clear feedback for each.
    for (const invalidEmail of ['malformed-email', 'user@', 'user name@example.com']) {
      await loginPage.emailInput.fill(invalidEmail);
      await loginPage.passwordInput.fill('non-sensitive-test-value');
      await loginPage.submit();
      await expect(loginPage.emailRequiredError).toBeVisible();
      await expect(loginPage.form).toBeVisible();
      await expect(loginPage.page).toHaveURL(LoginPage.url);
    }
  });
});
