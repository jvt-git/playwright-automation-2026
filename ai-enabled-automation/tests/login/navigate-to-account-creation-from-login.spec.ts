import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { StoreRegisterPage } from '../pages/StoreRegisterPage';

test.describe('Login page and controls', () => {
  test('Navigate to account creation from login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const registerPage = new StoreRegisterPage(page);

    // 1. Open the login page and verify the form is visible.
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();

    // 2. Activate Create account and verify the registration page is displayed.
    await loginPage.openRegistration();
    await expect(page).toHaveURL(/\/store\/register$/);
    await expect(registerPage.heading).toBeVisible();
  });
});
