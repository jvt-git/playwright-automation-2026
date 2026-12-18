# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: basics\add-to-cart.spec.js >> @basictests Product search and add to cart
- Location: tests\basics\add-to-cart.spec.js:31:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('#cart-badge')
Expected: "0"
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('#cart-badge') with timeout 10000ms
  - waiting for locator('#cart-badge')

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
    - link "My wishlist":
      - /url: /store/wishlist
      - text: Wishlist
    - link "Shopping cart":
      - /url: /store/cart
      - text: Cart
    - link "My orders":
      - /url: /store/orders
      - text: Orders
    - button "Account menu": Julija
  - main:
    - navigation "Breadcrumb navigation":
      - link "Home":
        - /url: /store
      - link "Accessories":
        - /url: /store?category=Accessories
      - text: PowerHub USB-C Dock
    - region "Product image gallery":
      - img "PowerHub USB-C Dock"
      - img "View 1 of PowerHub USB-C Dock"
      - img "View 2 of PowerHub USB-C Dock"
      - img "View 3 of PowerHub USB-C Dock"
      - img "View 4 of PowerHub USB-C Dock"
    - region "Product information":
      - text: Accessories
      - heading "PowerHub USB-C Dock" [level=1]
      - text: 4.4 (902 reviews) $89.99 $119.99 -25% OFF
      - paragraph: Turn any laptop into a powerhouse workstation. 12-in-1 hub with dual 4K HDMI, 100W PD charging, USB 3.2 Gen 2, SD/MicroSD, Ethernet and audio.
      - text: In Stock (100 available)
      - group "Quantity selector":
        - button "Decrease quantity": −
        - spinbutton "Product quantity": "1"
        - button "Increase quantity": +
      - button "Add PowerHub USB-C Dock to cart": Add to Cart
      - button "Buy PowerHub USB-C Dock now": Buy Now
      - button "Add to wishlist"
      - table "Product specifications":
        - rowgroup:
          - row "Brand PowerHub":
            - cell "Brand"
            - cell "PowerHub"
          - row "Model Dock-12":
            - cell "Model"
            - cell "Dock-12"
          - row "Category Accessories":
            - cell "Category"
            - cell "Accessories"
          - row "SKU PH-DOCK12-GRY":
            - cell "SKU"
            - cell "PH-DOCK12-GRY"
          - row "Ports 2× HDMI 2.0, 3× USB-A 3.2, 1× USB-C 3.2, 1× USB-C PD 100W, 1× Ethernet, 1× SD, 1× MicroSD, 1× 3.5mm Audio":
            - cell "Ports"
            - cell "2× HDMI 2.0, 3× USB-A 3.2, 1× USB-C 3.2, 1× USB-C PD 100W, 1× Ethernet, 1× SD, 1× MicroSD, 1× 3.5mm Audio"
          - row "Display Dual 4K@60Hz":
            - cell "Display"
            - cell "Dual 4K@60Hz"
          - row "Power Delivery 100W Pass-through":
            - cell "Power Delivery"
            - cell "100W Pass-through"
          - row "Interface USB-C (Thunderbolt 3/4 compatible)":
            - cell "Interface"
            - cell "USB-C (Thunderbolt 3/4 compatible)"
          - row "Weight 130 g":
            - cell "Weight"
            - cell "130 g"
          - row "Warranty 18 Months":
            - cell "Warranty"
            - cell "18 Months"
    - region "Customer reviews":
      - heading "Customer Reviews" [level=2]
      - text: Henry S. 2024-11-05
      - paragraph: Everything I needed in one hub. Solid build quality.
      - text: Iris M. 2024-10-18
      - paragraph: Works perfectly. Heats up a little under heavy load.
      - region "Write a review":
        - heading "Write a Review" [level=3]
        - form "Submit a product review":
          - text: Your Rating
          - combobox "Review rating":
            - option "⭐⭐⭐⭐⭐ (5 stars)" [selected]
            - option "⭐⭐⭐⭐ (4 stars)"
            - option "⭐⭐⭐ (3 stars)"
            - option "⭐⭐ (2 stars)"
            - option "⭐ (1 star)"
          - text: Your Review
          - textbox "Your review text":
            - /placeholder: Share your experience with this product…
          - button "Submit review": Submit Review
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
  1  | require('dotenv').config();
  2  | const { test, expect } = require('@playwright/test');
  3  | const { LoginPage } = require('../../pages/LoginPage');
  4  | const { DashboardPage } = require('../../pages/DashboardPage');
  5  | const { ProductDetailsPage } = require('../../pages/ProductDetailsPage');
  6  | const { TopMenuPage } = require('../../pages/TopMenuPage');
  7  | const { readCSV } = require('../../utils/fileUtils');
  8  | 
  9  | // NEED TO CHANGE IN THE package.json  "scripts": { "test:qa": "cross-env TEST_ENV=qa npx playwright test add-to-cart"
  10 | 
  11 | // test.skip > Naudojamas, kai nori praleisti testą >Testas nebus vykdomas
  12 | // test.fail > pass > Naudojamas, kai tikiesi, kad testas turi failinti
  13 | // test.fixme > Naudojamas, kai testas yra žinomas kaip neveikiantis arba nebaigtas, ir jo kol kas nereikia vykdyti
  14 | // test.slow >  Playwright padidina testo timeout’ą 3 kartus > testas vygdomas lėtai
  15 | // test.only > paleidžia tik šį testą, visus kitus ignoruoja
  16 | // test.describe > grupuoja susijusius testus
  17 | 
  18 | // test.describe('Function1 or Login functionality tests', ()=>{
  19 | //     test('this is test 1', async({page})=> {
  20 | 
  21 | //     })
  22 | //      test('this is test 2', async({page})=> {
  23 |         
  24 | //     })
  25 | //      test('this is test 3', async({page})=> {
  26 |         
  27 | //     })
  28 | // }) 
  29 | // OR this way >  test("@smoke Product search and add to cart", async ({ page }) =>
  30 | // test("Product search and add to cart", { tag: ['@reg', '@smoke'] }, async ({ page }) => {
  31 |     test('@basictests Product search and add to cart', async ({ page }) => {
  32 | 
  33 |     const loginPage = new LoginPage(page);
  34 |     const dashboardPage = new DashboardPage(page);
  35 |     const productDetailsPage = new ProductDetailsPage(page);
  36 |     const topMenuPage = new TopMenuPage(page);
  37 | 
  38 |     const td = await readCSV('testData.csv');
  39 |     console.log(td);
  40 |     // first line in the file 
  41 |     const { product, itemsInCart } = td[0];
  42 | 
  43 |     // Login using valid credentials - Login is successful 
  44 |     await loginPage.openTestApp(process.env.BASE_URL + '/login');
  45 |     await loginPage.login(process.env.UNAME, process.env.PASSWORD);
  46 | 
  47 |     // Enter product name “Laptops” in search bar - Search bar accepts input 
  48 |     await dashboardPage.enterProductNameToSearch(product);
  49 | 
  50 |     // Click "Search" icon - Relevant products displayed 
  51 |     await dashboardPage.clickSearchButton();
  52 | 
  53 |     // Validate only searched category products are displayed - Only matching category products are returned 
  54 |     await dashboardPage.checkProductList(product);
  55 | 
  56 |     // Select first product from searched items - Product details page opens 
  57 |     await dashboardPage.clickOnFirstProductFromList();
  58 | 
> 59 |    await expect(page.locator('#cart-badge')).toHaveText('0');
     |                                              ^ Error: expect(locator).toHaveText(expected) failed
  60 | 
  61 |     // Click on "Add to Cart" button - Product should get added to cart
  62 |    await productDetailsPage.addProductToCart();
  63 |     await productDetailsPage.checkIfProductAddedSuccessfully('1');
  64 | 
  65 |     // Logout from portal - User should get logged out
  66 |     await topMenuPage.logoutFromApp();
  67 | 
  68 | 
  69 | });
```