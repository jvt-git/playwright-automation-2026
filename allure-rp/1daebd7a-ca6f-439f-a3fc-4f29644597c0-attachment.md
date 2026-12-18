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

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "This site can’t be reached" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: dev.localhost
      - text: refused to connect.
    - generic [ref=e10]:
      - paragraph [ref=e11]: "Try:"
      - list [ref=e12]:
        - listitem [ref=e13]: Checking the connection
        - listitem [ref=e14]:
          - link "Checking the proxy and the firewall" [ref=e15] [cursor=pointer]:
            - /url: "#buttons"
    - generic [ref=e16]: ERR_CONNECTION_REFUSED
  - generic [ref=e17]:
    - button "Reload" [ref=e19] [cursor=pointer]
    - button "Details" [ref=e20] [cursor=pointer]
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