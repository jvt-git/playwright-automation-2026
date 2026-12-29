import { test, expect } from '@playwright/test';

test.describe('Resilience and credential safety', () => {
  test('Keep password input masked and credentials out of browser navigation', async ({ page }) => {
    // 1. Open the login page and verify password input is masked by default.
    await page.goto('http://localhost:3000/store/login');
    const password = page.getByTestId('login-password');
    await expect(password).toHaveAttribute('type', 'password');

    // 2. Submit non-sensitive test credentials and verify the rejected response does not expose them.
    const email = 'security-check@example.test';
    const testPassword = 'security-check-password';
    await page.getByTestId('login-email').fill(email);
    await password.fill(testPassword);
    await page.getByTestId('login-submit-btn').click();

    const error = page.getByTestId('login-error-msg');
    await expect(error).toHaveText('Invalid email or password.');
    await expect(error).not.toContainText(testPassword);
    await expect(page).toHaveURL('http://localhost:3000/store/login');
    await expect(page).not.toHaveURL(new RegExp(encodeURIComponent(email)));
    await expect(page).not.toHaveURL(new RegExp(encodeURIComponent(testPassword)));
  });
});
