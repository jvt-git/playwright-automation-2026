import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  static readonly url = 'http://localhost:3000/store/login';
  static readonly storeUrl = 'http://localhost:3000/store';

  readonly heading: Locator;
  readonly form: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly passwordVisibilityButton: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly submitButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly createAccountLink: Locator;
  readonly emailRequiredError: Locator;
  readonly passwordRequiredError: Locator;
  readonly authenticationError: Locator;
  readonly invalidEmailError: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Welcome back!' });
    this.form = page.getByTestId('store-login-form');
    this.emailInput = page.getByTestId('login-email');
    this.passwordInput = page.getByTestId('login-password');
    this.passwordVisibilityButton = page.getByTestId('toggle-login-password');
    this.rememberMeCheckbox = page.getByTestId('login-remember');
    this.submitButton = page.getByTestId('login-submit-btn');
    this.forgotPasswordLink = page.getByTestId('forgot-password-link');
    this.createAccountLink = page.getByTestId('go-to-register');
    this.emailRequiredError = page.getByTestId('err-login-email');
    this.passwordRequiredError = page.getByTestId('err-login-password');
    this.authenticationError = page.getByTestId('login-error-msg');
    this.invalidEmailError = page.locator('.alert.alert-error');
  }

  async goto() {
    await this.page.goto(LoginPage.url);
  }

  async gotoStoreHome() {
    await this.page.goto(LoginPage.storeUrl);
  }

  async fillCredentials(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
  }

  async submit() {
    await this.submitButton.click();
  }

  waitForLoginResponse() {
    return this.page.waitForResponse((response) =>
      response.url() === LoginPage.url && response.request().method() === 'POST'
    );
  }

  async submitWithEnter() {
    await this.passwordInput.press('Enter');
  }

  async togglePasswordVisibility() {
    await this.passwordVisibilityButton.click();
  }

  async openRegistration() {
    await this.createAccountLink.click();
  }
}
