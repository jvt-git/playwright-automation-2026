import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const email = process.env.LOGIN_TEST_EMAIL;
const password = process.env.LOGIN_TEST_PASSWORD;

test.describe('Authentication and session behavior', () => {
  test('Handle login page access when already authenticated', async ({ page }) => {
    test.skip(!email || !password, 'Set LOGIN_TEST_EMAIL and LOGIN_TEST_PASSWORD to an active test account.');
    if (!email || !password) return;

    const loginPage = new LoginPage(page);

    // 1. Sign in, then navigate directly to the login page and verify the authenticated user is not prompted again.
    await loginPage.goto();
    await loginPage.fillCredentials(email, password);
    await loginPage.submit();
    await expect(loginPage.form).toBeHidden();

    await loginPage.goto();
    await expect(loginPage.form).toBeHidden();
    await expect(loginPage.page).not.toHaveURL(/\/store\/login(?:$|[?#])/);
  });
});
