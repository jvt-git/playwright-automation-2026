"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingCartPage = void 0;
class ShoppingCartPage {
    page;
    checkoutButton;
    constructor(page) {
        this.page = page;
        this.checkoutButton = page.locator("#proceed-to-checkout-btn");
    }
    async clickOnCheckoutButton() {
        await this.checkoutButton.click();
    }
}
exports.ShoppingCartPage = ShoppingCartPage;
// JS> 
// class ShoppingCart {
//     constructor(page) {
//         this.page = page;
//         this.checkoutButton = page.locator("#proceed-to-checkout-btn");
//     }
//     async clickOnCheckoutButton() {
//         await this.checkoutButton.click();
//     }
// }
// module.exports = { ShoppingCart };
//# sourceMappingURL=ShoppingCartPage.js.map