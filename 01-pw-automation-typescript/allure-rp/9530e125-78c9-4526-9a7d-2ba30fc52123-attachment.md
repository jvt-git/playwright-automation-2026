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
- generic [active] [ref=f1e1]:
  - banner [ref=f1e2]:
    - text: 
    - link "Software Testing Mentor STM & RCV Academy Automation Practice Website" [ref=f1e3] [cursor=pointer]:
      - /url: /
      - img "Software Testing Mentor" [ref=f1e4]
      - generic [ref=f1e5]:
        - text: STM & RCV Academy
        - generic [ref=f1e6]: Automation Practice Website
    - navigation "Header navigation" [ref=f1e7]:
      - link "Home" [ref=f1e8] [cursor=pointer]:
        - /url: /
        - generic [aria-hidden] [ref=f1e9]: 
        - text: Home
      - link "RCV Academy eLearning Portal" [ref=f1e10] [cursor=pointer]:
        - /url: https://training.rcvacademy.com/
        - generic [aria-hidden] [ref=f1e11]: 
        - text: RCV Academy eLearning Portal
    - generic "Social media links" [ref=f1e12]:
      - link "YouTube - Software Testing Mentor" [ref=f1e13] [cursor=pointer]:
        - /url: https://www.youtube.com/@softwaretestingmentor
        - generic [aria-hidden] [ref=f1e14]: 
      - link "YouTube - RCV Academy" [ref=f1e15] [cursor=pointer]:
        - /url: https://www.youtube.com/@rcvacademy
        - generic [aria-hidden] [ref=f1e16]: 
      - link "LinkedIn" [ref=f1e17] [cursor=pointer]:
        - /url: https://www.linkedin.com/company/rcvacademy
        - generic [aria-hidden] [ref=f1e18]: 
      - link "Instagram" [ref=f1e19] [cursor=pointer]:
        - /url: https://www.instagram.com/softwaretestingmentor
        - generic [aria-hidden] [ref=f1e20]: 
  - generic [ref=f1e21]:
    - generic [ref=f1e22]:
      - generic [ref=f1e23]: 
      - text: Diamond Sponsor
    - link [ref=f1e25] [cursor=pointer]:
      - /url: https://training.rcvacademy.com/
      - img "RCV Academy eLearning Portal — Diamond Sponsor" [ref=f1e26]
  - generic [ref=f1e27]:
    - navigation "Main navigation" [ref=f1e28]:
      - button "Toggle sidebar" [ref=f1e30] [cursor=pointer]:
        - generic [aria-hidden] [ref=f1e31]: 
        - generic [ref=f1e32]: Collapse Menu
        - generic [aria-hidden] [ref=f1e33]: 
      - menubar [ref=f1e34]:
        - menuitem "Home" [ref=f1e35] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e36]: 
        - menuitem "RCV Academy eStore" [ref=f1e38] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e39]: 
        - menuitem "Login Page" [ref=f1e41] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e42]: 
        - menuitem "Register Page" [ref=f1e44] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e45]: 
        - menuitem "Dynamic Table" [ref=f1e47] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e48]: 
        - menuitem "Pagination Table" [ref=f1e50] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e51]: 
        - menuitem "Radio Buttons" [ref=f1e53] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e54]: 
        - menuitem "Checkboxes" [ref=f1e56] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e57]: 
        - menuitem "Drag and Drop" [ref=f1e59] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e60]: 
        - menuitem "Form Validation" [ref=f1e62] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e63]: 
        - menuitem "File Upload" [ref=f1e65] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e66]: 
        - menuitem "File Downloader" [ref=f1e68] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e69]: 
        - menuitem "Autocomplete" [ref=f1e71] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e72]: 
        - menuitem "Notification Message" [ref=f1e74] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e75]: 
        - menuitem "Challenging DOM" [ref=f1e77] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e78]: 
        - menuitem "Shadow DOM" [ref=f1e80] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e81]: 
        - menuitem "JS Alert" [ref=f1e83] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e84]: 
        - menuitem "JS Confirm" [ref=f1e86] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e87]: 
        - menuitem "JS Prompt" [ref=f1e89] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e90]: 
        - menuitem "jQuery UI Menu" [ref=f1e92] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e93]: 
        - menuitem "Redirect Link" [ref=f1e95] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e96]: 
        - menuitem "Context Menu" [ref=f1e98] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e99]: 
        - menuitem "Horizontal Slider" [ref=f1e101] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e102]: 
        - menuitem "Mouse Hover" [ref=f1e104] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e105]: 
        - menuitem "IFrame" [ref=f1e107] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e108]: 
        - menuitem "Tooltips" [ref=f1e110] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e111]: 
        - menuitem "Multiple Windows" [ref=f1e113] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e114]: 
        - menuitem "Data Table" [ref=f1e116] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e117]: 
        - menuitem "Sortable Tables" [ref=f1e119] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e120]: 
        - menuitem "Contact Us" [ref=f1e122] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e123]: 
        - menuitem "Exit Intent" [ref=f1e125] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e126]: 
        - menuitem "Scrollbars" [ref=f1e128] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e129]: 
        - menuitem "Calendar" [ref=f1e131] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e132]: 
        - menuitem "Multi-Login Sections" [ref=f1e134] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e135]: 
        - menuitem "Lists & Dropdowns" [ref=f1e137] [cursor=pointer]:
          - generic [aria-hidden] [ref=f1e138]: 
    - main [ref=f1e141]:
      - generic [ref=f1e142]:
        - heading "Welcome to Software Testing Mentor & RCV Academy Automation Practice Website" [level=2] [ref=f1e143]
        - paragraph [ref=f1e144]: An interactive playground to practice every type of UI automation locator strategy — CSS, XPath, ID, Name, Class, Tag, Text, Role and more. Click any card below (or use the left-hand menu) to open a practice page.
      - alert [ref=f1e145]:
        - generic [aria-hidden] [ref=f1e146]: 
        - generic [ref=f1e147]:
          - text: Use tools like
          - strong [ref=f1e148]: Selenium
          - text: ","
          - strong [ref=f1e149]: Playwright
          - text: ","
          - strong [ref=f1e150]: Cypress
          - text: or
          - strong [ref=f1e151]: WebdriverIO
          - text: to locate and interact with the elements on each page.
      - list [ref=f1e152]:
        - 'listitem "Practice: RCV Academy eStore" [ref=f1e153] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e155]: 
          - generic [ref=f1e156]: RCV Academy eStore
        - 'listitem "Practice: Login Page" [ref=f1e157] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e159]: 
          - generic [ref=f1e160]: Login Page
        - 'listitem "Practice: Register Page" [ref=f1e161] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e163]: 
          - generic [ref=f1e164]: Register Page
        - 'listitem "Practice: Dynamic Table" [ref=f1e165] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e167]: 
          - generic [ref=f1e168]: Dynamic Table
        - 'listitem "Practice: Pagination Table" [ref=f1e169] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e171]: 
          - generic [ref=f1e172]: Pagination Table
        - 'listitem "Practice: Radio Buttons" [ref=f1e173] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e175]: 
          - generic [ref=f1e176]: Radio Buttons
        - 'listitem "Practice: Checkboxes" [ref=f1e177] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e179]: 
          - generic [ref=f1e180]: Checkboxes
        - 'listitem "Practice: Drag and Drop" [ref=f1e181] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e183]: 
          - generic [ref=f1e184]: Drag and Drop
        - 'listitem "Practice: Form Validation" [ref=f1e185] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e187]: 
          - generic [ref=f1e188]: Form Validation
        - 'listitem "Practice: File Upload" [ref=f1e189] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e191]: 
          - generic [ref=f1e192]: File Upload
        - 'listitem "Practice: File Downloader" [ref=f1e193] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e195]: 
          - generic [ref=f1e196]: File Downloader
        - 'listitem "Practice: Autocomplete" [ref=f1e197] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e199]: 
          - generic [ref=f1e200]: Autocomplete
        - 'listitem "Practice: Notification Message" [ref=f1e201] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e203]: 
          - generic [ref=f1e204]: Notification Message
        - 'listitem "Practice: Challenging DOM" [ref=f1e205] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e207]: 
          - generic [ref=f1e208]: Challenging DOM
        - 'listitem "Practice: Shadow DOM" [ref=f1e209] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e211]: 
          - generic [ref=f1e212]: Shadow DOM
        - 'listitem "Practice: JS Alert" [ref=f1e213] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e215]: 
          - generic [ref=f1e216]: JS Alert
        - 'listitem "Practice: JS Confirm" [ref=f1e217] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e219]: 
          - generic [ref=f1e220]: JS Confirm
        - 'listitem "Practice: JS Prompt" [ref=f1e221] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e223]: 
          - generic [ref=f1e224]: JS Prompt
        - 'listitem "Practice: jQuery UI Menu" [ref=f1e225] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e227]: 
          - generic [ref=f1e228]: jQuery UI Menu
        - 'listitem "Practice: Redirect Link" [ref=f1e229] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e231]: 
          - generic [ref=f1e232]: Redirect Link
        - 'listitem "Practice: Context Menu" [ref=f1e233] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e235]: 
          - generic [ref=f1e236]: Context Menu
        - 'listitem "Practice: Horizontal Slider" [ref=f1e237] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e239]: 
          - generic [ref=f1e240]: Horizontal Slider
        - 'listitem "Practice: Mouse Hover" [ref=f1e241] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e243]: 
          - generic [ref=f1e244]: Mouse Hover
        - 'listitem "Practice: IFrame" [ref=f1e245] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e247]: 
          - generic [ref=f1e248]: IFrame
        - 'listitem "Practice: Tooltips" [ref=f1e249] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e251]: 
          - generic [ref=f1e252]: Tooltips
        - 'listitem "Practice: Multiple Windows" [ref=f1e253] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e255]: 
          - generic [ref=f1e256]: Multiple Windows
        - 'listitem "Practice: Data Table" [ref=f1e257] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e259]: 
          - generic [ref=f1e260]: Data Table
        - 'listitem "Practice: Sortable Tables" [ref=f1e261] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e263]: 
          - generic [ref=f1e264]: Sortable Tables
        - 'listitem "Practice: Contact Us" [ref=f1e265] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e267]: 
          - generic [ref=f1e268]: Contact Us
        - 'listitem "Practice: Exit Intent" [ref=f1e269] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e271]: 
          - generic [ref=f1e272]: Exit Intent
        - 'listitem "Practice: Scrollbars" [ref=f1e273] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e275]: 
          - generic [ref=f1e276]: Scrollbars
        - 'listitem "Practice: Calendar" [ref=f1e277] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e279]: 
          - generic [ref=f1e280]: Calendar
        - 'listitem "Practice: Multi-Login Sections" [ref=f1e281] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e283]: 
          - generic [ref=f1e284]: Multi-Login Sections
        - 'listitem "Practice: Lists & Dropdowns" [ref=f1e285] [cursor=pointer]':
          - generic [aria-hidden] [ref=f1e287]: 
          - generic [ref=f1e288]: Lists & Dropdowns
  - generic [ref=f1e289]:
    - generic [ref=f1e290]:
      - heading " Platinum Sponsors" [level=4] [ref=f1e291]:
        - generic [ref=f1e292]: 
        - text: Platinum Sponsors
      - generic [ref=f1e293]:
        - link "RCV Academy eLearning — Platinum Sponsor RCV Academy eLearning" [ref=f1e294] [cursor=pointer]:
          - /url: https://training.rcvacademy.com/
          - img "RCV Academy eLearning — Platinum Sponsor" [ref=f1e295]
          - generic [ref=f1e296]: RCV Academy eLearning
        - link "Platinum Sponsor 2 Platinum Sponsor 2" [ref=f1e297] [cursor=pointer]:
          - /url: "#"
          - img "Platinum Sponsor 2" [ref=f1e298]
          - generic [ref=f1e299]: Platinum Sponsor 2
        - link "Platinum Sponsor 3 Platinum Sponsor 3" [ref=f1e300] [cursor=pointer]:
          - /url: "#"
          - img "Platinum Sponsor 3" [ref=f1e301]
          - generic [ref=f1e302]: Platinum Sponsor 3
    - generic [ref=f1e303]:
      - heading " Gold Sponsors" [level=4] [ref=f1e304]:
        - generic [ref=f1e305]: 
        - text: Gold Sponsors
      - generic [ref=f1e306]:
        - link [ref=f1e307] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 1" [ref=f1e308]
        - link [ref=f1e309] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 2" [ref=f1e310]
        - link [ref=f1e311] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 3" [ref=f1e312]
        - link [ref=f1e313] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 4" [ref=f1e314]
        - link [ref=f1e315] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 5" [ref=f1e316]
        - link [ref=f1e317] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 6" [ref=f1e318]
        - link [ref=f1e319] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 7" [ref=f1e320]
        - link [ref=f1e321] [cursor=pointer]:
          - /url: "#"
          - img "Gold Sponsor 8" [ref=f1e322]
    - paragraph [ref=f1e323]:
      - generic [aria-hidden] [ref=f1e324]: 
      - text: Interested in sponsoring? Contact
      - link "admin@rcvacademy.com" [ref=f1e325] [cursor=pointer]:
        - /url: mailto:admin@rcvacademy.com
      - text: "|"
      - link "admin@softwaretestingmentor.com" [ref=f1e326] [cursor=pointer]:
        - /url: mailto:admin@softwaretestingmentor.com
  - contentinfo [ref=f1e327]:
    - generic [ref=f1e328]:
      - link "Home" [ref=f1e329] [cursor=pointer]:
        - /url: /
        - generic [aria-hidden] [ref=f1e330]: 
        - text: Home
      - link "Terms & Conditions" [ref=f1e331] [cursor=pointer]:
        - /url: /terms
        - generic [aria-hidden] [ref=f1e332]: 
        - text: Terms & Conditions
      - link "Privacy Policy" [ref=f1e333] [cursor=pointer]:
        - /url: /privacy-policy
        - generic [aria-hidden] [ref=f1e334]: 
        - text: Privacy Policy
      - link "RCV Academy eLearning Portal" [ref=f1e335] [cursor=pointer]:
        - /url: https://training.rcvacademy.com/
        - generic [aria-hidden] [ref=f1e336]: 
        - text: RCV Academy eLearning Portal
      - link "Our Courses" [ref=f1e337] [cursor=pointer]:
        - /url: https://training.rcvacademy.com/courses
        - generic [aria-hidden] [ref=f1e338]: 
        - text: Our Courses
    - generic [ref=f1e339]:
      - link "YouTube - Software Testing Mentor" [ref=f1e340] [cursor=pointer]:
        - /url: https://www.youtube.com/@softwaretestingmentor
        - generic [aria-hidden] [ref=f1e341]: 
      - link "YouTube - RCV Academy" [ref=f1e342] [cursor=pointer]:
        - /url: https://www.youtube.com/@rcvacademy
        - generic [aria-hidden] [ref=f1e343]: 
      - link "LinkedIn" [ref=f1e344] [cursor=pointer]:
        - /url: https://www.linkedin.com/company/rcvacademy
        - generic [aria-hidden] [ref=f1e345]: 
      - link "Instagram" [ref=f1e346] [cursor=pointer]:
        - /url: https://www.instagram.com/softwaretestingmentor
        - generic [aria-hidden] [ref=f1e347]: 
      - link "Facebook - RCV Academy" [ref=f1e348] [cursor=pointer]:
        - /url: https://www.facebook.com/rcvacademy47
        - generic [aria-hidden] [ref=f1e349]: 
      - link "Facebook - Software Testing Mentor" [ref=f1e350] [cursor=pointer]:
        - /url: https://www.facebook.com/softwaretestingmentor
        - generic [aria-hidden] [ref=f1e351]: 
      - link "X (Twitter)" [ref=f1e352] [cursor=pointer]:
        - /url: https://x.com/rcvacademy
        - generic [aria-hidden] [ref=f1e353]: 
    - paragraph [ref=f1e354]: Software Testing Mentor & RCV Academy Automation Practice Website — © 2026 RCV Academy. All rights reserved.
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