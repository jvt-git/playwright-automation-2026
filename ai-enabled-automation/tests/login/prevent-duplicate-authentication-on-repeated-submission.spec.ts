import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const email = process.env.LOGIN_TEST_EMAIL;
const password = process.env.LOGIN_TEST_PASSWORD;

test.describe('Authentication and session behavior', () => {
  test('Prevent duplicate authentication on repeated submission', async ({ page }) => {
    test.skip(!email || !password, 'Set LOGIN_TEST_EMAIL and LOGIN_TEST_PASSWORD to an active test account.');
    if (!email || !password) return;

    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify the form is ready.
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();

    // 2. Submit valid credentials with a rapid double-click and verify one coherent authenticated result.
    await loginPage.fillCredentials(email, password);
    const loginResponse = loginPage.waitForLoginResponse();
    await loginPage.submitButton.dblclick();
    if ((await loginResponse).status() === 429) {
      test.skip(true, 'The login endpoint is rate-limited; rerun after the limit resets.');
    }
    await expect(loginPage.form).toBeHidden();
    await expect(loginPage.authenticationError).toBeHidden();
    await expect(loginPage.page).not.toHaveURL(/\/store\/login(?:$|[?#])/);
  });
});
