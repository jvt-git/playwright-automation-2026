import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { config } from 'dotenv';

config();

const email = process.env.LOGIN_TEST_EMAIL;
const password = process.env.LOGIN_TEST_PASSWORD;

test.describe('Authentication and session behavior', () => {
  test('Sign in with valid credentials', async ({ page }) => {
    test.skip(!email || !password, 'Set LOGIN_TEST_EMAIL and LOGIN_TEST_PASSWORD to an active test account.');
    if (!email || !password) return;

    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify the account starts unauthenticated.
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();

    // 2. Submit the active account credentials and verify the login redirect and credential safety.
    await loginPage.fillCredentials(email, password);
    const loginResponse = loginPage.waitForLoginResponse();
    await loginPage.submit();
    if ((await loginResponse).status() === 429) {
      test.skip(true, 'The login endpoint is rate-limited; rerun after the limit resets.');
    }
    await expect(loginPage.form).toBeHidden();
    await expect(loginPage.page).not.toHaveURL(/\/store\/login(?:$|[?#])/);
    await expect(loginPage.page).not.toHaveURL(new RegExp(encodeURIComponent(email)));
    await expect(loginPage.page).not.toHaveURL(new RegExp(encodeURIComponent(password)));

    await loginPage.gotoStoreHome();
    await expect(loginPage.page).toHaveURL(LoginPage.storeUrl);
  });
});
