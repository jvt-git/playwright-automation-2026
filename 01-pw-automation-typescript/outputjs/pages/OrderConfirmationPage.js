"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderConfirmationPage = void 0;
const test_1 = require("@playwright/test");
class OrderConfirmationPage {
    page;
    confirmTitleText;
    orderNumberText;
    continueShoppingButton;
    constructor(page) {
        this.page = page;
        this.confirmTitleText = page.locator("#confirm-title");
        this.orderNumberText = page.locator("#confirm-order-num");
        this.continueShoppingButton = page.locator("#continue-shopping-btn");
    }
    async checkIfOrderPlacedSuccessfully(msg) {
        await (0, test_1.expect)(this.confirmTitleText).toHaveText(msg);
    }
    async getOrderID() {
        const orderID = await this.orderNumberText.textContent();
        return orderID || '';
    }
    async clickOnContinueShoppingButton() {
        await this.continueShoppingButton.click();
    }
}
exports.OrderConfirmationPage = OrderConfirmationPage;
// JS > 
// const { expect } = require("@playwright/test");
// class OrderConfirmationPage {
//     constructor(page) {
//         this.page = page;
//         this.confirmTitleText = page.locator("#confirm-title");
//         this.orderNumberText = page.locator("#confirm-order-num");
//         this.continueShoppingButton = page.locator("#continue-shopping-btn");
//     }
//     async checkIfOrderPlacedSuccessfully(msg){
//         await expect(this.confirmTitleText).toHaveText(msg);
//     }
//     async getOrderID(){
//         const orderID = await this.orderNumberText.textContent();
//         return orderID;
//     }
//     async clickOnContinueShoppingButton(){
//         await this.continueShoppingButton.click();
//     }
// }
// module.exports = { OrderConfirmationPage };
//# sourceMappingURL=OrderConfirmationPage.js.map