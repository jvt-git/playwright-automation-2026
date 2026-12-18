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
Received: "7"
Timeout:  10000ms

Call log:
  - Expect "toHaveText" locator('#cart-badge') with timeout 10000ms
  - waiting for locator('#cart-badge')
    23 × locator resolved to <span id="cart-badge" class="store-snl-badge" data-testid="cart-badge">7</span>
       - unexpected value "7"

```

```yaml
- text: "7"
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
  10 |         // Get current cart count
  11 |         const currentCount = Number(
  12 |             (await this.pageCart.textContent()).trim()
  13 |         );
  14 | 
  15 |         // Add product
  16 |         await this.addToCartButton.click();
  17 | 
  18 |         // Expected count after adding product
  19 |         return currentCount + 1;
  20 |     }
  21 | 
  22 |     async checkIfProductAddedSuccessfully(expectedCount) {
> 23 |         await expect(this.pageCart).toHaveText(
     |                                     ^ Error: expect(locator).toHaveText(expected) failed
  24 |             String(expectedCount)
  25 |         );
  26 |     }
  27 | }
  28 | 
  29 | module.exports = { ProductDetailsPage };
```