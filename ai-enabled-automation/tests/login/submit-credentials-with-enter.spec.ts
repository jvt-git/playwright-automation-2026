import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const email = process.env.LOGIN_TEST_EMAIL;
const password = process.env.LOGIN_TEST_PASSWORD;

test.describe('Login validation and submission', () => {
  test('Submit credentials with Enter', async ({ page }) => {
    test.skip(!email || !password, 'Set LOGIN_TEST_EMAIL and LOGIN_TEST_PASSWORD to an active test account.');
    if (!email || !password) return;

    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify the form is visible.
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();

    // 2. Submit the active test account credentials with Enter and verify successful authentication.
    await loginPage.fillCredentials(email, password);
    const loginResponse = loginPage.waitForLoginResponse();
    await loginPage.submitWithEnter();
    if ((await loginResponse).status() === 429) {
      test.skip(true, 'The login endpoint is rate-limited; rerun after the limit resets.');
    }
    await expect(loginPage.form).toBeHidden();
    await expect(loginPage.page).not.toHaveURL(/\/store\/login(?:$|[?#])/);
  });
});
