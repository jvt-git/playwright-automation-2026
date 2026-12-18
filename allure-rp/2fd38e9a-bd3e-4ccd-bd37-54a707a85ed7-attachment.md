# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: basics\add-to-cart.spec.js >> @basictests Product search and add to cart
- Location: tests\basics\add-to-cart.spec.js:32:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('#cart-badge')
Expected: "2"
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('#cart-badge') with timeout 10000ms
  - waiting for locator('#cart-badge')
    3 × locator resolved to <span id="cart-badge" class="store-snl-badge" data-testid="cart-badge">5</span>
      - unexpected value "5"
  - Test ended.

```

```yaml
- banner:
  - link "Software Testing Mentor STM & RCV Academy Automation Practice Website":
    - /url: /
    - img "Software Testing Mentor"
    - text: STM & RCV Academy Automation Practice Website
  - navigation "Header navigation":
    - link "Home":
      - /url: /
    - link "RCV Academy eLearning Portal":
      - /url: https://training.rcvacademy.com/
  - link "YouTube - Software Testing Mentor":
    - /url: https://www.youtube.com/@softwaretestingmentor
  - link "YouTube - RCV Academy":
    - /url: https://www.youtube.com/@rcvacademy
  - link "LinkedIn":
    - /url: https://www.linkedin.com/company/rcvacademy
  - link "Instagram":
    - /url: https://www.instagram.com/softwaretestingmentor
- text:  Diamond Sponsor
- link "RCV Academy eLearning Portal — Diamond Sponsor":
  - /url: https://training.rcvacademy.com/
  - img "RCV Academy eLearning Portal — Diamond Sponsor"
- navigation "Main navigation":
  - button "Toggle sidebar": Collapse Menu
  - menubar:
    - menuitem "Home"
    - menuitem "RCV Academy eStore"
    - menuitem "Login Page"
    - menuitem "Register Page"
    - menuitem "Dynamic Table"
    - menuitem "Pagination Table"
    - menuitem "Radio Buttons"
    - menuitem "Checkboxes"
    - menuitem "Drag and Drop"
    - menuitem "Form Validation"
    - menuitem "File Upload"
    - menuitem "File Downloader"
    - menuitem "Autocomplete"
    - menuitem "Notification Message"
    - menuitem "Challenging DOM"
    - menuitem "Shadow DOM"
    - menuitem "JS Alert"
    - menuitem "JS Confirm"
    - menuitem "JS Prompt"
    - menuitem "jQuery UI Menu"
    - menuitem "Redirect Link"
    - menuitem "Context Menu"
    - menuitem "Horizontal Slider"
    - menuitem "Mouse Hover"
    - menuitem "IFrame"
    - menuitem "Tooltips"
    - menuitem "Multiple Windows"
    - menuitem "Data Table"
    - menuitem "Sortable Tables"
    - menuitem "Contact Us"
    - menuitem "Exit Intent"
    - menuitem "Scrollbars"
    - menuitem "Calendar"
    - menuitem "Multi-Login Sections"
    - menuitem "Lists & Dropdowns"
- main:
  - link "RCV Academy eStore home":
    - /url: /store
    - text: RCV Academy
    - strong: eStore
  - search "Search products":
    - textbox "Search products":
      - /placeholder: Search products…
    - button "Submit search"
  - navigation "Store navigation":
    - link "Store home":
      - /url: /store
      - text: Home
    - link "Login":
      - /url: /store/login
    - link "Register":
      - /url: /store/register
  - main:
    - text: RCV Academy eStore
    - heading "Welcome back!" [level=2]
    - paragraph: Sign in to your RCV Academy eStore account
    - form "Store sign in form":
      - text: Email Address *
      - textbox "Email address":
        - /placeholder: you@example.com
      - text: Password *
      - textbox "Password":
        - /placeholder: Enter your password
      - button "Show or hide password"
      - checkbox "Remember me"
      - text: Remember me
      - link "Forgot password?":
        - /url: "#"
      - button "Sign in to your account": Sign In
    - text: New to RCV Academy eStore?
    - link "Create account":
      - /url: /store/register
    - strong: "Demo hint:"
    - text: Register a new account, then sign in with those credentials.
- heading " Platinum Sponsors" [level=4]
- link "RCV Academy eLearning — Platinum Sponsor RCV Academy eLearning":
  - /url: https://training.rcvacademy.com/
  - img "RCV Academy eLearning — Platinum Sponsor"
  - text: RCV Academy eLearning
- link "Platinum Sponsor 2 Platinum Sponsor 2":
  - /url: "#"
  - img "Platinum Sponsor 2"
  - text: Platinum Sponsor 2
- link "Platinum Sponsor 3 Platinum Sponsor 3":
  - /url: "#"
  - img "Platinum Sponsor 3"
  - text: Platinum Sponsor 3
- heading " Gold Sponsors" [level=4]
- link "Gold Sponsor 1":
  - /url: "#"
  - img "Gold Sponsor 1"
- link "Gold Sponsor 2":
  - /url: "#"
  - img "Gold Sponsor 2"
- link "Gold Sponsor 3":
  - /url: "#"
  - img "Gold Sponsor 3"
- link "Gold Sponsor 4":
  - /url: "#"
  - img "Gold Sponsor 4"
- link "Gold Sponsor 5":
  - /url: "#"
  - img "Gold Sponsor 5"
- link "Gold Sponsor 6":
  - /url: "#"
  - img "Gold Sponsor 6"
- link "Gold Sponsor 7":
  - /url: "#"
  - img "Gold Sponsor 7"
- link "Gold Sponsor 8":
  - /url: "#"
  - img "Gold Sponsor 8"
- paragraph:
  - text: Interested in sponsoring? Contact
  - link "admin@rcvacademy.com":
    - /url: mailto:admin@rcvacademy.com
  - text: "|"
  - link "admin@softwaretestingmentor.com":
    - /url: mailto:admin@softwaretestingmentor.com
- contentinfo:
  - link "Home":
    - /url: /
  - link "Terms & Conditions":
    - /url: /terms
  - link "Privacy Policy":
    - /url: /privacy-policy
  - link "RCV Academy eLearning Portal":
    - /url: https://training.rcvacademy.com/
  - link "Our Courses":
    - /url: https://training.rcvacademy.com/courses
  - link "YouTube - Software Testing Mentor":
    - /url: https://www.youtube.com/@softwaretestingmentor
  - link "YouTube - RCV Academy":
    - /url: https://www.youtube.com/@rcvacademy
  - link "LinkedIn":
    - /url: https://www.linkedin.com/company/rcvacademy
  - link "Instagram":
    - /url: https://www.instagram.com/softwaretestingmentor
  - link "Facebook - RCV Academy":
    - /url: https://www.facebook.com/rcvacademy47
  - link "Facebook - Software Testing Mentor":
    - /url: https://www.facebook.com/softwaretestingmentor
  - link "X (Twitter)":
    - /url: https://x.com/rcvacademy
  - paragraph: Software Testing Mentor & RCV Academy Automation Practice Website — © 2026 RCV Academy. All rights reserved.
```

# Test source

```ts
  1  | const { expect } = require("@playwright/test");
  2  | class ProductDetailsPage {
  3  |     constructor(page) {
  4  |         this.page = page;
  5  |         this.addToCartButton = page.locator("#detail-add-cart-btn");
  6  |         this.pageCart = page.locator("#cart-badge");
  7  |     }
  8  | 
  9  |     async addProductToCart() {
  10 |         await this.addToCartButton.click();
  11 |     }
  12 | 
  13 |     async checkIfProductAddedSuccessfully(number) {
> 14 |         expect(await this.pageCart).toHaveText(number);
     |                                     ^ Error: expect(locator).toHaveText(expected) failed
  15 |     }
  16 | 
  17 | }
  18 | 
  19 | module.exports = { ProductDetailsPage };
```