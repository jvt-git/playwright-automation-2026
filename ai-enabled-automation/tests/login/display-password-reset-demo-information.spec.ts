import { test, expect } from '@playwright/test';

test.describe('Login page and controls', () => {
  test('Display password reset demo information', async ({ page }) => {
    // 1. Open the login page and verify the Forgot password link is visible.
    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('forgot-password-link')).toBeVisible();

    // 2. Accept the demo alert and verify its message and that the login form remains available.
    const alertHandled = page.waitForEvent('dialog').then(async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toContain('Password reset: check your email');
      expect(dialog.message()).toContain('demo mode');
      expect(dialog.message()).toContain('no email sent');
      await dialog.accept();
    });

    await page.getByTestId('forgot-password-link').click();
    await alertHandled;
    await expect(page.getByTestId('store-login-form')).toBeVisible();
    await expect(page.getByTestId('login-submit-btn')).toBeVisible();
  });
});
