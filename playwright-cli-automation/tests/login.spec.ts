import { test, expect } from '@playwright/test';

test('sign in with an existing account', async ({ page }) => {
  await page.goto('http://localhost:3000/store/login');

  await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible();

  await page.getByTestId('login-email').fill('john.doe.jvt1234@gmail.com');
  await page.getByTestId('login-password').fill('Test@1234');
  await page.getByTestId('login-submit-btn').click();

  await expect(page).toHaveURL('http://localhost:3000/store/login');
  await expect(page.getByRole('button', { name: 'Account menu' })).toContainText('John');
});
