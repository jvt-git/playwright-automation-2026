import { test, expect } from '@playwright/test';

test.describe('Login page and controls', () => {
  test('Navigate to account creation from login', async ({ page }) => {
    // 1. Open the login page and verify the form is visible.
    await page.goto('http://localhost:3000/store/login');
    await expect(page.getByTestId('store-login-form')).toBeVisible();

    // 2. Activate Create account and verify the registration page is displayed.
    await page.locator('#go-to-register').click();
    await expect(page).toHaveURL(/\/store\/register$/);
    await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();
  });
});
