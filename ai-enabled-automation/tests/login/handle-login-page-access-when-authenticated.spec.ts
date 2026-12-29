import { test, expect } from '@playwright/test';

const email = process.env.LOGIN_TEST_EMAIL;
const password = process.env.LOGIN_TEST_PASSWORD;

test.describe('Authentication and session behavior', () => {
  test('Handle login page access when already authenticated', async ({ page }) => {
    test.skip(!email || !password, 'Set LOGIN_TEST_EMAIL and LOGIN_TEST_PASSWORD to an active test account.');
    if (!email || !password) return;

    // 1. Sign in, then navigate directly to the login page and verify the authenticated user is not prompted again.
    await page.goto('http://localhost:3000/store/login');
    await page.getByTestId('login-email').fill(email);
    await page.getByTestId('login-password').fill(password);
    await page.getByTestId('login-submit-btn').click();
    await expect(page.getByTestId('store-login-form')).toBeHidden();

    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('store-login-form')).toBeHidden();
    await expect(page).not.toHaveURL(/\/store\/login(?:$|[?#])/);
  });
});
