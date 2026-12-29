import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login page and controls', () => {
  test('Render login form and supporting navigation', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page directly and verify the form, navigation, URL, and logged-out state.
    await loginPage.goto();
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.rememberMeCheckbox).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
    await expect(loginPage.createAccountLink).toBeVisible();
    await expect(loginPage.page).toHaveURL(LoginPage.url);

    // 2. Verify email/password input types, autocomplete, and required-field semantics.
    await expect(loginPage.emailInput).toHaveAttribute('type', 'email');
    await expect(loginPage.emailInput).toHaveAttribute('autocomplete', 'email');
    await expect(loginPage.emailInput).toHaveAttribute('aria-required', 'true');
    await expect(loginPage.passwordInput).toHaveAttribute('autocomplete', 'current-password');
    await expect(loginPage.passwordInput).toHaveAttribute('aria-required', 'true');
  });
});
