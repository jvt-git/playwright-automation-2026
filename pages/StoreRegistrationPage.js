const { expect } = require("@playwright/test");

class StoreRegistrationPage {
    constructor(page) {
        this.page = page;
        this.url = "http://localhost:3000/store/register";
        this.heading = page.getByRole("heading", { name: "Create your account" });
        this.registrationForm = page.getByRole("form", { name: "Account registration form" });
        this.firstNameField = page.getByLabel("First name");
        this.lastNameField = page.getByLabel("Last name");
        this.emailField = page.getByLabel("Email address");
        this.passwordField = page.getByLabel("Password", { exact: true });
        this.confirmPasswordField = page.getByLabel("Confirm password", { exact: true });
        this.phoneNumberField = page.getByLabel("Phone number");
        this.dateOfBirthField = page.getByLabel("Date of birth");
        this.termsCheckbox = page.getByRole("checkbox", { name: "I agree to the terms and conditions" });
        this.privacyConsentCheckbox = page.getByRole("checkbox", {
            name: "I consent to processing of my personal data as described in the Privacy Policy"
        });
        this.createAccountButton = page.getByRole("button", { name: "Create account" });
        this.validationErrors = {
            firstName: page.getByTestId("err-firstName"),
            lastName: page.getByTestId("err-lastName"),
            email: page.getByTestId("err-email"),
            password: page.getByTestId("err-password"),
            confirmPassword: page.getByTestId("err-confirmPassword"),
            terms: page.getByTestId("err-terms"),
            gdprConsent: page.getByTestId("err-gdprConsent")
        };
    }

    async open() {
        await this.page.goto(this.url);
        await expect(this.heading).toBeVisible();
    }

    async expectFormVisible() {
        await expect(this.registrationForm).toBeVisible();
        await expect(this.phoneNumberField).toBeVisible();
        await expect(this.dateOfBirthField).toBeVisible();
        await expect(this.createAccountButton).toBeVisible();
    }

    async fillForm({ firstName, lastName, email, password, confirmPassword }) {
        await this.firstNameField.fill(firstName);
        await this.lastNameField.fill(lastName);
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.confirmPasswordField.fill(confirmPassword);
    }

    async acceptTerms() {
        await this.termsCheckbox.check();
    }

    async acceptPrivacyConsent() {
        await this.privacyConsentCheckbox.check();
    }

    async acceptRequiredConsents() {
        await this.acceptTerms();
        await this.acceptPrivacyConsent();
    }

    async submit() {
        await this.createAccountButton.click();
    }

    async expectValidationError(field) {
        await expect(this.validationErrors[field]).toBeVisible();
    }

    async expectRegistrationPage() {
        await expect(this.page).toHaveURL(this.url);
    }

    async expectPublicEmailAlert() {
        await expect(this.page.getByRole("alert")).toHaveText(/valid public email address/i);
    }

    async expectSuccessfulRegistration(firstName) {
        await expect(this.page).toHaveURL(/\/store$/);
        await expect(this.page.getByRole("heading", { name: "Top Electronics & Gadgets Deals" })).toBeVisible();
        await expect(this.page.getByRole("button", { name: "Account menu" })).toContainText(firstName);
    }
}

module.exports = { StoreRegistrationPage };
