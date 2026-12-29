import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login page and controls', () => {
  test('Display password reset demo information', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify the Forgot password link is visible.
    await loginPage.goto();
    await expect(loginPage.forgotPasswordLink).toBeVisible();

    // 2. Accept the demo alert and verify its message and that the login form remains available.
    const alertHandled = loginPage.page.waitForEvent('dialog').then(async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toContain('Password reset: check your email');
      expect(dialog.message()).toContain('demo mode');
      expect(dialog.message()).toContain('no email sent');
      await dialog.accept();
    });

    await loginPage.forgotPasswordLink.click();
    await alertHandled;
    await expect(loginPage.form).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();
  });
});
