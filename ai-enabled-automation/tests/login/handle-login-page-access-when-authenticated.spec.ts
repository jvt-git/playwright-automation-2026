import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const env = (globalThis as any).process?.env ?? {};

const email = env.LOGIN_TEST_EMAIL;
const password = env.LOGIN_TEST_PASSWORD;

test.describe('Authentication and session behavior', () => {
  test('Handle login page access when already authenticated', async ({ page }) => {
    test.skip(!email || !password, 'Set LOGIN_TEST_EMAIL and LOGIN_TEST_PASSWORD to an active test account.');
    if (!email || !password) return;

    const loginPage = new LoginPage(page);

    // 1. Sign in, then navigate directly to the login page and verify the authenticated user is not prompted again.
    await loginPage.goto();
    await loginPage.fillCredentials(email, password);
    const loginResponse = loginPage.waitForLoginResponse();
    await loginPage.submit();
    if ((await loginResponse).status() === 429) {
      test.skip(true, 'The login endpoint is rate-limited; rerun after the limit resets.');
    }
    await expect(loginPage.form).toBeHidden();

    await loginPage.goto();
    await expect(loginPage.form).toBeHidden();
    await expect(loginPage.page).not.toHaveURL(/\/store\/login(?:$|[?#])/);
  });
});
