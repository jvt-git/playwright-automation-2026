import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const email = (globalThis as typeof globalThis & {
  process?: { env: Record<string, string | undefined> };
}).process?.env.LOGIN_TEST_EMAIL;

test.describe('Authentication and session behavior', () => {
  test('Reject a valid email with an incorrect password', async ({ page }) => {
    test.skip(!email, 'Set LOGIN_TEST_EMAIL to a known active test-account email.');
    if (!email) return;

    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify the user starts unauthenticated.
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();

    // 2. Submit the known email with an incorrect password and verify generic rejection without credential exposure.
    const incorrectPassword = 'incorrect-test-password';
    await loginPage.fillCredentials(email, incorrectPassword);
    const loginResponse = loginPage.waitForLoginResponse();
    await loginPage.submit();
    if ((await loginResponse).status() === 429) {
      test.skip(true, 'The login endpoint is rate-limited; rerun after the limit resets.');
    }
    await expect(loginPage.authenticationError).toHaveText('Invalid email or password.');
    await expect(loginPage.authenticationError).not.toContainText(incorrectPassword);
    await expect(loginPage.form).toBeVisible();
    await expect(loginPage.page).toHaveURL(LoginPage.url);
    await expect(loginPage.page).not.toHaveURL(new RegExp(encodeURIComponent(incorrectPassword)));
  });
});
