import { test, expect } from '@playwright/test';

test('register a new account', async ({ page }) => {
  await page.goto('http://localhost:3000/store/register');

  await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();

  await page.getByTestId('reg-first-name').fill('John');
  await page.getByTestId('reg-last-name').fill('Doe');
  await page.getByTestId('reg-email').fill('john.doe.jvt1234@gmail.com');
  await page.getByTestId('reg-phone').fill('3442343');
  await page.getByTestId('reg-dob').fill('1995-01-01');
  await page.getByTestId('reg-password').fill('Test@1234');
  await page.getByTestId('reg-confirm-password').fill('Test@1234');
  await page.getByTestId('reg-terms').check();
  await page.getByTestId('reg-gdpr-consent').check();

  await page.getByTestId('reg-submit-btn').click();

  await expect(page).toHaveURL('http://localhost:3000/store/register');
  await expect(page.getByRole('button', { name: 'Account menu' })).toContainText('John');
  
  console.log('Current URL:', page.url());

console.log(
  'Buttons:',
  await page.getByRole('button').allTextContents()
);

console.log(
  'John elements:',
  await page.getByText('John').count()
);
  
  await expect(
    page.getByText(/account has been created successfully|registration successful|successfully registered/i),
  ).toBeVisible();
});
