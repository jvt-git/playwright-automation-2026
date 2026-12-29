import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login validation and submission', () => {
  test('Reject malformed email addresses', async ({ page }) => {
    const loginPage = new LoginPage(page);

    for (const invalidEmail of [
      'malformed-email',
      'user@',
      'user name@example.com'
    ]) {
      // Open a fresh login page for each email
      await loginPage.goto();
      await expect(loginPage.form).toBeVisible();

      // Enter invalid credentials
      await loginPage.emailInput.fill(invalidEmail);
      await loginPage.passwordInput.fill('non-sensitive-test-value');

      // Check validation BEFORE submitting
      const emailInfo = await loginPage.emailInput.evaluate(
        (element: HTMLInputElement) => ({
          value: element.value,
          type: element.type,
          valid: element.validity.valid,
          typeMismatch: element.validity.typeMismatch,
          message: element.validationMessage
        })
      );

      console.log('Testing:', invalidEmail, emailInfo);

      // Verify invalid email format
      expect(
        emailInfo.typeMismatch,
        `Email ${invalidEmail} should be rejected`
      ).toBe(true);

      // Attempt to submit
      await loginPage.submit();

      // Verify user stays on login page
      await expect(loginPage.page).toHaveURL(LoginPage.url);
    }
  });
});
