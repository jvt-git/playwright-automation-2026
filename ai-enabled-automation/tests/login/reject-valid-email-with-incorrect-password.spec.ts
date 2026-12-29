import { test, expect } from '@playwright/test';

const email = process.env.LOGIN_TEST_EMAIL;

test.describe('Authentication and session behavior', () => {
  test('Reject a valid email with an incorrect password', async ({ page }) => {
    test.skip(!email, 'Set LOGIN_TEST_EMAIL to a known active test-account email.');
    if (!email) return;

    // 1. Open the login page and verify the user starts unauthenticated.
    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('store-login-form')).toBeVisible();

    // 2. Submit the known email with an incorrect password and verify generic rejection without credential exposure.
    const incorrectPassword = 'incorrect-test-password';
    await page.getByTestId('login-email').fill(email);
    await page.getByTestId('login-password').fill(incorrectPassword);
    await page.getByTestId('login-submit-btn').click();

    const error = page.getByTestId('login-error-msg');
    await expect(error).toHaveText('Invalid email or password.');
    await expect(error).not.toContainText(incorrectPassword);
    await expect(page.getByTestId('store-login-form')).toBeVisible();
    await expect(page).toHaveURL('http://localhost:3000/store/login');
    await expect(page).not.toHaveURL(new RegExp(encodeURIComponent(incorrectPassword)));
  });
});
