# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: basics\add-to-cart.spec.js >> Product search and add to cart
- Location: tests\basics\add-to-cart.spec.js:30:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('#cart-badge')
Expected: "1"
Received: "3"
Timeout:  10000ms

Call log:
  - Expect "toHaveText" locator('#cart-badge') with timeout 10000ms
  - waiting for locator('#cart-badge')
    23 × locator resolved to <span id="cart-badge" class="store-snl-badge" data-testid="cart-badge">3</span>
       - unexpected value "3"

```

```yaml
- text: "3"
```

# Test source

```ts
  1  | const { expect } = require("@playwright/test");
  2  | 
  3  | class ProductDetailsPage {
  4  |     constructor(page) {
  5  |         this.page = page;
  6  |         this.addToCartButton = page.locator("#detail-add-cart-btn");
  7  |         this.pageCart = page.locator("#cart-badge");
  8  |     }
  9  | 
  10 |     async addProductToCart() {
  11 |         await this.addToCartButton.click();
  12 |     }
  13 | 
  14 |     async checkIfProductAddedSuccessfully(number) {
> 15 |         await expect(this.pageCart).toHaveText(String(number));
     |                                     ^ Error: expect(locator).toHaveText(expected) failed
  16 |     }
  17 | }
  18 | 
  19 | module.exports = { ProductDetailsPage };
```