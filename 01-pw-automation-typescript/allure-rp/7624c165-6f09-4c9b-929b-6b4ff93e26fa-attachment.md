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
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - text: 
    - link "Software Testing Mentor STM & RCV Academy Automation Practice Website" [ref=e3] [cursor=pointer]:
      - /url: /
      - img "Software Testing Mentor" [ref=e4]
      - generic [ref=e5]:
        - text: STM & RCV Academy
        - generic [ref=e6]: Automation Practice Website
    - navigation "Header navigation" [ref=e7]:
      - link "Home" [ref=e8] [cursor=pointer]:
        - /url: /
        - generic [aria-hidden] [ref=e9]: 
        - text: Home
      - link "RCV Academy eLearning Portal" [ref=e10] [cursor=pointer]:
        - /url: https://training.rcvacademy.com/
        - generic [aria-hidden] [ref=e11]: 
        - text: RCV Academy eLearning Portal
    - generic "Social media links" [ref=e12]:
      - link "YouTube - Software Testing Mentor" [ref=e13] [cursor=pointer]:
        - /url: https://www.youtube.com/@softwaretestingmentor
        - generic [aria-hidden] [ref=e14]: 
      - link "YouTube - RCV Academy" [ref=e15] [cursor=pointer]:
        - /url: https://www.youtube.com/@rcvacademy
        - generic [aria-hidden] [ref=e16]: 
      - link "LinkedIn" [ref=e17] [cursor=pointer]:
        - /url: https://www.linkedin.com/company/rcvacademy
        - generic [aria-hidden] [ref=e18]: 
      - link "Instagram" [ref=e19] [cursor=pointer]:
        - /url: https://www.instagram.com/softwaretestingmentor
        - generic [aria-hidden] [ref=e20]: 
  - generic [ref=e21]:
    - generic [ref=e22]:
      - generic [ref=e23]: 
      - text: Diamond Sponsor
    - link [ref=e25] [cursor=pointer]:
      - /url: https://training.rcvacademy.com/
      - img "RCV Academy eLearning Portal — Diamond Sponsor" [ref=e26]
  - generic [ref=e27]:
    - navigation "Main navigation" [ref=e28]:
      - button "Toggle sidebar" [ref=e30] [cursor=pointer]:
        - generic [aria-hidden] [ref=e31]: 
        - generic [ref=e32]: Collapse Menu
        - generic [aria-hidden] [ref=e33]: 
      - menubar [ref=e34]:
        - menuitem "Home" [ref=e35] [cursor=pointer]:
          - generic [aria-hidden] [ref=e36]: 
        - menuitem "RCV Academy eStore" [ref=e38] [cursor=pointer]:
          - generic [aria-hidden] [ref=e39]: 
        - menuitem "Login Page" [ref=e41] [cursor=pointer]:
          - generic [aria-hidden] [ref=e42]: 
        - menuitem "Register Page" [ref=e44] [cursor=pointer]:
          - generic [aria-hidden] [ref=e45]: 
        - menuitem "Dynamic Table" [ref=e47] [cursor=pointer]:
          - generic [aria-hidden] [ref=e48]: 
        - menuitem "Pagination Table" [ref=e50] [cursor=pointer]:
          - generic [aria-hidden] [ref=e51]: 
        - menuitem "Radio Buttons" [ref=e53] [cursor=pointer]:
          - generic [aria-hidden] [ref=e54]: 
        - menuitem "Checkboxes" [ref=e56] [cursor=pointer]:
          - generic [aria-hidden] [ref=e57]: 
        - menuitem "Drag and Drop" [ref=e59] [cursor=pointer]:
          - generic [aria-hidden] [ref=e60]: 
        - menuitem "Form Validation" [ref=e62] [cursor=pointer]:
          - generic [aria-hidden] [ref=e63]: 
        - menuitem "File Upload" [ref=e65] [cursor=pointer]:
          - generic [aria-hidden] [ref=e66]: 
        - menuitem "File Downloader" [ref=e68] [cursor=pointer]:
          - generic [aria-hidden] [ref=e69]: 
        - menuitem "Autocomplete" [ref=e71] [cursor=pointer]:
          - generic [aria-hidden] [ref=e72]: 
        - menuitem "Notification Message" [ref=e74] [cursor=pointer]:
          - generic [aria-hidden] [ref=e75]: 
        - menuitem "Challenging DOM" [ref=e77] [cursor=pointer]:
          - generic [aria-hidden] [ref=e78]: 
        - menuitem "Shadow DOM" [ref=e80] [cursor=pointer]:
          - generic [aria-hidden] [ref=e81]: 
        - menuitem "JS Alert" [ref=e83] [cursor=pointer]:
          - generic [aria-hidden] [ref=e84]: 
        - menuitem "JS Confirm" [ref=e86] [cursor=pointer]:
          - generic [aria-hidden] [ref=e87]: 
        - menuitem "JS Prompt" [ref=e89] [cursor=pointer]:
          - generic [aria-hidden] [ref=e90]: 
        - menuitem "jQuery UI Menu" [ref=e92] [cursor=pointer]:
          - generic [aria-hidden] [ref=e93]: 
        - menuitem "Redirect Link" [ref=e95] [cursor=pointer]:
          - generic [aria-hidden] [ref=e96]: 
        - menuitem "Context Menu" [ref=e98] [cursor=pointer]:
          - generic [aria-hidden] [ref=e99]: 
        - menuitem "Horizontal Slider" [ref=e101] [cursor=pointer]:
          - generic [aria-hidden] [ref=e102]: 
        - menuitem "Mouse Hover" [ref=e104] [cursor=pointer]:
          - generic [aria-hidden] [ref=e105]: 
        - menuitem "IFrame" [ref=e107] [cursor=pointer]:
          - generic [aria-hidden] [ref=e108]: 
        - menuitem "Tooltips" [ref=e110] [cursor=pointer]:
          - generic [aria-hidden] [ref=e111]: 
        - menuitem "Multiple Windows" [ref=e113] [cursor=pointer]:
          - generic [aria-hidden] [ref=e114]: 
        - menuitem "Data Table" [ref=e116] [cursor=pointer]:
          - generic [aria-hidden] [ref=e117]: 
        - menuitem "Sortable Tables" [ref=e119] [cursor=pointer]:
          - generic [aria-hidden] [ref=e120]: 
        - menuitem "Contact Us" [ref=e122] [cursor=pointer]:
          - generic [aria-hidden] [ref=e123]: 
        - menuitem "Exit Intent" [ref=e125] [cursor=pointer]:
          - generic [aria-hidden] [ref=e126]: 
        - menuitem "Scrollbars" [ref=e128] [cursor=pointer]:
          - generic [aria-hidden] [ref=e129]: 
        - menuitem "Calendar" [ref=e131] [cursor=pointer]:
          - generic [aria-hidden] [ref=e132]: 
        - menuitem "Multi-Login Sections" [ref=e134] [cursor=pointer]:
          - generic [aria-hidden] [ref=e135]: 
        - menuitem "Lists & Dropdowns" [ref=e137] [cursor=pointer]:
          - generic [aria-hidden] [ref=e138]: 
    - main [ref=e141]:
      - generic [ref=e142]:
        - heading "Login Page" [level=2] [ref=e143]:
          - generic [aria-hidden] [ref=e144]: 
          - text: Login Page
        - paragraph [ref=e145]: Practice locating form elements using ID, Name, Class, CSS selector, XPath, Role, Placeholder, and Label locators.
      - generic [ref=e146]:
        - heading "Sign In to Your Account" [level=3] [ref=e147]
        - form "Login form" [ref=e148]:
          - generic [ref=e149]:
            - generic [ref=e150]:
              - generic [aria-hidden] [ref=e151]: 
              - text: Username
            - textbox "Username" [ref=e152]:
              - /placeholder: Enter your username
          - generic [ref=e153]:
            - generic [ref=e154]:
              - generic [aria-hidden] [ref=e155]: 
              - text: Password
            - textbox "Password" [ref=e156]:
              - /placeholder: Enter your password
            - paragraph [ref=e157]:
              - text: "Hint: use"
              - strong [ref=e158]: admin
              - text: /
              - strong [ref=e159]: password
          - generic [ref=e160]:
            - checkbox "Remember me" [ref=e161]
            - generic [ref=e162] [cursor=pointer]: Remember me
          - button "Sign in" [ref=e163] [cursor=pointer]:
            - generic [aria-hidden] [ref=e164]: 
            - text: Sign In
        - generic [ref=e165]:
          - text: Don't have an account?
          - link "Register here" [ref=e166] [cursor=pointer]:
            - /url: /register
  - generic [ref=e167]:
    - generic [ref=e168]:
      - heading " Platinum Sponsors" [level=4] [ref=e169]:
        - generic [ref=e170]: 
        - text: Platinum Sponsors
      - generic [ref=e171]:
        - link "RCV Academy eLearning — Platinum Sponsor RCV Academy eLearning" [ref=e172] [cursor=pointer]:
          - /url: https://training.rcvacademy.com/
          - img "RCV Academy eLearning — Platinum Sponsor" [ref=e173]
          - generic [ref=e174]: RCV Academy eLearning
        - link "Platinum Sponsor 2 Platinum Sponsor 2" [ref=e175] [cursor=pointer]:
          - /url: "#"
          - img "Platinum Sponsor 2" [ref=e176]
          - generic [ref=e177]: Platinum Sponsor 2
        - link "Platinum Sponsor 3 Platinum Sponsor 3" [ref=e178] [cursor=pointer]:
          - /url: "#"
          - img "Platinum Sponsor 3" [ref=e179]
          - generic [ref=e180]: Platinum Sponsor 3
    - generic [ref=e181]:
      - heading " Gold Sponsors" [level=4] [ref=e182]:
        - generic [ref=e183]: 
        - text: Gold Sponsors
      - generic [ref=e184]:
        - link [ref=e185] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 1" [ref=e186]
        - link [ref=e187] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 2" [ref=e188]
        - link [ref=e189] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 3" [ref=e190]
        - link [ref=e191] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 4" [ref=e192]
        - link [ref=e193] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 5" [ref=e194]
        - link [ref=e195] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 6" [ref=e196]
        - link [ref=e197] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 7" [ref=e198]
        - link [ref=e199] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 8" [ref=e200]
    - paragraph [ref=e201]:
      - generic [aria-hidden] [ref=e202]: 
      - text: Interested in sponsoring? Contact
      - link "admin@rcvacademy.com" [ref=e203] [cursor=pointer]:
        - /url: mailto:admin@rcvacademy.com
      - text: "|"
      - link "admin@softwaretestingmentor.com" [ref=e204] [cursor=pointer]:
        - /url: mailto:admin@softwaretestingmentor.com
  - contentinfo [ref=e205]:
    - generic [ref=e206]:
      - link "Home" [ref=e207] [cursor=pointer]:
        - /url: /
        - generic [aria-hidden] [ref=e208]: 
        - text: Home
      - link "Terms & Conditions" [ref=e209] [cursor=pointer]:
        - /url: /terms
        - generic [aria-hidden] [ref=e210]: 
        - text: Terms & Conditions
      - link "Privacy Policy" [ref=e211] [cursor=pointer]:
        - /url: /privacy-policy
        - generic [aria-hidden] [ref=e212]: 
        - text: Privacy Policy
      - link "RCV Academy eLearning Portal" [ref=e213] [cursor=pointer]:
        - /url: https://training.rcvacademy.com/
        - generic [aria-hidden] [ref=e214]: 
        - text: RCV Academy eLearning Portal
      - link "Our Courses" [ref=e215] [cursor=pointer]:
        - /url: https://training.rcvacademy.com/courses
        - generic [aria-hidden] [ref=e216]: 
        - text: Our Courses
    - generic [ref=e217]:
      - link "YouTube - Software Testing Mentor" [ref=e218] [cursor=pointer]:
        - /url: https://www.youtube.com/@softwaretestingmentor
        - generic [aria-hidden] [ref=e219]: 
      - link "YouTube - RCV Academy" [ref=e220] [cursor=pointer]:
        - /url: https://www.youtube.com/@rcvacademy
        - generic [aria-hidden] [ref=e221]: 
      - link "LinkedIn" [ref=e222] [cursor=pointer]:
        - /url: https://www.linkedin.com/company/rcvacademy
        - generic [aria-hidden] [ref=e223]: 
      - link "Instagram" [ref=e224] [cursor=pointer]:
        - /url: https://www.instagram.com/softwaretestingmentor
        - generic [aria-hidden] [ref=e225]: 
      - link "Facebook - RCV Academy" [ref=e226] [cursor=pointer]:
        - /url: https://www.facebook.com/rcvacademy47
        - generic [aria-hidden] [ref=e227]: 
      - link "Facebook - Software Testing Mentor" [ref=e228] [cursor=pointer]:
        - /url: https://www.facebook.com/softwaretestingmentor
        - generic [aria-hidden] [ref=e229]: 
      - link "X (Twitter)" [ref=e230] [cursor=pointer]:
        - /url: https://x.com/rcvacademy
        - generic [aria-hidden] [ref=e231]: 
    - paragraph [ref=e232]: Software Testing Mentor & RCV Academy Automation Practice Website — © 2026 RCV Academy. All rights reserved.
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