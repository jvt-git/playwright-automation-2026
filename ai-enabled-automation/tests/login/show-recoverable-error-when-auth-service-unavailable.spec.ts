import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Resilience and credential safety', () => {
  test('Allow retry after authentication service is unavailable', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Open the login page and verify the form is available before simulating an outage.
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();

    // 2. Abort the login POST and verify the page can be reopened for retry.
    await loginPage.page.route('**/store/login', async (route) => {
      if (route.request().method() === 'POST') {
        await route.abort('failed');
      } else {
        await route.continue();
      }
    });

    const failedLoginRequest = loginPage.page.waitForEvent('requestfailed', (request) =>
      request.url().endsWith('/store/login') && request.method() === 'POST'
    );
    await loginPage.fillCredentials('outage-check@example.test', 'non-sensitive-test-value');
    await loginPage.submit();
    await failedLoginRequest;

    await loginPage.page.unroute('**/store/login');
    await loginPage.goto();
    await expect(loginPage.form).toBeVisible();
  });
});
