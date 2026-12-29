import { test, expect } from '@playwright/test';

test.describe('Login page and controls', () => {
  test('Render login form and supporting navigation', async ({ page }) => {
    // 1. Open the login page directly and verify the form, navigation, URL, and logged-out state.
    await page.goto('http://localhost:3000/store/login');

    const email = page.getByRole('textbox', { name: 'Email address' });
    const password = page.getByRole('textbox', { name: 'Password' });

    await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible();
    await expect(email).toBeVisible();
    await expect(password).toBeVisible();
    await expect(password).toHaveAttribute('type', 'password');
    await expect(page.getByRole('checkbox', { name: 'Remember me' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign in to your account' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Forgot password?' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Create account' })).toBeVisible();
    await expect(page).toHaveURL('http://localhost:3000/store/login');

    // 2. Verify email/password input types, autocomplete, and required-field semantics.
    await expect(email).toHaveAttribute('type', 'email');
    await expect(email).toHaveAttribute('autocomplete', 'email');
    await expect(email).toHaveAttribute('aria-required', 'true');
    await expect(password).toHaveAttribute('autocomplete', 'current-password');
    await expect(password).toHaveAttribute('aria-required', 'true');
  });
});
