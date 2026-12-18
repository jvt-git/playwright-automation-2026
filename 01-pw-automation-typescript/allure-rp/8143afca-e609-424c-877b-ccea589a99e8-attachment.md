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
Received: "6"

Call log:
  - Expect "toHaveText" locator('#cart-badge') with timeout 10000ms
  - waiting for locator('#cart-badge')
    2 × locator resolved to <span id="cart-badge" class="store-snl-badge" data-testid="cart-badge">6</span>
      - unexpected value "6"
  - Test ended.

```

```yaml
- text: "6"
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