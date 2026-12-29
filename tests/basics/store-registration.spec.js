const { test } = require("@playwright/test");
const { StoreRegistrationPage } = require("../../pages/StoreRegistrationPage");

const MINIMUM_PASSWORD = "Abcdef12";

function uniqueEmail() {
    return `playwright.registration.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@gmail.com`;
}

function validRegistrationData(overrides = {}) {
    const password = overrides.password || MINIMUM_PASSWORD;

    return {
        firstName: "Playwright",
        lastName: "Test User",
        email: uniqueEmail(),
        password,
        confirmPassword: password,
        ...overrides
    };
}

test.describe("eStore account registration", () => {
    let registrationPage;

    test.beforeEach(async ({ page }) => {
        registrationPage = new StoreRegistrationPage(page);
        await registrationPage.open();
    });

    test("shows the registration form and optional contact fields", async () => {
        await registrationPage.expectFormVisible();
    });

    test("shows errors when required fields are empty", async () => {
        await registrationPage.submit();

        for (const field of ["firstName", "lastName", "email", "password", "terms", "gdprConsent"]) {
            await registrationPage.expectValidationError(field);
        }
        await registrationPage.expectRegistrationPage();
    });

    test("rejects an invalid email address", async () => {
        await registrationPage.fillForm(validRegistrationData({ email: "not-an-email" }));
        await registrationPage.acceptRequiredConsents();
        await registrationPage.submit();

        await registrationPage.expectValidationError("email");
        await registrationPage.expectRegistrationPage();
    });

    test("rejects an email address from a non-public domain", async () => {
        await registrationPage.fillForm(validRegistrationData({ email: `qa.${Date.now()}@example.com` }));
        await registrationPage.acceptRequiredConsents();
        await registrationPage.submit();

        await registrationPage.expectPublicEmailAlert();
        await registrationPage.expectRegistrationPage();
    });

    test("rejects a password shorter than eight characters", async () => {
        await registrationPage.fillForm(validRegistrationData({ password: "Abc1234" }));
        await registrationPage.acceptRequiredConsents();
        await registrationPage.submit();

        await registrationPage.expectValidationError("password");
        await registrationPage.expectRegistrationPage();
    });

    test("rejects passwords that do not match", async () => {
        await registrationPage.fillForm(validRegistrationData({ confirmPassword: "Different123" }));
        await registrationPage.acceptRequiredConsents();
        await registrationPage.submit();

        await registrationPage.expectValidationError("confirmPassword");
        await registrationPage.expectRegistrationPage();
    });

    test("requires a confirmation when a password is entered", async () => {
        await registrationPage.fillForm(validRegistrationData({ confirmPassword: "" }));
        await registrationPage.acceptRequiredConsents();
        await registrationPage.submit();

        await registrationPage.expectValidationError("confirmPassword");
        await registrationPage.expectRegistrationPage();
    });

    test("requires acceptance of the terms", async () => {
        await registrationPage.fillForm(validRegistrationData());
        await registrationPage.acceptPrivacyConsent();
        await registrationPage.submit();

        await registrationPage.expectValidationError("terms");
        await registrationPage.expectRegistrationPage();
    });

    test("requires GDPR consent", async () => {
        await registrationPage.fillForm(validRegistrationData());
        await registrationPage.acceptTerms();
        await registrationPage.submit();

        await registrationPage.expectValidationError("gdprConsent");
        await registrationPage.expectRegistrationPage();
    });

    test("rejects a first name containing only whitespace", async () => {
        await registrationPage.fillForm(validRegistrationData({ firstName: "   " }));
        await registrationPage.acceptRequiredConsents();
        await registrationPage.submit();

        await registrationPage.expectValidationError("firstName");
        await registrationPage.expectRegistrationPage();
    });

    test("creates an account with the minimum-length password and optional fields blank", async () => {
        const registration = validRegistrationData();
        await registrationPage.fillForm(registration);
        await registrationPage.acceptRequiredConsents();
        await registrationPage.submit();

        await registrationPage.expectSuccessfulRegistration(registration.firstName);
    });
});
