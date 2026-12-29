import { test, expect } from '@playwright/test';

const email = process.env.LOGIN_TEST_EMAIL;
const password = process.env.LOGIN_TEST_PASSWORD;

test.describe('Authentication and session behavior', () => {
  test('Sign in with valid credentials', async ({ page }) => {
    test.skip(!email || !password, 'Set LOGIN_TEST_EMAIL and LOGIN_TEST_PASSWORD to an active test account.');
    if (!email || !password) return;

    // 1. Open the login page and verify the account starts unauthenticated.
    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('store-login-form')).toBeVisible();

    // 2. Submit the active account credentials and verify the login redirect and credential safety.
    await page.getByTestId('login-email').fill(email);
    await page.getByTestId('login-password').fill(password);
    await page.getByTestId('login-submit-btn').click();
    await expect(page).not.toHaveURL(/\/store\/login(?:$|[?#])/);
    await expect(page).not.toHaveURL(new RegExp(encodeURIComponent(email)));
    await expect(page).not.toHaveURL(new RegExp(encodeURIComponent(password)));

    await page.goto('http://localhost:3000/store');
    await expect(page).toHaveURL(/\/store\/?$/);
  });
});
