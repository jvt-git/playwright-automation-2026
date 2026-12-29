import { test, expect } from '@playwright/test';

test.describe('Authentication and session behavior', () => {
  test('Honor the Remember me choice', async ({ page }) => {
    // 1. Open the login page and verify Remember me starts unchecked.
    await page.goto('http://localhost:3000/store/login');
    const rememberMe = page.getByTestId('login-remember');
    await expect(rememberMe).not.toBeChecked();

    // 2. Select and clear Remember me, verifying each state before submission.
    await rememberMe.check();
    await expect(rememberMe).toBeChecked();
    await rememberMe.uncheck();
    await expect(rememberMe).not.toBeChecked();
  });
});
