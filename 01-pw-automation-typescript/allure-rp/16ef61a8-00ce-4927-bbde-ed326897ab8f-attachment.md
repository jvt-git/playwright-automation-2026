# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: basics\add-to-cart.spec.js >> Product search and add to cart
- Location: tests\basics\add-to-cart.spec.js:30:1

# Error details

```
TypeError: productDetailsPage.addProductToCart is not a function
```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - banner [ref=f3e2]:
    - text: 
    - link "Software Testing Mentor STM & RCV Academy Automation Practice Website" [ref=f3e3] [cursor=pointer]:
      - /url: /
      - img "Software Testing Mentor" [ref=f3e4]
      - generic [ref=f3e5]:
        - text: STM & RCV Academy
        - generic [ref=f3e6]: Automation Practice Website
    - navigation "Header navigation" [ref=f3e7]:
      - link "Home" [ref=f3e8] [cursor=pointer]:
        - /url: /
        - generic [aria-hidden] [ref=f3e9]: 
        - text: Home
      - link "RCV Academy eLearning Portal" [ref=f3e10] [cursor=pointer]:
        - /url: https://training.rcvacademy.com/
        - generic [aria-hidden] [ref=f3e11]: 
        - text: RCV Academy eLearning Portal
    - generic "Social media links" [ref=f3e12]:
      - link "YouTube - Software Testing Mentor" [ref=f3e13] [cursor=pointer]:
        - /url: https://www.youtube.com/@softwaretestingmentor
        - generic [aria-hidden] [ref=f3e14]: 
      - link "YouTube - RCV Academy" [ref=f3e15] [cursor=pointer]:
        - /url: https://www.youtube.com/@rcvacademy
        - generic [aria-hidden] [ref=f3e16]: 
      - link "LinkedIn" [ref=f3e17] [cursor=pointer]:
        - /url: https://www.linkedin.com/company/rcvacademy
        - generic [aria-hidden] [ref=f3e18]: 
      - link "Instagram" [ref=f3e19] [cursor=pointer]:
        - /url: https://www.instagram.com/softwaretestingmentor
        - generic [aria-hidden] [ref=f3e20]: 
  - generic [ref=f3e21]:
    - generic [ref=f3e22]:
      - generic [ref=f3e23]: 
      - text: Diamond Sponsor
    - link [ref=f3e25] [cursor=pointer]:
      - /url: https://training.rcvacademy.com/
      - img "RCV Academy eLearning Portal — Diamond Sponsor" [ref=f3e26]
  - generic [ref=f3e27]:
    - navigation "Main navigation" [ref=f3e28]:
      - button "Toggle sidebar" [ref=f3e30] [cursor=pointer]:
        - generic [aria-hidden] [ref=f3e31]: 
        - generic [ref=f3e32]: Collapse Menu
        - generic [aria-hidden] [ref=f3e33]: 
      - menubar [ref=f3e34]:
        - menuitem "Home" [ref=f3e35] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e36]: 
        - menuitem "RCV Academy eStore" [ref=f3e38] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e39]: 
        - menuitem "Login Page" [ref=f3e41] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e42]: 
        - menuitem "Register Page" [ref=f3e44] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e45]: 
        - menuitem "Dynamic Table" [ref=f3e47] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e48]: 
        - menuitem "Pagination Table" [ref=f3e50] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e51]: 
        - menuitem "Radio Buttons" [ref=f3e53] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e54]: 
        - menuitem "Checkboxes" [ref=f3e56] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e57]: 
        - menuitem "Drag and Drop" [ref=f3e59] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e60]: 
        - menuitem "Form Validation" [ref=f3e62] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e63]: 
        - menuitem "File Upload" [ref=f3e65] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e66]: 
        - menuitem "File Downloader" [ref=f3e68] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e69]: 
        - menuitem "Autocomplete" [ref=f3e71] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e72]: 
        - menuitem "Notification Message" [ref=f3e74] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e75]: 
        - menuitem "Challenging DOM" [ref=f3e77] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e78]: 
        - menuitem "Shadow DOM" [ref=f3e80] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e81]: 
        - menuitem "JS Alert" [ref=f3e83] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e84]: 
        - menuitem "JS Confirm" [ref=f3e86] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e87]: 
        - menuitem "JS Prompt" [ref=f3e89] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e90]: 
        - menuitem "jQuery UI Menu" [ref=f3e92] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e93]: 
        - menuitem "Redirect Link" [ref=f3e95] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e96]: 
        - menuitem "Context Menu" [ref=f3e98] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e99]: 
        - menuitem "Horizontal Slider" [ref=f3e101] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e102]: 
        - menuitem "Mouse Hover" [ref=f3e104] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e105]: 
        - menuitem "IFrame" [ref=f3e107] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e108]: 
        - menuitem "Tooltips" [ref=f3e110] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e111]: 
        - menuitem "Multiple Windows" [ref=f3e113] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e114]: 
        - menuitem "Data Table" [ref=f3e116] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e117]: 
        - menuitem "Sortable Tables" [ref=f3e119] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e120]: 
        - menuitem "Contact Us" [ref=f3e122] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e123]: 
        - menuitem "Exit Intent" [ref=f3e125] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e126]: 
        - menuitem "Scrollbars" [ref=f3e128] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e129]: 
        - menuitem "Calendar" [ref=f3e131] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e132]: 
        - menuitem "Multi-Login Sections" [ref=f3e134] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e135]: 
        - menuitem "Lists & Dropdowns" [ref=f3e137] [cursor=pointer]:
          - generic [aria-hidden] [ref=f3e138]: 
    - main [ref=f3e141]:
      - generic [ref=f3e142]:
        - link "RCV Academy eStore home" [ref=f3e143] [cursor=pointer]:
          - /url: /store
          - generic [aria-hidden] [ref=f3e144]: 
          - generic [ref=f3e145]:
            - text: RCV Academy
            - strong [ref=f3e146]: eStore
        - search "Search products" [ref=f3e147]:
          - textbox "Search products" [ref=f3e148]:
            - /placeholder: Search products…
          - button "Submit search" [ref=f3e149] [cursor=pointer]:
            - generic [aria-hidden] [ref=f3e150]: 
        - navigation "Store navigation" [ref=f3e151]:
          - link "Store home" [ref=f3e152] [cursor=pointer]:
            - /url: /store
            - generic [aria-hidden] [ref=f3e153]: 
            - text: Home
          - link "My wishlist" [ref=f3e154] [cursor=pointer]:
            - /url: /store/wishlist
            - generic [aria-hidden] [ref=f3e155]: 
            - text: Wishlist
          - link "Shopping cart" [ref=f3e156] [cursor=pointer]:
            - /url: /store/cart
            - generic [aria-hidden] [ref=f3e157]: 
            - text: Cart
            - generic [ref=f3e158]: "10"
          - link "My orders" [ref=f3e159] [cursor=pointer]:
            - /url: /store/orders
            - generic [aria-hidden] [ref=f3e160]: 
            - text: Orders
          - button "Account menu" [ref=f3e161] [cursor=pointer]:
            - generic [aria-hidden] [ref=f3e162]: 
            - text: Julija
            - generic [aria-hidden] [ref=f3e163]: 
            - text:    
      - generic "Notifications"
      - main [ref=f3e164]:
        - navigation "Breadcrumb navigation" [ref=f3e165]:
          - link "Home" [ref=f3e166] [cursor=pointer]:
            - /url: /store
          - generic [aria-hidden] [ref=f3e167]: ›
          - link "Accessories" [ref=f3e168] [cursor=pointer]:
            - /url: /store?category=Accessories
          - generic [aria-hidden] [ref=f3e169]: ›
          - generic [ref=f3e170]: PowerHub USB-C Dock
        - generic [ref=f3e171]:
          - region "Product image gallery" [ref=f3e172]:
            - img "PowerHub USB-C Dock" [ref=f3e173]
            - generic [ref=f3e174]:
              - img "View 1 of PowerHub USB-C Dock" [ref=f3e175] [cursor=pointer]
              - img "View 2 of PowerHub USB-C Dock" [ref=f3e176] [cursor=pointer]
              - img "View 3 of PowerHub USB-C Dock" [ref=f3e177] [cursor=pointer]
              - img "View 4 of PowerHub USB-C Dock" [ref=f3e178] [cursor=pointer]
          - region "Product information" [ref=f3e179]:
            - text: Accessories
            - heading "PowerHub USB-C Dock" [level=1] [ref=f3e180]
            - 'generic "Rating: 4.4 out of 5 stars, 902 reviews" [ref=f3e181]':
              - generic [aria-hidden] [ref=f3e182]:
                - generic [aria-hidden] [ref=f3e183]: 
                - generic [aria-hidden] [ref=f3e184]: 
                - generic [aria-hidden] [ref=f3e185]: 
                - generic [aria-hidden] [ref=f3e186]: 
                - generic [aria-hidden] [ref=f3e187]: 
              - generic [ref=f3e188]: 4.4 (902 reviews)
            - generic [ref=f3e189]:
              - generic [ref=f3e190]: $89.99
              - generic [ref=f3e191]: $119.99
              - generic [ref=f3e192]: "-25% OFF"
            - paragraph [ref=f3e193]: Turn any laptop into a powerhouse workstation. 12-in-1 hub with dual 4K HDMI, 100W PD charging, USB 3.2 Gen 2, SD/MicroSD, Ethernet and audio.
            - 'generic "Stock status: In stock" [ref=f3e194]':
              - generic [ref=f3e195]:
                - generic [aria-hidden] [ref=f3e196]: 
                - text: In Stock
              - text: (100 available)
            - group "Quantity selector" [ref=f3e197]:
              - button "Decrease quantity" [ref=f3e198] [cursor=pointer]: −
              - spinbutton "Product quantity" [ref=f3e199]: "1"
              - button "Increase quantity" [ref=f3e200] [cursor=pointer]: +
            - generic [ref=f3e201]:
              - button "Add PowerHub USB-C Dock to cart" [ref=f3e203] [cursor=pointer]:
                - generic [aria-hidden] [ref=f3e204]: 
                - text: Add to Cart
              - button "Buy PowerHub USB-C Dock now" [ref=f3e206] [cursor=pointer]:
                - generic [aria-hidden] [ref=f3e207]: 
                - text: Buy Now
              - button "Add to wishlist" [ref=f3e209] [cursor=pointer]:
                - generic [aria-hidden] [ref=f3e210]: 
            - table "Product specifications" [ref=f3e211]:
              - rowgroup [ref=f3e212]:
                - row [ref=f3e213]:
                  - cell "Brand" [ref=f3e214]
                  - cell "PowerHub" [ref=f3e215]
                - row [ref=f3e216]:
                  - cell "Model" [ref=f3e217]
                  - cell "Dock-12" [ref=f3e218]
                - row [ref=f3e219]:
                  - cell "Category" [ref=f3e220]
                  - cell "Accessories" [ref=f3e221]
                - row [ref=f3e222]:
                  - cell "SKU" [ref=f3e223]
                  - cell "PH-DOCK12-GRY" [ref=f3e224]
                - row [ref=f3e225]:
                  - cell "Ports" [ref=f3e226]
                  - cell "2× HDMI 2.0, 3× USB-A 3.2, 1× USB-C 3.2, 1× USB-C PD 100W, 1× Ethernet, 1× SD, 1× MicroSD, 1× 3.5mm Audio" [ref=f3e227]
                - row [ref=f3e228]:
                  - cell "Display" [ref=f3e229]
                  - cell "Dual 4K@60Hz" [ref=f3e230]
                - row [ref=f3e231]:
                  - cell "Power Delivery" [ref=f3e232]
                  - cell "100W Pass-through" [ref=f3e233]
                - row [ref=f3e234]:
                  - cell "Interface" [ref=f3e235]
                  - cell "USB-C (Thunderbolt 3/4 compatible)" [ref=f3e236]
                - row [ref=f3e237]:
                  - cell "Weight" [ref=f3e238]
                  - cell "130 g" [ref=f3e239]
                - row [ref=f3e240]:
                  - cell "Warranty" [ref=f3e241]
                  - cell "18 Months" [ref=f3e242]
        - region "Customer reviews" [ref=f3e243]:
          - heading "Customer Reviews" [level=2] [ref=f3e244]:
            - generic [aria-hidden] [ref=f3e245]: 
            - text: Customer Reviews
          - generic [ref=f3e247]:
            - generic [ref=f3e248]:
              - generic [aria-hidden] [ref=f3e249]: H
              - generic [ref=f3e250]: Henry S.
              - generic "Rated 5 stars" [ref=f3e251]:
                - generic [aria-hidden] [ref=f3e252]: 
                - generic [aria-hidden] [ref=f3e253]: 
                - generic [aria-hidden] [ref=f3e254]: 
                - generic [aria-hidden] [ref=f3e255]: 
                - generic [aria-hidden] [ref=f3e256]: 
              - generic [ref=f3e257]: 2024-11-05
            - paragraph [ref=f3e258]: Everything I needed in one hub. Solid build quality.
          - generic [ref=f3e259]:
            - generic [ref=f3e260]:
              - generic [aria-hidden] [ref=f3e261]: I
              - generic [ref=f3e262]: Iris M.
              - generic "Rated 4 stars" [ref=f3e263]:
                - generic [aria-hidden] [ref=f3e264]: 
                - generic [aria-hidden] [ref=f3e265]: 
                - generic [aria-hidden] [ref=f3e266]: 
                - generic [aria-hidden] [ref=f3e267]: 
                - generic [aria-hidden] [ref=f3e268]: 
              - generic [ref=f3e269]: 2024-10-18
            - paragraph [ref=f3e270]: Works perfectly. Heats up a little under heavy load.
          - region "Write a review" [ref=f3e271]:
            - heading "Write a Review" [level=3] [ref=f3e272]
            - form "Submit a product review" [ref=f3e273]:
              - generic [ref=f3e274]:
                - generic [ref=f3e275]: Your Rating
                - combobox "Review rating" [ref=f3e276]:
                  - option "⭐⭐⭐⭐⭐ (5 stars)" [selected]
                  - option "⭐⭐⭐⭐ (4 stars)"
                  - option "⭐⭐⭐ (3 stars)"
                  - option "⭐⭐ (2 stars)"
                  - option "⭐ (1 star)"
              - generic [ref=f3e277]:
                - generic [ref=f3e278]: Your Review
                - textbox "Your review text" [ref=f3e279]:
                  - /placeholder: Share your experience with this product…
              - button "Submit review" [ref=f3e280] [cursor=pointer]:
                - generic [aria-hidden] [ref=f3e281]: 
                - text: Submit Review
  - generic [ref=f3e282]:
    - generic [ref=f3e283]:
      - heading " Platinum Sponsors" [level=4] [ref=f3e284]:
        - generic [ref=f3e285]: 
        - text: Platinum Sponsors
      - generic [ref=f3e286]:
        - link "RCV Academy eLearning — Platinum Sponsor RCV Academy eLearning" [ref=f3e287] [cursor=pointer]:
          - /url: https://training.rcvacademy.com/
          - img "RCV Academy eLearning — Platinum Sponsor" [ref=f3e288]
          - generic [ref=f3e289]: RCV Academy eLearning
        - link "Platinum Sponsor 2 Platinum Sponsor 2" [ref=f3e290] [cursor=pointer]:
          - /url: "#"
          - img "Platinum Sponsor 2" [ref=f3e291]
          - generic [ref=f3e292]: Platinum Sponsor 2
        - link "Platinum Sponsor 3 Platinum Sponsor 3" [ref=f3e293] [cursor=pointer]:
          - /url: "#"
          - img "Platinum Sponsor 3" [ref=f3e294]
          - generic [ref=f3e295]: Platinum Sponsor 3
    - generic [ref=f3e296]:
      - heading " Gold Sponsors" [level=4] [ref=f3e297]:
        - generic [ref=f3e298]: 
        - text: Gold Sponsors
      - generic [ref=f3e299]:
        - link [ref=f3e300] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 1" [ref=f3e301]
        - link [ref=f3e302] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 2" [ref=f3e303]
        - link [ref=f3e304] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 3" [ref=f3e305]
        - link [ref=f3e306] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 4" [ref=f3e307]
        - link [ref=f3e308] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 5" [ref=f3e309]
        - link [ref=f3e310] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 6" [ref=f3e311]
        - link [ref=f3e312] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 7" [ref=f3e313]
        - link [ref=f3e314] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 8" [ref=f3e315]
    - paragraph [ref=f3e316]:
      - generic [aria-hidden] [ref=f3e317]: 
      - text: Interested in sponsoring? Contact
      - link "admin@rcvacademy.com" [ref=f3e318] [cursor=pointer]:
        - /url: mailto:admin@rcvacademy.com
      - text: "|"
      - link "admin@softwaretestingmentor.com" [ref=f3e319] [cursor=pointer]:
        - /url: mailto:admin@softwaretestingmentor.com
  - contentinfo [ref=f3e320]:
    - generic [ref=f3e321]:
      - link "Home" [ref=f3e322] [cursor=pointer]:
        - /url: /
        - generic [aria-hidden] [ref=f3e323]: 
        - text: Home
      - link "Terms & Conditions" [ref=f3e324] [cursor=pointer]:
        - /url: /terms
        - generic [aria-hidden] [ref=f3e325]: 
        - text: Terms & Conditions
      - link "Privacy Policy" [ref=f3e326] [cursor=pointer]:
        - /url: /privacy-policy
        - generic [aria-hidden] [ref=f3e327]: 
        - text: Privacy Policy
      - link "RCV Academy eLearning Portal" [ref=f3e328] [cursor=pointer]:
        - /url: https://training.rcvacademy.com/
        - generic [aria-hidden] [ref=f3e329]: 
        - text: RCV Academy eLearning Portal
      - link "Our Courses" [ref=f3e330] [cursor=pointer]:
        - /url: https://training.rcvacademy.com/courses
        - generic [aria-hidden] [ref=f3e331]: 
        - text: Our Courses
    - generic [ref=f3e332]:
      - link "YouTube - Software Testing Mentor" [ref=f3e333] [cursor=pointer]:
        - /url: https://www.youtube.com/@softwaretestingmentor
        - generic [aria-hidden] [ref=f3e334]: 
      - link "YouTube - RCV Academy" [ref=f3e335] [cursor=pointer]:
        - /url: https://www.youtube.com/@rcvacademy
        - generic [aria-hidden] [ref=f3e336]: 
      - link "LinkedIn" [ref=f3e337] [cursor=pointer]:
        - /url: https://www.linkedin.com/company/rcvacademy
        - generic [aria-hidden] [ref=f3e338]: 
      - link "Instagram" [ref=f3e339] [cursor=pointer]:
        - /url: https://www.instagram.com/softwaretestingmentor
        - generic [aria-hidden] [ref=f3e340]: 
      - link "Facebook - RCV Academy" [ref=f3e341] [cursor=pointer]:
        - /url: https://www.facebook.com/rcvacademy47
        - generic [aria-hidden] [ref=f3e342]: 
      - link "Facebook - Software Testing Mentor" [ref=f3e343] [cursor=pointer]:
        - /url: https://www.facebook.com/softwaretestingmentor
        - generic [aria-hidden] [ref=f3e344]: 
      - link "X (Twitter)" [ref=f3e345] [cursor=pointer]:
        - /url: https://x.com/rcvacademy
        - generic [aria-hidden] [ref=f3e346]: 
    - paragraph [ref=f3e347]: Software Testing Mentor & RCV Academy Automation Practice Website — © 2026 RCV Academy. All rights reserved.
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
  30 | test("Product search and add to cart", { tag: ['@reg', '@smoke'] }, async ({ page }) => {
  31 |     // test('@basictests Product search and add to cart', async ({ page }) => {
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
  59 | 
  60 |     // Click on "Add to Cart" button - Product should get added to cart
  61 |   const expectedCount =
> 62 |     await productDetailsPage.addProductToCart();
     |                              ^ TypeError: productDetailsPage.addProductToCart is not a function
  63 | 
  64 | await productDetailsPage.checkIfProductAddedSuccessfully(
  65 |     expectedCount
  66 | );
  67 | 
  68 |     // Logout from portal - User should get logged out
  69 |     await topMenuPage.logoutFromApp();
  70 | 
  71 | 
  72 | });
```