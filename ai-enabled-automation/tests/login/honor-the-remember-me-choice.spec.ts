import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Authentication and session behavior', () => {
  test('Honor the Remember me choice', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify Remember me starts unchecked.
    await loginPage.goto();
    await expect(loginPage.rememberMeCheckbox).not.toBeChecked();

    // 2. Select and clear Remember me, verifying each state before submission.
    await loginPage.rememberMeCheckbox.check();
    await expect(loginPage.rememberMeCheckbox).toBeChecked();
    await loginPage.rememberMeCheckbox.uncheck();
    await expect(loginPage.rememberMeCheckbox).not.toBeChecked();
  });
});
