import { expect, Page, Locator } from "@playwright/test";
export class ProductDetailsPage {
    readonly page: Page;
    readonly addToCartButton: Locator;
    readonly pageCart: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addToCartButton = page.locator("#detail-add-cart-btn");
        this.pageCart = page.locator("#cart-badge");
    }

    async addProductToCart() {
        await this.addToCartButton.click();
    }

    async checkIfProductAddedSuccessfully(number: string) {
        expect(await this.pageCart).toHaveText(number);
    }

}

// JS > 

// const { expect } = require("@playwright/test");
// class ProductDetailsPage {
//     constructor(page) {
//         this.page = page;
//         this.addToCartButton = page.locator("#detail-add-cart-btn");
//         this.pageCart = page.locator("#cart-badge");
//     }

// //     async addProductToCart() {
// //         // Get current cart count
// //         const currentCount = Number(
// //             (await this.pageCart.textContent()).trim()
// //         );

// //         // Add product
// //         await this.addToCartButton.click();

// //         // Expected count after adding product
// //         return currentCount + 1;
// //     }

// //     async checkIfProductAddedSuccessfully(expectedCount) {
// //         await expect(this.pageCart).toHaveText(
// //             String(expectedCount)
// //         );
// //     }
// // }


// async addProductToCart() {
//         // Check whether cart badge exists before adding a product
//         const badgeCount = await this.pageCart.count();

//         let currentCount = 0;

//         if (badgeCount > 0) {
//             currentCount = Number(
//                 (await this.pageCart.textContent()).trim()
//             );
//         }

//         // Add product
//         await this.addToCartButton.click();

//         // Wait until cart badge displays the new count
//         await expect(this.pageCart).toHaveText(
//             String(currentCount + 1)
//         );

//         return currentCount + 1;
//     }

//     async checkIfProductAddedSuccessfully(expectedCount) {
//         await expect(this.pageCart).toHaveText(
//             String(expectedCount)
//         );
//     }
// }

// module.exports = { ProductDetailsPage };