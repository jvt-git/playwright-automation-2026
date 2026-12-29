# RCV Academy eStore Login Test Plan

## Application Overview

Comprehensive functional, validation, session, and basic security coverage for the login page at http://localhost:3000/store/login. Every scenario starts in a fresh, unauthenticated browser context. Authentication scenarios require a dedicated active test account with known credentials, provisioned independently (for example through the Register page); do not rely on another test's state. Use unique accounts where account setup is needed and clean them up if the environment supports it. A pass requires the stated expected outcomes and no unexpected authentication, navigation, or browser errors; any mismatch, successful authentication with invalid credentials, or exposure of credentials is a failure.

## Test Scenarios

### 1. Login page and controls

**Seed:** `tests/seed.spec.ts`

#### 1.1. Render login form and supporting navigation

**File:** `tests/login/login-page.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open http://localhost:3000/store/login directly.
    - expect: The login page loads without an error and displays the Welcome back heading, email and password fields, Remember me option, Sign In button, Forgot password link, and Create account link.
    - expect: Email and password controls have accessible names; the password field is masked by default.
    - expect: The page remains at the login URL and no authentication session is created.
  2. Inspect the email and password fields and their autocomplete behavior.
    - expect: The email field accepts email input and the password field is configured for current-password autofill.
    - expect: Required fields are clearly identified to users and assistive technology.

#### 1.2. Toggle password visibility without changing the entered value

**File:** `tests/login/login-controls.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page.
    - expect: The password field is masked initially.
  2. Enter a unique non-sensitive test string in the password field and activate the Show or hide password control twice.
    - expect: The first activation displays the entered value; the second masks it again.
    - expect: The password value is unchanged by either activation and the control does not submit the form.

#### 1.3. Navigate to account creation from login

**File:** `tests/login/login-navigation.spec.ts`

**Steps:**
  1. Start a fresh browser context and open the login page.
    - expect: The login form is visible.
  2. Activate Create account.
    - expect: The browser navigates to /store/register and the registration page is displayed.

#### 1.4. Display password reset demo information

**File:** `tests/login/login-controls.spec.ts`

**Steps:**
  1. Start a fresh browser context and open the login page.
    - expect: The Forgot password link is visible.
  2. Activate Forgot password and accept the resulting browser alert.
    - expect: An alert indicates that password reset is demo-only and no email is sent.
    - expect: After dismissing the alert, the login page remains available and no authentication session is created.

### 2. Login validation and submission

**Seed:** `tests/seed.spec.ts`

#### 2.1. Reject submission with both fields empty

**File:** `tests/login/login-validation.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page.
    - expect: Both credential fields are empty.
  2. Activate Sign In without entering values.
    - expect: Inline required-field feedback is shown for email and password.
    - expect: The form does not authenticate or leave the login page.

#### 2.2. Require an email address

**File:** `tests/login/login-validation.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page.
    - expect: The login form is ready for input.
  2. Enter a valid-format password, leave email empty, and activate Sign In.
    - expect: Email-required feedback is shown, password feedback is not incorrectly shown, and authentication does not occur.

#### 2.3. Require a password

**File:** `tests/login/login-validation.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page.
    - expect: The login form is ready for input.
  2. Enter a syntactically valid email address, leave password empty, and activate Sign In.
    - expect: Password-required feedback is shown, email feedback is not incorrectly shown, and authentication does not occur.

#### 2.4. Reject malformed email addresses

**File:** `tests/login/login-validation.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page.
    - expect: The login form is ready for input.
  2. Try malformed email values (for example, missing the @ sign, missing the domain, or containing spaces) with a non-empty password and submit each value.
    - expect: Each malformed email is rejected with clear validation feedback.
    - expect: No authentication request succeeds and the page remains usable for correction.

#### 2.5. Submit credentials with Enter

**File:** `tests/login/login-validation.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page; use a dedicated active test account with known credentials.
    - expect: The login form is visible and the test account is available.
  2. Enter the test account's valid email and password, focus the password field, and press Enter.
    - expect: The form submits once using the same behavior as activating Sign In.
    - expect: Authentication succeeds and the expected signed-in destination or state is shown.

### 3. Authentication and session behavior

**Seed:** `tests/seed.spec.ts`

#### 3.1. Sign in with valid credentials

**File:** `tests/login/login-authentication.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page; use a dedicated active test account with known credentials.
    - expect: The login form is visible and the account is not already authenticated.
  2. Enter the account's exact email and password, then activate Sign In.
    - expect: Authentication succeeds and the application navigates to its expected signed-in destination or displays a clear signed-in state.
    - expect: The authenticated state is available on a subsequent store navigation and is not represented by credentials in the URL.

#### 3.2. Reject a valid email with an incorrect password

**File:** `tests/login/login-authentication.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page; use a known active test-account email.
    - expect: The login form is visible and the browser has no authenticated session.
  2. Enter the known email with an incorrect password and submit.
    - expect: Authentication is denied and a clear, non-sensitive error is shown.
    - expect: The user remains logged out; password input is not exposed in the URL or page feedback.

#### 3.3. Reject credentials for an unknown account without account enumeration

**File:** `tests/login/login-authentication.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page; prepare an email address that is not registered.
    - expect: The login form is visible and the test email is confirmed not to belong to an account.
  2. Enter the unregistered email and a non-empty password, then submit.
    - expect: Authentication is denied and the user remains logged out.
    - expect: The user-facing error does not reveal whether the email address is registered and is consistent with the incorrect-password response.

#### 3.4. Honor the Remember me choice

**File:** `tests/login/login-session.spec.ts`

**Steps:**
  1. Start a fresh browser context and open the login page; use a dedicated active test account.
    - expect: The Remember me checkbox is initially unchecked.
  2. Sign in with Remember me unchecked, close the browser context, and open a new context.
    - expect: The prior session does not persist into the new context if unchecked means session-only, as specified by the product's session policy.
  3. In a separate fresh context, sign in with Remember me checked, close and reopen the browser as supported by the test environment.
    - expect: The session persistence matches the documented Remember me policy; the checkbox choice does not alter whether valid credentials authenticate.

#### 3.5. Handle login page access when already authenticated

**File:** `tests/login/login-session.spec.ts`

**Steps:**
  1. Start with a fresh context, sign in successfully using a dedicated active test account, then navigate directly to /store/login.
    - expect: The application follows its defined authenticated-user behavior (redirects to the signed-in destination or presents a coherent signed-in state).
    - expect: The authenticated session remains valid and the user is not prompted to authenticate again unexpectedly.

#### 3.6. Prevent duplicate authentication on repeated submission

**File:** `tests/login/login-authentication.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page; use a dedicated active test account.
    - expect: The login form is ready with valid credentials available.
  2. Enter valid credentials and activate Sign In repeatedly in quick succession.
    - expect: Only one effective sign-in transition occurs.
    - expect: The user is authenticated once, with no duplicate error, unexpected account change, or broken page state.

### 4. Resilience and credential safety

**Seed:** `tests/seed.spec.ts`

#### 4.1. Show a recoverable error when authentication service is unavailable

**File:** `tests/login/login-resilience.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page; arrange a controlled test-environment outage for the authentication endpoint.
    - expect: The login form is available before submission.
  2. Submit valid test-account credentials while the authentication service is unavailable.
    - expect: A clear recoverable error is shown and the user remains logged out.
    - expect: The page remains usable for retry after the service recovers; credentials are not displayed in error text or the URL.

#### 4.2. Keep password input masked and credentials out of browser navigation

**File:** `tests/login/login-security.spec.ts`

**Steps:**
  1. Start a fresh, logged-out browser context and open the login page.
    - expect: The password is masked by default and the form uses secure credential-entry behavior.
  2. Enter test credentials and inspect the address bar, browser history, and visible error area before and after a rejected sign-in.
    - expect: Neither email nor password is appended to the URL or exposed in navigation history.
    - expect: The password remains masked unless the visibility control is deliberately activated, and error feedback does not echo the password.
