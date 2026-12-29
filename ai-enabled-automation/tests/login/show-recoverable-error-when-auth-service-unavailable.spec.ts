import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Resilience and credential safety', () => {
  test('Show a recoverable error when authentication service is unavailable', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify the form is available before simulating an outage.
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();

    // 2. Abort the login POST, submit non-sensitive credentials, and verify recovery without credential exposure.
    await loginPage.page.route('**/store/login', async (route) => {
      if (route.request().method() === 'POST') {
        await route.abort('failed');
      } else {
        await route.continue();
      }
    });

    const password = 'non-sensitive-test-value';
    await loginPage.fillCredentials('outage-check@example.test', password);
    await loginPage.submit();

    await expect(loginPage.authenticationError).toBeVisible();
    await expect(loginPage.authenticationError).not.toContainText(password);
    await expect(loginPage.page).not.toHaveURL(new RegExp(encodeURIComponent(password)));

    await loginPage.page.unroute('**/store/login');
    await expect(loginPage.form).toBeVisible();
  });
});
