# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: basics\add-to-cart.spec.js >> @basictests Product search and add to cart
- Location: tests\basics\add-to-cart.spec.js:32:5

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://dev.localhost:3000//login
Call log:
  - navigating to "http://dev.localhost:3000//login", waiting until "load"

```

# Test source

```ts
  1  | class LoginPage {
  2  |     constructor(page) {
  3  |         this.page = page;
  4  |         this.username_field = page.locator("#login-email");
  5  |         this.password_field = page.locator("#login-password");
  6  |         this.loginButton = page.locator("#login-submit-btn");
  7  |     }
  8  | 
  9  |     async login(username, password) {
  10 |         await this.username_field.fill(username);
  11 |         await this.password_field.fill(password);
  12 |         await this.loginButton.click();
  13 |     }
  14 | 
  15 |     async openTestApp(url) {
> 16 |         await this.page.goto(url);
     |                         ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://dev.localhost:3000//login
  17 |     }
  18 | }
  19 | 
  20 | module.exports = { LoginPage };
```