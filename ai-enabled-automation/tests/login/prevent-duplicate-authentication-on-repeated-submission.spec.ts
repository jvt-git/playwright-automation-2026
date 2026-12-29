import { test, expect } from '@playwright/test';

const email = process.env.LOGIN_TEST_EMAIL;
const password = process.env.LOGIN_TEST_PASSWORD;

test.describe('Authentication and session behavior', () => {
  test('Prevent duplicate authentication on repeated submission', async ({ page }) => {
    test.skip(!email || !password, 'Set LOGIN_TEST_EMAIL and LOGIN_TEST_PASSWORD to an active test account.');
    if (!email || !password) return;

    // 1. Open the login page and verify the form is ready.
    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('store-login-form')).toBeVisible();

    // 2. Submit valid credentials with a rapid double-click and verify one coherent authenticated result.
    await page.getByTestId('login-email').fill(email);
    await page.getByTestId('login-password').fill(password);
    await page.getByTestId('login-submit-btn').dblclick();
    await expect(page.getByTestId('store-login-form')).toBeHidden();
    await expect(page.getByTestId('login-error-msg')).toBeHidden();
    await expect(page).not.toHaveURL(/\/store\/login(?:$|[?#])/);
  });
});
