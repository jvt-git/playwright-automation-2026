import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Authentication and session behavior', () => {
  test('Reject credentials for an unknown account without account enumeration', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page for a fresh, logged-out context.
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();

    // 2. Submit a unique unregistered email and verify the generic rejection response.
    const unknownEmail = `unknown-${Date.now()}@example.test`;
    await loginPage.fillCredentials(unknownEmail, 'non-sensitive-test-value');
    const loginResponse = loginPage.waitForLoginResponse();
    await loginPage.submit();
    if ((await loginResponse).status() === 429) {
      test.skip(true, 'The login endpoint is rate-limited; rerun after the limit resets.');
    }
    await expect(loginPage.authenticationError).toHaveText('Invalid email or password.');
    await expect(loginPage.form).toBeVisible();
    await expect(loginPage.page).toHaveURL(LoginPage.url);
  });
});
