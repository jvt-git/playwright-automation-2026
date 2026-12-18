# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: basics\add-to-cart.spec.js >> @basictests Product search and add to cart
- Location: tests\basics\add-to-cart.spec.js:32:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#login-email')

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - paragraph [ref=e3]: "404"
  - heading "Page Not Found" [level=2] [ref=e4]
  - paragraph [ref=e5]: The page you requested does not exist.
  - link "← Back to Home" [ref=e6] [cursor=pointer]:
    - /url: /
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
> 10 |         await this.username_field.fill(username);
     |                                   ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  11 |         await this.password_field.fill(password);
  12 |         await this.loginButton.click();
  13 |     }
  14 | 
  15 |     async openTestApp(url) {
  16 |         await this.page.goto(url);
  17 |     }
  18 | }
  19 | 
  20 | module.exports = { LoginPage };
```