const { test, expect } = require('@playwright/test');

const REGISTER_URL = 'http://localhost:3000/store/register';
const MINIMUM_PASSWORD = 'Abcdef12';

function uniqueEmail() {
    return `playwright.registration.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@gmail.com`;
}

async function openRegistration(page) {
    await page.goto(REGISTER_URL);
    await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();
}

async function fillValidRegistration(page, options = {}) {
    const password = options.password || MINIMUM_PASSWORD;
    const confirmPassword = options.confirmPassword === undefined ? password : options.confirmPassword;

    await page.getByLabel('First name').fill(options.firstName || 'Playwright');
    await page.getByLabel('Last name').fill('Test User');
    await page.getByLabel('Email address').fill(options.email || uniqueEmail());
    await page.getByLabel('Password', { exact: true }).fill(password);
    await page.getByLabel('Confirm password', { exact: true }).fill(confirmPassword);
}

async function checkConsent(page, consentName) {
    await page.getByRole('checkbox', { name: consentName }).check();
}

test.describe('eStore account registration', () => {
    test('shows the registration form and optional contact fields', async ({ page }) => {
        await openRegistration(page);

        await expect(page.getByRole('form', { name: 'Account registration form' })).toBeVisible();
        await expect(page.getByLabel('Phone number')).toBeVisible();
        await expect(page.getByLabel('Date of birth')).toBeVisible();
        await expect(page.getByRole('button', { name: 'Create account' })).toBeVisible();
    });

    test('shows errors when required fields are empty', async ({ page }) => {
        await openRegistration(page);
        await page.getByRole('button', { name: 'Create account' }).click();

        for (const field of ['firstName', 'lastName', 'email', 'password', 'terms', 'gdprConsent']) {
            await expect(page.getByTestId(`err-${field}`)).toBeVisible();
        }
        await expect(page).toHaveURL(REGISTER_URL);
    });

    test('rejects an invalid email address', async ({ page }) => {
        await openRegistration(page);
        await fillValidRegistration(page, { email: 'not-an-email' });
        await checkConsent(page, 'I agree to the terms and conditions');
        await checkConsent(page, 'I consent to processing of my personal data as described in the Privacy Policy');

        await page.getByRole('button', { name: 'Create account' }).click();

        await expect(page.getByTestId('err-email')).toBeVisible();
        await expect(page).toHaveURL(REGISTER_URL);
    });

    test('rejects an email address from a non-public domain', async ({ page }) => {
        await openRegistration(page);
        await fillValidRegistration(page, { email: `qa.${Date.now()}@example.com` });
        await checkConsent(page, 'I agree to the terms and conditions');
        await checkConsent(page, 'I consent to processing of my personal data as described in the Privacy Policy');

        await page.getByRole('button', { name: 'Create account' }).click();

        await expect(page.getByRole('alert')).toHaveText(/valid public email address/i);
        await expect(page).toHaveURL(REGISTER_URL);
    });

    test('rejects a password shorter than eight characters', async ({ page }) => {
        await openRegistration(page);
        await fillValidRegistration(page, { password: 'Abc1234' });
        await checkConsent(page, 'I agree to the terms and conditions');
        await checkConsent(page, 'I consent to processing of my personal data as described in the Privacy Policy');

        await page.getByRole('button', { name: 'Create account' }).click();

        await expect(page.getByTestId('err-password')).toBeVisible();
        await expect(page).toHaveURL(REGISTER_URL);
    });

    test('rejects passwords that do not match', async ({ page }) => {
        await openRegistration(page);
        await fillValidRegistration(page, { confirmPassword: 'Different123' });
        await checkConsent(page, 'I agree to the terms and conditions');
        await checkConsent(page, 'I consent to processing of my personal data as described in the Privacy Policy');

        await page.getByRole('button', { name: 'Create account' }).click();

        await expect(page.getByTestId('err-confirmPassword')).toBeVisible();
        await expect(page).toHaveURL(REGISTER_URL);
    });

    test('requires a confirmation when a password is entered', async ({ page }) => {
        await openRegistration(page);
        await fillValidRegistration(page, { confirmPassword: '' });
        await checkConsent(page, 'I agree to the terms and conditions');
        await checkConsent(page, 'I consent to processing of my personal data as described in the Privacy Policy');

        await page.getByRole('button', { name: 'Create account' }).click();

        await expect(page.getByTestId('err-confirmPassword')).toBeVisible();
        await expect(page).toHaveURL(REGISTER_URL);
    });

    test('requires acceptance of the terms', async ({ page }) => {
        await openRegistration(page);
        await fillValidRegistration(page);
        await checkConsent(page, 'I consent to processing of my personal data as described in the Privacy Policy');

        await page.getByRole('button', { name: 'Create account' }).click();

        await expect(page.getByTestId('err-terms')).toBeVisible();
        await expect(page).toHaveURL(REGISTER_URL);
    });

    test('requires GDPR consent', async ({ page }) => {
        await openRegistration(page);
        await fillValidRegistration(page);
        await checkConsent(page, 'I agree to the terms and conditions');

        await page.getByRole('button', { name: 'Create account' }).click();

        await expect(page.getByTestId('err-gdprConsent')).toBeVisible();
        await expect(page).toHaveURL(REGISTER_URL);
    });

    test('rejects a first name containing only whitespace', async ({ page }) => {
        await openRegistration(page);
        await fillValidRegistration(page, { firstName: '   ' });
        await checkConsent(page, 'I agree to the terms and conditions');
        await checkConsent(page, 'I consent to processing of my personal data as described in the Privacy Policy');

        await page.getByRole('button', { name: 'Create account' }).click();

        await expect(page.getByTestId('err-firstName')).toBeVisible();
        await expect(page).toHaveURL(REGISTER_URL);
    });

    test('creates an account with the minimum-length password and optional fields blank', async ({ page }) => {
        await openRegistration(page);
        const email = uniqueEmail();
        await fillValidRegistration(page, { email, password: MINIMUM_PASSWORD });
        await checkConsent(page, 'I agree to the terms and conditions');
        await checkConsent(page, 'I consent to processing of my personal data as described in the Privacy Policy');

        await page.getByRole('button', { name: 'Create account' }).click();

        await expect(page).toHaveURL(/\/store$/);
        await expect(page.getByRole('heading', { name: 'Top Electronics & Gadgets Deals' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Account menu' })).toContainText('Playwright');
    });
});
