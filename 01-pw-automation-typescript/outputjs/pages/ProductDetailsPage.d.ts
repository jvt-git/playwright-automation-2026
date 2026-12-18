import { Page, Locator } from "@playwright/test";
export declare class ProductDetailsPage {
    readonly page: Page;
    readonly addToCartButton: Locator;
    readonly pageCart: Locator;
    constructor(page: Page);
    addProductToCart(): Promise<void>;
    checkIfProductAddedSuccessfully(number: string): Promise<void>;
}
//# sourceMappingURL=ProductDetailsPage.d.ts.map