import { Page, Locator } from "@playwright/test";
export class ShoppingCartPage {
    readonly page:Page;
    readonly checkoutButton:Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.locator("#proceed-to-checkout-btn");

    }
    
    async clickOnCheckoutButton() {
        await this.checkoutButton.click();
    }
}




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