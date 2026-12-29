import { test, expect } from '@playwright/test';

const email = process.env.LOGIN_TEST_EMAIL;
const password = process.env.LOGIN_TEST_PASSWORD;

test.describe('Login validation and submission', () => {
  test('Submit credentials with Enter', async ({ page }) => {
    test.skip(!email || !password, 'Set LOGIN_TEST_EMAIL and LOGIN_TEST_PASSWORD to an active test account.');
    if (!email || !password) return;

    // 1. Open the login page and verify the form is visible.
    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('store-login-form')).toBeVisible();

    // 2. Submit the active test account credentials with Enter and verify successful authentication.
    await page.getByTestId('login-email').fill(email);
    await page.getByTestId('login-password').fill(password);
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('store-login-form')).toBeHidden();
    await expect(page).not.toHaveURL(/\/store\/login(?:$|[?#])/);
  });
});
