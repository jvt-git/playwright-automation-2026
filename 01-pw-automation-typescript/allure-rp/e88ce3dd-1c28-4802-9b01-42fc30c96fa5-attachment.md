# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: basics\add-to-cart-ddt.spec.ts >> Product search test >> Product search and add to cart with Accessories
- Location: tests\basics\add-to-cart-ddt.spec.ts:17:9

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('#cart-badge')
Expected: "1"
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('#cart-badge') with timeout 10000ms
  - waiting for locator('#cart-badge')
    3 × locator resolved to <span id="cart-badge" class="store-snl-badge" data-testid="cart-badge">12</span>
      - unexpected value "12"
    - waiting for "http://dev.localhost:3000/store/login" navigation to finish...
    - navigated to "http://dev.localhost:3000/store/login"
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
  1  | import { expect, Page, Locator } from "@playwright/test";
  2  | export class ProductDetailsPage {
  3  |     readonly page: Page;
  4  |     readonly addToCartButton: Locator;
  5  |     readonly pageCart: Locator;
  6  | 
  7  |     constructor(page: Page) {
  8  |         this.page = page;
  9  |         this.addToCartButton = page.locator("#detail-add-cart-btn");
  10 |         this.pageCart = page.locator("#cart-badge");
  11 |     }
  12 | 
  13 |     async addProductToCart() {
  14 |         await this.addToCartButton.click();
  15 |     }
  16 | 
  17 |     async checkIfProductAddedSuccessfully(number: string) {
> 18 |         expect(await this.pageCart).toHaveText(number);
     |                                     ^ Error: expect(locator).toHaveText(expected) failed
  19 |     }
  20 | 
  21 | }
  22 | 
  23 | // JS > 
  24 | 
  25 | // const { expect } = require("@playwright/test");
  26 | // class ProductDetailsPage {
  27 | //     constructor(page) {
  28 | //         this.page = page;
  29 | //         this.addToCartButton = page.locator("#detail-add-cart-btn");
  30 | //         this.pageCart = page.locator("#cart-badge");
  31 | //     }
  32 | 
  33 | // //     async addProductToCart() {
  34 | // //         // Get current cart count
  35 | // //         const currentCount = Number(
  36 | // //             (await this.pageCart.textContent()).trim()
  37 | // //         );
  38 | 
  39 | // //         // Add product
  40 | // //         await this.addToCartButton.click();
  41 | 
  42 | // //         // Expected count after adding product
  43 | // //         return currentCount + 1;
  44 | // //     }
  45 | 
  46 | // //     async checkIfProductAddedSuccessfully(expectedCount) {
  47 | // //         await expect(this.pageCart).toHaveText(
  48 | // //             String(expectedCount)
  49 | // //         );
  50 | // //     }
  51 | // // }
  52 | 
  53 | 
  54 | // async addProductToCart() {
  55 | //         // Check whether cart badge exists before adding a product
  56 | //         const badgeCount = await this.pageCart.count();
  57 | 
  58 | //         let currentCount = 0;
  59 | 
  60 | //         if (badgeCount > 0) {
  61 | //             currentCount = Number(
  62 | //                 (await this.pageCart.textContent()).trim()
  63 | //             );
  64 | //         }
  65 | 
  66 | //         // Add product
  67 | //         await this.addToCartButton.click();
  68 | 
  69 | //         // Wait until cart badge displays the new count
  70 | //         await expect(this.pageCart).toHaveText(
  71 | //             String(currentCount + 1)
  72 | //         );
  73 | 
  74 | //         return currentCount + 1;
  75 | //     }
  76 | 
  77 | //     async checkIfProductAddedSuccessfully(expectedCount) {
  78 | //         await expect(this.pageCart).toHaveText(
  79 | //             String(expectedCount)
  80 | //         );
  81 | //     }
  82 | // }
  83 | 
  84 | // module.exports = { ProductDetailsPage };
```